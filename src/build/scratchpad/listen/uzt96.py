# -*- coding: utf-8 -*-
# 96-dars «ЎЗ» (UZT; uzt89.py dan, 11.11.2026): 1-qadam — o'zbekcha bo'laklarni align/in ga; 2-qadam (--fin) — UZT ni NN.html ga yozish.
import os, sys, json, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_t import *
from lat import lat
N = int(sys.argv[1]); R = next((p for p in (os.environ.get('R'), '/home/claude/arab-tili', '/home/user/arab-tili') if p and os.path.isdir(p)), os.getcwd()); S = os.path.dirname(HERE)
J = json.load(open(HERE + '/l%d.json' % N))
LF = [f for f in os.listdir(R) if re.match(r'l%d-[0-9a-f]{8}\.mp3$' % N, f)][0]
UZ = {m[0]: (m[2], m[3]) for m in J['m'] if m[1] == 'uz'}
SAY = {19: {1: 'Besh mahalgi namozni qayerda oʻqiysan?'}, 103: {8: 'Dunyo olti qitʼadan tashkil topgan boʻlib, uning aholisi olti milliarddan ortiq insonni tashkil etadi.', 16: 'Bir muddat oʻtgach, inson toʻrtta gʻildiragi boʻlgan, motorsiz harakatlanadigan kichik aravachalarni yasadi.'},
       89: {10: 'Arab davlatlarining koʻpida taʼlim bosqichlari toʻrt bosqichdan iborat.', 12: 'Baʼzi arab yurtlarida oʻquvchilar boshlangʻich maktabdan oldin yasli, soʻng bogʻcha, keyin esa tayyorlovga boradi.',
            13: 'Oʻquvchilar boshlangʻich maktabga, odatda, olti yoshligida boradi.', 14: 'Boshlangʻich bosqichdagi taʼlim yillari olti yilga yetadi.',
            15: 'Oʻrta bosqichdagi taʼlim yillari uch yilga yetadi. Kollej bosqichida ham xuddi shunday.', 16: 'Universitet bosqichiga kelsak, u toʻrt yildan olti yilgacha boʻladi.',
            18: 'Talaba universitet diplomini juda yaxshi yoki aʼlo baho bilan qoʻlga kiritganidan keyin magistrlik, soʻng doktorlik diplomini qoʻlga kiritish uchun eng oliy taʼlimga kiradi.',
            19: 'Boshqa jihatdan qaraganda, arab yurtlarida taʼlimning ikki turi mavjud.'},
       88: {10: 'Paygʻambar sollallohu alayhi vasallam ham musulmonlarni hadislarining koʻpida Ilm oʻrganish har bir musulmonga farzdir, degan soʻzlari kabi ilm oʻrganishga chaqirganlar.'}, 84: {7: 'Uchinchi svetoforga yetganda Xolid ibn Valid yoʻli boʻylab chapga buriling.', 9: 'Birinchi aylanaga yetganda oʻsha yoʻlning oʻzi boʻylab ortga qayting.', 10: 'Birinchi aylanaga yetganda oʻsha yoʻlning oʻzi boʻylab ortga qaytaman.', 15: 'Davom etavering. Shunda ikki yuz metrdan keyin oʻng tomoningizda universitet kasalxonasini koʻrasiz.', 16: 'Davom etaveraman. Ikki yuz metrdan keyin esa oʻng tomonimda universitet kasalxonasini koʻraman.'}, 85: {8: 'Tokio Yaponiyaning poytaxti boʻlib, aholisining soni taxminan oʻn million odamga yetadi.', 11: 'Tokio shahri milodiy bir ming toʻrt yuz yetmish beshinchi yilda qurilgan.', 14: 'Aholisining soni esa qariyb sakkiz million odamga yetadi.', 21: 'Nyu-York aholisining soni taxminan yetti million shaxsga yetadi.'}, 80: {7: 'Sen doimo: U odobli, itoatli va yaxshi ayol, der eding. Nima boʻldi?'}, 83: {18: 'Milodiy oʻn toʻqqizinchi asrda dunyo aholisining qariyb ikki yarim foizi shaharlarda yashardi.', 19: 'Keyin esa bu nisbat milodiy bir ming toʻqqiz yuz saksoninchi yilda qariyb qirq foizga yetgan boʻlsa,', 20: 'milodiy ikki minginchi yilda ellik foizga yetdi.', 21: 'Dunyo aholisining soni milodiy ikki minginchi yilda olti milliardga yetdiki,', 22: 'bunda ularning bir milliarddan koʻprogʻi uchinchi dunyo davlatlaridagi shaharlarda yashaydi.', 23: 'Dunyo aholisi, Alloh xohlasa, milodiy ikki ming yigirma beshinchi yilda sakkiz milliarddan koʻproq odamga yetadi.', 24: 'Ulardan uchinchi dunyo aholisi esa toʻrt milliard odamga yetadi.'},
       102: {5: 'Bu, elektron pochta.'}, 8: {2: 'Ha, bu shajara. Bu paygʻambarning, sollallohu alayhi va sallam, oilasi.'}, 96: {14: 'Allohga omonatsiz!'},
       97: {29: 'Shuningdek, u dunyodagi oltinchi til boʻlib,', 30: 'Ikki yuz milliondan koʻproq arab shu tilda gaplashadi,', 31: 'Bir milliarddan koʻproq musulmonlar ibodatlarini shu tilda ado etadilar.'},
       90: {5: 'Firma oʻn ta muhandisga ehtiyoj sezadi, ammo ishlash uchun yuz ta muhandis ariza topshirgan boʻlib, ularning aksari ulkan tajribalarga ega.',
            6: 'Oʻzingga mos ishni topasan, Alloh xohlasa.',
            7: 'Otajon, muhandis boʻlishga oʻqiganimdan afsusdaman. Axir men muhandislik fakultetini ikki yil avval bitirganman, biroq hozirgacha ishlamadim.',
            10: 'Hukumat: Bu yil yoshlar uchun koʻplab ish oʻrinlari yaratiladi, deyapti.'},
       78: {15: 'Dindorini... Baraka toping, onajon! Bu paygʻambar sollallohu alayhi vasallamning: Shu bois dindorini tanla, ikki qoʻling tuproqqa qorishgur, degan soʻzlari-ku!'},
       81: {11: 'Katta oilalar yoʻq boʻlib, er, xotin va bir farzand yoki ikki farzandni oʻzida jamlaydigan kichik oilalar paydo boʻldi.'},
       76: {13: 'Faqat foydali dasturlarni bir yoki ikki soat koʻrishga toʻsiq yoʻq.'},
       75: {16: 'Paygʻambar sollallohu alayhi vasallam: Kuchli moʻmin kuchsizdan koʻra yaxshiroq va Allohga suyukliroqdir. Ammo barchasida ham yaxshilik bor, deganlar.', 18: 'Umar ibn Xattob roziyallohu anhu: Farzandlaringizga suzishni, oʻq otishni va ot minishni oʻrgatinglar, deganlar.'},   # u75/matn.json
       101: {1: 'Qirol Faysal xalqaro mukofoti.', 8: 'Qirol Faysal xayriya jamgʻarmasi hijriy bir ming uch yuz toʻqson yettinchi yildan boshlab beshta sohada beshta xalqaro mukofotni taqdim etib keladi. Ular: Islomga xizmat qilish, islomiy fanlar, arab adabiyoti, tibbiyot, tabiiy fanlar.', 9: 'Mukofot tarkibi quyidagilardan iborat: gʻolibning ismi va u mukofotga sazovor boʻlgan ishi haqida qisqacha maʼlumot yozilgan guvohnoma, oltin medal, yetti yuz ellik ming riyollik pul mukofoti.', 10: 'Qirol Faysal mukofotlarini Sharqu Gʻarb mamlakatlaridan koʻplab olimlar qoʻlga kiritganlar.', 11: 'Islomga xizmat qilish yoʻnalishida mukofotga sazovor boʻlgan eng mashhur shaxslardan ayrimlari quyidagilardir: pokistonlik Abu Aʼlo Mavdudiy, hindistonlik Abu Hasan Nadviy, Janubiy Afrikalik Ahmad Diydat, saudiyalik Abdulaziz ibn Boz.', 12: 'Islomiy fanlar yoʻnalishida mukofotni qoʻlga kiritgan shaxslardan ayrimlari: turkiyalik Fuod Sezgin, misrlik Yusuf Qarzoviy, suriyalik Mustafo Zarqo.', 13: 'Arab adabiyoti yoʻnalishida Qirol Faysal mukofotini olgan shaxslardan ayrimlari: misrlik Abdussalom Horun, misrlik Oisha Abdurrahmon, iordaniyalik Nosiriddin Asad, sudanlik Abdulloh Tayyib.', 14: 'Tibbiyot mukofotini olgan shaxslardan quyidagilarni keltirish mumkin: amerikalik Maykl Fild, italiyalik Mario Renrito, shveytsariyalik Albert Reynolds.', 15: 'Tabiiy fanlar yoʻnalishida mukofotga sazovor boʻlgan eng mashhur shaxslardan ayrimlari: amerikalik Ahmad Zuvayl, u asli misrlikdir; britaniyalik Maykl Atiyya, u Sudanda tugʻilgan; germaniyalik Gerbert Valter.'},   # ElevenLabs'ga yuborilgan matnlar (sess101.txt)
       99: {10: 'Ular ana shu sohalarda ijod qilayotgan, yangilik yaratayotgan kishilarga beriladi.'},
       98: {5: 'Qurʼoni Karim boʻyicha mukofotga, Paygʻambarimiz sollallohu alayhi vasallamning siyratlari boʻyicha mukofotga va umumiy maʼlumotlar boʻyicha mukofotga sazovor boʻldim.'},
       11: {5: 'Oʻsha kvartirada nechta xona bor?', 6: 'Oʻsha kvartirada besh ta xona bor.', 7: 'Oʻsha kvartira qaysi qavatda?',
            8: 'Oʻsha kvartira beshin chi qavatda.', 9: 'Oʻsha kvartirani koʻrmoqchiman.', 10: 'Marhamat, koʻring! Mana bu oʻsha kvartira.'},
       13: {10: 'Soat yetti da boraman.'},
       16: {3: 'Bir kunda nechta mahal taomlanasan?', 4: 'Uch mahal taomlanaman. Ular nonushta, tushlik va kechki ovqat.', 7: 'Tushlikda nima yeysan?',
            8: 'Goʻsht, tovuq goʻshti, guruch va non yeyman. Oʻzing-chi, nima yeysan?', 10: 'Vazning qancha?', 11: 'Oltmish kilo. Oʻzingning vazning-chi, qancha?', 12: 'Yuz kilo.'},
       3: {6: 'Ha, men pokistonlikman. Oʻzingning millatingchi nima?'},
       12: {11: 'Menga kotyol, suv isitgich, va oyna, koʻzgu, kerak. Mebellarni koʻrishni istayman.', 12: 'Marhamat, koʻring!'}}.get(N, {})
NOV = {103: {16: [5]}, 3: {6: [6]}, 101: {8: [9, 12]}, 75: {16: [14], 18: [11]}}.get(N, {})   # 75-dars 16, 18-qator: «-» (chiziqcha) ekranda so'z, ovozda yo'q; 101-dars 8-qator: «5 та» — ovozda «beshta» (bitta so'z); 3-dars 6-qator: «(ёки. фуқаролигинг(из) қаер)» ichma-ich qavs — «қаер)?» shell.js da so'z bo'lib sanaladi, ovozda yo'q
R0 = {2, 3, 4, 5, 6, 7}   # mavzu (0-qator) dars audiosidan kesilgan — line_bounds ga 0-qator ham kiradi (mk0607.py, 29.11.2026)
SKIP = {88: {10: [1, 2, 3]}, 84: {7: [1], 9: [1], 10: [1], 15: [4], 16: [3]}, 85: {11: [4, 5, 6, 7, 8]}, 83: {18: [2, 3, 8], 19: [6, 7, 8, 9], 20: [2], 21: [5], 22: [6], 23: [6, 7, 8], 24: [2]}, 78: {15: [6, 7, 8]}, 75: {16: [1, 2, 3], 18: [3, 4]}, 90: {6: [0]}, 101: {8: [6, 7, 8, 9, 10], 9: [1], 10: [5]}, 99: {10: [6, 7]}, 8: {2: [5, 6, 7, 8]}, 97: {29: [4], 30: [1]}, 98: {5: [5, 6, 7]},
        11: {5: [0], 6: [0], 7: [0], 8: [0], 9: [0], 10: [1, 3]}, 12: {11: [2, 3, 6], 12: [1]}}.get(N, {})   # 101: 8 — «1397» ovozda 6 so'z, 9 — «(таркиби)», 10 — «(мамлакатлари)дан» ovozda o'qiladi; 90: «(Ўзингга)» ovozda o'qiladi, sahifada qavsda; qavsdagi (с.а.в.) — ovozda o'qiladi, sahifada qavsda: so'z ro'yxatiga kirmaydi; 97: «6-тил», «200 млн.дан» — ovozda ikki so'z, ekranda bitta
def txt(li):
    if li in SAY: return SAY[li]
    t = re.sub(r'\s*\([^)]*\)', '', J['l'][str(li)][1])
    return lat(t).replace('qaerda', 'qayerda').replace('Qaerda', 'Qayerda')
if '--fin' not in sys.argv:
    off = {}
    for li, (a, b) in UZ.items():
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', R + '/' + LF, '-ss', str(a), '-to', str(b), '-c:a', 'libmp3lame', '-q:a', '3', R + '/align/in/u%d-%d.uz.mp3' % (N, li)], check=True)
        open(R + '/align/in/u%d-%d.uz.txt' % (N, li), 'w').write(txt(li) + '\n'); off[li] = a
    json.dump(off, open(R + '/align/in/u%d.off.json' % N, 'w')); print('in', len(off)); sys.exit()
# --fin
page = open(R + '/%d.html' % N, encoding='utf-8').read()
TM = json.JSONDecoder().raw_decode(page[page.find('TM=[[') + 3:])[0]
seg = {}
for li, wi, a, t3, b in TM:
    if li == 0 and N not in R0: continue
    x = seg.setdefault(li, [a, b]); x[0] = min(x[0], a); x[1] = max(x[1], b)
AUD = R + '/' + [f for f in os.listdir(R) if re.match(r'a%d-[0-9a-f]{8}\.mp3$' % N, f)][0]
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', AUD, '-af', 'silencedetect=noise=-36dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
SIL = list(zip([float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
CUT = line_bounds(seg, SIL)
AR = {m[0]: m[2] for m in J['m'] if m[1] == 'ar'}
T0 = min((x[2] for x in TM if x[0] == 0), default=None)   # 10-dars: mavzu (0-qator) sahifa audiosida ham bor
o = {str(li): round(AR[li] - (CUT[li][0] if li in CUT else T0), 3) for li in AR}
H = [m for m in J['m'] if m[1] == 'h']
CF = json.load(open(S + '/hdr/hcfg.json')).get(str(N)); HN0 = 3.2 + 0.3  # mk96: hb(3.2) + 0.3 s sukut
h = [[H[1][2], H[1][3]], [H[2][2], H[2][3]]] if len(H) >= 3 else [[H[1][2], H[1][3]]] if len(H) == 2 else [[HN0, H[0][3]]]  # 96: bosh qism bitta bo'lak — dars qatori = raqam (ar) + o'zbekchasi
w = {}
for li, (a, b) in UZ.items():
    ws = json.load(open(R + '/align/out/u%d-%d.uz.align.json' % (N, li)))
    ws = [x for i, x in enumerate(ws) if i not in SKIP.get(li, [])]
    pt = re.sub(r'\s*\([^)]*\)', '', J['l'][str(li)][1]).split(); nt = len(pt)
    for k, t in enumerate(pt):   # «–» (tire) ekranda alohida so'z, ovozda yo'q — oldingi so'z oxiri bilan (11-dars, 22.11.2026)
        if t in ('–', '—') and len(ws) < nt and k > 0: ws.insert(k, {'start': ws[k - 1]['end'], 'end': ws[k - 1]['end']})
    for k in NOV.get(li, []): ws.insert(k, {'start': ws[k - 1]['end'], 'end': ws[k - 1]['end']})   # ekranda bor, ovozda yo'q so'z
    assert len(ws) == nt, (li, len(ws), nt)
    w[str(li)] = [[round(a + x['start'], 2) for x in ws], round(a + ws[-1]['end'], 2)]
U = {'f': LF, 'o': o, 'h': h, 'w': w}
json.dump(U, open(HERE + '/uzt%d.json' % N, 'w'), ensure_ascii=False)
tag = '<script>var UZT=' + json.dumps(U, ensure_ascii=False) + ';</script>\n'
page = re.sub(r'<script>var UZT=.*?;</script>\n', '', page)
i = page.find('<script src="shell.js"></script>'); page = page[:i] + tag + page[i:]
open(R + '/%d.html' % N, 'w', encoding='utf-8').write(page); print('UZT', N, len(o), len(w))
