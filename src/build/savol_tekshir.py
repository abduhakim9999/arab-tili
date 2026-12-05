#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dars «Машқ» savollarini tartib bo'yicha tekshiradi (repo ildizidan, ajrat.py dan keyin):

    python3 src/build/savol_tekshir.py          # hamma darslar
    python3 src/build/savol_tekshir.py 93 94    # faqat shu darslar (darslararo takror — hammasiga qarab)

Manba — data/mashq.json. Bu faqat YORDAMCHI: topganini Claude har birini o'zi o'ylab hal qiladi
(qaror — src/build/savol-tuzatish.json ga, sababi bilan). Topilmagani «to'g'ri» degani emas —
har savol baribir o'qib chiqiladi (docs/texnik/23-savollar.md).

XATO — albatta tuzatiladi; DIQQAT — ko'rib, qaror qilinadi; BOSQICH3 — faqat yangi savol turlari bilan hal bo'ladi.
savol-tuzatish.json dagi `qoldi` (o'ylab qoldirilgan) kalitlar ko'rsatilmaydi; `_kutadi` darslari topilmalari
KUTADI deb chiqadi (hisobga kirmaydi, lekin ko'rinib turadi).
"""
import sys, os, re, json, collections

ROOT = os.getcwd()
HK = re.compile('[ً-ْٰـ]')
OXIR = {'ٌ': 'R', 'ُ': 'R', 'ً': 'N', 'َ': 'N', 'ٍ': 'J', 'ِ': 'J', 'ْ': 'Z'}
STD = {'замма', 'фатҳа', 'касра', 'сукун', 'танвинли замма', 'танвинли фатҳа', 'танвинли касра'}
OTISH = 80          # dars o'tish chegarasi, %
KAM = 5             # darsda bundan kam savol — DIQQAT
BQ = {'h': 2, 'f': 2, 'v': 3, 's': 4, 'b': 5, 'x': 5}   # qolip bosqichi turdan (savol.js BQ bilan bir xil)
# Harakati amalda o'zgarmaydigan so'zlar (mabniy yoki qotib qolgan) — harakat savoli bo'lmaydi
QOTGAN = {'الآن', 'هنا', 'هناك', 'أمس', 'حيث', 'قط', 'أيضا', 'جدا', 'شكرا', 'عفوا', 'مع', 'سبحان'}
# Yodlangan iboralar: (so'z, qo'shni so'z)
IBORA = [('خيرا', 'جزا'), ('الحمد', 'لله'), ('الله', 'شاء'), ('السلام', 'عليكم'), ('أهلا', 'سهلا')]


def plain(s):
    return HK.sub('', s).replace('ٱ', 'ا')


def oxirgi(w):
    m = [OXIR[c] for c in w if c in OXIR]
    return m[-1] if m else '?'


def javob(q):
    """To'g'ri variantning harakat belgisi (c: R/N/J/Z/B) — olmoshli so'zda ham to'g'ri."""
    tw = q['gap'][q['w']][0]
    for x in q['var']:
        if x[0] == tw:
            return x[1]
    return oxirgi(tw)


def ozak(w):
    w = plain(w)
    w = re.sub('^[وف]', '', w)
    return re.sub('^(ال|لل|ل)', '', w)


def vazifa(q):
    s = q.get('sabab', '').split('—', 1)[-1]
    return re.sub(r'\s+', ' ', re.split(r'шунинг|[,;.]', s)[0]).strip()


# 28.11.2026: «Ҳолати?» javobi dars matnidagi tahlilga (IRB) solishtiriladi. Sabab: 2-dars 6-5 (أَنْتِ — كِ дан таъкид,
# жар ўринда) savolda «Раф» deb yozilgan edi — qoida («izoh tahlilga zid bo'lmaydi») bor edi, lekin dastur tekshirmasdi.
HOL_AR = [('Раф', 'مرفوع|محل رفع'), ('Насб', 'منصوب|محل نصب'), ('Жар', 'مجرور|محل جر'), ('Жазм', 'مجزوم|محل جزم')]
HOL_UZ = [('Раф', 'раф ўрин|раф қилин|марфуъ'), ('Насб', 'насб ўрин|насб қилин|мансуб'),
          ('Жар', 'жар ўрин|жар қилин|мажрур'), ('Жазм', 'жазм ўрин|жазм қилин|мажзум')]
_IRB = {}


def irb(d):
    """NN.html dagi `var IRB` (dars matni tahlili: «qator-so'z» → k (o'zbekcha), a (arabcha))."""
    if d not in _IRB:
        f, o = os.path.join(ROOT, '%d.html' % d), {}
        if os.path.exists(f):
            s = open(f, encoding='utf-8').read()
            m = re.search(r'var\s+IRB\s*=\s*', s)
            if m:
                try:
                    o = json.JSONDecoder().raw_decode(s, m.end())[0]
                except ValueError:
                    o = {}
        _IRB[d] = o
    return _IRB[d]


def _norm(x):
    x = re.sub(r'[^ء-ي]', '', plain(x))
    return x[2:] if x.startswith('ال') and len(x) > 3 else x


def _bolak(L, t):
    """Tahlil bo'laklaridan savoldagi so'zning o'zi (eng uzun mos keladigani); yo'q bo'lsa None."""
    eng = None
    for x in L:
        if len(x) > 1 and x[0] and _norm(x[0]) and _norm(x[0]) in t and (not eng or len(_norm(x[0])) > len(_norm(eng[0]))):
            eng = x
    return eng


def tahlil_holat(d, q):
    """(so'z, holatlar to'plami) — dars tahlilida shu so'z qaysi holatda; aniqlanmasa (so'z, set())."""
    e = irb(d).get(q['k'].split('~')[0])          # «qator-so'z~n» — shu so'zga yana savol (28.11.2026)
    tw = q.get('p') or q['gap'][q['w']][0]          # p — so'zning belgilangan qismi (وَالِدِ | ي)
    if not e:
        return tw, None
    t = re.sub(r'[^ء-ي]', '', plain(tw))
    b = _bolak(e.get('a', []), t)
    if b:
        return tw, {h for h, p in HOL_AR if re.search(p, plain(b[1]))}
    b = _bolak(e.get('k', []), t)
    if b:
        return tw, {h for h, p in HOL_UZ if re.search(p, b[1].lower())}
    return tw, set()


_QAT = {}
# 05.12.2026: КОНТЕКСТ — savol kartasida faqat o'sha qator ko'rinadi (23-savollar.md «Qolip» 10). Variantdagi grammatik
# so'zlar (zamir, harf) — tushuncha nomi, matndagi so'z emas: ular oldingi qatorda bo'lsa ham sanalmaydi.
GRAMM = {'انا', 'انت', 'انتم', 'انتما', 'انتن', 'هو', 'هي', 'هم', 'هما', 'هن', 'نحن', 'لا', 'لم', 'لن', 'ان', 'قد', 'ما',
         'من', 'في', 'الى', 'على', 'عن', 'كان', 'ليس', 'اما', 'لكن', 'ثم', 'او', 'ام', 'بل', 'اذا', 'اذن', 'سوف', 'هل'}


def qatorlar(d):
    """NN.html dagi `var D` — har qatorning so'zlari (savol kartasida ko'rinadigan matn)."""
    if d not in _QAT:
        f, L = os.path.join(ROOT, '%d.html' % d), []
        if os.path.exists(f):
            s = open(f, encoding='utf-8').read()
            i = s.find('var D=[')
            if i >= 0:
                j = s.find('\n];', i)
                L = [[w.split('|')[0] for w in b.split('/')]
                     for _, b in re.findall(r'\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*`([^`]*)`\s*\]', s[i:j if j > 0 else None])]
        _QAT[d] = L
    return _QAT[d]


def _aslsoz(x):
    x = re.sub('[أإآ]', 'ا', _norm(x))
    return x


def kontekst(d, q):
    """Javobi ko'rsatilgan qatordan topilmaydigan savol belgilari (DIQQAT matnlari)."""
    Q, li = qatorlar(d), int(q['k'].split('-')[0])
    if li >= len(Q):
        return []
    bu = {_aslsoz(w) for w in Q[li]}
    old = {_aslsoz(w) for j in range(max(0, li - 3), li) for w in Q[j]} - bu
    out = []
    if 'var' in q:                                     # harakat savoli: sababchisi boshqa qatorda
        if q.get('hk') and q['hk'][0] != li:
            out.append('%s: КОНТЕКСТ — sababchisi %d-qatorda, kartada ko\'rinmaydi' % (q['k'], q['hk'][0]))
        return out
    if q.get('p') and plain(q['p']) in ('و', 'ف') and q['w'] == 0:
        out.append('%s: КОНТЕКСТ — qator boshidagi %s ning ma\'nosi oldingi gapga bog\'liq' % (q['k'], q['p']))
    for o in (q.get('o', []) if q.get('t') in ('v', 'h') else []):   # b, x — so'zning shakllari; s, f — qatordagi so'zlar
        for w in re.findall('[ء-يً-ْٰ]+', o):
            a = _aslsoz(w)
            if len(a) > 1 and a in old and a not in GRAMM:
                out.append('%s: КОНТЕКСТ — variantdagi «%s» oldingi qatorda, bu qatorda yo\'q' % (q['k'], w))
    return out


def main():
    tanla = {int(x) for x in sys.argv[1:] if x.isdigit()}
    MJ = json.load(open(os.path.join(ROOT, 'data', 'mashq.json'), encoding='utf-8'))
    S, TT = MJ['s'], MJ.get('t', [])      # t — yangi savol turlari (savol.js)
    turli = collections.defaultdict(list)
    for q in TT:
        turli[q['d']].append(q)
    tf = os.path.join(ROOT, 'src', 'build', 'savol-tuzatish.json')
    T = json.load(open(tf, encoding='utf-8')) if os.path.exists(tf) else {}
    kutadi = {int(k) for k in T.get('_kutadi', {})}
    qoldi = {(int(d), k) for d, t in T.items() if not d.startswith('_') for k in t.get('qoldi', {})}
    dars = collections.defaultdict(list)
    for q in S:
        dars[q['d']].append(q)
    natija = collections.defaultdict(list)

    def yoz(d, tur, matn):
        kk = re.findall(r'\b\d+-\d+\b', matn.split('-darsdagi')[0] if '-darsdagi' in matn else matn)
        if kk and all((d, k) in qoldi for k in kk):
            return
        if d in kutadi and tur != 'XATO':
            tur = 'KUTADI'
        natija[d].append((tur, matn))

    for d in sorted(set(dars) | set(turli)):
        L, TL = dars.get(d, []), turli.get(d, [])
        if tanla and d not in tanla:
            continue
        jami = len(L) + len(TL)
        if jami < KAM:
            yoz(d, 'DIQQAT', '%d ta savol (kamida %d bo\'lsin)' % (jami, KAM))
        # qolip (26.11.2026): turli savoli bor darsda 5 bosqichning har biridan kamida bitta (bq — ajrat.py, savol.js QTX.bq)
        if TL:
            bor = {1} if L else set()
            bor |= {q.get('bq') or BQ.get(q['t'], 3) for q in TL}
            yoq = [str(x) for x in range(1, 6) if x not in bor]
            if yoq:
                yoz(d, 'DIQQAT', 'qolip: %s-bosqich savoli yo\'q' % ', '.join(yoq))
            qat = collections.defaultdict(list)          # «Бўш жой» / «Хатони топ» qatorida boshqa savol bo'lmasin (javobni ko'rsatadi)
            for q in L + TL:
                qat[q['k'].split('-')[0]].append(q)
            for l, qs in qat.items():
                bx = [q for q in qs if q.get('t') in ('b', 'x') and 'var' not in q]
                if bx and len(qs) > 1:
                    yoz(d, 'DIQQAT', 'qolip: %s-qatorda «%s» bilan yana %d savol (javobni ochadi)' % (l, bx[0]['k'], len(qs) - 1))
            for q in TL:
                if q['t'] in ('f', 'x') and len(q.get('ok', [])) < 4:
                    yoz(d, 'DIQQAT', '%s (%s): gapda %d so\'z — taxmin oson' % (q['k'], q['t'], len(q.get('ok', []))))
        # taxmin: doim bitta harakat / holatni bosish (zamma ↔ Раф, fatha ↔ Насб, kasra ↔ Жар); boshqa turda — tasodif (1/variant)
        HOLAT = {'R': 'Раф', 'N': 'Насб', 'J': 'Жар'}
        eng, top = 0, 'R'
        for X in ('R', 'N', 'J', 'Z'):
            b = sum(1 for q in L if javob(q) == X)
            b += sum(1 for q in TL if q['t'] == 'h' and q['o'][q['to']] == HOLAT.get(X))
            b += sum(1.0 / len(q['o']) for q in TL if q['t'] != 'h')
            if b > eng:
                eng, top = b, X
        foiz = round(100 * eng / jami) if jami else 0
        if foiz >= OTISH:
            yoz(d, 'BOSQICH3', 'doim «%s» bosilsa %d%% — taxmin bilan o\'tadi' % ({'R': 'замма / Раф', 'N': 'фатҳа / Насб', 'J': 'касра / Жар', 'Z': 'сукун'}.get(top, top), foiz))
        # 26.11.2026 (2-tekshiruv): doim bir xil o'rindagi tugmani bosish (1-dars: doim 1-tugma 83% edi — qo'lda yozilgan
        # variantlarda to'g'ri javob ko'pincha birinchi turardi). «Сабабчини топ» — tasodif (1/so'z).
        for N in range(3):
            b = sum(1 for q in L if N < len(q['var']) and q['var'][N][0] == q['gap'][q['w']][0])
            b += sum(1 for q in TL if q['t'] != 's' and q['to'] == N)
            b += sum(1.0 / max(1, len(q.get('ok') or q['gap']) ) for q in TL if q['t'] == 's')
            foiz = round(100 * b / jami) if jami else 0
            if foiz >= OTISH:
                yoz(d, 'BOSQICH3', 'doim %d-tugma bosilsa %d%% — taxmin bilan o\'tadi' % (N + 1, foiz))
        for q in TL:
            if not 0 <= q['to'] < len(q['o']):
                yoz(d, 'XATO', '%s (%s): to\'g\'ri javob yo\'q' % (q['k'], q['t']))
            if q['t'] not in ('s', 'f', 'x') and len(set(q['o'])) < len(q['o']):   # so'z bosiladigan turda bir xil so'z ikki joyda bo'lishi mumkin
                yoz(d, 'XATO', '%s (%s): variant takror' % (q['k'], q['t']))
            if len(q['o']) < 2:
                yoz(d, 'XATO', '%s (%s): variant kam' % (q['k'], q['t']))
            if not q.get('iz'):
                yoz(d, 'DIQQAT', '%s (%s): javobdan keyin izoh yo\'q' % (q['k'], q['t']))
            # 05.12.2026: tarjima savolida gap tarjimasi ko'rinsa — javob ochiq («Боб якуни»da 36 ta shunday edi; tur.yt → ajrat.py tr bermaydi)
            if q.get('tr') and (q.get('yt') or 'таржима' in q.get('s', '')):
                yoz(d, 'XATO', '%s (%s): gap tarjimasi ko\'rinadi — javobni ochadi (tur ga yt: 1)' % (q['k'], q['t']))
            # «Ҳолати?» — javob dars tahliliga zid bo'lmasin (28.11.2026)
            # 28.11.2026: javob «Насб, тақдирий фатҳа» / «Жар ўринда» / «Эъробдан ўрни йўқ» shaklida ham bo'ladi — boshidagi holat olinadi
            jv = q['o'][q['to']] if 0 <= q['to'] < len(q['o']) else ''
            hj = next((h for h, _ in HOL_AR if jv == h or jv.startswith(h + ' ') or jv.startswith(h + ',')), None)
            if q['t'] == 'h' and 'ўрни йўқ' in jv:
                tw, hs = tahlil_holat(d, q)
                e = irb(d).get(q['k'].split('~')[0]) or {}
                b = _bolak(e.get('k', []), re.sub(r'[^ء-ي]', '', plain(tw)))
                if not b or 'ўрин йўқ' not in b[1]:
                    yoz(d, 'XATO', '%s (h): TAHLIL — javob «%s», dars tahlilida %s «%s»' % (q['k'], jv, tw, b[1] if b else '—'))
            if q['t'] == 'h' and hj:
                tw, hs = tahlil_holat(d, q)
                if hs is None:
                    yoz(d, 'DIQQAT', '%s (h): TAHLIL — dars tahlilida bu kalit yo\'q, holatni o\'zing solishtir' % q['k'])
                elif not hs:
                    yoz(d, 'DIQQAT', '%s (h): TAHLIL — %s holati tahlildan aniqlanmadi, o\'zing solishtir' % (q['k'], tw))
                elif hj not in hs:
                    yoz(d, 'XATO', '%s (h): TAHLIL — javob «%s», dars tahlilida %s «%s»' % (q['k'], jv, tw, '/'.join(sorted(hs))))
        for q in L + TL:                                  # 05.12.2026: javob ko'rsatilgan qatordan topilsin
            for m in kontekst(d, q):
                yoz(d, 'DIQQAT', m)
        bir = collections.defaultdict(list)
        for q in L:
            G, w = q['gap'], q['w']
            tw = G[w][0]
            v = [x[0] for x in q['var']]
            if tw not in v:
                yoz(d, 'XATO', '%s: to\'g\'ri javob variantlarda yo\'q' % q['k'])
            if len({x.strip() for x in v}) < len(v):
                yoz(d, 'XATO', '%s: ikki variant bir xil ko\'rinadi' % q['k'])
            for x in v:     # olmosh harakati: «…ُهِمْ», «…َهِ» kabi shakl arabchada yo'q (ه o'zak harfi bo'lsa — DIQQAT, o'zing qara)
                if re.search('[َُ]هِ|ِهُ', x):
                    yoz(d, 'DIQQAT', '%s: variant shakli shubhali (olmosh harakati?) — %s' % (q['k'], x))
            lb = {x[0]: x[2] for x in q['var']}
            ogri = [x for x in lb if lb[x] not in STD]
            # faqat to'g'ri variantda izoh bo'lsa yoki yorliqda qoida aytilsa — javob ochiladi;
            # hamma variantda holat yozilgani («و — раф», «ي — насб/жар») — ochmaydi
            if ogri and ((tw in ogri and len(ogri) < len(v)) or any(re.search('мунсариф|ўрнига|ўрнида|учун|оддий', lb[x]) for x in ogri)):
                yoz(d, 'XATO', '%s: yorliq javobni ochib qo\'yishi mumkin (%s)' % (q['k'], '; '.join(lb[x] for x in ogri)))
            oz = ozak(tw)
            if oz in QOTGAN:
                yoz(d, 'DIQQAT', '%s: harakati o\'zgarmaydigan so\'z — %s' % (q['k'], tw))
            qoshni = plain(' '.join(x[0] for x in G[max(0, w - 2):w + 3]))
            for a, b in IBORA:
                if oz == ozak(a) and b in qoshni:
                    yoz(d, 'DIQQAT', '%s: yodlangan ibora — %s' % (q['k'], tw))
            prev = plain(G[w - 1][0]) if w else ''
            bir[(prev, plain(tw), javob(q))].append(q['k'])
        for v in bir.values():
            if len(v) > 1:
                yoz(d, 'XATO', 'dars ichida bir xil savol: ' + ', '.join(v))

    # darslararo takror: bir xil o'zak + harakat + vazifa
    m = collections.defaultdict(list)
    for q in S:
        tw = q['gap'][q['w']][0]
        m[(ozak(tw), javob(q), vazifa(q))].append((q['d'], q['k']))
    for k, v in m.items():
        ds = sorted({d for d, _ in v})
        if len(ds) > 1:
            kech = [x for x in v if x[0] != ds[0]]
            for d, kk in kech:
                if not tanla or d in tanla:
                    yoz(d, 'DIQQAT', '%s: %s-darsdagi savol bilan bir xil (%s — %s)' % (kk, ds[0], k[0], k[2]))

    # 30.11.2026: to'liq zanjir — tushuncha birinchi kelgan darsda (src/build/tushunchalar.json; 23-savollar.md «Zanjir…» 4)
    tsf = os.path.join(ROOT, 'src', 'build', 'tushunchalar.json')
    dlf = os.path.join(ROOT, 'data', 'darslar.json')
    if os.path.exists(tsf) and os.path.exists(dlf):
        tartib = [x['n'] for x in json.load(open(dlf, encoding='utf-8'))['s']]
        for t in json.load(open(tsf, encoding='utf-8'))['royxat']:
            rx = re.compile(t['rx'])
            bir = next((n for n in tartib
                        if any(rx.search(p[1].lower()) for e in irb(n).values() for p in e.get('k', []) if len(p) > 1)), None)
            if tanla and bir not in tanla and t['dars'] not in tanla:
                continue
            if bir != t['dars']:
                yoz(t['dars'], 'DIQQAT', 'tushuncha «%s»: tushunchalar.json da %s-dars, tahlilda birinchi — %s-dars'
                    % (t['nom'], t['dars'], bir))
            tur = T.get(str(bir), {}).get('tur', {})
            if bir and not any(q.get('z') and rx.search((q.get('iz', '') + ' ' + str(q.get('j', ''))).lower()) for q in tur.values()):
                yoz(bir, 'DIQQAT', 'tushuncha «%s» shu darsda birinchi, lekin to\'liq zanjiri (tur.z) yo\'q' % t['nom'])

    jami = collections.Counter()
    for d in sorted(natija):
        print('— %s-dars (%d savol%s)' % (d, len(dars.get(d, [])) + len(turli.get(d, [])), ', shundan %d turli' % len(turli[d]) if turli.get(d) else ''))
        for tur, matn in natija[d]:
            jami[tur] += 1
            print('  %-8s %s' % (tur, matn))
    print('Jami: %d savol, %d dars · XATO %d · DIQQAT %d · BOSQICH3 %d · KUTADI %d' % (
        sum(len(dars[d]) for d in dars if not tanla or d in tanla) + sum(len(turli[d]) for d in turli if not tanla or d in tanla),
        len([d for d in set(dars) | set(turli) if not tanla or d in tanla]),
        jami['XATO'], jami['DIQQAT'], jami['BOSQICH3'], jami['KUTADI']))
    sys.exit(1 if jami['XATO'] else 0)


if __name__ == '__main__':
    main()
