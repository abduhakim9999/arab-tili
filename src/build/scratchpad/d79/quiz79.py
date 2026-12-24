# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «79»
 ('13-2', '13-1', 'مُشْكِلَةً — قَابَلُوا нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълдаги و замири.'),
 ('16-5', '16-4', 'كَثِيرَةٍ — жар қилинган اخْتِلَافَاتٍ нинг сифати бўлгани учун унга эргашиб жар қилинган.'),
 ('17-2', '17-1', 'الِاخْتِلَافَاتُ — фоил бўлиб раф ўринда турган هَذِهِ дан бадал бўлгани учун унга эргашиб раф қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('13-2', '16-5', '17-2'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
