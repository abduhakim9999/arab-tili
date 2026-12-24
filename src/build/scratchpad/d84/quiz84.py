# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «84»
 ('3-2', '3-0', 'غَرْبَ — تَقَعُ феълига мутааллиқ зарф макон бўлгани учун насб қилинган, الْمَدِينَةِ га музоф бўлгани учун эса танвин олмаган.'),
 ('6-3', '6-2', 'شَارِعِ — олдидан فِي келгани учун жар қилинган, طَارِقِ га музоф бўлгани учун эса танвин олмаган.'),
 ('14-1', '14-0', 'صَيْدَلِيَّةً — أَجِدُ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феъл ичидаги яширин أَنَا.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-2', '6-3', '14-1'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
