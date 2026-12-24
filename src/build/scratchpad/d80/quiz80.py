# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «80»
 ('10-1', '10-0', 'مُهْمِلَةً — أَصْبَحَ нинг хабари бўлгани учун насб қилинган, исми эса феълдаги яширин هِيَ замири.'),
 ('12-4', '12-3', 'عَنِيدَةٌ — لَكِنَّ нинг хабари бўлгани учун раф қилинган, исми эса унга уланган هَا замири.'),
 ('14-5', '14-4', 'الْبَيْتِ — خَارِجَ нинг музофун илайҳи бўлгани учун жар қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('10-1', '12-4', '14-5'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
