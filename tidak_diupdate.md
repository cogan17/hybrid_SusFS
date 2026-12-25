# Pembaruan hulu yang sengaja tidak diambil

Catatan commit SideX dan Brene yang **sudah ditinjau tapi sengaja tidak digabung** ke hybrid_susfs, beserta alasannya.
Dibaca otomatis oleh `tools/check_updates.sh` (workflow **Cek pembaruan**, dan step **Status hulu** di ringkasan **hybrid_susfs Builder**):

- Commit hulu yang tercatat di sini tampil sebagai `⏭️ dilewati: <alasan>`.
- Commit hulu yang belum tercatat (dan belum digabung) tampil sebagai `🆕 belum ditinjau`.

## Cara pakai

Saat **Cek pembaruan** menampilkan commit `🆕`, tinjau satu per satu:

1. **Diambil** → porting perubahannya ke kode hybrid_susfs (PR biasa).
2. **Tidak diambil** → tambah satu baris di tabel bawah: sumber (`SideX` atau `Brene`, persis), hash **penuh** 40 karakter, judul commit, alasan.

Setelah semua commit sampai ujung cabang diambil atau dicatat di sini, majukan `SIDEX_COMMIT` / `BRENE_COMMIT` di `upstream.env` ke ujung cabang itu. Baris yang sudah lewat acuan tetap disimpan sebagai riwayat keputusan.

Format baris wajib: `| Sumber | hash penuh | judul | alasan |` (dipotong per `|`, jangan pakai `|` di dalam isi).

## Daftar

| Sumber | Commit | Judul | Alasan |
|---|---|---|---|
| SideX | 44ed418e486bdad4a0edfc016dc72e69a6c1be91 | scripts/service: Uncomment check_missing_prop for vbmeta properties | Blok prop SideX sudah dipindah ke spoof_system_properties (brene.sh) yang mengatur semua prop vbmeta lebih lengkap; avb_version 1.3 cocok HP MTK, SideX hardcode 1.2 |
| Brene | 1ae9cef1572b5d2e5c442835778de724572c5779 | add: exceptions to /data/local/tmp hiding (#72) | Kustomisasi pengecualian, bukan anti-deteksi; ditunda sampai ada kebutuhan pengguna |
| Brene | 32aeb16e109dfc5d8f71c15f54224028f255f775 | webui: update PlayIntegrityFork module id | Khusus WebUI Brene (daftar kompatibilitas modul), WebUI hybrid_susfs berbeda |
| Brene | fcfcc82a6c048d35b0075c9d0dd2cdee8a985fb6 | webui: add zygisk-detach module to Incompatible/Untested modules | Khusus WebUI Brene (daftar kompatibilitas modul) |
| Brene | d96d370c3168ac502108e84c5f4d851751ed8135 | add: Remove suspicious directories in /sdcard/Android/[data, media, obb] | Awalnya dilewati; sejak v0.20 hybrid_susfs punya versi sendiri (hapus folder app pilihan) karena sus_path tidak mempan di FUSE |
| Brene | f405fc955903d13eff4fdfe7851af93677dd288c | fix: add executable permission to remove_sus_dir.sh file | Skrip khusus Brene, tidak dipakai hybrid_susfs |
| Brene | 9b2a033bd46bb6bd5568ffdd6574ff90ac73d200 | add: Hide Gapps | Sudah ada di hybrid_susfs (hide_gapps dari SideX) |
| Brene | 5a33512a49b451159a3dd069bc8be3cc3120f880 | add: exceptions to Hide non-standard /sdcard paths | Kustomisasi pengecualian, bukan anti-deteksi |
| Brene | cd6b9e6f622108620a64739e401c1bba67958bc0 | improve: run Remove Custom ROM and PIF properties after storage is accessible | Fitur rom_props/pif_props default mati; tidak ada bukti masalah urutan di hybrid_susfs |
| Brene | 1876404a5691d2121c6ee7a295be15354899e0d0 | bump: version to v0.0.77 | Versi Brene |
| Brene | 3fcac6245252683e0cecb8b31632cd1a2efafe01 | webui: drop dead modules | Khusus WebUI Brene |
| Brene | cadabd9beb398f33bdd2373448b0aef95a29db53 | add: post-boot.sh stage and move some features to it | Restrukturisasi tahap boot internal Brene; fitur relevannya sudah ada di hybrid_susfs |
| Brene | 34835699e0802229cae8fef8d4736b3bd580e402 | improve: add support for SUSFS 2.5.0 | hybrid_susfs memakai pola v2.* di customize.sh yang sudah menerima v2.5.0 dan semua v2.x; BRENE pakai whitelist eksak |
| Brene | ee62df702d68192dbd4c9d8c0763d50575c5e23a | webui: drop Re-Malwack module (outdated and detectable) | Khusus WebUI Brene (daftar modul), WebUI hybrid_susfs berbeda |
| Brene | 228917ee91d9bf08eafa4ca938663a5f23630e49 | improve: move more features to post-boot stage | Restrukturisasi tahap boot internal Brene; fitur relevannya sudah ada di hybrid_susfs |
| Brene | c038ed00a96a24cecde83c3358b0e1781e6aefb1 | improve: new module description | Teks deskripsi modul Brene, kosmetik |
| Brene | ccb6930d0b0a37875ddee7e28f751b7fabca1364 | drop: Spoof verified boot hash property | Dibatalkan sendiri oleh Brene di 263d054; hybrid_susfs tetap spoof prop vbmeta di spoof_system_properties |
| Brene | 486bdcd4ad847d9255b13dfd9273bf99a796672a | improve: wait 1s instead of 3s in post-boot stage | Timing tahap post-boot khusus Brene |
| Brene | 9d68a426c7c22bbcc4e76f468ac467b55fce76aa | refactor: Hide Vector Injection | Pindah kode antar tahap boot Brene (boot-completed ke post-boot); internal |
| Brene | 042804e433cd6fdf18de5dd06af399ec4e8e146c | improve: add update_module_description wrapper | Helper deskripsi modul Brene, kosmetik |
| Brene | 179391dc8b0c0cc681083a4ae9a3d2e7223e67ab | webui: add detection vectors | Khusus WebUI Brene |
| Brene | 8efcd4256bb27189189ad52a3c32cde8d5230889 | bump: version to v0.0.78 | Versi Brene |
| Brene | 263d0549757af103916405d92b116c6cc3168ddb | Revert drop Spoof verified boot hash property | Churn VBH Brene; hybrid_susfs sudah spoof prop vbmeta sendiri |
| Brene | 6160de156adb9af9869103383980d7bf9f5a8d68 | improve: move Verified Boot Hash Property spoofing to post-fs-data stage | Timing spoof VBH khusus Brene; spoof prop vbmeta hybrid_susfs sudah jalan |
| Brene | 5b05fddf35f28e1ffa4de06d09a511f69475799f | add: BreZygisk Unmount toggle | Khusus BreZygisk, tidak dipakai hybrid_susfs |
| Brene | 3949ff972421cae9b54cd60d9488bb599bea483e | disable: Hide third party apps | Brene menonaktifkan fiturnya sendiri; tidak ada yang diambil |
| Brene | 7063cd2a0b59ae99ddc8275935289c4afd1ffe94 | webui: fix: BreZygisk Unmount file not being created | Khusus BreZygisk/WebUI Brene |
| Brene | 8cbd6248f3876f58cce8768dd8565541a5853c0a | add: Hide ADB socket | Menyembunyikan socket adbd (sinyal debugging, bukan root); di luar sasaran penyembunyian root hybrid_susfs |
| Brene | 769263a9250690a1a6f94b45439f150c1ff926ab | improve: Hide KernelSU directories add com.resukisu.resukisu.dev package name | Paket build DEV ReSukiSU; rilis com.resukisu.resukisu sudah di daftar, varian dev tidak dipakai pengguna normal |
| Brene | 03af5461a5061f62e7451e9f018db5e1dfaf780b | webui: add BetterKnownInstalled (BKI) module (detectable module) | Khusus WebUI Brene (daftar modul) |
| Brene | b25b4ffd43fba61e85c45f822802b55ae74b8868 | webui: update the Integrity Box module id | Khusus WebUI Brene |
| Brene | 1f6bc37a8c8895ed378de658a33e140ab20bc072 | webui: minor changes | Khusus WebUI Brene |
| Brene | 9f21eb095ffe75ff9b653c0bb9aa7ac3d86b0d33 | bump: version to v0.0.79 | Versi Brene |
| Brene | 857e5cd72fdcdb37e0e3e78ff675c492a1928991 | webui: add NM File Hide module to incompatible/untested modules | Khusus WebUI Brene (daftar kompatibilitas modul) |
| Brene | b3e727daf07ed470d2b92487857ab38a007eee83 | add: "Expose sus paths to root allowed apps" toggle | Membuka path tersembunyi ke semua app yang diberi root (mengurangi penyembunyian); set_sus_path_uid_filter mengganti seluruh daftar, jadi bentrok dengan pengecualian manager di hide_data_adb |
| Brene | 6aba7b0505d4ee3e3d80c3567deb0c25a1eb8acd | webui: drop BreWheel module | Khusus WebUI Brene |

Diambil dari tinjauan yang sama (tidak dicatat di atas): Brene `0803d8b` (paket `com.sukisu.nova`) → v0.17. SideX `a7d3552` (bersihkan bootconfig) dan Brene `1b4c50f` (paket `com.rrr333nnn333.breksu`) → v0.22.
