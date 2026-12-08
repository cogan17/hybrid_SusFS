// Hybrid SusFS: toggle Brene (input[data-brene]) <-> /data/adb/hybrid_susfs/config.sh
const CONFIG = "/data/adb/hybrid_susfs/config.sh";
let seq = 0;

function exec(cmd) {
	return new Promise((resolve) => {
		const cb = `hybrid_cb_${Date.now()}_${seq++}`;
		window[cb] = (code, stdout) => { delete window[cb]; resolve({ code, stdout: stdout || "" }); };
		try { ksu.exec(cmd, "{}", cb); } catch (e) { delete window[cb]; resolve({ code: 1, stdout: "" }); }
	});
}

// Penulisan config diantrekan: sed -i menulis ulang seluruh file, dua toggle bersamaan bisa saling menimpa
let writes = Promise.resolve();

function toast(msg) { try { ksu.toast(msg); } catch (e) {} }

async function bind(inputs) {
	const { stdout } = await exec(`cat ${CONFIG}`);
	const cfg = {};
	for (const line of stdout.split("\n")) {
		const m = line.match(/^([A-Za-z0-9_]+)=(.*)$/);
		if (m) cfg[m[1]] = m[2].replace(/^'|'$/g, "");
	}
	for (const el of inputs) {
		const key = el.dataset.brene;
		el.checked = cfg[key] === el.dataset.on;
		el.addEventListener("change", () => { writes = writes.then(async () => {
			const val = el.checked ? el.dataset.on : el.dataset.off;
			const { code } = await exec(`grep -q '^${key}=' ${CONFIG} && sed -i 's/^${key}=.*/${key}=${val}/' ${CONFIG} || echo '${key}=${val}' >> ${CONFIG}`);
			if (code !== 0) { el.checked = !el.checked; toast("Gagal menyimpan / failed to save"); return; }
			toast((window.i18n && i18n.getTranslation("brene_reboot_label")) || "Changes apply after reboot");
		}); });
	}
}

// Halaman diganti router (data-router-view), jadi ikat input baru setiap kali muncul
function scan() {
	const fresh = [...document.querySelectorAll("input[data-brene]:not([data-bound])")];
	if (!fresh.length) return;
	fresh.forEach((el) => el.setAttribute("data-bound", ""));
	bind(fresh);
}
new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
scan();

// Perintah baca WebUI yang gagal (dicatat di assets/index-*.js) ditampilkan sekali, sebagai bukti untuk laporan bug
setTimeout(() => {
	const failed = [...new Set(window.hybridFailed || [])];
	if (failed.length) toast(`hybrid_susfs: ${failed.length} perintah gagal: ${failed.slice(0, 3).join(" | ")}`);
}, 5000);

// Router SideX (fade.js) menambah entri history tiap pindah halaman, termasuk tombol Main Menu,
// sehingga keluar WebUI butuh banyak swipe. Kembali ke menu utama = mundur satu langkah, bukan entri baru.
document.addEventListener("click", (ev) => {
	const a = ev.target.closest && ev.target.closest('a[href="index.html"]');
	if (!a || history.state === null) return; // di entri pertama (menu utama awal): biarkan router
	ev.preventDefault();
	ev.stopImmediatePropagation();
	history.back();
}, true);

// Isian uname WebUI SideX masuk mentah ke perintah shell dan config.sh: tolak karakter di luar nilai uname wajar
const UNAME_OK = /^[A-Za-z0-9 .:_+#()-]*$/;
document.addEventListener("click", (ev) => {
	if (!ev.target.closest || !ev.target.closest("#set_uname")) return;
	const bad = ["sus_uname", "sus_uname_build"].map((id) => document.getElementById(id)).find((el) => el && !UNAME_OK.test(el.value));
	if (!bad) return;
	ev.preventDefault();
	ev.stopImmediatePropagation();
	toast("Karakter tidak diizinkan / invalid characters: hanya huruf, angka, spasi, . : _ + # ( ) -");
}, true);

// Filter UID (pendamping HMA-OSS): tombol Perbarui dan Cek UID; perintah tetap, UID hanya angka
const PRIORITY = "/data/adb/modules/hybrid_susfs/priority_uid.sh";
function showPriority(text) { const out = document.getElementById("priority_output"); if (out) out.textContent = text; }
document.addEventListener("click", async (ev) => {
	const button = ev.target.closest && ev.target.closest("[data-priority-action]");
	if (!button || button.disabled) return;
	let cmd = `sh ${PRIORITY} apply`;
	if (button.dataset.priorityAction === "diagnose") {
		const uid = (document.getElementById("priority_uid") || {}).value || "";
		if (!/^[0-9]{1,6}$/.test(uid.trim())) { toast("UID harus angka / UID must be a number"); return; }
		cmd = `sh ${PRIORITY} diagnose ${Number(uid.trim())}`;
	}
	button.disabled = true;
	await writes; // tunggu toggle tersimpan dulu
	const { code, stdout } = await exec(`${cmd} 2>&1`);
	button.disabled = false;
	showPriority(stdout.trim());
	if (code !== 0) toast("Gagal, lihat keterangan / failed, see details");
});
// Saat halaman muncul: tampilkan status filter terakhir
new MutationObserver(() => {
	const out = document.getElementById("priority_output");
	if (out && !out.dataset.loaded) { out.dataset.loaded = "1"; exec("cat /data/adb/ksu/hybrid_susfs/priority_uid_status.txt").then((r) => r.code === 0 && showPriority(r.stdout.trim())); }
}).observe(document.documentElement, { childList: true, subtree: true });

// Daftar folder app yang dihapus (hide_app_dirs.txt): textarea + Apply, nama paket divalidasi.
const HIDE_APP_DIRS = "/data/adb/hybrid_susfs/hide_app_dirs.txt";
const PKG_OK = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$/;
const HIDE_APP_DIRS_HEADER = [
	"# Paket aplikasi yang folder /sdcard/Android/{data,media,obb}/<paket>-nya DIHAPUS tiap boot.",
	"# Satu nama paket per baris. Dipakai hanya bila toggle \"Hapus folder app pilihan\" menyala.",
	"# PERINGATAN: menghapus permanen data/cache eksternal app tsb. Untuk app yang disembunyikan HMA tapi folder sdcard-nya bocor.",
	"# One package per line. Deletes that app external dir on each boot when the toggle is on. WARNING: permanent.",
];
// Muat isi file (hanya baris paket, tanpa komentar) ke textarea saat halaman muncul
new MutationObserver(() => {
	const ta = document.getElementById("hide_app_dirs_input");
	if (!ta || ta.dataset.loaded) return;
	ta.dataset.loaded = "1";
	exec(`cat ${HIDE_APP_DIRS}`).then((r) => {
		if (r.code !== 0) return;
		const pkgs = r.stdout.split("\n").map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
		ta.value = pkgs.join("\n");
	});
}).observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener("click", async (ev) => {
	const btn = ev.target.closest && ev.target.closest("#hide_app_dirs_apply");
	if (!btn || btn.disabled) return;
	const ta = document.getElementById("hide_app_dirs_input");
	const out = document.getElementById("hide_app_dirs_output");
	const setOut = (t) => { if (out) out.textContent = t; };
	const pkgs = (ta ? ta.value : "").split("\n").map((s) => s.trim()).filter(Boolean);
	const bad = pkgs.find((p) => !PKG_OK.test(p));
	if (bad) { toast("Nama paket tidak sah / invalid package: " + bad); setOut("Nama paket tidak sah: " + bad); return; }
	btn.disabled = true;
	await writes;
	// Nama paket sudah divalidasi ([A-Za-z0-9._] saja) dan header tetap: aman di-single-quote
	const args = HIDE_APP_DIRS_HEADER.concat(pkgs).map((s) => `'${s}'`).join(" ");
	const { code } = await exec(`printf '%s\\n' ${args} > ${HIDE_APP_DIRS}`);
	btn.disabled = false;
	if (code !== 0) { toast("Gagal menyimpan / failed to save"); setOut("Gagal menyimpan"); return; }
	setOut(`Tersimpan: ${pkgs.length} paket. Nyalakan toggle lalu reboot. / Saved ${pkgs.length} package(s). Enable the toggle and reboot.`);
	toast((window.i18n && i18n.getTranslation("brene_reboot_label")) || "Changes apply after reboot");
});
