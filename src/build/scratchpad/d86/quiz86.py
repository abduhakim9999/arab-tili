# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «86»
 ('3-3', '3-2', 'طَارِقٍ — مَعَ га музофун илайҳ бўлган ابْنِ дан бадал бўлгани учун унга эргашиб жар қилинган.'),
 ('9-5', '9-4', 'لُغَةُ — мубтадо الْعَرَبِيَّةُ нинг хабари бўлгани учун раф қилинган, الْقُرْآنِ га музоф бўлгани учун эса танвинсиз.'),
 ('10-1', '10-0', 'عَمِيدَ — قَابَلْتُ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълга уланган تُ.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-3', '9-5', '10-1'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
