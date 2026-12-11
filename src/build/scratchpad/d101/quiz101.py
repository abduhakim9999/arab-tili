# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «101»
 ('8-11', '8-10', 'عَالَمِيَّةٍ — جَوَائِزَ нинг сифати бўлгани учун унга эргашиб жар қилинган, جَوَائِزَ ғайри мунсариф бўлгани учун жарда фатҳа олган, сифат эса мунсариф бўлгани учун танвинли касра олади.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('8-11',):   # qatorda boshqa savol yo'q (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
