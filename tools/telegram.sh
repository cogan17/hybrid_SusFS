#!/bin/bash
# Teks CoPas Telegram dua bahasa (ID lalu EN) untuk satu rilis hybrid_susfs, siap tempel ke channel.
# Sumber: CHANGELOG.md (baris berbendera 🇮🇩/🇬🇧 untuk versi ini) + build.env (versi, mesin SUSFS).
# Pakai: tools/telegram.sh <build.env> <url rilis/unduh>
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
ENV_FILE=$1 URL=${2:-}
# build.env ditulis build.sh dengan nilai dikutip; dibaca per key, tidak di-source (artifact run lain).
get() { sed -n "s/^$1='\(.*\)'\$/\1/p" "$ENV_FILE"; }
VERSION=$(get VERSION) SUSFS=$(get SUSFS)
[[ "$VERSION" =~ ^v[0-9]+\.[0-9]+$ ]] || { echo "GAGAL: VERSION tidak sah: '$VERSION'" >&2; exit 1; }

# Blok CHANGELOG untuk versi ini (antara "## vX.Y" dan "## " berikutnya).
block=$(awk -v v="$VERSION" '$0 ~ "^## "v"( |$)" {f=1; next} /^## / {f=0} f' "$ROOT/CHANGELOG.md")
[ -n "$block" ] || { echo "GAGAL: CHANGELOG.md tidak punya isi untuk $VERSION" >&2; exit 1; }

# Versi mesin tanpa detail commit: "v2.4.0 (gki... @ hash)" -> "v2.4.0".
engine=${SUSFS%% *}

# Markdown dibersihkan agar tempel polos di Telegram rapi: buang ** dan backtick.
# Bullet per bahasa: baris CHANGELOG yang memuat bendera, buang awalan "- 🇮🇩 " / "- 🇬🇧 ".
bullets() { # <bendera>
	printf '%s\n' "$block" | grep -F "$1" | sed -e "s/^[[:space:]]*-[[:space:]]*$1[[:space:]]*/• /" -e 's/\*//g' -e 's/`//g'
}

cat <<EOF
🛡️ hybrid_susfs $VERSION

Modul SUSFS untuk KernelSU — penyembunyian root (mesin simonpunk, WebUI sidex, fitur BRENE).

✨ Perubahan:
$(bullets "🇮🇩")

🔧 Mesin: SUSFS $engine
⬇️ Unduh: $URL

#hybrid_susfs #SUSFS #KernelSU
EOF
echo
echo "— — — — —"
echo
cat <<EOF
🛡️ hybrid_susfs $VERSION

SUSFS module for KernelSU — root hiding (simonpunk engine, sidex WebUI, BRENE features).

✨ Changes:
$(bullets "🇬🇧")

🔧 Engine: SUSFS $engine
⬇️ Download: $URL

#hybrid_susfs #SUSFS #KernelSU
EOF
