# Mavzular hisobi — «Татбиқ» sahifalari va grammatika videolari (23.11.2026)

Foydalanuvchi: «hech bir mavzu qolib ketmasin; qaysi mavzu qaysi darsga kirishi ma'lum bo'lsin» (21.11.2026, videolar); kitobda bir mavzu tushib qolib boshqa darsda o'tsa yoki keyingi darsda o'tilgan narsa oldingi darsda qolib ketsa — bilinib tursin; har darsda nima qolgani, nima qo'shilgani va qaysi darsga borishi bir joyda (23.11.2026, sahifalar). 23.11.2026 dan sahifalar va videolar hisobi **shu faylda birga** (videolarniki `docs/kana-video-reja.md` 1a-bo'limidan ko'chirildi; video rejasi — sahnalar, ovoz, qarorlar — o'sha hujjatda qoladi).

## Ish tartibi

1. Татбиқ darsining ro'yxatini chatda ko'rsatishdan yoki video matnini yozishdan **oldin** shu fayldan o'sha darsning bo'limi o'qiladi: o'z mavzulari, unga **ko'chgan** mavzular va berilgan va'dalar. Ro'yxatda / matnda hammasiga joy topiladi yoki ko'chishi aytiladi.
2. Dars kitob bilan qatorma-qator solishtiriladi (`src/manba/grammatika/kitob-1-53.md`; qatorlari — pastda). Kitobda bor, sahifaga yoki videoga sig'magan narsa; kitobda hali o'tilmagan narsaga suyangan joy — shu yerga yoziladi.
3. Sahifa yoki videodagi har va'da («Бу ҳақда N-дарсда», «keyin ko'ramiz», «javobi …-darsda») — alohida qator; javobi berilgan joyda ✅.
4. Ish **tugagach** har mavzu belgilanadi: ✅ berildi (qayerda) · ➡ ko'chdi (qayerga — o'sha darsning bo'limiga ham yoziladi) · ⏳ navbatda · ❓ joyi tanlanmagan. Belgisiz mavzu qolmaydi.
5. Mavzu foydalanuvchi qarori bilan butunlay olib tashlansa — o'chirilmaydi, «olib tashlandi (sana, sabab)» deb yoziladi.
6. CLAUDE.md dagi dars yozuvida takrorlanmaydi — u yerda faqat «mavzular hisobi yangilandi».

## Umumiy hisob — darslar, «Татбиқ» va «Сарф» birga (27.12.2026)

Foydalanuvchi: «Buni ketma-ket qilib borish kerak bir joyga. Nima qilingan, nima qilinmagan saqlab borilsa … Agar u kitobda yo'q bo'lsa, kitobga ham qo'shib ketilaveradi. Bir-birini to'ldirib ketish kerak» → «Татбиқ o'zimizni kitob. Qolganini o'zing o'ylab chiqib eng yaxshisini qilamiz».

- **Har mavzu bitta joyda to'liq yoziladi:** nahv — «Татбиқ» darsi, fe'l — «Сарф». Dars so'z oynasida — qisqasi (qoida kartasi `QT` / fe'l shakllari) va to'lig'iga tugma (`docs/tarkib-korinishi.md` 6а «Qatordan kitobga»).
- **Kitobda yo'q mavzu (❌) — kitobning o'ziga qo'shiladi** (yangi dars yoki tegishli darsning matniga; «Татбиқ» — o'zimizniki). Mazmuni — mashhur nahv/sarf kitoblaridan, to'qilmaydi.
- **Yangi dars chiqqanda:** yangi mavzu bo'lsa — avval qisqa qoida kartasi (`qt-yangi.json`), keyin `src/build/mavzular.json` ga qator; jadval `ajrat.py` bilan o'zi yangilanadi.
- **Kitob darsi tayyor bo'lgach** (`qoidalar.html` `TB`) yoki «Сарф»ga fe'l qo'shilgach — `python3 src/build/mavzu_hisob.py`: tugma so'z oynasida o'zi chiqadi.
- **Navbat — eng ko'p uchraganidan** (2-jild darslari ham, tartib raqamini kutmay): nahv — JARR (54–56) → IDAFA (60, 62, 63) → MUBXAB (29, 30) → PRON (16, 32–34) → MUDRAF (74) → MAFUL (35–37) …; sarf — 3-bob → 4-bob → mazid boblar (Ифъол, Тафъил, Ифтиъол …; `docs/sarf-reja.md` 5). Har dars alohida ish, avval ro'yxati/maketi ko'rsatiladi.

Jadvallar qo'lda o'zgartirilmaydi (`src/build/mavzu_hisob.py`). «Uchrashi» — so'z oynalari soni.

<!-- HISOB:BOSHI -->
### Nahv — 70 mavzu: 2 tayyor, 1 qisman, 35 navbatda, 32 kitobda yo'q

| Mavzu | Uchrashi | Qisqa qoida (karta) | «Татбиқ» darsi | Holati |
|---|---|---|---|---|
| Жар ҳарфлари (`JARR`) | 1341 | ✅ | 54, 55, 56 (2-jild) | 🟡 qisman (54 tayyor) |
| Изофа (`IDAFA`) | 771 | ✅ | 60, 62, 63 (2-jild) | ⏳ navbatda |
| Мубтадо ва хабар (`MUBXAB`) | 704 | ✅ | 29, 30, 92, 93 | ⏳ navbatda |
| Муттасил замирлар (`PRON`) | 544 | ✅ | 16, 32, 33, 34, 38, 57, 61 | ⏳ navbatda |
| Музорийнинг рафи (`MUDRAF`) | 500 | ✅ | 74 (2-jild) | ⏳ navbatda |
| Мафъулун биҳ (`MAFUL`) | 334 | ✅ | 35, 36, 37 | ⏳ navbatda |
| Атф ҳарфлари (`ATF`) | 293 | ✅ | 89 (2-jild) | ⏳ navbatda |
| Сифат (наът) (`SIFAT`) | 250 | ✅ | 81, 82, 83, 84, 85, 86, 87, 88 (2-jild) | ⏳ navbatda |
| كَانَ ва синглилари (`KANA`) | 242 | ✅ | 46, 47, 48, 49, 50 | ✅ tayyor |
| Фоил (`FAIL`) | 236 | ✅ | 31 | ⏳ navbatda |
| Зарф (мафъулун фийҳ) (`ZARF`) | 213 | ✅ | 65, 66 (2-jild) | ⏳ navbatda |
| Ғайри мунсариф исм (`GHAYR`) | 198 | ✅ | — | ❌ kitobda yo'q |
| Савол сўзлари (`ISTIF`) | 179 | ✅ | 12 | ⏳ navbatda |
| Исм ишоралар (`ISHARA`) | 131 | ✅ | 13, 14 | ⏳ navbatda |
| Мунфасил замирлар (`DAMIR`) | 85 | ✅ | 15 | ⏳ navbatda |
| Сонлар (21–99) (`ADAD`) | 83 | ✅ | — | ❌ kitobda yo'q |
| Бадал (`BADAL`) | 74 | ✅ | 91 (2-jild) | ⏳ navbatda |
| Мафъулун мутлақ (`MUTLAQ`) | 71 | ✅ | 67 (2-jild) | ⏳ navbatda |
| Ҳол (`HAL`) | 65 | ✅ | 71 (2-jild) | ⏳ navbatda |
| Нидо (мунодо) (`NIDA`) | 65 | ✅ | 70 (2-jild) | ⏳ navbatda |
| Амр феълининг биноси (`AMR`) | 60 | ✅ | 22, 19, 20 | ⏳ navbatda |
| Исм мавсул (`MAWSUL`) | 59 | ✅ | — | ❌ kitobda yo'q |
| Мозий феълнинг биноси (`MOZI`) | 50 | ✅ | 21, 17 | ⏳ navbatda |
| لَمْ ва жазм (`JAZM`) | 46 | ✅ | 77, 78, 79 (2-jild) | ⏳ navbatda |
| سَ ва سَوْفَ (`SIN`) | 40 | ✅ | — | ❌ kitobda yo'q |
| Музорийни насб қилувчи ҳарфлар (`NASB`) | 37 | ✅ | 74, 75, 76 (2-jild) | ⏳ navbatda |
| Тамйиз (`TAMYIZ`) | 36 | ✅ | 72 (2-jild) | ⏳ navbatda |
| Жамъ музаккар солим (`JMSM`) | 33 | ✅ | 6, 27 | ⏳ navbatda |
| Муқаддар замма (`MUQ`) | 31 | ✅ | 27 | ⏳ navbatda |
| Дуо маъносидаги мозий (`DUA`) | 28 | ✅ | — | ❌ kitobda yo'q |
| Зоида بِ (`ZAID`) | 28 | ✅ | — | ❌ kitobda yo'q |
| Шарт гапи (`SHART`) | 28 | ✅ | — | ❌ kitobda yo'q |
| فَ ҳарфи (`FA`) | 27 | ✅ | — | ❌ kitobda yo'q |
| أَنَّ ва масдар (`ANNA`) | 26 | ✅ | 51 | ⏳ navbatda |
| Жам муаннас солим (`JMS`) | 25 | ✅ | 6, 27 | ⏳ navbatda |
| Тасния (`MUTANNA`) | 24 | ✅ | 5 | ✅ tayyor |
| Мутакаллим ي си (`YA`) | 23 | ✅ | — | ❌ kitobda yo'q |
| Афъоли хамса (`AF5`) | 21 | ✅ | 74 (2-jild) | ⏳ navbatda |
| قَدْ ҳарфи (`QAD`) | 20 | ✅ | — | ❌ kitobda yo'q |
| Исм манқус (`MANQUS`) | 20 | ✅ | — | ❌ kitobda yo'q |
| Ноиби фоил (`NAIB`) | 18 | ✅ | 42 | ⏳ navbatda |
| أَنْ + феъл = масдар (`MASDARM`) | 18 | ✅ | 75 (2-jild) | ⏳ navbatda |
| أَمَّا … فَـ (`AMMA`) | 17 | ✅ | — | ❌ kitobda yo'q |
| لَكِنَّ — إِنَّ нинг синглиси (`LAKINNA`) | 17 | ✅ | 51 | ⏳ navbatda |
| إِنَّ ва أَنَّ (`INNA`) | 14 | ✅ | 51, 52 | ⏳ navbatda |
| Зотни инкор қилувчи لَا (`LANAFI`) | 13 | ✅ | — | ❌ kitobda yo'q |
| Жазм ва 2 сукун (`JAZMK`) | 12 | ✅ | — | ❌ kitobda yo'q |
| Фасл замири (`FASL`) | 11 | ✅ | — | ❌ kitobda yo'q |
| Виқоя нуни (`WIQ`) | 11 | ✅ | 38 | ⏳ navbatda |
| Наҳий لَا си (`NAHY`) | 10 | ✅ | 80 (2-jild) | ⏳ navbatda |
| Бошлаш феъллари (`SHURU`) | 8 | ✅ | — | ❌ kitobda yo'q |
| Таажжуб: يَا لَهُ مِنْ … (`TAAJ`) | 8 | ✅ | — | ❌ kitobda yo'q |
| Ҳол вови (`WAWHAL`) | 6 | ✅ | 71 (2-jild) | ⏳ navbatda |
| لَيْسَ — كَانَ нинг синглиси (`LAYSA`) | 6 | ✅ | — | ❌ kitobda yo'q |
| لَمْ — жазм ҳарфи (`LAMJ`) | 6 | ✅ | 77 (2-jild) | ⏳ navbatda |
| Исм феъл (`ISMF`) | 5 | ✅ | — | ❌ kitobda yo'q |
| ذَاتُ — «эгаси» (`DHAT`) | 4 | ✅ | — | ❌ kitobda yo'q |
| Қасам ва унинг жавоби (`QASAM`) | 4 | ✅ | — | ❌ kitobda yo'q |
| Эътирозий жумла (`ITIRAZ`) | 3 | ✅ | — | ❌ kitobda yo'q |
| Жам музаккар солимга мулҳақ сўзлар (`MULHAQ`) | 3 | ✅ | — | ❌ kitobda yo'q |
| لَعَلَّ — умид ҳарфи (`LAALLA`) | 3 | ✅ | — | ❌ kitobda yo'q |
| Буйруқ жавобида жазм (`JAWT`) | 3 | ✅ | — | ❌ kitobda yo'q |
| Таъкид (`TAKID`) | 2 | ✅ | 90 (2-jild) | ⏳ navbatda |
| Фасиҳа фа си (`FASIHA`) | 2 | ✅ | — | ❌ kitobda yo'q |
| تَعَالَى (`TAALA`) | 2 | ✅ | — | ❌ kitobda yo'q |
| Жам мими (`MIM`) | 1 | ✅ | — | ❌ kitobda yo'q |
| فَقَطْ (`QAT`) | 1 | ✅ | — | ❌ kitobda yo'q |
| Ғайри мунсариф (`MAMNU`) | 1 | ✅ | — | ❌ kitobda yo'q |
| Беш исм (أَخٌ، أَبٌ …) (`AKH`) | 1 | ✅ | — | ❌ kitobda yo'q |
| وَحْدَ (`WAHD`) | 1 | ✅ | — | ❌ kitobda yo'q |

### Sarf — 239 fe'l: 55 «Сарф»da bor, 184 yo'q

| Bob | Darslardagi fe'llar | Uchrashi | Sarfda bor | Yo'qlari (ko'p uchragani oldin) |
|---|---|---|---|---|
| 2-боб (نَصَرَ – يَنْصُرُ) | 41 | 296 | 29 | حَصَلَ، حَدَثَ، نَقَصَ، حَلَّ، خَدَمَ، رَفَضَ، شَعَرَ، ثَارَ، عَمَّ، غَدَا، هَجَرَ، دَارَ |
| 1-боб (ضَرَبَ – يَضْرِبُ) | 36 | 140 | 26 | أَتَى، جَاءَ، دَرَى، نَصَبَ، شَاعَ، نَطَقَ، عَقَلَ، رَبَطَ، صَارَ، فَرَضَ |
| Ифтиъол боби | 26 | 109 | 0 | اِخْتَلَفَ، اِحْتَاجَ، اِلْتَحَقَ، اِشْتَرَى، اِبْتَعَدَ، اِتَّبَعَ، اِهْتَمَّ، اِغْتَرَبَ، اِعْتَقَدَ، اِتَّجَهَ، اِنْتَقَلَ، اِسْتَمَعَ، اِخْتَفَى، اِزْدَادَ، اِشْتَهَرَ، اِنْتَشَرَ، اِعْتَمَدَ، اِحْتَطَبَ، اِقْتَرَضَ، اِصْطَادَ، اِتَّصَلَ، اِزْدَهَرَ، اِجْتَمَعَ، اِخْتَارَ، اِنْتَهَى، اِتَّفَقَ |
| Тафъил боби | 22 | 103 | 0 | فَكَّرَ، صَلَّى، فَضَّلَ، سَلَّمَ، قَدَّمَ، أَدَّى، وَفَّقَ، رَوَّحَ، حَذَّرَ، غَيَّرَ، حَقَّقَ، رَبَّى، كَوَّنَ، عَلَّمَ، خَيَّمَ، صَوَّرَ، دَرَّسَ، وَفَّرَ، نَظَّفَ، أَثَّرَ، أَلَّفَ، شَجَّعَ |
| 3-боб (فَتَحَ – يَفْتَحُ) | 24 | 98 | 0 | ذَهَبَ، فَعَلَ، مَنَحَ، قَرَأَ، رَأَى، ظَهَرَ، وَضَعَ، وَقَعَ، جَعَلَ، سَأَلَ، صَنَعَ، رَحَلَ، نَشَأَ، نَجَحَ، مَلَأَ، فَحَصَ، نَصَحَ، سَبَحَ، سَمَحَ، دَفَعَ، مَنَعَ، رَفَعَ، جَمَعَ، بَعَثَ |
| Ифъол боби | 23 | 91 | 0 | أَرَادَ، أَحَبَّ، أَعْطَى، أَحْسَنَ، أَعَدَّ، أَشْرَفَ، أَقَامَ، أَصْبَحَ، أَصَابَ، أَنْهَى، أَنْزَلَ، أَسْرَفَ، أَفَاقَ، أَدْرَكَ، أَنْشَأَ، أَدَارَ، أَفْسَدَ، أَصْلَحَ، أَبْعَدَ، أَمْسَكَ، أَقْرَضَ، أَعْلَنَ، أَرْسَلَ |
| 4-боб (سَمِعَ – يَسْمَعُ) | 20 | 80 | 0 | عَمِلَ، شَاءَ، رَغِبَ، شَرِبَ، سَمِعَ، قَبِلَ، سَهِرَ، حَيِيَ، صَحِبَ، نَامَ، رَضِيَ، رَكِبَ، حَفِظَ، فَهِمَ، نَالَ، لَعِبَ، تَرِبَ، ظَفِرَ، بَقِيَ، قَوِيَ |
| Муфоъала боби | 19 | 64 | 0 | مَارَسَ، شَاهَدَ، قَابَلَ، هَاجَرَ، وَاجَهَ، حَاوَلَ، وَافَقَ، سَافَرَ، نَادَى، نَاقَشَ، غَادَرَ، نَاسَبَ، سَاعَدَ، حَافَظَ، شَارَكَ، عَالَجَ، خَالَطَ، بَارَكَ، حَارَبَ |
| Тафаъъул боби | 16 | 48 | 0 | تَعَلَّمَ، تَكَلَّمَ، تَحَدَّثَ، تَكَوَّنَ، تَقَدَّمَ، تَغَيَّرَ، تَخَصَّصَ، تَفَضَّلَ، تَأَثَّرَ، تَأَخَّرَ، تَخَرَّجَ، تَوَضَّأَ، تَسَوَّلَ، تَصَدَّقَ، تَطَهَّرَ، تَحَقَّقَ |
| Истифъол боби | 4 | 20 | 0 | اِسْتَطَاعَ، اِسْتَيْقَظَ، اِسْتَمَرَّ، اِسْتَعْمَلَ |
| Тафоъул боби | 3 | 12 | 0 | تَنَاوَلَ، تَرَاوَحَ، تَشَابَهَ |
| 6-боб (كَرُمَ – يَكْرُمُ) | 2 | 6 | 0 | كَثُرَ، ضَعُفَ |
| Инфиъол боби | 2 | 3 | 0 | اِنْعَطَفَ، اِنْقَسَمَ |
| Фаълала боби | 1 | 2 | 0 | تَرْجَمَ |
<!-- HISOB:OXIRI -->

## Holat

| Dars | Sahifa («Татбиқ») | Video |
|---|---|---|
| Kirish (kana) | — | ✅ tayyor (1:20), sayt — 10-bob «Кириш видеоси» |
| 1–5 | ✅ saytda | — |
| 6–45 | ⏳ (keyingisi — 6 «Жамнинг турлари») | — |
| 46 | ✅ saytda | ✅ tayyor (2:45), saytda mp4 |
| 47 | ✅ saytda | ✅ tayyor (2:49), saytda mp4 |
| 48 | ✅ saytda (23.11.2026) | ⏳ qoralama `src/video/kana02/` |
| 49 | ✅ saytda (23.11.2026) | ⏳ |
| 50 | ✅ saytda — 18.12.2026, «joyla» (`ish/tatbiq-50`) | ⏳ |
| 51–53 | ⏳ | U (53 — umumiy) ⏳ |
| 54 (2-jild, 11-bob boshi) | ✅ saytda (`ish/tatbiq-jar`, 27.12.2026, «joyla») | — |
| 55, 56 | ⏳ navbatdagisi — 55 «Жар ҳарфлари (2)» | — |
| Q1, Q2 | — (qarang: «Sahifada joyi») | ⏳ |

Kitobdagi kana darslari (`kitob-1-53.md` qatorlari): 46 — 5596–5765; 47 — 5766–5923; 48 — 5924–6077; 49 — 6078–6221; 50 — 6222–6303. Kana yana: 28-dars (2466; raf/nasb o'rinlari ro'yxati), 53-dars (6728; umumiy takror). Lam va jazm — ~20-dars (2270–2296).

## Darslar bo'yicha

### 3-dars
- **Sahifa:** ✅ va'da «Урарди» (takrorlanib turgan ish) — «Бу ҳақда 47-дарсда» → 47 sahifa «Қўшимча» (+ oyat, Maryam 55).

### 4-dars
- **Sahifa:** ⏳ va'da «Шакли ўзгарган жам — 6-дарсда» → 6-dars sahifasi.

### Kirish videosi (kana) — ✅ TAYYOR
- ✅ «эди» → kaana; «ноқис мозий феъли» uch so'zi; uch shakli (nomi va kitob darslari); ko'p uchrashi.
- ✅ Va'da «Охири ўзгарди — нега? Жавоби 46-дарсда» — javobi 46-dars videosida.

### 46-dars
- **Sahifa — ✅ saytda:** kitob matni; «Қўшимча»: ноқис nega, faqat jinsda, nasb alomatlari, aqlsiz jam; «Юқори даража»: Alloh haqida «doimo», xabarsiz kaana, «aylandi».
  - ✅ va'da «Исми замир бўлса, сонда ҳам — 48-дарсда» → 48 sahifa «Қўшимча» 1.
- **Video — ✅ TAYYOR** (kitob bilan solishtirildi: 5596–5765):
  - ✅ Mubtado–xabar eslatmasi; qoida atamalar bilan; sodda tushuntirish (ikkalasiga hukm qiladi); tarkibda aytilishi (uch qator); tarjima «эди / бўлди»; ismi muannas — «ت», ikki sukun — kasra; nasb alomatlari — fatha (mufrad, siniq jam), «ي», fatha o'rniga kasra; zohir ismiga faqat jinsda moslashadi; aqlsiz ko'plik (muzakkar: «الثِّيرَانُ»); inkor «مَا كَانَ»; savol (tasniya muannas).
  - ✅ Va'da «ism kaananing o'zini o'zgartiradi — birozdan keyin ko'ramiz» — shu videoning «Исми муаннас бўлса» sahnasida.
  - ➡ **Q2 ga:** doimiylik (Alloh haqida «doimo») — foydalanuvchi qarori, 21.11.
  - ➡ **47 ga** (kitobning 46-darsida bor, videoga kirmadi): savol–javob shakli — «هَلْ كَانَ…؟ / أَ كَانَ…؟», javob «نَعَمْ…» / «لَا، مَا كَانَ…», jumla turi («жумлатун истифҳомийя / хабарийя»), «لَا — жавоб ҳарфи»; aqlsiz **muannas** ko'plik — «كَانَتِ الْبَقَرَاتُ كَبِيرَةً (كَبِيرَاتٍ)», ikki xil joiz. → ✅ 47.
  - ➡ **47 ga:** ismi tasniya va jamda bo'lganda tarkibdagi raf alomatlari — «аломати ا», «аломати و». → ✅ 47.
  - ➡ **48 ga:** ismi zamir bo'lsa, kaana sonda ham o'zgaradi (video rejasi 0-bo'lim 12-band). → ⏳ 48 video.
  - ➡ **U ga:** kaana ismi va xabarining raf/nasb o'rinlari ro'yxatidagi o'rni (28-dars: raf o'rinlarining 5-si, nasb o'rinlarining 10-si; 46-dars mashqining 2-savoli).
  - «46 dan ko'chganlar» taqsimoti (47 ga va U ga) — Claude taklifi, foydalanuvchi tasdiqlaydi.

### 47-dars
- **Sahifa — ✅ saytda:** «Қўшимча»: kaana + muzoriy = «қилар эди» (3-dars va'dasi ✅), «бўлади» va «қилар эди» farqi, javobdagi ikki «لَا», aqlsiz jam; «Юқори даража»: «سَ» bilan, «لَمْ» bilan (qisqa).
  - ➡ «لَمْ» va nunning tushishi — to'liq 49 ga → ✅ 49 sahifa.
- **Video — ✅ TAYYOR (21.11.2026)** (kitob bilan solishtirildi: 5766–5923):
  - ✅ O'zi: muzoriysi «يَكُونُ» — «бўлади», u ham noqis (S2); kaana — kecha, yakuunu — bugun va ertaga, hukm o'sha (S3); muannasda «تَكُونُ», muzoraat harfi (S4); savol «هَلْ / أَ» va kitobdagi tarkib (S5); inkor «لَا يَكُونُ» (S7); «qilar edi» (kaana + muzoriy), xabar — jumla, nasb o'rnida, oyat (S9); «бўлади» bilan «қилар эди» farqi (S9 oxiri); xulosa va savol «تَكُونُ الْمُعَلِّمَتَانِ عَالِمَتَيْنِ» (S10).
  - ✅ 46 dan ko'chgan: savol–javob shakli va jumla turi (S5 — «истифҳомийя», S7 — javob «لَا», «хабарийя»; «نَعَمْ» — faqat ekranda); aqlsiz muannas ko'plik, ikki xil joiz (S8); ismi tasniya/jamda raf alomatlari «ا», «و» (S6).
  - ✅ Va'da «Sirini oxirida ochamiz» (S1: gapda yana bir fe'l bor) — javobi S9 da.
  - ➡ **U ga:** yakuunu ismi va xabarining raf/nasb o'rinlari ro'yxatidagi o'rni (47-dars mashqining 2-savoli).

### 48-dars
- **Sahifa — ✅ saytda (23.11.2026):** kitob matni, jadvallar, 6 tarkib kartasi; «Қўшимча»: zamir bo'lsa sonda ham (46 va'dasi ✅), ikki xil «т», nimaga mabniy, alif qayerga ketdi, كُنَّ / كُنَّا; «Юқори даража»: zamir xabar, «akaluuniy-l-baroghiys» lahjasi.
  - «Nega كُنْتُ?» — qisqa javob shu sahifada («Алиф қаерга кетди?»); ✅ to'liq javob 50 «Қўшимча» 3.
  - Va'da «Музорий ва амрда ҳам шу қоида — 49 ва 50-дарсларда» → ✅ 49 · ✅ 50 («Амр қандай ясалади»).
- **Video — ⏳:**
  - ⏳ O'zi: uch shakl (moziy, muzoriy, amr); moziy tuslanishi va tarjimasi; ismi bo'ladigan zamirlar = moziy fe'ldagi fo'il zamirlari; mustatir «هُوَ / هِيَ» (joiz); «مَا كَانُوا» — «و» zamir, «ا» farqlash alifi; «كَانَتَا»; «كُنَّ» (idg'om); «كُنْتَ».
  - ⏳ 46 dan ko'chgan: ismi zamir bo'lsa — sonda ham.
  - ⏳ Va'da beriladi: «Nega «kuntu»? — 50-darsda» (javobi 50 da).

### 49-dars
- **Sahifa — ✅ saytda (23.11.2026):** kitob matni, jadvallar (tarjima «Таржима» tugmasi bilan), 6 tarkib kartasi; «Қўшимча»: fe'lning o'zi e'robli (zamma / nun sobit / mabniy; لَا، لَنْ، لَمْ), «و qayerga ketdi» (48 va'dasi ✅), bir shakl — ikki ma'no (تَكُونُ، تَكُونَانِ; vojib/jo'iz); «Юқори даража»: «لَمْ يَكُ» — nunning tushishi to'liq (4 shart, Maryam 20, Muddassir 43, Bayyina 1; Yunus fikri; 47 dan ✅), xabar ismdan oldin (Ixlos 4).
  - Va'da «Амрда ҳам шундай — 50-дарсда» → ✅ 50 «Қўшимча» 1.
- **Video — ⏳:**
  - ⏳ O'zi: «يَكُونُ» tuslanishi va tarjimasi; ko'rinadigan zamir faqat «ي، ا، و، نَ»; mustatir: «هُوَ / هِيَ» joiz, «أَنْتَ» vojib; «لَا يَكُونُونَ»; «يَكُنَّ» (idg'om).
  - ⏳ «لَمْ يَكُنْ», nunning tushishi: «lam» kitobda ~20-darsda o'tilgan (23.11.2026 tekshirildi) — shart bajarildi, shu videoga; sig'masa ➡ Q2.

### 50-dars
- **Sahifa — ✅ saytda (18.12.2026, «joyla»; `ish/tatbiq-50`; foydalanuvchi: 14.12 taklif → «Qil» → maket → «Hop»):** kitob matni (6222–6303; opechatka «طَالِبَتانِ» → «طَالِبَتَانِ»), ikki jadval (faqat II шахс), 5 tarkib kartasi, Машқ 3 savol (kitobdagi; 3-savol — javobsiz yolg'iz gaplar, `oq` shu uchun moslandi). Yolg'iz alif matnda «алиф ⟨ا⟩» deb yozildi.
  - «Қўшимча»: 1) amr qanday yasaladi, و tushishi/qaytishi, ⟨ك⟩ harakatli — vasliy hamza kerak emas, uch shakl bir joyda (48 va 49 va'dalari ✅); 2) amr nimaga mabniy — jazmdagidek (kufaliklar fikri alohida); 3) «Нега كُنْتُ?» to'liq javobi — uch savol, zamma haqida ko'pchilik (naql) va Ibn Hojib (48 dan ✅); 4) xabarning uch turi va yashirin كَائِنٌ («Sahifada joyi» ❓ → ✅); 5) «Бўлма» — لَا تَكُنْ (A'rof 205).
  - «Юқори даража»: xabarsiz (tomma) كُنْ — «كُنْ فَيَكُونُ» (Yosin 82); لِيَكُنْ (Oli Imron 104); taqiqda nun tushishi لَا تَكُ (Nahl 127); istisno خِفْتُ.
- **Video — ⏳:**
  - ⏳ O'zi: «كُنْ، كُونِي، كُونَا، كُونُوا، كُنَّ» va tarjimasi; zamirlar = amr fe'lidagi fo'il zamirlari; «كُنْ» — vojib «أَنْتَ»; «كُونِي» — nun hazfiga mabniy; xabar nasbda; jumla talabiyya; sarf (asli «كَوَنَ», vovning tushishi va qaytishi).
  - ⏳ 48 dagi va'daning javobi: «Nega «kuntu»?» (kelishilganlar — video rejasi 4-bo'lim oxiri).

### 54-dars — Жар ҳарфлари (1) (2-jild boshi)
- **Sahifa — ✅ saytda (`ish/tatbiq-jar`, 27.12.2026, «joyla»; foydalanuvchi: «Татбиқ o'zimizni kitob. Qolganini o'zing o'ylab chiqib…» → «Yaxshilab o'ylab chiqib qil»):** kitob matni (`eski-54-94/54.txt`), «мутааллиқ» chizmalari qayta chizildi (`mt`), 8 harf — har biri o'z sarlavhasida, 4 tarkib kartasi, Машқ 7 savol (4-savol — tanlash, 7-savol — 13 savol–javob).
  - **Kitobdan farqi:** «أَنَا بِخَيْرٍ» — kitobda zoida; sahifada oddiy jar harfi, mahzuf «كَائِنٌ» ga mutaalliq (grammatika fayli 4.6, 09.12.2026 qarori — darslardagidek); kitobdagi fikr «Юқори даража» 3 da. Zoida misoli o'rniga «لَيْسَ السَّفَرُ بِحَرَامٍ».
  - «رَجَعَ عَنِ الْمَدْرَسَةِ» — kitobdagidek qoldi; «қайтди» uchun ko'proq «مِنْ» ishlatilishi «Қўшимча» 4 da aytildi.
  - «Қўшимча»: nega «jar»; mutaalliqni topish; keyingi so'z «اَلْ» bilan boshlansa (yozilishi, o'qilishi); «مِنْ» va «عَنْ» farqi; Isro 1. «Юқори даража»: boshqa jar harflari; zoida qayerda keladi; «أَنَا بِخَيْرٍ» haqida boshqa fikr; «مِنْ» — ba'zi va bayon.
  - ➡ **55 ga:** majrurning alomatlari (kasra, «ي», g'ayri munsarif — fatha; g'ayri munsarif kitobda yo'q — shu yerga qo'shiladi).
  - ➡ **56 ga:** jar harfi + so'roq so'zi; yolg'iz jar-majrur gapi (mahzuf fe'l); «لِـ» — «кимники» ma'nosi.
  - ➡ **57–59 ga:** zamir ulanganda «إِلَيْهِ، عَلَيْكَ», «لِـ» fatha oladi («لَهُ»), «هُ → هِ».

### Q1 «Kana xabari» (video) — ⏳
- Xabar 3 turi; yashirin «كَائِنٌ»; xabarning oldinga o'tishi (video rejasi 6-bo'lim). Xabar ismdan oldin — sahifada ✅ 49 «Юқори даража».

### Q2 «Qiyinroq daraja» (video) — ⏳
- Doimiylik (46 dan ko'chgan); «aylandi»; xabarsiz (tomma); ta'kid uchun (zoida); «مَا كَانَ لِـ… أَنْ»; kaananing tushishi; nunning tushishi (49 videosiga sig'masa) — video rejasi 7-bo'lim.

### U (53-dars, umumiy video) — ⏳
- Hamma videolar xulosasi; 46 va 47 dan ko'chgan — raf/nasb o'rinlari ro'yxatidagi o'rni.

## Sahifada joyi — video Q1, Q2 mavzulari

| Mavzu | Sahifada | Holat |
|---|---|---|
| Doimiylik (Alloh haqida «doimo») | 46 «Юқори даража» | ✅ |
| Xabarsiz (tomma) kaana | 46 «Юқори даража» | ✅ |
| «Aylandi» (صَارَ ma'nosi) | 46 «Юқори даража» | ✅ |
| Nunning tushishi | 49 «Юқори даража» | ✅ |
| Xabar ismdan oldin | 49 «Юқори даража» | ✅ |
| Ta'kid uchun (zoida) kaana | 53 «Юқори даража» (foydalanuvchi, 14.12.2026: «Qil») | ⏳ |
| «مَا كَانَ لِـ… أَنْ» — «yarashmaydi» | 53 «Юқори даража» (14.12.2026) | ⏳ |
| Kaananing tushishi | 53 «Юқори даража» (14.12.2026) | ⏳ |
| Xabar 3 turi, yashirin كَائِنٌ | 50 «Қўшимча» 4 | ✅ |
