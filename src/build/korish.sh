#!/bin/bash
# github.io ko'rish manzili (14.11.2026, foydalanuvchi qarori; docs/texnik.md 1): `gh-pages` tarmog'ini yasaydi —
#   ildizda main (avvalgi github.io bilan bir xil), tayyor/ — ro'yxat. 05.12.2026 dan («tayyor tizimi», src/build/ish.py):
#   tayyor/hammasi/ — `tayyor` tarmog'i (joylanadigan hamma ish birga), tayyor/<nom>/ — ish/<nom> (ISHLAR.md da ishda/tayyor bo'lsa)
#   va eski tayyor-<nom> tarmoqlari (joylanmaganlari).
#   Vercel'ga tegmaydi (gh-pages va tayyor-* Vercel'da yig'ilmaydi). Ko'rish sahifalari natijasi alohida (korish-shim.js).
#   bash src/build/korish.sh          — yasaydi, push qilmaydi (tekshirish: KORISH_CHIQ=papka — fayllar shu papkaga ham chiqadi)
#   bash src/build/korish.sh --push   — gh-pages ga push (.github/workflows/korish.yml ham shuni qiladi)
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
H=src/build
git fetch -q --prune --depth=1 origin '+refs/heads/main:refs/remotes/origin/main' '+refs/heads/tayyor*:refs/remotes/origin/tayyor*' \
  '+refs/heads/ish/*:refs/remotes/origin/ish/*' '+refs/heads/ish-belgi:refs/remotes/origin/ish-belgi'

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
export GIT_INDEX_FILE=$TMP/index
# saytga chiqmaydiganlar (_config.yml exclude + server/yig'ish fayllari)
CHIQMAYDI="src align docs .github api CLAUDE.md WORKING.txt _config.yml vercel-build.sh vercel-ignore.sh .vercelignore .gitignore"
olib() { local x; for x in $CHIQMAYDI; do git rm -r -q -f --cached --ignore-unmatch -- "$1$x" >/dev/null; done; }
qoy() { git update-index --add --cacheinfo "100644,$1,$2"; }
# main'ga to'liq qo'shilgan tayyor tarmoq (compare: ahead_by = 0) ro'yxatga chiqmaydi — faqat Actions'da (GITHUB_TOKEN bor)
birlashgan() {
  [ -n "${GITHUB_TOKEN:-}" ] && [ -n "${GITHUB_REPOSITORY:-}" ] || return 1
  local a; a=$(curl -fsS -H "Authorization: Bearer $GITHUB_TOKEN" -H "Accept: application/vnd.github+json" \
    "https://api.github.com/repos/$GITHUB_REPOSITORY/compare/main...$1" | python3 -c 'import sys,json;print(json.load(sys.stdin).get("ahead_by",""))') || return 1
  [ "$a" = 0 ]
}

# saytga chiqqan tayyor tarmoq (15.11.2026, foydalanuvchi: ro'yxat tartibli tursin): deploy.sh «joyla»da main'dagi
#   src/build/joylangan.txt ga «nom commit» yozadi — tarmoq o'sha commitda tursa ro'yxatga chiqmaydi (yangi ish qo'shilsa — yana chiqadi).
#   Joylash main'ga squash bilan bo'lgani uchun birlashgan() (ahead_by = 0) bunday tarmoqni topa olmaydi
JOYLANGAN=$(git show origin/main:src/build/joylangan.txt 2>/dev/null || true)
joylangan() { grep -qx "$1 $(git rev-parse "origin/$1")" <<< "$JOYLANGAN"; }

git read-tree origin/main
olib ''
qoy "$(git show origin/main:sw.js | python3 $H/korish.py sw | git hash-object -w --stdin)" sw.js
qoy "$(printf '' | git hash-object -w --stdin)" .nojekyll

ROY=()
# bitta tarmoqni tayyor/<nom>/ ga qo'yadi:  joy NOM REF HOLAT [XABAR] [OCHISH — ro'yxat havolasi ochadigan joy, 09.12.2026]
joy() {
  local n=$1 r=$2 p="tayyor/$1/" f
  git read-tree --prefix="$p" "$r"
  olib "$p"
  for f in $(git ls-files -- "$p" | grep '\.html$'); do
    qoy "$(git show "$r:${f#$p}" | python3 $H/korish.py shim "$n" | git hash-object -w --stdin)" "$f"
  done
  ROY+=("$n"$'\t'"$(TZ=Asia/Tashkent git log -1 --format=%cd --date=format:'%d.%m %H:%M' "$r")"$'\t'"${4:-$(git log -1 --format=%s "$r")}"$'\t'"$3"$'\t'"${5:-}")   # TAB bilan: xabarda «:» bo'ladi
}

ISHLAR=$(git show origin/ish-belgi:ISHLAR.md 2>/dev/null || true)
# 1) tayyor — «joyla»da saytga chiqadigan holat (main bilan farqi bo'lsa); ostida — ichidagi ishlarning o'zgargan joyi (ish.py --ochish)
if git rev-parse -q --verify origin/tayyor >/dev/null && [ "$(git rev-parse 'origin/tayyor^{tree}')" != "$(git rev-parse 'origin/main^{tree}')" ]; then
  joy hammasi origin/tayyor joylanadi "Ҳамма тайёр ишлар бирга — «жойла»да сайтга шу чиқади" "$(python3 $H/korish.py ochish --hammasi <<< "$ISHLAR")"
fi

# 2) ish/<nom> — ISHLAR.md (ish-belgi) da «ishda» / «tayyor» / «patch» bo'lsa
holat() { awk -F'|' -v n="$1" '{a=$2; b=$3; gsub(/^ +| +$/,"",a); gsub(/^ +| +$/,"",b)} a==n {print b; exit}' <<< "$ISHLAR"; }
for r in $(git for-each-ref --format='%(refname:strip=3)' 'refs/remotes/origin/ish/'); do
  n=${r#ish/}; h=$(holat "$n")
  case "$h" in ishda|tayyor|patch) joy "$n" "origin/$r" "$h" "" "$(python3 $H/korish.py ochish "$n" <<< "$ISHLAR")" ;; *) echo "$r — ro'yxatda faol emas (${h:-—}), ko'rsatilmaydi" ;; esac
done

# 3) eski tayyor-<nom> tarmoqlari (05.12.2026 gacha) — joylanmaganlari
for r in $(git for-each-ref --format='%(refname:strip=3)' 'refs/remotes/origin/tayyor-*'); do
  if birlashgan "$r"; then echo "$r — main'ga qo'shilgan, ko'rsatilmaydi"; continue; fi
  if joylangan "$r"; then echo "$r — saytga chiqqan (joylangan.txt), ko'rsatilmaydi"; continue; fi
  [ -n "$(git ls-files -- "tayyor/${r#tayyor-}/" | head -1)" ] && { echo "$r — tayyor/${r#tayyor-}/ band (ish/ bor), ko'rsatilmaydi"; continue; }
  joy "${r#tayyor-}" "origin/$r" eski
done
qoy "$(python3 $H/korish.py royxat "${ROY[@]}" | git hash-object -w --stdin)" tayyor/index.html

T=$(git write-tree)
echo "korish: main $(git rev-parse --short origin/main) + ${#ROY[@]} ta tayyor: ${ROY[*]%%$'\t'*}"
if [ -n "${KORISH_CHIQ:-}" ]; then mkdir -p "$KORISH_CHIQ"; git archive "$T" | tar -x -C "$KORISH_CHIQ"; echo "fayllar: $KORISH_CHIQ"; fi
if [ "${1:-}" = --push ]; then
  if git fetch -q --depth=1 origin gh-pages 2>/dev/null && [ "$(git rev-parse FETCH_HEAD^{tree})" = "$T" ]; then echo "o'zgarish yo'q"; exit 0; fi
  C=$(git commit-tree "$T" -m "korish: main $(git rev-parse --short origin/main) + ${#ROY[@]} ta tayyor")
  git push -q -f origin "$C:refs/heads/gh-pages"
  echo "gh-pages yangilandi"
fi
