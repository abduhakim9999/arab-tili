# Tarjima qoidasi (o'zbekcha matn)

Yagona manba — o'zbekcha tarjima yozilishi va dars matnini tekshirish qoidalari shu yerda (28.11.2026 da `yangi-dars` skillidan ko'chdi; skill faqat shu faylga havola qiladi). Tarjima ovozda qanday aytilishi (qavsdagi variantdan bittasi, lotin yozuv) — `docs/texnik/05-eshitish.md`.

## 1. Yuklamalar chiziqcha bilan (28.11.2026, foydalanuvchi: «chi chiziqcha bilan yozilishi kerak … Saida-chi»)

- O'zbek imlo qoidasi: **-чи, -ку, -ю** yuklamalari so'zga chiziqcha bilan yoziladi: «Саид-чи қаерда?», «Ўзинг-чи?», «бор-ку», «келди-ю».
- So'zning o'z qismi bo'lgan «чи» ga tegilmaydi: ишчи, ўқувчи, сотувчи, элчи, сабабчи; tartib sonlar (биринчи, иккинчи); -моқчи (демоқчи).
- Hamma joyda bir xil: dars sahifasi (`NN.html`, `src/build/outputs/`), lug'at (`vocNN.py`, `b1.txt`), Eshitish (`tinglash.html`, `listen/lN.json`), `data/*.json` (`ajrat.py` bilan qayta yasaladi). Chiziqcha ovozga ta'sir qilmaydi — audio qayta yasalmaydi.
- Kitob nusxalari (`src/manba/grammatika/`, `scratchpad/sarf/`) — kitob matni, o'zgartirilmaydi.
- 28.11.2026 tuzatilgani (`tayyor-chi-yuklama`): Саид-чи, Саида-чи, Кўзойнак-чи (9-dars), Бу-чи (7), аҳволларинг-чи / ишларинг-чи (1 — lug'at misoli, 2), миллатинг-чи, фуқаролигинг-чи (3). -ку va -ю darslarda yo'q edi (borlari allaqachon chiziqcha bilan).

## 2. Hujjat tarjimasini tekshirish (26.11.2026, foydalanuvchi: «сўзларни эмас — сўзлар бўлади, bunday xatolar bo'lsa tuzat»)
- Tarjima faqat harf adashishiga emas, **o'zbekcha grammatikaga** ham tekshiriladi:
  - kelishik va qo'shimcha mosligi: «Бизга иш керак, сўзларни эмас» → «сўзлар эмас»; «فِي» — «-да»: «ўқиганинг эмас» → «ўқиганингда эмас»;
  - birlik/ko'plik mosligi: «мукофотлардан бири — … мукофотларидир» (99-dars) — bir-biriga mos emas;
  - ortiqcha so'z: «Сабаби у ерда» → «Сабаби»; bir gapda ikki marta bir ma'no («Жумладан, … шулар жумласидандир»);
  - ortiqcha tinish belgisi: «намозхонада, намоз ўқияпти».
- Tarjima arabchadan ma'no jihatidan uzoqlashgan joy (grammatik xato emas) — alohida «ma'no farqi» deb ko'rsatiladi.
- Tuzatishlar `yangi-dars` 3-qadamida alohida ro'yxatda beriladi; **hujjat tarjimasi foydalanuvchi roziligisiz o'zgarmaydi**.
- Dars hujjatida tarjima bo'lmasa — tarjima kitob lug'atidagi misol-tarjimalar asosida qilinadi va foydalanuvchiga aytiladi (31.10.2026; grammatika fayli 1-bo'lim).

## 3. Arabcha matn harakati — lug'atga qarab (26.11.2026, foydalanuvchi: 90-darsda «битолатун (ишсизлик) бўлиши керак»)
- Harakat avvalo dars ovoziga, keyin sahifa rasmiga qarab qo'yiladi (PDF matni buzilgan bo'ladi; grammatika fayli 1-bo'lim).
- Hujjatda harakat yo'q bo'lsa yoki ovozda aniq eshitilmasa — so'z harakati mashhur lug'atdan tekshiriladi (Lisonul-arab, as-Sihoh, al-Mu'jam al-vasit); zamonaviy keng tarqalgan o'qilishga tayanilmaydi.
- Ma'no harakatga qarab o'zgarsa (بِطَالَةٌ — ishsizlik, بَطَالَةٌ — botirlik) — lug'atdagisi qo'yiladi; ovoz yoki hujjat bilan farq qilsa — `yangi-dars` 3-qadamida aytiladi.
- Ovozda ikki xil o'qilishi mumkin bo'lgan so'zni (majhul/ma'lum, tanvin, g'ayri munsarif) bepul fonema tekshiruvi bilan solishtirish mumkin: `listen/ctcscore.py` (nomzod talaffuzlar CTC bo'yicha; 99-darsda ishlatildi). Vaqf qilingan so'z oxiri ovozdan bilinmaydi — grammatikaga qarab qo'yiladi.

## 4. Tarjima ko'rinishlari (Синхрон, Маъноси; so'zma-so'z — «Таркиб»da); «Синхрон» bo'laklash (07.12.2026, foydalanuvchi: «sinxron tarjima … oxiriga aytgandan keyin oxiridan tarjima qilsa sinxronda qolib ketadi … iloji boricha mayda gap qilib tarjima qilib ketiladi»; «ketma-ket qilishni boshlaymiz»)
Gap ostida tarjima ikki ko'rinishda — **Синхрон** va **Маъноси** («Таржима» tugmasini bosib turish); **so'zma-so'z ma'no — «Таркиб» ichida**: «Таркиб» va «Таржима» yoqiq bo'lsa har so'z tagida arabcha → ma'no → vazifasi, gap tarjimasi esa «Таркиб»da umuman ko'rinmaydi, «Таржима» o'chiq bo'lsa ham (takror bo'lmasin; 07.12.2026, foydalanuvchi: «tarkibda shundoqham pastida ma'no bo'lsa tarjimani qo'shmasakchi?» → «Ha»; «tarkibga kirganda tarjima chiqmasligi kerak» → «Qil»; uni o'qish uchun «Таркиб» o'chiriladi) (07.12.2026, foydalanuvchi: «har bitta so'z qaysiga tegishligini ko'rsatish kerak … so'zma-so'z tarjimani tarkibni ichiga tiqib qo'ysak … bu yerda faqat ikki xil tarjima: sinxron va tarjima» → «Qil»;  kod — `tarjima3.js`, `docs/texnik/26-tarjima-korinish.md`):
- **So'zma-so'z ma'no** («Таркиб»da) — har arabcha so'z tagida **shu matndagi bitta ma'nosi** (`SZ`; 07.12.2026, foydalanuvchi: «bu yer lug'at o'rganadigan joy emas — matnda qaysi ma'noda kelganini bilish kerak; chiroyli tarjima bo'lishga harakat»). Avval ustoz tarjimasiga qaraladi — u qaysi so'zni ishlatgan bo'lsa, o'shani olinadi; lug'atdagi bir necha ma'no («қандай, нима», «сазовор бўлдинг, қўлга киритдинг») yozilmaydi. Ketma-ket o'qilganda ma'no chiroyli chiqadigan shakl tanlanadi: mavsul — «шундайки», fe'l — ustozdagi zamon va shaxsda, jar harfi va majrur — bitta guruh (shibhu jumla; qatorda ajralmaydi), tagida bitta ma'no, harf bergan qo'shimcha bilan («мукофотлари{ни}»; foydalanuvchi: «n ikkita joyda bo'lib qoladi-ku … jar harfi bilan majrurni bitta qilib, bitta joyda ko'rsatib» → «Qil») («فِي نَجَاحِي» — «муваффақиятимга»; foydalanuvchi: «-га муваффақиятим desa gap chiqmaydi»; ma'lumotda «+»), atf so'zi ham ma'tufun alayhning qo'shimchasini oladi («ва мукофотга»), izofada mudofun ilayh ustoz tarjimasidagi bog'lovchi bilan («ҳадис бўйича», «нотиқлик бўйича», «Пайғамбаримизнинг»; foydalanuvchi: «izofa bo'lyapti-ku … notiqlik bo'yicha mukofotni bo'lishi kerak»; sifatli birikmada — o'zbekchadagi oxirgi so'zda: «Қуръони · Карим бўйича», «маълумотлар бўйича · умумий»; so'zning yolg'iz ma'nosi — «Луғат»da va so'z oynasida), atf و — so'z bilan birga («ва мукофот»). **Tayyor ibora — so'zma-so'z ma'nosi hamma darslarda bir xil** (so'z tagidagi ma'no ham, lug'atdagi «луғ.» izohi ham; to'liq tarjima erkin — «Э қойил!», «Аллоҳга шукр»). Ro'yxat — `src/build/iboralar.json` (mavjud ibora shu yerdan olinadi; yangi ibora — avval ro'yxatga), tekshiruv — `src/build/ibora_tekshir.py` (har «joyla»da `tekshir_data.py` ichida; farq bo'lsa joylash to'xtaydi). Masalan: مَا شَاءَ اللَّهُ — «(бу) · нарса · хоҳлаган · Аллоҳ» (tahlildagi mavsul o'qilishi, (هَذَا) taqdiri bilan; «нимаики · хоҳлади» emas); اَلْحَمْدُ لِلَّهِ — «барча ҳамд-сано · Аллоҳга (тегишли)»; صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ — «шарафли қилсин · Аллоҳ · у зотни · ва омон қилсин» (08.12.2026, foydalanuvchi: «so'zma-so'zda aynan qanday ma'noligini yozish kerak» → «Bundan keyin bo'lmaydimi bunday xato» → «Yana yaxshilab tekshirib to'g'risini qil»; 98-darsdagi «шукр» ham shu qoida bilan almashdi).
- **O'zbekcha ma'no rangsiz, har biri och fonli oynada** (08.12.2026 kech, foydalanuvchi: «o'zbekchadagi ranglar ko'zni chalg'ityapti» → «Ha, to'g'rilar»; shu kun ertalabki qo'shimchani bo'yash qarori bekor). Rang faqat arabcha so'zda; o'zbekcha ma'no bir xil to'q rangda, har so'z ma'nosi alohida och fonli oyna ichida — qo'shni ma'nolar qo'shilib ketmaydi. Ma'lumotda `{…}` belgilari qoladi (qaysi qo'shimcha arabcha holatni bildiradi): maf'ul «-ни», jar harfi bergan «-га/-да/-дан/-даги», muzofun ilayh olmoshining egaligi, «-нинг», olmosh maf'ul; `{…<}` — boshidagi jar harfi, `{…>}` — oxiridagi olmosh. Sahifada ular ajratilmaydi.
- **Yashirin (mahzuf) so'z tagida ma'no** — faqat o'zbekcha tarjimada o'sha so'z bo'lsa, qavsda: «(бу)», «(у)», «Уйда бир киши бор»dagi «(бор)». O'zbekchada aytilmaydigani (masalan, «الْحَمْدُ لِلَّهِ»dagi كَائِنٌ — «Аллоҳга шукр») — tagida ma'no yo'q, faqat arabchasi; bosilganda bog'lanishi ko'rinadi (07.12.2026, foydalanuvchi: «A yoki B o'zing o'ylab ayt» → A; «(бор)» bu gapda g'alati, «(хос)» esa so'zning emas, لِ ning ma'nosi). Yozuvi bir qatorda, ustun kengayadi.
- **Маъноси** — ustoz tarjimasi (`TR`), boshidan oxirigacha silliq o'qiladigan eng chiroyli tarjima (07.12.2026, foydalanuvchi: «ma'nosi degan kartada endi lug'aviy … so'zlar kerakmi? … eng chiroyli ma'no tarjima qilinib qo'yilishi kerak» → ro'yxat → «Qil»): «луғ. …» qavsi yozilmaydi (u — «Сўзма-сўз»da); muqobil so'zlardan («(сизлардан)», «(кечирсин)») bittasi qoladi; ma'no uchun qo'shilgan so'z («менга қилган», «мени», «ҳаққимга») qavssiz yoziladi va ovozda o'qiladi; «(с.а.в.)» kabi odobiy izoh qoladi. Arabcha ibora o'zbekcha tabiiy muqobili bilan («бошимизни баланд қилдинг» → «юзимизни ёруғ қилдинг»). Ustoz so'zi asos; o'zgarish foydalanuvchi tasdig'i bilan. Lug'at misollaridagi «луғ.» qavslari qoladi — u yerda so'z ma'nosini ko'rsatadi.
- **Синхрон** — sinxron tarjimon usuli: gap tugashini kutmay, arabcha tartibda har bo'lak darhol o'zbekchaga o'giriladi (`SX`). Sahifada har bo'lak — blok: tepada arabcha bo'lak, aynan tagida o'zbekchasi, ikkalasi o'ng chetdan tekis, blok och fonli oyna ichida (08.12.2026: siljib turmasin); bloklar matndek o'ngdan chapga oqadi, sig'sa yonma-yon, sig'masa pastga (katta matnda ham tagiga qarab o'qib ketiladi; 08.12.2026, foydalanuvchi: «har bitta ma'nosini o'z tagiga o'zi bilan bitta qilib qo'yib ketsak» → «Ha, shunday qil»); oxirida to'liq tarjima (Маъноси) kichikroq; ЎЗ ovozi shuni o'qiydi (07.12.2026, foydalanuvchi: «har bitta sinxronda gapni tagiga ma'nosini qo'ysa» → «Qil»; «har gapni tagida bo'lgan yaxshimasmi sinxron tarjima?» → «Qil»). «Таркиб»da matn yaxlit (ramka va chiziqlar butun gapga). Ma'lumoti — Claude taklifi; foydalanuvchi ko'rib tuzattiradi, ustoz tarjimasi o'rniga turmaydi.

Bo'laklash qoidasi:
1. Har bo'lak — o'zi qisqa gap; orqaga qaytib tarjima qilinmaydi.
2. Fe'l arabchada boshida bo'lsa — birinchi bo'lakda aytiladi, aniqlovchi bo'lak keyin «—» bilan ulanadi («Мукофотга сазовор бўлдим — Қуръони Карим бўйича.»).
3. Yangi bo'lak vazifasiga mos bog'lovchi bilan boshlanadi. Sahifada sinxron matni **bir xil ko'rinishda** — bog'lovchi qalin emas, qo'shilgan so'z va izoh och rangda emas, bo'lak ostida vazifa yozuvi yo'q (08.12.2026, foydalanuvchi: «fa sabab, allati ismi mavsul degan yozuvlar kerakmi? O'zi bu tarkibda bor-ku» → «to'q rang qilib ba'zi joyini och rang qilish kerak emas, hech nima o'rgatmaydi»). Ma'lumotda (`SX`) bog'lovchi `{…}`, qo'shilgan so'z `[…]` va vazifa (arabcha harfi bilan) qoladi: «فَـ · сабаб», «لَكِنَّ · истидрок», «وَ · маътуф» (bog'lovchining o'zi ostida takrorlanmaydi; 07.12.2026, foydalanuvchi: «yashil bilan belgilab qo'yganing nima sababdan? … yaxshilab izlanib yaxshi yechimni tanla»):

| Arabchada | Vazifa | Bog'lovchi |
|---|---|---|
| وَ | маътуф | «Яна…», «ва…» |
| الَّذِي، الَّتِي، مَا | исм мавсул | «қайсики…», «нимаики…» |
| فَـ (сабаб), لِأَنَّ | таълил | «Чунки…» |
| فَـ (натижа, хулоса) | атф | «Демак…», «Шу боис…» |
| لَكِنَّ | истидрок | «Лекин…» |
| إِذَا، لَمَّا | шарт, вақт | «Қачонки…» |
| أَنَّ («айтди, билди»дан кейин) | — | «Шундайки…» |

4. Bitta bo'lakli qisqa gapga «Синхрон» yozilmaydi — u gapda «Маъноси» ko'rinadi.
5. Qavslar: [ ] — arabchada yo'q, ma'no uchun qo'shilgan so'z (o'qiladi); ( ) — izoh (o'qilmaydi).
6. Bo'laklar gapning hamma so'zini tartib bilan, takrorsiz qamrab oladi (`python3 src/build/sinxron_tekshir.py N`).

## 5. So'z + qo'shimcha imlosi — «шундан», «шу{дан}» emas (09.12.2026, foydalanuvchi, 99-dars 13-gap غَيْرُ ذَلِكَ skrinshoti: «Shudan degani nima degani? Nega Shudan deb yozilgan?» → «nima sababdan bu xato bo'lganini top va bundan keyin bunday xato bo'lmaydigan bo'lsin, xatolarni tuzat»)

- Sabab: so'zma-so'z ma'no ma'lumotda o'zak va qo'shimcha alohida yoziladi (`sz`: «мукофоти{га}»). ذَلِكَ ga «шу» + «{дан}» qo'yilgan — qo'shilganda o'zbekcha bo'lmagan «шудан» chiqqan. Eski tekshiruv faqat tuzilishni ko'rardi.
- Qoida: `{…}` belgisi faqat qo'shimchani ajratadi — qavslar olingach **o'zbek imlosi bo'yicha to'g'ri so'z** chiqsin; o'zakdagi o'zgarish o'zak tomonda yoziladi:
  - у / бу / шу / ўша + -га, -гача, -да, -дан, -дай, -даги → orada «н»: «ун{га}», «бун{да}», «шун{дан}», «ўшан{дан}» (-ни, -нинг da «н» qo'shilmaydi: «у{ни}», «шу{нинг}»);
  - мен / сен + -ни, -нинг → «мен{и}», «сен{инг}» (менни, сеннинг emas);
  - к / қ / ғ bilan tugagan so'z + -га → «юрак{ка}», «тупроқ{қа}», «тоқ{қа}» (тоғ → тоққа).
- Tekshiruv: `python3 src/build/imlo_tekshir.py` (`sinxron_tekshir.py` ichida ham; «joyla»da majburiy — `docs/texnik/09-tekshirish.md`). Yangi shunday xato turi topilsa — qoidasi shu ro'yxatga va `imlo_tekshir.py` `QOIDALAR` ga qo'shiladi.
- 09.12.2026 tuzatilgani: 99-dars 13-gap «шу{дан}» → «шун{дан}» (`src/build/sinxron/99.json`, `99.html`). Butun repo tekshirildi — boshqa joyda bu xatolar yo'q (kitob matni `src/manba` va `scratchpad` dagi 3 ta «…қга/…кга» — kitob nusxasi va qoralama, o'quvchiga chiqmaydi, tegilmadi).
