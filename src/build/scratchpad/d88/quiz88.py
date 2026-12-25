# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «88»
 ('3-6', '3-5', 'حَضَارَةً — كَانَتْ нинг хабари бўлгани учун насб қилинган, исми эса феъл тагидаги яширин هِيَ.'),
 ('9-2', '9-1', 'كَلِمَةٍ — أَوَّلُ унга музоф бўлгани учун музофун илайҳ бўлиб жар қилинган.'),
 ('12-6', '12-3', 'امْرَأَةً — أَوِ билан كَانَ нинг хабари رَجُلًا га маътуф бўлгани учун унга эргашиб насб қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-6', '9-2', '12-6'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
