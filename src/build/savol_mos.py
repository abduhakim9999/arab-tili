#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""«Эъроб» savollari — javob ↔ tahlil mosligi (ikkinchi, mustaqil tekshiruv; 08.12.2026).

    python3 src/build/savol_mos.py 16          # bitta dars
    python3 src/build/savol_mos.py             # hamma darslar (faqat XATO / SHUBHA soni)
    python3 src/build/savol_mos.py --xato      # «joyla»da (deploy.sh): XATO bo'lsa to'xtaydi (SHUBHA — eski darslarda bor, to'xtatmaydi)

Foydalanuvchi (08.12.2026): «Ustoz bilan maslahat qilmayman — sen kuchli tekshirish tizimi qil va o'zing qaror qil».
savol_tekshir.py savolning SHAKLINI tekshiradi (tartib, variantlar, kontekst); bu skript MAZMUNINI —
har savolning to'g'ri javobi dars tahlilidagi (NN.html: IRB `k`/`s`, TR) bilan bir xilmi va
noto'g'ri variantlardan biri ham tahlilga ko'ra to'g'ri bo'lib qolmaydimi:
  1. harakat savoli — to'g'ri variant matndagi so'zning o'zi, holati (раф/насб/жар) tahlildagi bilan bir xil;
  2. «вазифаси» — javob so'zning tahlildagi vazifasi (`s` va `k` ning 1-qatori), boshqa variant emas;
  3. «таржимада» — javob shu so'zning tarjima bo'lagida bor, boshqa variant yo'q;
  4. «Жуфтини топ» / «Сабабчини топ» — tanlangan so'z tahlilda tilga olingan;
  5. «Хатони топ» — xato shakl so'zning o'zidan faqat harakatda farq qiladi, to'g'ri shakl tahlil holatiga mos;
  6. qolgan «Нима учун / қайси» savollari — javobning asosiy so'zlari tahlilda bor, boshqa variantniki yo'q;
  6a. «Нима учун …?» — noto'g'ri variant so'z haqida ROST gap emas (yarim to'g'ri chalg'ituvchi: amili, vazifasi,
      ғайри мунсарифлик sababi; 14.12.2026, 101-dars أَشْهَرِ «مِنْ сабаб жар») — XATO; qoidasi savol-mos-qoida.json «yarim»;
  6b. BELGI (27.12.2026, 84-dars 8-gap: belgi طَرِيقِ da, javob va izoh خَالِدِ niki edi) — izoh belgilangan so'z haqida
      boshlanadi; to'g'ri javob so'zni o'ziga bog'lamaydi («طَرِيقِ — طَرِيقِ га музофун илайҳ»); noto'g'ri variant so'zdan
      oldin rostdan turgan harfni aytmaydi («فِي дан кейин келгани учун»). Uchalasi — XATO, `mos_ok` bilan O'CHIRILMAYDI;
  6v. QISM O'RNI (27.12.2026, 89-dars لِلتَّعْلِيمِ: old harf لِ o'rniga o'zakdagi لِ bo'yalgan edi) — so'zning bo'yaladigan
      qismi tahlildagi o'rnida: birinchi bo'lak — so'z boshida, oxirgi bo'lak — so'z oxirida; savolda nomi aytilgan
      harf bo'yalgan harfning o'zi. XATO, `mos_ok` bilan O'CHIRILMAYDI;
  6g. KO'MAKCHI (28.12.2026, 89-dars بَعْدَ أَنْ يُنْهِيَ: javob «тугатишидан» edi) — بَعْدَ (أَنْ) dan keyingi so'zning tarjima
      javobi «-ганидан», قَبْلَ (أَنْ) dan keyingisiniki «-ишидан» (docs/qoidalar/tarjima.md 7). XATO, `mos_ok` bilan O'CHIRILMAYDI;
  6d. SHERIK (31.12.2026, 16-dars إِلَى أَيْنَ: belgi faqat أَيْنَ da, javob «Қаерга» — ikki so'zniki edi) — javobda belgilanmagan
      so'zning ma'nosi bo'lmasin: jar harfi («-га, -да, -дан»), инкор (لَا، لَمْ), كَانَ («…арди»), الَّذِي yoki мавсуф («…диган»),
      أَنْ («…ишни»), إِذَا («…са»), sanoq soni, so'zning o'zidagi olmosh; izoh «X билан бирга», «кейинида X келгани учун» desa — X ham.
      Bor bo'lsa — o'sha so'z ham belgilanadi (`br`). «Белгиланган сўзлар / шибҳи жумла / бирикма» — belgi ham ko'p so'zda.
      XATO, `mos_ok` bilan O'CHIRILMAYDI (faqat izohdan topilgani — `yolgiz`: sababi bilan);
  7. izoh — so'z bilan boshlanadi va tahlilga zid holat aytmaydi.
XATO — tuzatiladi; SHUBHA — Claude o'ylab hal qiladi (to'g'ri bo'lsa `savol-tuzatish.json` → `mos_ok` ga sababi bilan).
"""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from imlo_tekshir import komakchi  # noqa: E402

ROOT = os.getcwd()
HK = re.compile('[ً-ْٰـ]')
dec = json.JSONDecoder()
Q = json.load(open(os.path.join(ROOT, 'src/build/savol-mos-qoida.json'), encoding='utf-8'))   # qoidalar — kodsiz kengayadi
VZ = {k: v for k, v in Q['vazifa'].items() if not k.startswith('_')}
JUFT = {k: v for k, v in Q['juft'].items() if not k.startswith('_')}
ISTISNO = Q['harakat_istisno']['s']
OXIR_X = sorted(Q['xato_shakl']['oxir'], key=len, reverse=True)
SAVOL = Q['savol']
TAYYOR = [(k.strip(), v) for k, v in Q.get('tayyor', {}).items() if not k.startswith('_')]
HOL = {'R': 'раф', 'N': 'насб', 'J': 'жар'}
STOP = {'бўлгани', 'учун', 'дан', 'га', 'ва', 'бўлиб', 'сўз', 'белгиланган', 'олдидаги', 'яширин', 'замир', 'нинг'}


def plain(s):
    return HK.sub('', s).replace('ٱ', 'ا').replace('آ', 'ا').replace('أ', 'ا').replace('إ', 'ا')


def tan(s):
    return s.replace('ًا', 'اً')


def var(s, name):
    i = s.find('var ' + name + '=')
    return dec.raw_decode(s[i + len(name) + 5:])[0] if i >= 0 else None


def low(s):
    return s.lower().replace('ё', 'е')


def soz(s):
    """o'zbekcha mazmunli so'zlar (arabcha va qavslar olib)"""
    s = re.sub(r'[؀-ۿ]+', ' ', low(s))
    return [w for w in re.findall(r'[а-яўқғҳa-z0-9]+', s) if w not in STOP and len(w) > 1]


def dars(n):
    s = open(os.path.join(ROOT, '%d.html' % n), encoding='utf-8').read()
    if True:  # D=[...`...`] — JS shablon satr
        i = s.find('var D=['); j = s.find('\n];\n', i)
        D = re.findall(r'\[("[^"]*"),`([^`]*)`\]', s[i:j])
        D = [[json.loads(a), b] for a, b in D]
    W = [[w.split('|')[0].split('~')[0] for w in t.split('/')] for _, t in D]
    return W, var(s, 'IRB') or {}, var(s, 'TR') or []


def core(w):
    """so'z o'zagi: old harflar (و ف ب ل ك)، ال va oxirgi ت/ة siz — «وَكَانَتْ» ↔ «كَانَ», «لِأَنَّ» ↔ «أَنَّ»"""
    w = plain(w)
    w = re.sub(r'^[وف]', '', w) if len(w) >= 3 else w
    w = re.sub(r'^[بلك](?=ا)', '', w)
    w = re.sub(r'^ال', '', w)
    return re.sub(r'[تة]$', '', w)


REFRX = re.compile(r'([؀-ۿ]+)\s+(га маътуф|дан бадал|дан таъкид|нинг сифати|нинг хабари|нинг исми|нинг тамйизи|га музоф|нинг мафъулун|нинг фоили)')


def refs(txt):
    """tahlilda aniq aytilgan bog'lanish so'zlari: «اللَّحْمَ га маътуф» → اللَّحْمَ; «وَزْنُكَ даги كَ дан таъкид» → كَ"""
    return [core(m.group(1)) for m in REFRX.finditer(txt)]


def ktext(e, part=None):
    k = e.get('k', [])
    if part:
        k = [x for x in k if x[0] and qism(x[0], part)] or k
    return ' '.join(x[1] for x in k)


def qism(a, p):
    """tahlildagi bo'lak a savoldagi qism p mi: aynan yoki ال siz («اللَّهِ» ↔ «لَّهِ», 1-dars 7-2; 27.12.2026)"""
    f = lambda x: re.sub('^ا(?=ل)', '', plain(x))
    return a == p or f(a) == f(p)


YQ = Q.get('yarim', {})
YARIM_UCHUN = re.compile(r'\s*(бўлгани|қилингани|келгани|бўлиб|олгани|киргани|қилгани)\s+учун\s*$')


def _tok(s):
    return re.findall(r'[а-яўқғҳa-z0-9]+', low(s))


def _bor(w, toks):
    """so'z tahlilda bormi: qisqa so'z (≤5) — aynan, uzunrog'i — o'zagi (oxirgi 3 harfsiz, kamida 5): «қилингани» ↔ «қилинган»"""
    if len(w) <= 5: return w in toks
    st = w[:max(5, len(w) - 3)]
    return any(t.startswith(st) for t in toks)


def yarim(x, j, s, an, word, izoh=''):
    """«Нима учун …?» — noto'g'ri variant x so'z haqida rost gapmi (tahlil an da bor)? Rost bo'lsa — sababi (matn), bo'lmasa None.
    14.12.2026, 101-dars أَشْهَرِ: «مِنْ сабаб жар қилингани учун» — مِنْ uni rostdan jar qilgan, lekin savol kasra haqida."""
    an = re.sub(r'тагида[^,]*мустатир замир бор бўлиб, у [а-яўқғҳ]+', ' ', an)   # yashirin zamirning vazifasi — so'zniki emas
    tam = an + ' ' + izoh
    for tx in YQ.get('taxmin', []):
        tam = re.sub(r'\([^()]*' + re.escape(tx) + r'[^()]*\)', ' ', tam)
    tam = re.sub(r'(\S+\s+){1,2}каби\b', ' ', tam)   # «амр феъли каби» — taqqoslash, so'z haqida gap emas
    an_l = low(tam); toks = set(_tok(an)); tall = set(_tok(tam)); kal = YARIM_UCHUN.sub('', low(x)).strip()
    if re.fullmatch(r'ال(\s+билан)?', kal):   # «ال билан келгани учун» — so'zning o'zida ال bormi
        pw = re.sub(r'^[وف]', '', plain(word)); pw = re.sub(r'^[بلك](?=ال)', '', pw)
        return 'so\'zning o\'zida ال bor' if pw.startswith('ال') or pw.startswith('لل') else None
    for k, ib in YQ.get('sinonim', {}).items():
        if kal == k and any(i in an_l for i in ib): return 'tahlilda «%s»' % next(i for i in ib if i in an_l)
    ar = [plain(a) for a in re.findall(r'[؀-ۿ]+', x)]
    if ar and not all(a in plain(tam) for a in ar): return None
    yoq = set(_tok(s)) | set(_tok(j)) | STOP
    ws = [w for w in _tok(re.sub(r'[؀-ۿ]+', ' ', x)) if w not in yoq and len(w) > 1]
    if not ws and not ar: return None
    if len(ws) == 1 and not ar: return 'tahlilda: %s' % ws[0] if ws[0] in toks else None   # bitta so'z (vazifa nomi) — aynan
    if all(_bor(w, tall) for w in ws): return 'tahlilda: %s' % ' '.join((re.findall(r'[؀-ۿ]+', x)) + ws)
    return None


AR = '[\u0600-\u06ff]+'
JARH = {'في', 'من', 'عن', 'الي', 'علي', 'حتي', 'منذ', 'مذ'}


def _f(x):
    return re.sub('^ال', '', plain(x)).replace('ى', 'ي')


def belgi(t, w, prev, e):
    """savol belgisi javob va izoh bilan bitta so'zda turibdimi (6b). Qaytaradi: xato matnlari ro'yxati."""
    out = []; s = low(t.get('s', '') or ''); iz = t.get('iz', ''); j = t.get('j', '') or ''; p = t.get('p') if isinstance(t.get('p'), str) else None
    bol = {_f(x[0]) for x in e.get('k', []) if x[0]}          # so'zning tahlildagi bo'laklari
    men = {_f(w)} | ({_f(p)} if p else set())
    if iz and t['t'] != 'x' and not t.get('gap') and re.search(AR, iz):
        bosh = iz.split('—')[0] if re.match(AR, iz) else iz    # «خَالِدِ — …»; «Исм истифҳомлар … مَا ҳам …»
        so = [_f(x) for x in re.findall(AR, bosh)]
        ok = any(x in men or x in bol or x.rstrip('ةت') in {m.rstrip('ةت') for m in men | bol} for x in so)
        ok = ok or any(len(m) > 1 and x.endswith(m) and len(x) - len(m) <= 3 for x in so for m in men)      # عِنْدَمَا, بِالرَّغْمِ — belgi bir bo'lagi
        ok = ok or any(len(m) > 1 and x.startswith(m) for x in so for m in men)
        if not ok and ('агар' in s or 'қайси' in s or 'ўқилади' in s):    # o'zgargan shakl yoki javobning o'zi bilan boshlanadi
            ok = bool(so) and ('ўқилади' not in s or w.isdigit()) and all(x in [_f(y) for y in re.findall(AR, j + ' ' + (t.get('s') or ''))] for x in so)
        if ok and 'агар' in s and re.search(AR, j):               # o'zgargan shakl — belgilangan so'zning o'z shakli bo'lsin
            ok = any(y[:3] == x[:3] for y in [_f(z) for z in re.findall(AR, j)] for x in men | bol if len(x) > 2)
        if not ok: out.append('BELGI: izoh «%s» haqida, belgi boshqa so\'zda' % bosh.strip()[:40])
    m = re.match(r'\s*(' + AR + r') (га|нинг|дан) ', j)
    if m and _f(m.group(1)) == _f(p or w): out.append('BELGI: javob so\'zni o\'ziga bog\'laydi («%s»)' % j)
    if t['t'] == 'v' and 'нима учун' in s:
        old = {_f(prev)} if prev else set()
        old |= {x for x in bol if len(x) == 1 and p and x != _f(p)} | ({x for x in bol if len(x) == 1} if not p else set())   # old harf: بِـ، لِـ، كَـ
        for x in t.get('o', []):
            if x == j: continue
            g = re.search(r'(' + AR + r')\s+(дан кейин|келгани|сабаб)', x)
            if g and _f(g.group(1)) in old: out.append('BELGI: noto\'g\'ri variant «%s» — bu harf so\'zdan oldin rostdan bor' % x)
            if 'жар ҳарфидан кейин' in low(x) and 'касра билан' not in s and prev and re.sub('^[وف](?=..)', '', _f(prev)) in JARH: out.append('BELGI: noto\'g\'ri variant «%s» — oldida %s bor' % (x, prev))
    return out


def qism_orni(t, w, e, pj):
    """bo'yaladigan qism (p) so'zning to'g'ri joyidami (6v). pj — mashq.json dagi o'rin (harf bir necha marta bo'lsa), yo'q bo'lsa None.
    Sahifa kodidan (savol.js qismJoy) mustaqil: u harf sanaydi, bu — so'z boshi / oxiriga qaraydi."""
    out = []; p = t.get('p'); s = t.get('s') or ''
    m = re.search(r'Белгиланган (' + AR + ')', s)
    if m and m.group(1) != (p or w): out.append('QISM: savolda «%s», bo\'yalgani «%s»' % (m.group(1), p or w))
    if not p: return out
    if p not in w: return out + ['QISM: «%s» so\'zda yo\'q — butun so\'z bo\'yaladi' % p]
    if w.count(p) > 1 and pj is None: return out + ['QISM: «%s» so\'zda %d marta, o\'rni aniqlanmagan (ajrat.py ni yurgizing)' % (p, w.count(p))]
    i = pj if pj is not None else w.index(p)      # تَسْكُنَانِ ning ا si — oxirgi bo'lak, keyingi ن — raf alomati (71-dars), xato emas
    K = [x[0] for x in e.get('k', []) if x[0]]
    n = next((a for a, x in enumerate(K) if x == p), next((a for a, x in enumerate(K) if qism(x, p)), None))
    if n is None:
        return out + (['QISM: «%s» so\'zda %d marta, tahlilda alohida bo\'lak emas' % (p, w.count(p))] if w.count(p) > 1 else [])
    if w[i:i + len(p)] != p: out.append('QISM: o\'rin (%d) «%s» ga to\'g\'ri kelmaydi' % (i, p))
    elif n == 0 and len(K) > 1 and i != 0: out.append('QISM: «%s» — so\'zning birinchi bo\'lagi, lekin belgi so\'z ichida' % p)
    elif n == len(K) - 1 and n and plain(w[i + len(p):]) and not (plain(p) in 'اوي' and plain(w[i + len(p):]) == 'ن'): out.append('QISM: «%s» — so\'zning oxirgi bo\'lagi, lekin belgidan keyin yana harf bor' % p)
    return out


KELISHIK = re.compile(r'(га|қа|ка|да|дан|ни|нинг|гача)$')
INKOR = re.compile(r'(ма|май|мас|маган|мади|маса|манг|маслик)(диган|ди|ди[мкн]г?|й?миз|й?сиз|й?сан|ман|дингиз|дилар|син|нг)?$')
INKOR_S = {'لا', 'لم', 'لن', 'ما', 'ليس', 'لما'}
OLMOSH = re.compile(r'(им|инг|имиз|ингиз)(ни|нинг|га|да|дан|лар)?$')
MAVSUL = {'الذي', 'التي', 'الذين', 'اللاتي', 'اللذان', 'اللتان', 'من', 'ما'}


def sherik(t, li, wi, W, e):
    """javob faqat belgilangan so'z(lar)nikimi (6d). Qaytaradi: (qat'iy, izohdan) — xato matnlari ro'yxatlari."""
    q, y = [], []; s = low(t.get('s') or ''); j = low(t.get('j') or ''); iz = t.get('iz') or ''; p = t.get('p'); br = t.get('br') or []
    L = W[li]; bir = lambda x: re.sub(r'^[وف](?=..)', '', plain(x)); K = e.get('k', [])
    toliq = [x for x in br if len(x) < 2 or not x[1]]
    for x in br:
        if not (0 <= x[0] < len(L)): q.append('SHERIK: br %s — qatorda bunday so\'z yo\'q' % x)
        elif x[0] == wi: q.append('SHERIK: br da so\'zning o\'zi')
        elif len(x) > 1 and x[1] and x[1] not in L[x[0]]: q.append('SHERIK: br «%s» — %s ichida yo\'q' % (x[1], L[x[0]]))
    if br and t['t'] not in ('v', 'h', 's'): q.append('SHERIK: br faqat belgili savolda (v, h, s)')
    if q: return q, y
    # savol matni ↔ belgi soni
    if br and re.search(r'белгиланган (сўз|феъл|ҳарф)(нинг|ни)? ', s): q.append('SHERIK: %d ta so\'z belgilangan, savolda birlik («%s»)' % (len(br) + 1, t.get('s')))
    ichki = [plain(x[0]) for x in K if x[0]]                                           # so'zning o'zidagi bo'laklar: بِ، لِ، سَ، ي …
    if not br and re.search(r'белгиланган сўзлар', s): q.append('SHERIK: savolda «сўзлар», belgi bitta so\'zda')
    if re.search(r'белгиланган (шибҳи жумла|жар ва мажрур|бирикма|ибора|жумла)', s) or 'бирикмаси' in s:
        if not br and (p or len(ichki) < 2 or 'белгиланган жумла' in s): q.append('SHERIK: savol birikma haqida, belgi bitta so\'zda')
    if not ('таржима' in s or 'маъноси' in s or 'қандай маъно' in s): return q, y
    bel = {bir(L[x[0]]) if len(x) < 2 or not x[1] else plain(x[1]) for x in br}       # sherik so'zlar
    ozi = {plain(p)} if p else set(ichki) | {bir(L[wi])}
    if p: ozi |= {a for a in ichki if a in plain(p)}
    hamma = bel | ozi
    a0 = low(ktext(e, p)); a_ = a0 + ' ' + low(iz)
    jt = re.sub(r'\([^)]*\)', '', j.split('«')[1] if '«' in j else j).strip('« ».…!?')    # «Ўтган замон: «топмадим»» → топмадим
    ws = re.findall(r'[а-яўқғҳ]+', jt); ox = ws[-1] if ws else ''
    fel = 'феъли' in low(next((x[1] for x in K if x[0] and (not p or qism(x[0], p))), '')); muz = fel and 'музорий' in a0
    oldi = [bir(x) for x in L[max(0, wi - 1):wi]]
    if 'мажрур' in low(K[0][1] if K else '')[:40] and oldi and oldi[0].replace('ى', 'ي') in JARH and KELISHIK.search(ox) and oldi[0] not in bel:
        q.append('SHERIK: «%s» — qo\'shimcha %s niki, u belgilanmagan' % (t.get('j'), L[wi - 1]))
    if fel:
        if oldi and oldi[0] in INKOR_S | {'ان', 'كي'} and oldi[0] not in bel: q.append('SHERIK: fe\'l oldidagi %s belgilanmagan — tarjimada fe\'l bilan bitta so\'z' % L[wi - 1])
        if INKOR.search(ox) or ox in ('эди', 'эдилар') and len(ws) > 1 and ws[-2].endswith('мас') or any(w.endswith(('майдиган', 'маган')) for w in ws):
            if not hamma & INKOR_S: q.append('SHERIK: javobda инкор bor, لَا / لَمْ belgilanmagan')
        if muz and re.search(r'(рди|рдим|рдинг|рдик|рдилар|рдингиз)$|\bэди', jt) and not {x[:3] for x in hamma} & {'كان'}: (q if any(bir(x)[:3] == 'كان' for x in L[:wi]) else y).append('SHERIK: «%s» — ўтган замон كَانَ дан, u belgilanmagan' % t.get('j'))
        if re.search(r'(диган|ган)\b', jt) and re.search(r'сила|сифат', a_) and not (bel & MAVSUL or toliq): q.append('SHERIK: «%s» — сифатдош الَّذِي / мавсуфдан, u belgilanmagan' % t.get('j'))
        if re.search(r'(иш|иши|ишни|ишга|ишлари|ишларини|ганидан|ишидан)\b', jt) and muz and not hamma & {'ان', 'ما', 'ل', 'كي', 'لان'}: q.append('SHERIK: «%s» — масдар маъноси أَنْ дан, u belgilanmagan' % t.get('j'))
        if re.search(r'са(м|нг|к|лар|нгиз)?$', ox) and ox != 'нарса' and 'агар' not in s and not hamma & {'اذا', 'ان', 'لو'}: q.append('SHERIK: «%s» — шарт إِذَا / إِنْ дан, u belgilanmagan' % t.get('j'))
    if any(z in a_ for z in ('санаб ўтилган', 'сондан кейин')) and wi - 1 not in [x[0] for x in br]: q.append('SHERIK: sanoq soni (%s) belgilanmagan — birlik / ko\'plik shundan' % L[wi - 1])
    if p and not fel and any(OLMOSH.search(w) for w in ws) and any('замир' in low(x[1]) and x[0] and not qism(x[0], p) and plain(x[0]) not in plain(p) for x in K): q.append('SHERIK: «%s» — egalik qo\'shimchasi so\'zning belgilanmagan qismidan' % t.get('j'))
    # izohning o'zi sherik so'zni aytsa: «X билан бирга», «кейинида X келгани», «X дан кейин», «олдидаги X»
    for m in re.finditer(r'(?:(олдида|олдидаги|олдидан|кейинида|кейинги|кейинидаги)\s+(' + AR + r'(?:\s+' + AR + r')*))|((' + AR + r')\s+(?:билан бирга|дан кейин))', iz):
        for x in re.findall(AR, m.group(2) or m.group(4)):
            px = bir(x); joy = [i for i, z in enumerate(L) if i != wi and (bir(z) == px or (len(px) == 1 and plain(z)[:1] == px) or (len(px) > 1 and plain(z) == px))]
            if joy and px not in hamma and not any(i in [b[0] for b in br] for i in joy): y.append('SHERIK: izoh «%s» deydi, %s belgilanmagan' % (m.group(0).strip(), x))
    return q, y


def tekshir(n, tz, mashq, chiq=True):
    W, IRB, TR = dars(n)
    xato, shubha, ok = [], [], 0
    okset = tz.get('mos_ok', {})

    def bs(k):      # belgilangan so'z har xabarda ko'rinadi — raqamni qo'lda sanab adashilmasin (27.12.2026)
        l_, w_ = map(int, k.split('~')[0].split('-')[:2]); p_ = tz.get('tur', {}).get(k, {}).get('p')
        return W[l_][w_] + (' / %s' % p_ if p_ else '')

    def X(k, m): xato.append('%d %s [%s]: %s' % (n, k, bs(k), m))

    def S(k, m):
        if k not in okset: shubha.append('%d %s [%s]: %s' % (n, k, bs(k), m))
    # 1. harakat savollari
    for q in mashq:
        if q.get('d') != n: continue
        k = q['k']; li, wi = map(int, k.split('-')[:2]); w = W[li][wi]
        to = [v for v in q['var'] if tan(v[0]) == tan(w)]
        if len(to) != 1: X(k, 'harakat: matndagi shakl (%s) variantlarda %d marta' % (w, len(to))); continue
        if to[0][1] != q['t']: X(k, 'harakat: to\'g\'ri variant holati %s, savol %s' % (to[0][1], q['t']))
        kt = low(ktext(IRB.get(k, {})))
        h = HOL.get(q['t'])
        if not any(z in kt for z in ISTISNO):
            if h and h not in kt: X(k, 'harakat: tahlilda «%s» yo\'q' % h)
            for o in HOL.values():
                if o != h and (o + ' қилинган') in kt.split('↳')[0]: X(k, 'harakat: tahlil «%s қилинган» deydi' % o)
        ok += 1
    # 2–7. turli savollar
    for k, t in tz.get('tur', {}).items():
        base = k.split('~')[0]
        if t.get('gap'): ok += 1; continue
        if t['t'] in ('v', 'h', 'f') and not any(z in (low(t.get('s') or '') or ('ҳолати' if t['t'] == 'h' else '')) for g in SAVOL.values() if isinstance(g, list) for z in g):
            S(k, 'yangi savol matni — tekshiruv qoidasi yo\'q, qo\'lda o\'qing va savol-mos-qoida.json «savol» ga qo\'shing')
        if t['t'] not in ('v', 'h', 'f', 's', 'x', 'b'):
            S(k, 'yangi savol turi «%s» — tekshiruv qoidasi yo\'q' % t['t'])
        e = IRB.get(base, {}); kt = low(ktext(e, t.get('p'))); s = low(t.get('s', ''))
        li, wi = map(int, base.split('-')[:2]); w = W[li][wi]
        o = [low(x) for x in t.get('o', [])]; j = low(t.get('j', ''))
        # 6b. belgi, javob va izoh — bitta so'z (hamma turda, birinchi bo'lib; mos_ok o'chirmaydi)
        for m in belgi(t, w, W[li][wi - 1] if wi else '', e): X(k, m)
        for m in qism_orni(t, w, e, QJOY.get((n, k))): X(k, m)   # 6v
        a6, b6 = sherik(t, li, wi, W, e)                         # 6d
        for m in a6 + ([] if t.get('yolgiz') else b6): X(k, m)
        # 6g. «кейин» / «олдин» ga mos shakl
        if 'таржима' in s or 'маъноси' in s:
            old = [plain(x).lstrip('وف') for x in W[li][max(0, wi - 2):wi]]
            for z, km in (('بعد', 'кейин'), ('قبل', 'олдин')):
                if old and (old[-1] == z or (len(old) == 2 and old[0] == z and old[1] in ('ان', 'ما'))):
                    for a, b, m in komakchi(j.strip('« ».') + ('' if km in j else ' ' + km)): X(k, 'ko\'makchi: javob «%s %s» → «%s» (%s)' % (a, km, b, m))
        if t['t'] == 'v' and 'вазифаси' in s:
            first = low(e.get('k', [['', '']])[0][1]) if not t.get('p') else kt
            nom = [low(x) for x in VZ.get(e.get('s', ''), [])]
            if not nom and e.get('s'): S(k, 'vazifa: «%s» qoida faylida yo\'q (savol-mos-qoida.json «vazifa» ga qo\'shing)' % e.get('s'))
            jw_ = set(soz(j))
            if j.split(' (')[0] not in first and j not in nom and j != low(e.get('s', '')) and not (jw_ and jw_ <= set(soz(first))): X(k, 'vazifa: «%s» tahlilda yo\'q (s=%s)' % (j, e.get('s')))
            for x in o:
                if x != j and x.split(' (')[0] in first.split(',')[0]: X(k, 'vazifa: noto\'g\'ri variant «%s» ham tahlilda' % x)
        elif t['t'] == 'v' and 'таржима' in s:
            sh_ = [wi] + [x[0] for x in t.get('br') or []]          # birga belgilangan so'zlar (31.12.2026)
            parts = [low(c[0]) for c in (TR[li] if li < len(TR) else []) if any(z in c[1] for z in sh_)]
            p = ' '.join(parts)
            if not p: S(k, 'tarjima: so\'z TR da topilmadi')
            else:
                cl = lambda x: re.sub(r'[^а-яўқғҳ0-9 ]', '', x)
                bor = cl(j) in cl(p) or bool(t.get('br')) and all(z in cl(p) for z in cl(j).split())     # «шуғулланадиган … хобби» — orada boshqa so'z bo'lishi mumkin
                if not bor and not re.match(r'^\d', p): S(k, 'tarjima: «%s» bo\'lakda yo\'q («%s»)' % (j, p))
                for x in o:
                    if x != j and re.search(r'(^|\s)' + re.escape(cl(x)) + r'($|\s)', cl(p)): X(k, 'tarjima: noto\'g\'ri «%s» ham bo\'lakda' % x)
        elif t['t'] == 's':
            if not re.match(r'^\d+-\d+', str(t.get('j', ''))): ok += 1; continue   # javob savol.js da tahlildan
            jl, jw = map(int, t['j'].split('-')[:2]); jk = '%d-%d' % (jl, jw)
            je = IRB.get(jk, {}); jt = low(ktext(je)); js_ = je.get('s', '')
            if 'қайтади' in low(t.get('s', '')):     # olmosh / yashirin foil kimga qaytadi — tahlilning izoh qatori («هَا — مَرَاحِلُ га қайтади») aytgan so'z (25.12.2026, 89-dars)
                qy = ' '.join(x[1].split(' га қайтади')[0] for x in e.get('k', []) if not x[0] and ' га қайтади' in x[1])
                if qy:
                    cj = core(W[jl][jw])
                    if cj not in core(qy).replace(' ', '') and not any(len(core(z)) > 2 and core(z) in cj for z in re.findall('[\u0621-\u0652]+', qy)): X(k, 'juft: tahlilda «… га қайтади» boshqa so\'z (%s), javob %s' % (qy, W[jl][jw]))
                    ok += 1; continue
            rf = refs(ktext(e, t.get('p')))
            if rf and 'сабаб' not in low(t.get('s', '')):     # tahlil bog'langan so'zni aniq aytgan — faqat shu to'g'ri
                cj = core(W[jl][jw])
                if not any(cj == r or (len(r) > 1 and (r in cj or cj in r)) for r in rf):
                    X(k, 'juft: tahlilda bog\'langan so\'z %s, javob %s' % ('/'.join(rf), W[jl][jw]))
                ok += 1; continue
            # so'z bo'laklari ham hisob (25.12.2026, 88-dars: كُتُبَهُمْ — tahlilda «كُتُبَ («китоблар») га қайтади»)
            nom = [core(W[jl][jw])] + [core(x[0]) for x in je.get('k', []) if x and x[0] and len(core(x[0])) > 2]
            kt = ktext(e, t.get('p'))
            if not any(n in core(kt).replace(' ', '') or n in plain(kt) for n in nom):
                sh = low(ktext(e, t.get('p'))); jall = jt + ' ' + low(js_)
                rol = [r for r in JUFT if r in sh]
                if not rol: S(k, 'juft: belgilangan so\'z roli qoida faylida yo\'q (savol-mos-qoida.json «juft»)')
                elif not any(v in jall for r in rol for v in JUFT[r]): X(k, 'juft/sababchi: %s tahlilda tilga olinmagan va roli mos emas' % W[jl][jw])
        elif t['t'] == 'x':
            xs = t['x']
            a_, b_ = plain(xs), plain(w)
            st = lambda x: next((x[:-len(plain(o))] for o in OXIR_X if x.endswith(plain(o)) and len(x) > len(plain(o)) + 1), x)
            if a_ != b_ and st(a_) != st(b_) and not any(a_ + o == b_ or b_ + o == a_ for o in OXIR_X): X(k, 'xato shakl harfda ham farq qiladi: %s / %s' % (xs, w))
            if tan(xs) == tan(w): X(k, 'xato shakl to\'g\'risi bilan bir xil')
            h = {'ُ': 'раф', 'ٌ': 'раф', 'َ': 'насб', 'ً': 'насб', 'ِ': 'жар', 'ٍ': 'жар'}
            last = [h[c] for c in tan(w) if c in h]
            if last and last[-1] not in low(ktext(e)) and not any(z in low(ktext(e)) for z in ISTISNO + ['нуннинг', 'аломати ي', 'аломати ا', 'аломати و']):
                X(k, 'xato_top: to\'g\'ri shakl holati (%s) tahlilda yo\'q' % last[-1])
        elif t['t'] in ('v', 'h', 'f'):
            if 'нечта сўз' in s: ok += 1; continue
            if not any(z in s for z in ('мутааллиқ', 'таъкид', 'сабаб')):   # bog'lanish so'ralsa — ↳ izohlar ham
                k_ = [x for x in e.get('k', []) if len(x) < 3 or x[2] != 'n']
                kt = low(' '.join(x[1] for x in ([x for x in k_ if qism(x[0], t.get('p'))] if t.get('p') else []) or k_))   # qism tahlilda alohida bo'lmasa — butun so'z (94-dars تَتَحَدَّثِينَ ning ي si)
            js = soz(j)
            nt = low(' '.join(x[1] for x in e.get('k', []) if len(x) >= 3 and x[2] == 'n'))   # «↳» izohlar: javobning HAMMA so'zi shu yerda bo'lsa ham bas («ғайри мунсариф (…)»)
            if t['t'] == 'h':     # javobdagi holat tahlildagi bilan aynan bir xil (27.12.2026; avval faqat bitta so'z tutsa bas edi)
                hj = re.match(r'(раф|насб|жар|жазм)', j)
                if hj and re.search(r'(раф|насб|жар|жазм) (қилинган|ўринда)', kt) and not re.search(hj.group(1) + r' (қилинган|ўринда)', kt): X(k, 'ҳолати: javob «%s», tahlilda boshqa holat' % t.get('j'))
            if t['t'] == 'f':
                pass
            elif any(jb in j and all(z in low(ktext(e, t.get('p'))) for z in sh) for jb, sh in TAYYOR):
                pass            # qoida: javob tahlilning shu belgilaridan kelib chiqadi (savol-mos-qoida.json «tayyor»)
            elif js and not any(x in kt for x in js) and not all(x in nt for x in js):
                S(k, '«%s» so\'zlari tahlilda yo\'q' % j)
            ty = lambda z: any(jb in z and all(h in low(ktext(e, t.get('p'))) for h in sh) for jb, sh in TAYYOR)
            for x in o:
                if x != j and ty(x) and not ty(j): X(k, 'qoida bo\'yicha to\'g\'ri javob — «%s» (savol-mos-qoida.json «tayyor»)' % x)
            for x in o:
                if x == j: continue
                xs_ = [y for y in soz(x) if y not in js]
                kz = set(_tok(re.sub(r'тагида[^,]*мустатир замир бор бўлиб, у [а-яўқғҳ]+', ' ', kt)))   # yashirin zamir vazifasi — so'zniki emas; «музоф» ≠ «музофун»
                if xs_ and all(y in kt and _bor(y, kz) for y in xs_): S(k, 'noto\'g\'ri «%s» so\'zlari ham tahlilda' % x)
            if 'қайси' in s:
                ar = re.findall(r'[؀-ۿ]+', t.get('j', '')); rf = refs(ktext(e, t.get('p')))
                if 'қайтади' in s: rf = [core(m) for m in re.findall(r'([؀-ۿ]+) га қайтади', ktext(e))] or rf   # zamir nimaga qaytadi: «هَا — الشَّهَادَةِ га қайтади» (87-dars 25-6; 25.12.2026)
                if ar and rf and core(ar[0]) not in rf: X(k, 'bog\'lanish: tahlilda %s, javob %s' % ('/'.join(rf), ar[0]))
                for x in t.get('o', []):
                    xa = re.findall(r'[؀-ۿ]+', x)
                    if x != t.get('j') and xa and rf and core(xa[0]) in rf: X(k, 'bog\'lanish: noto\'g\'ri variant %s tahlildagi bilan bir xil' % xa[0])
        # 6a. yarim to'g'ri chalg'ituvchi (14.12.2026) — «Нима учун …?» variantida so'z haqida rost gap bo'lmasin
        if t['t'] == 'v' and any(z in s for z in YQ.get('savol', [])) and not any(z in s for z in YQ.get('emas', [])):
            kp = [y for y in e.get('k', []) if not t.get('p') or y[0] in (t.get('p'), '')]
            an_ = ' '.join(y[1] for y in kp if len(y) < 3 or y[2] != 'n')       # so'zning o'z tahlili
            nt_ = ' '.join(y[1] for y in kp if len(y) >= 3 and y[2] == 'n')     # izoh qatorlari — faqat «sinonim» uchun
            for x in t.get('o', []):
                if low(x) == j: continue
                sb = yarim(x, t.get('j', ''), t.get('s', ''), an_, t.get('p') or w, nt_)
                if sb and k not in okset: X(k, 'yarim to\'g\'ri chalg\'ituvchi «%s» — %s (23-savollar.md «Yarim to\'g\'ri chalg\'ituvchi»)' % (x, sb))
        # 7. izoh
        iz = t.get('iz', '')
        ozak = lambda x: re.sub('^ال', '', plain(x)).replace('ى', 'ي')     # faqat bosh ال (avval حَالُكَ ichidagi «ال» ham olinib, bekorga shubha chiqardi)
        bosh = [ozak(x)[:3] for x in (t.get('p'), w) if x]
        i0 = re.match(r'[؀-ۿ]+', iz); bolak = [plain(x[0]) for x in e.get('k', []) if x[0]]     # izoh so'zning birinchi bo'lagidan boshlansa ham to'g'ri: «لِ — жар ҳарфи …»
        if iz and t['t'] != 'x' and 'нечта сўз' not in s and not (i0 and plain(i0.group()) in bolak) and not any(b and b in re.sub(r'(?<![؀-ۿ])ال', '', plain(iz[:60])).replace('ى', 'ي') for b in bosh):
            S(k, 'izoh so\'z bilan boshlanmaydi')
        for hh in HOL.values():
            m = re.search(hh + r' (қилинган|ўринда)', low(iz))
            if m and hh not in kt and t['t'] != 'x' and 'эса' not in low(iz): S(k, 'izohda «%s», tahlilda yo\'q' % m.group(0))
        ok += 1
    if chiq:
        for m in xato: print('XATO  ', m)
        for m in shubha: print('SHUBHA', m)
    return ok, xato, shubha


QJOY = {}     # (dars, kalit) → mashq.json pj


def main():
    tz = json.load(open(os.path.join(ROOT, 'src/build/savol-tuzatish.json'), encoding='utf-8'))
    mq = json.load(open(os.path.join(ROOT, 'data/mashq.json'), encoding='utf-8'))
    hs = mq['s'] if isinstance(mq, dict) else mq
    QJOY.update({(q['d'], q['k']): q['pj'] for q in (mq.get('t', []) if isinstance(mq, dict) else []) if 'pj' in q})
    xm = '--xato' in sys.argv          # «joyla» (deploy.sh): XATO bo'lsa chiqish kodi 1, faqat XATO qatorlari
    ns = [int(a) for a in sys.argv[1:] if a != '--xato'] or sorted(int(k) for k in tz if k.isdigit())
    T = [0, 0, 0]
    for n in ns:
        if not os.path.exists(os.path.join(ROOT, '%d.html' % n)): continue
        ok, x, s = tekshir(n, tz.get(str(n), {}), hs, chiq=len(ns) < 4 and not xm)
        T[0] += ok; T[1] += len(x); T[2] += len(s)
        if xm:
            for m in x: print('XATO  ', m)
        elif len(ns) >= 4 and (x or s): print('%d: XATO %d, SHUBHA %d' % (n, len(x), len(s)))
    print('Jami: %d savol · XATO %d · SHUBHA %d' % tuple(T))
    if xm and T[1]: sys.exit(1)


if __name__ == '__main__':
    main()
