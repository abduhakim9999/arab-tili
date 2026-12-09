# Texnika — 9-bo'lim (asosiy fayl: `docs/texnik.md`)

## 9. Текшириш

- Playwright: 390px, кундузи ва тунда, Таркиб ёқилган (`bol()`), олдин `localStorage fe-tour=1`; консол хатоси йўқ; `tinglash.html?d=NN` ҳам.
- Аудиони ўртадан ўқиш учун Range қўллайдиган сервер керак (скриншот учун http.server етади).
- Автоматик аудит: рангсиз рол сўзлари йўқ (атайлабдан ташқари); турисиз гап фақат атайлабкилар; бўш рамка йўқ; tarkib.apply() саҳифадаги TKG/TKT ни айнан такрорлайди.
- Kirish (17-bo'lim): Telegramdan tashqarida 1-darsdan boshqa sahifani «Давом этиш учун киринг» oynasi yopadi — sinovda `localStorage baza-tg=1` (kirgan o'quvchi).
- Sayt kirish kodi (26.11.2026 dan, 22-bo'lim): hamma sahifada kod oynasi chiqadi, github.io ko'rish sahifasida ham. Avtomat skrinshot kod oynasidan o'tolmasa — o'zgargan funksiya `node` bilan alohida sinaladi, ko'rinishni foydalanuvchi ko'rish sahifasida ko'radi (28.11.2026: kod oynasini sinov uchun chetlab o'tish so'ralmasdan qilinmaydi).
- **Tarkib bo'laklari va gap turi mosligi** (09.12.2026): `python3 src/build/tkg_tekshir.py [NN …] [--yoz]` — darsdagi `TKG`/`TKT` ni `IRB`/`GT` dan generator (`src/build/scratchpad/site/tarkib.py` `groups`) bilan qayta hisoblab solishtiradi; dars matnidan qator qo'shilsa / olib tashlansa — albatta (70-dars, 08.12.2026: `TKG`/`TKT` siljitilmay qolib, 7–17-gaplarda boshqa gapning ramkasi va yashirin so'zi chiqqan). Ma'lum istisno — 72-dars 11-gap `TKT` (qo'lda). Yana tekshiradi (10.12.2026, foydalanuvchi: «Bundan keyin hato bo'lmasin»): qatorli ma'lumot (`IRB`, `GT`, `QMP`, `QUR`, `TRK`, `QOV`, `TKG`, `TKT`, `CATOV`) gap va so'z sonidan oshmasin, `TR`/`CK` uzunligi gap soniga teng, `IRB` dagi so'z matndagi so'zning o'zi — siljishni ushlaydi (eski 70-darsni ushlaganini sinab ko'rildi). **«joyla»da majburiy:** `deploy.sh` `tekshir_data.py` dan keyin ishga tushiradi — mos bo'lmasa joylash to'xtaydi (exit 9).
