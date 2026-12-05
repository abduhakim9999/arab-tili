# Dars sahifalarini yasash uchun ish fayllari (zaxira)

Bu papka faqat Claude uchun. Sayt va bot shu fayllarsiz ham ishlaydi.

## Ichida
- `scratchpad/site/` — yig'uvchi `build.py` va shablonlar (index, tinglash, fel, shell, hdr.js va boshqalar).
- `scratchpad/hdr/` — dars boshidagi ovozlar (bismillah va boshqalar) hamda `hcfg.json`.
- `scratchpad/dNN/` — har bir darsning ma'lumotlari: `dataNN.py` (e'rob), `vocNN.py` (lug'at), `jmNN.py`, `quizNN.py`, `genNN.py`, suhbat ovozi `dlgNN.mp3`.
- `scratchpad/sarf/` — sarf sahifasi (`build_sarf.py`).
- `site/tarkib.py` + `site/tarkib.js` — «Таркиб» tugmasi: so'z ostidagi yozuvlar (IRB.k dan), шибҳи жумла/жумла qavslari, gap turi. build.py har darsga qo'llaydi.
- `site/hdr.js` — dars boshi: bismillah, (yangi ваҳданинг 1-darsida ваҳда), dars raqami. Qaysi darsda ваҳда chiqishi — build.py dagi `SHOWU`.
- `outputs/lessonNN/index.html` — yig'uvchi kiritadigan dars sahifalari. `genNN.py` dagi qolip `lesson71`.

## Tiklash (yangi sessiyada)
Avval: o'z tarmog'ing — `git switch -c ish/<nom> origin/tayyor` va `python3 src/build/ish.py boshla <nom> "nima" --fayl …` (05.12.2026 dan «tayyor tizimi» — `docs/texnik/01-sayt-joylash.md`; chatlar parallel ishlaydi, boshqa chatning band-belgisi to'xtatmaydi). Ish davomida `ish.py saqla`, tugagach `docs/yangi/<nom>.md` + `ish.py qosh`. `lock.sh check`/`on` faqat «joyla» va `sinov.sh` (main ga yozish) oldidan; joylashda `git rev-parse HEAD > .git/claude-base` (deploy.sh to'qnashuvni shu bo'yicha tekshiradi).

Yo'llar skriptlarda qattiq yozilgan, shuning uchun eski joylariga qaytariladi:

    S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
    mkdir -p "$S" /mnt/user-data/outputs
    cp -r src/build/scratchpad/. "$S"/
    cp -r src/build/outputs/. /mnt/user-data/outputs/
    cp icon-*.png "$S/site/"
    cp l74-9e9786c9.mp3 "$S/listen/l74.mp3"   # tinglash.html dagi joriy l74-….mp3

Agar `/tmp/...` yo'liga yozib bo'lmasa, skriptlardagi `S` yo'lini yangisiga almashtiring:

    grep -rl d13da55d src/build/scratchpad

## Yangi dars qo'shish
1. `dNN/` papkasini oldingi darsdan nusxalang (`d04` → `d05`); `dataNN.py`, `vocNN.py`, `jmNN.py`, `quizNN.py` ni yangilang.
2. Suhbat ovozini `align/in/cNN.mp3`, matnini `align/in/cNN.txt` ga qo'ying. GitHub `align` workflow `align/out/cNN.align.json` ni yasaydi.
3. `python3 genNN.py` → `/mnt/user-data/outputs/lessonNN/index.html`.
4. `site/build.py`: `LESSONS`, `UNIT`, kerak bo'lsa `HDR`/`DROP0` ga qo'shing, `VER` ni oshiring. Dars ikonkasi `site/index.tpl.html` dagi `ICO` da turadi.
5. `python3 build.py && python3 ../sarf/build_sarf.py /mnt/user-data/outputs/arab-tili/sarf.html`, keyin `/mnt/user-data/outputs/arab-tili/.` ni repoga nusxalab push qiling.

## Eslatma (29.10.2026)
Manba yorliqlari («Китобда йўқ», «Бизнинг китобда (N)», «ҳужжатдаги…», «Дарс ҳужжатида…») sahifalardan to'g'ridan-to'g'ri olib tashlangan.
Generator skriptlarda (d03, d04, d73, a70, irb/*92*, site/build.py) ular hali bor — darsni qayta yasasangiz, yorliqlarni ham olib tashlang.

## Eslatma (29.10.2026, kechki)
- GT (gap turi) — har gapning OXIRGI so'z raqami. 74/93-darslarda boshi yozilgan edi, oxiriga o'girildi (gen74.py, gen93.py).
- `site/tarkib.py`: ST_FIX (gap → исмийя/феълийя) va SJ_FIX (shibh jumla → yashirin so'z) — qo'lda qarorlar, qayta yasaganda saqlanadi.
- Rang yorlig'i CM da bo'lmasa so'z rangsiz qoladi: genNN.py dagi CM ga qo'shing yoki `CATOV.update(...)`.
- Joylash: faqat `bash src/build/deploy.sh "xabar"` (to'qnashuvni tekshiradi, versiyani oshiradi, push; rad etilsa qayta uradi). Joylash tugagach `sh src/build/lock.sh off`.
- Batafsil qoidalar: `docs/texnik.md` (texnika) va `docs/grammatika.md` (grammatika).

## Tinglash (29.10.2026)
- `tinglash.html` — eshitib o'rganish pleyeri: har dars uchun bitta yaxlit mp3 (telefon qulfda ham uzilmaydi), «Матн» va «Луғат» yo'laklari.
- 93-dars: `scratchpad/listen/mk93.py` (yordamchi `build_t.py`, ovoz matni `sp93.py`). Arabcha gap — dars ovozidan (93.html dagi TM bo'yicha, jimlikka tortib kesiladi); o'zbekcha — ElevenLabs «SARHAD-SIZ Narrator» (eleven_v4); lug'at arabchasi — «Mehdi VO». Natija `listen/l93.*`, `listen/v93.*`; build.py `LISTEN` dagi darslarga `v` (lug'at) yo'lagini ham qo'shadi.
