# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «85»
 ('8-6', '8-3', 'نَحْوَ — يَبْلُغُ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса عَدَدُ.'),
 ('23-3', '23-0', 'نَاطِحَاتُ — تَكْثُرُ нинг фоили бўлгани учун раф қилинган, ёнидаги نِيُويُورْكَ эса فِي сабаб жар қилинган.'),
 ('20-5', '20-2', 'الْمَصَارِفُ — ноиби фоил مَقَرُّ га маътуф бўлгани учун унга эргашиб раф қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('8-6', '20-5', '23-3'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
