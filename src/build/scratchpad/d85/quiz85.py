# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «85»
 ('8-6', '8-3', 'نَحْوَ — يَبْلُغُ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса عَدَدُ.'),
 ('18-8', '18-6', 'اللُّغَةَ — يَدْرُسُ нинг фоилдан олдин келган мафъулун биҳи бўлгани учун насб қилинган, фоили эса طُلَّابٌ.'),
 ('20-5', '20-2', 'الْمَصَارِفُ — ноиби фоил مَقَرُّ га маътуф бўлгани учун унга эргашиб раф қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('8-6', '18-8', '20-5'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
