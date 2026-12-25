# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «82»
 ('3-6', '3-4', 'بَيْتٌ — لَيْسَ нинг исми муаххари бўлгани учун раф қилинган, хабари эса олдинга ўтган لَنَا га мутааллиқ маҳзуф كَائِنًا.'),
 ('12-2', '12-1', 'وَالْمَزْرَعَةَ — الْمَزْرَعَةَ сўзи وَ орқали мафъулун биҳ бўлган الْبَيْتَ га маътуф бўлгани учун унга эргашиб насб қилинган.'),
 ('13-6', '13-4', 'بَيْتًا — يَشْتَرُوا нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълга уланган و.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-6', '12-2', '13-6'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
