# Keyingi rejalar (hali qilinmagan)

Foydalanuvchi aytganda qilinadi. Qilingani shu yerdan o'chirilib, tegishli joyga (texnik.md / CLAUDE.md) yoziladi.
Manba: 11.11.2026 tadqiqoti (Claude Docs: «Arab Tili loyihasi: yo'lga qo'yilganlik tadqiqoti»).

## 0. Hamma narsa akkaunt orqali — qilindi (saytda 14.11.2026 dan; `docs/texnik/17-server-saqlash.md`)
Qolgani:
- Telegram'da va ikkinchi telefonda sinash (kirish, ism, natija va sozlamalar tiklanishi) — foydalanuvchi.
- Takror tarixini ixchamlash: `takror-j` har javobni saqlaydi va o'sib boradi (hujjat chegarasi 600 KB `MAX`). 18.11.2026 da foydalanuvchi «kerak emas» degan — chegaraga yaqinlashsa qayta so'raladi.
- O'quvchilar ko'payganda yoki pullik versiyada — Vercel Pro (bepul tarif faqat notijorat foydalanish uchun).

## 1. O'quvchi taraqqiyoti: takror, reyting, ilova (foydalanuvchi qarorlari, 12.11.2026)
> 23.12.2026: bu bo'lim — 12–14.11.2026 dagi reja (tarix). Takror, server, reyting, «Билган» va «Мустаҳкам», 🔥 kunlar — qilingan va saytda; hozirgi qoidalar — `docs/texnik/14-takror-malumot.md`, `17-server-saqlash.md`, `19-mashq-reyting.md`. Hali qilinmagani: qoidalar xaritasi, botdan eslatma, daraja testi, Android / Apple ilova.

- **Yangi reja (14.11.2026, foydalanuvchi qarori):** A) bot guruh ishlari ilovadan ajratildi — qilindi (`docs/texnik.md` 8); pastki tugmalar Бош саҳифа · Машқ · Рейтинг · Қоидалар · Яна, «Машқ» va «Рейтинг» ekranlari (2-variant) — qilindi va saytda (14.11.2026; `docs/texnik.md` 19). B) «Феъллар» — **bekor** (14.11.2026, foydalanuvchi): bo'lim ilovadan olib tashlandi, 200 fe'l va ovozlari `fq/` da saqlanadi — darslarda shu fe'llar kelganda ishlatiladi (`docs/texnik.md` 7); Сарф «Қоидалар»da qoladi. **C1) reyting serveri — qilindi** (15.11.2026, `docs/texnik.md` 19; Upstash Redis ulanishi kerak). («Рейтингда кўринмаслик», ism tekshiruvi va takror tarixini ixchamlash — 18.11.2026 da foydalanuvchi «kerak emas» dedi.) C2) o'quvchilar ko'paysa — 30 kishilik ligalar, 🔥 streak. Blob bepul yozish chegarasi (oyiga 2 000) — C1 da hisoblab ko'riladi.
Qilingan qismi — `docs/texnik.md` 14 (ma'lumot fayllari, «Такрорлаш» sinovi).
- **Qarorlar:** sayt, Telegram Mini App va kelajakdagi app — bitta server, bitta hisob, bitta kod. Hisob ichki raqam bilan; kirish hozir Telegram, keyin Google va Apple. Natijalar avval qurilmada (oflayn), keyin serverga sinxronlanadi. Taxallusni o'quvchi o'zi yozadi (takrorlanmasin, nojo'ya so'z o'tmasin). So'z, mashq savoli va qoida belgilari — o'zgarmas raqamli `data/` fayllarida. Takror va ball hisobi alohida modul (`takror.js`); reyting serverda hisoblanadi (aldab bo'lmasin). Hozirgi «Машқ» qoidalari o'zgarmaydi; takror — alohida bo'lim. Xavfsizlik va o'quvchi ma'lumotlari maxfiyligiga e'tibor.
- **Qamrov:** takror va reyting 1-kitob boshidan; yangi dars qo'shilsa o'zi kiradi. 2-kitob darslari hozircha kirmaydi. Atoqli otlar va harflar takrorga kirmaydi.
- **Funksiyalar:** 1) oraliqli takror (FSRS, ~90%); 2) faol eslash kartalari (arabcha → ma'no, ma'no → arabcha, ovoz → ma'no, so'z oxiri harakati); 3) «Билган сўзларим»; 4) qoidalar xaritasi (savollar qoida belgilari bilan — qaysi qoida mustahkam, qaysi zaif); 5) kunlik maqsad, streak (muzlatish bilan), taqvimda faollik; 6) haftalik reyting/liga (taxallus; ball faqat to'g'ri takror va yangi o'zlashtirilgan so'z uchun); 7) eslatma (hozir bot, appda push); 8) kitob darslari asosidagi o'z daraja shkalasi va daraja testi (A1–C2 yozilmaydi); 9) statistika (so'zlar, takrorlar, aniqlik, vaqt).
- **Bosqichlar:** 1) ma'lumot fayllari — qilindi; 2) bitta darsda sinov (kartalar, FSRS, hisoblagich) — 1-dars, saytga joylandi 12.11.2026 (keyingisi: 2–9-darslarni ochish); 3) server va hisob; 4) reyting, streak, eslatma; 5) Android app (o'rta yo'l: haqiqiy qobiq — pleyer, push, oflayn; darslar saytdan) → Play Market; 6) rivojlantirish, daraja testi, fikrlar; 7) to'laqonli Android app (o'sha server va ma'lumotlar); 8) Apple.
- **Ochiq:** 2 tugma va kuniga 10 yangi so'z — Claude tavsiyasi bilan qo'yildi. «Bilgan» chegarasi 13.11.2026 da foydalanuvchi qarori bilan 21 kun, «mustahkam» 90 kun + ikki tomonlama bo'ldi (`docs/texnik.md` 14; sinovda). O'zini baholash (Билдим) reyting ballida qanday hisoblanishi — 4-bosqichda hal qilinadi.

- **«Йўл», so'z bazasi va «Созламалар» — asosiy saytga joylandi (13.11.2026; tafsilot `docs/texnik.md` 15–16).** Qolgani: 1) foydalanuvchi telefonda ko'rib izoh beradi → tuzatish; 2) dars sahifasida qulf, ruscha; 3) serverda saqlash qilindi (`docs/texnik.md` 17) — keyingisi: jurnalni siqish (kartalar holatini saqlash), dars holatini ham serverga qo'shish, shu baza ustiga reyting. ElevenLabs'da 13.11 da jami ≈2317 kredit ketgan (1-bob rasmi, yo'l g'oyalari, 6 ta bob foni, 5 ta bob kartasi rasmi).
- **«Луғат» bitta ekran (takror + lug'at + mashq) — asosiy saytga joylandi (13.11.2026; `docs/texnik.md` 14).** Qolgani: so'zlarga maydaroq tur belgisi (sifat, zarf…) — faqat dars hujjati asosida, foydalanuvchi so'rasa; fe'l/ko'plik shakl kartalari uchun kunlik chegara (`yangiQosh`) ni tajribada ko'rib sozlash.
- **Bitta qobiq — asosiy saytga joylandi (13.11.2026; `docs/texnik.md` 18).** Qolgani: 1) foydalanuvchi telefonda va Telegram ichida tekshiradi (ilova ochilishi, «orqaga», «Telegram орқали кириш») → tuzatish; 2) xarita va qobiqning ruschasi (hozir ruscha rejimda eski bosh sahifa); 3) dars oxirida «Кейинги дарс» tugmasi; 4) dars sahifasidagi «билмайман» belgisi `soz.a` ni ham olib tashlasin (`shell.js`; hozir `wOl()` o'qiganda tuzatadi); 5) so'z saralangandan keyin «такрор» soni darhol yangilansin (hozir «Такрорлаш» ochilganda).
- **So'z bazasi va «Луғат» (13.11.2026, foydalanuvchi qarori; sinovda):** qilindi — dars oxirida so'zlarni saralash (bilmaganlar belgilanadi), bob imtihonida bilmaganlarning hammasi + tekshiruv, xato so'z qayta so'raladi, «Такрорлаш» ichida «Луғат» yorlig'i (holat, daraja, statistika, qidiruv), harf va olmoshlar bazada, dars ichida «билмайман» belgisi (hamma darslar, `shell.js`), ko'plik va muannas ko'rsatiladi, «Машқ» yorlig'i — Сўзлар / Феъллар / Ҳарфлар mashqlari (`docs/texnik.md` 15). **Navbatda:** fe'l shakllari va ko'pliklarni ham takror jadvaliga (FSRS) kiritish; harf turi izohi yo'q harflarga tur qo'shish (dars hujjati/grammatika fayli bo'yicha); matndagi so'zni lug'at yozuviga bog'lash (so'z oynasidan belgilash uchun);

## 2. Repo va joylash tartibi
- ~~Ish belgisi (`lock.sh`)~~ (14.11.2026 — `ish-belgi` tarmog'ida), sinov (`sinov.sh`) va align fayllarini `main` dan alohida tarmoqqa chiqarish: Vercel'da 21 yig'ishdan 4 tasi reliz edi (10–11.11). Sinov havolasi o'zgaradi — avval kelishiladi.
- Push paytida yengil avtomat tekshiruv (GitHub Actions): sahifa ochiladimi, `sw.js` FILES dagi fayllar bormi.
- Yig'ishni tiklanadigan qilish: skriptlardagi eski sessiya yo'li (`d13da55d…`, 23 fayl) o'rniga bitta o'zgaruvchi; `shell.js`, `shell.css`, `tg.js` uchun bitta manba (ildiz va `src/build` farq qiladi).
- Audio'ni git tarixidan tashqarida saqlash (masalan Cloudflare R2 — mobil ilova rejasida): tarixda 2530 mp3, 374 MB; oyiga ~340 MB o'sish.
  - Qachon boshlanadi: GitHub'dagi repo hajmi **700–800 MB** ga yetganda (foydalanuvchi qarori, 11.11.2026; o'shanda 337 MB). GitHub: 1 GB gacha tavsiya, 5 GB dan ogohlantiradi, bitta fayl 100 MB dan katta bo'lsa qabul qilmaydi. Hajmni ko'rish: `gh api -X GET search/repositories -f q='repo:abduhakim9999/arab-tili' --jq '.items[0].size'` (KB).
  - `src/build/scratchpad/` dagi mp3 lar repodan olinmaydi: ~37 MB — Eshitish manba ovozlari (pullik, qayta yig'ish uchun kerak); saytdagisi bilan bir xillari git'da qo'shimcha joy olmaydi.
- Ochiq savol: Vercel bepul tarifida kunlik joylash chegarasi.

## 3. Play Market
- `action-capacitor-android` (GitHub Actions'da saytdan Android ilova), `awesome-capacitor` ro'yxati.

## 4. Videolar / oyat misollari (kerak bo'lsa)
- `quran-align` (cpfair): qorilar ovozida har so'z vaqti — oyat misolida so'z yonishi uchun.

## 5. Tarmoqlar
- Ish tartibi — «tayyor tizimi» (`docs/texnik/01-sayt-joylash.md`): bitta `tayyor`, har chat `ish/<nom>`.
- 23.12.2026: saytga chiqib bo'lgan eski tarmoqlar yig'ilib qolgan (161 ta `tayyor-*`, 100 dan ortiq `ish/*`) — zarari yo'q, ro'yxatlarda ko'rinmaydi. Sessiya o'chira olmaydi; tozalash usuli foydalanuvchi qaroriga. `main`, `tayyor`, `ish-belgi`, `gh-pages` qoladi.

## 6. Bepul ovoz — VoiceStudio / OmniVoice (sinaldi 11.11.2026)
- Model `k2-fsa/OmniVoice` (pip `omnivoice`, 3.3 GB, HuggingFace'dan yuklanadi) Claude bulut kompyuterida videokartasiz ishladi: yuklash 22 s, so'z ~18 s, gap ~23 s. ElevenLabs krediti ketmaydi.
- Til kodlari: arabcha fusha — `arb` (`ar` tanilmaydi), o'zbekcha — `uz`.
- O'z ovozi: foydalanuvchi eshitib «yaxshi» dedi (سَبْعٌ، صُورَةٌ، عَائِلَةٌ، مُعَلِّمٌ, bitta arabcha va bitta o'zbekcha gap).
- Ovoz nusxalash (96-dars yozuvidan 6 s namuna): «juda yomon, o'xshamadi» — ishlatilmaydi.
- Keyingi qadam (aytilganda): bitta dars Луғат/Матн'ini ElevenLabs bilan yonma-yon solishtirish; tanvin (vaqfsiz) va ع/ص/ح ni tekshirish.

## 7. Yo'riqnoma ko'rsatmalari (o'ynatkich — `docs/texnik/20-yoriqnoma.md`)
- Qilindi, saytda: har bo'limda ⓘ va ovozli ko'rsatma — «Бош саҳифа», «Дарс матни», «Дарс луғати», «Эшитиш», «Грамматика», «Яна», «Сўзлар ва поғоналар», «Такрорлаш», «Луғат», «Эъроб»; videolar — «Сўз йўли», «Баллар ва рейтинг».
- Qolgani: «Дарс матни» ko'rsatmasining «Таркиб» qadamlari (ekranlar eski ko'rinishda, bitta gap ovozi — `docs/texnik/20-yoriqnoma.md` 23.12.2026). Ixtiyoriy: shu ekranlardan Telegram kanal uchun mp4.

## Kerak emas deb topilgan (Claude yaxshiroq)
- Harakat qo'yish (Mishkal, libtashkeel, Sadeed), tahlil (CAMeL Tools, I3rab), bepul ovoz (Habibi, ArTST).

## 9. «Грамматика» bo'limi va «Эшитиш» pleyeri (19.11.2026, foydalanuvchi qarori)
- To'liq reja — `docs/grammatika-pleyer-reja.md`. Kitob matni — `src/manba/grammatika/`.
