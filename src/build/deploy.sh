#!/bin/bash
# Saytga xavfsiz joylash (repo ildizidan):  bash src/build/deploy.sh "commit xabari" [fayl ...]
# 1) boshqa chat o'zgartirgan fayllarni ustidan yozib yubormaslikni tekshiradi (BASE — ish boshlangan commit),
# 2) eng yangi main ustiga qo'yadi, 3) versiyani oshiradi, 4) push; rad etilsa qaytadan urinadi.
# BASE: muhit tiklanganda yoziladi:  git rev-parse HEAD > .git/claude-base
set -e
MSG="$1"; shift || true
[ -n "$MSG" ] || { echo "Ishlatish: bash src/build/deploy.sh \"xabar\" [fayllar]"; exit 1; }
BASE=$(cat .git/claude-base 2>/dev/null || echo "")
for TRY in 1 2 3; do
  git fetch -q origin main
  if [ -n "$BASE" ]; then
    MINE=$( { git diff --name-only HEAD; git diff --name-only --cached; git ls-files --others --exclude-standard; git diff --name-only "$BASE" HEAD; } | sort -u)
    THEIRS=$(git diff --name-only "$BASE" origin/main | sort -u)
    CLASH=$(printf '%s\n' "$MINE" | grep -Fxf - <(printf '%s\n' "$THEIRS") 2>/dev/null | grep -v -E '^(sw\.js|index\.html|src/build/scratchpad/site/(build\.py|index\.tpl\.html)|src/build/joylangan\.txt|align/out/.*)$' || true)
    if [ -n "$CLASH" ]; then
      echo "TO'XTA: bu fayllarni ish davomida boshqa chat ham o'zgartirgan:"; echo "$CLASH"
      echo "Yechim: o'sha fayllarni origin/main dagi yangi nusxasidan olib, faqat o'z o'zgarishingni qayta kirit."; exit 2
    fi
  fi
  git stash -q --include-untracked || true
  git reset -q --hard origin/main
  git stash pop -q || { echo "TO'XTA: stash qo'yishda to'qnashuv"; exit 3; }
  git sparse-checkout add docs align src/build data >/dev/null 2>&1 || true
  # data/ (lug'at, mashq, qoida — ilova va «Такрорлаш» o'qiydi) dars sahifalariga mos bo'lsin — docs/texnik.md 14
  if [ -f src/build/tekshir_data.py ] && [ -d data ]; then python3 src/build/tekshir_data.py || { echo "TO'XTA: data/ eskirgan yoki buzilgan"; exit 5; }; fi
  # dars ma'lumoti mosligi (09.12.2026, foydalanuvchi: «Bundan keyin hato bo'lmasin»): TKG/TKT generatorga mos, qatorli ma'lumot siljimagan
  # (70-dars, 08.12.2026: gaplar olib tashlanganda TKG/TKT eski qolib, 7–17-gaplarda boshqa gapning ramkasi chiqqan) — docs/texnik/09-tekshirish.md
  if [ -f src/build/tkg_tekshir.py ]; then TK=$(python3 src/build/tkg_tekshir.py 2>&1) || { printf '%s\n' "$TK" | grep -v ': mos$'; echo "TO'XTA: dars ma'lumoti mos emas — python3 src/build/tkg_tekshir.py NN (TKG/TKT farqi bo'lsa --yoz)"; exit 9; }; fi
  # tarkib ko'rinishi (13.12.2026, foydalanuvchi: «Endi bunday bo'lmaydimi» → «Ha to'g'irla»): JS xato, so'z oynasi, «Қоидалар», yashirin so'z
  # gap boshidagi وَ / فَـ dan oldin qolmasin (ghvav) — Playwright va Chrome bo'lsa; docs/tarkib-korinishi.md «Hazf»
  if [ -f src/build/t3tekshir.py ] && [ -x /usr/bin/google-chrome ] && python3 -c 'import playwright' 2>/dev/null; then T3=$(python3 src/build/t3tekshir.py --tez 2>&1) || { printf '%s\n' "$T3" | grep -E 'XATO|^ +(jsxato|irbsiz|oynasiz|qtsiz|ghvav|kanaip|zamirrang) '; echo "TO'XTA: tarkib ko'rinishi xatosi — python3 src/build/t3tekshir.py NN (docs/tarkib-korinishi.md)"; exit 13; }; fi
  # zoida harf (09.12.2026, foydalanuvchi, 1-bob yakuni بِخَيْرٍ: «hammasini to'g'irlaymiz bundan keyin bo'lmaydigan qilib»): tahlildagi har «зоида» —
  # qoidasi bor joyda (لَيْسَ xabari, بِحَسْبِ, لِمَاذَا…) yoki ixtilofli ruxsat ⚖️ bilan; lug'atdagi «зоида жар ҳарфи» tahlilga mos — docs/texnik/09-tekshirish.md
  if [ -f src/build/zoida_tekshir.py ]; then ZT=$(python3 src/build/zoida_tekshir.py 2>&1) || { printf '%s\n' "$ZT"; echo "TO'XTA: zoida harf qoidasiz — grammatika fayli 4.6 «Zoida harf sharti», src/build/zoida.json (python3 src/build/zoida_tekshir.py)"; exit 12; }; fi
  # o'zbekcha imlo: so'z + qo'shimcha (09.12.2026, foydalanuvchi, 99-dars: «Nega Shudan deb yozilgan?» → «bundan keyin bunday xato bo'lmaydigan bo'lsin»):
  # «шу{дан}» kabi — olmosh + qo'shimcha orada «н»siz, мен/сен + -ни, к/қ/ғ + -га — docs/qoidalar/tarjima.md 5
  if [ -f src/build/imlo_tekshir.py ]; then IM=$(python3 src/build/imlo_tekshir.py 2>&1) || { printf '%s\n' "$IM"; echo "TO'XTA: o'zbekcha imlo xatosi — manbada tuzating (python3 src/build/imlo_tekshir.py)"; exit 10; }; fi
  # ovoz balandligi (26.12.2026, foydalanuvchi: «bismillah degan joyida baland aytib yuboryapti»): yangi/almashgan dars audiosida hamma bo'lak
  # teng — docs/texnik/06-ovozlar.md «Ovoz balandligi». Ko'p dars birga almashsa (> 8) — hammasi o'lchanmaydi, birinchi 8 tasi
  if [ -f src/build/ovoz_teng.py ] && python3 -c 'import numpy, scipy' 2>/dev/null && command -v ffmpeg >/dev/null 2>&1; then
    # --no-renames: ozgina o'zgargan audio git uchun «nomi o'zgargan» (R) — usiz ro'yxatga tushmay, tekshirilmay qolardi (28.12.2026, 3-dars)
    ODH=$( { git diff --no-renames --name-only --diff-filter=AM origin/main; git ls-files --others --exclude-standard; } | sed -n -E 's/^[alt]([0-9]+)-[0-9a-f]{8}\.mp3$/\1/p' | sort -un)
    OD=$(printf '%s\n' $ODH | head -8)
    if [ -n "$OD" ]; then OV=$(python3 src/build/ovoz_teng.py --tekshir $OD 2>&1) || { printf '%s\n' "$OV"; echo "TO'XTA: ovoz balandligi notekis — python3 src/build/ovoz_teng.py $(echo $OD), keyin qayta"; exit 15; }; fi
    # bo'lak oxiridagi sokin undosh (ث ف س ح …) kesilib qolmasin (28.12.2026, foydalanuvchi, 3-dars «الدرس الثالي deyapti»: «Bunday xato bo'lmasin») — docs/texnik/06-ovozlar.md «Klip oxirini kesish»
    if [ -n "$ODH" ] && [ -f src/build/ovoz_oxiri.py ]; then OX=$(python3 src/build/ovoz_oxiri.py $ODH 2>&1) || { printf '%s\n' "$OX"; echo "TO'XTA: ovoz oxirida harf yo'q yoki kesilgan — klip manbasini tekshirib, shu bo'lakni qayta qo'ying (python3 src/build/ovoz_oxiri.py $(echo $ODH))"; exit 17; }; fi
    # dars raqami / bob nomi vaqf bilan tugasin («السَّادِسْ»; 6-dars «…disu», 28.12.2026 «Bunday xatolar bo'lmasin») — sarlavhasi eshitib tekshirilmagan audio joylanmaydi
    if [ -n "$ODH" ] && [ -f src/build/ovoz_vaqf.py ]; then OW=$(python3 src/build/ovoz_vaqf.py --tekshir $ODH 2>&1) || { printf '%s\n' "$OW"; echo "TO'XTA: python3 src/build/ovoz_vaqf.py $(echo $ODH) (pulsiz; model yuklanmasa — spektrogrammada ko'rib --qolda NN «sabab»)"; exit 18; }; fi
  fi
  # so'z kartasi variantlari (09.12.2026, foydalanuvchi, 91-dars بِـ... kartasi: «Hammasini tuzat bunday hato bo'lmasin»): to'g'ri javob bitta,
  # chalg'ituvchi javobni o'z ichiga olmaydi / iborasi emas, variantlar o'zaro ichma-ich emas — docs/texnik/14-takror-malumot.md «Variantlar tekshiruvi»
  if [ -f src/build/variant_tekshir.js ] && command -v node >/dev/null 2>&1; then VT=$(node src/build/variant_tekshir.js --marta 4 2>&1) || { printf '%s\n' "$VT" | tail -25; echo "TO'XTA: so'z kartasi variantida xato — node src/build/variant_tekshir.js (takror.js variant() yoki lug'at ma'nosini tuzating)"; exit 11; }; fi
  # ball qoidasi (28.12.2026): takror.js, sahifa va server bir xil; kunlik olov boshlanish kuni (REY.OLV) — joylash kunining ertasi — docs/texnik/19-mashq-reyting.md «Kunlik olov»
  if [ -f src/build/ball_tekshir.js ] && command -v node >/dev/null 2>&1; then BT=$(node src/build/ball_tekshir.js 2>&1) || { printf '%s\n' "$BT" | grep XATO | head; echo "TO'XTA: ball qoidasida xato — node src/build/ball_tekshir.js (OLV yozuvi chiqsa: takror.js REY.OLV ni ko'rsatilgan songa o'zgartiring)"; exit 16; }; fi
  # «Эъроб» savollari mazmuni (14.12.2026, foydalanuvchi, 101-dars أَشْهَرِ «مِنْ сабаб жар»: «Hammasini tuzat bunday bolmasin keyin»):
  # javob tahlilga mos, «Нима учун …?» chalg'ituvchisi so'z haqida rost gap emas (yarim to'g'ri) — docs/texnik/23-savollar.md «Yarim to'g'ri chalg'ituvchi»
  if [ -f src/build/savol_mos.py ] && [ -d data ]; then SM=$(python3 src/build/savol_mos.py --xato 2>&1) || { printf '%s\n' "$SM" | grep XATO | head -20; echo "TO'XTA: «Эъроб» savolida xato — src/build/savol-tuzatish.json ni tuzating (python3 src/build/savol_mos.py NN)"; exit 14; }; fi
  # «Йўл» tugunlaridagi dars ikonkalari bosh sahifadagi ICO dan (docs/texnik.md 15) — har joylashda yangilanadi
  if [ -f src/build/ikonka.py ]; then python3 src/build/ikonka.py >/dev/null || { echo "TO'XTA: ikonka.py ishlamadi"; exit 6; }; fi
  # Ruscha versiya (docs/texnik.md 12): kod bitta — o'zbekcha dars yoki umumiy kod o'zgarsa, ruschasi ham o'zgaradi.
  # ruN.html va ru-index.js har joylashda qayta yasaladi; ruscha matni yo'q joy bo'lsa (Playwright bo'lsa tekshiriladi) — to'xtaydi.
  if [ -f src/ru/build.py ] && ls ru[0-9]*.html >/dev/null 2>&1; then
    python3 src/ru/build.py --hammasi --index --out . >/dev/null || { echo "TO'XTA: ruscha qayta yasalmadi (src/ru/build.py)"; exit 7; }
    CH=$( { git diff --name-only origin/main; git ls-files --others --exclude-standard; } | sort -u)
    if printf '%s\n' "$CH" | grep -qE '^((yol|takror|qoidalar|yana|sozlamalar|nahv|[0-9]+)\.html|(qobiq|takror|tg|baza|shell|tarkib2|tarkib3|ru|ru-index)\.js|data/.*|src/ru/.*)$'; then
      if [ -x /usr/bin/google-chrome ] && python3 -c 'import playwright' 2>/dev/null; then
        RT=$(python3 src/ru/tekshir/qobiq.py . 2>&1 || true)
        printf '%s\n' "$RT" | grep -q '^MISS (0)' && printf '%s\n' "$RT" | grep -q '^XATO (0)' || {
          printf '%s\n' "$RT" | sed -n '/^MISS/,/^UZ LEFT/p;/^XATO/,$p' | head -40
          echo "TO'XTA: ruscha rejimda tarjimasi yo'q matn yoki xato bor — src/ru/lugat-qobiq.txt ga qo'shing (docs/texnik.md 12)"; exit 8; }
        for f in $(printf '%s\n' "$CH" | grep -E '^[0-9]+\.html$'); do
          n=${f%.html}; [ -f "ru$n.html" ] || continue
          RT=$(python3 src/ru/tekshir/harvest.py . "ru$n.html" "$(mktemp -d)" 2>&1 || true)
          printf '%s\n' "$RT" | grep -q 'MISS (0)' || { printf '%s\n' "$RT" | grep -A15 'MISS (' | head -20; echo "TO'XTA: ru$n.html da tarjimasi yo'q matn — src/ru/d$(printf %02d "$n").txt yoki lugat-umumiy.txt ga qo'shing"; exit 8; }
          if grep -q 'src="tarkib3.js"' "ru$n.html"; then   # yangi tarkib ko'rinishi ruschada (23.11.2026; src/ru/build.py RU_TK3_ESKI dan tashqari darslar)
            RT=$(python3 src/ru/tekshir/t3ru.py . "ru$n.html" 2>&1 || true)
            printf '%s\n' "$RT" | grep -q '^MISS (0)' && printf '%s\n' "$RT" | grep -q '^UZ LEFT (0)' && printf '%s\n' "$RT" | grep -q '^ERRORS (0)' || { printf '%s\n' "$RT" | head -30; echo "TO'XTA: ru$n.html Таркибида tarjimasi yo'q matn — lugat-umumiy.txt / d$(printf %02d "$n").txt, kartalar — src/ru/qt-ru.json"; exit 8; }
          fi
        done
      else echo "ESLATMA: Playwright/Chrome yo'q — ruscha matn tekshiruvi (src/ru/tekshir/qobiq.py, harvest.py) o'tkazilmadi"; fi
    fi
  fi
  # saytga chiqayotgan tayyor tarmoqlar (15.11.2026; korish.sh ularni /tayyor/ ro'yxatida ko'rsatmaydi): «joyla»da birlashtirilgan,
  # ya'ni biror mahalliy tarmoqda (birlash, o'z ishi) bor origin/tayyor-* — «nom commit» src/build/joylangan.txt ga
  for R in $(git for-each-ref --format='%(refname:strip=3)=%(objectname)' 'refs/remotes/origin/tayyor-*'); do
    N=${R%%=*}; S=${R#*=}
    [ -n "$(git branch --contains "$S" 2>/dev/null)" ] || continue
    touch src/build/joylangan.txt; { grep -v "^$N " src/build/joylangan.txt || true; echo "$N $S"; } | sort > src/build/joylangan.tmp
    mv src/build/joylangan.tmp src/build/joylangan.txt
  done
  sh src/build/bump.sh
  git rm -q --ignore-unmatch 'sinov-*' >/dev/null 2>&1 || true  # sinov fayllari (sahifa, js, json) asosiy joylashda o'chadi
  git add --sparse -A ${@:-.}
  git add --sparse sw.js index.html src/build/scratchpad/site/build.py src/build/scratchpad/site/index.tpl.html
  [ -f src/build/joylangan.txt ] && git add --sparse src/build/joylangan.txt
  git commit -q -m "$MSG" -m "${CLAUDE_IMZO:-Co-Authored-By: Claude <noreply@anthropic.com>}" || true
  if git push -q origin HEAD:main; then
    git rev-parse HEAD > .git/claude-base; echo "Joylandi: $(grep "^var C" sw.js)"; exit 0
  fi
  echo "Push rad etildi (boshqa chat joyladi) — qayta urinish $TRY"; git reset -q --soft HEAD~1
done
echo "TO'XTA: 3 marta urinib bo'lmadi"; exit 4
