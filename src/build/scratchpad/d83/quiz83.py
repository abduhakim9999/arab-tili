# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «83»
 ('11-6', '11-0', 'الْأَسْوَاقَ — أَنَّ нинг исми муаххар бўлган الْمَصَانِعَ га маътуф бўлгани учун унга эргашиб насб қилинган.'),
 ('15-6', '15-5', 'مُشْكِلَةَ — насб қилинган الْمُشْكِلَةَ дан бадал бўлгани учун унга эргашиб насб қилинган.'),
 ('23-3', '23-0', 'أَكْثَرَ — يَبْلُغُ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса سُكَّانُ.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('11-6', '15-6', '23-3'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
