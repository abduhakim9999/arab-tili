# Texnika — 28-bo'lim (asosiy fayl: `docs/texnik.md`)

## 28. Ega uchun «Статистика» sahifasi (08.12.2026)

Foydalanuvchi: «Statistikani qanday takomillashtirish mumkin … hozir Excelga yozilyapti … Exceldan boshqa yaxshiroq yo'l bormi?» → uch yo'l (jadvalni tuzatish / o'z sahifamiz / tayyor xizmat) → «Hammasi tekinmi?» → eskiz → «Qil». Tanlangani — o'z sahifamiz; Google Sheets'ga yozish o'zgarmadi (zaxira, «Ҳозир» soni).

- **Sahifa:** `statistika.html` — faqat ega ko'radi; «Яна»da «Статистика» qatori (`#stt`) faqat sahifa bir marta ochilib, server «admin» deb javob bergan qurilmada (`localStorage` `stat-adm`). Manzil: `/statistika.html`. `sw.js` FILES ga kirmaydi (oflayn saqlanmaydi), faqat o'zbekcha. Hamma son sahifada sanaladi (server faqat xom ma'lumot beradi), ega o'zi sanalmaydi.
- **Kim ega:** so'rovdagi `kod`ga ulangan Telegram akkaunti (`tg:<xesh>` — faqat tekshirilgan initData bilan yoziladi, `api/soz.js` «tg») raqami = Vercel env `ADMIN_ID` (bot bilan bir xil). Boshqalarga — 403. So'rov chegarasi: bitta IP daqiqada 90.
- **Server:** `api/stat.js` (Vercel'da 4-funksiya; Hobby chegarasi 12) — `amal`: `kir`, `admin`, `tarix`; hisob — `api/_stat.js`.
- **Nima ko'rinadi:** faol o'quvchilar (bugun / 7 kun / 30 kun, oldingi 7 kun bilan farq); kunlik faollar (14 kun) va bugungi ismlar; qaytish (ertasiga; 7 va 30 kundan keyin ham mashq qilganlar — birinchi mashq kunidan); «Қаерда ташлаб кетяпти» (eski jadvaldagi umumiy son → akkaunt → mashq qilgan → 1-kitobning har darsi, eng katta yo'qotish belgilangan; 2-kitob — alohida qator); bo'limlar (7 kunda Луғат / Эъроб / Эшитиш / Сарф — o'quvchi soni); eng qiyin savollar (birinchi urinishda to'g'ri topganlar ulushi, kamida 5 kishi javob bergan, oxirgi 60 kun; matni `data/mashq.json` dan); uxlab qolganlar (7–30 kun mashq qilmagan, ro'yxati bilan; 30 kundan ortiq — soni).
- **«Faol»** — shu kuni (Toshkent) jurnalida kamida bitta yozuvi bor: so'z kartasi, savol yoki tinglash. Faqat o'qib chiqqan — faol emas (u `kir`da ko'rinadi).

### Ma'lumot (Upstash Redis; kalitlar `stat:`)
- `stat:u` (HASH): `sid` → `{n: ism, k: {<kun raqami>: bo'limlar}, o: [o'tilgan darslar], t}`. `sid` — sha256("baza:" + kod) boshidagi 20 belgi (hujjat kaliti `baza:<xesh>` ning boshi — kod ko'rinmaydi). Kun raqami — `takror.js tkun` (Toshkent). Bo'limlar — bitlar: 1 Луғат (`w…`), 2 Эъроб (`xd`), 4 Сарф (`xs`), 8 Эшитиш (`xe`/`xm`), 16 boshqa. O'tilgan dars — `yol.d[n].b ≥ 80`. Ruscha profil shu o'quvchiga qo'shiladi. **Har saqlashda (`api/soz.js` → `Stat.yangila`) butun jurnaldan qaytadan hisoblanadi** — bitta `HSET`; jurnal to'liq bo'lgani uchun o'tgan kunlar ham chiqadi.
- `stat:x2:<YYYY-MM-DD>` (HASH) va `stat:ox2` — savol javoblari (`<kalit>|j`, `|t`, `|b`, `|bt`; `23-savollar.md` «Statistika»). **08.12.2026: `stat:xd:*` / `stat:oxir` o'rniga** — eski filtr «~n» li kalitni (`xd1:3-0~7`; 28.11.2026 dan savollarning ko'pi) o'tkazmasdi, shuning uchun yangi kalitlarda hammasi jurnaldan boshidan sanaldi; eskilari «tarix»da o'chiriladi.
- `stat:kir:<kun raqami>` (HASH, 400 kun turadi): o'quvchi → `t` (Telegram akkaunti) | `w` (ismsiz brauzer — birinchi ko'rilgan kunidan keyin, `08-bot.md` «Исмсиз браузер биринчи куни ёзилмайди») — sahifa ochilganda, qurilma kuniga bir marta (`tg.js kir()`, `localStorage` `stat-kir`). Kod bor qurilma — `sid`, yo'g'i — Telegram raqami yoki brauzer ID sining xeshi (Telegramda birinchi kuni kod hali kelmagan bo'lsa, o'sha kuni bir kishi ikki marta sanalishi mumkin). Ko'rish/sinov sahifalari, avtomat brauzer — yozmaydi.
- `stat:tarix` — tarix oxirgi marta to'liq yig'ilgan vaqt.
- `stat:xato` (HASH; 09.12.2026, `ish/takror-variant`, «Савол хато?»): so'z kartasi raqami (`w362a`) → `{n: necha o'quvchi, u: [sid…] (30 tagacha), t: oxirgi vaqt, v: o'quvchi ko'rgan variantlar (lug'at id), s: tanlagani (-1 — «Билмадим», null — variantsiz karta)}`. Bitta o'quvchi bitta kartani bir marta sanatadi; ko'pi bilan 300 karta. Yozish — `amal: 'xato'` (kod bilan, IP daqiqada 20), o'chirish — `amal: 'xato-ol'` (faqat ega). «admin» javobida `xt` (sid larsiz).
- **Tarixni yig'ish** (`amal: tarix`; sahifa birinchi ochilganda o'zi, keyin «Тарихни қайта йиғиш» tugmasi): `SCAN` bilan 25 tadan kalit, har `baza:<xesh>` hujjati o'qilib `stat:u` va savollar qayta hisoblanadi (zaxira nusxa — ichida `ar` — sanalmaydi); sahifa `cur` 0 bo'lguncha chaqiradi. Shundan keyin har saqlash o'zi yangilaydi.
- **Buyruq sarfi:** saqlashda +1 `HSET` (savol hisobi avvalgidek); kirishda qurilma kuniga 4 buyruq (chegara bilan); ega sahifani ochganda ~95 buyruq; tarix — bir marta, taxminan (kalitlar / 25) × 3 + hujjatlar soni. Oyiga 500 000 lik bepul chegaraga nisbatan kam.
- Google Sheets (`tg.js stat()`, Apps Script) — avvalgidek yozadi; sahifa undan faqat «Ҳозир N», umumiy son va bugungi sonni oladi (`api/stat.js sheet()`, bot `/stat` bilan bir xil manzil va kalit; 4,5 s da javob bo'lmasa — ko'rsatilmaydi).

- **«Савол хато?» bo'limi** (09.12.2026; foydalanuvchi, 91-dars بِـ... kartasi: «Hammasini tuzat bunday hato bo'lmasin»): o'quvchilar so'z kartasida «Савол хато?» bosgan kartalar (`docs/texnik/14-takror-malumot.md`), ko'p belgilangani tepada, 40 tagacha: so'z, ma'nosi, darsi, karta turi (Маъноси? / Арабчаси? / Эшитинг / Ҳарф тури), necha kishi, oxirgi sana, o'quvchi ko'rgan variantlar (to'g'risi yashil, tanlagani qizil; matni `data/lugat.json` dan — faqat ro'yxat bo'sh bo'lmasa yuklanadi). «Ҳал қилинди» — ro'yxatdan o'chiradi. Ega skrinshotni Claude'ga yuboradi.

### Qilinmagan (foydalanuvchi ko'rib, so'raganda)
- Uxlab qolganlarga botdan eslatma (xabar matni foydalanuvchi bilan kelishiladi; `stat:u` da Telegram raqami yo'q — `tg:<xesh>` bilan bog'lash kerak).
- Dushanba kuni botdan haftalik xulosa.
- Tinglangan daqiqalar, kunlik yangi kelganlar grafigi.

### Sinov
Soxta Redis bilan (node): `kir` (brauzer / akkaunt / noto'g'ri → 400), begona kod → 403, «tarix» (3 hujjat, zaxira nusxa sanalmadi, eski `stat:xd:*` / `stat:oxir` o'chdi), qayta saqlashda savol ikki marta sanalmadi, «~n» li kalit sanaldi. Sahifa — Playwright 390 px, namuna ma'lumot (150 o'quvchi), kunduzgi va tungi: sahifa xatosi 0, ekrandan chiqqan narsa 0. Haqiqiy baza bilan — joylangach, ega sahifani ochganda.
