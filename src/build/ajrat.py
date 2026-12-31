#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dars sahifalaridan ma'lumot fayllarini chiqaradi (repo ildizidan):

    python3 src/build/ajrat.py            # data/lugat.json, mashq.json, qoida.json, darslar.json
    python3 src/build/ajrat.py --ochir    # yo'qolgan kalitlarning raqamini «o'chgan» ro'yxatiga o'tkazadi

Manba — tayyor dars sahifalari (N.html), index.html (darslar ro'yxati) va tinglash.html (lug'at ovozi vaqtlari).
data/ fayllari QO'LDA O'ZGARTIRILMAYDI — faqat shu skript yozadi.
Raqamlar (id) src/build/idlar.json da qulflangan: bir marta berilgan raqam hech qachon o'zgarmaydi va qayta ishlatilmaydi.
Mashq savollari sahifaning o'z kodi (qpool/qends) bilan olinadi — shuning uchun Playwright + Chrome kerak.
Batafsil: docs/texnik.md 14-bo'lim.
"""
import sys, os, re, json, hashlib, threading, http.server
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lugat_gap import gap_tanla, gap_yasa, nusxa

ROOT = os.getcwd()
B = os.path.join(ROOT, 'src', 'build')
OUT = os.path.join(ROOT, 'data')
HK = re.compile('[ً-ْٰ]')          # harakatlar
dec = json.JSONDecoder()
# 06.12.2026, foydalanuvchi: «lug'atni aytilishida xato bo'layotgan edi, noto'g'ri aytilyapti ko'p joyda. Hozircha ovozlarni
# hammasini o'chirib turamiz lug'atda. Keyin men o'zimning ovozim bilan boshqatdan qilamiz». False — lug'at so'zlariga ovoz ulanmaydi
# (`au`, darslar.json `lv` chiqmaydi): Машқ kartasi va dars «Машқ»idagi ovoz tugmasi, «Эшитинг» savoli, «Луғат» ro'yxatidagi ovoz
# o'chadi. Eshitishdagi «Луғат» yo'lagi — tinglash.html `LUGAT_OVOZ`. mp3 fayllar joyida (v*.mp3). Yoqish — ikkalasida 1/True.
LUGAT_OVOZ = False


def plain(s):
    return HK.sub('', s)


def grab(s, name):
    """Sahifadagi `var NAME = <JSON>` ni o'qiydi (JSON bo'lmasa None)."""
    m = re.search(r'(?:var|const|let)\s+' + name + r'\s*=\s*', s)
    if not m:
        return None
    try:
        return dec.raw_decode(s, m.end())[0]
    except ValueError:
        return None


def manba_xesh(s):
    """Dars ma'lumoti o'zgarganini bilish uchun xesh (tekshir_data.py ham shuni hisoblaydi)."""
    h = hashlib.sha1()
    for nm in ('VOC', 'TRK', 'QMP', 'TR'):
        h.update(json.dumps(grab(s, nm), ensure_ascii=False, sort_keys=True).encode())
    m = re.search(r'var D=\[\n(.*?)\n\];', s, re.S)
    h.update((m.group(1) if m else s).encode())
    return h.hexdigest()[:12]


# ---------- lug'at yozuvini bo'laklash ----------
def kengayt(bosh, j):
    """Kitobdagi «..ُونَ / ..َاتٌ» qisqartmasini to'liq ko'plikka aylantiradi."""
    j = j.strip()
    if not j.startswith('..'):
        return j
    suf = j.lstrip('.')
    b = bosh
    if suf.startswith('ُون'):                      # ُونَ
        b = re.sub('[ً-ٍ]', '', b)                      # tanvin
        b = re.sub('[َ-ِ]$', '', b)
        return b + suf
    if suf.startswith('َات'):                      # َاتٌ
        b = re.sub('ة[ً-ِ]*$', '', b)              # ة va harakati
        b = re.sub('[ً-ِ]*(ّ?)[ً-ِ]*$', r'\1', b)   # oxirgi harakat/tanvin (shadda qoladi) — 26.11.2026: «مُجْتَمَعٌ» → «مُجْتَمَعٌَاتٌ» xatosi (tanvin qolardi)
        return b + suf
    return j


def bolakla(asl):
    """«صُورَةٌ ج صُوَرٌ», «سَبْعٌ مؤ. سَبْعَةٌ», «قَالَ – يَقُولُ – قُلْ – قَوْلٌ», «سَلَامٌ (اَلسَّلَامُ)»."""
    r = {}
    a = asl.strip()
    if ' – ' in a:
        f = [x.strip() for x in a.split(' – ')]
        r['ar'] = f[0]
        r['fel'] = f
        return r
    m = re.search(r'\s+مؤ\.\s+(.+)$', a)
    if m:
        r['mn'] = m.group(1).strip()
        a = a[:m.start()]
    m = re.search(r'\s+ج\s+(.+)$', a)
    jam = None
    if m:
        jam = m.group(1)
        a = a[:m.start()]
    m = re.search(r'\s*\(([^)]+)\)\s*$', a)
    if m:
        r['al'] = m.group(1).strip()
        a = a[:m.start()]
    r['ar'] = a.strip()
    if jam:
        r['jam'] = [kengayt(r['ar'], x) for x in re.split(r'\s*،\s*', jam) if x.strip()]
    return r


def turi(bosh, uz, fel):
    """bosh — bosh shakl (ko'plik qisqartmasisiz). «..» — bog'lanib keladigan harf yoki zamir."""
    u = ' '.join(uz)
    if fel:
        return 'fel'
    if '..' in bosh:
        return 'zamir' if bosh.startswith('.') else 'harf'
    if 'ҳарфи)' in u:
        return 'harf'
    if re.search(r'\((эр\.исми|аёл исми|вил\.шаҳ\.|вил\.|шаҳ\.|дав\.|қитъа)\)', u):
        return 'atoqli'
    return 'soz'


# ---------- sahifaning o'z kodi bilan: gaplar va mashq savollari ----------
JS = """() => {
  var lines = D.map(function(l, i){
    var ws = l[1].split('/');
    return {sp: l[0], w: ws.map(function(w){var x = info(w); return [x.v, x.pu || '']}),
            nt: ws.map(function(w){return w.split('|')[2] || ''}), gl: ws.map(function(w){return w.split('|')[3] || ''}),
            trc: (typeof TR !== 'undefined' && TR[i]) || [],
            tr: ((typeof TR !== 'undefined' && TR[i]) || []).map(function(t){return t[0]}).join(' ')};
  });
  var TU = (typeof QTUR !== 'undefined' && window.QTX) ? QTUR : {};
  /* 28.11.2026: kalit «qator-so'z~n» — shu so'zga yana savol; «_kir» — kirishli dars (savol.js) */
  var KL = Object.keys(TU).filter(function(k){ return k.charAt(0) !== '_'; }), AS = {};
  KL.forEach(function(k){ AS[k.split('~')[0]] = 1; });
  var q = qpool().filter(function(p){ return !AS[p.l + '-' + p.w]; }).map(function(p){
    var k = p.l + '-' + p.w, o = get(k), ops = qends(k);
    return {k: k, l: p.l, w: p.w, v: o.v,
            ops: ops.map(function(x){return [x.w, x.c, x.lb || QV[x.c][2]]}),
            am: TRK[k] || null, qm: (typeof QMP !== 'undefined' && QMP[k]) || [],
            qv: window.QTX && QTX.qv ? QTX.qv({l: p.l, w: p.w}) : 1};
  });
  /* yangi savol turlari (savol.js, 26.11.2026): sahifaning o'z QTX.ops bilan — variant tartibi sahifadagidek */
  var t = KL.map(function(k){
    var b = k.split('~')[0], p = b.split('-'), d = TU[k], o = QTX.ops(k, d.t) || [], qq = {k: k, l: +p[0], w: +p[1], t: d.t};
    return {k: k, l: +p[0], w: +p[1], t: d.t, s: QTX.savol(qq),
            o: o.map(function(x){ return x.w; }), ok: o.map(function(x){ return x.k || ''; }),
            to: o.map(function(x){ return !!x.ok; }).indexOf(true), iz: QTX.iz(qq), v: get(b).v, x: d.x || '', bq: QTX.bq ? QTX.bq(qq) : 0,
            p: d.p || '', pj: d.p ? QTX.qismJoy(String(get(b).v).replace(/<[^>]*>/g, ''), d.p, b) : -1, qv: QTX.qv ? QTX.qv(qq) : 1, yt: d.yt ? 1 : 0, bt: d.gap ? 1 : 0,
            br: (d.br || []).map(function(x){ var kx = p[0] + '-' + x[0]; return x[1] ? [x[0], x[1], QTX.qismJoy(String(get(kx).v).replace(/<[^>]*>/g, ''), x[1], kx)] : [x[0]]; })};
  });
  return {lines: lines, q: q, t: t, kir: !!TU._kir};
}"""


def karta_gapi(kg, lines, r):
    """kg = [arabcha ({…} — belgilanadigan qism), tarjima]. Matnning bitta qatorida ketma-ket topilsa — dars gapi (ruschasi ham
    build.py da), topilmasa — misol sifatida (r['x'] ga qo'shiladi). 27.11.2026, bog'lovchi harf ma'no kartalari."""
    ws = kg[0].split()
    bi = next(i for i, w in enumerate(ws) if '{' in w)
    w0 = ws[bi]; st = w0.index('{'); en = w0.index('}') - 1
    ws = [re.sub(r'[{}]', '', w) for w in ws]
    pl = lambda x: re.sub(r'[^\u0621-\u064A]', '', plain(x))
    T = [pl(w) for w in ws]
    for li, ln in enumerate(lines):
        L = [pl(w[0]) for w in ln['w']]
        for s0 in range(len(L) - len(T) + 1):
            if L[s0:s0 + len(T)] == T:
                return gap_yasa(ln, li, s0, s0 + len(T) - 1, [[s0 + bi, st, en]])
    r['x'] = [[' '.join(ws), kg[1]]] + (r.get('x') or [])
    return {'k': 0, 'i': [[bi, st, en]]}


def karta_gap_qoy(o, lines, r):
    """08.12.2026 (foydalanuvchi skrinshoti — لَكِنَّنِي kartasi, tarjimasi «Лекин сиздан бошқа нарса керак.» — «matndagi ma'nosida ham men
    degan so'z yo'q», «ha shunday qil va boshqa darslarda ham … keyingi darslarda ham»): kartadagi gap tarjimasida so'zning ma'nosi ko'rinib,
    belgilanishi shart. Erkin tarjimada ko'rinmasa — src/build/karta-gap.json: id → {"t": tarjima ({…} — so'z ma'nosi, yashil),
    "g": arabcha gap ({…} — ajratiladigan harflar; berilmasa — avtomat tanlangan gap qoladi)}. Gap dars matnida topilsa — dars gapi
    (ruscha tarjimasi o'sha qatordan), topilmasa — alohida gap (r['x'] ga qo'shilmaydi). Tekshiruv — src/build/karta_tarjima_tekshir.js."""
    g = r.get('g')
    if o.get('g'):
        ws = o['g'].split()
        bi = next(i for i, w in enumerate(ws) if '{' in w)
        w0 = ws[bi]; st = w0.index('{'); en = w0.index('}') - 1
        ws = [re.sub(r'[{}]', '', w) for w in ws]
        pl = lambda x: re.sub(r'[^\u0621-\u064A]', '', plain(x))
        T = [pl(w) for w in ws]
        g = None
        for li, ln in enumerate(lines):
            L = [pl(w[0]) for w in ln['w']]
            for s0 in range(len(L) - len(T) + 1):
                if L[s0:s0 + len(T)] == T:
                    g = gap_yasa(ln, li, s0, s0 + len(T) - 1, [[s0 + bi, st, en]])
                    break
            if g:
                break
        if not g:
            g = {'a': ws, 'i': [[bi, st, en]]}
    if not g:
        sys.exit("TO'XTA: karta-gap.json %s — kartada gap yo'q, \"g\" bering" % r['id'])
    t = o['t']
    if '{' not in t:
        sys.exit("TO'XTA: karta-gap.json %s — tarjimada {…} (so'z ma'nosi) yo'q" % r['id'])
    g['tr'] = re.sub(r'[{}]', '', t)
    g['tm'] = [[m, 'g'] for m in re.findall(r'\{([^{}]+)\}', t)]
    k = 0                                         # karta (takror.html trAniq) har belgini oldingisidan keyin birinchi uchragan joydan qidiradi — o'sha joy {…} bo'lsin
    for m in re.finditer(r'\{([^{}]+)\}', t):
        joy = len(re.sub(r'[{}]', '', t[:m.start()]))
        if g['tr'].find(m.group(1), k) != joy:
            sys.exit("TO'XTA: karta-gap.json %s — «%s» oldinroq ham uchraydi, karta boshqa joyni belgilaydi (so'zni o'zgartiring)" % (r['id'], m.group(1)))
        k = joy + len(m.group(1))
    return g


def mano_yalang(r):
    """Ma'no — qavslarsiz va raqamsiz (oiladagi ma'nolar soni uchun)."""
    u = ((r.get('km') or r['uz']) or [''])[r.get('hm') or 0 if len(r.get('km') or r['uz']) > (r.get('hm') or 0) else 0]
    return re.sub(r'[\s.]+', ' ', re.sub(r'\([^()]*\)|^\d+\.', ' ', u)).strip().lower()


def gap_qarz(lug):
    """24.12.2026 (foydalanuvchi skrinshoti — 74-dars عَنْ ... kartasi: gapsiz, javobi «...га»; «Bitta jumla bo'lsa, shu jumlaga qarab bitta
    ma'noda kelgan deyilsa bo'lardi»): ma'nosi bir nechta harf / fe'l gapsiz so'ralmaydi. O'z darsida gapi yo'q bo'lsa — shu ma'nodagi (`ay`)
    eng yaqin darsning gapi olinadi (`g.d` — o'sha dars raqami, kartada shu yoziladi); u ham bo'lmasa — to'xtaydi (docs/qoidalar/lugat.md 4b)."""
    OIL = {}
    for r in lug:
        OIL.setdefault(r.get('asl') or r['id'], set()).add(mano_yalang(r))
    for r in lug:
        if r.get('ay') or r.get('g') or r['tur'] not in ('harf', 'fel') or len(OIL[r.get('asl') or r['id']]) < 2:
            continue
        N = sorted((z for z in lug if z.get('ay') == r['id'] and z.get('g')), key=lambda z: (abs(z['d'] - r['d']), z['d']))
        if not N:
            sys.exit("TO'XTA: %s-dars lug'at %s «%s» — ma'nosi bir nechta, lekin kartada gap yo'q: src/build/karta-gap.json ga \"g\" va \"t\" bering "
                     "(docs/qoidalar/lugat.md 4b)" % (r['d'], r['id'], r['ar']))
        z = N[0]; g = z['g']
        if 'k' in g:
            e = z['x'][g['k']]
            q = {'a': e[0].split(), 'i': g['i'], 'tr': g.get('tr') or e[1]}
            tm = g.get('tm') or (z.get('xm') or [None] * (g['k'] + 1))[g['k']]
        else:
            q = {'a': g['a'], 'i': g['i'], 'tr': g['tr']}
            tm = g.get('tm')
        if tm:
            q['tm'] = tm
        q['d'] = z['d']
        r['g'] = q


KOD = re.compile(r'^-?p?([mgyhrc][1-6]|a[245]|s[346]|i)$')


def fel_shakl(r, w, kod):
    """Gapdagi fe'l qaysi shaklda: 0 moziy, 1 muzore', 2 amr, 3 masdar; None — shubhali (karta-shakl.json "f" ga yoziladi).
    24.12.2026 (foydalanuvchi: «bu yerda hozir moziy ko'rinib turgan bo'lsa, moziyni belgilab qo'yish kerakmi? Masalan, yashil bilan»)."""
    sk = lambda x: re.sub('[إأآٱ]', 'ا', re.sub('[^ء-ي]', '', x)).replace('ى', 'ي')
    if sk(w)[:1] != sk(r['fel'][0])[:1]:
        w = re.sub('^[وف]\u064E?\u0640?(?=.{3})', '', w)
    w = re.sub('^سَ(?=[أنيت])', '', w)
    muz = bool(re.match('^[أنيت][َُِ]', w)) and len(r['fel']) > 1 and sk(w)[1:3] == sk(r['fel'][1].split('،')[0])[1:3]
    t = kod.lstrip('-p')[0]
    if t == 'a':
        return 1 if kod[0] == '-' else 2          # «لَا تُسْرِفُوا» — muzore'
    if t == 'i':
        return 1 if muz and w[0] != 'ت' else 3 if not re.match('^[أنيت][َُِ]', w) else None
    if t in 'hry' or kod == 's4':
        return 1 if muz else None
    if kod[0] == '-':
        return 1 if muz else 0
    return None if muz else 0 if sk(w)[:2] == sk(r['fel'][0])[:2] else None


def belgi_qoy(g, r, sh):
    """Tarjimada fe'l (yashil) va uning harfi (sariq): «тур[га] {бўлинади}» → g.tr + g.tm [[matn, 'g'|'j', o'rni], …]."""
    e = r['x'][g['k']] if g.get('k') is not None else None
    tr = g.get('tr') or e[1]
    y = re.sub(r'[\[\]{}]', '', sh)
    if tr.count(y) < 1:
        sys.exit("TO'XTA: karta-shakl.json b %s — «%s» tarjimada yo'q: «%s»" % (r['id'], y, tr))
    b, tm, n = tr.index(y), [], 0
    for m in re.finditer(r'\[([^\]]+)\]|\{([^}]+)\}', sh):
        joy = b + len(re.sub(r'[\[\]{}]', '', sh[:m.start()]))
        tm.append([m.group(1) or m.group(2), 'j' if m.group(1) else 'g', joy])
    g['tr'], g['tm'] = tr, tm


def shakl_qoy(lug, SHK):
    """24.12.2026 (foydalanuvchi: «Chaqirmoq deyapti … matndagi ma'nosi»): fe'l kartasida ma'no — matndagi shaklda («чақирди»), lug'atda «-моқ».
    src/build/karta-shakl.json: `s` id → shakl kodi (→ `sh`), `mj` id → majhul «-моқ» (→ `mj`). Gapi bor har fe'l kartasiga kod shart."""
    S, M = SHK['s'], SHK['mj']
    BY = {str(r['id']): r for r in lug}
    kerak = {str(r['id']): r for r in lug if r['tur'] == 'fel' and not r.get('ay') and r.get('g')}
    yoq = [r for k, r in kerak.items() if k not in S]
    if yoq:
        print("TO'XTA: fe'l kartasida matndagi shakl kodi yo'q — src/build/karta-shakl.json \"s\" ga yozing (kodlar shu fayl boshida):")
        for r in yoq:
            g = r['g']
            a = g['a'] if 'a' in g else r['x'][g['k']][0].split()
            print('   %s-dars  "%s": "?"   %s  «%s»  — %s' % (r['d'], r['id'], a[g['i'][0][0]], ' '.join(a), r['uz'][0]))
        sys.exit(2)
    for k in list(SHK['f']) + list(SHK['h']) + list(SHK['b']) + list(S):
        if k not in kerak:
            sys.exit("TO'XTA: karta-shakl.json %s — bunday gapli fe'l kartasi yo'q (ortiqcha kod)" % k)
        if not KOD.match(S[k]) or ('p' in S[k] and k not in M):
            sys.exit("TO'XTA: karta-shakl.json %s — kod «%s» noto'g'ri yoki majhul («p») ma'nosi `mj` da yo'q" % (k, S[k]))
        r = kerak[k]; g = r['g']
        r['sh'] = S[k]
        a = g['a'] if 'a' in g else r['x'][g['k']][0].split()
        i = g['i'][0]
        f = SHK['f'].get(k)
        if f is None:
            f = fel_shakl(r, a[i[0]][i[1]:i[2]], S[k])
        if f is None or f >= len(r['fel']):
            sys.exit("TO'XTA: %s-dars %s «%s» — gapdagi shakli aniqlanmadi: karta-shakl.json \"f\" ga \"%s\": 0 moziy / 1 muzore' / 2 amr / 3 masdar yozing" % (r['d'], k, a[i[0]], k))
        r['fs'] = f
        if k in SHK['h']:
            g['h'] = SHK['h'][k]
        if k in SHK['b']:
            belgi_qoy(g, r, SHK['b'][k])
    # fe'l harf bilan ishlasa va harf gapda alohida so'z bo'lib tursa — tarjimada ham uning o'rni (sariq) belgilangan bo'lsin
    sof = lambda x: re.sub('[إأآ]', 'ا', re.sub('[^ء-ي]', '', x)).replace('ى', 'ي')
    for k, r in kerak.items():
        g, m = r['g'], re.search(r'\((?:هُ\s+)*([^()]*?)\s*\.\.', r['fel'][-1])
        if not m:
            continue
        h, a = sof(m.group(1)), g['a'] if 'a' in g else r['x'][g['k']][0].split()
        i0 = g['i'][0][0]
        bor = g.get('h') is not None or (len(h) > 1 and any(re.fullmatch(h + '(ه|ها|هم|هما|هن|ك|كم|كما|كن|ي|نا)?', sof(w)) for w in a[i0 + 1:i0 + 5]))
        tm = g.get('tm') or ((r.get('xm') or [None] * 9)[g['k']] if 'k' in g else None) or []
        if bor and not any(x[1] == 'j' for x in tm) and k not in SHK['bs']:
            sys.exit("TO'XTA: %s-dars %s «%s» — harfi (%s) gapda bor, tarjimada belgilanmagan: karta-shakl.json \"b\" ga «…[га] {fe'l}» yozing "
                     "(tarjima: «%s»); tarjimada yo'q bo'lsa — \"bs\" ga raqamini" % (r['d'], k, ' '.join(a), m.group(1), g.get('tr') or r['x'][g['k']][1]))
    for k in M:
        if k not in BY or BY[k]['tur'] != 'fel':
            sys.exit("TO'XTA: karta-shakl.json mj %s — fe'l yozuvi emas" % k)
        BY[k]['mj'] = M[k]
    for k, i in SHK.get('n', {}).items():
        if k not in kerak or not 0 < i < len(kerak[k]['uz']):
            sys.exit("TO'XTA: karta-shakl.json n %s — bunday ma'no raqami yo'q" % k)
        kerak[k]['sn'] = i


def qavs_joy(raw):
    """Misoldagi {…} (jar belgisi {^…} emas) o'rinlari: [[so'z, boshi, oxiri], …] — belgilarsiz so'zdagi oraliq."""
    out = []
    for bi, w in enumerate(raw.split()):
        for m in re.finditer(r'\{(?!\^)([^}]*)\}', w):
            st = len(re.sub(r'\{\^?|[}\[\]]', '', w[:m.start()]))
            out.append([bi, st, st + len(re.sub(r'[\[\]]', '', m.group(1)))])
    return out


def qavs_tuzat(g, xb):
    """28.11.2026: kitob misolida so'z {…} bilan belgilangan bo'lsa, karta aynan o'sha so'zni belgilaydi — harakatsiz
    qidiruv boshqa so'zni topgan bo'lsa (93 مَنْ → gapdagi birinchi مِنْ; 94, 98 «..ِي» → فِي) almashtiriladi."""
    if 'k' not in g or not xb or g['k'] >= len(xb):
        return g
    Q = qavs_joy(xb[g['k']])
    q, b = {x[0] for x in Q}, {x[0] for x in g['i']}
    # boshqa so'z topilgan (kesishmaydi) yoki qavs ko'proq bo'lakni ko'rsatadi — qavs; qavs faqat bo'lagini ko'rsatsa
    # («{لَا} بُدَّ مِنَ» — topilgani لَا + مِنَ to'liqroq) — topilgani qoladi
    if Q and (not q & b or q > b):
        return {'k': g['k'], 'i': Q}
    return g


def sahifalardan(darslar):
    from playwright.sync_api import sync_playwright
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k):
            super().__init__(*a, directory=ROOT, **k)

        def log_message(self, *a):
            pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    out = {}
    with sync_playwright() as p:
        kw = {'args': ['--no-sandbox']}
        if os.path.exists('/usr/bin/google-chrome'):
            kw['executable_path'] = '/usr/bin/google-chrome'
        br = p.chromium.launch(**kw)
        cx = br.new_context(service_workers='block')
        cx.add_init_script("try{localStorage.setItem('fe-tour','1')}catch(e){}")
        pg = cx.new_page()
        for n in darslar:
            pg.goto('http://127.0.0.1:%d/%d.html' % (port, n), wait_until='load')
            pg.wait_for_function("typeof D !== 'undefined' && typeof qpool === 'function'")
            out[n] = pg.evaluate(JS)
        br.close()
    srv.shutdown()
    return out


def yoz(nom, obj_head, rows, tail=''):
    """Har yozuv bir qatorda — git farqi o'qiladigan bo'lsin."""
    os.makedirs(OUT, exist_ok=True)
    p = os.path.join(OUT, nom)
    with open(p, 'w', encoding='utf-8') as f:
        f.write(obj_head + '\n')
        f.write(',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in rows))
        f.write('\n' + tail + '\n')
    return p


def main():
    ochir = '--ochir' in sys.argv
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    LESSONS = grab(idx, 'LESSONS')
    UNITS = grab(idx, 'UNITS')
    ESH = grab(idx, 'ESH') or []
    tg = open(os.path.join(ROOT, 'tinglash.html'), encoding='utf-8').read()
    m = re.search(r'LIST\s*=\s*', tg)
    LIST = {x['n']: x for x in dec.raw_decode(tg, m.end())[0]}
    lock_p = os.path.join(B, 'idlar.json')
    LOCK = json.load(open(lock_p, encoding='utf-8')) if os.path.exists(lock_p) else \
        {'w': {}, 'q': {}, 'wn': 1, 'qn': 1, 'ochgan': {'w': [], 'q': []}}
    for t in ('w', 'q'):                          # 19.11.2026: parallel tarmoqlar birlashtirilganda bir raqam ikki kalitga berilgan bo'lishi mumkin
        egasi = {}
        for k, v in LOCK[t].items():
            if v in egasi:
                sys.exit("TO'XTA: idlar.json — %d raqami ikki kalitda (%s | %s): tarmoqlar birlashtirilganda to'qnashgan — keyingisiga yangi raqam bering, lugat-moziy.json/lugat-tuzatish.json da ham (docs/texnik.md 1)" % (v, egasi[v], k))
            egasi[v] = k
        LOCK[t + 'n'] = max([LOCK[t + 'n']] + [v + 1 for v in LOCK[t].values()])
    TUZ = json.load(open(os.path.join(B, 'lugat-tuzatish.json'), encoding='utf-8'))
    KGAP = json.load(open(os.path.join(B, 'karta-gap.json'), encoding='utf-8'))   # takror kartasi gapi/tarjimasi — qo'lda (08.12.2026, karta_gap_qoy)
    MZ = json.load(open(os.path.join(B, 'lugat-moziy.json'), encoding='utf-8'))   # fe'lning testdagi o'tgan zamon ma'nosi (18.11.2026)
    GUR = json.load(open(os.path.join(B, 'qoida-guruh.json'), encoding='utf-8'))

    nums = [x['n'] for x in LESSONS]
    # 1-kitob oldin, keyin dars tartibida — raqamlar birinchi marta shu tartibda beriladi
    kitob = lambda x: int(UNITS[x['u']][4])
    LESSONS.sort(key=lambda x: (kitob(x), x['n']))
    sah = sahifalardan(nums)

    seen_w, seen_q = set(), set()
    OGOH = []
    lug, msh, drs, msht = [], [], [], []
    QT, QTsrc, QTfarq = {}, {}, {}
    bosh_id = {}
    BOG = []                                          # aniq bog'langan yozuvlar (ay / asl) — oxirida tekshiriladi

    def idber(tur, key):
        T = LOCK[tur]
        if key not in T:
            T[key] = LOCK[tur + 'n']
            LOCK[tur + 'n'] += 1
        return T[key]

    for L in LESSONS:
        n = L['n']
        s = open(os.path.join(ROOT, '%d.html' % n), encoding='utf-8').read()
        VOC = grab(s, 'VOC') or []
        U = UNITS[L['u']]
        # --- lug'at
        vt = ((LIST.get(n) or {}).get('v') or {}) if LUGAT_OVOZ else {}
        vseg = {}
        for seg in vt.get('m', []):
            if seg[1] == 'ar':
                vseg[seg[0]] = [seg[2], seg[3]]
        vl = vt.get('l') or {}
        cnt = {}
        voc0 = len(lug)
        for v in VOC:
            kn, asl, uz, ex = v[0], v[1], v[2], v[3]
            pk = plain(asl)
            cnt[pk] = cnt.get(pk, 0) + 1
            key = '%d|%s|%d' % (n, pk, cnt[pk])
            wid = idber('w', key)
            seen_w.add(key)
            r = {'id': wid, 'd': n, 'kn': kn}
            r.update(bolakla(asl))
            r['tur'] = turi(r['ar'], uz, 'fel' in r)
            t = TUZ.get(str(wid)) or {}
            r.update({k: t[k] for k in t if k != 'izoh'})
            bk = ('D.' if r['ar'].lstrip().startswith('.') else 'D:') + re.sub(r'[.\u0640\s]', '', r['ar']) if '.' in r['ar'] else r['ar']   # «..كَ» (zamir) va «كَ..» (harf) — boshqa so'z   # 19.11.2026: «بِ..», «بِ...», «بِـ...» — bitta so'z
            e4 = v[4] if len(v) > 4 and isinstance(v[4], dict) else {}
            if e4.get('mq'):
                r['mq'] = 1                           # 26.11.2026: «ة»siz muannas ot (أَرْضٌ، يَدٌ، أُمٌّ…) — so'z yonida «(مؤ.)» (sahifa VOC 5-qismida "mq": 1)
            if e4.get('ay') or e4.get('asl'):         # 22.11.2026: darsning hamma so'zi lug'atda — eski so'z aniq bog'lanadi (docs/texnik.md 14)
                if e4.get('ay'):
                    r['ay'] = e4['ay']                # aynan shu ma'noli yozuv: o'z kartasi yo'q, holati o'shaniki
                else:
                    r['asl'] = e4['asl']              # yangi ma'no — o'z kartasi (keyingi ma'no)
                BOG.append(r)
            elif bk in bosh_id and bosh_id[bk] != wid:
                r['asl'] = bosh_id[bk]                # shu so'zning keyingi ma'nosi: so'z sanog'ida birinchisi, takrorda — o'z kartasi (takror.js)
            else:
                bosh_id[bk] = wid
            r['tk'] = 1 if (r['tur'] in ('soz', 'fel', 'harf', 'zamir') and 'asl' not in r and 'ay' not in r and t.get('tk', 1)) else 0   # 13.11.2026: harf va olmoshlar ham bazaga kiradi (atoqli ot — yo'q)
            r['uz'] = uz
            if str(wid) in MZ:
                r['mz'] = MZ[str(wid)]
            elif r['tur'] == 'fel':
                OGOH.append("%d-dars lug'at %s: fe'lning o'tgan zamon ma'nosi yo'q — src/build/lugat-moziy.json ga qo'shing (id %d)" % (n, kn, wid))
            if ex:                                      # 19.11.2026: misoldagi belgilar ({…} so'z, {^…} jar harfi — 27.11.2026, […] «...» o'rni) — faqat sahifada, ma'lumotga belgisiz
                r['x'] = [[re.sub(r'\{\^?|[}\[\]]', '', t) if isinstance(t, str) else t for t in e] for e in ex]
                r['_xb'] = [e[0] if e and isinstance(e[0], str) else '' for e in ex]   # {…} o'rni — karta belgisi uchun (qavs_joy), ma'lumotga yozilmaydi
                # 29.11.2026 (lugat.md 4 — «Луғат» va karta bir xil): Claude tahlil qilgan misol (arabchada {…}) — tarjimadagi belgilar aynan kartaga:
                # [[matn, 'g'|'j'], …] (g — yashil {…}, j — jar qo'shimchasi {^…}); [] — so'z tarjimada yo'q (4-holat); None — belgisiz (kitob) misol
                xm = [[[m.group(2), 'j' if m.group(1) else 'g'] for m in re.finditer(r'\{(\^?)([^{}]*)\}', e[1])]
                      if len(e) > 1 and isinstance(e[0], str) and isinstance(e[1], str) and re.search(r'\{(?!\^)', e[0]) else None for e in ex]
                if any(x is not None for x in xm):
                    r['xm'] = xm
            vi = len(lug) - voc0                      # Eshitish Луғат yo'lagida tartib = lug'at tartibi
            if str(vi) in vl and vi in vseg:
                if plain(vl[str(vi)][0]).split()[0].strip('.؟،') != plain(asl).split()[0].strip('.؟،'):
                    OGOH.append("%d-dars lug'at %s: ovoz yo'lagidagi so'z boshqa (%s) — ovoz ulanmadi" % (n, kn, vl[str(vi)][0]))
                else:
                    r['au'] = vseg[vi]
            r['yozuv'] = asl
            if len(v) > 4 and isinstance(v[4], dict):   # 19.11.2026: kitob lug'ati kelmagan darsda Claude qoralamasi (docs/texnik.md 14)
                e = v[4]
                for k0, k1 in (('y', 'y'), ('w', 'mw')):
                    if e.get(k0):
                        r[k1] = e[k0]                   # y — qo'shimcha ma'no, mw — matndagi o'rinlar («qator-so'z»)
                if e.get('q'):
                    r['qr'] = 1                         # qoralama: kitob lug'ati kelsa almashtiriladi
                if e.get('hm') is not None and e['hm'] < len(uz):   # 27.11.2026: bog'lovchi harf — shu darsdagi ma'no (docs/qoidalar/lugat.md 3a)
                    r['hm'] = e['hm']
                    if 'km' not in r:
                        r['km'] = [uz[e['hm']]]         # takror kartasida faqat shu ma'no
                if e.get('kg'):
                    r['_kg'] = e['kg']                  # karta gapi (harf o'rni, oldingi bo'lagi bilan) — pastda g ga
            lug.append(r)
        # --- mashq
        P = sah[n]
        lines = P['lines']
        nq = nqt = 0
        cq = {}
        for q in P['q']:
            ln = lines[q['l']]
            lp = ' '.join(plain(w[0]) for w in ln['w'])
            key = '%d|%s|%d' % (n, lp, q['w'])
            cq[key] = cq.get(key, 0) + 1
            if cq[key] > 1:
                key += '|%d' % cq[key]
            qid = idber('q', key)
            seen_q.add(key)
            t = [o[1] for o in q['ops'] if o[0] == q['v']]
            if len(t) != 1:
                OGOH.append("%d-dars %s (%s): to'g'ri javob variantlar ichida %d marta — savol olinmadi; variantlar: %s"
                            % (n, q['k'], q['v'], len(t), ' / '.join(o[0] for o in q['ops'])))
                continue
            r = {'id': qid, 'd': n, 'k': q['k'], 'gap': ln['w'], 'w': q['w'], 't': t[0], 'var': q['ops']}
            if ln['sp']:
                r['sp'] = ln['sp']
            if ln['tr']:
                r['tr'] = ln['tr']
            if q['am']:
                hl, hw = [int(x) for x in q['am'][0].split('-')]
                r['hk'] = [hl, hw]
                r['sabab'] = q['am'][1]
                if hl != q['l']:
                    r['oldgap'] = lines[hl]['w']       # hukm bergan so'z boshqa qatorda
            if q['qm']:
                r['q'] = q['qm']
            if P.get('kir'):                      # kirishli dars (28.11.2026): qavat — yol.html dars natijasi «Асосий» bo'yicha
                r['qv'] = q.get('qv') or 1
            msh.append(r)
            nq += 1
        # --- yangi savol turlari (savol.js; docs/texnik/23-savollar.md): «t» ro'yxati — yol.html dars natijasini shu bilan baholaydi
        for q in P.get('t', []):
            ln = lines[q['l']]
            lp = ' '.join(plain(w[0]) for w in ln['w'])
            key = 'T|%d|%s|%d|%s' % (n, lp, q['w'], q['t'])
            if '~' in q['k']:                       # bir so'zga bir necha savol (28.11.2026)
                key += '|' + q['k'].split('~')[1]
            qid = idber('q', key)
            seen_q.add(key)
            if q['to'] < 0 or (len(set(q['o'])) < len(q['o']) and q['t'] not in ('s', 'f', 'x')):
                OGOH.append("%d-dars %s (%s): turli savolda to'g'ri javob yo'q yoki variant takror — olinmadi" % (n, q['k'], q['t']))
                continue
            r = {'id': qid, 'd': n, 'k': q['k'], 't': q['t'], 's': q['s'], 'gap': ln['w'], 'w': q['w'], 'o': q['o'], 'to': q['to']}
            if q['t'] in ('s', 'f', 'x'):           # so'z bosiladigan turlar: nomzod kalitlari (yol.html)
                r['ok'] = q['ok']
            if q['t'] == 'x':                       # «Хатони топ»: so'zning xato shakli (qolip, 26.11.2026)
                r['x'] = q['x']
            if q.get('bq') and q['bq'] != {'h': 2, 'f': 2, 'v': 3, 's': 4, 'b': 5, 'x': 5}.get(q['t']):
                r['bq'] = q['bq']                   # qolip bosqichi turdagidan boshqa bo'lsa (masalan, «… қўйилса» — v, 5)
            if q['iz']:
                r['iz'] = q['iz']
            if q.get('p'):                          # so'zning faqat shu qismi belgilanadi (28.11.2026)
                r['p'] = q['p']
                if ln['w'][q['w']][0].count(q['p']) > 1:   # harf so'zda bir necha marta — o'rni (savol.js qismJoy; yol.html qismT, 27.12.2026)
                    r['pj'] = q['pj']
            if q.get('br'):                         # javob bir necha so'zniki — sherik so'zlar ham belgilanadi (31.12.2026; yol.html qatorT)
                r['br'] = q['br']
            if P.get('kir'):
                r['qv'] = q.get('qv') or 1
            if ln['sp']:
                r['sp'] = ln['sp']
            if q.get('yt'):                         # 05.12.2026: tarjima savoli — gap tarjimasi javobni ochmasin («Боб якуни»da ham, savol.js kabi)
                r['yt'] = 1
            elif ln['tr']:
                r['tr'] = ln['tr']
            if q.get('bt'):                         # «Гапнинг тўғри таржимаси» — so'z belgilanmaydi (savol.js d.gap)
                r['bt'] = 1
            msht.append(r)
            nqt += 1
        # --- takror kartasidagi gap (19.11.2026; lugat_gap.py): kitob misoli yoki dars matnidagi gap
        for r in lug[voc0:]:
            xb = r.pop('_xb', None)
            if r.get('_kg'):
                r['g'] = karta_gapi(r.pop('_kg'), lines, r)
            elif r['tur'] != 'atoqli':
                g = gap_tanla(r, lines)
                if g:
                    r['g'] = qavs_tuzat(g, xb)
            if str(r['id']) in KGAP:
                r['g'] = karta_gap_qoy(KGAP[str(r['id'])], lines, r)
            g = r.get('g') or {}                  # 12.12.2026: karta gapi dars gapining o'zgartirilgan nusxasi bo'lmasin (lugat_gap.nusxa)
            if g.get('k') is not None and not (KGAP.get(str(r['id'])) or {}).get('g'):
                nz = nusxa(r['x'][g['k']][0], lines)
                if nz:
                    sys.exit("TO'XTA: %s-dars lug'at %s «%s» — karta gapi «%s» dars gapining o'zgartirilgan nusxasi (darsda: «%s»). "
                             "Asl gap topilmadi — src/build/karta-gap.json ga \"g\" (dars gapi) bering (docs/qoidalar/lugat.md 4a)"
                             % (n, r['id'], r['ar'], r['x'][g['k']][0], ' '.join(w[0] for w in lines[nz[0]]['w'])))
        # --- qoida kartalari
        Q = grab(s, 'QT') or {}
        for k, v in Q.items():
            j = json.dumps(v, ensure_ascii=False)
            if k in QT and json.dumps(QT[k], ensure_ascii=False) != j:
                QTfarq.setdefault(k, set()).update([QTsrc[k], n])
        # --- dars
        aud = re.search(r'a%d-[0-9a-f]+\.mp3' % n, s)
        d = {'n': n, 'kitob': int(U[4]), 'bob': L['u'], 'bobnom': U[1], 'uz': L['uz'], 'ar': L['ar'],
             'sahifa': '%d.html' % n, 'holat': L['key'], 'lugat': len(VOC), 'mashq': nq + nqt,
             'eshitish': 1 if n in ESH else 0, 'h': manba_xesh(s)}
        if aud:
            d['audio'] = aud.group(0)
        if vt.get('f'):
            d['lv'] = vt['f']
        drs.append(d)

    # qoida matni: eng yangi yasalgan sahifadagisi (QT_TARTIB), har kalit bir marta
    for n in GUR['_tartib'] + [x for x in nums if x not in GUR['_tartib']]:
        if n not in nums:
            continue
        Q = grab(open(os.path.join(ROOT, '%d.html' % n), encoding='utf-8').read(), 'QT') or {}
        for k, v in Q.items():
            if k not in QT:
                QT[k], QTsrc[k] = v, n
    qrows = []
    for k in sorted(QT):
        g = GUR.get(k) or {}
        r = {'k': k, 'nom': QT[k][0], 'g': g.get('g', 'boshqa')}
        if g.get('kb'):
            r['kb'] = g['kb']
        r['d'] = QTsrc[k]
        r['matn'] = QT[k][1]
        qrows.append(r)

    # --- qulf: yo'qolgan kalitlar
    for tur, seen in (('w', seen_w), ('q', seen_q)):
        yoq = [k for k in LOCK[tur] if k not in seen]
        if yoq and not ochir:
            print("TO'XTA: quyidagi yozuvlar sahifalarda topilmadi (matn o'zgargan yoki o'chirilgan):")
            for k in yoq:
                print('   %s  id=%d  %s' % (tur, LOCK[tur][k], k))
            print("Matn tuzatilgan bo'lsa — src/build/idlar.json da kalitni yangisiga almashtiring (raqam saqlanadi).")
            print("Haqiqatan o'chirilgan bo'lsa — python3 src/build/ajrat.py --ochir")
            sys.exit(2)
        for k in yoq:
            LOCK['ochgan'][tur].append(LOCK[tur].pop(k))

    # --- aniq bog'langan yozuvlar (22.11.2026): ay — aynan shu ma'noli yozuv (o'zi bazaga kirmaydi, holati o'shaniki), asl — bosh yozuv
    BY = {r['id']: r for r in lug}
    for r in BOG:
        t0 = BY.get(r.get('ay') or r.get('asl'))
        if not t0:
            print("TO'XTA: %d-dars lug'at %s: bog'langan yozuv topilmadi (id %s)" % (r['d'], r['kn'], r.get('ay') or r.get('asl')))
            sys.exit(2)
        if r.get('ay'):
            if t0.get('ay'):
                r['ay'] = t0['ay']; t0 = BY[t0['ay']]
            r['asl'] = t0.get('asl') or t0['id']
        elif BY[r['asl']].get('asl') or BY[r['asl']].get('ay'):
            # 29.11.2026 (13-dars): oldingi kitobga yangi dars qo'shilsa, bosh yozuv o'sha darsga o'tadi (bosh_id — dars tartibida
            # birinchisi) — eski asl endi bosh emas: bosh yozuvga ko'chiriladi
            t1 = BY[r['asl']]
            yangi = t1.get('asl') or BY[t1['ay']].get('asl') or t1['ay']
            print("eslatma: %d-dars lug'at %s: asl %s → %s (bosh yozuv)" % (r['d'], r['kn'], r['asl'], yangi))
            r['asl'] = yangi
    gap_qarz(lug)
    shakl_qoy(lug, json.load(open(os.path.join(B, 'karta-shakl.json'), encoding='utf-8')))
    yoz('lugat.json', '{"v":1,"s":[', lug, ']}')
    KIR = [n for n in sorted(sah) if sah[n].get('kir')]   # kirishli darslar (28.11.2026; savol.js QTUR._kir)
    yoz('mashq.json', '{"v":1,"kir":%s,"s":[' % json.dumps(KIR), msh, '],"t":[\n' + ',\n'.join(json.dumps(r, ensure_ascii=False, separators=(',', ':')) for r in msht) + '\n]}')
    yoz('qoida.json', '{"v":1,"guruh":%s,"s":[' % json.dumps(GUR['_guruh'], ensure_ascii=False), qrows, ']}')
    yoz('darslar.json', '{"v":1,"s":[', drs, ']}')
    with open(lock_p, 'w', encoding='utf-8') as f:
        json.dump(LOCK, f, ensure_ascii=False, indent=0, sort_keys=True)
        f.write('\n')
    tk = sum(1 for r in lug if r['tk'])
    print("lug'at: %d yozuv (takrorga %d) · mashq: %d savol (+%d turli) · qoida: %d · dars: %d"
          % (len(lug), tk, len(msh), len(msht), len(qrows), len(drs)))
    for o in OGOH:
        print('OGOHLANTIRISH:', o)
    if QTfarq:
        print("eslatma: qoida matni darslarda har xil:", {k: sorted(v) for k, v in QTfarq.items()})
    nog = [r['k'] for r in qrows if r['k'] not in GUR]
    if nog:
        print("eslatma: guruhi yozilmagan qoidalar (src/build/qoida-guruh.json):", nog)
    import mavzu_hisob   # so'z oynasi → «Сарф» / «Татбиқ» (data/soz-kitob.json) va docs/mavzular-hisobi.md jadvali (27.12.2026)
    mavzu_hisob.main()


if __name__ == '__main__':
    main()
