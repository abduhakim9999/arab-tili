# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «78»
 ('3-7', '3-6', 'الْمُنَاسِبَةَ — мафъулун биҳ бўлган الْفَتَاةَ нинг сифати бўлгани учун унга эргашиб насб қилинган.'),
 ('5-2', '5-1', 'وَاحِدَةً — تَعْرِفِينَ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълнинг ичидаги ي.'),
 ('12-4', '12-1', 'وَالنَّسَبَ — النَّسَبَ сўзи وَ орқали мафъулун биҳ бўлган الْمَالَ га маътуф бўлгани учун унга эргашиб насб қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-7', '5-2', '12-4'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
