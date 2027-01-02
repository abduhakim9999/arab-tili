import os, re, base64, json, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tarkib

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get('OUT') or '/mnt/user-data/outputs/arab-tili'
VER = '437'
ZO = json.load(open(os.path.join(HERE, 'zo_patch.json'), encoding='utf-8'))

LESSONS = [
    # (raqam, manba, sarlavha, arabcha sarlavha, kalit, savollar soni)
    (1, '/mnt/user-data/outputs/lesson01/index.html', 'Саломлашиш ва танишиш', 'اَلسَّلَامُ عَلَيْكُمْ', 'dars01-holat', 10),
    (2, '/mnt/user-data/outputs/lesson02/index.html', 'Хавла ва Хадича', 'خَوْلَةُ وَخَدِيجَةُ', 'dars02-holat', 10),
    (3, '/mnt/user-data/outputs/lesson03/index.html', 'Муҳаммад ва Шариф', 'مُحَمَّدٌ وَشَرِيفٌ', 'dars03-holat', 9),
    (4, '/mnt/user-data/outputs/lesson04/index.html', 'Марям ва Зайнаб', 'مَرْيَمُ وَزَيْنَبُ', 'dars04-holat', 9),
    (5, '/mnt/user-data/outputs/lesson05/index.html', 'Аҳмад ва Бадр', 'أَحْمَدُ وَبَدْرٌ', 'dars05-holat', 7),
    (6, '/mnt/user-data/outputs/lesson06/index.html', 'Нада ва Ҳуда', 'نَدَى وَهُدَى', 'dars06-holat', 7),
    (7, '/mnt/user-data/outputs/lesson07/index.html', 'Али ва Аммор', 'عَلِيٌّ وَعَمَّارٌ', 'dars07-holat', 8),
    (8, '/mnt/user-data/outputs/lesson08/index.html', 'Умар ва Усмон', 'عُمَرُ وَعُثْمَانُ', 'dars08-holat', 5),
    (9, '/mnt/user-data/outputs/lesson09/index.html', 'Бомдод азони', 'أَذَانُ الْفَجْرِ', 'dars09-holat', 5),
    (10, '/mnt/user-data/outputs/lesson10/index.html', 'Аҳмад ва Ҳассон', 'أَحْمَدُ وَحَسَّانُ', 'dars10-holat', 5),
    (11, '/mnt/user-data/outputs/lesson11/index.html', 'Ижарага олувчи ва ижарага берувчи', 'الْمُسْتَأْجِرُ وَالْمُؤَجِّرُ', 'dars11-holat', 7),
    (12, '/mnt/user-data/outputs/lesson12/index.html', 'Харидор ва сотувчи', 'الْمُشْتَرِي وَالْبَائِعُ', 'dars12-holat', 6),
    (13, '/mnt/user-data/outputs/lesson13/index.html', 'Ториқ ва Тоҳир', 'طَارِقٌ وَطَاهِرٌ', 'dars13-holat', 10),
    (14, '/mnt/user-data/outputs/lesson14/index.html', 'Дам олиш куни', 'يَوْمُ الْعُطْلَةِ', 'dars14-holat', 9),
    (15, '/mnt/user-data/outputs/lesson15/index.html', 'Одил ва Файсал', 'عَادِلٌ وَفَيْصَلٌ', 'dars15-holat', 10),
    (16, '/mnt/user-data/outputs/lesson16/index.html', 'Қосим ва Солим', 'قَاسِمٌ وَسَالِمٌ', 'dars16-holat', 10),
    (17, '/mnt/user-data/outputs/lesson17/index.html', 'Стюардесса ва йўловчи аёл', 'الْمُضِيفَةُ وَالْمُسَافِرَةُ', 'dars17-holat', 10),
    (18, '/mnt/user-data/outputs/lesson18/index.html', 'Эр ва хотин', 'الزَّوْجُ وَالزَّوْجَةُ', 'dars18-holat', 10),
    (19, '/mnt/user-data/outputs/lesson19/index.html', 'Мустафо ва Қусай', 'مُصْطَفًى وَقُصَيٌّ', 'dars19-holat', 12),
    (70, '/mnt/user-data/outputs/lesson70/index.html', 'Асалда шифо бор', 'فِي الْعَسَلِ شِفَاءٌ', 'dars70-holat', 22),
    (71, '/mnt/user-data/outputs/lesson71/index.html', 'Зайнаб ва Марям дугонадир', 'زَيْنَبُ وَمَرْيَمُ صَدِيقَتَانِ', 'dars71-holat', 26),
    (72, '/mnt/user-data/outputs/lesson72/index.html', 'Врач ҳузурида', 'عِنْدَ الطَّبِيبِ', 'dars72-holat', 14),
    (73, '/mnt/user-data/outputs/lesson73/index.html', 'Соғлик — ўтмишда ва ҳозир', 'الصِّحَّةُ بَيْنَ الْمَاضِي وَالْحَاضِرِ', 'dars73-holat', 31),
    (74, '/mnt/user-data/outputs/lesson74/index.html', 'Инсон дам олишга эҳтиёж сезади', 'الْإِنْسَانُ يَحْتَاجُ إِلَى التَّرْوِيحِ', 'dars74-holat', 25),
    (75, '/mnt/user-data/outputs/lesson75/index.html', 'Дам олиш турлари', 'أَنْوَاعُ التَّرْوِيحِ', 'dars75-holat', 24),
    (76, '/mnt/user-data/outputs/lesson76/index.html', 'Таътилни қандай ўтказамиз?', 'كَيْفَ نَقْضِي الْعُطْلَةَ؟', 'dars76-holat', 23),
    (77, '/mnt/user-data/outputs/lesson77/index.html', 'Лагерь ташкил қилиш', 'التَّخْيِيمُ', 'dars77-holat', 28),
    (78, '/mnt/user-data/outputs/lesson78/index.html', 'Диндорини танла', 'عَلَيْكَ بِذَاتِ الدِّينِ', 'dars78-holat', 30),
    (79, '/mnt/user-data/outputs/lesson79/index.html', 'Эр-хотин ўртасида муаммолар бўлиб турадими?', 'هَلْ تَحْدُثُ مُشْكِلَاتٌ بَيْنَ الزَّوْجَيْنِ؟', 'dars79-holat', 33),
    (80, '/mnt/user-data/outputs/lesson80/index.html', 'Кечани уйдан ташқарида ўтказиш', 'السَّهَرُ خَارِجَ الْبَيْتِ', 'dars80-holat', 30),
    (81, '/mnt/user-data/outputs/lesson81/index.html', 'Ўтмишдаги ва ҳозирдаги оилалар', 'الْأُسْرَةُ بَيْنَ الْمَاضِي وَالْحَاضِرِ', 'dars81-holat', 39),
    (82, '/mnt/user-data/outputs/lesson82/index.html', 'Қишлоқ билан шаҳар орасида', 'بَيْنَ الْقَرْيَةِ وَالْمَدِينَةِ', 'dars82-holat', 31),
    (83, '/mnt/user-data/outputs/lesson83/index.html', 'Нима учун айрим одамлар катта шаҳарларда яшашни маъқул кўрадилар?', 'لِمَاذَا يُفَضِّلُ بَعْضُ النَّاسِ الْحَيَاةَ فِي الْمُدُنِ الْكَبِيرَةِ؟', 'dars83-holat', 30),
    (84, '/mnt/user-data/outputs/lesson84/index.html', 'Университетга олиб борувчи йўл', 'الطَّرِيقُ إِلَى الْجَامِعَةِ', 'dars84-holat', 32),
    (85, '/mnt/user-data/outputs/lesson85/index.html', 'Дунёнинг энг катта шаҳарларидан', 'مِنْ مُدُنِ الْعَالَمِ الْكُبْرَى', 'dars85-holat', 30),
    (86, '/mnt/user-data/outputs/lesson86/index.html', 'Университетга кириш', 'الِالْتِحَاقُ بِالْجَامِعَةِ', 'dars86-holat', 30),
    (87, '/mnt/user-data/outputs/lesson87/index.html', 'Қадимдаги ва ҳозирдаги таълим', 'التَّعْلِيمُ بَيْنَ الْمَاضِي وَالْحَاضِرِ', 'dars87-holat', 38),
    (88, '/mnt/user-data/outputs/lesson88/index.html', 'Мусулмонлар тамаддуни', 'حَضَارَةُ الْمُسْلِمِينَ', 'dars88-holat', 30),
    (89, '/mnt/user-data/outputs/lesson89/index.html', 'Таълим босқичлари', 'مَرَاحِلُ التَّعْلِيمِ', 'dars89-holat', 30),
    (90, '/mnt/user-data/outputs/lesson90/index.html', 'Иш қидириш', 'الْبَحْثُ عَنِ الْعَمَلِ', 'dars90-holat', 16),
    (91, '/mnt/user-data/outputs/lesson91/index.html', 'Аёл кишининг ишлаши', 'عَمَلُ الْمَرْأَةِ', 'dars91-holat', 30),
    (92, '/mnt/user-data/outputs/lesson92/index.html', 'Ишлаш учун четга кетиш', 'الِاغْتِرَابُ لِلْعَمَلِ', 'dars92-holat', 17),
    (93, '/mnt/user-data/outputs/lesson93/index.html', 'Ишлаш сўрашдан яхшироқ', 'عَمَلٌ خَيْرٌ مِنْ مَسْأَلَةٍ', 'dars93-holat', 41),
    (94, '/mnt/user-data/outputs/lesson94/index.html', 'Икки толиба орасида', 'بَيْنَ طَالِبَتَيْنِ', 'dars94-holat', 15),
    (95, '/mnt/user-data/outputs/lesson95/index.html', 'Адабий араб тили ва унинг таъсири', 'الْعَرَبِيَّةُ الْفَصِيحَةُ وَأَثَرُهَا', 'dars95-holat', 14),
    (96, '/mnt/user-data/outputs/lesson96/index.html', 'Илм ўрганиш учун сафар қилиш', 'السَّفَرُ لِطَلَبِ الْعِلْمِ', 'dars96-holat', 12),
    (97, '/mnt/user-data/outputs/lesson97/index.html', 'Араб тили жаҳон тили', 'الْعَرَبِيَّةُ لُغَةٌ عَالَمِيَّةٌ', 'dars97-holat', 15),
    (98, '/mnt/user-data/outputs/lesson98/index.html', 'Мукофотлардан хурсанд бўлиш', 'الْفَرْحَةُ بِالْجَوَائِزِ', 'dars98-holat', 13),
    (99, '/mnt/user-data/outputs/lesson99/index.html', 'Мукофотларнинг турлари', 'أَنْوَاعُ الْجَوَائِزِ', 'dars99-holat', 17),
    (100, '/mnt/user-data/outputs/lesson100/index.html', 'Идеал ўқувчини танлаш', 'اِخْتِيَارُ الطَّالِبِ الْمِثَالِيِّ', 'dars100-holat', 17),
    (101, '/mnt/user-data/outputs/lesson101/index.html', 'Қирол Файсал халқаро мукофоти', 'جَائِزَةُ الْمَلِكِ فَيْصَلٍ الْعَالَمِيَّةُ', 'dars101-holat', 18),
    (102, '/mnt/user-data/outputs/lesson102/index.html', 'Халқаро интернет тармоғи', 'الشَّبَكَةُ الدَّوْلِيَّةُ', 'dars102-holat', 27),
    (103, '/mnt/user-data/outputs/lesson103/index.html', 'Қадимдаги ва ҳозирдаги транспорт ва алоқа воситалари', 'وَسَائِلُ النَّقْلِ وَالِاتِّصَالِ قَدِيماً وَحَدِيثاً', 'dars103-holat', 40),
]

LISTEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103]
HDRD = '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/hdr'
HCFG = json.load(open(HDRD + '/hcfg.json'))
DROP0 = {70, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103}
TITLE = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0, 13: 0, 14: 0, 15: 0, 16: 0, 17: 0, 18: 0, 19: 0, 70: 1, 71: 0, 72: 0, 73: 0, 74: 1, 75: 1, 76: 1, 77: 1, 78: 1, 79: 1, 80: 1, 81: 1, 82: 1, 83: 1, 84: 1, 85: 1, 86: 1, 87: 1, 88: 1, 89: 1, 90: 1, 91: 1, 92: 1, 93: 1, 94: 1, 95: 1, 96: 1, 97: 1, 98: 1, 99: 1, 100: 1, 101: 1, 102: 1, 103: 1}  # mavzu qatori  # 0-qatori «الدرس …» — sarlavha bilan takrorlanmasin
U1 = ('الْوَحْدَةُ الْأُولَى: التَّحِيَّةُ وَالتَّعَارُفُ', '1-боб: Саломлашиш ва танишиш')
U12 = ('الْوَحْدَةُ الثَّانِيَةُ: الْأُسْرَةُ', '2-боб: Оила')
U13 = ('الْوَحْدَةُ الثَّالِثَةُ: السَّكَنُ', '3-боб: Уй-жой')
U14 = ('الْوَحْدَةُ الرَّابِعَةُ: الْحَيَاةُ الْيَوْمِيَّةُ', '4-боб: Кундалик ҳаёт')
U15 = ('الْوَحْدَةُ الْخَامِسَةُ: الطَّعَامُ وَالشَّرَابُ', '5-боб: Таом ва ичимлик')
U16 = ('الْوَحْدَةُ السَّادِسَةُ: الصَّلَاةُ', '6-боб: Намоз')
U21 = ('الْوَحْدَةُ الْأُولَى: الْعِنَايَةُ بِالصِّحَّةِ', '1-боб: Соғлиққа эътибор')
U22 = ('الْوَحْدَةُ الثَّانِيَةُ: التَّرْوِيحُ عَنِ النَّفْسِ', '2-боб: Ўзига дам бериш')
U23 = ('الْوَحْدَةُ الثَّالِثَةُ: اَلْحَيَاةُ الزَّوْجِيَّةُ', '3-боб: Оилавий ҳаёт')
U24 = ('الْوَحْدَةُ الرَّابِعَةُ: اَلْحَيَاةُ فِي الْمَدِينَةِ', '4-боб: Шаҳардаги ҳаёт')
U25 = ('الْوَحْدَةُ الْخَامِسَةُ: اَلْعِلْمُ وَالتَّعَلُّمُ', '5-боб: Илм ва таълим олиш')
U26 = ('الْوَحْدَةُ السَّادِسَةُ: الْمِهَنُ', '6-боб: Касблар')
U27 = ('الْوَحْدَةُ السَّابِعَةُ: اللُّغَةُ الْعَرَبِيَّةُ', '7-боб: Араб тили')
U28 = ('الْوَحْدَةُ الثَّامِنَةُ: الْجَوَائِزُ', '8-боб: Мукофотлар')
U29 = ('الْوَحْدَةُ التَّاسِعَةُ: اَلْعَالَمُ قَرْيَةٌ صَغِيرَةٌ', '9-боб: Дунё — кичик қишлоқ')
# Dars boshi: bismillah, keyin dars raqami va mavzu. Ваҳда nomi faqat ваҳданинг 1-darsida (SHOWU) yoziladi.
SHOWU = {1, 7, 10, 13, 16, 19, 70, 74, 78, 82, 86, 90, 94, 98, 102}
TKNEW = {l[0] for l in LESSONS}  # Таркиб: yangi ko'rinish (tarkib2.js) — hamma darslarda
TK3_ESKI = set()  # eski Таркибда qoladigan darslar — bo'sh: hamma darslar, yangilari ham, tarkib3.js da (19.11.2026, foydalanuvchi). Oldin: TK3 = {97} — Таркиб: fiqhdagi yangi ko'rinish (tarkib3.js, docs/tarkib-korinishi.md 12) — sinov, faqat shu darslarda
TOPIC = {1: 'topic_hiwar.mp3', 2: 'topic_hiwar.mp3', 3: 'topic_hiwar.mp3', 4: 'topic_hiwar.mp3', 5: 'topic_hiwar.mp3', 6: 'topic_hiwar.mp3', 7: 'topic_hiwar.mp3', 8: 'topic_hiwar.mp3', 9: 'topic_hiwar.mp3', 10: 'topic_hiwar.mp3', 11: 'topic_hiwar.mp3', 12: 'topic_hiwar.mp3', 13: 'topic_hiwar.mp3', 14: 'topic_hiwar.mp3', 15: 'topic_hiwar.mp3', 16: 'topic_hiwar.mp3', 17: 'topic_hiwar.mp3', 18: 'topic_hiwar.mp3', 19: 'topic_hiwar.mp3'}  # МАВЗУ (حِوَارْ) ovozi — ElevenLabs Mehdi VO, vaqf bilan; sarlavhadan keyin qo'shiladi  # Таркиб'нинг янги кўриниши (tarkib2.js) — синов
LN = {3: 'اَلدَّرْسُ الثَّالِثُ', 4: 'اَلدَّرْسُ الرَّابِعُ', 5: 'اَلدَّرْسُ الْخَامِسُ', 6: 'اَلدَّرْسُ السَّادِسُ'}  # 3–4-darslar: raqam ElevenLabs (Mehdi) bilan qo'shilgan (hdr/mk_hnum.py); h3/h4 dagi eski «الْحِوَارُ» (cf[2]…) kesiladi, mavzu — matndagi حِوَارٌ
HDR = {3: (('الْحِوَارُ', 'Суҳбат'), ''), 4: (('الْحِوَارُ', 'Суҳбат'), ''), 5: (('الْحِوَارُ', 'Суҳбат'), ''), 6: (('الْحِوَارُ', 'Суҳбат'), ''), 1: (U1, 'اَلدَّرْسُ الْأَوَّلُ'), 7: (U12, 'اَلدَّرْسُ السَّابِعُ'), 8: (U12, 'اَلدَّرْسُ الثَّامِنُ'), 9: (U12, 'اَلدَّرْسُ التَّاسِعُ'), 10: (U13, 'اَلدَّرْسُ الْعَاشِرُ'), 11: (U13, 'اَلدَّرْسُ الْحَادِيَ عَشَرَ'), 12: (U13, 'اَلدَّرْسُ الثَّانِيَ عَشَرَ'), 13: (U14, 'اَلدَّرْسُ الثَّالِثَ عَشَرَ'), 14: (U14, 'اَلدَّرْسُ الرَّابِعَ عَشَرَ'), 15: (U14, 'اَلدَّرْسُ الْخَامِسَ عَشَرَ'), 16: (U15, 'اَلدَّرْسُ السَّادِسَ عَشَرَ'), 17: (U15, 'اَلدَّرْسُ السَّابِعَ عَشَرَ'), 18: (U15, 'اَلدَّرْسُ الثَّامِنَ عَشَرَ'), 19: (U16, 'اَلدَّرْسُ التَّاسِعَ عَشَرَ'), 2: (U1, 'اَلدَّرْسُ الثَّانِي'), 70: (U21, 'اَلدَّرْسُ السَّبْعُونَ'), 71: (U21, 'اَلدَّرْسُ الْحَادِي وَالسَّبْعُونَ'),
       72: (U21, 'اَلدَّرْسُ الثَّانِي وَالسَّبْعُونَ'), 73: (U21, 'اَلدَّرْسُ الثَّالِثُ وَالسَّبْعُونَ'),
       74: (U22, 'اَلدَّرْسُ الرَّابِعُ وَالسَّبْعُونَ'), 75: (U22, 'اَلدَّرْسُ الْخَامِسُ وَالسَّبْعُونَ'), 76: (U22, 'اَلدَّرْسُ السَّادِسُ وَالسَّبْعُونَ'), 77: (U22, 'اَلدَّرْسُ السَّابِعُ وَالسَّبْعُونَ'),
       78: (U23, 'اَلدَّرْسُ الثَّامِنُ وَالسَّبْعُونَ'), 79: (U23, 'اَلدَّرْسُ التَّاسِعُ وَالسَّبْعُونَ'), 80: (U23, 'اَلدَّرْسُ الثَّمَانُونَ'), 81: (U23, 'اَلدَّرْسُ الْحَادِي وَالثَّمَانُونَ'), 83: (U24, 'اَلدَّرْسُ الثَّالِثُ وَالثَّمَانُونَ'),
       82: (U24, 'اَلدَّرْسُ الثَّانِي وَالثَّمَانُونَ'),
       84: (U24, 'اَلدَّرْسُ الرَّابِعُ وَالثَّمَانُونَ'),
       85: (U24, 'اَلدَّرْسُ الْخَامِسُ وَالثَّمَانُونَ'),
       86: (U25, 'اَلدَّرْسُ السَّادِسُ وَالثَّمَانُونَ'),
       87: (U25, 'اَلدَّرْسُ السَّابِعُ وَالثَّمَانُونَ'),
       88: (U25, 'اَلدَّرْسُ الثَّامِنُ وَالثَّمَانُونَ'),
       89: (U25, 'اَلدَّرْسُ التَّاسِعُ وَالثَّمَانُونَ'),
       90: (U26, 'اَلدَّرْسُ التِّسْعُونَ'), 91: (U26, 'اَلدَّرْسُ الْحَادِي وَالتِّسْعُونَ'), 92: (U26, 'اَلدَّرْسُ الثَّانِي وَالتِّسْعُونَ'),
       93: (U26, 'اَلدَّرْسُ الثَّالِثُ وَالتِّسْعُونَ'), 94: (U27, 'اَلدَّرْسُ الرَّابِعُ وَالتِّسْعُونَ'), 95: (U27, 'اَلدَّرْسُ الْخَامِسُ وَالتِّسْعُونَ'), 96: (U27, 'اَلدَّرْسُ السَّادِسُ وَالتِّسْعُونَ'), 97: (U27, 'اَلدَّرْسُ السَّابِعُ وَالتِّسْعُونَ'), 98: (U28, 'اَلدَّرْسُ الثَّامِنُ وَالتِّسْعُونَ'), 99: (U28, 'اَلدَّرْسُ التَّاسِعُ وَالتِّسْعُونَ'), 100: (U28, 'اَلدَّرْسُ الْمِائَةُ'), 101: (U28, 'اَلدَّرْسُ الْحَادِي بَعْدَ الْمِائَةِ'), 102: (U29, 'اَلدَّرْسُ الثَّانِي بَعْدَ الْمِائَةِ'),
       103: (U29, 'اَلدَّرْسُ الثَّالِثُ بَعْدَ الْمِائَةِ')}

UNIT = {1: 'k1b1', 2: 'k1b1', 3: 'k1b1', 4: 'k1b1', 5: 'k1b1', 6: 'k1b1', 7: 'k1b2', 8: 'k1b2', 9: 'k1b2', 10: 'k1b3', 11: 'k1b3', 12: 'k1b3', 13: 'k1b4', 14: 'k1b4', 15: 'k1b4', 16: 'k1b5', 17: 'k1b5', 18: 'k1b5', 19: 'k1b6', 70: 'k2b1', 71: 'k2b1', 72: 'k2b1', 73: 'k2b1', 74: 'k2b2', 75: 'k2b2', 76: 'k2b2', 77: 'k2b2', 78: 'k2b3', 79: 'k2b3', 80: 'k2b3', 81: 'k2b3', 82: 'k2b4', 83: 'k2b4', 84: 'k2b4', 85: 'k2b4', 86: 'k2b5', 87: 'k2b5', 88: 'k2b5', 89: 'k2b5', 90: 'k2b6', 91: 'k2b6', 92: 'k2b6', 93: 'k2b6', 94: 'k2b7', 95: 'k2b7', 96: 'k2b7', 97: 'k2b7', 98: 'k2b8', 99: 'k2b8', 100: 'k2b8', 101: 'k2b8', 102: 'k2b9', 103: 'k2b9'}
# kalit: [yorliq, arabcha nomi, kitob, belgi foni]
UNITS = {'k1b1': ['1-БОБ', 'التَّحِيَّةُ وَالتَّعَارُفُ', '1-КИТОБ', '#E3F2EA', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k1b2': ['2-БОБ', 'الْأُسْرَةُ', '1-КИТОБ', '#F4ECE0', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k1b3': ['3-БОБ', 'السَّكَنُ', '1-КИТОБ', '#E6EEF4', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k1b4': ['4-БОБ', 'الْحَيَاةُ الْيَوْمِيَّةُ', '1-КИТОБ', '#F5EAF2', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k1b5': ['5-БОБ', 'الطَّعَامُ وَالشَّرَابُ', '1-КИТОБ', '#F7EDE2', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k1b6': ['6-БОБ', 'الصَّلَاةُ', '1-КИТОБ', '#E4F2EA', '1', 'الْكِتَابُ الْأَوَّلُ'],
         'k2b1': ['1-БОБ', 'الْعِنَايَةُ بِالصِّحَّةِ', '2-КИТОБ', '#FDE8E4', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b2': ['2-БОБ', 'التَّرْوِيحُ عَنِ النَّفْسِ', '2-КИТОБ', '#E4EEF8', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b3': ['3-БОБ', 'اَلْحَيَاةُ الزَّوْجِيَّةُ', '2-КИТОБ', '#F3F0DC', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b4': ['4-БОБ', 'اَلْحَيَاةُ فِي الْمَدِينَةِ', '2-КИТОБ', '#E6EFE2', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b5': ['5-БОБ', 'اَلْعِلْمُ وَالتَّعَلُّمُ', '2-КИТОБ', '#E2F0EA', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b6': ['6-БОБ', 'الْمِهَنُ', '2-КИТОБ', '#F3EBDD', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b7': ['7-БОБ', 'اللُّغَةُ الْعَرَبِيَّةُ', '2-КИТОБ', '#E7EEF6', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b8': ['8-БОБ', 'الْجَوَائِزُ', '2-КИТОБ', '#F6EED8', '2', 'الْكِتَابُ الثَّانِي'],
         'k2b9': ['9-БОБ', 'اَلْعَالَمُ قَرْيَةٌ صَغِيرَةٌ', '2-КИТОБ', '#E3F0F0', '2', 'الْكِتَابُ الثَّانِي']}
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT, exist_ok=True)
font_b64 = None
AUD = []

HEAD_ADD = '''<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0f766e">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<link rel="stylesheet" href="shell.css">
<script src="tg.js" data-key="{key}" data-home="{home}"></script>
<style>
.home{{display:inline-block;margin:2px 0 4px;font-size:14px;color:var(--ac);text-decoration:none}}
</style>
</head>'''

for num, src, uz, ar, key, nq in LESSONS:
    s = open(src, encoding='utf-8').read()
    # manba yorliqlari o'quvchiga kerak emas
    s = s.replace('<div class="qmn">📘 белгилидан бошқалари — Ҳужжатда йўқ, умумий наҳв китобларидан</div>', '')
    s = s.replace('<div class="qmn">Ҳужжатда йўқ — умумий наҳв китобларидан</div>', '')
    s = s.replace('📘 Бизнинг китобда (65-дарс) — саҳифада шу:', '✅ Саҳифада шу:')
    # 29.11.2026 (99-dars eski kartada chiqdi): harakat savoli kartasi — 26.11.2026 dagi ko'rinish (savol tepada «Белгиланган сўз қандай
    # ўқилади?», «Савол N / M» tagida «Тўғри: N»; docs/texnik/23-savollar.md «Savol ko'rinishi»). outputs/lessonNN qoliplari eski — shu yerda yangilanadi.
    for x, y in (("<span>Савол '+(qi+1)+' / '+QZ.length+''+'</span><button onclick=\"qgo(1)\">›</button></div>';",
                  "<span class=\"qhd\"><span>Савол '+(qi+1)+' / '+QZ.length+''+'</span><span>Тўғри: '+qsc+'</span></span><button onclick=\"qgo(1)\">›</button></div>';"),
                 ("nv+'<div class=\"qhd\"><span></span><span>Тўғри: '+qsc+'</span></div>'+",
                  "nv+'<div class=\"qsv\">Белгиланган сўз қандай ўқилади?</div>'+"),
                 (".qhd{display:flex;justify-content:space-between;font-size:13px;color:var(--mu);margin-bottom:8px}",
                  ".qhd{display:flex;flex-direction:column;align-items:center;line-height:1.3}.qhd span:last-child{font-size:12.5px;color:var(--mu)}"
                  ".qsv{font-size:19px;font-weight:700;line-height:1.4;color:var(--tx);margin:6px 0 10px}")):
        s = s.replace(x, y)
    a = s.find('<!DOCTYPE html>')
    b = s.find('</body>\n</html>', a)
    assert a > 0 and b > a
    if font_b64 is None:
        i = s.find('window.DARSFONT="') + 17
        font_b64 = s[i:s.find('"', i)]
    doc = s[a:b]
    assert doc.count('</head>') == 1
    home = './#k' + UNITS[UNIT[num]][4] if num in UNIT else './'
    doc = doc.replace('</head>', HEAD_ADD.format(key=key, home=home))
    assert doc.count('<h1>') == 1
    doc = doc.replace('<h1>', '<a class="home" href="' + home + '">‹ Дарслар</a>\n<h1>')
    t0 = s.find('<script>window.DARSFONT=')
    t1 = s.rfind('</body></html>')
    assert t0 > b and t1 > t0
    tail = s[t0:t1]
    tail = re.sub(r'window\.DARSFONT="[^"]*"', 'window.DARSFONT=""', tail)
    tail, nf = re.subn(r'var m=\[0,window\.DARSFONT\|\|""\];if\(!m\[1\]\)\{say\("[^"]*"\);return\}(if\(!window\.FontFace\)\{say\("[^"]*"\);return\})\s*var bin=atob\(m\[1\]\),u=new Uint8Array\(bin\.length\);for\(var i=0;i<bin\.length;i\+\+\)u\[i\]=bin\.charCodeAt\(i\);\s*var f=new FontFace\("DarsNaskh",u\.buffer\);',
                       lambda m: m.group(1) + 'var f=new FontFace("DarsNaskh","url(naskh.woff)");', tail)
    assert nf == 1, (num, nf)
    assert tail.count('if(S.tab&&S.tab!=1)tab(S.tab);') + doc.count('if(S.tab&&S.tab!=1)tab(S.tab);') == 1, num
    tail = tail.replace('if(S.tab&&S.tab!=1)tab(S.tab);', '')
    doc = doc.replace('if(S.tab&&S.tab!=1)tab(S.tab);', '')
    doc += tail
    # Таркиб режими: сўз ости ёзувлари, қавслар, гап тури
    doc, TKG, TKT = tarkib.apply(doc)
    doc = doc.replace('>Тартиб</button>', '>Таркиб</button>')
    # so'zni bosganda ovoz chiqmaydi (avtomatik kesilgan ovozlar noaniq edi) — faqat belgilanadi
    assert doc.count('hl(+q[0],[+q[1]]);pw(+q[0],+q[1])') == 1, num
    doc = doc.replace('hl(+q[0],[+q[1]]);pw(+q[0],+q[1])', 'hl(+q[0],[+q[1]])')
    doc = doc.replace('👆 Босинг — эшитасиз<br>', '')
    # 15.11.2026: so'z oynasi (zo*, 12.11.2026) va Машқда «🔊 Тинглаш»siz #qb (11.11.2026) — tayyor sahifalarga qo'lda o'tkazilgan edi,
    # andoza va genNN natijasida yo'q; endi shu yerda qo'yiladi (zo_patch.json: [eski, yangi] juftlari, 96.html dan olingan).
    # Eski bo'lak topilmasa (eski andozali dars) — tegilmaydi; 97 dan boshlab yangi darsda bo'lishi shart.
    for _o, _n in ZO:
        if _o in doc: assert doc.count(_o) == 1, num; doc = doc.replace(_o, _n)
    if num >= 97: assert 'function zoX(' in doc and '🔊 Тинглаш' not in doc and 'function pw(' not in doc, num
    am = re.search(r'src="data:audio/mpeg;base64,([A-Za-z0-9+/=]+)"', doc)
    assert am and doc.count('data:audio/mpeg;base64,') == 1, num
    ab = base64.b64decode(am.group(1))
    doc = doc[:am.start()] + 'src="__AUDIO__"' + doc[am.end():]
    import hashlib, subprocess, tempfile
    if num in HDR:
        # sarlavha (bismillah + bob + dars) asosiy audioning boshiga qo'shiladi; TM vaqtlari suriladi
        mt = list(re.finditer(r'\bTM=\[\[', doc)); assert len(mt) == 1, (num, len(mt)); i = mt[0].start() + 3
        TMv, e = json.JSONDecoder().raw_decode(doc, i)
        drop0 = num in DROP0
        if drop0:
            TMv = [x for x in TMv if x[0] != 0]
        tcut = max(0.0, TMv[0][2] - 0.3) if drop0 else 0.0
        td = tempfile.mkdtemp()
        open(td + '/m.mp3', 'wb').write(ab)
        hp = '%s/h%d.mp3' % (HDRD, num)
        dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))
        hd = dur(hp)
        (ua, uu), la = HDR[num]
        cf = HCFG[str(num)]
        s0, s1 = cf[0], cf[1]
        if num in LN:
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hp, '-af', 'atrim=0:%.3f' % cf[2], '-ac', '1', '-b:a', '64k', td + '/hh.mp3'], check=True)
            hp = td + '/hh.mp3'
            hd = dur(hp)
            rows = [{'a': LN[num], 'u': '%d-дарс' % num, 't': [s0, round(hd, 2)]}]
        elif num in SHOWU:
            rows = [{'a': ua, 'u': uu, 't': [s0, s1]}, {'a': la, 'u': '%d-дарс' % num, 't': [s1, round(hd, 2)]}]
        else:
            # ваҳда qismi (s0…s1) ovozdan kesiladi
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hp, '-filter_complex',
                            '[0:a]atrim=0:%.3f,asetpts=PTS-STARTPTS[a];[0:a]atrim=%.3f,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[o]' % (s0, s1),
                            '-map', '[o]', '-ac', '1', '-b:a', '64k', td + '/hh.mp3'], check=True)
            hp = td + '/hh.mp3'
            hd = dur(hp)
            rows = [{'a': la, 'u': '%d-дарс' % num, 't': [s0, round(hd, 2)]}]
        he = hd  # sarlavha qatorlari oxiri
        tp = None
        if num in TOPIC:
            def meanv(p):
                r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
                return float(re.search(r'mean_volume: (-?[\d.]+)', r).group(1))
            src_t = HDRD + '/' + TOPIC[num]
            g = meanv(hp) - meanv(src_t)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hp, '-i', src_t, '-filter_complex',
                            '[0:a]aformat=sample_rates=44100:channel_layouts=mono[a];anullsrc=r=44100:cl=mono,atrim=0:0.45[s];'
                            '[1:a]volume=%.2fdB,alimiter=limit=0.95,aformat=sample_rates=44100:channel_layouts=mono[b];[a][s][b]concat=n=3:v=0:a=1[o]' % g,
                            '-map', '[o]', '-ac', '1', '-b:a', '64k', td + '/ht.mp3'], check=True)
            tp = [round(hd + 0.45, 2), round(dur(td + '/ht.mp3'), 2)]
            hp = td + '/ht.mp3'
            hd = dur(hp)
        GAPH = 0.4
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hp, '-i', td + '/m.mp3', '-filter_complex',
                        '[0:a]aformat=sample_rates=44100:channel_layouts=mono[a];anullsrc=r=44100:cl=mono,atrim=0:%.2f[s];'
                        '[1:a]atrim=%.3f,asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=mono[b];[a][s][b]concat=n=3:v=0:a=1[o]' % (GAPH, tcut),
                        '-map', '[o]', '-ac', '1', '-b:a', '64k', td + '/o.mp3'], check=True)
        ab = open(td + '/o.mp3', 'rb').read()
        sh = hd + GAPH - tcut
        TMv = [x[:2] + [round(v + sh, 2) for v in x[2:]] for x in TMv]
        if tp:
            TMv = [x for x in TMv if x[0] != 0]
            TMv.insert(0, [0, 0, tp[0], tp[1], tp[1]])
        doc = doc[:i] + json.dumps(TMv) + doc[e:]
        if drop0:
            doc = doc.replace('</head>', '<style>#tx>.ln:first-child{display:none}</style></head>', 1)
        HJS = '<script>window.HDR=' + json.dumps({'s0': s0, 'e': round(he, 2), 'rows': rows}, ensure_ascii=False) + '</script>\n<script src="hdr.js"></script>\n'
    else:
        HJS = ''
    an = 'a%s-%s.mp3' % (num, hashlib.md5(ab).hexdigest()[:8])
    open(os.path.join(OUT, an), 'wb').write(ab)
    AUD.append(an)
    doc = doc.replace('src="__AUDIO__"', 'src="' + an + '"', 1)
    if num in TITLE:
        k = TITLE[num] + 1
        sel = '#tx>.ln:nth-child(%d)' % k
        doc = doc.replace('</head>', '<style>' + sel + '{background:linear-gradient(180deg,rgba(15,122,79,.10),rgba(15,122,79,.03));border:1.5px solid rgba(15,122,79,.35);text-align:center;padding-top:22px;position:relative}'
                          + sel + '::before{content:"МАВЗУ";position:absolute;top:7px;left:0;right:0;text-align:center;font-size:11px;font-weight:800;letter-spacing:.14em;color:var(--ac)}'
                          + sel + ' .ws{justify-content:center}' + sel + ' .ws span{font-weight:700;color:var(--ac);font-size:calc(var(--fs,22px) + 6px)}'
                          + sel + ' .tr{text-align:center;font-weight:600;color:var(--tx)}</style></head>', 1)
    doc += HJS + '<script src="sarflink.js"></script>\n'
    doc += '<script>window.TKG=' + json.dumps(TKG, ensure_ascii=False) + ';window.TKT=' + json.dumps(TKT, ensure_ascii=False) + ';window.TKU=' + json.dumps(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tku.json'))).get(str(num), {}), ensure_ascii=False) + '</script>\n<script src="%s"></script>\n' % ('tarkib2.js' if num in TKNEW else 'tarkib.js')
    # joy faqat oxirgi ochilgan darsda eslab qolinadi; boshqa darslar boshidan ochiladi
    m_tg = re.search(r'<script src="tg.js" data-key="([^"]+)"[^>]*></script>', doc)
    if m_tg:
        JOY = '<script>(function(){try{var K="%s",N="%s",L=localStorage;if(L.getItem("joy-dars")!==N){var S=JSON.parse(L.getItem(K)||"{}")||{};if(S.at!=null||S.pos||S.tab){delete S.at;delete S.pos;delete S.tab;L.setItem(K,JSON.stringify(S))}}L.setItem("joy-dars",N)}catch(e){}})()</script>' % (m_tg.group(1), num)
        doc = doc[:m_tg.end()] + JOY + doc[m_tg.end():]
    doc += '<script src="shell.js"></script>\n'
    if num not in TK3_ESKI:
        doc += '<script>window.TK3=1</script><script src="tarkib3.js"></script>\n'
    if num in LISTEN:
        doc += ('<style>.dh .lq{width:44px;height:44px;flex:none;border-radius:22px;border:1px solid var(--bd);background:var(--cd);color:var(--ac);display:flex;align-items:center;justify-content:center;text-decoration:none;margin-right:6px}</style>'
                '<script>(function(){var d=document.querySelector(".dh"),q=d&&d.querySelector(".q");if(!q)return;var a=document.createElement("a");a.className="lq";a.href="tinglash.html?d=%d";a.setAttribute("aria-label","Тинглаш");'
                'a.innerHTML=\'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="5" height="7" rx="2" fill="currentColor"/><rect x="16" y="14" width="5" height="7" rx="2" fill="currentColor"/></svg>\';d.insertBefore(a,q)})()</script>\n') % num
    doc += '<script>if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){})</script>\n</body>\n</html>\n'
    open('%s/%s.html' % (OUT, num), 'w', encoding='utf-8').write(doc)

open(OUT + '/naskh.woff', 'wb').write(base64.b64decode(font_b64))
for f in ('icon-192.png', 'icon-512.png', 'icon-maskable-512.png'):
    shutil.copy(os.path.join(HERE, f), OUT)

shutil.copytree(os.path.join(HERE, '..', 'fq'), OUT + '/fq')  # fe'l testi audiolari (bot uchun)
# fel.html — guruhdagi kunlik fe'l testi (bot ishi): saytga ko'chiriladi, lekin ilova fayllari (sw FILES) ro'yxatida yo'q (14.11.2026; docs/texnik.md 8)
for f in ('tg.js', 'shell.js', 'shell.css', 'hdr.js', 'sarflink.js', 'fel.html', 'tarkib.js', 'tarkib2.js', 'tarkib3.js'):
    shutil.copy(os.path.join(HERE, f), OUT)
idx = open(os.path.join(HERE, 'index.tpl.html'), encoding='utf-8').read()
idx = idx.replace('__LESSONS__', json.dumps([{"n": l[0], "uz": l[2], "ar": l[3], "key": l[4], "q": l[5], "u": UNIT.get(l[0], 0)} for l in LESSONS], ensure_ascii=False))
idx = idx.replace('__UNITS__', json.dumps(UNITS, ensure_ascii=False))
open(OUT + '/index.html', 'w', encoding='utf-8').write(idx)

json.dump({
    "name": "نور الطالب", "short_name": "نور الطالب", "lang": "uz",
    "start_url": "./", "scope": "./", "display": "standalone",
    "background_color": "#f6f3ec", "theme_color": "#0f766e",
    "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
              {"src": "icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
              {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]
}, open(OUT + '/manifest.webmanifest', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

LD = os.path.join(HERE, '..', 'listen')
LST = []
for n in LISTEN:
    L0 = [l for l in LESSONS if l[0] == n][0]
    if not os.path.exists(os.path.join(LD, 'l%d.mp3' % n)): continue  # skretchpadda yo'q (repoda bor) — tinglash.html repodagisi asosiy
    ab = open(os.path.join(LD, 'l%d.mp3' % n), 'rb').read()
    fn = 'l%d-%s.mp3' % (n, hashlib.md5(ab).hexdigest()[:8])
    open(os.path.join(OUT, fn), 'wb').write(ab); AUD.append(fn)
    J = json.load(open(os.path.join(LD, 'l%d.json' % n), encoding='utf-8'))
    LST.append({'n': n, 'uz': L0[2], 'ar': L0[3], 'f': fn, 'm': J['m'], 'l': J['l']})
    vp = os.path.join(LD, 'v%d.mp3' % n)  # lug'at yo'lagi (bo'lsa)
    if os.path.exists(vp):
        vb = open(vp, 'rb').read(); vf = 'v%d-%s.mp3' % (n, hashlib.md5(vb).hexdigest()[:8])
        open(os.path.join(OUT, vf), 'wb').write(vb); AUD.append(vf)
        VJ = json.load(open(os.path.join(LD, 'v%d.json' % n), encoding='utf-8'))
        LST[-1]['v'] = {'f': vf, 'm': VJ['m'], 'l': VJ['l']}
tp = open(os.path.join(HERE, 'tinglash.tpl.html'), encoding='utf-8').read().replace('__LIST__', json.dumps(LST, ensure_ascii=False))
open(OUT + '/tinglash.html', 'w', encoding='utf-8').write(tp)

files = ['./', 'index.html', 'tinglash.html', 'yoriqnoma.html', 'nahv.html', 'soat.html', 'soat-data.js', 'takror.html', 'takror.js', 'baza.js', 'yol.html', 'sozlamalar.html', 'qobiq.js', 'qollanma.js', 'qol/mavzu.js', 'qol/mavzu-ru.js', 'qoidalar.html', 'reyting.html', 'yana.html', 'data/lugat.json', 'data/mashq.json', 'data/darslar.json', 'data/ikonka.json', 'tg.js', 'shell.js', 'shell.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'] + \
        ['%s.html' % l[0] for l in LESSONS] + ['sarf.html', 'data/soz-kitob.json', 'sarflink.js', 'tarkib.js', 'tarkib2.js', 'tarkib3.js', 'hdr.js', 'naskh.woff'] + \
        [f for f in ['fiqh.html', 'fkitob.html'] + sorted(os.path.basename(x) for x in __import__('glob').glob(OUT + '/f[0-9]*.html')) if os.path.exists(os.path.join(OUT, f))] + \
        [f for f in ['ru.js', 'ru-index.js'] if os.path.exists(os.path.join(OUT, f))]  # ruscha (src/ru); ruN.html oldindan yuklanmaydi (24.11.2026); audio (AUD) versiyaga kirmaydi — sw.js o'zi keshlaydi
sw = open(os.path.join(HERE, 'sw.tpl.js'), encoding='utf-8').read()
sw = sw.replace('__VER__', VER).replace('__FILES__', json.dumps(files))
open(OUT + '/sw.js', 'w', encoding='utf-8').write(sw)

print('ok', sorted(os.listdir(OUT)))
