# «Баллар ва рейтинг» — video yo'riqnoma uchun matn va jadvallar

26.11.2026. Qoida kodda: `takror.js` (`REY`, `kunBallari`, `kunlik`), `tg.js` (`Ball`), server `api/_rey.js`; hujjati — `docs/texnik/19-mashq-reyting.md`. Turkum rejasi — `docs/yoriqnoma-video-reja.md` (7-video). Holat: **Farruh ovozi bilan tayyor** (26.11.2026, foydalanuvchi: «Ovozichi endi»; 1:43; 26.11.2026 kech foydalanuvchi eshitib «hammasini joyla» dedi — `q` olib tashlandi, saytda). Oldin: ovozsiz qoralama (foydalanuvchi matnga «qil» dedi; o'sha kuni 13:37 dagi joylashdan keyin moslandi — dars «Машқ»i endi «Эъроб», so'z kartasi ikki tomonli, «Бугунги машқ» faqat so'z) — `src/video/ball/`, 1:49; keyingi qadam — izohlar, so'ng Farruh ovozi (ruxsat bilan).

## 1. Qisqacha

Qancha ko'p shug'ullansa — shuncha ko'p ball.

**30.11.2026 dan videoda bor** (28.11 dagi qoida: takror savol 3, «Боб якуни» +200 / «Китоб якуни» +500, olov uchun 200 ning kamida 100 tasi javobdan; dars — «Асосий» hammasi). Videoda yo'q: ball tabrik animatsiyasi va «Нимага қанча балл» oynasi (ilovaning o'zida). Yangi qoida **30.11.2026 dushanbadan** ishlaydi (`docs/texnik/19-mashq-reyting.md`).

## 2. Ball nimaga beriladi

| Ish | Ball | Izoh |
|---|---|---|
| To'g'ri javob | 10 | «Машқ» kartalari, dars «Эъроб»i (va «Боб якуни» — o'sha savollar, o'sha kalit), «Сарф» mashqi; bitta karta yoki savol kuniga bir marta ball beradi |
| So'z «биламан»ga ko'tarilsa | +50 | turli kunlarda 3 marta to'g'ri topilgan; har so'zga bir marta |
| Dars «Эъроб»i birinchi marta 80% | +100 | har darsga bir marta |
| Tinglash, har daqiqa (06.12.2026 dan; avval 5 daqiqaga 10, kuniga 200 gacha — `docs/texnik/19-mashq-reyting.md`) | 5 | «Эшитиш» va dars audiosi; kunlik chegara yo'q |
| Kunida 200 ball | +50 | 🔥 seriya (3-bo'lim) |

Xato javob — 0 (ball ayrilmaydi). Umumiy kunlik chegara yo'q.

## 3. Seriya (🔥)

- «Машқ» sarlavhasi o'ngida: «🔥 N кун», «Бугун X балл», 200 gacha chiziq. «Бугун X балл» — bonussiz son.
- Bugun 200 ga yetmaguncha olov xira; yetganda yonadi va o'sha kunga +50 qo'shiladi.
- N — ketma-ket 200+ ballik kunlar soni. 200 ga yetmagan yoki kirilmagan kun bo'lsa — seriya noldan.

## 4. «Рейтинг» sahifasi

- **«Ҳафта»:** shu hafta bali; hafta dushanba 00:00 dan (Toshkent vaqti); tepada «Янгиланишига N кун»; ro'yxat 1–50; o'quvchining o'z qatori doim pastda — o'rni va «N-ўринга X балл қолди».
- **«Сўзлар»:** ball emas, so'zlar soni; ikki tugma — «Билган» (биламан + мустаҳкам) va «Мустаҳкам»; haftada yangilanmaydi.

## 5. Ilovada haqiqatan nima ko'rinadi (ekran sahnalari uchun)

- «Машқ» kartasi, dars «Эъроб»i, «Сарф»: to'g'ri javobda bosilgan joydan «+10» uchadi.
- «Машқ»da so'z «биламан»ga yetgan javobda — «+60» (10 + 50).
- Dars birinchi marta o'tilganda — «+100».
- Tinglashda va kun 200 ga yetganda hech narsa uchmaydi (ball «Бугун X балл»da va reytingda ko'rinadi) — videoda chizma bilan beriladi.

## 6. Videoda aytilmaydigan mayda qoidalar

- 0,7 soniyadan tez berilgan javob ball bermaydi (o'ylamay bosishga qarshi).
- Kun va hafta — hamma uchun Toshkent vaqti bilan.

## 7. Video ssenariy (ekrandagi yozuv — kirilcha; ovoz — Farruh; qoralama 1:49)

| # | Sahna | Ekranda | Ovoz |
|---|---|---|---|
| 1 | Балл қандай йиғилади? | «Рейтинг» ro'yxati (haqiqiy ekran), o'z qatori («Сиз» — 06.12.2026 dan ro'yxatning o'zida, atrofidagilar bilan) yorishadi; savol yozuvi | «Reytingda yuqoriga qanday chiqiladi? Javob oddiy: qancha ko'p shug'ullansangiz — shuncha ko'p ball.» (26.11.2026: «Siri bitta» kirillcha «балл» bilan bir gapda yumshoq «i» bilan chiqdi — foydalanuvchi: «haqqal to'g'rila») |
| 2 | Янги савол — 10 | dars «Эъроб»i (haqiqiy ekran): barmoq to'g'ri variantni bosadi → «+10»; katta «+10»; yorliqlar «Эъроб · Боб якуни · Сарф · Машқ» (har biri o'z so'zida yonadi); «Машқ» kartasi: «Кўрсатиш» → «Билдим» → «+10». Keyin ilovaning o'zida: «эртаси куни · ўша савол» — o'sha savol yana yechiladi → yashil «+3»; yozuvlar ekran ostida («такрор савол — 3 балл», «янги савол — 10 балл»); xato variant bosiladi → «Хато. Тўғриси: …» ekrani, «хато жавоб — балл айрилмайди»; «бир савол — кунига бир марта» | «Har bir yangi savolga birinchi marta to'g'ri javob bersangiz, o'n ball olasiz. Bu darsdagi «E'rob»da ham, «Bob yakuni»da ham, «Sarf»da ham shunday. «Mashq»dagi so'z kartalari ham har to'g'ri javobga o'n ball beradi.» / «Avval yechgan savolingizni keyingi kunlarda yana yechsangiz, endi uch ball beriladi, chunki asosiy ball yangi narsani o'rganganingiz uchun beriladi. Xato qilsangiz, ball ayrilmaydi. Bitta savol esa kuniga faqat bir marta ball beradi.» |
| 3 | Сўз «биламан» бўлса — 50 | zina (chizma): so'z «биламан» pog'onasiga sakraydi; «+60 = 10 + 50» | «So'zni uch kun to'g'ri topsangiz, u «bilaman» pog'onasiga ko'tariladi. Mukofoti — yana ellik ball.» |
| 4 | Дарс ўтилди — 100 | dars «Эъроб»i: «Асосий тугади ✓» kartasi (haqiqiy ekran) — karta, keyin «Дарс ўтилди ✓» yoritiladi, yorliq «биринчи марта · «Асосий» ҳаммаси» → ilovaning o'z tabrigi «+100 Дарс ўтилди!» (`dpop`) | «Darsning «E'rob» bo'limidagi «Asosiy» savollarning hammasini yechib, darsni birinchi marta o'tsangiz, sizga yana yuz ball qo'shiladi.» |
| 4b | Боб якуни — 200, китоб — 500 | haqiqiy yo'l: bosh sahifa — bobning 6 darsi «100% ✓» va «1-боб якуни» qatori → bosiladi → varaq, «62 САВОЛ · 80% — ҚАБУЛ» yoritiladi, yorliq «биринчи марта · 80% ва ундан юқори» → «Бошлаш» → imtihon savoli → natija «95% · Қабул қилинди» → ilovaning o'z tabrigi «+200 «Боб якуни» қабул қилинди!»; keyin bosh sahifadagi «1-китоб якуни» qatori yoritiladi → katta «+500» | «Bobning hamma darslarini o'tganingizdan keyin «Bob yakuni» imtihoni ochiladi. Uni birinchi marta sakson foiz bilan topshirsangiz, ikki yuz ball olasiz. Butun kitobni yakunlovchi «Kitob yakuni» imtihoni esa besh yuz ball beradi.» |
| 5 | Тинглаш — ҳар дақиқада 5 (06.12.2026) | «Эшитиш» pleyeri (haqiqiy ekran, sarlavha yonida «+115 · 23 дақ.») xira fonda; ustida chizma: soat 1:00 → «5 балл» | «Tinglash ham hisobda: har bir daqiqa tinglash — besh ball.» |
| 6 | Олов | «Машқ» sarlavhasi kattalashadi: «🔥 0 кун · Бугун 150 балл», chiziq 200 ga to'ladi → olov yonadi, «🔥 1 кун», yonida «+50». Keyin kunlar qatori (chizma): 1-кун 🔥 · 2-кун 🔥 · 3-кун — bo'sh → olov o'chadi Keyin (30.11.2026) o'lchagich: 200 ball ikki bo'lakdan — «жавоблар · 120» (sariq) va «тинглаш · 80», o'rtada «▲ 100» chizig'i → olov yonadi; ikkinchi karta «Фақат тинглаш» — «тинглаш · 200», olov kulrang, ✕ | ««Mashq» sahifasining tepasida bugungi ballingiz turadi. U ikki yuzga yetsa — olov yonadi va yana ellik ball qo'shiladi.» / «Bu olov gulxanga o'xshaydi: har kuni o'tin tashlab tursangiz — yonaveradi, bir kun qoldirsangiz — o'chadi. O'tini — kuniga ikki yuz ball.» / (30.11.2026, `k6c`) «Faqat bir shart bor: shu ikki yuzning kamida yuztasi savollarga bergan javoblaringizdan kelishi kerak. Faqat tinglashning o'zi bilan olov yonmaydi.» |
| 7 | Рейтинг · Ҳафта | pastki menyuda barmoq «Рейтинг»ni bosadi; «Ҳафта» va «Янгиланишига N кун» yorishadi; «↑ Тепадагиларни кўриш» yorishadi; «Бу ҳафта сиз» kartochkasi kattalashadi; ro'yxatdagi o'z qatori (atrofidagilar bilan) va ism ostidagi «N-ўринга X балл қолди» (06.12.2026) | «Yig'ilgan ballar «Reyting»dagi «Hafta» ro'yxatida ko'rinadi. Har dushanba hisob noldan boshlanadi — har hafta birinchi bo'lish imkoni bor. Tepada qaysi ishdan qancha ball olganingiz turadi. Ro'yxatda esa o'z o'rningiz va yoningizdagilar, keyingi o'ringacha necha ball qolgani ham yozilgan.» |
| 8 | Сўзлар | barmoq «Сўзлар»ni bosadi → «Билган» va «Мустаҳкам» tugmalari | «Yonidagi «So'zlar» ro'yxati ballni emas, nechta so'z bilishingizni ko'rsatadi. U dushanbada o'chmaydi — bilgan so'zingiz o'zingizda qoladi.» |
| 9 | Хулоса | yetti qator (30.11.2026): янги савол 10 · такрор савол 3 · сўз «биламан» +50 · дарс ўтилса +100 · боб / китоб якуни +200 / +500 · ҳар дақиқа тинглаш 5 (06.12.2026) · кунига 200 балл 🔥 +50; yopilish: «Ҳар куни озгина — олов ўчмайди», نُورُ الطَّالِبِ | «Xullas: javob bering, so'z yodlang, dars o'ting, tinglang. Har kuni ozgina — olov o'chmaydi, o'rningiz ko'tariladi.» |

## 8. Yasash (`src/video/ball/`, qolip — `src/video/sozyoli/`)

- `python3 src/video/ball/olish.py` — ilovaning haqiqiy ekran rasmlari (`ekran/*.jpg`) va bosiladigan joylar (`ekran.js`); soat 02.12.2026 ga qo'yiladi (yangi qoida), holat sun'iy (`xs…` javoblar: bugun 150 / 200 ball, hafta 280 ball). Ilova ko'rinishi o'zgarsa — qayta ishga tushiriladi.
- `prep.py` — matn («|» qadam belgilari) → `tl.js`; ovoz fayli (`ovoz/kN.mp3`) yo'q bo'lak — jimlik va subtitr (qoralama).
- `video.html` — sahnalar: `#dev` — ekran rasmi, `cam()` kattalashtirish, `spot()` yoritish, `tapD()` barmoq, `fly()` «+10» (ilovadagi `.ball-uch` ko'rinishida).
- `render.py test <soniyalar>` → kadrlar; `render.py all` → `out.mp4` (1080×1920). Papkada bir marta: `naskh.ttf`, `gsap.min.js`, `package/` (Inter) — `docs/texnik/21-grammatika-video.md`.
- Ssenariydan farqi (qoralamada): 3-sahnada «1-кун · 2-кун · 3-кун» belgilari; 6-sahnada to'rt kunlik qator (uch kun 200 🔥, to'rtinchi kun 0 — olov o'chadi); 2-sahnada «Машқ · Эъроб · Сарф» yorliqlari; 4-sahnada yirik «+100».

- **Ovoz (26.11.2026):** 11 bo'lak — Farruh `9TwIsobDB8LwfbmaVTlt`, `eleven_v4`, flow `iHL5kXqeJ7HZc78R4CRs`, bittadan nusxa, jami **1289 kredit**; `ovoz/k*.mp3` (imzoli URL `curl` bilan); «Xullas:» — kirillcha «Хуллас» (`prep.py IPA`; gap boshidagi yolg'iz «X…» z bo'lib ketmasin), `tekshir.py`: k9 «xullas», k2b «xato» — x bilan; «E'rob» — «erob». Qadam vaqtlari — `cue.py` → `cue.json`. Ilovada `vball-fc3d63cd.mp4` (720p, CRF 25), rasm `vball-1864be68.jpg` (1,2-soniya).
- **2-nusxa (26.11.2026; foydalanuvchi: «videoni o'zing tekshirib, tahlil qilib, professionalligini tekshirib chiq. Ballni noto'g'ri talaffuz qilyapti» → sinov: «балл» (kirill) va «bal» — «yaxshi ikkisi ham», «qil»):** «ball» endi kirillcha «балл» (`prep.py IPA`; lotinchasi `k2b` da inglizcha «bo'l» bo'lib chiqqan edi — fonema tekshiruvi `bɔl`); `k2b` qayta yozildi va gapi aniqlashtirildi: «Lekin bitta savol kuniga faqat bir marta ball beradi» (+86 kredit; sinovlar 167; jami 1542). Boshqa bo'laklar o'zgarmadi (tahlilda «bal»). Tasvir: «Тинглаш» yoritishi ▶ ga (`olish.py` `#bpl`, oldin qo'lda yozilgan joy bo'sh joyga tushardi); katta «+10» va «яна +50 балл» — fon xiralashgach; olov sahnasida eski ekran butunlay yashirin; «экранда: +60» yozuvi olib tashlandi; xulosa qatorlari darhol xira chiqib, har biri o'z so'zida yonadi. Ilovada `vball-30d96991.mp4` (1:44).
- **3-nusxa (26.11.2026; foydalanuvchi: «yana boll deyapti»):** 2-nusxada faqat `k2b` almashgan edi — fonema tekshiruvi (`tekshir.py`, inglizcha model) qolgan bo'laklardagi «boll»ni sezmadi (hammasini «bal» deb ko'rsatdi). **Qoida:** «ball» va hamma qo'shimchali shakli (`ballar`, `ballni`, `ballingiz`, `ballgacha`) ElevenLabs matnida faqat kirillcha (`prep.py IPA`); talaffuzni fonema modeli emas — foydalanuvchi qulog'i hal qiladi. Qolgan 9 bo'lak (`k1`, `k2a`, `k3`–`k8`) qayta yozildi (+1093 kredit; video jami 2635). Ilovada `vball-9ab751b3.mp4` (1:44; 26.11.2026 kech — k1 «Javob oddiy», +99 kredit, jami 2734).
- **7-nusxa (08.12.2026; `ish/lugat-tab`; foydalanuvchi: pastki tugma «Машқ» → «Луғат» → «Qilaver yaxshilab»):** `k2a` (««Lug'at»dagi so'z kartalari ham…») va `k6a` (««Lug'at» sahifasining tepasida…») qayta — Farruh, `eleven_v4`, flow `iHL5kXqeJ7HZc78R4CRs`, bittadan nusxa, **336 kredit** (216 + 120); qadam vaqtlari — ElevenLabs so'z vaqtlaridan (`cue.json`). Ekran rasmlari qayta (`olish.py`) — pastki tugma «Луғат», «Барча сўзлар» statistika ichida; `video.html`: 2-sahna yorlig'i «Луғат», oxirgi yozuv «Луғат · Рейтинг». Ilovada `vball-b0946c64.mp4`, rasm `vball-13618145.jpg` (2:29). «Сўз йўли» ham qayta yig'ildi — `vsoz-728ef4d9.mp4`, `vsoz-a4fadd2a.jpg` (1:54).

## 9. Ochiq

- Uzunlik 1:49 (reja 1,5 daqiqa edi); qisqaroq kerak bo'lsa — ikkiga bo'linadi: «Баллар» (1–6, 9) va «Рейтинг» (7–8).
- Joyi: «Рейтинг» sarlavhasida ⓘ (hozir yo'q); «Машқ» ⓘ oynasida ham ko'rsatilsinmi.
- «Луғат»da ✓ «Биламан» belgisi bosilganda ball beriladimi — qoralamadan oldin koddan tekshiriladi (videoga kirmaydi, lekin savol tug'ilishi mumkin).
- Ruschasi — keyin.
- **4-nusxa (30.11.2026; foydalanuvchi: yo'riqnomalarni yangi o'zgarishlarga moslash → «Hammasini qil», matnlar ko'rsatilib → «Qil»; `tayyor-yoriqnoma-yangi`):** 28.11 dagi ball qoidasi va «Асосий» bo'yicha — `k2a`, `k2b`, `k4` qayta, yangi `k4b` (S4b sahnasi) va `k6c` (S6 ichida, `k6a` dan keyin); 5 bo'lak, 955 kredit. `olish.py`: dars «Эъроб»i kirishli yo'lda «Асосий тугади ✓» gacha (`dres` — `kd` nishoni ham), yangi `yak` ekrani (bosh sahifa «Боб якуни» varag'i; o'zi ochilgan «Бугунги машқ» varag'i yopiladi). `cue.py` `k4b` ni topolmadi — vaqtlar `qollanma_vaqt.vaqtlar` bilan qo'lda `cue.json` ga. S9 — 7 qator. Uzunligi ~2:26.
- **5-nusxa (30.11.2026; foydalanuvchi 4-nusxani ko'rib: «Please do better video. Use anything you need» — Claude videoni kadrma-kadr ko'rib chiqdi; ovoz o'zgarmadi, kredit ketmadi):** 4-nusxaning kamchiliklari — S2b va S6 qo'shimchasi 13 va 9 soniya xira ekran ustida faqat yozuv edi; S4 da skrinshotdagi ilova tabrigi ustiga yana «+100» uchardi; S4b da «Боб якуни» varag'i yopiq holatda edi; S9 birinchi qatori sarlavhaga tegardi; mp4 CRF 28 (oldingisi 22), rasm 2-soniyadan. Tuzatildi: (1) `olish.py` — dars tabrigi alohida (`dpop`, `.bt-k`), toza karta `dres`; bobning qolgan darslari (2–6) o'tilib «Боб якуни» **haqiqatan ochiladi** (`ybob`, `yak` — «Бошлаш»), imtihon boshlanadi (`yq1`), saqlangan holat (`…-yak`) oxirgi savolga suriladi (62 savolni yechish o'rniga — namoyish holati; «Дарслар бўйича» bo'limi shu sabab olib tashlanadi), natija va «+200» tabrigi ilovaning o'zida (`ynat`, `ypop`), «Китоб якуни» qatori (`ykit`); xato javob — alohida toza sahifada (`dx1`, `dx2`); `dq2` — ilovaning «+10» nishoni ketgach. (2) `video.html` — `fly()` ilovaning yangi nishoni ko'rinishida (tanga + son; 10 dan kichigi yashil, tg.js `.bu-t`); S2b, S4, S4b, S6 (`#mt` o'lchagich) yuqoridagi jadvaldagidek; S9 qatorlari 400 px dan. (3) Siqish: 720p, **CRF 24, `-preset slow`** (9,8 MB; CRF 22 — 12 MB, mobil internet uchun og'ir), ovoz AAC 96k; rasm — 1,2-soniya («Сўз йўли»: CRF 23, rasm 9,3-soniya). Uzunligi 2:26.
- **6-nusxa (06.12.2026; foydalanuvchi: eshitish bali «har minutiga», reytingda o'z ball tarkibi va o'z atrofi joylangach — «Yo'riqnomani ham tuzatib qo'y» → matnlar ko'rsatilib → «Qil»):** `k5` («har bir daqiqa tinglash — besh ball») va `k7` («Tepada qaysi ishdan qancha ball olganingiz turadi. Ro'yxatda esa o'z o'rningiz va yoningizdagilar…») qayta — Farruh, `eleven_v4`, flow `iHL5kXqeJ7HZc78R4CRs`, bittadan nusxa, **347 kredit** (58 + 289); qadam vaqtlari — ElevenLabs so'z vaqtlaridan (`cue.json`), `tekshir.py`: «besh bal», «ballar», «qancha bal», «necha bal» — to'g'ri. Ekran rasmlari qayta (`olish.py`): `rey` — «Бу ҳафта сиз» (`tf`), «↑ Тепадагиларни кўриш» (`tp`), o'z qatori ro'yxatda (`men` = `.r-r.men`, izohi `menz`); `reys` — o'z qatori ro'yxatda; `esh` — sarlavha yonida bugungi ball (`bes`, jurnalda bugun 23 daqiqa). `olish.py` tuzatishlari: 1-dars «Эъроб»ida birinchi savol harakat savoli bo'lishi shart emas (03.12 «таржима йўналиши»dan keyin chiqmay qoldi); «Боб якуни» davomida oxirgi savol lug'at savoli bo'lmasin (boshqa ko'rinish); varaqda «Давом эттириш» tanlanadi («Ҳа, бошидан бошлаш» emas). Sahnalar: S5 — soat 1:00, «5 балл», «кунига 200 баллгача» olib tashlandi; S7 — 7 qadam (vaqt → tepadagilar tugmasi → kartochka → o'z atrofi → izoh); S9 — «Ҳар дақиқа тинглаш · 5». Ilovadagi fayl — `vball-<sha1 8>.mp4` (720×1280, `docs/texnik/18-qobiq.md` dagi siqish), rasm — 3-soniya kadri.
