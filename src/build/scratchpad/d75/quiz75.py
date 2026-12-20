# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «75»
 ('7-3', '7-1', 'غَيْرَ — يَكُونُ нинг хабари бўлгани учун насб қилинган, кейинги مُفِيدٍ эса унинг музофун илайҳи бўлгани учун жар.'),
 ('9-7', '9-5', 'الدِّرَاسَةِ — أَوْ орқали жар қилинган الْعَمَلِ га маътуф бўлгани учун унга эргашиб жар қилинган.'),
 ('12-4', '12-0', 'قَتْلَ — لَيْسَ нинг хабари бўлгани учун насб қилинган, لَيْسَ нинг исми эса олдинда турган الْهَدَفُ.'),
 ('13-4', '13-3', 'الْقِرَاءَةُ — мубтадо муаххар бўлгани учун раф қилинган, хабари эса олдинда турган مِنْهَا (шибҳи жумла).'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('7-3', '9-7', '12-4', '13-4'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
