#!/usr/bin/env python3
"""Dars ma'lumoti mosligi (09.12.2026): window.TKG / window.TKT (tarkib bo'laklari va gap turi) IRB/GT bilan mosmi,
qatorli ma'lumot (IRB, GT, QMP, QUR, TRK, QOV, TKG, TKT, CATOV, TR, CK) matndagi gap va so'zlarga mosmi (siljish yo'qmi).
«joyla» (deploy.sh) har safar ishga tushiradi — mos bo'lmasa joylash to'xtaydi.
    python3 src/build/tkg_tekshir.py [NN …]          (repo ildizidan; raqamsiz — hamma NN.html)
    python3 src/build/tkg_tekshir.py 70 --yoz        farq bo'lsa TKG/TKT ni generator natijasi bilan almashtiradi
Sabab: 70-darsda qatorlar olib tashlanganda (08.12.2026) D/IRB/GT siljitildi, TKG/TKT esa eski qoldi — 7–17-gaplarda
ramka, sim, yashirin so'z (ortiqcha مَوْجُودٌ) va gap turi boshqa gapniki bo'lib chiqdi. Qator qo'shish / olib tashlashdan keyin shu ishlatiladi.
Generator — src/build/scratchpad/site/tarkib.py (groups). Qo'lda tuzatilgani ma'lum farq: 72-dars 11-gap TKT («феълийя, талабийя (нидо)»)."""
import sys, re, json, glob, os
sys.dont_write_bytecode = True   # repodagi __pycache__/tarkib.*.pyc o'zgarmasin
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scratchpad', 'site'))
import tarkib
args = [a for a in sys.argv[1:] if not a.startswith('--')]; yoz = '--yoz' in sys.argv
nums = args or sorted((os.path.basename(f)[:-5] for f in glob.glob('[0-9]*.html')), key=int)
QOLDA = {('72', 'TKT', '11')}
DEC = json.JSONDecoder()
def ol(doc, nom):
    m = re.search(r'(?:var |window\.)' + nom + r'\s*=\s*', doc)
    if not m: return None
    try: return DEC.raw_decode(doc, m.end())[0]
    except Exception: return None
def harf(s): return re.sub('[^\u0621-\u064A]', '', tarkib.bare(s)).translate(str.maketrans('أإآٱ', 'اااا'))
def siljish(doc, W):
    """Qator / so'z siljishi (10.12.2026, foydalanuvchi: «Bundan keyin hato bo'lmasin»): qatorli ma'lumot gap sonidan oshmasin,
    TR/CK uzunligi gap soniga teng, IRB dagi so'z matndagi so'zning o'zi bo'lsin."""
    n, x = len(W), []
    for nom in ('IRB', 'GT', 'QMP', 'QUR', 'TRK', 'QOV', 'TKG', 'TKT', 'CATOV'):
        v = ol(doc, nom)
        if not isinstance(v, dict): continue
        for k in v:
            m = re.match(r'^(\d+)(?:-(\d+))?', str(k))
            if not m: continue
            L = int(m.group(1))
            if L >= n or (m.group(2) and int(m.group(2)) >= len(W[L])): x.append('%s %s — matnda yo\'q' % (nom, k))
    for nom in ('TR', 'CK'):
        v = ol(doc, nom)
        if isinstance(v, list) and len(v) != n: x.append('%s uzunligi %d, gaplar %d' % (nom, len(v), n))
    I = ol(doc, 'IRB') or {}
    for k, e in I.items():
        L, i = map(int, k.split('-'))
        if L >= n or i >= len(W[L]): continue
        w = harf(W[L][i]); rows = [r[0] for r in e.get('k', []) if r[0]]
        if w and rows and not any(c and (c == w or c in w or w in c) for c in [harf(''.join(rows))] + [harf(r) for r in rows]):
            x.append('IRB %s: «%s» ≠ matndagi «%s»' % (k, '/'.join(rows), W[L][i]))
    return x
jami = 0
for n in nums:
    p = '%s.html' % n; doc = open(p, encoding='utf-8').read()
    m = re.search(r'\bIRB=\{', doc); IRB, _ = json.JSONDecoder().raw_decode(doc, m.start() + 4)
    m2 = re.search(r'\bGT=\{', doc); GT = json.JSONDecoder().raw_decode(doc, m2.start() + 3)[0] if m2 else {}
    G, T = tarkib.groups(IRB, GT, tarkib.parse_D(doc))
    i = doc.find('window.TKG='); F, _ = json.JSONDecoder().raw_decode(doc, i + 11)
    j = doc.find('window.TKT=', i); FT, end = json.JSONDecoder().raw_decode(doc, j + 11)
    farq = []
    for nom, fay, gen in (('TKG', F, G), ('TKT', FT, T)):
        for k in sorted(set(list(fay) + [str(x) for x in gen]), key=int):
            if fay.get(k) != gen.get(int(k)) and (n, nom, k) not in QOLDA: farq.append('%s %s-gap' % (nom, k))
    sx = siljish(doc, tarkib.words(tarkib.parse_D(doc)))
    jami += len(farq) + len(sx)
    print('%s: %s' % (n, 'mos' if not farq and not sx else '; '.join((['FARQ — ' + ', '.join(farq)] if farq else []) + (['SILJISH — ' + ', '.join(sx[:8])] if sx else []))))
    if farq and yoz:
        doc = doc[:i] + 'window.TKG=' + json.dumps(G, ensure_ascii=False) + ';window.TKT=' + json.dumps(T, ensure_ascii=False) + doc[end:]
        open(p, 'w', encoding='utf-8').write(doc); print('   yozildi')
sys.exit(1 if jami and not yoz else 0)
