#!/system/bin/sh
# Handler inotifyd: hapus ulang folder /sdcard/Android/{data,media,obb}/<paket> milik
# aplikasi di hide_app_dirs.txt begitu dibuat lagi (mis. oleh Shizuku/Termux yang aktif).
# Hanya dijalankan brene.sh bila toggle config_hide_extra_app_dirs menyala.
# Argumen dari inotifyd: $1 = event, $2 = direktori yang diawasi, $3 = nama entri baru.
PERSISTENT_DIR=/data/adb/hybrid_susfs
dir="$2"; name="$3"
[ -n "$name" ] || exit 0
[ -f "$PERSISTENT_DIR/hide_app_dirs.txt" ] || exit 0
# Validasi nama paket; tolak apa pun yang bukan nama paket sah (cegah hapus sembarang entri).
echo "$name" | grep -qE '^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z0-9_]+)+$' || exit 0
# Hanya hapus bila nama entri persis salah satu paket di daftar pengguna.
while IFS= read -r pkg || [ -n "$pkg" ]; do
	case "$pkg" in ""|\#*) continue ;; esac
	if [ "$pkg" = "$name" ]; then
		rm -rf "$dir/$name"
		exit 0
	fi
done < "$PERSISTENT_DIR/hide_app_dirs.txt"
