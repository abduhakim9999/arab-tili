#!/usr/bin/env python3
"""Yo'riqnoma o'ynatkichi (qollanma.js) uchun haqiqiy ekran rasmlari va bosiladigan joylar (docs/texnik.md 20).

    python3 src/build/qollanma.py [--til uz|ru] [--ish DIR] [--faqat-yig]

Repo ildizidan ishga tushiriladi (bir til ~3,5 daqiqa, ikkalasi ~7). O'zi vaqtinchalik server ochadi, ilovani Playwright (Chrome)
bilan bosib chiqadi (yorug' va tungi ko'rinishda; ruschasi — `til` = ru rejimida), natijani yozadi:
    qol/<tema>-<ekran>.webp, qol/mavzu.js          — o'zbekcha (tema: light | dark)
    qol/ru-<tema>-<ekran>.webp, qol/mavzu-ru.js    — ruscha (15.11.2026)
mavzu fayli: Qollanma.qosh(kalit, { nom, keyingi, ekran: {ekran: {nishon: [x, y, w, h]}}, qadam: [...] }).
Ilova ko'rinishi o'zgarsa — qayta ishga tushiriladi (rasm va koordinatalar yangilanadi). Qo'lda o'zgartirilmaydi.

Yangi mavzu: 1) ssenariy() ga kerakli ekranlar qo'shiladi — ol(nom, {nishon: selektor}); selektor oldidagi «*» — hamma mos
elementlarning umumiy to'rtburchagi; 2) MAVZU ga qadamlar yoziladi (maydonlar — qollanma.js boshidagi izohda;
«ch» — ekran rasmisiz chizma qadami: pog'onalar). Har qadamda c — o'zbekcha izoh, r — ruscha; mavzuda nom / nomr.
--til         — faqat bitta til (sukut: ikkalasi)
--ish DIR     — xom rasmlar va koordinatalar papkasi (sukut: /tmp/qollanma-ish; repoga kirmaydi)
--faqat-yig   — ilovani qayta bosib chiqmasdan, --ish dagi tayyor rasmlardan qayta yig'adi (faqat MAVZU matni o'zgarganda)
--ssenariy N  — faqat bitta ssenariy qayta bosib chiqiladi (asosiy | matn | bosh | esh | dlug | gram | yana); qolgan ekranlar --ish dagi tayyorlaridan (30.11.2026)
--ovoz-matn   — ovozi yo'q qadamlar (nom va ElevenLabs matni, JSON) — 27.11.2026
--ovoz-qosh D — D/<nom>.mp3 (ElevenLabs xom fayli) → qol/ovoz/<nom> (jimlik olinadi, balandlik tenglanadi); keyin --ovoz-vaqt, --faqat-yig
--ovoz-vaqt   — zarb so'zlarining ovozdagi vaqti → src/build/qollanma-vaqt.json (torch, transformers, librosa)
Kerak: pip install playwright pillow; Chrome — /usr/bin/google-chrome (boshqa joyda bo'lsa: CHROME=/yo'l).
"""
import sys, os, re, json, threading, http.server, socketserver, functools

W, H, EN = 390, 844, 720          # ekran o'lchami (CSS px) va saqlanadigan rasm eni
TEMALAR = ('light', 'dark')
TIL = {                           # oldi qo'shimcha (rasm nomi), mavzu fayli, 1-dars sahifasi
    'uz': dict(pref='', mavzu='mavzu.js', dars='1.html'),
    'ru': dict(pref='ru-', mavzu='mavzu-ru.js', dars='ru1.html'),
}

# ---------------------------------------------------------------- mavzular (matn — kirillcha; «…» ichi o'ynatkichda ajratib ko'rsatiladi)
# {B} / {M} — kunlar soni (BILDI / MUST), {Bk} / {Mk} — son + «кун» / «дня|дней» (qollanma.js TX.kunlar)
# Qadam maydonlari — qollanma.js boshidagi izohda. c — ekrandagi qisqa yozuv (o'zbekcha), r — ruschasi.
# v — ovoz matni (Farruh): generatsiyaga moslab, o'quvchiga qaratilgan jonli to'liq jumlalar — nima, nima uchun, keyin nima bo'ladi
#     (27.11.2026, foydalanuvchi: birinchi matnni «yaxshi yozmagansan»); fayl nomi — matn xeshi, matn o'zgarsa ovoz qayta yoziladi.
# b — zarblar (27.11.2026, foydalanuvchi: «video yaxshi tushuntirib ko'rsatmayapti» → «chiroyli zo'r qilib qil»): ko'rinish ovozga
#     ergashadi — [(so'z, amal)]: ovozda shu so'z aytilganda amal bajariladi (vaqti --ovoz-vaqt bilan ovozdan topiladi). Amal:
#     s — ekran, t — nishon, f — kamera, z — yaqinlik, a — 'look' | 'tap', go — bosilgandan keyingi ekran, fx — 'ch1'|'ch2'|'ch3'
#     (chiziqchalar kartasi), 'ovoz' (so'z o'qilishi belgisi); ch — chizma bosqichi ('p80', 'tush', 'kun', 'sakra', 'oraliq', 'm1', 'm2',
#     'x1', 'x2', 'x3').
MAVZU = [
 ('soz', dict(nom='Сўзлар ва поғоналар', nomr='Слова и ступени', keyingi='takror', qadam=[
  dict(s='bosh', t='boshla', a='tap', go='dars',
       c='Аввал дарсни очинг: матнни ўқинг ва эшитинг',
       r='Сначала откройте урок: прочитайте и послушайте текст',
       v="Hammasi darsdan boshlanadi. Avval darsni oching: matnini o'qing, ovozini tinglang.",
       b=[('matnini', dict(s='dars', t='matn')), ('ovozini', dict(s='dars', t='pley', a='tap'))]),
  dict(s='dars', t='tmashq', f='tabs', a='tap', go='dmashq',
       c='Кейин шу дарснинг «Эъроб»ини ишланг',
       r='Потом выполните «Иъраб» этого урока',
       v="So'ng shu darsning «E'rob» bo'limidagi savollarni ishlang."),
  dict(ch='tush',
       c='«Эъроб»да «Асосий» саволларнинг ҳаммасини ечсангиз, дарс сўзлари ўзи «ўрганяпман» поғонасига тушади',
       r='Решите все вопросы «Основного» в «Иърабе» — слова урока сами попадут на ступень «учу»',
       v="Darsning «E'rob» bo'limida avval «Asosiy» savollar keladi. Ularning hammasini to'g'ri yechsangiz, dars o'tilgan hisoblanadi va uning so'zlari o'zi «o'rganyapman» pog'onasiga tushadi. Endi ularni yodlash vaqti.",
       b=[('«Asosiy»', dict(ch='p80')), ("uning so'zlari", dict(ch='tush'))]),   # 30.11.2026: 80% o'rniga «Асосий» hammasi (ch 'p80' nomi qoldi — chiziq 100% gacha to'ladi)
  dict(ch='bildi',
       c='Ҳар куни «Бугунги машқ»ни ишланг. Сўзни {B} кун тўғри топсангиз — «биламан»га кўтарилади',
       r='Каждый день проходите «Упражнение на сегодня». Угадали слово в течение {Bk} — оно поднимается на «знаю»',
       v="Har kuni «Bugungi mashq»ni ishlang. So'zni uch kun to'g'ri topsangiz, u «bilaman»ga ko'tariladi. Kunlar ketma-ket bo'lishi shart emas, muhimi — uch xil kun.",
       b=[('uch kun', dict(ch='kun')), ('«bilaman»ga', dict(ch='sakra')), ('Kunlar ketma-ket', dict(ch='oraliq'))]),
  dict(ch='must',
       c='{M} ва яна {M2} кундан кейин «Бугунги машқ»да ўзи сўралади. Тўғри топсангиз — «мустаҳкам» бўлади ва бошқа сўралмайди',
       r='Через {Mk} и ещё раз через {M2k} оно само придёт в «Упражнение на сегодня». Угадали — слово становится «прочно» и больше не спрашивается',
       v="Endi so'zni unutmaganingizni tekshiramiz: yetti kundan keyin, so'ng yana yigirma bir kundan keyin u «Bugungi mashq»da o'zi chiqadi. Ikkala safar ham eslasangiz, so'z «mustahkam» bo'ladi va boshqa so'ralmaydi.",
       b=[('yetti', dict(ch='m1')), ('yigirma', dict(ch='m2')), ('«mustahkam»', dict(ch='sakra'))]),
  dict(ch='xato',
       c='Хато топсангиз — «биламан»даги сўз «ўрганяпман»га тушади, икки чизиғи сақланади. Бошқаси бошидан бошлайди',
       r='Ошиблись — слово из «знаю» возвращается на «учу», две полоски остаются. Остальные начинают сначала',
       v="Хато qilsangiz, qo'rqmang, qilgan mehnatingiz yo'qolmaydi. «Bilaman»dagi so'z bir pog'ona pastga tushadi, lekin ikki chizig'i saqlanib qoladi. «O'rganyapman»dagi so'z esa hisobni boshidan boshlaydi.",
       b=[('«Bilaman»dagi', dict(ch='x1')), ("ikki chizig'i", dict(ch='x2')), ("«O'rganyapman»dagi", dict(ch='x3'))]),
  dict(s='mashq', t='go', f='band', a='look',
       c='Ҳар куни «Луғат» бўлимида «Бугунги машқ»ни ишланг — керакли сўзлар ўзи шу ерга тушади',
       r='Каждый день в разделе «Словарь» проходите «Упражнение на сегодня» — нужные слова сами попадают сюда',
       v="Demak, har kuni bitta ish: «Lug'at» bo'limidagi «Bugungi mashq»ni ishlash. Kerakli so'zlarni dastur o'zi tanlab beradi.",
       b=[('Kerakli', dict(t='gr', f='band'))]),
 ])),
 ('takror', dict(nom='Такрорлаш', nomr='Повторение', keyingi='lugat', qadam=[
  dict(s='bosh', t='mashq', f='nav', a='tap', go='mashq',
       c='Пастдаги «Луғат»ни босинг. Устидаги сон — бугунги сўзлар',
       r='Нажмите «Словарь». Число над ним — слова на сегодня',
       v="Pastdagi «Lug'at» tugmasini bosing. Ustidagi kichik raqam bugun nechta so'z sizni kutayotganini ko'rsatadi.",
       b=[('Ustidagi', dict(s='mashq', t='badge', f='badge', z=1.9))]),
  dict(s='mashq', t='gr', f='band', a='look',
       c='Бугунги сўзлар шу тартибда келади: мустаҳкамга чиқадиганлар, «биламан» текшируви, «ўрганяпман», янги сўзлар',
       r='Слова на сегодня идут в таком порядке: переходят в «прочно», проверка «знаю», «учу», новые слова',
       v="«Boshlash» ustida bugungi so'zlar guruhlarga bo'lingan. Ular shu tartibda keladi: avval mustahkamga chiqadiganlar, keyin «bilaman» tekshiruvi, so'ng «o'rganyapman» va yangi so'zlar."),
  dict(s='mashq', t='go', f='band', a='tap', go='savol',
       c='«Бошлаш»ни босинг',
       r='Нажмите «Начать»',
       v="Tayyor bo'lsangiz, «Boshlash»ni bosing."),
  dict(s='savol', t='gr', a='look',
       c='Тепада — қайси гуруҳ кетаётгани ва ундан нечтаси бажарилгани',
       r='Сверху — какая группа идёт сейчас и сколько из неё уже сделано',
       v="Mashq paytida tepaga qarang: hozir qaysi guruh so'zlari kelayotgani va ulardan nechtasini ishlab bo'lganingiz shu yerda yozilgan."),
  dict(s='savol', t='soz', a='look',
       c='Сўз чиқади. Маъносини ичингизда эслаб кўринг',
       r='Появится слово. Вспомните про себя, что оно значит',
       v="Ekranda so'z chiqadi. Shoshilmang, ma'nosini avval ichingizda eslab ko'ring."),
  # 08.12.2026 (foydalanuvchi: «Qilaver yaxshilab»): so'z kartasi variantli (docs/texnik/14-takror-malumot.md) — «Кўрсатиш» / «Билдим» / «Билмадим»
  # o'rniga: variantni tanlash → to'g'risi yashil, karta aylanadi → bilmasa «Билмадим». Natija kartasi (n) endi zarbda — ovozdagi so'z bilan chiqadi.
  dict(s='savol', t='vo', f=['soz', 'vo'], a='look',
       c='Пастда тўртта вариант, биттаси тўғри. Тўғри деб билганингизни босинг',
       r='Внизу четыре варианта, верный — один. Нажмите тот, который считаете правильным',
       v="Pastda to'rtta javob turibdi, ulardan faqat bittasi to'g'ri. O'ylab ko'rib, to'g'ri deb bilganingizni bosing.",
       b=[("O'ylab ko'rib", dict(t='to', f=['soz', 'vo'], a='tap', go='javob'))]),
  dict(s='javob', t='ok', f=['mano', 'vo'], a='look',
       c='Топсангиз — жавоб яшил бўлади, карта айланиб таржимасини кўрсатади. Сўз бир қадам олдинга силжийди',
       r='Угадали — ответ зелёный, карточка переворачивается и показывает перевод. Слово продвигается на шаг',
       v="Topgan bo'lsangiz, javobingiz yashil rangga kiradi, karta esa ag'darilib, so'zning tarjimasini ko'rsatadi. "
         "So'z bir qadam oldinga siljiydi va keyingi so'z o'zi chiqadi.",
       b=[("ag'darilib", dict(t='mano', f=['mano', 'vo'])), ('bir qadam', dict(t='ok', f=['mano', 'vo'], n='ok'))]),
  dict(s='savol2', t='vo', f=['vo', 'bm'], a='look',
       c='Билмасангиз, тахмин қилманг — «Билмадим»ни босинг. Тўғри жавоб кўрсатилади, сўз кейинроқ яна сўралади',
       r='Не знаете — не гадайте, нажмите «Не помню». Покажут верный ответ, а слово спросят ещё раз',
       v="Javobni bilmasangiz, taxmin qilib o'tirmang, pastdagi «Bilmadim»ni bosing. Ilova to'g'ri javobni yashil rangda ko'rsatadi. "
         "Adashib, noto'g'ri javobni bossangiz ham shunday bo'ladi. Hech gap yo'q: so'z «o'rganyapman»da qoladi va birozdan keyin yana so'raladi. "
         "«Keyingi»ni bosib, davom etasiz.",
       b=[('pastdagi «Bilmadim»ni', dict(t='bm', f=['vo', 'bm'], a='tap', go='bilm', n='no')), ('yashil rangda', dict(s='bilm', t='ok', f=['mano', 'vo'])),
          ('«Keyingi»ni', dict(s='bilm', t='kn', f=['vo', 'kn']))]),
  dict(s='tamom', t='band', a='look',
       c='Ҳаммаси тугагач — «Бугунга тамом». Эртага яна шу ердан давом этасиз',
       r='Когда всё пройдено — «На сегодня всё». Завтра продолжите отсюда',
       v='Hammasi tugagach, «Bugunga tamom» chiqadi. Ertaga shu yerga qaytib, davom ettirasiz.'),
 ])),
 ('lugat', dict(nom='Луғат', nomr='Словарь', qadam=[
  dict(s='tamom', t='lugat', a='tap', go='lugat',
       c='Статистикадаги «Барча сўзлар» — ўтган дарсларингизнинг ҳамма сўзлари шу ерда',
       r='«Все слова» в статистике — здесь все слова пройденных уроков',
       v="Statistikaning tepasidagi «Barcha so'zlar»ni oching. O'tgan darslaringizdagi hamma so'z shu yerda jamlangan."),
  dict(s='lugat', t='sonlar', a='look',
       c='Тепадаги зина — ҳар поғонада нечта сўз борлиги',
       r='Лесенка сверху — сколько слов на каждой ступени',
       v="Tepadagi zina holatingizni ko'rsatadi: har pog'onada nechta so'z turibdi."),
  dict(s='lugat', t='sx', f='row', a='look',
       c='Сариқ чизиқлар — сўз неча кун тўғри топилгани: {B} таси тўлса — «биламан». Қизғиш чизиқли сўз кўп адашилган, у энг тепада туради',
       r='Жёлтые полоски — сколько дней слово угадано: заполнятся все {B} — «знаю». Розоватые — трудное слово, оно стоит в самом верху',
       v="Har so'z tepasida uchta chiziqcha bor. So'zni to'g'ri topgan har kuningizda bittasi sariq bo'lib to'ladi, uchalasi to'lsa so'z «bilaman»ga o'tadi. Chiziqlari qizg'ish so'zda ko'p adashilgan, shuning uchun u eng tepada turadi.",
       b=[("So'zni to'g'ri", dict(fx='ch1')), ('uchalasi', dict(fx='ch2')), ("Chiziqlari qizg'ish", dict(fx='ch3'))]),
  dict(s='lugat', t='soz', f='row2', a='look',
       c='Сўз ёнида — кўплиги ва муаннаси, остида — маъноси. Сўзни боссангиз, ўқиб беради',
       r='Рядом со словом — множественное число и женский род, ниже — значение. Нажмите на слово — оно прозвучит',
       v="So'zning yonida ko'pligi va muannasi, tagida ma'nosi yozilgan. So'zni bossangiz, uni o'qib ham beradi.",
       b=[('tagida', dict(t='mn', f='row2')), ("So'zni bossangiz", dict(t='a1', f='row2', a='tap', fx='ovoz'))]),
  # 08.12.2026 kech (`ish/yoriqnoma-belgi`; foydalanuvchi: «Ha yangilanadi» → matn ko'rsatildi → «Qil»): ✓ bosilganda belgi tekshiruvi savoli
  # (takror.html «BELGI TEKSHIRUVI») — to'g'ri topilsa «Билган»ga darrov («Текшириш» qatori va uning qadami 28.12.2026 da olib tashlandi, ish/kutyapti)
  dict(s='lugat', t=['ab', 'bm'], f='row', a='look',
       c='«✓ Биламан» — битта савол чиқади: тўғри топсангиз, «Билган»га дарров қўшилади. «🔖 Билмайман» — сўз йўлни бошидан ўтади',
       r='«✓ Знаю» — появится один вопрос: ответите верно — слово сразу попадёт в «Знаю». «🔖 Не знаю» — слово пройдёт путь заново',
       v="Har so'zning tepasida ikki tugma bor. So'zni aniq bilsangiz, ko'k «Bilaman» tugmasini bosing. Shu zahoti bitta savol chiqadi: to'g'ri topsangiz, so'z «Reyting»dagi «Bilgan» ro'yxatiga darrov qo'shiladi, yetti kundan keyin esa yana bir bor tekshiriladi. Unutgan bo'lsangiz, qizil «Bilmayman» tugmasini bosing: so'z yo'lni boshidan o'tadi.",
       b=[('ko\'k «Bilaman»', dict(t='absal', f='rowsal', a='tap', go='lugattk')), ('bitta savol', dict(s='lugattk', t='vo')),
          ("to'g'ri topsangiz", dict(s='lugattk', t='to', a='tap', go='lugattko')), ('«Bilgan»', dict(s='lugattko', t='ok')),
          ('yetti kundan', dict(s='lugatab', t='ts')), ('Unutgan', dict(s='lugatab', t='bm', f='row'))]),
  dict(s='lugat2', t='q', a='tap', go='lugatq',
       c='Қидириш — арабча ёки ўзбекча. Остидаги тугмалар сўз турини ажратади: исм, феъл, ҳарф',
       r='Поиск — по-арабски или по-русски. Кнопки под ним разделяют слова по видам: имена, глаголы, частицы',
       v="Kerakli so'zni qidirishga arabcha yoki o'zbekcha yozib topasiz. Ostidagi tugmalar so'zlarni turiga ajratadi: ism, fe'l, harf.",
       b=[('Ostidagi', dict(s='lugat2', t='tur'))]),
  dict(s='lugat2', t='fel', a='tap', go='lugatf',
       c='Феълда — мозий, музорий ва масдар. Таржимаси «-моқ» шаклида',
       r='У глагола — прошедшее, настоящее время и масдар',
       v="Fe'llar uch shakli bilan yozilgan: moziy, muzoriy va masdar. Tarjimasi esa «-moq» shaklida, xuddi katta lug'atlardagidek.",
       b=[('uch shakli', dict(s='lugatf', t='ar', f='row')), ('Tarjimasi', dict(s='lugatf', t='mn', f='row'))]),
  dict(s='lugat2', t='hbo', f='sonlar', a='tap', go='lugato',
       c='Поғонани боссангиз, фақат ўша сўзлар қолади. Яна боссангиз — ҳаммаси қайтади',
       r='Нажмите на ступень — останутся только её слова. Нажмите ещё раз — вернутся все',
       v="Zinaning biror pog'onasini bossangiz, faqat o'sha pog'onadagi so'zlar qoladi. Yana bir bossangiz, hammasi qaytadi.",
       b=[('Yana bir', dict(s='lugato', t='hbo', f='sonlar', a='tap', go='lugat2'))]),
  dict(s='lugat2', t='hbo', f='sonlar', a='tap', go='lugato',
       c='«Ўрганяпман» ичида — нечта чизиғи тўлганига қараб гуруҳлар',
       r='Внутри «учу» — группы по числу заполненных полосок',
       v="«O'rganyapman» ichida so'zlar yana guruhlarga bo'linadi: nechta chizig'i to'lganiga qarab.",
       b=[('guruhlarga', dict(s='lugato', t='sg', f=['sonlar', 'sg']))]),
  dict(s='lugato', t='hbg', f='sonlar', a='tap', go='lugatg',
       c='«Биламан»да — {M} ва {M2} кунлик текширув гуруҳлари. Ҳар сўз тепасида — қачон сўралиши',
       r='В «знаю» — группы проверки через {Mk} и {M2k}. Над каждым словом — когда его спросят',
       v="«Bilaman»da esa ikki guruh bor: yetti kunlik va yigirma bir kunlik tekshiruvdagilar. Har so'z tepasida u qachon so'ralishi yozib qo'yilgan.",
       b=[('ikki guruh', dict(s='lugatg', t='sg', f=['sg', 'row'])), ("Har so'z tepasida", dict(s='lugatg', t='kd', f=['sg', 'row']))]),
 ])),
 # 30.11.2026 (foydalanuvchi: yo'riqnomalarni yangi o'zgarishlarga moslash → «Hammasini qil», matnlar ko'rsatilib → «Qil»): dars «Эъроб»i —
 # bo'limli yo'l (savol.js kirishli dars) va «Боб якуни». Ekranlar — 1-dars (ssenariy() oxiridagi «Эъроб» qismi), «Боб якуни» — bosh sahifa.
 ('erob', dict(nom='Эъроб', nomr='Иъраб', qadam=[
  dict(s='dars', t='tmashq', f='tabs', a='tap', go='dmashq',
       c='«Эъроб» — дарснинг грамматика саволлари',
       r='«Иъраб» — грамматические вопросы урока',
       v="Endi darsning «E'rob» bo'limi bilan tanishamiz. Bu yerda darsdagi grammatikani savollar orqali mustahkamlaysiz."),
  dict(s='dmashq', t='qkz', a='look',
       c='Тепадаги чизиқ — уч бўлим: «Асосий», «Мустаҳкамлаш», «Чуқур»',
       r='Полоса сверху — три раздела: «Основной», «Закрепление», «Глубже»',
       v="Tepadagi chiziqqa qarang, u uch qismdan iborat. Avval «Asosiy» savollar keladi, ular darsning yangi mavzusini o'rgatadi. "
         "Keyin «Mustahkamlash» keladi, unda sabab va bog'lanishlarni ishlaysiz. Oxirgi «Chuqur» bo'limida nozik joylar va takror bor. "
         "Har javob bilan chiziq asta-sekin to'lib boradi.",
       b=[('«Asosiy» savollar', dict(t='asos', f='qkz')), ('«Mustahkamlash»', dict(t='must', f='qkz')),
          ('«Chuqur»', dict(t='chuq', f='qkz')), ('Har javob', dict(t='qkm', f='qkz'))]),
  dict(s='dmashq', t='qt', f='qs', a='look',
       c='Белгиланган сўзга қаранг ва жавобни босинг',
       r='Посмотрите на выделенное слово и выберите ответ',
       v="Gapdagi belgilangan so'zga yaxshilab qarang, keyin to'g'ri deb bilgan javobingizni bosing.",
       b=[('javobingizni', dict(t='to', f='qo', a='tap', go='e2'))]),
  dict(s='e2', t='qam', a='look',
       c='Жавобдан кейин — сабаби. «Изоҳ» — сўзнинг тўлиқ эъроби',
       r='После ответа — причина. «Пояснение» — полный иъраб слова',
       v="Javob berganingizdan keyin pastda uning sababi yoziladi. To'liqroq bilmoqchi bo'lsangiz, «Izoh» tugmasini bosing, "
         "so'zning butun e'robi ochiladi. O'qib bo'lgach, «Keyingi»ni bosib davom etasiz.",
       b=[('«Izoh» tugmasini', dict(t='qex', a='tap', go='e3')), ('butun', dict(s='e3', t='iz')), ('«Keyingi»ni', dict(s='e3', t='kei'))]),
  dict(s='exato', t='res', f='qf', a='look',
       c='Хато бўлса — тўғриси кўрсатилади; «Асосий»даги хато савол яна сўралади',
       r='Ошибка — покажут верный ответ; ошибку из «Основного» спросят снова',
       v="Хато qilsangiz, ilova to'g'ri javobni ko'rsatadi. Tashvishlanmang: «Asosiy»dagi xato savol «Mustahkamlash»dan oldin sizga yana beriladi, "
         "to'g'ri topmaguningizcha.",
       b=[("to'g'ri javobni", dict(t='ok', f='qf')), ('Tashvishlanmang', dict(t='asos', f='qkz'))]),
  dict(s='easos', t='kd', a='look',
       c='«Асосий қисм тугади» — дарс ўтилди, сўзлари «Луғат»га тушди',
       r='«Основная часть пройдена» — урок пройден, слова попали в «Словарь»',
       v="«Asosiy» savollarning hammasini yechib bo'lsangiz, «Asosiy tugadi» degan karta chiqadi. Bu dars o'tildi, uning so'zlari esa "
         "«Lug'at» bo'limiga tushdi degani. Shundan keyin «Mustahkamlash» va «Chuqur» savollarini davom ettirasiz.",
       b=[('Shundan keyin', dict(t='dv'))]),
  dict(s='dmashq', t='qkc', z=1.6, a='look',
       c='✕ — истаган пайтда чиқасиз. Қайта кирсангиз: «Давом этиш» ёки «Бошидан бошлаш»',
       r='✕ — выйти в любой момент. При возврате: продолжить или начать сначала',
       v="Savollarni bir o'tirishda tugatish shart emas. Tepadagi yopish tugmasi bilan istagan paytda chiqishingiz mumkin. "
         "Qaytib kirganingizda ilova so'raydi: to'xtagan joyingizdan davom etasizmi yoki boshidan boshlaysizmi.",
       b=[('Qaytib kirganingizda', dict(s='edavom', t='qb', f='qbox'))]),
  dict(s='enat', t='sc', a='look',
       c='Охирида — натижа ва «Кейинги дарс →». Хатони боссангиз, дарснинг ўша жойи очилади',
       r='В конце — итог и «Следующий урок →». Нажмите на ошибку — откроется это место урока',
       v="Hamma savollar tugagach, natija chiqadi: nechta savolni to'g'ri yechganingiz va darsning nechta yangi so'zi «Lug'at»ga qo'shilgani ko'rinadi. "
         "Katta tugma sizni keyingi darsga olib o'tadi. Хато qolgan bo'lsa, uni bosing: darsning o'sha joyi shu yerning o'zida ochiladi.",
       b=[("«Lug'at»ga", dict(t='nl')), ('Katta tugma', dict(t='kd')), ('Хато qolgan', dict(s='exr', t='nx')),
          ('uni bosing', dict(s='exr', t='nx', a='tap', go='ejoy')), ("o'sha joyi", dict(s='ejoy', t='ln'))]),
  dict(s='ybosh', t='yli', a='tap', go='yak',
       c='Бобнинг ҳамма дарслари ўтилгач — «Боб якуни»: ҳамма саволлар аралаш, 80% — қабул',
       r='Когда пройдены все уроки главы — «Итог главы»: все вопросы вперемешку, 80% — зачёт',
       v="Bobning hamma darslarini o'tganingizdan keyin «Bob yakuni» imtihoni ochiladi. Unda bobdagi barcha savollar aralash holda keladi, "
         "sakson foiz olsangiz, imtihon qabul qilinadi. Agar darslarda xato javoblaringiz qolgan bo'lsa, avval ularni to'g'rilab olasiz, keyin imtihon ochiladi.",
       b=[('Unda bobdagi', dict(s='yak', t='ys')), ('Agar darslarda', dict(s='yak', t='ys'))]),
 ])),
 # 30.11.2026 (foydalanuvchi: har bo'limga ⓘ va o'z ovozli ko'rsatmasi, 6 ta joy, birinchisi — dars matni; matn ko'rsatilib → «Qil»):
 # dars sahifasining «Матн» yorlig'i — 1-dars (ssenariy_matn()). Eski 5 qadamli tur o'rniga: birinchi kirishda bir marta, keyin «?» → «▶ Кўрсатма».
 ('matn', dict(nom='Дарс матни', nomr='Текст урока', qadam=[
  dict(s='mbosh', t='t1', a='look',
       c='Ҳар гап — алоҳида картада: тепада арабчаси, тагида таржимаси',
       r='Каждая фраза — на отдельной карточке: сверху арабский текст, ниже перевод',
       v="«Matn» bo'limida darsning o'zi turibdi. Har gap alohida kartada: tepada arabchasi, tagida tarjimasi.",
       b=[('Har gap', dict(s='m0', t='kart')), ('tepada arabchasi', dict(t='ar4', f='kart')), ('tagida tarjimasi', dict(t='tr4', f='kart'))]),
  dict(s='m0', t='tgl', a='look',
       c='«Ҳаракат», «Таржима», «Таркиб» тугмалари. Битта гап таржимаси — хира ёзувни босинг',
       r='Кнопки «Огласовки», «Перевод», «Разбор». Перевод одной фразы — нажмите на размытый текст',
       v="Pastda uchta tugma bor. «Harakat» harflardagi harakatlarni yoqadi yoki o'chiradi. «Tarjima» hamma tarjimalarni ochadi; "
         "bitta gapniki kerak bo'lsa, o'sha xira yozuvning o'zini bosing. «Tarkib» esa so'zlarni grammatikasiga qarab ranglaydi.",
       b=[('«Harakat»', dict(t='tg', f='tgk', a='tap', go='mh')), ('harakatlarni yoqadi', dict(s='mh', t='ar4', f='kart')),
          ('«Tarjima» hamma', dict(s='mh', t='tt', f='tgk', a='tap', go='mht')), ('bitta gapniki', dict(s='mh', t='tr4', f='kart', a='tap', go='mhr')),
          ('«Tarkib» esa', dict(s='mhr', t='bl', f='tgk'))]),
  dict(s='mhr', t='pbar', a='look',
       c='Катта ▶ — бутун дарс, ёнидагилари — олдинги ва кейинги гап, «ЎЗ» — ўзбекча таржима ҳам. Картадаги ▶ — фақат шу гап',
       r='Большая ▶ — весь урок, рядом — предыдущая и следующая фраза. ▶ на карточке — только эта фраза',
       v="Eng pastda dars ovozi. Katta tugma butun darsni o'qiydi, yonidagilari oldingi va keyingi gapga o'tkazadi. "
         "«O'Z» yoqilsa, har gapdan keyin o'zbekcha tarjimasi ham o'qiladi. Gap kartasidagi kichik uchburchak esa faqat shu gapni o'qib beradi.",
       b=[('Katta tugma', dict(t='pb', f='pbar')), ('yonidagilari', dict(t='pq', f='pbar')), ("«O'Z» yoqilsa", dict(t='uz', f='pbar')),
          ('kichik uchburchak', dict(t='pl4', f='plk4'))]),
  dict(s='mhr', t='w4', f='kart', a='tap', go='mw',
       c='Сўзни босинг — ўқиш шу сўздан бошланади. «Ҳозирги жой» — ўқилаётган гапга қайтаради',
       r='Нажмите слово — чтение начнётся с него. «Текущее место» вернёт к читаемой фразе',
       v="So'zni bossangiz, u belgilanadi, tarjimadagi mos so'z ham yonadi. Endi katta tugmani bossangiz, o'qish shu so'zdan boshlanadi. "
         "Ovoz o'qiyotganda boshqa joyga ketib qolsangiz, «Hozirgi joy» tugmasi sizni o'qilayotgan gapga qaytaradi.",
       b=[('tarjimadagi', dict(s='mw', t='tsw', f='kart')), ('katta tugmani', dict(s='mw', t='pb', f='pbar', a='tap')),
          ('Ovoz', dict(s='mnb0', t='plw', f='plk')), ('boshqa joyga', dict(s='mnb', t='nb')),
          ("o'qilayotgan gapga", dict(s='mnb', t='nb', a='tap', go='mnb0')), ('qaytaradi', dict(s='mnb0', t='plw', f='plk'))]),
  dict(s='mhr', t='bl', f='tgk', a='tap', go='mk',
       c='«Таркиб» — ранглар ҳолатга қараб: раф, насб, жар, феъл. Тепадаги йўлакча — белгилар рўйхати',
       r='«Разбор» — цвета по состоянию: раф, насб, джарр, глагол. Полоса сверху — список обозначений',
       v="«Tarkib»ni yoqsangiz, so'zlar rangga kiradi. Ranglar holatiga qarab guruhlangan: raf, nasb, jar va fe'l. "
         "Qaysi rang nimani bildirishini tepadagi yo'lakcha aytadi, uni bossangiz to'liq ro'yxat ochiladi.",
       b=[('rangga kiradi', dict(s='mk', t='ws34', f='ws34')), ('Ranglar holatiga', dict(s='mk', t='lg')),
          ('uni bossangiz', dict(s='mk', t='lg', a='tap', go='mlg')), ("to'liq", dict(s='mlg', t='sh'))]),
  dict(s='mk', t='w4', f='kart', a='tap', go='mkw',
       c='Сўзни босинг — бўлак рамкада, боғлангани ва номлари кўринади. Бўш жой — белги олиб ташланади',
       r='Нажмите слово — часть в рамке, видна связанная часть и названия. Пустое место — снять выделение',
       v="Endi so'zni bossangiz, u ramkaga olinadi, unga bog'langan so'z ham belgilanadi, tepasida esa nomlari chiqadi: mana, mubtado va xabar. "
         "Belgini olib tashlash uchun bo'sh joyga bosing.",
       b=[("bog'langan so'z", dict(s='mkw', t='fr', f='kart')), ('nomlari', dict(s='mkw', t='lab', f='kart')),
          ("bo'sh joyga", dict(s='mkw', t='bosh', f='kart', a='tap', go='mk'))]),
  dict(s='mk', t='w4b', f='kart', a='hold', go='mzo',
       c='Босиб туринг — сўз ойнаси: тўлиқ эъроб, ‹ › — қўшни сўзлар',
       r='Удерживайте слово — окно слова: полный иъраб, ‹ › — соседние слова',
       v="So'zni bosib tursangiz, so'z oynasi ochiladi. Unda so'zning to'liq e'robi bor: vazifasi, hukmi va alomati. "
         "Yon tomondagi tugmalar bilan qo'shni so'zlarga o'tasiz.",
       b=[("to'liq e'robi", dict(s='mzo', t='ztk')), ('Yon tomondagi', dict(s='mzo', t='znv', f='zw'))]),
  dict(s='mk', t='hz', f='kart3', z=1.25, a='look',
       c='Пунктир рамка — айтилмаган (маҳзуф) сўз, ўқилмайди',
       r='Пунктирная рамка — опущенное (махзуф) слово, не произносится',
       v="Punktir ramkadagi kichik so'z gapda aytilmagan, lekin ma'noda bor. U o'qilmaydi, gap tuzilishini tushunishga yordam beradi."),
  dict(s='mk', t='nq4', f='kart', a='look',
       c='«Қоидалар» — шу гапдаги грамматика мавзулари; ёнида гап тури',
       r='«Правила» — грамматические темы этой фразы; рядом тип предложения',
       v="Har gap tagida «Qoidalar» bor, yonida gap turi: ismiyya yoki fe'liyya. Qutini bossangiz, shu gapdagi grammatika mavzulari ochiladi. "
         "Birortasini tanlasangiz, gapdagi o'sha so'zlar ramkaga olinadi va qoidasi ko'rinadi.",
       b=[('gap turi', dict(t='fgt4', f='kart')), ('Qutini bossangiz', dict(t='nq4', f='kart', a='tap', go='mq1')),
          ('Birortasini', dict(s='mq1', t='r1', f='nqb4', a='tap', go='mq2')), ("o'sha so'zlar", dict(s='mq2', t='ws4', f='q2k')),
          ('qoidasi', dict(s='mq2', t='nqk', f='q2k'))]),
  dict(s='mbosh', t='lq', a='look', z=1.6,
       c='Тепада: 🎧 — «Эшитиш», «?» — қисқа эслатма ва шу кўрсатма',
       r='Сверху «?» — краткая справка и этот показ',
       v="Tepadagi quloqchin belgisi darsni «Eshitish»da ochadi, savol belgisida esa qisqa eslatma bor. "
         "Endi o'zingiz sinab ko'ring: «Tarkib»ni yoqing va bitta so'zni bosib turing.",
       b=[('savol belgisida', dict(t='q', z=1.6, a='tap', go='mpop')), ('qisqa eslatma', dict(s='mpop', t='hp')),
          ("o'zingiz", dict(s='mk', t='bl', f='tgk')), ('bosib turing', dict(s='mk', t='w4b', f='kart', a='hold'))]),
 ])),
 # 30.11.2026 (6 ta joyning ikkinchisi — «Бош саҳифа»; sahifa saytdagidek ochib ko'rilgach matn yozildi, foydalanuvchiga ko'rsatildi → «Qil»):
 # boblar va bob kartasi, dars qatorlari (qulf yo'q, oltin hoshiya — navbatdagi), dars qachon o'tiladi («Асосий» — ekranlari «Эъроб» mavzusidan),
 # «Давом этиш», boblar ro'yxati, «Боб якуни» / «Китоб якуни», kitob tanlash, pastki tugmalar va ⓘ. Ekranlar — ssenariy_bosh().
 ('bosh', dict(nom='Бош саҳифа', nomr='Главная', qadam=[
  dict(s='bbosh', t='yol', a='look',
       c='Дарслар бобларга бўлинган. Боб картасида — боб номи ва нечта дарс ўтилгани',
       r='Уроки разбиты на разделы. На карточке раздела — его название и сколько уроков пройдено',
       v="«Bosh sahifa» — bu sizning darslar yo'lingiz. Darslar boblarga bo'lingan, har bob mana shunday rasmli karta bilan boshlanadi. "
         "Kartada bob nomi va shu bobda nechta dars o'tganingiz yozilgan. Tagidagi chiziqchalar ham har o'tilgan dars bilan to'lib boradi.",
       b=[('rasmli karta', dict(t='bk')), ('bob nomi', dict(t='bkn', f='bk')), ('nechta dars', dict(t='bks', f='bk')), ('chiziqchalar', dict(t='sg', f='bk'))]),
  dict(s='bbosh', t='li3', a='tap', go='bdars',
       c='Қаторни босинг — дарс очилади. Дарслар қулфланмайди. Олтин ҳошия — навбатдаги дарс',
       r='Нажмите строку — откроется урок. Уроки не заблокированы. Золотая рамка — очередной урок',
       v="Darsni ochish uchun uning qatorini bosing. Darslar qulflanmaydi, istalganini ochishingiz mumkin. "
         "Oltin hoshiyali qator esa navbatdagi darsingizni ko'rsatadi.",
       b=[('Darslar qulflanmaydi', dict(s='bbosh', t='lik')), ('Oltin hoshiyali', dict(s='bbosh', t='li3'))]),
  dict(s='bbosh', t='li1', a='look',
       c='Дарс ўтилади — «Эъроб»даги «Асосий» саволларнинг ҳаммаси ечилганда. Қатор ёнида ✓ ва натижа чиқади',
       r='Урок пройден, когда в «Иърабе» решены все вопросы «Основного». В строке появятся ✓ и результат',
       v="Dars qachon o'tilgan hisoblanadi? Dars ichidagi «E'rob» savollarining «Asosiy» qismini to'liq yechganingizda. "
         "Shunda qator yonida yashil belgi va natijangiz chiqadi.",
       b=[("«E'rob» savollarining", dict(s='dmashq', t='asos', f='qkz')), ("to'liq", dict(s='easos', t='kd')), ('yashil belgi', dict(s='bbosh', t='ok1', f='li1'))]),
  dict(s='bbosh', t='cta', a='look',
       c='«Давом этиш» (бошида — «Бошлаш») — навбатдаги дарсни дарров очади',
       r='«Продолжить» (в самом начале — «Начать») сразу открывает очередной урок',
       v="Pastdagi «Davom etish» tugmasi vaqtingizni tejaydi. U to'g'ri navbatdagi darsni ochadi, qidirib o'tirmaysiz.",
       b=[('navbatdagi darsni', dict(t='cta', a='tap', go='bdars'))]),
  dict(s='bbosh', t='bb', a='look',
       c='Бошқа бобга ўтиш: тепадаги боб номини ёки боб картасини босинг — боблар рўйхати очилади',
       r='Другой раздел: нажмите название раздела сверху или карточку раздела — откроется список разделов',
       v="Boshqa bobga o'tmoqchi bo'lsangiz, tepadagi bob nomini yoki bob kartasini bosing. Hamma boblar ro'yxati ochiladi. "
         "Keraklisini tanlasangiz, sahifa o'sha bobga o'tadi.",
       b=[('bob kartasini', dict(t='bk', a='tap', go='bboblar')), ('Hamma boblar', dict(s='bboblar', t='bdp')),
          ('Keraklisini', dict(s='bboblar', t='bl2', f='bdp', a='tap', go='bbob2')), ("o'sha bobga", dict(s='bbob2', t='bk'))]),
  dict(s='byak', t='yli', a='look',
       c='Боб охирида — «Боб якуни»: боб дарслари ўтилгач очилади, қабул — 80%. Китоб охирида — «Китоб якуни»',
       r='В конце раздела — «Итог раздела»: открывается, когда пройдены его уроки; зачёт — 80%. В конце книги — «Итог книги»',
       v="Har bob oxirida «Bob yakuni» turadi. Bu bob bo'yicha katta imtihon bo'lib, bobdagi hamma darslar o'tilgach ochiladi. "
         "Undan o'tish uchun savollarning sakson foizini to'g'ri topish kerak. Kitob oxirida xuddi shunday «Kitob yakuni» bor.",
       b=[('katta imtihon', dict(t='yli', a='tap', go='byakv')), ('hamma darslar', dict(s='byakv', t='yiz', f='sb')),
          ('sakson foizini', dict(s='byakv', t='y80', f='sb')), ('Kitob oxirida', dict(s='boxir', t='kyak'))]),
  dict(s='bbosh', t='nbosh', f='nav', a='look',
       c='Китобни алмаштириш: «Бош саҳифа» тугмасини яна бир марта босинг ёки китоб охиридаги «Кейинги китоб»ни',
       r='Сменить книгу: нажмите «Главная» ещё раз или карточку «Следующая книга» в конце книги',
       v="Ikkinchi kitobga o'tish uchun pastdagi «Bosh sahifa» tugmasini yana bir marta bosing, kitoblar ro'yxati chiqadi. "
         "Birinchi kitob oxiridagi «Keyingi kitob» kartasi ham shu ishni qiladi.",
       b=[('yana bir marta', dict(t='nbosh', f='nav', a='tap', go='bkitob')), ("kitoblar ro'yxati", dict(s='bkitob', t='sb')),
          ('Birinchi kitob oxiridagi', dict(s='boxir', t='kn')), ('shu ishni', dict(s='boxir', t='kn', a='tap', go='bkitob2'))]),
  dict(s='bbosh', t='nav', a='look',
       c='Пастда: «Луғат» — сўзлар ва кунлик машқ, «Рейтинг» — баллар, «Грамматика», «Яна». Бу кўрсатма — тепадаги ⓘ да',
       r='Внизу: «Словарь» — слова и повторение, «Рейтинг» — баллы, «Грамматика» — правила, «Ещё» — настройки. Этот показ — ⓘ сверху',
       v="Pastdagi qolgan tugmalar: «Lug'at» — so'zlaringiz va kunlik mashq, «Reyting» — ballaringiz, «Grammatika» — qoidalar va videolar, «Yana» — sozlamalar. "
         "Har birining o'z ko'rsatmasi bor. Bu ko'rsatmani qayta ko'rish uchun tepadagi «i» belgisini bosing.",
       b=[("«Lug'at»", dict(t='nmashq', f='nav')), ('«Reyting»', dict(t='nrey', f='nav')), ('«Grammatika»', dict(t='ngram', f='nav')),
          ('«Yana»', dict(t='nyana', f='nav')), ('tepadagi «i»', dict(t='bi', z=1.6))]),
 ])),
 # 30.11.2026 (6 ta joyning uchinchisi — «Эшитиш», tinglash.html; bo'lim ochib ko'rilgach matn ko'rsatildi → «Qil»). til='uz': bo'limning o'zi
 # ruschalanmagan (sahifada window.TIL yo'q) — ruscha mavzu fayliga kirmaydi, ruscha ekranlar olinmaydi. Ovozda «bal» (bitta l): Farruh lotincha
 # «ball»ni «boll» deb o'qigan (26.11.2026, docs/ball-video.md). Ekranlar — ssenariy_esh(); «Эшитиш» pleyerga aylantirilsa — qayta yoziladi.
 ('esh', dict(nom='Эшитиш', til='uz', qadam=[
  dict(s='esh', t='st', a='look',
       c='Дарс гапма-гап ўқилади: аввал арабчаси, кейин ўзбекча таржимаси. Ўқилаётган гап экранда туради',
       v="«Eshitish» — darslarni quloq bilan o'rganadigan joy. Bu yerda dars gapma-gap o'qiladi: avval arabchasi, keyin o'zbekcha tarjimasi. "
         "O'qilayotgan gap ekranda yozilib turadi.",
       b=[("o'qiladi: avval", dict(t='sa', f='st')), ("o'zbekcha tarjimasi", dict(s='eshuz', t='su', f='st')), ('ekranda', dict(s='eshuz', t='st'))]),
  # 02.12.2026: «Эшитиш» ichi yangilandi (docs/texnik.md 5 «Плеер кўриниши») — 2-, 4-, 6-, 8-qadam yangi ko'rinishga yozildi (qolgan qadamlar ovozi o'zgarmadi)
  dict(s='esh', t='np', a='look',
       c='Тепадаги дарс қаторини босинг — «Дарслар» рўйхати очилади: китоб, боб ва дарслар',
       v="Tepadagi dars qatorini bossangiz, darslar ro'yxati ochiladi: kitoblar, boblar va darslar tartib bilan turadi. "
         "Keraklisini tanlang. Ovozi hali tayyor bo'lmagan darslar xira ko'rinadi.",
       b=[('dars qatorini', dict(t='np', a='tap', go='eshd')), ('kitoblar, boblar', dict(s='eshd', t='dl')), ('Keraklisini', dict(s='eshd', t='dr', f='dl')),
          ('xira', dict(s='eshdt', t='tz', f='dl'))]),
  dict(s='esh', t='md', a='look', z=1.3,
       # 06.12.2026: «Луғат» yo'lagi vaqtincha o'chiq (tinglash.html LUGAT_OVOZ; foydalanuvchi o'z ovozi bilan qaytaradi) — qadam ikki yo'lakka
       # (foydalanuvchi: «Ha» — hozir to'g'rilash). «Луғат» qaytganda shu qadam yana yoziladi.
       c='«Матн» — дарснинг ўзи, «Таркиб» — ҳар гапнинг грамматик таҳлили',
       v="Har darsda ikki yo'lak bor: «Matn» — darsning o'zi, «Tarkib» esa har gapning grammatik tahlilini o'qib beradi.",
       b=[('«Matn»', dict(t='mdl', f='md', z=1.3)), ('«Tarkib»', dict(t='mdt', f='md', z=1.3, a='tap', go='esht')), ('grammatik tahlilini', dict(s='esht', t='st'))]),
  dict(s='esh', t='bpl', f='ctl', a='look',
       c='Катта тугма — бошлаш ва тўхтатиш; ёнида — олдинги ва кейинги гап. Гап босилса, ўшандан ўқийди',
       v="Katta tugma o'qishni boshlaydi va to'xtatadi. Yonidagi tugmalar oldingi va keyingi gapga o'tkazadi. Ro'yxatdagi istalgan gapni bossangiz, o'sha gapdan o'qiydi. "
         "Chiziqni surib, darsning istalgan joyiga o'tasiz.",
       b=[('oldingi', dict(t='bp', f='ctl')), ('keyingi gapga', dict(t='bn', f='ctl')), ('istalgan gapni', dict(t='r3', f='st', a='tap', go='eshr')),
          ('Chiziqni surib', dict(s='eshr', t='rg', f='ctl'))]),
  dict(s='esh', t='st', a='look',
       c='Овоз телефон экрани ўчганда ҳам давом этади — йўлда ҳам тинглайверасиз',
       v="Ovoz telefon ekrani o'chganda ham davom etadi. Yo'lda yoki ish bilan band bo'lganingizda ham tinglayverasiz.",
       b=[('tinglayverasiz', dict(t='bpl', f='ctl'))]),
  dict(s='esh', t='bsp', f='ctl', z=1.3, a='look',
       c='Чапда — тезлик, ўнгда — ҳар гапни 2–3 марта такрорлаш. Созламаларда «Таржима»ни ўчирса бўлади',
       v="Pastdagi qatorning chap chetidagi tugma o'qish tezligini o'zgartiradi, o'ng chetidagisi esa har gapni ikki yoki uch marta takrorlatadi. "
         "O'ng tepadagi tugma sozlamalarni ochadi: «Tarjima»ni o'chirsangiz, faqat arabchasi o'qiladi.",
       b=[("o'ng chetidagisi", dict(t='brp', f='ctl', z=1.3)), ("O'ng tepadagi", dict(t='bg', z=1.5, a='tap', go='eshs')),
          ('«Tarjima»ni', dict(s='eshs', t='otr', f='opts', a='tap', go='eshs2'))]),
  dict(s='eshs', t='oloop', f='opts', a='look',
       c='«Дарсни қайта-қайта» — дарс айланаверади; «Кейинги дарсга ўтиш» — кейингиси ўзи бошланади',
       v="«Darsni qayta-qayta» yoqilsa, shu dars to'xtamay aylanaveradi. «Keyingi darsga o'tish» yoqilsa, dars tugagach keyingisi o'zi boshlanadi. "
         "Ikkalasidan faqat bittasi yoqiladi.",
       b=[('«Keyingi darsga', dict(t='onext', f='opts')), ('faqat bittasi', dict(t='o2', f='opts'))]),
  dict(s='mbosh', t='lq', z=1.6, a='look',
       c='Дарс саҳифаси тепасидаги 🎧 орқали очилади. Тинглаш учун балл бор. Бу кўрсатма — тепадаги ⓘ',
       v="Bu bo'lim dars sahifasi tepasidagi quloqchin belgisidan ochiladi. Tinglagan vaqtingiz uchun bal ham qo'shiladi. "
         "Bu ko'rsatmani qayta ko'rish uchun tepadagi «i» belgisini bosing.",
       b=[('bal ham', dict(s='esh', t='bes', z=1.6)), ('tepadagi «i»', dict(s='esh', t='bi', z=1.6))]),   # 06.12.2026: bugungi ball belgisi (#bes)
 ])),
 # 30.11.2026 (6 ta joyning to'rtinchisi — darsning «Луғат» yorlig'i; yorliq ochib ko'rilgach matn ko'rsatildi → «Qil»). «Машқ»dagi «Луғат»
 # ko'rsatmasidan (`lugat`) boshqa: bu yerda so'z shakllari, misol qutisi, «шу дарсда», «билмайман» belgisi, guruhlar, qidiruv. Ekranlar — ssenariy_dlug().
 ('dlug', dict(nom='Дарс луғати', nomr='Словарь урока', qadam=[
  dict(s='dl', t='rows', a='look',
       c='Чапда — маъноси, ўнгда — арабчаси; ёнида кичик ёзувда — кўплиги ёки муаннас шакли',
       r='Слева — значение, справа — арабское слово; рядом мелко — множественное число или женский род',
       v="Darsning «Lug'at» yorlig'ida shu darsdagi hamma so'z turibdi. Chapda ma'nosi, o'ngda arabchasi. "
         "Arabcha so'z yonida kichik qilib uning ko'pligi yoki muannas shakli yozilgan.",
       b=[("Chapda ma'nosi", dict(t='mn3', f='r3')), ("o'ngda arabchasi", dict(t='ar3', f='r3')), ("ko'pligi", dict(t='j3', f='r3')),
          ('muannas shakli', dict(t='j1', f='r1'))]),
  dict(s='dlf', t='fw', f='row', a='look',
       c='Феъл — тўрт шаклда: ўтган замон, ҳозирги замон, буйруқ, масдар. Феъл билан келадиган ҳарф — тўқ сариқ',
       r='Глагол — в четырёх формах: прошедшее, настоящее, повелительное, масдар. Предлог при глаголе — оранжевым',
       v="Fe'llar to'rt shaklda beriladi: o'tgan zamon, hozirgi zamon, buyruq va masdar. Fe'l qaysi harf bilan kelishi to'q sariq rangda ko'rsatiladi.",
       b=[('qaysi harf', dict(t='jr', f='row'))]),
  dict(s='dlm', t='eb', f='row', a='look',
       c='Сўз тагида — мисол. «Матнда» — шу дарс матнидан. Сўз ва унинг таржимадаги маъноси — яшил',
       r='Под словом — пример. «В тексте» — из текста этого урока. Само слово выделено зелёным',
       v="Ko'p so'zning tagida misol bor. «Matnda» degani — misol shu dars matnidan olingan. So'zning o'zi ham, tarjimadagi ma'nosi ham yashil rangda belgilangan.",
       b=[('«Matnda»', dict(t='mt', f='row')), ("So'zning o'zi", dict(t='ga', f='row')), ('tarjimadagi', dict(t='gt', f='row'))]),
  dict(s='dlh', t='row', a='look',
       c='Бир неча маъноли сўз — рақамлаб ёзилган; шу дарсдагиси «шу дарсда» деб белгиланган',
       r='У слова несколько значений — они пронумерованы; значение из этого урока помечено «в этом уроке»',
       v="Ba'zi so'zlarning bir necha ma'nosi bor. Ular raqamlab yozilgan, shu darsda ishlatilgani esa «shu darsda» deb belgilangan.",
       b=[('shu darsda ishlatilgani', dict(t='hm', f='row'))]),
  dict(s='dl', t='bm3', f='r3', a='look',
       c='Чапдаги белги — «билмайман»: босинг — сўз «билмайман» поғонасига ўтади ва «Луғат» бўлимида бошидан ўрганилади',
       r='Значок слева — «не знаю»: нажмите — слово перейдёт на ступень «не знаю» и в разделе «Словарь» учится заново',
       v="Chapdagi belgi — «bilmayman» belgisi. So'zni unutgan bo'lsangiz, uni bosing: belgi qizaradi va so'z «bilmayman» pog'onasiga o'tadi, "
         "pastdagi «Lug'at» bo'limida u boshidan o'rganiladi. Qayta bossangiz, belgi olinadi.",
       b=[('uni bosing', dict(t='bm3', f='r3', a='tap', go='dlb1')), ('belgi qizaradi', dict(s='dlb1', t='bm3', f='r3')), ('Qayta bossangiz', dict(s='dlb1', t='bm3', f='r3', a='tap', go='dl'))]),
  dict(s='dlg', t='lgh', a='look',
       c='Тепада — «Ўрганиладиган сўзлар», пастда ёпиқ «Аввал ўрганилган» — биладиган сўзларингиз; босилса очилади',
       r='Сверху — слова для изучения, внизу закрыт раздел уже изученных слов; нажмите — откроется',
       v="Keyingi darslarda ro'yxat ikkiga bo'linadi. Tepada «O'rganiladigan so'zlar» — siz uchun yangilari. "
         "Pastda yopiq turgan «Avval o'rganilgan» bo'limida siz allaqachon biladigan so'zlar turadi. Uni bossangiz, ochiladi.",
       b=[('Pastda yopiq', dict(s='dlg2', t='lgo')), ('Uni bossangiz', dict(s='dlg2', t='lgo', a='tap', go='dlg3'))]),
  dict(s='dl', t='lq', a='look',
       c='Қидирув — ўзбекча ёки арабча. Дарс ўтилгач сўзлар «Луғат» бўлимига ўзи тушади. Бу кўрсатма — қидирув ёнидаги ⓘ',
       r='Поиск — по-русски или по-арабски. После урока слова попадут в раздел «Словарь». Показ — ⓘ у поиска',
       v="Tepadagi qidiruvga o'zbekcha yoki arabcha yozib, kerakli so'zni tez topasiz. Dars so'zlari darsni o'tganingizdan keyin pastdagi «Lug'at» bo'limiga o'zi tushadi. "
         "Bu ko'rsatmani qayta ko'rish uchun qidiruv yonidagi «i» belgisini bosing.",
       b=[("kerakli so'zni", dict(s='dlq', t='lq')), ('tez topasiz', dict(s='dlq', t='r')), ("Dars so'zlari", dict(s='dl', t='rows')),
          ('qidiruv yonidagi', dict(s='dl', t='li', z=1.6))]),
 ])),
 # 30.11.2026 (6 ta joyning beshinchisi — «Грамматика» bo'limi; bo'lim saytdagidek ochib ko'rilgach matn ko'rsatildi → «Qil»). Faqat o'zbekcha:
 # 02.12.2026: «Наҳв» kartasi → «Эъроб аломатлари» (1- va 5-qadam matni, ovozi qayta). Ruscha rejimda bo'limda faqat «Эъроб аломатлари» ishlaydi (qolgani «Тез орада») — ⓘ ham ko'rinmaydi. Ekranlar — ssenariy_gram().
 ('gram', dict(nom='Грамматика', til='uz', qadam=[
  dict(s='gr', t='hamma', a='look',
       c='Қоидалар бир жойда: «Сарф», «Эъроб аломатлари», «Соат» ва «Татбиқ» китоби',   # 23.12.2026: «Соат» qo'shildi; 02.12.2026: «Эшитиш» kartasi olindi, «Наҳв» → «Эъроб аломатлари»
       v="«Grammatika» bo'limida arab tili qoidalari bir joyga jamlangan. Bu yerda to'rt qism bor: fe'llar ilmi «Sarf», so'z oxiri qanday o'zgarishini ko'rsatadigan "
         "«E'rob alomatlari» jadvali, soatni arabcha aytishni o'rgatadigan «Soat» va «Tatbiq» kitobi.",
       b=[('«Sarf»', dict(t='sarf')), ("«E'rob alomatlari»", dict(t='nahv')), ('«Soat»', dict(t='soat')), ('«Tatbiq» kitobi', dict(t='tb'))]),
  dict(s='gr', t='gq', a='look',
       c='Қидирувга мавзу номи ёки дарс рақамини ёзинг — «Татбиқ» дарслари чиқади',
       v="Tepadagi qidiruvga mavzu nomini yoki dars raqamini yozing. Masalan, «kalima» deb yozsangiz, «Tatbiq» kitobidagi shu mavzudagi darslar chiqadi, bosib ochasiz.",
       b=[('«kalima»', dict(s='grq', t='gq')), ('darslar chiqadi', dict(s='grq', t='nt')), ('bosib ochasiz', dict(s='grq', t='r1', a='tap', go='gd1'))]),
  # 06.12.2026 (foydalanuvchi: «Yo'riqnomaniham tuzatib qo'y» → Sarf qadamlari kutib turgani aytilib → «Qil» → matn va narx → «Avval yana bir yaxshilab
  # tekshirib boshla»): Sarf 02–06.12 da ancha o'zgardi — bosh sahifada «Ўрганиш» / «Боблар» yorliqlari va papkalar, bobda qismlar, qism oynasi
  # (nomi, sarfi sag'ir), shakl → sarfi kabir (ma'lum | majhul), undagi shakl → «Қандай ясалди». Eski 2 qadam o'rniga 3 ta; eski tayyor-yoriqnoma-sarf tarmog'i o'rniga.
  dict(s='gr', t='sarf', a='tap', go='gs',
       c='«Сарф»: «Ўрганиш» — асослардан бошлаб дарслар, «Боблар» — феъл боблари папкаларда. Яшил тугма — давом этиш',
       v="«Sarf»da ikki yorliq bor. «O'rganish»da sarf asoslardan boshlab dars-ba-dars o'rgatiladi, «Boblar»da esa fe'l boblari papkalarga jamlangan. "
         "Yashil kartadagi tugma birinchi darsdan boshlaydi, keyin esa oxirgi qolgan joyingizga olib boradi.",
       b=[('ikki yorliq', dict(s='gs', t='htb')), ("«O'rganish»da", dict(s='gs', t='ls')), ("«Boblar»da", dict(s='gs', t='tb', f='htb', a='tap', go='gsb')),
          ('papkalarga', dict(s='gsb', t='pap')), ('Yashil kartadagi', dict(s='gsb', t='dv')), ('oxirgi qolgan', dict(s='gs2', t='dv'))]),
  dict(s='gsb', t='b1', a='tap', go='gs1',
       c='Бобда: «Қоида» — боб қоидаси ва қисмлари; «Феъллар» — қисмларга ажратилган; «Машқ» — 10 савол, янги саволга тўғри жавоб — 10 балл',
       v="Bob ichida uchta yorliq bor. «Qoida»da shu bobning qoidasi va undagi qismlar turadi, «Fe'llar»da bob fe'llari qismlarga ajratilgan: "
         "solim, mahmuz va boshqalar. «Mashq»da o'nta savol bor, yangi savolga to'g'ri javob o'n bal beradi.",
       b=[('uchta yorliq', dict(s='gs1', t='tbs')), ('«Qoida»da', dict(s='gs1', t='tq', f='tbs')), ('undagi qismlar', dict(s='gs1', t='qs')),
          ("«Fe'llar»da", dict(s='gs1', t='tf', f='tbs', a='tap', go='gsf')), ('qismlarga ajratilgan', dict(s='gsf', t='qs')),
          ('«Mashq»da', dict(s='gsf', t='tm', f='tbs', a='tap', go='gsm')), ("o'n bal", dict(s='gsm', t='go', a='tap', go='gsq'))]),
  dict(s='gsf', t='q1', a='tap', go='gst',
       c='Қисмни босинг — номи ва сарфи сағир. Шаклни босинг — тўлиқ тусланиши; ундаги шаклни — «Қандай ясалди»',
       v="Qismni bossangiz, uning oynasi ochiladi: avval nomi, keyin sarfi sag'ir jadvali. Jadvaldagi shaklni bossangiz, to'liq tuslanishi chiqadi: "
         "o'ngda ma'lum, chapda majhul. U yerdagi shaklni bossangiz, qanday yasalgani qadamlari bilan ko'rsatiladi.",
       b=[('avval nomi', dict(s='gst', t='nm')), ("sarfi sag'ir", dict(s='gst2', t='ssg')), ('Jadvaldagi shaklni', dict(s='gst2', t='c0', a='tap', go='gsk')),
          ("o'ngda ma'lum", dict(s='gsk', t='mal')), ('chapda majhul', dict(s='gsk', t='maj')), ('U yerdagi shaklni', dict(s='gsk', t='td', a='tap', go='gsy')),
          ('qanday yasalgani', dict(s='gsy', t='yb'))]),
  dict(s='gr', t='nahv', a='tap', go='gn',
       c='«Эъроб аломатлари» жадвали: «Сўз турига кўра» ва «Ҳолат бўйича»',
       v="«E'rob alomatlari» bo'limida jadval bor: raf, nasb, jar va jazm har biri o'z rangida. «So'z turiga ko'ra» yorlig'ida har so'z turi holatlarda "
         "qanday o'zgarishi ko'rsatilgan. «Holat bo'yicha» yorlig'ida esa har holatning asl alomati va uning o'rnida keladigan alomatlar turadi.",
       b=[("o'z rangida", dict(s='gn', t='leg')), ("«So'z turiga", dict(s='gn', t='t1', f='tabs')), ("qanday o'zgarishi", dict(s='gn', t='c1')),
          ("«Holat bo'yicha»", dict(s='gn', t='t2', f='tabs', a='tap', go='gn2')), ('asl alomati', dict(s='gn2', t='asl')),
          ("o'rnida keladigan", dict(s='gn2', t='orn'))]),
  dict(s='gr', t='tb', a='look',
       c='«Татбиқ» — грамматика китоби, 1-жилд. Сариқ тугма — «Бошлаш», кейин «Давом эттириш»',
       v="Pastdagi «Tatbiq» arab tili grammatikasi kitobining birinchi jildi. Bossangiz, muqova va «Mundarija» ochiladi: o'nta bob, ellik uchta dars. "
         "Sariq tugma birinchi darsdan boshlaydi, keyin esa «Davom ettirish» bo'lib, oxirgi ochgan darsingizga olib boradi. "
         "«Tez orada» deb turgan boblar hali tayyorlanmoqda.",
       b=[('Bossangiz', dict(t='tb', a='tap', go='gv')), ('«Mundarija»', dict(s='gv', t='mn')), ('Sariq tugma', dict(s='gv', t='dv')),
          ('«Davom ettirish»', dict(s='gv2', t='dv')), ('«Tez orada»', dict(s='gv2', t='tz', f='b2'))]),
  dict(s='gv10', t='b10', a='tap', go='gvb0',
       c='Бобда дарслар йўл бўйлаб турибди. Кириш видеоси бўлса — аввал шуни кўринг',
       v="Bobni bossangiz, uning darslari yo'l bo'ylab tizilib turadi. Ba'zi boblar kirish videosi bilan boshlanadi, avval o'shani ko'ring. "
         "Videosi bor darsning yonida videoning uzunligi yozilgan.",
       b=[("yo'l bo'ylab", dict(s='gvb', t='ls')), ('kirish videosi', dict(s='gvb', t='kr')), ('videoning uzunligi', dict(s='gvb', t='vt', f='d46'))]),
  dict(s='gvb', t='d46', a='tap', go='gd',
       c='Дарсда: видео, китоб матни, «Машқ» — «Жавобни кўриш». Охирида — «Қўшимча» ва «Юқори даража»',
       v="Darsning videosi bo'lsa, eng tepada turadi. Undan keyin kitob matni chizmalari bilan keladi, so'ng «Mashq». "
         "Javobni avval o'zingiz o'ylang, keyin «Javobni ko'rish»ni bosib tekshiring. Ba'zi darslar oxirida «Qo'shimcha» va «Yuqori daraja» bor. "
         "Ularda mavzuga oid, lekin kitobda yo'q ma'lumotlar turadi, xohlasangiz ochib o'qiysiz.",
       b=[('eng tepada', dict(s='gd', t='yt')), ('kitob matni', dict(s='gdm', t='mt')), ('«Mashq»', dict(s='gdq', t='ms')),
          ("«Javobni ko'rish»ni", dict(s='gdq', t='jb', f='q1', a='tap', go='gdq2')), ("«Qo'shimcha»", dict(s='gdx', t='qs')),
          ('«Yuqori daraja»', dict(s='gdx', t='ys')), ('xohlasangiz ochib', dict(s='gdx', t='qs', a='tap', go='gdx2'))]),
  dict(s='gr', t='gi', z=1.6, a='look',   # 02.12.2026: «Эшитиш» kartasi olingach — faqat ⓘ haqida
       c='Бу кўрсатмани исталган пайт тепадаги ⓘ орқали қайта очасиз',
       v="Bu ko'rsatmani istalgan payt tepadagi «i» belgisini bosib qayta ochasiz."),
 ])),
 # 30.11.2026 (6 ta joyning oltinchisi — «Яна» bo'limi va uning «Созламалар»i; bo'lim ochib ko'rilgach matn ko'rsatildi → «Qil»). Ikkala tilda
 # (ruschada ovozsiz): sahifalar ruschalangan. Kirgan holat (ism qatori) ssenariyda qo'yiladi (baza-tg, ism). Ekranlar — ssenariy_yana().
 ('yana', dict(nom='Яна', nomr='Ещё', qadam=[
  dict(s='yn', t='hamma', a='look',
       c='Иловадаги қолган ҳамма нарса шу ерда: аккаунт, тил, созламалар, йўриқнома ва фикр юбориш',
       r='Здесь всё остальное: аккаунт, язык, настройки, справка и отзыв',
       v="«Yana» bo'limida ilovaning qolgan hamma narsasi turadi: akkauntingiz, til, sozlamalar, yo'riqnoma va fikr yuborish.",
       b=[('akkauntingiz', dict(t='tgk')), ('til,', dict(t='til')), ('sozlamalar', dict(t='soz')), ("yo'riqnoma", dict(t='yor')), ('fikr yuborish', dict(t='fikr'))]),
  dict(s='yn', t='tgk', a='look',
       c='«Telegram орқали кириш» — натижалар аккаунтда сақланади ва телефон алмашса ҳам қолади',
       r='«Войти через Telegram» — результаты сохранятся в аккаунте и не пропадут при смене телефона',
       v="Eng tepada akkaunt. «Telegram orqali kirish»ni bossangiz, Telegram ochiladi: u yerda tasdiqlab, shu sahifaga qaytasiz. "
         "Shundan keyin natijalaringiz akkauntingizda saqlanadi, telefonni almashtirsangiz ham yo'qolmaydi. "
         "Ilovani Telegram ichida ochgan bo'lsangiz, siz allaqachon kirgansiz.",
       b=[('bossangiz', dict(t='tgk', a='tap', go='ynt')), ('u yerda tasdiqlab', dict(s='ynt', t='xb')), ('natijalaringiz', dict(s='ynk', t='hr'))]),
  dict(s='ynk', t='hn', a='look',
       c='Киргач — исмингиз: босиб ўзгартирасиз. Бу исм рейтингда бошқаларга кўринади',
       r='После входа — ваше имя: нажмите, чтобы изменить. Его видят другие в рейтинге',
       v="Kirganingizdan keyin shu yerda ismingiz turadi. Uni bosib o'zgartirasiz. Bu ism reytingda boshqalarga ko'rinadi.",
       b=[('Uni bosib', dict(t='hn', a='tap', go='ynk2')), ('reytingda', dict(s='ynk', t='nrey'))]),
  dict(s='ynk', t='til', a='look',
       c='«Тил» — ўзбекча ёки русча. Русча режимда 1-китоб дарслари бор, натижалари алоҳида',
       r='«Язык» — узбекский или русский. В русском режиме — уроки 1-й книги, результаты отдельные',
       v="«Til» qatorida ilova tilini tanlaysiz: o'zbekcha yoki ruscha. Ruscha rejimda hozircha birinchi kitob darslari bor, natijalari ham alohida yuritiladi.",
       b=[("o'zbekcha yoki", dict(t='tuz', f='til')), ('ruscha.', dict(t='tru', f='til')), ('Ruscha rejimda', dict(t='til'))]),
  dict(s='ynk', t='soz', a='tap', go='yns',
       c='«Созламалар»: «Кўриниш» — ёруғ ёки тунги; арабча ёзув катталиги; ҳаракатлар ва таржима',
       r='«Настройки»: «Вид» — светлая или тёмная тема; размер арабского шрифта; огласовки и перевод',
       v="«Sozlamalar»da ilovani o'zingizga moslaysiz. «Ko'rinish»da yorug' yoki tungi rangni tanlaysiz. "
         "«O'qish» bo'limida arabcha yozuv kattaligini o'zgartirasiz, dars matni harakatlar va tarjima bilan ochilishini ham shu yerda yoqasiz.",
       b=[("«Ko'rinish»da", dict(s='yns', t='kor')), ('yozuv kattaligini', dict(s='yns', t='yoz')), ('harakatlar va tarjima', dict(s='yns', t='ht'))]),
  dict(s='yns2', t='tez', a='look',
       c='Ўқиш тезлиги, ўзбекча таржима овози, «Офлайн сақлаш», имтиҳондаги товуш ва тебраниш',
       r='Скорость чтения, «Сохранять офлайн», звук и вибрация на экзамене',
       v="«Eshitish» bo'limida o'qish tezligi va o'zbekcha tarjima ovozi turadi. «Oflayn saqlash» yoqiq bo'lsa, tinglagan darsingiz ovozi telefonda qoladi. "
         "Pastroqda imtihondagi tovush va tebranishni o'chirsa bo'ladi.",   # 30.11.2026: «Эркин режим» gapi olib tashlandi — sozlamaning o'zi ham olib tashlandi (docs/texnik/16-sozlamalar.md); ovoz — o'sha bo'lakning oxiri kesilgan
       b=[("o'zbekcha tarjima ovozi", dict(t='uzo')), ('«Oflayn saqlash»', dict(t='ofl')), ('tovush va tebranishni', dict(t='tov'))]),
  dict(s='yns3', t='bz', a='look',
       c='«Натижаларни тозалаш» — 30 кун ичида қайтарилади. «Аккаунтни ўчириш» — қайтарилмайди',
       r='Результаты сохраняются сами. «Очистить результаты» — вернёте за 30 дней, «Удалить аккаунт» — нет',
       v="Eng pastda natijalaringiz. Ular serverga o'zi saqlanib boradi. «Natijalarni tozalash» hamma natijani o'chiradi, lekin o'ttiz kun ichida qaytarib olsa bo'ladi. "
         "«Akkauntni o'chirish» esa hammasini butunlay o'chiradi, uni qaytarib bo'lmaydi.",
       b=[('«Natijalarni tozalash»', dict(t='del', a='tap', go='ynd')), ("o'ttiz kun", dict(s='ynd', t='p')), ("«Akkauntni o'chirish»", dict(s='yns3', t='hdel'))]),
  dict(s='ynadd', t='yor', a='look',
       c='«Йўриқнома» — ҳамма кўрсатмалар. «Фикр юбориш» — хато ёки таклиф. «Бош экранга қўшиш»',
       r='«Справка» — скоро. «Отправить отзыв» — ошибки и идеи. «Добавить на главный экран». ⓘ — показ',
       v="«Yo'riqnoma»da hamma ko'rsatma va videolar bir joyda turadi. Xato topsangiz yoki taklifingiz bo'lsa, «Fikr yuborish» orqali Telegramda yozing. "
         "«Bosh ekranga qo'shish» chiqsa, uni bosing: ilova telefoningiz ekranidan oddiy ilovadek ochiladi. Bu ko'rsatma esa tepadagi «i» belgisida.",
       b=[('«Fikr yuborish»', dict(t='fikr')), ("«Bosh ekranga qo'shish»", dict(t='add')), ('tepadagi «i»', dict(t='yi', z=1.6))]),
 ])),
]

# ---------------------------------------------------------------- ilovani bosib chiqish
RECT = """(q) => {
  const hammasi = q[0] === '*';
  const els = (hammasi ? [...document.querySelectorAll(q.slice(1))] : [document.querySelector(q)]).filter(e => e && e.getBoundingClientRect().width > 0);
  if (!els.length) return null;
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  els.forEach(e => { const r = e.getBoundingClientRect(); x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
  return [x0 / innerWidth, y0 / innerHeight, (x1 - x0) / innerWidth, (y1 - y0) / innerHeight].map(v => Math.round(v * 1000) / 1000);
}"""
# kirish so'ralmaydi (KORISH), tasodif har safar bir xil (savollar tartibi o'zgarmasin)
BOSH = ("window.KORISH=true;(function(){var a=20261114;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);"
        "t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};})();")
# 08.12.2026: so'z kartasi variantli — ssenariy to'g'ri variantni bilishi kerak. Sahifa kodiga tegilmaydi: `Takror` o'rnatilayotganda yarat() o'raladi,
# har variant() natijasi window.__V da qoladi (i — to'g'ri variant raqami). Faqat shu brauzerda (rasm olishda).
BOSH += ("(function(){var T;try{Object.defineProperty(window,'Takror',{configurable:true,enumerable:true,get:function(){return T;},set:function(v){T=v;"
         "try{var y=v&&v.yarat;if(y&&!y.__q){v.yarat=function(){var E=y.apply(this,arguments),f=E&&E.variant;"
         "if(f)E.variant=function(){var V=f.apply(E,arguments);window.__V=V;return V;};var g=E&&E.tekshir;"
         "if(g)E.tekshir=function(){var x=g.apply(E,arguments);if(x&&x.V)window.__V=x.V;return x;};return E;};v.yarat.__q=1;}}catch(e){}}});}catch(e){}})();")   # tekshir — belgi tekshiruvi (08.12.2026 kech)


def kirish():
    """Sayt kirish kodi (26.11.2026, docs/texnik.md 22): sahifa ko'rinsin — tg.js dagi KX xeshi «kirish-ok» ga yoziladi (kodning o'zi emas)."""
    m = re.search(r"KX = '([0-9a-f]+)'", open('tg.js', encoding='utf-8').read())
    return "try{localStorage.setItem('kirish-ok','%s')}catch(e){}" % m.group(1) if m else ''


def sahifa(br, tema, til, yol='{"d":{"1":{"b":90}}}', ls=None):
    ctx = br.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2, color_scheme=tema)
    # 1-dars o'tilgan (80%+): 25.11.2026 dan dars so'zlari va savollari «Машқ»ga faqat shundan keyin tushadi — aks holda «Сўз охири?» chiqmaydi
    yk = ('ru-' if til == 'ru' else '') + 'yol'
    ctx.add_init_script(BOSH + kirish() + "try{if(!localStorage.getItem('%s'))localStorage.setItem('%s','%s')}catch(e){}" % (yk, yk, yol) + ("try{localStorage.setItem('til','ru')}catch(e){}" if til == 'ru' else '') +
                        ''.join("try{localStorage.setItem(%s,%s)}catch(e){}" % (json.dumps(('ru-' if til == 'ru' else '') + k), json.dumps(v)) for k, v in (ls or {}).items()))
    ctx.route('**/api/**', lambda r: r.abort())
    return ctx.new_page()


# 08.12.2026: so'z kartasidagi to'g'ri variant — window.__V (BOSH dagi o'ram) bo'yicha; harf turi kartasida (variant() dan o'tmaydi) __V yo'q —
# birinchi variant bosiladi (xato bo'lsa so'z keyinroq qayta so'raladi; 1-dars so'zlarida bunday karta chiqmaydi).
TOGRI_BELGI = """() => { const bs = [...document.querySelectorAll('#tqv button')], V = window.__V;
  if (!V || !V.ops || V.ops.length !== bs.length || !bs[V.i]) return false; bs[V.i].setAttribute('data-qol', 'to'); return true; }"""
TOGRI_BOS = """() => { const bs = [...document.querySelectorAll('#tqv button')], V = window.__V; window.__V = null;
  if (!bs.length || bs[0].disabled) return false;
  (V && V.ops && V.ops.length === bs.length && bs[V.i] ? bs[V.i] : bs[0]).click(); return true; }"""


def takror_ochish(pg, U):
    pg.goto(U + 'takror.html'); pg.wait_for_selector('#go'); pg.wait_for_timeout(1200)
    pg.evaluate('scrollTo(0,0)')


def bos(pg, q, kut=2500):
    """Bosadi; karta almashayotgan paytda (element «not stable» / DOMdan chiqdi) — o'tkazib yuboradi, sikl keyin qayta urinadi."""
    try: pg.click(q, timeout=kut); return True
    except Exception: return False


# 30.11.2026: «Эъроб» savoliga javob — to'g'risi (harakat savolida — so'zning o'z harakati, turli savolda — o.ok) yoki atay xato;
# belgi berilsa — bosilmaydi, faqat data-qol=<belgi> qo'yiladi (nishon uchun)
JAVOB = """(t) => { const q = QZ[qi]; if (!q || q.ch != null) return null;
  let i; if (q.t) i = q.o.findIndex(x => x.ok); else { const v = get(q.l + '-' + q.w).v; i = q.o.findIndex(x => x.w == v); }
  const j = t ? i : q.o.findIndex((x, k) => k != i);
  const b = document.querySelector('.qo button[data-x="' + j + '"]') || document.querySelector('.qs [data-x="' + j + '"]');
  if (!b) return null; b.setAttribute('data-qol-j', '1'); return true; }"""


def javob(pg, togri, belgi=None):
    assert pg.evaluate(JAVOB, togri), '«Эъроб»: javob tugmasi topilmadi'
    if belgi: pg.evaluate("(b) => { const e = document.querySelector('[data-qol-j]'); e.removeAttribute('data-qol-j'); e.setAttribute('data-qol', b); }", belgi); return
    pg.click('[data-qol-j]'); pg.wait_for_timeout(350)


def oxirigacha(pg, tugash):
    """«Эъроб» savollarini to'g'ri yechib boradi — `tugash` selektori chiqquncha."""
    for _ in range(120):
        if pg.query_selector(tugash): return
        b = pg.query_selector('#qb:not(.hide) button')
        if b: b.click(); pg.wait_for_timeout(350); continue
        javob(pg, True)
    raise AssertionError('«Эъроб»: %s chiqmadi' % tugash)


def ssenariy(br, U, tema, ish, til):
    pg = sahifa(br, tema, til); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))

    def ol(nom, nishon, kut=700):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)

    pg.goto(U + 'yol.html'); pg.wait_for_selector('.q-nav'); pg.wait_for_timeout(1200)
    ol('bosh', {'mashq': '.q-nav a[href$="takror.html"]', 'nav': '.q-nav', 'boshla': '.y-b'})
    takror_ochish(pg, U)
    ol('mashq', {'go': '#go', 'band': '*.mq-h', 'lugat': '.mq-bs', 'gr': '*.mq-gr', 'badge': '.q-nav a[href$="takror.html"] .i b'})      # 26.11.2026: bitta «Бугунги машқ» (23.11 dagi «Ўрганиш» / «Такрор» birlashdi)
    pg.click('#go')
    # 08.12.2026: variantli karta. 1-so'z — to'g'ri variant bosiladi («javob»: yashil, karta aylangan; to'g'ridan keyin 1,5 s da o'zi o'tib
    # ketmasin — shu vaqtga qo'yilgan taymer rasm olinguncha ushlab turiladi), 2-so'z — «Билмадим» («bilm»), qolgani — to'g'ri variant.
    pg.wait_for_selector('#tqv button')
    assert pg.evaluate(TOGRI_BELGI), '«Бугунги машқ»: to`g`ri variant topilmadi (window.__V yo`q)'
    ol('savol', {'soz': '.tq-c', 'vo': '#tqv', 'to': '#tqv [data-qol=to]', 'bm': '#bm', 'gr': '.tq-gr'})
    pg.evaluate("window.__st=window.setTimeout;window.setTimeout=function(f,ms){if(ms===1500||ms===1000)return 0;return window.__st.apply(window,arguments);}")
    pg.click('#tqv [data-qol=to]'); pg.wait_for_selector('#tqv button.ok')
    assert pg.evaluate("document.querySelector('#tqv [data-qol=to]').classList.contains('ok')"), '«Бугунги машқ»: bosilgan variant to`g`ri emas'
    ol('javob', {'mano': '*#kk .tq-sl .tq-2 > div', 'ok': '#tqv button.ok', 'vo': '#tqv', 'soz': '.tq-c', 'kn': '#kn'}, 1700)   # 1,45 s — «+10» uchib ketguncha
    pg.evaluate("window.setTimeout=window.__st")
    pg.click('#kn'); pg.wait_for_selector('#tqv button:not([disabled])')
    ol('savol2', {'soz': '.tq-c', 'vo': '#tqv', 'bm': '#bm'})
    pg.click('#bm'); pg.wait_for_selector('#tqv button.ok')
    ol('bilm', {'mano': '*#kk .tq-sl .tq-2 > div', 'ok': '#tqv button.ok', 'vo': '#tqv', 'kn': '#kn'}, 1100)
    pg.click('#kn')
    # mashg'ulot oxirigacha — har kartada to'g'ri variant («Билмадим» bosilgan so'z oxirida qayta so'raladi — u ham to'g'ri topiladi)
    for _ in range(900):
        pg.wait_for_timeout(110)
        if pg.query_selector('#kn'): bos(pg, '#kn'); continue
        if pg.query_selector('#tqv button:not([disabled])'):
            if not pg.evaluate(TOGRI_BOS): pg.wait_for_timeout(150)
            continue
        if pg.query_selector('#go') or pg.query_selector('.mq-h'): break
    pg.wait_for_timeout(700); pg.evaluate('scrollTo(0,0)')
    ol('tamom', {'band': '.mq-h', 'lugat': '.mq-bs'})
    pg.click('.mq-bs'); pg.wait_for_timeout(1000)
    # 27.11.2026 (zarblar): avval ✓ dan oldingi ekran; سَلَامٌ (shakli yo'q) qatori belgilanadi — ✓ uning ustida bosiladi
    assert pg.evaluate("""() => { const r = [...document.querySelectorAll('.lg-r')].find(e => e.textContent.includes('سَلَام'));
        if (!r) return false; r.setAttribute('data-qol', 's'); return true; }"""), 'Луғат: سَلَامٌ topilmadi'
    pg.evaluate('scrollTo(0,0)')
    ol('lugat', {'sonlar': '*.lg-hb', 'sx': '.lg-l .lg-r .lg-p', 'ab': '.lg-l .lg-r .lg-ab', 'bm': '.lg-l .lg-r .lg-bm', 'row': '.lg-l .lg-r',
                 'soz': '*.lg-l:first-of-type .lg-r:nth-child(-n+2) .lg-a', 'row2': '*.lg-l:first-of-type .lg-r:nth-child(-n+2)',
                 'mn': '.lg-l .lg-r .lg-mn', 'a1': '.lg-l .lg-r .lg-a', 'absal': '[data-qol=s] .lg-ab', 'rowsal': '[data-qol=s]'})
    # 08.12.2026 kech: ✓ → belgi tekshiruvi savoli (takror.html «BELGI TEKSHIRUVI») → to'g'ri variant → ro'yxat, pastda bildirishnoma (4 s)
    pg.click('[data-qol=s] .lg-ab'); pg.wait_for_selector('#tqv button')
    assert pg.evaluate(TOGRI_BELGI), 'Луғат: belgi tekshiruvida to`g`ri variant topilmadi'
    ol('lugattk', {'soz': '.tq-c', 'vo': '#tqv', 'to': '#tqv [data-qol=to]', 'gr': '.tq-gr'})
    pg.evaluate("window.__st=window.setTimeout;window.setTimeout=function(f,ms){if(ms===1500||ms===1000)return 0;return window.__st.apply(window,arguments);}")
    pg.click('#tqv [data-qol=to]'); pg.wait_for_selector('#tqv button.ok')
    assert pg.evaluate("document.querySelector('#tqv [data-qol=to]').classList.contains('ok')"), 'Луғат: belgi tekshiruvida bosilgan variant to`g`ri emas'
    ol('lugattko', {'ok': '#tqv button.ok', 'vo': '#tqv', 'soz': '.tq-c', 'mano': '*#kk .tq-sl .tq-2 > div'}, 1200)
    pg.evaluate("window.setTimeout=window.__st")
    pg.click('#kn'); pg.wait_for_selector('#lts:not([hidden])')
    ol('lugatab', {'ts': '#lts', 'bm': '.lg-l .lg-r .lg-bm', 'row': '.lg-l .lg-r', 'hbg': '.lg-hb[data-h="g"]'}, 600)
    pg.wait_for_timeout(4300)
    # yana bir so'z ✓ → savolda to'g'ri javob (keyingi ekranlarda «Биламан» sonlari uchun; 28.12.2026 gacha bu yerda «Текшириш» qatori ham olinardi)
    pg.evaluate('scrollTo(0,0)'); pg.locator('.lg-l .lg-r .lg-ab').nth(1).click(); pg.wait_for_selector('#tqv button')   # «Биламан»dagi so'zda bu tugma yo'q (31.12.2026); nth(1): 1-qator — mashqda «Билмадим» bosilgan so'z (bugun xato bo'lgan so'zga savol chiqmaydi; ro'yxat tartibi 22.12.2026 dan qotadi)
    assert pg.evaluate(TOGRI_BOS), 'Луғат: belgi tekshiruvida to`g`ri variant topilmadi (2-so`z)'
    pg.wait_for_selector('#kn'); pg.click('#kn'); pg.wait_for_timeout(4300); pg.evaluate('scrollTo(0,0)')
    ol('lugat2', {'sonlar': '*.lg-hb', 'q': '#lq', 'tur': '.lg-ch', 'fel': '.lg-ch button[data-t="f"]', 'hbo': '.lg-hb[data-h="o"]'})
    pg.fill('#lq', 'درس'); pg.wait_for_timeout(500); pg.evaluate('scrollTo(0,0)')   # arabcha qidiruv (ikkala tilda bir xil topadi)
    ol('lugatq', {'q': '#lq', 'tur': '.lg-ch', 'row': '.lg-l .lg-r'})
    pg.fill('#lq', ''); pg.wait_for_timeout(500)
    pg.click('.lg-ch button[data-t="f"]'); pg.evaluate('scrollTo(0,0)')
    ol('lugatf', {'fel': '.lg-ch button[data-t="f"]', 'row': '.lg-l .lg-r', 'ar': '.lg-l .lg-r .lg-a', 'mn': '.lg-l .lg-r .lg-mn'})
    pg.click('.lg-ch button[data-t=""]'); pg.click('.lg-hb[data-h="o"]'); pg.evaluate('scrollTo(0,0)')
    ol('lugato', {'sonlar': '*.lg-hb', 'sg': '.lg-sg', 'hbo': '.lg-hb[data-h="o"]', 'hbg': '.lg-hb[data-h="g"]'})
    pg.click('.lg-hb[data-h="g"]'); pg.evaluate('scrollTo(0,0)')
    ol('lugatg', {'sg': '.lg-sg', 'kd': '.lg-l .lg-r .lg-kd', 'row': '.lg-l .lg-r'})
    # dars sahifasi (eng oxirida — takror holatiga ta'sir qilmasin): birinchi kirishdagi tur yopiladi
    pg.goto(U + TIL[til]['dars']); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2500)
    if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(500)
    ol('dars', {'tmashq': '#t3', 'tabs': '.tabs', 'matn': '*#tx > .ln:nth-child(-n+3)', 'pley': 'button.pb'})
    pg.click('#t3')
    # 30.11.2026: «Эъроб» mavzusi — 1-dars bo'limli yo'li (savol.js kirishli dars): savol → to'g'ri javob → izoh → xato → «Асосий тугади ✓»
    # → «Мустаҳкамлаш» → sahifadan chiqib qayta kirish (davom so'rovi) → natija; keyin bosh sahifadagi «Боб якуни» varag'i
    pg.wait_for_selector('#qkz'); javob(pg, True, 'to')
    ol('dmashq', {'qkz': '#qkz', 'asos': '.qkb:nth-child(1)', 'must': '.qkb:nth-child(2)', 'chuq': '.qkb:nth-child(3)', 'qkm': '.qkm',
                  'qs': '.qs', 'qt': '.qs .qt', 'qo': '.qo', 'to': '[data-qol=to]', 'qkc': '.qkc'}, 1200)
    javob(pg, True)
    ol('e2', {'qf': '#qf', 'res': '.res', 'qam': '*#qf .qam, #qf .xul', 'qex': '.qex', 'kei': '#qb button'})
    pg.click('.qex'); pg.evaluate("document.getElementById('qb').scrollIntoView({block:'end'})")
    ol('e3', {'iz': '.qex + div', 'kei': '#qb button'})
    pg.click('#qb button'); pg.wait_for_timeout(400); javob(pg, False); pg.evaluate('scrollTo(0,0)')
    ol('exato', {'qf': '#qf', 'res': '.res', 'ok': '.ok', 'qkz': '#qkz', 'asos': '.qkb:nth-child(1)'})
    oxirigacha(pg, '.nh[data-kart=asos]')                            # «Асосий» oxirigacha (xato savol darhol qayta so'raladi)
    ol('easos', {'kd': '.nh h3', 'dv': '.na .nb.pr'}, 1200)
    pg.click('.na .nb.pr'); pg.wait_for_timeout(600); javob(pg, True)
    pg.goto(U + TIL[til]['dars']); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2000); pg.click('#t3')
    ol('edavom', {'qbox': '.qbox', 'qb': '.qbox .na'}, 1000)
    pg.click('.qbox .na .nb.pr'); pg.wait_for_timeout(600)
    oxirigacha(pg, '.qkn2')                           # natija: «Кейинги дарс →»
    ol('enat', {'sc': '.nh p', 'nl': '.nl', 'kd': '.qkn2'}, 3200)   # tepadagi «… тугади ✓» bildirishnomasi o'tib ketsin
    # 29.12.2026: xato bosilsa — darsning o'sha joyi (tg.js DarsJoy): «Такрорлаш»da bitta savol (3-1, خَالِدٌ) doim xato → «1 та хато қолди» → bosiladi
    pg.click('.nt button'); pg.wait_for_timeout(500)
    for _ in range(140):
        if pg.query_selector('.nx'): break
        b = pg.query_selector('#qb:not(.hide) button')
        if b: b.click(); pg.wait_for_timeout(300); continue
        javob(pg, pg.evaluate("() => { const q = QZ[qi]; return !(!q.t && q.l === 3 && q.w === 1); }"))
    pg.evaluate('scrollTo(0,0)'); pg.evaluate("document.querySelector('.nx').scrollIntoView({block:'center'})")
    ol('exr', {'nx': '.nx > div'}, 3200)
    pg.click('.nx > div'); pg.wait_for_selector('.dj-r.ok', timeout=15000); pg.wait_for_timeout(1900)
    fr = [f for f in pg.frames if 'joy=' in f.url][0]
    q = fr.evaluate("() => { const r = document.querySelector('.joy-ln').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }")   # ramka ichidagi gap — tashqi sahifaga belgi
    pg.evaluate("(q) => { const f = document.querySelector('.dj-r iframe').getBoundingClientRect(), d = document.createElement('div'); d.id = 'qol-ln'; d.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (f.left + q[0]) + 'px;top:' + (f.top + q[1]) + 'px;width:' + q[2] + 'px;height:' + q[3] + 'px'; document.body.appendChild(d); }", q)
    ol('ejoy', {'ln': '#qol-ln'}, 300)
    pg.goto(U + 'yol.html'); pg.wait_for_selector('.q-nav'); pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('.y-li[data-i^=y]').scrollIntoView({block:'center'})")
    ol('ybosh', {'yli': '.y-li[data-i^=y]'}, 600)
    pg.click('.y-li[data-i^=y]'); pg.wait_for_timeout(900)
    assert pg.evaluate("""() => { const sh = document.getElementById('sh'); if (!sh) return false;
        let e = [...sh.querySelectorAll('*')].filter(x => /80%/.test(x.textContent) && x.getBoundingClientRect().width > 0).pop();
        while (e && e.parentElement && e.parentElement !== sh && e.getBoundingClientRect().height < 250) e = e.parentElement;
        if (!e) return false; e.setAttribute('data-qol', 'ys'); return true; }"""), 'Боб якуни varag`i topilmadi'
    ol('yak', {'ys': '[data-qol=ys]'}, 300)
    pg.context.close()
    assert not xato, '%s: sahifa xatosi: %s' % (til, xato)
    return R


# 30.11.2026: «Дарс матни» ko'rsatmasi (`matn`) — 1-dars «Матн» yorlig'i, alohida toza kontekstda (tugmalar holati fe-pref boshqa ekranlarga
# o'tmasin). 4-gap (#tx > .ln:nth-child(4)) — mubtado / xabar, 3-gap — mahzuf كَائِنٌ. Ekranlar tartibi — ovoz tartibida.
L3, L4 = '#tx > .ln:nth-child(3)', '#tx > .ln:nth-child(4)'
BELGI = """([id, r]) => { let e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; document.body.appendChild(e); }
  e.style.cssText = 'position:fixed;pointer-events:none;left:' + r[0] + 'px;top:' + r[1] + 'px;width:' + r[2] + 'px;height:' + r[3] + 'px'; return true; }"""


def ssenariy_matn(br, U, tema, ish, til):
    pg = sahifa(br, tema, til); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))

    def ol(nom, nishon, kut=600):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)

    def w4b():                                           # 4-gapning 2-so'zi (xabar); «Таркиб» so'zlarni qayta chizadi — har safar belgilanadi
        assert pg.evaluate("(q) => { const w = document.querySelectorAll(q + ' .ws span[data-i]')[1]; if (w) w.setAttribute('data-qol', 'w4b'); return !!w; }", L4)

    def markaz(q): pg.evaluate("(q) => document.querySelector(q).scrollIntoView({block:'center'})", q); pg.wait_for_timeout(350)

    def belgi(nom, js):                                   # ko'rinmas to'rtburchak (bo'sh joy, yorliqlar) — nishon uchun
        r = pg.evaluate(js); assert r, 'belgi «%s» topilmadi' % nom
        pg.evaluate(BELGI, ['qol-' + nom, r]); return '#qol-' + nom

    pg.goto(U + TIL[til]['dars']); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2500)
    if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(400)
    ol('mbosh', {'t1': '#t1', 'lq': '.dh .lq' if pg.query_selector('.dh .lq') else '.dh .q', 'q': '.dh .q'})   # ruschada 🎧 (Eshitish) yo'q
    pg.click('.dh .q'); ol('mpop', {'hp': '.hpop', 'kor': '.hpop [data-matn-qol]'}, 500)
    pg.mouse.click(5, 300); pg.wait_for_timeout(300)
    uz = '.pbar .uzb' if pg.query_selector('.pbar .uzb') else '.pbar .uzb0'        # ruschada «ЎЗ» yo'q — bo'sh joyi
    K = {'kart': L4 + ' .ck', 'ar4': L4 + ' .r1', 'tr4': L4 + ' .tr', 'tgl': '.tgbar', 'tgk': '.tgbar', 'tg': '#tg', 'tt': '#tt', 'bl': '#bl'}
    markaz(L4); ol('m0', K)
    pg.click('#tg'); markaz(L4); ol('mh', K)
    pg.click('#tt'); markaz(L4); ol('mht', K)
    pg.click('#tt'); pg.click(L4 + ' .tr .ts'); markaz(L4)
    P = {'pbar': '.pbar', 'pb': 'button.pb', 'pq': '*.pbar .pqs', 'uz': uz, 'pl4': L4 + ' .t3pl', 'plk4': '*%s .t3pl, %s .ck' % (L4, L4), 'w4': L4 + ' .ws span[data-i]'}
    ol('mhr', dict(K, **P))
    pg.click(L4 + ' .ws span[data-i]')
    ol('mw', {'tsw': L4 + ' .ts.on', 'pb': 'button.pb', 'pbar': '.pbar', 'kart': L4 + ' .ck'})
    # «Ҳозирги жой»: o'qish holati qo'lda (audio avtomat brauzerda kerakli joyda to'xtamaydi) — 2-gapning birinchi so'zi o'qilmoqda
    L2 = '#tx > .ln:nth-child(2)'
    pg.mouse.click(5, 300); pg.wait_for_timeout(300)
    pg.evaluate("(q) => { document.querySelectorAll('.ws span.on,.ts.on').forEach(e => e.classList.remove('on')); document.querySelector('#tx').classList.add('apl');"
                " document.querySelector(q + ' .ws span[data-i]').classList.add('pl'); }", L2)
    markaz(L2); ol('mnb0', {'plw': '#tx .ws span.pl', 'plk': L2 + ' .ck'})
    markaz('#tx > .ln:nth-child(7)')
    pg.evaluate("""() => { const nb = document.querySelector('.t3now'), e = document.querySelector('#tx .ws span.pl'), r = e.getBoundingClientRect();
        nb.textContent = (r.bottom < 100 ? '↑' : '↓') + ' Ҳозирги жой'; nb.classList.remove = function () {}; nb.classList.add('on'); }""")
    ol('mnb', {'nb': '.t3now'}, 700)
    pg.evaluate("() => { const nb = document.querySelector('.t3now'); delete nb.classList.remove; DOMTokenList.prototype.remove.call(nb.classList, 'on');"
                " document.querySelector('#tx').classList.remove('apl'); document.querySelectorAll('.pl').forEach(e => e.classList.remove('pl')); }")
    # «Таркиб»
    pg.click('#bl'); pg.wait_for_timeout(700); markaz(L4); w4b()
    T = {'lg': '#lg .lg-z', 'ws34': '*%s .ws, %s .ws' % (L3, L4), 'w4': L4 + ' .ws span[data-i]', 'w4b': '[data-qol=w4b]',
         'kart': L4 + ' .ck', 'kart3': L3 + ' .ck', 'hz': L3 + ' .t3h', 'nq4': L4 + ' .nq-h', 'fgt4': L4 + ' .nq-h .fgt', 'tgk': '.tgbar', 'bl': '#bl'}
    ol('mk', T)
    pg.click('#lg .lg-z'); ol('mlg', {'sh': '.t3sh'}, 700)
    pg.click('.t3sh .x'); pg.wait_for_timeout(400); markaz(L4)
    pg.click(L4 + ' .ws span[data-i]'); pg.wait_for_timeout(500)
    bosh = belgi('bosh', """() => { const t = [...document.querySelectorAll('%s .ts')].pop().getBoundingClientRect(), k = document.querySelector('%s .ck').getBoundingClientRect();
        if (!t.width) {   /* 23.12.2026: «Таркиб»da gap tarjimasi yo'q (o'zbekcha) — arabcha qatorning chap tomonidagi bo'sh joy */
          const ws = document.querySelector('%s .ws'), R = [...ws.querySelectorAll('span[data-i]')].map(e => e.getBoundingClientRect()), l = Math.min(...R.map(q => q.left)), x = k.left + 12, w = l - 12 - x;
          return w > 30 ? [x, Math.min(...R.map(q => q.top)), w, 34] : null; }
        const x = t.right + 14, w = k.right - 18 - x; if (w > 44) return [x, t.top, w, t.height];
        const a = document.querySelector('%s').getBoundingClientRect(), c = document.querySelector('#tx > .ln:nth-child(5)').getBoundingClientRect();   /* ruscha: tarjima qatori to'la — kartalar orasi */
        return c.top - a.bottom >= 8 ? [a.left + 40, a.bottom, a.width - 80, c.top - a.bottom] : null; }""" % (L4, L4, L4, L4))
    ol('mkw', {'fr': '*' + L4 + ' .t3f', 'lab': '*#tx > .t3c', 'bosh': bosh, 'kart': L4 + ' .ck'})
    b = R['mkw']['bosh']; pg.mouse.click((b[0] + b[2] / 2) * W, (b[1] + b[3] / 2) * H); pg.wait_for_timeout(400)
    assert not pg.query_selector(L4 + ' .t3f'), 'bo`sh joy bosilganda belgi ketmadi'
    w4b(); e = pg.query_selector('[data-qol=w4b]').bounding_box()
    pg.mouse.move(e['x'] + e['width'] / 2, e['y'] + e['height'] / 2); pg.mouse.down(); pg.wait_for_timeout(900); pg.mouse.up()
    ol('mzo', {'ztk': '*.zo-tkh, .zo-uz', 'znv': '*.zo-nv', 'zw': '.zo-hd'}, 800)
    pg.click('.zo-cl'); pg.wait_for_timeout(500); markaz(L4)
    pg.click(L4 + ' .nq-h'); pg.wait_for_timeout(400)
    ol('mq1', {'nqb4': L4 + ' .nqb', 'r1': L4 + ' .nq-r .nq-m'})
    pg.click(L4 + ' .nq-r .nq-m'); pg.wait_for_timeout(400)
    ol('mq2', {'ws4': L4 + ' .ws', 'nqk': '*' + L4 + ' .nq-k', 'q2k': '*%s .ws, %s .nq-k' % (L4, L4)})
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (matn): %s' % (til, xato)
    return R


# 30.11.2026: «Бош саҳифа» ko'rsatmasi (`bosh`) — alohida toza kontekstda: 1- va 2-dars o'tilgan (qatorda «100% ✓»), 3-dars — navbatdagi
# (oltin hoshiya, «Давом этиш · 3-дарс»). Dars sahifasi va kitob almashtirish — oxirida (bosh sahifa holatiga ta'sir qilmasin).
S1, S2 = 'section.y-lsb:nth-of-type(1)', 'section.y-lsb:nth-of-type(2)'


def ssenariy_bosh(br, U, tema, ish, til):
    pg = sahifa(br, tema, til, yol='{"d":{"1":{"b":100,"s":100},"2":{"b":100,"s":100}}}'); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))

    def ol(nom, nishon, kut=600):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)

    def bosh():
        pg.goto(U + 'yol.html'); pg.wait_for_selector('.q-nav'); pg.wait_for_selector('.y-li.hz'); pg.wait_for_timeout(1500); pg.evaluate('scrollTo(0,0)')

    def tinch():                                          # silliq siljish tugaguncha
        y = -1
        for _ in range(40):
            y2 = pg.evaluate('scrollY')
            if y2 == y: return
            y = y2; pg.wait_for_timeout(150)

    bosh()
    assert pg.get_attribute('.y-li.hz', 'data-i') == 'd3', 'bosh: navbatdagi dars 3 emas'
    N = {n: '.q-nav a[href$="%s.html"]' % f for n, f in (('nbosh', 'yol'), ('nmashq', 'takror'), ('nrey', 'reyting'), ('ngram', 'qoidalar'), ('nyana', 'yana'))}
    ol('bbosh', dict(N, nav='.q-nav', bb='#bb', bi='.y-bi', yol=S1 + ' .y-pn', bk=S1 + ' .y-bk', bks=S1 + ' .y-bk small',
                     bkn='*%s .y-bk b, %s .y-bk .uz' % (S1, S1), sg=S1 + ' .y-sg', li1=S1 + ' .y-li[data-i=d1]', ok1=S1 + ' .y-li[data-i=d1] em.ok',
                     li3='.y-li.hz', lik='*' + ', '.join('%s .y-li[data-i=d%d]' % (S1, n) for n in (4, 5, 6)), cta='.y-b'))
    pg.click(S1 + ' .y-bk')                              # boblar ro'yxati (tepadagi bob nomi ham shuni ochadi)
    ol('bboblar', {'bdp': '#bdp', 'bl2': '#bdp .y-bl[data-bj="1"]'}, 900)
    pg.click('#bdp .y-bl[data-bj="1"]'); pg.wait_for_timeout(500); tinch()
    ol('bbob2', {'bk': S2 + ' .y-bk', 'bb': '#bb'}, 500)
    pg.evaluate("document.querySelector('.y-li[data-i^=yk]').scrollIntoView({block:'center'})")
    ol('byak', {'yli': '.y-li[data-i^=yk]'})
    pg.click('.y-li[data-i^=yk]')
    ol('byakv', {'sb': '#sb', 'y80': '#sb .y-vh small', 'yiz': '#sb > p'}, 900)
    pg.click('#yp'); pg.wait_for_timeout(400)
    pg.evaluate("document.querySelector('.y-li[data-i^=yK]').scrollIntoView({block:'center'})")
    ol('boxir', {'kyak': '.y-li[data-i^=yK]', 'kn': '.y-kn'})
    pg.evaluate('scrollTo(0,0)'); pg.wait_for_timeout(300)
    pg.click('.y-li.hz'); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2500)   # 3-dars sahifasi
    if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(400)
    ol('bdars', {'dh': '.dh'})
    bosh()
    pg.click('.q-nav a[href$="yol.html"]')               # «Бош саҳифа» qayta bosildi — kitob tanlash oynasi
    ol('bkitob', {'sb': '#sb', 'k2': '.y-kc[data-ko="2"]'}, 1100)
    pg.click('.y-kc[data-ko="2"]'); pg.wait_for_timeout(900); pg.wait_for_selector('section.y-lsb')
    ol('bkitob2', {'bb': '#bb'}, 900)
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (bosh): %s' % (til, xato)
    return R


# 30.11.2026: «Эшитиш» ko'rsatmasi (`esh`) — tinglash.html, faqat o'zbekcha. O'qish holati qo'lda qo'yiladi (avtomat brauzerda audio kerakli
# joyda to'xtamaydi): show(j) — gap va tarjima, chiziq va vaqt — hisoblab, tugma belgisi — «to'xtatish». 1-dars: Матн 1-gap, Луғат 3-so'z,
# Таркиб — birinchi so'z e'robi; qatorda 10-dars bosiladi; sozlamalar varag'i — «Таржима» yoqiq va o'chiq.
HOLAT = """([k, v, ijro]) => { let j = -1; M.forEach((x, i) => { if (j < 0 && x[1] === k && String(x[0]) === String(v)) j = i; });
  if (j < 0) return false; shown = -2; show(j);
  const t = M[j][2] + 0.4, d = A.duration || M[M.length - 1][3];
  $('rg').value = Math.round(t * 1000 / d); $('tc').textContent = fmt(t); $('td').textContent = fmt(d);
  $('ipl').innerHTML = ijro ? '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>' : '<path d="M8 5v14l11-7z"/>'; return true; }"""


def ssenariy_esh(br, U, tema, ish, til):
    pg = sahifa(br, tema, til); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))
    def ol(nom, nishon, kut=500):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)

    def holat(k, v, ijro=True): assert pg.evaluate(HOLAT, [k, v, ijro]), 'Эшитиш: bo`lak topilmadi: %s %s' % (k, v)

    pg.goto(U + 'tinglash.html?d=1'); pg.wait_for_selector('#sl .e-r')
    # 06.12.2026: bugun 23 daqiqa tinglangan — sarlavha yonida «+115 · 23 дақ.» (tg.js Ball.eshitBelgi, #bes; oxirgi qadam «bal ham» shuni ko'rsatadi)
    pg.evaluate("""() => { const k = 'takror-j', o = JSON.parse(localStorage.getItem(k) || '{"v":1,"j":[]}'), n = Date.now();
        (o.j = o.j || []).push(['xm', n - 3000000, 0, 5], ['xm', n - 2700000, 0, 5], ['xm', n - 2400000, 0, 5], ['xm', n - 2100000, 0, 5], ['xm', n - 600000, 0, 3]);
        localStorage.setItem(k, JSON.stringify(o)); }""")
    pg.reload(); pg.wait_for_selector('#sl .e-r'); pg.wait_for_timeout(1500)
    try: pg.wait_for_function('A.readyState >= 1', timeout=8000)
    except Exception: pass
    assert pg.evaluate("cm()") == 'l', 'Эшитиш: Матн yo`lagi emas'
    # 02.12.2026: yangi ko'rinish — dars qatori (#np) va «Дарслар» varag'i (#dsh), gaplar ro'yxati (#sl .e-r; o'qilayotgani .on), tezlik (#bsp) va takror (#brp)
    i3 = pg.evaluate("M.findIndex(x => x[1] === 'ar' && String(x[0]) === '3')")
    K = {'st': '#st', 'sa': '#sl .e-r.on .st-ar', 'su': '#sl .e-r.on .st-uz', 'np': '#np', 'md': '#md', 'mdl': '#md [data-v=l]', 'mdt': '#md [data-v=t]', 'bes': '#bes',
         'ctl': '*.pg, .ctl', 'bpl': '#bpl', 'bp': '#bp', 'bn': '#bn', 'bsp': '#bsp', 'brp': '#brp', 'rg': '.pg', 'bg': '#bg', 'bi': '#bi', 'r3': '#sl .e-r[data-i="%d"]' % i3}
    holat('ar', 1); ol('esh', K, 900)
    holat('uz', 1); ol('eshuz', {'st': '#st', 'su': '#sl .e-r.on .st-uz'}, 700)
    holat('ar', 3); ol('eshr', {'st': '#st', 'rg': '.pg', 'ctl': '*.pg, .ctl'}, 900)      # 3-gap bosilgan — o'sha gapdan o'qiydi
    holat('ar', 1)
    pg.click('#np'); pg.wait_for_selector('#dsh.on .e-dr')
    ol('eshd', {'dsh': '#dsh', 'dl': '#dl', 'dr': '#dl .e-dr[data-i="2"]'}, 700)             # «Дарслар»: kitob → bob → dars
    pg.evaluate("(function () { var d = document.getElementById('dl'), r = d.querySelector('.e-dr.tz'); d.scrollTop = r.offsetTop - d.clientHeight / 2; })()")
    ol('eshdt', {'dl': '#dl', 'tz': '#dl .e-dr.tz'}, 500)                                    # ovozi yo'q dars — xira, «Тез орада»
    pg.click('#dc'); pg.wait_for_timeout(500)
    pg.click('#md [data-v=t]'); pg.wait_for_timeout(500); holat('ar', '1-0.0')
    ol('esht', {'st': '#st', 'mdt': '#md [data-v=t]', 'md': '#md'})
    pg.click('#md [data-v=l]'); pg.wait_for_timeout(500); holat('ar', 1)
    pg.click('#bg')
    O = {'opts': '#opts', 'otr': '#opts .op:nth-of-type(2)', 'oloop': '#opts .op:nth-of-type(3)', 'onext': '#opts .op:nth-of-type(4)',
         'o2': '*#opts .op:nth-of-type(3), #opts .op:nth-of-type(4)'}
    ol('eshs', O, 700)
    pg.click('#oTr'); holat('ar', 1)                      # «Таржима» o'chiq — ro'yxatda tarjima yo'q
    assert pg.evaluate("getComputedStyle(document.querySelector('#sl .e-r.on .st-uz')).display") == 'none', 'Эшитиш: tarjima o`chmadi'
    ol('eshs2', O, 500)
    pg.click('#oTr'); pg.click('#oc'); pg.wait_for_timeout(300)
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (esh): %s' % (til, xato)
    return R


# 30.11.2026: «Дарс луғати» ko'rsatmasi (`dlug`) — darsning «Луғат» yorlig'i (shell.js). 1-dars: 1-so'z (muannas shakli), 3-so'z (ko'pligi, misol,
# «билмайман» belgisi), «МАТНДА» qutili birinchi so'z, «шу дарсда» belgili so'z, qidiruv; 10-dars: fe'l to'rt shaklda + to'q sariq harf (سَكَنَ … فِي);
# 2-dars — alohida kontekstda, 1-dars so'zlari «биламан» qilib (soz.a): «Ўрганиладиган сўзлар» / «Аввал ўрганилган».
def ssenariy_dlug(br, U, tema, ish, til):
    R = {}; xato = []; pref = TIL[til]['pref']; ru = til == 'ru'
    D = lambda n: U + ('ru%d.html' % n if ru else '%d.html' % n)
    G = lambda i: '#p2 .g[data-vi="%d"]' % i

    def ol(pg, nom, nishon, kut=500):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)

    def och(pg, n):
        pg.goto(D(n)); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2000)
        if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(300)
        pg.click('#t2'); pg.wait_for_selector('#p2 .g.la[data-vi] .bm'); pg.wait_for_timeout(1200)

    def markaz(pg, q): pg.evaluate("(q) => document.querySelector(q).scrollIntoView({block: 'center'})", q); pg.wait_for_timeout(350)

    pg = sahifa(br, tema, til); pg.on('pageerror', lambda e: xato.append(str(e)[:200]))
    och(pg, 1); pg.evaluate('scrollTo(0,0)')
    K = {'lq': '#p2 .lq .lqb', 'li': '#p2 .lq .lqi', 'rows': '*%s, %s, %s' % (G(0), G(1), G(2)), 'r1': G(0), 'r3': G(2), 'mn3': G(2) + ' .mn', 'ar3': G(2) + ' .vw',
         'j1': G(0) + ' .la-j', 'j3': G(2) + ' .la-j', 'bm3': G(2) + ' .bm'}
    ol(pg, 'dl', K)
    pg.click(G(2) + ' .bm'); assert pg.get_attribute(G(2) + ' .bm', 'aria-pressed') == 'true'
    ol(pg, 'dlb1', {'bm3': G(2) + ' .bm', 'r3': G(2)}, 400)
    pg.click(G(2) + ' .bm'); pg.wait_for_timeout(200)
    # «МАТНДА» qutisi: yozuvi 3-so'znikidan («МИСОЛ») boshqa bo'lgan birinchi so'z; «шу дарсда» — .la-hmt li so'z
    assert pg.evaluate("""(q) => { const m = (document.querySelector(q + ' .la-mt') || {}).textContent;
        const g = [...document.querySelectorAll('#p2 .g.la')].find(e => { const t = e.querySelector('.la-mt'); return t && t.textContent !== m && e.querySelector('.eb:not(.la-yo) .ar2 .la-g'); });
        const h = document.querySelector('#p2 .g.la .la-hmt'); if (!g || !h) return false;
        g.setAttribute('data-qol', 'mt'); h.closest('.g').setAttribute('data-qol', 'hm'); return true; }""", G(2)), 'dlug: «МАТНДА» yoki «шу дарсда» topilmadi'
    M = '#p2 [data-qol=mt]'; markaz(pg, M)
    gt = M + ' .eb:not(.la-yo) .ex .la-g'              # ruscha tarjimada yashil belgi yo'q (src/ru/dNN.json) — tarjima qatorining o'zi
    ol(pg, 'dlm', {'row': M, 'mt': M + ' .la-mt', 'eb': M + ' .eb:not(.la-yo)', 'ga': M + ' .eb:not(.la-yo) .ar2 .la-g', 'gt': gt if pg.query_selector(gt) else M + ' .eb:not(.la-yo) .ex'})
    Hq = '#p2 [data-qol=hm]'; markaz(pg, Hq)
    ol(pg, 'dlh', {'row': Hq, 'hm': Hq + ' .la-hm'})
    pg.evaluate('scrollTo(0,0)'); pg.fill('#p2 .lq input', 'урок' if ru else 'дарс'); pg.wait_for_timeout(500)
    assert pg.evaluate("document.querySelectorAll('#p2 .g.la:not(.lqh)').length") >= 1, 'dlug: qidiruv hech narsa topmadi'
    assert pg.evaluate("(q) => !document.querySelector(q).classList.contains('lqh')", G(2)), 'dlug: qidiruvda 3-so`z chiqmadi'
    ol(pg, 'dlq', {'lq': '#p2 .lq .lqb', 'r': G(2)})
    pg.fill('#p2 .lq input', ''); pg.wait_for_timeout(300)
    och(pg, 10)                                           # fe'l: to'rt shakl va fe'l bilan keladigan harf (to'q sariq)
    assert pg.evaluate("""() => { const p = document.querySelector('#p2 .g.la .la-p.jr'); if (!p) return false; p.closest('.g').setAttribute('data-qol', 'fe'); return true; }"""), 'dlug: 10-darsda harfli fe`l topilmadi'
    F = '#p2 [data-qol=fe]'; markaz(pg, F)
    ol(pg, 'dlf', {'row': F, 'fw': F + ' .vw', 'jr': '*%s .la-p.jr, %s .la-ju' % (F, F)})
    pg.context.close()
    # 2-dars: 1-dars so'zlari «биламан» — ro'yxat ikkiga bo'linadi
    bil = [r['id'] for r in json.load(open('data/lugat.json', encoding='utf-8'))['s'] if r['d'] == 1 and r.get('tk')]
    pg = sahifa(br, tema, til, ls={'soz': json.dumps({'v': 1, 'b': {}, 'k': {}, 's': {}, 'a': {str(i): 1 for i in bil}})})
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))
    och(pg, 2); pg.wait_for_selector('#p2 .lgo'); pg.evaluate('scrollTo(0,0)')
    ol(pg, 'dlg', {'lgh': '#p2 .lgh'})
    markaz(pg, '#p2 .lgo')
    ol(pg, 'dlg2', {'lgo': '#p2 .lgo-t'})
    pg.click('#p2 .lgo-t'); pg.wait_for_timeout(400)
    ol(pg, 'dlg3', {'lgo': '#p2 .lgo-t'})
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (dlug): %s' % (til, xato)
    return R



# 30.11.2026: «Грамматика» ko'rsatmasi (`gram`) — qoidalar.html (bosh ko'rinish, qidiruv, «Татбиқ» kitobi, 10-bob, 46-dars), sarf.html (boblar, qidiruv,
# 1-bob yorliqlari, fe'l oynasi, «Машқ» savoli — javob berilmaydi), nahv.html (ikki yorliq). Faqat o'zbekcha. Tartib muhim: «Бошлаш · 1-дарс» tugmasi
# uchun `tb-oxirgi` tozalanadi (qidiruvdan 1-dars ochilgan), «Давом эттириш» — 46-dars ochilgandan keyin olinadi.
def ssenariy_gram(br, U, tema, ish, til):
    pg = sahifa(br, tema, til); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))

    def ol(nom, nishon, kut=500):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)
        tash = [n for n, v in R[nom].items() if v[0] < -0.01 or v[1] < -0.01 or v[0] + v[2] > 1.01 or v[1] + v[3] > 1.01]
        assert not tash, '%s: ekran «%s»: nishon ekrandan tashqarida: %s' % (til, nom, tash)

    def sur(q, tepa=None):
        """q ekran o'rtasiga (tepa berilsa — sarlavha ostidan shuncha px pastga) suriladi."""
        if tepa is None: pg.evaluate("(q) => document.querySelector(q).scrollIntoView({block: 'center'})", q)
        else: pg.evaluate("([q, t]) => scrollBy(0, document.querySelector(q).getBoundingClientRect().top - t)", [q, tepa])
        pg.wait_for_timeout(350)

    # --- «Грамматика» bosh ko'rinishi va qidiruv
    pg.goto(U + 'qoidalar.html'); pg.wait_for_selector('#gvk'); pg.wait_for_timeout(1300)
    assert pg.evaluate("!document.getElementById('ghi').hidden"), 'Грамматика: ⓘ ko`rinmayapti'
    ol('gr', {'hamma': '*.g-tl, #gvk', 'gq': '.g-sr', 'sarf': '.g-tl a[href="sarf.html"]', 'nahv': '.g-tl a[href="nahv.html"]', 'soat': '.g-tl a[href="soat.html"]', 'tb': '#gvk', 'gi': '#ghi'})
    pg.fill('#gq', 'калима'); pg.wait_for_selector('#gnt .g-r')
    ol('grq', {'gq': '.g-sr', 'nt': '#gnt', 'r1': '#gnt .g-r'})
    pg.click('#gnt .g-r'); pg.wait_for_selector('.tb-nm')
    ol('gd1', {'nm': '.tb-nm'}, 1300)
    # --- «Татбиқ» kitobi: muqova va Мундарижа (yangi o'quvchi — «Бошлаш · 1-дарс»)
    pg.evaluate("localStorage.removeItem('tb-oxirgi')")
    pg.goto(U + 'qoidalar.html#v'); pg.wait_for_selector('.tk-dv'); pg.wait_for_timeout(1300)
    assert 'Бошлаш' in pg.inner_text('.tk-dv'), 'Татбиқ: «Бошлаш» tugmasi emas'
    ol('gv', {'ko': '.tk-ko', 'dv': '.tk-dv', 'mn': '.tk-h', 'b1': 'a.tk-bk'})
    sur('a.tk-bk[href="#v10"]')
    ol('gv10', {'b10': 'a.tk-bk[href="#v10"]'}, 900)       # bob rasmlari loading=lazy — yuklanishi kutiladi
    pg.click('a.tk-bk[href="#v10"]'); pg.wait_for_selector('#gkr')
    ol('gvb0', {'bb': '.tk-bb'}, 1200)
    sur('#gkr', 150)
    ol('gvb', {'kr': '#gkr', 'ls': '*.tk-h, .tk-yl > .tk-d:nth-child(-n+3)', 'd46': 'a.tk-d[href="#d46"]', 'vt': 'a.tk-d[href="#d46"] .vt'}, 900)
    # --- dars sahifasi (46): video, kitob matni, Машқ, Қўшимча / Юқори даража
    pg.click('a.tk-d[href="#d46"]'); pg.wait_for_selector('.tb-yt video')
    ol('gd', {'yt': '.tb-yt', 'nm': '.tb-nm'}, 1500)
    sur('.tb-h', 150)
    ol('gdm', {'mt': '*h3.tb-h:first-of-type, h3.tb-h:first-of-type + .tb-ms, .tb-gp .sc:first-child'})
    sur('.tb-s', 150)
    ol('gdq', {'ms': '.tb-s', 'q1': '.tb-mq > li', 'jb': '.tb-mq .tb-jb'})
    pg.click('.tb-mq .tb-jb'); pg.wait_for_timeout(300)
    assert pg.evaluate("!document.querySelector('.tb-mq .tb-jv').hidden"), 'Татбиқ: javob ochilmadi'
    ol('gdq2', {'jv': '.tb-mq .tb-jv'})
    pg.click('.tb-mq .tb-jb')
    sur('details.tb-dt.qd')
    ol('gdx', {'qs': 'details.tb-dt.qd', 'ys': 'details.tb-dt.yd'})
    pg.click('details.tb-dt.qd summary'); pg.wait_for_timeout(300); sur('details.tb-dt.qd', 150)
    ol('gdx2', {'qs': 'details.tb-dt.qd summary'})
    pg.goto(U + 'qoidalar.html#v'); pg.wait_for_selector('.tk-dv'); pg.wait_for_timeout(1300)
    assert 'Давом эттириш' in pg.inner_text('.tk-dv'), 'Татбиқ: «Давом эттириш» chiqmadi'
    ol('gv2', {'dv': '.tk-dv', 'tz': 'a.tk-bk .q-tzb', 'b2': 'a.tk-bk:has(.q-tzb)'})
    # --- «Сарф» (06.12.2026 qayta): bosh sahifa — «Ўрганиш» / «Боблар» yorliqlari, papkalar, yashil tugma («Бошлаш», 1-dars ochilgach «Давом этиш»);
    #     1-bob — «Қоида» (qismlar), «Феъллар», «Машқ»; qism oynasi (#tp) — nomi, sarfi sag'ir; shakl → sarfi kabir (#sh), undagi shakl → «Қандай ясалди» (#ysm)
    pg.goto(U + 'sarf.html'); pg.wait_for_selector('#htb'); pg.wait_for_timeout(1300)
    assert 'Бошлаш' in pg.inner_text('.hgo'), 'Сарф: yashil tugma «Бошлаш» emas'
    ol('gs', {'htb': '#htb', 'tb': '#htb button[data-t=b]', 'ls': '#hc', 'dv': '.hgo'})
    pg.click('#htb button[data-t=b]'); pg.wait_for_selector('details.pap')
    ol('gsb', {'pap': 'details.pap[data-k=sm] > summary', 'dv': '.hgo', 'b1': 'a.it[href="#b1"]'})
    pg.click('a.it[href="#b1"]'); pg.wait_for_selector('#tbs')
    T = {'tbs': '#tbs', 'tq': '#tbs button[data-t=q]', 'tf': '#tbs button[data-t=f]', 'tm': '#tbs button[data-t=m]'}
    pg.evaluate("[...document.querySelectorAll('#tc .trl > *')].slice(0, 4).forEach(e => e.dataset.qm = 1)")      # qismlar ro'yxati boshi (ekranga sig'adigani)
    ol('gs1', dict(T, qs='*#tc .card:first-child h3, #tc .trl > [data-qm]'), 900)
    pg.click('#tbs button[data-t=f]'); pg.wait_for_selector('#tc .tk')
    pg.evaluate("[...document.querySelectorAll('#tc .tk')].slice(0, 3).forEach(e => e.dataset.qm = 1)")
    ol('gsf', dict(T, qs='*#tc .tk[data-qm]', q1='#tc .tk'))
    pg.click('#tc .tk'); pg.wait_for_selector('#tp .ssq [data-i="0"]')
    ol('gst', {'nm': '#tp .card.nm'}, 900)
    sur('#tp .ssg', 70)
    ol('gst2', {'ssg': '#tp .ssg', 'c0': '#tp .ssq [data-i="0"]'})
    pg.click('#tp .ssq [data-i="0"]'); pg.wait_for_selector('#sh.on td.f')
    pg.evaluate("[...document.querySelectorAll('#sh th')].forEach(t => { const x = t.textContent; if (/маълум/.test(x)) t.dataset.qm = 'mal'; if (/мажҳул/.test(x)) t.dataset.qm = 'maj' })")
    ol('gsk', {'mal': '#sh th[data-qm=mal]', 'maj': '#sh th[data-qm=maj]', 'td': '#sh td.f[data-x="0"]'}, 900)
    pg.click('#sh td.f[data-x="0"]'); pg.wait_for_selector('#ysm.on .yb')
    ol('gsy', {'yb': '#ysm .yb'}, 700)
    pg.evaluate("yClose(); closeSh()"); pg.wait_for_timeout(300)
    pg.goto(U + 'sarf.html#b1'); pg.wait_for_selector('#tbs'); pg.wait_for_timeout(400)
    pg.click('#tbs button[data-t=m]'); pg.wait_for_selector('#qst')
    ol('gsm', dict(T, go='#qst'))
    pg.click('#qst'); pg.wait_for_selector('#tc .mz')
    ol('gsq', {'q': '#tc .mzs'}, 700)
    pg.goto(U + 'sarf.html#d1'); pg.wait_for_timeout(1000)                 # 1-dars ochildi → bosh sahifada «Давом этиш: 1-дарс»
    pg.goto(U + 'sarf.html'); pg.wait_for_selector('#htb'); pg.wait_for_timeout(1000)
    assert 'Давом этиш' in pg.inner_text('.hgo'), 'Сарф: yashil tugma «Давом этиш» bo`lmadi'
    ol('gs2', {'dv': '.hgo'})
    # --- «Наҳв»: ikki yorliq
    pg.goto(U + 'nahv.html'); pg.wait_for_selector('#tA'); pg.wait_for_timeout(1200)
    ol('gn', {'leg': '#lg', 'tabs': '.nv-tabs', 't1': '#tA', 't2': '#tB', 'c1': '#pA section.nv-c'})
    pg.click('#tB'); pg.wait_for_timeout(300)
    ol('gn2', {'t2': '#tB', 'asl': '#R-zamma', 'orn': '*#R-vov, #R-alif'})
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (gram): %s' % (til, xato)
    return R


# 30.11.2026: «Яна» ko'rsatmasi (`yana`) — yana.html va sozlamalar.html, ikkala til. Kirmagan holat («Telegram орқали кириш»; bosilganda Telegram
# ochilmasligi uchun window.open to'xtatiladi — faqat eslatma qatori chiqadi), keyin kirgan holat qo'lda: «baza-tg» = 1 va «ism» (umumiy kalitlar —
# ruscha profilda ham oldi qo'shilmaydi, shuning uchun sahifa(ls=…) emas). «Бош экранга қўшиш» qatori qo'lda ko'rsatiladi (avtomat brauzerda
# o'rnatish taklifi kelmaydi). «Натижаларни тозалаш» oynasi ochiladi va «Бекор» bilan yopiladi — hech narsa o'chirilmaydi.
def ssenariy_yana(br, U, tema, ish, til):
    pg = sahifa(br, tema, til); R = {}; xato = []; pref = TIL[til]['pref']
    pg.on('pageerror', lambda e: xato.append(str(e)[:200]))

    def ol(nom, nishon, kut=500):
        pg.wait_for_timeout(kut)
        pg.screenshot(path=os.path.join(ish, '%s%s-%s.png' % (pref, tema, nom)))
        R[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
        yoq = [n for n, v in R[nom].items() if not v]
        assert not yoq, '%s: ekran «%s»: nishon topilmadi: %s' % (til, nom, yoq)
        tash = [n for n, v in R[nom].items() if v[0] < -0.01 or v[1] < -0.01 or v[0] + v[2] > 1.01 or v[1] + v[3] > 1.01]
        assert not tash, '%s: ekran «%s»: nishon ekrandan tashqarida: %s' % (til, nom, tash)

    FK = 'a.q-rw[href*="t.me"]'
    pg.goto(U + 'yana.html'); pg.wait_for_selector('#tgk:not([hidden])'); pg.wait_for_timeout(1300)
    ol('yn', {'hamma': '*#tgk, .n-til, #soz, #yor, ' + FK, 'tgk': '#tgk', 'til': '.n-til', 'soz': '#soz', 'yor': '#yor', 'fikr': FK, 'yi': '#yhi'})
    pg.evaluate("window.open = function () { return null; }")
    pg.click('#tgk'); pg.wait_for_selector('#xb:not([hidden])')
    ol('ynt', {'tgk': '#tgk', 'xb': '#xb'})
    pg.evaluate("localStorage.removeItem('baza-ulash'); localStorage.setItem('baza-tg', '1'); localStorage.setItem('ism', JSON.stringify({n: 'Абдуллоҳ', t: 1}))")
    pg.reload(); pg.wait_for_selector('#hr:not([hidden])'); pg.wait_for_timeout(1300)
    assert pg.evaluate("document.getElementById('xb').hidden"), 'Яна: kirgan holatda eslatma qatori chiqib turibdi'
    ol('ynk', {'hr': '#hr', 'hn': '#hb', 'til': '.n-til', 'tuz': '.n-sg button[data-v=uz]', 'tru': '.n-sg button[data-v=ru]', 'soz': '#soz',
               'nrey': '.q-nav a[href$="reyting.html"]'})
    pg.click('#hb'); pg.wait_for_selector('#hf:not([hidden])')
    ol('ynk2', {'hf': '#hf'})
    pg.reload(); pg.wait_for_selector('#hr:not([hidden])'); pg.wait_for_timeout(1300)
    pg.evaluate("document.getElementById('add').hidden = false")
    ol('ynadd', {'yor': '#yor', 'fikr': FK, 'add': '#add', 'yi': '#yhi'})
    # --- «Созламалар»
    pg.goto(U + 'sozlamalar.html'); pg.wait_for_selector('[data-k=kor]'); pg.wait_for_timeout(1300)
    ol('yns', {'kor': '.s-r:has([data-k=kor])', 'yoz': '.s-r:has([data-k=yozuv])', 'ht': '*[data-k=harakat], [data-k=tarjima]'})
    pg.evaluate("scrollBy(0, document.querySelector('.s-c:has([data-k=tezlik])').getBoundingClientRect().top - 110)"); pg.wait_for_timeout(350)
    uzo = '[data-k=uz]' if pg.evaluate("document.querySelector('[data-k=uz]').offsetHeight > 0") else '.s-r:has([data-k=tezlik])'   # ruschada «Ўзбекча таржима овози» yo'q — tezlik qatori
    ol('yns2', {'tez': '.s-r:has([data-k=tezlik])', 'uzo': uzo, 'ofl': '[data-k=oflayn]', 'tov': '[data-k=tovush]'})
    pg.evaluate("document.getElementById('hdel').scrollIntoView({block: 'center'})"); pg.wait_for_timeout(350)
    ol('yns3', {'bz': '#bz .s-r', 'del': '#del', 'hdel': '#hdel'})
    pg.click('#del'); pg.wait_for_selector('#md:not([hidden])')
    ol('ynd', {'dk': '.s-dk', 'p': '#md-p'})
    pg.click('#md-x'); pg.wait_for_timeout(200)
    assert pg.evaluate("document.getElementById('md').hidden"), 'Созламалар: tozalash oynasi yopilmadi'
    pg.context.close()
    assert not xato, '%s: sahifa xatosi (yana): %s' % (til, xato)
    return R

SSEN = {'asosiy': lambda *a: ssenariy(*a), 'matn': lambda *a: ssenariy_matn(*a), 'bosh': lambda *a: ssenariy_bosh(*a), 'esh': lambda *a: ssenariy_esh(*a),
        'dlug': lambda *a: ssenariy_dlug(*a), 'gram': lambda *a: ssenariy_gram(*a),
        'yana': lambda *a: ssenariy_yana(*a)}
SSEN_UZ = ('esh', 'gram')                                       # faqat o'zbekcha ssenariylar (bo'limning ruschasi yo'q)


def bosib_chiq(ish, tillar, faqat=None):
    from playwright.sync_api import sync_playwright

    class Jim(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Jim, directory='.'))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    U = 'http://127.0.0.1:%d/' % srv.server_address[1]
    chrome = os.environ.get('CHROME', '/usr/bin/google-chrome')
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=chrome) if os.path.exists(chrome) else p.chromium.launch()
        for til in tillar:
            rp = os.path.join(ish, 'rects-%s.json' % til)
            if faqat:                                     # --ssenariy NOM: faqat shu ssenariy; qolgan ekranlar --ish dagi tayyor rasm va koordinatalardan
                if til != 'uz' and faqat in SSEN_UZ: continue
                R = {t: json.load(open(rp)) for t in TEMALAR}
                for t in TEMALAR: R[t].update(SSEN[faqat](br, U, t, ish, til))
                if any(R['light'][e] != R['dark'][e] for e in R['light']): print('DIQQAT (%s): yorug` va tungi ko`rinishda koordinatalar farq qiladi — yorug`i olindi' % til)
                json.dump(R['light'], open(rp, 'w'), ensure_ascii=False, indent=1); continue
            R = {t: {} for t in TEMALAR}
            for nom in SSEN:                              # asosiy, «Дарс матни», «Бош саҳифа», «Эшитиш», «Дарс луғати», «Грамматика», «Яна»
                if til != 'uz' and nom in SSEN_UZ: continue
                for t in TEMALAR:
                    yangi = SSEN[nom](br, U, t, ish, til); bir = set(R[t]) & set(yangi)
                    # 30.11.2026: ssenariylar bir xil ekran nomini ishlatmasin — «Яна»ning ekrani «Эъроб»dagi `yak` ni (rasm va nishonlarini) bosib ketgan edi
                    assert not bir, 'ssenariy «%s»: ekran nomi boshqa ssenariyda bor: %s' % (nom, sorted(bir))
                    R[t].update(yangi)
            if R['light'] != R['dark']: print('DIQQAT (%s): yorug` va tungi ko`rinishda koordinatalar farq qiladi — yorug`i olindi' % til)
            json.dump(R['light'], open(os.path.join(ish, 'rects-%s.json' % til), 'w'), ensure_ascii=False, indent=1)
        br.close()
    srv.shutdown()


# ---------------------------------------------------------------- yig'ish: qol/*.webp + qol/mavzu*.js
VAQT = 'src/build/qollanma-vaqt.json'     # {ovoz fayli: {zarb so'zi: ms}} — --ovoz-vaqt yozadi


def _harf_soni(s): return sum(1 for c in s if c.isalpha())


def zarblar(kalit, q, ru):
    """Zarblar: r — so'zning matndagi ulushi (ovozsiz yoki vaqti yo'q bo'lsa), ms — ovozdagi vaqti (o'zbekcha, --ovoz-vaqt dan)."""
    V = json.load(open(VAQT)) if os.path.exists(VAQT) else {}
    f = ovoz_nomi(kalit, q['v']); out = []
    for soz, z in q['b']:
        i = q['v'].find(soz); assert i >= 0, 'zarb so`zi ovoz matnida yo`q: %s / %s' % (kalit, soz)
        d = dict(z); d['r'] = round(_harf_soni(q['v'][:i]) / max(1, _harf_soni(q['v'])), 3)
        if not ru and soz in V.get(f, {}): d['ms'] = V[f][soz]
        out.append(d)
    return out


def ovoz_vaqt():
    """Zarb so'zlarining ovozdagi vaqti (bepul, wav2vec2) — src/build/qollanma-vaqt.json; tayyorlari qayta hisoblanmaydi."""
    import qollanma_vaqt as qv
    V = json.load(open(VAQT)) if os.path.exists(VAQT) else {}
    kerak = set()
    for kalit, M in MAVZU:
        for q in M['qadam']:
            if not q.get('b'): continue
            f = ovoz_nomi(kalit, q['v']); kerak.add(f); p = os.path.join(OVOZ, f)
            sozlar = [s for s, _ in q['b']]
            if not os.path.exists(p) or all(s in V.get(f, {}) for s in sozlar): continue
            V[f] = qv.vaqtlar(p, q['v'], sozlar); print(f, V[f])
    V = {k: v for k, v in V.items() if k in kerak}
    json.dump(V, open(VAQT, 'w'), ensure_ascii=False, indent=1, sort_keys=True)


# 27.11.2026 (foydalanuvchi: «ovoz qilinmay qolgan joylari bor», «yaxshisini topib qil»): har qadamning o'zbekcha ovozi — Farruh
# (ElevenLabs, docs/texnik/20-yoriqnoma.md). v — ovoz matni (oddiy lotin; gap boshidagi «X…» — kirillcha), fayl nomi — matn xeshi:
# matn o'zgarsa, faqat o'sha qadam qayta yoziladi. Ruschada ovoz yo'q.
OVOZ = 'qol/ovoz'
OVOZ_KERAK, OVOZ_YOQ = set(), []


def ovoz_nomi(kalit, v):
    import hashlib
    return '%s-%s.mp3' % (kalit, hashlib.sha1(v.encode('utf-8')).hexdigest()[:8])


def uzunlik(p):
    import subprocess
    o = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout
    return round(float(o) * 1000)


def ovoz_matn():
    """Ovozi yo'q qadamlar: nom va ElevenLabs matni (JSON)."""
    yoq = []
    for kalit, M in MAVZU:
        for q in M['qadam']:
            if q.get('v') and not os.path.exists(os.path.join(OVOZ, ovoz_nomi(kalit, q['v']))): yoq.append({'nom': ovoz_nomi(kalit, q['v']), 'matn': q['v']})
    print(json.dumps(yoq, ensure_ascii=False, indent=1)); print('%d bo`lak, %d belgi' % (len(yoq), sum(len(x['matn']) for x in yoq)), file=sys.stderr)


def ovoz_qosh(papka):
    """ElevenLabs'dan olingan xom mp3 (papka/<nom>.mp3) → qol/ovoz/<nom>: chet jimlik olinadi (boshida 120 ms qoladi — birinchi tovush yutilmasin), balandlik tenglanadi, mono 64 kbit/s."""
    import subprocess
    os.makedirs(OVOZ, exist_ok=True)
    AF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,areverse,'
          'silenceremove=start_periods=1:start_threshold=-65dB:start_silence=0.08,areverse,loudnorm=I=-17:TP=-1.5:LRA=11')
    for f in sorted(os.listdir(papka)):
        if not f.endswith('.mp3'): continue
        tmp = '/tmp/qollanma-ovoz.wav'   # ikki bosqich: bitta zanjirda (silenceremove … loudnorm) ffmpeg ba'zi faylda osilib qoldi (27.11.2026)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', os.path.join(papka, f), '-af', AF.rsplit(',', 1)[0], tmp],
                       check=True, stdin=subprocess.DEVNULL, timeout=60)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', 'adelay=delays=120:all=1,' + AF.rsplit(',', 1)[1], '-ac', '1', '-ar', '44100', '-b:a', '64k',
                        os.path.join(OVOZ, f)], check=True, stdin=subprocess.DEVNULL, timeout=60)
        print(f, uzunlik(os.path.join(OVOZ, f)), 'ms')


def yig(ish, til):
    from PIL import Image
    T = TIL[til]; ru = til == 'ru'
    R = json.load(open(os.path.join(ish, 'rects-%s.json' % til)))
    kerak = set(); qator = ["/* src/build/qollanma.py yasaydi — qo'lda o'zgartirilmaydi (docs/texnik.md 20) */"]
    for kalit, M in MAVZU:
        if ru and M.get('til') == 'uz': continue          # bo'limning ruschasi yo'q («Эшитиш») — ruscha mavzu fayliga kirmaydi
        ek = {}; Q = []
        for q in M['qadam']:
            q2 = {k: v for k, v in q.items() if k not in ('r', 'v', 'b')}
            q2['c'] = q['r'] if ru else q['c']
            if q.get('b'): q2['b'] = zarblar(kalit, q, ru)
            if not ru and q.get('v'):                 # 27.11.2026: Farruh ovozi (faqat o'zbekcha) — o: fayl, od: uzunligi (ms)
                f = ovoz_nomi(kalit, q['v']); OVOZ_KERAK.add(f)
                if os.path.exists(os.path.join(OVOZ, f)): q2['o'] = f; q2['od'] = uzunlik(os.path.join(OVOZ, f))
                else: OVOZ_YOQ.append((kalit, f, q['v']))
            Q.append(q2)
            if 'ch' in q: continue                    # chizma qadami — ekran rasmi kerak emas
            for e in (q['s'], q.get('go')):
                if e: ek.setdefault(e, {}); kerak.add(e)
            for n in [q['t']] + ([q['f']] if 'f' in q else []):
                for x in ([n] if isinstance(n, str) else n):
                    assert R.get(q['s'], {}).get(x), '%s: mavzu «%s»: «%s» ekranida «%s» nishoni yo`q' % (til, kalit, q['s'], x)
                    ek[q['s']][x] = R[q['s']][x]
            ekr = q['s']
            for z in q2.get('b', []):                 # zarblar: nishonlari ham shu ekran(lar)dan
                e = z.get('s', ekr)
                for n in [z.get('t'), z.get('f')]:
                    for x in ([] if n is None else [n] if isinstance(n, str) else n):
                        assert R.get(e, {}).get(x), '%s: mavzu «%s»: zarb «%s» ekranida «%s» nishoni yo`q' % (til, kalit, e, x)
                        ek.setdefault(e, {})[x] = R[e][x]; kerak.add(e)
                if z.get('go'): ek.setdefault(z['go'], {}); kerak.add(z['go'])
                ekr = z.get('go') or e
        M2 = {k: v for k, v in M.items() if k not in ('nomr', 'qadam', 'til')}
        M2.update(nom=M.get('nomr', M['nom']) if ru else M['nom'], qadam=Q, ekran=ek)
        qator.append("Qollanma.qosh('%s', %s);" % (kalit, json.dumps(M2, ensure_ascii=False, separators=(',', ':'))))
    os.makedirs('qol', exist_ok=True)
    eski = re.compile(r'^ru-(light|dark)-.*\.webp$') if ru else re.compile(r'^(light|dark)-.*\.webp$')
    for f in os.listdir('qol'):
        if eski.match(f): os.remove(os.path.join('qol', f))
    jami = 0
    for t in TEMALAR:
        for e in sorted(kerak):
            im = Image.open(os.path.join(ish, '%s%s-%s.png' % (T['pref'], t, e))).convert('RGB').resize((EN, round(EN * H / W)), Image.LANCZOS)
            o = 'qol/%s%s-%s.webp' % (T['pref'], t, e); im.save(o, 'WEBP', quality=70, method=6); jami += os.path.getsize(o)
    open('qol/' + T['mavzu'], 'w').write('\n'.join(qator) + '\n')
    if not ru:
        for f in os.listdir(OVOZ) if os.path.isdir(OVOZ) else []:
            if f.endswith('.mp3') and f not in OVOZ_KERAK: os.remove(os.path.join(OVOZ, f)); print('eski ovoz o`chirildi:', f)
        if OVOZ_YOQ: print('DIQQAT: %d qadamning ovozi yo`q (o`ynatkich ovozsiz o`tadi) — --ovoz-matn' % len(OVOZ_YOQ))
    print('qol/ (%s): %d rasm, %d KB; mavzular: %s' % (til, len(kerak) * len(TEMALAR), jami // 1024, ', '.join(k for k, M in MAVZU if not (ru and M.get('til') == 'uz'))))


if __name__ == '__main__':
    a = sys.argv[1:]
    ish = a[a.index('--ish') + 1] if '--ish' in a else '/tmp/qollanma-ish'
    tillar = [a[a.index('--til') + 1]] if '--til' in a else list(TIL)
    assert all(t in TIL for t in tillar), 'til: uz yoki ru'
    assert os.path.exists('takror.html'), 'repo ildizidan ishga tushiring'
    # 23.12.2026: qisman (sparse) klonda `fon/` bo'lmasa, ekran rasmlarida bob va kitob suratlari yo'q bo'lib chiqadi (ilgari shunday bo'lgan)
    assert os.path.exists('fon/bob1.jpg'), 'fon/ yo`q — git sparse-checkout add fon'
    os.makedirs(ish, exist_ok=True)
    if '--ovoz-matn' in a: ovoz_matn(); sys.exit()
    if '--ovoz-qosh' in a: ovoz_qosh(a[a.index('--ovoz-qosh') + 1]); sys.exit()
    if '--ovoz-vaqt' in a: sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); ovoz_vaqt(); sys.exit()
    faqat = a[a.index('--ssenariy') + 1] if '--ssenariy' in a else None
    assert faqat is None or faqat in SSEN, '--ssenariy: ' + ' | '.join(SSEN)
    if '--faqat-yig' not in a: bosib_chiq(ish, tillar, faqat)
    for til in tillar: yig(ish, til)
