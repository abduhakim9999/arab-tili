# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «81»
 ('9-5', '9-4', 'اخْتِفَاءُ — хабари (مِنْهَا) олдинга ўтган мубтадо бўлгани учун раф қилинган.'),
 ('10-7', '10-5', 'كَبِيرٍ — жар қилинган بَيْتٍ нинг иккинчи сифати бўлгани учун унга эргашиб жар қилинган.'),
 ('13-4', '13-3', 'مُعْظَمَ — يَقْضُونَ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълдаги و замири.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('9-5', '10-7', '13-4'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
