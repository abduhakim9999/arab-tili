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
- **So'zma-so'z ma'no** («Таркиб»da) — har arabcha so'z tagida **shu matndagi bitta ma'nosi** (`SZ`; 07.12.2026, foydalanuvchi: «bu yer lug'at o'rganadigan joy emas — matnda qaysi ma'noda kelganini bilish kerak; chiroyli tarjima bo'lishga harakat»). Avval ustoz tarjimasiga qaraladi — u qaysi so'zni ishlatgan bo'lsa, o'shani olinadi; lug'atdagi bir necha ma'no («қандай, нима», «сазовор бўлдинг, қўлга киритдинг») yozilmaydi. Ketma-ket o'qilganda ma'no chiroyli chiqadigan shakl tanlanadi: mavsul — «шундайки», fe'l — ustozdagi zamon va shaxsda, jar harfi va majrur — bitta guruh (shibhu jumla; qatorda ajralmaydi), tagida bitta ma'no; harf bergan qo'shimcha harf rangida, `{…}` («мукофотлари{ни}»; foydalanuvchi: «n ikkita joyda bo'lib qoladi-ku … jar harfi bilan majrurni bitta qilib, bitta joyda ko'rsatib» → «Qil») («فِي نَجَاحِي» — «муваффақиятимга»; foydalanuvchi: «-га муваффақиятим desa gap chiqmaydi»; ma'lumotda «+»), atf so'zi ham ma'tufun alayhning qo'shimchasini oladi («ва мукофотга»), izofada mudofun ilayh ustoz tarjimasidagi bog'lovchi bilan («ҳадис бўйича», «нотиқлик бўйича», «Пайғамбаримизнинг»; foydalanuvchi: «izofa bo'lyapti-ku … notiqlik bo'yicha mukofotni bo'lishi kerak»; sifatli birikmada — o'zbekchadagi oxirgi so'zda: «Қуръони · Карим бўйича», «маълумотлар бўйича · умумий»; so'zning yolg'iz ma'nosi — «Луғат»da va so'z oynasida), atf و — so'z bilan birga («ва мукофот»).
- **Holatni bildiradigan o'zbekcha qo'shimcha — arabcha so'z (bo'lagi) rangida** (`SZ` da `{…}`; 08.12.2026, foydalanuvchi: «o'zbekcha so'zlarni ham tarkib bo'yicha ranglariga moslashsa?» → butun so'z emas, faqat qo'shimcha → «o'zbekcha ifodalasa bo'ladiganlarini qilamiz»). Butun ma'no bo'yalmaydi (mayda matnda och rang o'qilmaydi; ikki qatlam — grammatika va ma'no — ajralib tursin). Bo'yaladi: maf'ul «-ни» («нима{ни}», «бош{имиз>}{ни}»); jar harfi bergan «-га/-да/-дан/-даги» («Аллоҳ{га<}», «{сиз>}{дан<}»); muzofun ilayh olmoshining egalik qo'shimchasi («бола{м>}», «дўст{инг>}», «ҳаёт{им>}{даги}»); muzofun ilayh/sifat «-нинг» («Пайғамбаримиз{нинг}»); olmosh maf'ulning butun o'zbekchasi («{менга>} ёрдам бериб…», «{икковингизни>} мукофотласин»). Bo'yalmaydi: raf' (mubtado, fo'il — o'zbekchada qo'shimchasiz), «бўйича» kabi ko'makchi, ustoz tarjimasida qo'shilgan egalik («мукофотларим» — arabchada olmosh yo'q), fe'l shaxs qo'shimchasi (hozircha). Belgi: `{…}` — so'zning asosiy bo'lagi rangi, `{…<}` — boshidagi jar harfi (بِ، لِ، مِنْ، عَلَى), `{…>}` — oxiridagi olmosh; jar guruhida oddiy `{…}` — jar harfi so'zi rangi.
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
