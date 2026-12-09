#!/usr/bin/env python3
"""Darsdagi window.TKG / window.TKT (tarkib bo'laklari va gap turi) IRB/GT bilan mosmi — tekshiruv (09.12.2026).
    python3 src/build/tkg_tekshir.py [NN …]          (repo ildizidan; raqamsiz — hamma NN.html)
    python3 src/build/tkg_tekshir.py 70 --yoz        farq bo'lsa TKG/TKT ni generator natijasi bilan almashtiradi
Sabab: 70-darsda qatorlar olib tashlanganda (08.12.2026) D/IRB/GT siljitildi, TKG/TKT esa eski qoldi — 7–17-gaplarda
ramka, sim, yashirin so'z (ortiqcha مَوْجُودٌ) va gap turi boshqa gapniki bo'lib chiqdi. Qator qo'shish / olib tashlashdan keyin shu ishlatiladi.
Generator — src/build/scratchpad/site/tarkib.py (groups). Qo'lda tuzatilgani ma'lum farq: 72-dars 11-gap TKT («феълийя, талабийя (нидо)»)."""
import sys, re, json, glob, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scratchpad', 'site'))
import tarkib
args = [a for a in sys.argv[1:] if not a.startswith('--')]; yoz = '--yoz' in sys.argv
nums = args or sorted((os.path.basename(f)[:-5] for f in glob.glob('[0-9]*.html')), key=int)
QOLDA = {('72', 'TKT', '11')}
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
    jami += len(farq)
    print('%s: %s' % (n, 'mos' if not farq else 'FARQ — ' + ', '.join(farq)))
    if farq and yoz:
        doc = doc[:i] + 'window.TKG=' + json.dumps(G, ensure_ascii=False) + ';window.TKT=' + json.dumps(T, ensure_ascii=False) + doc[end:]
        open(p, 'w', encoding='utf-8').write(doc); print('   yozildi')
sys.exit(1 if jami and not yoz else 0)
