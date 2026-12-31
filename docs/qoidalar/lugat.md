# Lug'at qoidasi — yagona manba

Dars «Луғат» yorlig'idagi har yozuv nimadan iborat bo'ladi va qanday ko'rinadi. Yangi dars lug'ati boshidanoq shu qoida bilan tuziladi. Eski dars tuzatilganda ham shu qoidaga keltiriladi.

Asos — 27.11.2026, foydalanuvchi so'zlari:
- «so'zning o'zi, tarjimasi alohida, matndagisi bilan matndagi tarjimasi alohida — bir-biriga qorishib ketmasin»;
- «mufrad bilan jam ketma-ket yoziladi, orada ج; muannasi bo'lsa — مؤ bilan»;
- «ikkalovi bir xil bo'lsa — bitta misol yetarli»;
- «jar harfini belgilab, tagida misolda jar harfi bergan ma'noni ham belgilab ko'rsatsin»;
- «ba'zi fe'llar jar harfisiz o'zi shundoq ma'no beradi — ularga ko'rsatish shart emas»;
- «aynan matndagi ma'noni tushuntirib berish kerak lug'at».

Shu qoidaga keyin qo'shilgan qarorlar (oldingi kunlarda qilinib, 28.11.2026 da shu yerga yig'ildi):
- 24.11.2026: muzakkar/muannas belgisi «(мз)/(мн)» ma'noda qoladi (هُوَ / هِيَ kabi juftlar bir xil bo'lib qolmasin, «shunday qolaversin»);
- 26.11.2026: bu belgi alohida kichik kulrang yorliq bo'lib chiqadi — «музаккар» / «муаннас» («o'qilayotganga ulanib ketgandek o'qib yuboradi»);
- 26.11.2026 va 28.11.2026: ikki maf'ulli fe'lda belgi o'rniga «икки мафъулли» yozuvi («ikkita maf'ul deb yozib qo'ygan yaxshimi?», «ikkita hu bilan yozmasdan ikkita maf'ulli deb yozadigan qilgandik»).

Ma'lumot oqimi va skriptlar — `docs/texnik/14-takror-malumot.md`. Bu faylda faqat qoidaning o'zi.

## 1. Lug'atga nima kiradi
- Dars matnidagi **hamma so'z**, matn tartibida. Ot `ال`siz yoziladi. Qo'shilib keladigan harf va olmosh ham kiradi (بِ، وَ، سَ، ..كِ، ..هَا).
- Oldingi darsda shu ma'noda bor so'z yangi kartaga aylanmaydi. U o'sha yozuvga `ay` bilan bog'lanadi. Yangi ma'no bo'lsa — `asl` bilan o'z kartasi bo'ladi.
- Takrorga kirmaydiganlar (atoqli otlar, sonlar va h.k.) ma'nodagi belgidan bilinadi: «(эр.исми)», «(аёл исми)», «(вил.шаҳ.)».
- Kitob lug'ati berilsa — tartib raqami va ma'nolari kitobdagidek, kitob yozuvlari joyida qoladi (31.10.2026, 22.11.2026; texnikasi — `docs/texnik/14-takror-malumot.md`). 22.11.2026 dan kitob lug'atini yuklash shart emas — lug'atni Claude dars matnidan tuzadi. Foydalanuvchi keyin kitob lug'atini tashlasa (98-dars, 07.12.2026: «muqobillashtirish kerak» → «o'zing o'ylab eng yaxshi variantni ber» → «Qil») — Claude tuzgan yozuvlar kitobdagisiga almashadi (raqam, ko'plik, ma'no; kitobdagi qisqa «..َاتٌ» kengaytiriladi), kitobda bor-u matnda yo'q so'z ham qo'shiladi (98: سُعْدَى), kitobda yo'q matn so'zlari joyida qoladi; misol — dars matnidan, yangi tarjima bilan.

## 2. Bosh qator — so'zning o'zi
**Ot.** Birlik, ko'plik va muannas bitta qatorda, kitobdagidek ketma-ket yoziladi:
- muzakkar, muannasi yo'q: `دَرْسٌ ج دُرُوسٌ`;
- muannasi bor: `مُعَلِّمٌ مؤ. مُعَلِّمَةٌ ج مُعَلِّمُونَ`;
- «ة»siz muannas ot (أَرْضٌ، يَدٌ، نَفْسٌ): so'z yonida «(مؤ.)» chiqadi (VOC `mq: 1`).

Ko'plik to'liq yoziladi (kitobdagi «..ُونَ» kengaytiriladi).

**Fe'l.** To'rt shakl yoziladi: moziy – muzore' – amr – masdar.

**Boshqaruv** yozuv oxirida, qavsda turadi:
- **Jar harfi** — `(فِي ..)`, `(عَلَى ..)`, `(بِـ..)`… Faqat so'z **dars matnidagi ma'nosida** shu harf bilan kelsa yoziladi. Matnda harfsiz kelsa, yozilmaydi va o'zbekchada «(...га)» ham bo'lmaydi.
  - Masalan, سَاعَدَ الْأُسْرَةَ («oilaga yordam beradi») — belgisiz, ma'nosi «ёрдам бермоқ».
- **Ikki maf'ul** (أَعْطَى، جَعَلَ، سَأَلَ، مَنَحَ…): ma'lumotda yozuv oxirida `(هُ هُ)` turadi — dastur fe'lni shundan taniydi. **Ekranda belgi ko'rinmaydi**, o'rniga kichik kulrang «икки мафъулли» yozuvi chiqadi: «Луғат» yorlig'ida (`shell.js bosh()`, `.la-im`) va takror kartasida (`takror.html silaB()`); ruschasi «два маф'уля» (`src/ru/lugat-qobiq.txt`). 28.11.2026.
  - Bitta maf'ul «(هُ)» yozilmaydi.
- Lozim fe'l (نَزَلَ) va nosix (كَانَ) belgisiz bo'ladi.

## 3. Ma'no
- **Matndagi ma'no** birinchi turadi va katta yoziladi (qaysi ma'no «matndagi» — 3b algoritmi). Katta lug'atlardagi boshqa muhim ma'nolar (`y`) uning tagida kichik va kulrang bo'ladi. Ma'no bittadan ko'p bo'lsa, raqamlanadi.
- Ot `ال`siz, fe'l «-моқ» bilan yoziladi. Takror kartasida: «Матндаги маъноси?» — gapdagi shaklda; «Арабчаси?» va «Мозийсини йиғинг» — moziyda («-ди», `lugat-moziy.json`) (4b).
- Jar harfi bo'lsa, ma'no boshida uning o'zbekcha jufti turadi: «(...га)», «(...да)», «(...дан)», «(...ҳақида)», «(...учун)», «(...билан)».
  - Jar harfi o'zbekchada «-ни» bo'lib tushsa, «(...ни)» yoziladi: حَافَظَ عَلَى → «(...ни) сақламоқ».
  - Jar harfisiz fe'lda oddiy «-ни» va «-га» yozilmaydi.
- **Muzakkar / muannas** (24.11, 26.11.2026): ot jufti farqlanishi kerak bo'lsa (هُوَ / هِيَ، أَنْتَ / أَنْتِ), ma'no oxirida «(мз)» / «(мн)» yoziladi. Ekranda u alohida kichik kulrang yorliq — «музаккар» / «муаннас» bo'lib chiqadi (ruscha «м. р.» / «ж. р.»). Texnikasi — `docs/texnik/14-takror-malumot.md` («Za'kar / muannas yorlig'i»).
  - **Mutakallim olmoshi — belgisiz** (08.12.2026, foydalanuvchi skrinshoti: لَكِنَّنِي kartasida chalg'ituvchi variant «менинг ... музаккар» edi → «ha shunday qil va boshqa darslarda ham»): ـِي، ـنِي، ـنَا ikki jins uchun bir xil, jufti yo'q — «(мз)» / «(мн)» yozilmaydi. 1-kitob lug'atida gapiruvchiga qarab (Холид — «менинг(мз)», Хавла — «менинг(мн)») yozilgan edi; 1, 2, 5, 6, 7, 9, 74, 94, 98-darslarda olib tashlandi (11 yozuv, ruschasi «мы; нас» ham).
- **Ismi tafzil (أَفْعَلُ)** (19.12.2026, foydalanuvchi, 102 أَطْوَلُ: «Eng uzun deyish kerak birinchisida, keyin … dan uzunroq»): ikki ma'nosi ham yoziladi — «(...дан) …роқ» (مِنْ bilan yoki qiyos) va «энг …» (izofa yoki ال bilan). Matndagisi birinchi (3b), ikkinchisi `y` da: 102 أَطْوَلُ «(...дан) узунроқ, узоқроқ», `y` «энг узун». Ma'noga «(طَوِيلٌ дан)» kabi yasalish izohi yozilmaydi — o'quvchi uni «طَوِيلٌ дан узунроқ» deb o'qiydi. «…роқ» ma'nosiga «(мз)» qo'yilmaydi — مِنْ bilan أَفْعَلُ ikki jinsga bir xil. Ruscha darsda `y` ning tarjimasi ham (`docs/texnik/12-ruscha.md`). Holat (19.12.2026, foydalanuvchi: «To'g'irla»): 9 أَكْبَرُ, 98 أَسْعَدُ, 101 أَشْهَرُ, 102 أَطْوَلُ، أَكْثَرُ — `y` qo'shildi; 97 أَكْثَرُ, 70 خَيْرٌ, 73 شَرٌّ — avvaldan ikki ma'noli.
- **Gapdagi kelishik va vazifa ma'noga yozilmaydi** (21.12.2026, foydalanuvchi, takror kartasi: اَلَّذِينَ «...кишиларнинг (мз. ж., исм мавсул, музофун илайҳ)» — «Allazina kishilarning degan ma'nosi yo'q» → «hamma yerini tuzatish kerak» → «Tuzat»): ma'no so'zning o'z holida, bosh kelishikda yoziladi. Gapdagi o'rnidan kelgan qo'shimcha («-нинг», «-ни», «-га», «-да») va vazifa nomi (музофун илайҳ, фоил, мафъул, сифат, хабар…) ma'noda ham, qavsda ham bo'lmaydi — bu so'zning xossasi emas, keyingi gapda u boshqa vazifada keladi. Ayniqsa mabniy otlarda (mavsul, ishora, so'roq): 99 اَلَّذِينَ — «шундай (кишилар)ки; ...ганлар (мавсул, кўплик мз)»; 98 مَا (mavsul) — «шундай нарсаки; ...ган нарса (исм мавсул)»; 90 ذَلِكَ — «шу, у (узоқни кўрсатади)». Qoladiganlar: fe'lning o'z jar harfidan kelgan qo'shimcha (2-bo'lim, «(...дан) чиқмоқ»), ma'noning o'zida turgan qo'shimcha (هُنَا «шу ерда», مِمَّ «нимадан?»), qo'shilma olmoshning shakllari («у(ни), унинг, унга») — ularning kartadagi ma'nosi `km` dan. Ustoz tarjimasidagi kelishikli so'z misolda yashil bo'lib qoladi (4-bo'lim) — gapdagi holat o'sha yerda ko'rinadi. Kitob lug'atida bitta so'z gapdagi vazifasi bo'yicha bir necha raqamli yozuv bo'lib kelsa (99 اَلَّذِينَ 2306, 2319, 2324), ma'no bitta bo'ladi, keyingi yozuvlar birinchisiga `ay` bilan bog'lanadi (raqami va misoli joyida). **Hamma darslar tekshiruvi** (21.12.2026): 2476 yozuv — vazifa nomi va gapdan kelgan kelishik qidirildi; tuzatildi: 99 اَلَّذِينَ (3 yozuv), 98 مَا، 90 ذَلِكَ.
- **Yaqin ma'noli so'zlar — umumiy ma'no bir xil so'z bilan** (19.12.2026, foydalanuvchi, takror kartasi: فَازَ «(...ни) қўлга киритмоқ, ютмоқ» yonida variant نَالَ «эришмоқ, сазовор бўлмоқ» — «Bir xil yaqinlashib qolibdi»): bir narsani anglatadigan so'zlarda (فَازَ بِـ، نَالَ، حَصَلَ عَلَى) umumiy ma'no har birida aynan bir xil o'zbekcha so'z bilan yoziladi. Shunda takror umumiy bo'lakli so'zni chalg'ituvchi qilmaydi (`takror.js` variantlari, `docs/texnik/14-takror-malumot.md`); boshqacha yozilsa, ikki to'g'ri javobli savol chiqadi (101 فَازَ ↔ نَالَ — 6 variantli kartalarning 45 foizida). So'zning o'ziga xos ma'nosi alohida: 101 فَازَ — «(...ни) қўлга киритмоқ, (...га) эришмоқ, сазовор бўлмоқ», `y` «(ўйин, мусобақада) ғолиб бўлмоқ, ютмоқ». **Hamma darslar tekshiruvi** (19.12.2026, foydalanuvchi: «Tuzat»): 969 karta ma'nosi ko'zdan kechirildi, gumonli juftlar `takror.js` variantlarida sanaldi; chiqib turganlari — `y` ga umumiy ma'no: 91 أَجْرٌ ↔ رَاتِبٌ («маош» / «иш ҳақи»), 97 عَالَمٌ («жаҳон»), 93 حِلْسٌ ↔ فِرَاشٌ (matnning o'zida sinonim), 1 حَالٌ («ҳолат», 72 حَالَةٌ bilan), 7 شَاءَ ↔ 11 أَرَادَ، 17 طَلَبَ («истамоқ» / «хоҳламоқ»), 95 جَاءَ بِـ («келтирмоқ», 93 أَتَى bilan), 92 وَافَقَ («муносиб бўлмоқ», 91 نَاسَبَ bilan). Qoldirildi (boshqa ma'no, so'z farqini sinaydi): عَالَمِيٌّ savolida «дунё»; نَاسَبَ savolida «рози бўлмоқ»; 15 صَبَاحٌ ↔ مُبَكِّرًا; 90 حُكُومَةٌ ↔ 99 دَوْلَةٌ; 2% dan kam chiqadiganlar.

## 3a. Bog'lovchi harflar — asosiy ma'nolar, misolsiz
27.11.2026, foydalanuvchi: «fa undan oldingi jumlaga bog'liq … shu sababli / natijada / va / ya'ni kabi ma'nolar bo'lishi mumkin — bunaqa misollarni olib tashlasak, fa ning arablar biladigan ma'nosini bilsa»; «matnda kelgan holati ham qolsin».

- **Qaysi harflar:** وَ، فَـ، ثُمَّ، أَوْ، أَمْ، لَكِنَّ، لَكِنْ. Vovul hol (وَ ...) ham shu yerga kiradi: u وَ ning 4-ma'nosi.
- **Ma'no:** har darsda bir xil, harfning asosiy ma'nolari ro'yxati. Shu darsdagi ma'no ajratilib turadi: oddiy rangda, yonida «шу дарсда» belgisi (`VOC[4].hm`). Qolgan ma'nolar kulrang.
- **Misol yo'q.** Bu harflarning ma'nosi oldingi gapga bog'liq, bo'lak gap chalkashtiradi.
- **Takrorda bitta karta.** Boshqa darslardagi yozuvlar birinchisiga `ay` bilan bog'lanadi.
- **Ma'nolar bitta joyda:** `src/build/harf_manolar.json` (o'zbekcha va ruscha).
  - Ma'nolar tartibi o'zgarmaydi, chunki `hm` raqami shunga bog'langan. Yangi ma'no ro'yxat oxiriga qo'shiladi. Masalan, فَـ ning 7-ma'nosi «масалан» (27.12.2026, 91-dars; foydalanuvchi: «Buni manosi masalan bolmaydimi» → «Qil»): oldingi gapni misol bilan ochsa — «масалан», izohlasa — «яъни, бунда».
  - Turni dastur ma'nodagi «…ҳарфи)» so'zidan aniqlaydi (`ajrat.py turi()`). Shuning uchun qavs «ҳарфи)» bilan tugashi kerak, aks holda yozuv «so'z» bo'lib qoladi.
- **Qo'llash:** `src/build/lugat_harf.py`. Shu darsdagi ma'noni eski ma'nodan topadi; topa olmasa yoki xato topsa, `HM` ga qo'lda yoziladi.
- **Takrorda har ma'no — alohida karta** (27.11.2026, foydalanuvchi: «har bir ma'nosini bilish uchun alohida saqlab eslab qolish kerak emasmikin — hozir bitta bo'lib o'tib ketadi», → «qil»).
  - Ma'noning kursda birinchi uchragan yozuvi o'sha ma'noning kartasi bo'ladi: `asl` — bosh kartaga. Bosh karta — harfning kursdagi birinchi yozuvi, u o'z ma'nosining kartasi.
  - Shu ma'no keyin yana uchrasa, `ay` bilan o'sha kartaga bog'lanadi.
  - Karta o'quvchi o'sha darsni o'tganda ochiladi. Hozirgi darslar bo'yicha وَ da 5 ta, فَـ da 7 ta karta.
  - Karta «Маъноси?» turida:
    - old tomonda harf va matndagi gap turadi; harf yashil, harf gap boshida bo'lsa oldingi bo'lak ham beriladi;
    - orqa tomonda faqat shu ma'no (`km` = `uz[hm]`, `ajrat.py`) va gap tarjimasi chiqadi.
  - Karta gapi `lugat_harf.py` dagi `KARTA` da qo'lda tanlangan (`VOC[4].kg`, `{…}` — harf). `ajrat.py karta_gapi()`:
    - gap matnning bitta qatorida topilsa — dars gapi bo'ladi, ruschasi ham avtomatik;
    - topilmasa — misol sifatida beriladi (`x`; 71 va 91-darslarda).
  - Yangi darsda yangi ma'no chiqsa, unga `KARTA` qatori yoziladi (aks holda skript «DIQQAT» deydi).
  - Ruschada `km` — shu ma'noning ruschasi (`src/ru/ru.js`).
  - Bosh kartadagi eski o'quvchi natijasi o'z ma'nosida qoldi: وَ — «ва, ҳам», فَـ — «чунки».
- **Jar harflari** (فِي، مِنْ، عَلَى…) bu qoidaga kirmaydi. Ularning misoli qisqa birikmada tushunarli, fe'llarning to'q sariq belgisi ham shu misollarga tayanadi.

## 3b. Matndagi ma'noni tanlash — algoritm (06.12.2026)
Asos — foydalanuvchi (96-dars طَلَبٌ kartasi skrinshoti bilan: ma'no «талаб қилиш, излаш», tarjimada «Илм {ўрганиш} учун»): «Matndagi ma'no birinchi navbatda qilinishi kerak, lekin matnda umuman ko'chma ma'nodagi boshqa narsa aytilgan bo'lsa, tabiiyki bu so'zning ma'nosi emas u. Mana bundaylarga o'zini ma'nosi qo'yiladi. Shuni bir algoritmlashtir».

Har so'zda:
1. **Tarjimadagi o'rnini topish** — ustoz tarjimasida shu so'zni bergan bo'lak (yashil, 4-bo'lim). Tarjima o'zgartirilmaydi.
2. **Savol: bu bo'lak so'zning o'z ma'nosimi?** — katta lug'atlarda shu so'zning (iborasiz, yolg'iz) ma'nolari orasida bormi yoki shu ma'noda ishlatilishi mashhurmi.
   - **Ha** — bu matndagi ma'no, **1-ma'no shu**: طَلَبُ الْعِلْمِ → «ўрганиш (илм ўрганиш)»; رَغْمَ → «(...га) қарамасдан»; عَادِيٌّ → «нормал». Boshqa ma'nolar pastda (`y`, kichik kulrang; kitob yozuvida — raqamli ro'yxatda keyin).
   - **Yo'q** — tarjima butun iborani beradi (أَهْلاً وَسَهْلاً → «Хуш келибсиз», مَا شَاءَ اللَّهُ → «Э қойил», مَعَ السَّلَامَةِ → «Омон бўлинг»), ko'chma ifoda (أَقْرَضَ الْأَلْفَاظَ → «сўз киритди», اِبْنُ الْوَطَنِ → «фуқаро») yoki ustoz gapni boshqacha tuzgan (تَبْلُغُ → «бўлса», أَعْطَى مَعَانِيَ → «олиб кирди») — **so'zning o'z ma'nosi** turadi, matnda ishlatilganiga eng yaqini (أَحْسَنْتَ «Барака топ» — «яхши қилмоқ (бажармоқ)», «яхшилик қилмоқ» emas). Yashil — baribir tarjimadagi o'rni.
   - **Ko'chma ma'no — «кўч.» bilan** (07.12.2026, foydalanuvchi: «ba'zi so'zlarda matndagi so'z uning ma'nosi bo'lmasligi mumkin, ko'chma ma'noda keltirilgan bo'lishi mumkin — ko'chmaligini bildirib turib, ko'chma ma'noda yozib ketish kerak» → «Qil»): so'z matnda ko'chma ma'noda kelsa, o'z ma'nosidan keyin **ikkinchi ma'no** bo'lib ko'chma ma'nosi ham yoziladi — ma'lumotda «кўч. …» (`VOC[2]` ro'yxatida, raqamli ma'nolar qatorida), ekranda xuddi shunday kattalikda, oldida kichik kulrang «кўч.» yorlig'i («Луғат» — `shell.js tuz()` `.la-kc`; takror kartasi — `takror.html manolar()` `.tq-kc`). Testda va so'z oynasida faqat 1-ma'no (o'z ma'nosi). Fe'lda `lugat-moziy.json` ga ham («кўч. обрўсини кўтарди»). Iboralar (Хуш келибсиз, Э қойил) va ustoz gapni boshqacha tuzgan joy «кўч.» emas. Namuna — 98-dars: رَفَعَ «1. кўтармоқ, юқорига кўтармоқ, баланд қилмоқ» + «кўч. обрўсини кўтармоқ» (رَفَعْتَ رَأْسَنَا), حَصَلَ (عَلَى ..) «(...ни) қўлга киритмоқ» + «кўч. (...га) сазовор бўлмоқ». Avval faqat 98-darsda (foydalanuvchi ko'rib chiqadi); boshqa darslar — u so'raganda (CLAUDE.md «Qilinmay qolganlar»).
   - **Taklif** (07.12.2026, o'sha so'zlar): ma'noga yaxshiroq tushadigan tarjima, so'z yoki ko'chma ma'no bo'lsa — Claude o'zgartirmaydi, foydalanuvchiga alohida ro'yxat beradi («ustozda → taklif»), qarori bilan qo'yiladi (tarjima.md 2 dagi tartib).
3. **Matndagi ma'no ro'yxatda bor-u, birinchi emas** — birinchiga o'tadi (6 طَالِبٌ «талаба», 72 اِعْتَقَدَ «ўйламоқ», 73 كَامِلٌ «тўлиқ»).
4. **So'z shakli** (majhul, ko'plik…) — o'zak so'zning ma'nosi; shakl ma'nosi kerak bo'lsa `y` da: «(мажҳул: تُوجَدُ) бор бўлмоқ, топилмоқ» (70 وَجَدَ, 70 شَفَى).
5. **Karta bitta** — so'z boshqa darslarga `ay` bilan bog'langan bo'lsa, 1-ma'no kartaning ma'nosi; shu darsda boshqa ma'no bo'lsa — `asl` bilan alohida yozuv (1-bo'lim; 3 جِنْسِيَّةٌ: «1.фуқаролик» va «2.миллат» — ikki yozuv, har biri o'z gapi bilan).
6. **Yashil faqat shu so'z** (+ o'z qo'shimchasi) — qo'shni so'zlar kirmaydi: «ва» (وَ), «эса», «Шунда» (فَ), fe'l olmoshi «у», «яъни»; tarjimada yo'q bo'lsa — belgisiz (4-holat).

**Tekshiruv** — `python3 src/build/lugat_mano_tekshir.py [dars …]` (`ajrat.py` dan keyin). Elak: yashil bo'lak 1-ma'noga o'xshamaydi (MANO), matndagi ma'no 2-o'rinda (TARTIB), belgi ortiqcha keng (KENG). Chiqqan har yozuvni Claude yuqoridagi savol bilan o'ylab ko'radi: xato — tuzatiladi (yangi darsda `vocNN.py`; eski darsda `src/build/lugat_mano.py` — `MANO`/`BELGI`), to'g'ri — `src/build/lugat-mano-ok.json` ga sababi bilan. Natija 0 «shubhali» bo'lishi kerak.

**06.12.2026 tekshiruvi** (2047 yozuv, `src/build/lugat_mano.py`): ma'no — 96 طَلَبٌ; 71 رَغْمٌ; 72 عَادِيٌّ، أَحْسَنَ، اِعْتَقَدَ; 73 كَامِلٌ، أَسْمَرُ، صُلْبٌ; 6 طَالِبٌ، طَالِبَةٌ (ruschasi ham); 70 وَجَدَ (`y`); 3 جِنْسِيَّةٌ (49) — misol va karta gapi «фуқаролигинг» gapiga; yashil belgi — 83 yozuv: noto'g'ri so'zda (93 أَمْسَكَ «иккаловини» → «ушлади», رَأَى, إِنَاءٌ/قَصْعَةٌ; 73 كَثِيرٌ، لَحْمٌ «яъни гўшти»), tarjimada yo'q (91 إِنَّ, 96 هُوَ, 97 قَدْ), qolgani ortiqcha keng (ва, эса, у, Шунда…). Ko'rib chiqilib to'g'ri topilgan 191 yozuv — `lugat-mano-ok.json` (iboralar, qayta tuzilgan gap, sinonim, so'z shakli).

## 4. Misol
- **Bitta misol.** U dars matnidan olinadi; matndagi gapning qisqartirilgan bo'lagi ham bo'lishi mumkin.
- Ustida chiziq va sarlavha turadi:
  - «МАТНДА» — misolning hamma so'zi matnning bitta qatorida bo'lsa;
  - «МИСОЛ» — misol kitobdan olingan va matnda yo'q bo'lsa.
  - Ruschasi: «В ТЕКСТЕ», «ПРИМЕР».
- Arabcha doim tepada, tarjima doim ostida turadi. Ular yonma-yon qo'yilmaydi.
- Ma'lumotda bir nechta misol bo'lishi mumkin (kitob lug'ati, takror kartasi ularni ishlatadi). Ko'rinishda baribir bittasi chiqadi. Tanlash tartibi — **tahlil qilingan (yashil belgili) misollar orasidan** (29.11.2026: kitob misollari orasida so'zning o'zi yo'q dialog gapi chiqib qolardi — 11 جَمِيلَةٌ, 14 تَمَامٌ, 70 قَدْ va b.), belgilisi bo'lmasa — hammasidan:
  1. jar harfi belgilangan misol;
  2. bo'lmasa, dars matnidagi misol;
  3. bo'lmasa, birinchi misol.
- **Belgilar** (VOC misolida; `data/lugat.json` ga belgisiz chiqadi):
  - `{…}` — so'zning o'zi va tarjimadagi uning ma'nosi (yashil);
  - `{^…}` — jar harfi va tarjimadagi unga mos qo'shimcha (to'q sariq). Masalan: `{بَارَكَ} اللَّهُ {^فِي}كَ` — `Аллоҳ сиз{^га} {барака берсин}`.
  - Belgisiz (kitob) misolda so'zni kod o'zi topib yashil qiladi. Qavsdagi boshqaruv qidirilmaydi.
  - Jar harfi misolda bo'lmasa, to'q sariq rang yo'q.
- **Yashil belgi har so'zda tahlil qilib qo'yiladi** (29.11.2026, foydalanuvchi: «kelajakda xato bo'lib qolmasligi uchun har bitta so'zni tahlil qilib keyin qo'yadigan bo'lish kerak»; sabab — 99-darsda تَبْلُغُ tarjimadagi «бўлса» ga belgilangan edi, takror kartasi esa ildiz bo'yicha ikkinchi yarmidagi «етиши»ni — boshqa fe'l (تَصِلُ) tarjimasini — belgilardi). Mexanik (so'z o'rni, tartibi yoki ildizi bo'yicha) belgilanmaydi. Yashil — **shu so'z ustoz tarjimasining qayerida berilgani**. To'rt holat:
  1. **Tarjimada aynan o'sha so'z bor** — o'sha belgilanadi (so'z + uning qo'shimchasi). Gapda so'z bir necha marta kelsa — har biri o'z tarjimasiga.
  2. **Ma'no bir xil, ustoz gapni boshqacha tuzgan** — o'rnini bosgan so'z belgilanadi: تَبْلُغُ → «…юз доллар {бўлса}…». Lug'aviy ma'no («етмоқ») tepada turibdi — o'quvchi ikkalasini birga ko'radi.
  3. **Ko'chma ma'no yoki ibora** — 3b savoli: tarjimadagi bo'lak so'zning o'z ma'nosi bo'lsa — u 1-ma'no; bo'lmasa — so'zning o'z ma'nosi turadi, yashil baribir tarjimadagi o'rni. Ko'chma ma'no bo'lsa — o'z ma'nosidan keyin «кўч. …» ham (3b, 07.12.2026). Masalan, 99-dars اِبْنٌ: ma'no «фарзанд; (юрт) фарзанди — фуқаро», pastda «ўғил», tarjimada «{фуқаро}ларига».
  4. **So'z tarjimada umuman yo'q** — «Луғат» misolida tarjimada belgi yo'q, faqat arabcha so'z yashil. Takror kartasida esa bunday bo'lmaydi — 4a.
  - **Tarjima o'zgartirilmaydi** (foydalanuvchi: «buni ustoz tarjima qilgan-ku»). Boshqa so'zning tarjimasi (ma'nosi yaqin bo'lsa ham) belgilanmaydi.
  - **Qo'shimcha izoh qatori yo'q** (o'sha kuni sinab ko'rilgan «сўзма-сўз: …» qatori olib tashlandi — foydalanuvchi: «matnni ko'rib, pastdagi ma'noda qaysi joyda kelyapganini bilayotgan odamni chalg'itadi»); bosganda chiqadigan oyna ham yo'q — lug'aviy ma'no yozuvning o'zida.
  - **Bir xil hamma joyda:** «Луғат» yorlig'i va takror kartasi bitta belgidan oladi — karta tahlil qilingan misolda (arabchada `{…}` bor) tarjimadagi `{…}` / `{^…}` ni aynan belgilaydi, ildiz bo'yicha qidirmaydi (`takror.html trAniq`, `data/lugat.json` `xm`).

## 4a. Takror kartasidagi gap tarjimasi — so'z ma'nosi ko'rinsin (08.12.2026)
Foydalanuvchi (لَكِنَّنِي kartasi, orqasida «Лекин сиздан бошқа нарса керак.»): «matndagi ma'nosida ham men degan so'z yo'q» → so'zma-so'z tarjima taklifi → «ha shunday qil va boshqa darslarda ham to'g'rilanadi keyingi darslarda ham».
- Kartaning orqasidagi gap tarjimasida **so'raladigan so'zning ma'nosi bo'lishi va yashil belgilanishi shart** — o'quvchi javobini tarjimadan topa olsin.
- Ustoz tarjimasi erkin bo'lib, so'z unda ko'rinmasa (4-holat, ibora, «74-дарс» kabi sarlavha) — **faqat kartaga** so'zma-so'zroq tarjima yoziladi: so'z o'rni saqlanadi, o'zbekcha tabiiy qoladi, ibora — `src/build/iboralar.json` dagi ma'no bilan («Барча ҳамд-сано Аллоҳга!»), kerak bo'lsa erkin tarjimasi qavsda («(Хуш келибсиз!)»). «Луғат» misoli va dars tarjimasi o'zgarmaydi (4: «Tarjima o'zgartirilmaydi»).
- Kartaga noto'g'ri gap tushgan bo'lsa (so'z bu gapda boshqa ma'noda yoki boshqa so'z topilgan) — to'g'ri gap ham shu yerda beriladi.
- Joyi — `src/build/karta-gap.json` (id → `t`, ixtiyoriy `g`); texnikasi — `docs/texnik/14-takror-malumot.md` («Karta gapi tarjimasi»). Tekshiruv — `node src/build/karta_tarjima_tekshir.js [NN]` («BELGISIZ: 0»; `tekshir_data.py` ham chaqiradi — har «joyla»da). «Вазифаси?» va zoida harf kartalari tekshirilmaydi.
- 08.12.2026 da hamma darslarda: 45 karta (1-kitob 16, 2-kitob 29).
- **Karta gapi — dars matnidagi asl gap (12.12.2026,** foydalanuvchi skrinshoti — 74-dars «أُغْمِيَ عَلَيْهِ» kartasi: gap kitob lug'atidagi «أُغْمِيَ عَلَيْهِ، وَأَنَا فِي الشَّرِكَةِ» edi, darsda «أُغْمِيَ عَلَيَّ …», orqasida «…ҳушимдан кетиб қолибман» — arabchasi «у», tarjimasi «мен»: «Bumday hatolarni tog'irla» → «Tog'irla hammasini va bunday hato bo'lmasin»**):** kitob misoli dars gapining **o'zgartirilgan nusxasi** bo'lsa (so'zi almashtirilgan yoki qo'shilgan — olmosh, zamon, son …) kartaga chiqmaydi — o'rniga o'sha dars gapi. Faqat qisqartirilgan bo'lak («مَا أَكَلَ … قَطُّ») va lug'at shakli («اَلْمَمْلَكَةُ» ← «بِالْمَمْلَكَةِ») — kitob misoli bo'la oladi. Lug'atda umumiy olmosh bilan yozilgan ibora («أُغْمِيَ عَلَيْهِ») matnda boshqa olmosh bilan («عَلَيَّ») ham topiladi. Asl gap topilmasa `ajrat.py` to'xtaydi — `karta-gap.json` ga `g` (dars gapi) beriladi.

## 4b. Takror kartasi — «Матндаги маъноси?»: fe'l matndagi shaklda, harf jumla bilan (24.12.2026)
Foydalanuvchi, 73-dars دَعَا va 74-dars عَنْ kartalari skrinshoti: «Nega ma'nosi deyilyapti-da … chaqirgan demayapti-da. Chaqirmoq deyapti»; «Bitta jumla bo'lsa, shu jumlaga qarab bitta ma'noda kelgan deyilsa bo'lardi»; keyin: «moziyni belgilab qo'yish … yashil bilan uni, keyin sariq bilan qaysi harf bilan ishlayotganini ko'rsatib tursa, tarjimada ham, arabchada ham» → maket → «Hop».

**Fe'l** (gapi bor «Матндаги маъноси?» kartasi):
1. Javob — gapdagi shaklda, **zamoni ustoz tarjimasidagidek** (24.12.2026 tekshiruvi): tarjimada «-ган» — «-ган» («(...га) чақирган», `g`), «-япти» — «-япти» («таҳорат қиляпти», `y`), «-ди» — «-ди», «-нг» — «-нг» («қаранг», `a4`); «истайман», «исроф қилманглар», «ўзгартириш» (masdar va أَنْ + muzore'), «ёзилади» (majhul). Inkor (لَمْ، لَا، لَنْ، مَا) tarjimadagidek inkor bilan. Boshqa variantlar ham aynan shu shaklda — javob shaklidan bilinmasin.
2. Gap ko'chma ma'noda bo'lsa — «кўч.» ma'nosi so'raladi (75 قَتْلُ الْوَقْتِ → «зое қилиш»).
3. Tepadagi qatorda gapdagi shakl **yashil** (moziy / muzore' / masdar; gapda amr bo'lsa — amr ham qatorga qo'shiladi).
4. Fe'l ishlayotgan harf **sariq** — fe'l tagida, arabcha gapda va tarjimada («пархез**га**»). Gapda harf bo'lmasa — faqat fe'l tagida.
5. Javobdan keyin tagida lug'atdagi «-моқ» shakli kichik kulrang.
6. **Gap — tepada va katta, fe'l shakllari — tagida kichik kulrang** (29.12.2026; foydalanuvchi, 13-dars ذَهَبَ kartasi skrinshoti: «Ba'zi joyda matndagi ma'no, lekin fe'l shakllari katta ko'rsatilib turibdi» → maket → «Hammasini to'g'irla»; 26.11.2026 dagi «tepada so'zning o'zi» tartibi bu kartada bekor). Savol gapdagi shaklni so'raydi (تَذْهَبُ — «борасан»), tepadagi katta يَذْهَبُ esa «у боради» edi. Gapdagi zamoni shakllar qatorida yashil bo'lib qoladi (fonsiz). Harf kartasida ham gap tepada. «Маъноси?» kartasida (gapsiz fe'l, ism) — so'zning o'zi katta, avvalgidek.
7. Lug'at («Луғат» yorlig'i, «Барча сўзлар») va «Эшитинг»da «-моқ» o'zgarmaydi. Ruschada bu kartada ma'no — infinitiv, savol «Значение?», tartib avvalgidek; yashil shakl — bor.

**«Арабчаси?» va «Мозийсини йиғинг»** (29.12.2026; foydalanuvchi, 13-dars اِسْتَيْقَظَ kartasi skrinshoti: «Moziysini so'ra deyapti, lekin masdar nega?» → maket → «Hammasini to'g'irla»; 24.12.2026 dagi «-моқ» o'rniga):
1. Fe'l ma'nosi — **moziyda** («уйғонди»): so'raladigani ham, variantlar ham moziy. Matni — `lugat-moziy.json` (`mz`), har fe'lda bo'lishi shart (`variant_tekshir.js` 9-band). Ruschada ham o'tgan zamon.
2. Gap tarjimasida fe'l o'tgan zamonda bo'lmasa («Қачон уйғонасан?») — yashil belgi faqat javobdan keyin: aks holda o'quvchi gapdagi shaklni yig'adi. Gapning o'zi turadi — ma'nosi yaqin fe'llarni («келтирди») shu ajratadi.
3. «-моқ» shakli — javobdan keyin, tagida kichik kulrang.

**Tarjima javobni yashirmasin:** javobdan keyin ko'rinadigan gap tarjimasida javobning o'zi turmasa (سَهْلاً «текис жой» — tarjimada «Хуш келибсиз») — `karta-gap.json` ga so'zma-so'zroq tarjima (4a). 24.12.2026 da 1140 dan ortiq karta (fe'l, ism, harf) shu bo'yicha ko'rib chiqildi, 24 tasi tuzatildi.

**Harf:** ma'nosi bir nechta harf gapsiz so'ralmaydi va savoli «Матндаги маъноси?». O'z darsida gapi bo'lmasa — shu ma'nodagi eng yaqin dars gapi olinadi (71 بِـ → 73, 74 عَنْ → 75; kartada o'sha dars raqami). Harfning boshqa to'g'ri ma'nolari variant bo'lmaydi; variantda harf turi («(жар ҳарфи)») yozilmaydi — karta orqasida turadi.

**Qayerda:** `src/build/karta-shakl.json` (kodlar fayl boshida) → `ajrat.py`. Yangi darsda `ajrat.py` to'xtab, qaysi so'zligini aytadi: shakl kodi yo'q, gapdagi shakli aniqlanmadi, harf tarjimada belgilanmagan yoki ko'p ma'noli harf / fe'l gapsiz. Har kod gap va ustoz tarjimasiga qarab, o'ylab qo'yiladi.

## 4c. Takror kartasi — savol va javob soni bir xil: birlik yoki ko'plik (31.12.2026)
Foydalanuvchi, 101-dars عِلْمٌ kartasi skrinshoti («Арабчаси?» — «(кўплиги) табиий фанлар», to'g'ri javob عِلْمٌ, variantlar ham birlikda) → taklif → «Hammasini tuzat».

- **Lug'atda:** ma'no so'zning faqat ko'pligiga tegishli bo'lsa, yozuv «(кўплиги) …» bilan boshlanadi va ko'pligi (`jam`) yozilgan bo'ladi: عِلْمٌ ج عُلُومٌ «(кўплиги) табиий фанлар». Belgisiz «…лар» yozilmaydi.
- **«Арабчаси?» va harflardan yig'ish:** ma'no ko'plikda — javob ham, hamma variant ham ko'plikda (عُلُومٌ، عَوَاصِمُ، مَعْلُومَاتٌ); aks holda hammasi birlikda.
- **Son izohi savolda va variantda yozilmaydi** («Маъноси?»da ham — faqat to'g'ri javobda turib, uni bildirib qo'yardi): «(кўплиги) табиий фанлар» → «табиий фанлар», «бола, гўдак; (кўплиги) фарзандлар» → «бола, гўдак», «адабиёт (кўплиги: тил-адабиёт)» → «адабиёт». «Маъноси?»da to'g'ri javob ko'plikda bo'lsa, variantlarning ko'pi ham ko'plikda.
- **O'zgarmaydi:** javobdan keyin kartada birligi ham, ko'pligi ham; «Маъноси?» orqasida va «Луғат»da to'liq yozuv («(кўплиги) …»).
- **Tekshiruv:** `variant_tekshir.js` 10-band (har «joyla»da majburiy). Birlikdagi so'zning ma'nosi o'zi «…лар» bo'lsa (3 أَهْلٌ «яқинлар» — jamlovchi ot), shu fayldagi `BIRLAR` ga sababi bilan yoziladi.

## 5. Ranglar
| Rang | Nima |
|---|---|
| yashil | so'z va tarjimadagi ma'nosi (misolda) |
| to'q sariq | jar harfi: tepadagi `(فِي ..)`, ma'nodagi «(...да)», misoldagi harf va qo'shimcha — bitta rang, bir-biriga bog'lanadi |
| kulrang, kichik | `ج`, `مؤ.`, ma'no raqami, boshqa ma'nolar, «МАТНДА» sarlavhasi, «икки мафъулли», «музаккар»/«муаннас» yorlig'i |

Tungi rejimda yashil va to'q sariq ochroq bo'ladi.

## 6. Qayerda turadi
- **Ma'lumot:** `N.html` dagi `VOC` — `[kn, yozuv, [ma'nolar], [[arabcha, tarjima]…], {y, w, ay, asl, mq…}]`. Undan `src/build/ajrat.py` `data/lugat.json` ni yasaydi.
- **Ko'rinish:** `shell.js` — `tuz()` (ma'no, ج/مؤ., misol tanlash, «МАТНДА»), `bosh()` (qavs), `belgi()` (`{…}`, `{^…}`), `matnda()`, `topib()`. Kod ikkala til uchun bitta.
- **Manba:** yangi darslar — `src/build/scratchpad/aNN/vocNN.py`; kitob lug'ati darslari — `lq/kNN.py` (`SILA`), `lq/bNN.txt`.
- **Bir martalik tuzatish (27.11.2026):** `src/build/lugat_jar.py`.
  - 6 yozuvdan matnda yo'q boshqaruv olib tashlandi: 70 أَمَرَ, 74 شُكْراً, 91 va 98 سَاعَدَ, 94 نَطَقَ, 96 وَجَبَ.
  - 62 misolda jar harfi belgilandi.
  - So'z raqamlari saqlandi.
  - 2-bosqich (shu kuni): belgisi yo'q fe'llar matn bo'yicha tekshirildi. 4 tasiga boshqaruv qo'shildi: 71 تَشَابَهَ (فِي ..), 93 غَدَا (إِلَى ..), 93 رَجَعَ (إِلَى ..), 93 اِشْتَرَى (بِـ..).
  - Bir xil fe'l keyin keladigan jar harfi bilan har doim ham boshqaruv bo'lmaydi. Masalan: joy (جَلَسَ فِي), qism (أَكَلَ مِنْ, تَنَاوَلَ مِنْ), boshqa so'zga tegishli harf (يُفَضِّلُونَ الزَّوَاجَ بِـ…), qarata aytish (قَالَ لِـ). Bular belgilanmaydi.
- **Misol matndan (27.11.2026):** `src/build/lugat_misol.py`. Misollaridan hech biri matnda bo'lmagan 27 yozuvga matndagi gap birinchi misol bo'lib qo'shildi.
  - Gap so'zning matndagi o'rnidan (`w`) olinadi. Jar harfli fe'lda o'sha harf kelgan o'rin tanlanadi.
  - Gap 14 so'zdan uzun bo'lsa, vergulgacha qisqartiriladi. Tarjima `TR` dan olinadi.
  - Ruscha darsda tarjima `src/ru/dNN.json` dan olinadi.
  - Kitob misollari o'chirilmaydi.
- **Matndagi ma'no va belgi tuzatishi (06.12.2026):** `src/build/lugat_mano.py` — `MANO` (ma'no N.html VOC ga; 96 — `voc96.py` da ham; ruscha `src/ru/d06.json`), `MZ` (`lugat-moziy.json`), `BELGI` (`lugat-belgi.json` ga qator — `lugat_belgi.py` qo'llaydi). Qayta ishlatilsa buzilmaydi; tartib: `lugat_mano.py` → `lugat_belgi.py` → `ajrat.py`.
- **Yashil belgilar (29.11.2026):** `src/build/lugat-belgi.json` — Claude tahlili natijasi (yozuv raqami, misolning belgisiz arabchasi, belgilangan arabcha va tarjima), `src/build/lugat_belgi.py` qo'llaydi (N.html va outputs). Tarjima matnini o'zgartirmaydi — faqat belgilar; belgisiz matn mos kelmasa tegmaydi.
- Diqqat: `kitob_hamma.py` yoki `vocNN.py` qayta ishga tushirilsa, keyin `lugat_jar.py`, `lugat_misol.py`, `lugat_harf.py`, `lugat_yangi_mano.py` va oxirida `lugat_belgi.py` ham ishga tushiriladi. Hammasi qayta ishlatilsa hech narsani buzmaydi. Sabab: `ay` bilan bog'langan qator yozuvni bog'langan so'zdan oladi.

## 6a. Yangi dars lug'ati — qadamlar (`yangi-dars` skilli shu yerga havola qiladi)
1. `src/build/scratchpad/dNN/vocNN.py` — shu fayldagi 1–4-bo'limlar bo'yicha: hamma so'z, birlik/ko'plik/muannas bitta qatorda, fe'l 4 shakl, boshqaruv faqat matndagi jar harfi bilan, ikki maf'ul — `(هُ هُ)`, matndagi ma'no birinchi, misol matndan; jar harfli misolda `{^…}`.
2. Sahifa yig'ilgach: `python3 src/build/lugat_jar.py`, `python3 src/build/lugat_misol.py` (`DARSLAR` ga yangi dars raqami qo'shiladi), `python3 src/build/lugat_harf.py` (yangi ma'no chiqsa — `HM` va `KARTA` ga qator, 3a), kerak bo'lsa `src/build/lugat_yangi_mano.py` (8), oxirida `python3 src/build/lugat_belgi.py`. Hammasi qayta ishga tushirilsa ham buzilmaydi.
3. `python3 src/build/ajrat.py` (to'xtasa — har fe'l kartasiga shakl kodi: `karta-shakl.json`, 4b) → `node src/build/karta_tarjima_tekshir.js NN` (chiqqan kartalarga — 4a, `karta-gap.json`, yana `ajrat.py`) → `python3 src/build/tekshir_data.py` (xatosiz).
4. Pastdagi 7-bo'lim tekshiruvi.

## 7. Yangi dars lug'atini tekshirish
1. Jar belgisi bor har fe'lni ko'rib chiqish: harf misolda bormi? Yo'q bo'lsa, dars matnida bormi? Matnda ham yo'q bo'lsa, belgi qo'yilmaydi.
2. Misol matndan olinganmi? «МИСОЛ» chiqadigan yozuvlar ro'yxati: `node` + Playwright bilan sahifadagi `.la-mt` sanaladi. Namuna skriptlar — `src/build/scratchpad/lt/`.
3. Jar harfli misolda `{^…}` ikkala tomonda ham bormi: arabchada harf, tarjimada qo'shimcha.
4. **Har yozuvning yashil belgisi tahlil qilinganmi** (4-bo'lim, to'rt holat): ko'rinadigan misolda arabcha so'z `{…}` bilan, tarjimada uning o'rni `{…}` bilan (yoki 4-holat — tarjimada yo'q). Yangi dars lug'atida `vocNN.py` `uzm` bilan qo'yiladi; har biri qo'lda o'ylab tekshiriladi — tarjimaning ЎЗ moslashi (`TR`) yordamchi, lekin hal qiluvchi emas.

5. **Matndagi ma'no va yashil belgi** (3b): `python3 src/build/lugat_mano_tekshir.py NN` — 0 «shubhali» qolguncha; har chiqqanini o'ylab tuzatish yoki `lugat-mano-ok.json` ga sababi bilan.
6. **Yaqin ma'noli so'zlar va ismi tafzil** (3): shu dars va yaqin darslardagi bir ma'noli so'zlarda umumiy ma'no bir xil yozilganmi; أَفْعَلُ da ikki ma'no bormi. Tekshiruv: `node src/build/variant_tekshir.js --dars NN` (XATO 0) va kartalar variantlarini ko'zdan kechirish — ikki to'g'ri javobga o'xshagan variant chiqmasin.
7. **Gapdagi kelishik va vazifa** (3): ma'noda yoki qavsda «-нинг/-ни/-га» (gapdan) yoki vazifa nomi (музофун илайҳ, сифат…) qolmaganmi — ayniqsa mavsul, ishora, so'roq otlarida.

## 8. Holat va qolgan ish
**29.11.2026 tekshiruvi** (foydalanuvchi: «hamma darslarni lug'atini bir xil qilish kerak … eski versiyada qolib ketganlari bor»): 29 dars, 1932 yozuv.
- 1708 yozuvda ko'rinadigan misol tahlil qilingan: arabchada so'z yashil, tarjimada uning o'rni yashil (13 tasi 4-holat — tarjimada yo'q: zoida بِ، مَا, olmosh qo'shimchalari).
- Tuzatilgani: 246 yozuvda misol belgisiz edi (kitob darslari 1–14, 70–74, 91, 93) — belgi qo'yildi; 10 yozuvda tarjimada belgi yo'q edi — qo'yildi; 93 ta shubhali belgi qayta ko'rildi: 34 tasi tuzatildi (masalan, jar harfida butun so'z o'rniga qo'shimcha — «семизлик{ка}»; zoida بِ ga «яхшиман», وَ (шу сабаб) ga «тўғри эмас» belgilangan edi), 59 tasi to'g'ri chiqdi; 9 yozuvda ko'rinadigan misolda so'zning o'zi yo'q edi (kitob dialogi) — so'z bor misol tanlandi; 13, 14-darslarda 8 so'zga matndan misol qo'shildi (`lugat_misol.py` `DARSLAR` da 13, 14 yo'q edi).
- Takror kartasi endi «Луғат»dagi belgini aynan oladi (`xm`), 1708 yozuvda.
- Misolsiz: 224 (bog'lovchi harflar 3a va matnda uchramaydigan so'zlar — sonlar, nisbalar).
- **Qolgan ish:** ruscha darslar (1–14) tarjimasida yashil belgi yo'q — arabchasi belgili, ruschasi belgisiz; foydalanuvchi so'rasa — `src/ru/dNN.json` misol tarjimalariga.
- Amr ishlatilmaydigan fe'llar uch shakl bilan qoldi (حَدَثَ – يَحْدُثُ – حُدُوثٌ; وَجَبَ – يَجِبُ – وُجُوبٌ) — katta lug'atlarda ham shunday.

**27.11.2026 oxiri:**
- **Misollar:**
  - 1520 yozuvda misol dars matnidan;
  - 86 bog'lovchi harf misolsiz (3a);
  - 120 yozuv misolsiz: asosan sonlar, nisbalar va ismlar — kitob lug'atida bor, matnda yo'q;
  - 32 yozuvda kitob misoli qoldi, chunki so'z matnda topilmadi.
- **`lugat_misol.py` endi misolsiz so'zga ham misol qo'shadi.** So'zning matndagi o'rni yozilmagan bo'lsa, uni matndan o'zi qidiradi: shakllari bo'yicha, ال، و، ف، ب، ل oldi qo'shimchalari bilan.
  - Mos kelmagan topilmalar `TASHLA` ga yoziladi. Masalan: عَلِيٌّ ga عَلَيْكُمْ topilardi; أَهْلٌ ga «أَهْلاً وَسَهْلاً» iborasi tushardi.
  - Jami 27 + 134 yozuvga matndagi gap qo'shildi.
- **Yangi ma'no yozuvlari (`lugat_yangi_mano.py`):** 95 جَاءَ بِـ «(...ни) олиб келмоқ» (id 1761) va 70 سَمِعَ بِـ «(...ҳақида) эшитмоқ» (id 1760).
  - Ular dars VOC oxiriga qo'shildi va asosiy so'zga `asl` bilan bog'landi.
  - Matndagi o'rni asosiy yozuvdan shularga o'tdi.
- **Qolgan ish:** misolsiz 120 va kitob misolli 32 yozuv matnda yo'q. Ular shu holicha qoladi, yangi dars kelganda shu darsda uchrasa — o'sha darsdan misol olinadi.
