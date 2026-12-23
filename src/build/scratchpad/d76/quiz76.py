# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «76»
 ('10-2', '10-1', 'حَدِيقَةٍ — عَمَلَ нинг музофун илайҳи бўлгани учун жар қилинган, عَمَلَ эса أَرَى нинг мафъулун биҳи бўлгани учун насб.'),
 ('12-2', '12-1', 'بَرَامِجِ — مُشَاهَدَةَ нинг музофун илайҳи бўлгани учун жар қилинган, аслида ғайри мунсариф бўлса ҳам, التِّلْفَازِ га музоф бўлгани учун касра олган.'),
 ('15-2', '15-1', 'كَثِيرَةً — мафъулун биҳ бўлган كُتُبًا нинг сифати бўлгани учун унга эргашиб насб қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('10-2', '12-2', '15-2'):   # har biri alohida qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
