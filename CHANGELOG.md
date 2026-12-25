# Changelog

## v0.22

- 🇮🇩 Perbaikan **Hapus folder app pilihan**: penghapus ulang otomatis di v0.21 ternyata tidak pernah jalan (file-nya tidak punya izin eksekusi), jadi folder hanya terhapus saat boot. Sekarang folder yang dibuat lagi langsung dihapus. Default tetap mati.
- 🇬🇧 Fixed **Remove chosen app folders**: the automatic re-delete in v0.21 never actually ran (its file had no execute permission), so folders were only removed at boot. Recreated folders are now removed right away. Still off by default.
- 🇮🇩 **Spoof cmdline/bootconfig** kini juga membuang `verifiedbooterror` dan `verifyerrorpart`, dan mengubah `vbmeta.device_state` dari `unlocked` ke `locked` (dari SideX). Hanya berlaku bila toggle-nya menyala.
- 🇬🇧 **Spoof cmdline/bootconfig** now also removes `verifiedbooterror` and `verifyerrorpart`, and changes `vbmeta.device_state` from `unlocked` to `locked` (from SideX). Only applies when the toggle is on.
- 🇮🇩 Tambah dukungan manager **BreKSU** (`com.rrr333nnn333.breksu`, dari BRENE).
- 🇬🇧 Added support for the **BreKSU** manager (`com.rrr333nnn333.breksu`, from BRENE).

## v0.21

- 🇮🇩 Fitur **Hapus folder app pilihan** kini juga menghapus **ulang** folder begitu dibuat lagi (inotify). v0.20 hanya menghapus saat boot, jadi app yang aktif jalan (mis. Shizuku, Termux) membuat ulang folder `Android/data/<paket>`-nya dan tetap ketahuan Duck (Dangerous Apps / HMA mismatch). Sekarang `Android/{data,media,obb}` diawasi; folder paket di daftar langsung dihapus lagi tiap muncul. Masih *best-effort* (ada celah waktu sepersekian detik). Default tetap mati.
- 🇬🇧 The **Remove chosen app folders** feature now also re-deletes the folder as soon as it is recreated (inotify). v0.20 only deleted at boot, so actively-running apps (e.g. Shizuku, Termux) recreated their `Android/data/<package>` folder and were still caught by Duck (Dangerous Apps / HMA mismatch). Now `Android/{data,media,obb}` is watched and a listed package's folder is deleted again whenever it appears. Still *best-effort* (a sub-second race window remains). Off by default.

## v0.20

- 🇮🇩 Fitur **folder app pilihan** diubah dari *menyembunyikan* (sus_path) menjadi **menghapus** folder `/sdcard/Android/{data,media,obb}/<paket>` tiap boot. Alasan: `sus_path` tidak andal di penyimpanan FUSE `/storage/emulated/0` (hook `readdir` kernel memakai `ilookup` pada superblock FUSE, inode anak sering ter-evict atau `d_ino` ≠ `i_ino`), sehingga Duck tetap melihat folder lewat listing + stat (Dangerous Apps / HMA mismatch). Menghapus foldernya (gaya BRENE) adalah satu-satunya cara andal. **PERINGATAN:** ini menghapus permanen data/cache eksternal app yang kamu daftar; tetap **default mati**.
- 🇬🇧 The **chosen app folders** feature changed from *hiding* (sus_path) to **deleting** `/sdcard/Android/{data,media,obb}/<package>` on every boot. Why: `sus_path` is unreliable on the FUSE `/storage/emulated/0` storage (the kernel `readdir` hook uses `ilookup` on the FUSE superblock, child inodes are often evicted or `d_ino` ≠ `i_ino`), so Duck still sees the folder via listing + stat (Dangerous Apps / HMA mismatch). Deleting the folder (BRENE-style) is the only reliable way. **WARNING:** this permanently deletes the listed apps' external data/cache; still **off by default**.

## v0.19

- 🇮🇩 Fitur baru **Sembunyikan folder app pilihan** (default mati): daftar paket yang bisa kamu isi di WebUI untuk menyembunyikan folder `/sdcard/Android/{data,media,obb}/<paket>` dari aplikasi lain. Untuk aplikasi yang kamu sembunyikan dari daftar aplikasi (HMA) tapi folder sdcard-nya masih bocor dan ditandai detektor (Duck: Dangerous Apps / HMA mismatch). **Uji dulu:** pastikan aplikasinya tetap jalan setelah folder disembunyikan.
- 🇬🇧 New **Hide chosen app folders** (off by default): a package list you fill in the WebUI to hide `/sdcard/Android/{data,media,obb}/<package>` from other apps. For apps you hide from the app list (HMA) whose sdcard folder still leaks and gets flagged (Duck: Dangerous Apps / HMA mismatch). **Test first:** make sure the app still works after its folder is hidden.

## v0.18

- 🇮🇩 Dibangun dengan mesin SUSFS simonpunk terbaru yang memuat perbaikan **sus_path untuk proses isolated** (mis. renderer Chrome). Tidak ada perubahan pengaturan; hanya mesin inti yang lebih baru.
- 🇬🇧 Built with the latest simonpunk SUSFS engine, which includes a **sus_path fix for isolated processes** (e.g. Chrome renderers). No settings changes; only a newer core engine.

## v0.17

- 🇮🇩 Tambah dukungan paket manager **SukiSU Nova** (`com.sukisu.nova`) ke penyembunyian direktori manager & pengecualian /data/adb (dari pembaruan BRENE). Review pembaruan SideX & BRENE lain: tidak ada yang perlu digabung (prop vbmeta SideX sudah tercakup lebih lengkap di modul; sisa BRENE berupa kustomisasi, hapus-direktori yang lebih berisiko, atau khusus WebUI BRENE).
- 🇬🇧 Add support for the **SukiSU Nova** manager package (`com.sukisu.nova`) to manager-directory hiding & the /data/adb exemption (from a BRENE update). Reviewed other SideX & BRENE updates: nothing else to merge (SideX's vbmeta props are already covered more fully here; the rest of BRENE is customization, a riskier directory-delete, or BRENE-only WebUI).

## v0.16

- 🇮🇩 Toggle baru **Samarkan libstagefright.so** (default mati) dari BRENE v0.0.77: mengalihkan `/system/lib64/libstagefright.so` ke file kosong untuk aplikasi (sebagian detektor memindai library ini). Media service yang benar-benar memuatnya tidak terpengaruh.
- 🇬🇧 New **Spoof libstagefright.so** toggle (off by default) from BRENE v0.0.77: redirects `/system/lib64/libstagefright.so` to an empty file for apps (some detectors scan this library). The media service that actually loads it is unaffected.

## v0.15

- 🇮🇩 Toggle baru **Rapikan cgroup root** (default mati) untuk melewati Futile Test. Di HP stok, layanan root ada di `/sys/fs/cgroup/system/uid_0`; KernelSU menaruh skrip modul di cgroup akar dan shell manager di cgroup aplikasi — pola non-stok yang dibaca Futile. Toggle ini memindahkan proses root ke tempat yang sama dengan layanan root bawaan. Diuji: setelah dipindah, Futile Normal. (Dari investigasi Cogan-Kernel #194.)
- 🇬🇧 New **Tidy root cgroup** toggle (off by default) to pass Futile Test. On a stock phone, root services live under `/sys/fs/cgroup/system/uid_0`; KernelSU puts module scripts in the root cgroup and the manager shell in an app cgroup — a non-stock pattern Futile reads. This toggle moves root processes to where the built-in root services sit. Tested: after moving, Futile is Normal. (From Cogan-Kernel investigation #194.)

## v0.14

- 🇮🇩 **Membersihkan sisa penanda mode-tes v0.12.** Metode `device_config` di v0.12 memasang `set_sync_disabled_for_tests persistent` dan `max_phantom_processes` yang bertahan lintas reboot; v0.13 hanya berhenti memasang, tidak menghapus. v0.14 mengembalikannya ke default saat boot. (Naik ke v0.14 untuk membedakan dari dua build v0.13 yang sempat beredar.)
- 🇬🇧 **Cleans up the v0.12 test-mode marker.** The `device_config` method in v0.12 set `set_sync_disabled_for_tests persistent` and `max_phantom_processes`, which survive reboots; v0.13 only stopped setting them, without removing. v0.14 resets them to default at boot. (Bumped to v0.14 to distinguish from the two v0.13 builds that circulated.)

## v0.13

- 🇮🇩 **Perbaikan regresi v0.12.** Metode `device_config` untuk menonaktifkan phantom process dikembalikan ke cara lama (prop di memori) yang jejaknya lebih kecil. Menyembunyikan phantom tidak bisa sepenuhnya tak terlihat di semua detektor.
- 🇬🇧 **Fixes a v0.12 regression.** The `device_config` method for disabling phantom process monitoring was reverted to the old in-memory prop method, which leaves a smaller footprint. Hiding phantom cannot be fully invisible to every detector.

## v0.12

- 🇮🇩 Fitur **Nonaktifkan batasan proses anak** (phantom process) sekarang pakai cara yang tidak meninggalkan jejak terbaca detektor. Sebelumnya memasang prop `persist.sys.fflag.override...` yang ditandai App VD (phantom_monitor); sekarang lewat `device_config` yang tidak diperiksa. Fungsi tetap sama (proses latar belakang tidak dibunuh), hanya caranya lebih senyap.
- 🇬🇧 The **Disable child process restrictions** (phantom process) feature now uses a method that leaves no detector-readable trace. It previously set a `persist.sys.fflag.override...` prop that App VD flagged (phantom_monitor); it now goes through `device_config`, which is not probed. Same effect (background processes are not killed), just quieter.

## v0.11

- 🇮🇩 Toggle baru **Sembunyikan /data/adb** (default mati) untuk melewati detektor yang menandai folder root `/data/adb` yang masih terlihat aplikasi. **Wajib diuji dulu:** setelah dinyalakan, pastikan app manager (KernelSU/SukiSU dll.) masih bisa membuka daftar modul & WebUI. Kalau paket manager kamu diacak/di-rename, atau kernel tidak mendukungnya, penyembunyian otomatis dibatalkan supaya manager tidak ikut buta.
- 🇬🇧 New **Hide /data/adb** toggle (off by default) to pass detectors that flag the still-visible `/data/adb` root folder. **Test it first:** after turning it on, make sure your manager app (KernelSU/SukiSU, etc.) can still open the module list and WebUI. If your manager package is randomized/renamed, or the kernel lacks support, the hiding is cancelled automatically so the manager does not go blind.

## v0.10

- 🇮🇩 **Perbaiki kejanggalan /data/local/tmp** tidak lagi "lepas" setelah HP lama menyala. Sebelumnya penyamaran folder ini bisa hilang sendiri (misalnya saat RAM penuh) sehingga Duck Detector kembali memberi peringatan **Shell tmp inode**. Sekarang modul menjaganya sampai reboot, dan memasang ulang bila folder itu dihapus lalu dibuat lagi.
- 🇬🇧 **Fix /data/local/tmp inconsistencies** no longer "wears off" after the phone has been on for a while. Previously the disguise on this folder could drop by itself (e.g. under memory pressure), so Duck Detector showed the **Shell tmp inode** warning again. The module now keeps it in place until reboot, and reapplies it if the folder is deleted and recreated.

## v0.9

- 🇮🇩 Pemasangan lebih aman: kalau penyiapan pengaturan gagal (misalnya penyimpanan penuh), modul berhenti dan memberi tahu, tidak lagi pura-pura berhasil padahal belum. Filter UID dan tombol **Cek UID** juga lebih jujur melaporkan kalau ada yang gagal.
- 🇬🇧 Safer install: if preparing the settings fails (e.g. storage is full), the module stops and tells you instead of pretending it worked. The UID filter and the **Check UID** button now report failures honestly too.

## v0.8

- 🇮🇩 Menambah catatan di log untuk fitur **Perbaiki kejanggalan /data/local/tmp**, supaya lebih mudah menelusuri kalau ada masalah. Cara kerja penyembunyian tidak berubah.
- 🇬🇧 Added a log note for the **Fix /data/local/tmp** feature so problems are easier to trace. Hiding behaviour is unchanged.

## v0.7

- 🇮🇩 Perbaikan kestabilan filter UID dan penyembunyian SELinux (SEPolicy Vendor / Compat Matrix) pada kernel SUSFS v2. Rilis utama (**Latest**) sekarang wajib sudah diuji di HP dulu.
- 🇬🇧 Stability fixes for the UID filter and SELinux hiding (Vendor SEPolicy / Compat Matrix) on SUSFS v2 kernels. A main (**Latest**) release now requires a phone test first.
- 🇮🇩 Untuk pembuat build: ada pilihan memakai versi mesin simonpunk tertentu bila yang terbaru bermasalah.
- 🇬🇧 For builders: an option to use a specific simonpunk engine version if the latest one misbehaves.

## v0.6

- 🇮🇩 Menghilangkan tumpang tindih: **Sembunyikan SEPolicy Vendor** dan **Sembunyikan teks LineageOS** tidak lagi menangani berkas yang sama dua kali — lebih rapi dan aman.
- 🇬🇧 Removed an overlap: **Hide Vendor SEPolicy** and **Hide LineageOS strings** no longer handle the same files twice — cleaner and safer.

## v0.5

- 🇮🇩 ZIP sekarang **ditandatangani secara digital**, jadi keasliannya bisa dibuktikan (lihat [Keaslian & Kredit](docs/keaslian-dan-kredit.md)). Isinya sama dengan v0.4; v0.4 ditarik supaya semua memakai versi bertanda tangan.
- 🇬🇧 The ZIP is now **digitally signed**, so its authenticity can be proven (see [Authenticity & Credits](docs/keaslian-dan-kredit.en.md)). Contents are the same as v0.4; v0.4 was withdrawn so everyone uses the signed build.

## v0.4

- 🇮🇩 Filter UID (pendamping HMA-OSS) dirapikan jadi satu tombol, dan hasilnya tercatat di **Send Logs**. Visibilitas aplikasi tetap diatur di HMA-OSS.
- 🇬🇧 The UID filter (HMA-OSS companion) is simplified to a single toggle, and its result is saved in **Send Logs**. App visibility is still configured in HMA-OSS.
- 🇮🇩 Tombol baru **Perbarui filter UID** (untuk aplikasi yang baru dipasang) dan **Cek UID** (lihat UID milik aplikasi apa).
- 🇬🇧 New **Refresh UID filter** (for newly installed apps) and **Check UID** (see which app a UID belongs to) buttons.
- 🇮🇩 Install ulang tidak lagi menghapus cadangan pemulihan dari install yang gagal.
- 🇬🇧 Reinstalling no longer deletes the recovery backup from a failed install.

## v0.3

- 🇮🇩 Uninstall lebih aman: tidak menyentuh alat `ksu_susfs` yang sudah dipakai modul SUSFS lain.
- 🇬🇧 Safer uninstall: it won't touch the `ksu_susfs` tool once another SUSFS module uses it.
- 🇮🇩 Install yang gagal memulihkan keadaan sebelumnya dan melapor jujur kalau belum lengkap.
- 🇬🇧 A failed install restores the previous state and reports honestly if it's incomplete.
- 🇮🇩 Beberapa perbaikan kecil: angka statistik lebih akurat, dan deskripsi modul menampilkan "menunggu HP dibuka kunci" saat penyimpanan belum siap.
- 🇬🇧 Several small fixes: more accurate stats counts, and the module description shows "waiting for unlock" while storage isn't ready.

## v0.2

- 🇮🇩 Keamanan diperkuat: pengaturan dibaca sebagai data (bukan dijalankan sebagai skrip), dan impor backup diperiksa ketat sebelum diterapkan.
- 🇬🇧 Security hardened: settings are read as data (not run as a script), and backup import is strictly checked before it's applied.
- 🇮🇩 Backup dari **Export** kini bisa dipulihkan lewat **Import**, termasuk backup dari versi sebelumnya.
- 🇬🇧 Backups made with **Export** can now be restored with **Import**, including backups from an older version.
- 🇮🇩 Install/update lebih aman: kalau gagal, keadaan lama dikembalikan utuh; update di atas versi lama tidak lagi gagal. Keluar WebUI cukup sekali tekan kembali.
- 🇬🇧 Safer install/update: on failure the old state is fully restored; updating over an old version no longer fails. One back gesture exits the WebUI.
- 🇮🇩 Folder aplikasi root manager kini disembunyikan, bukan dihapus.
- 🇬🇧 Root manager app folders are now hidden, not deleted.

## v0.1

- 🇮🇩 Versi pertama: mesin SUSFS simonpunk, tampilan SideX, fitur tambahan dari Brene. Tidak dirilis.
- 🇬🇧 First version: simonpunk SUSFS engine, SideX UI, extra features from Brene. Not released.
