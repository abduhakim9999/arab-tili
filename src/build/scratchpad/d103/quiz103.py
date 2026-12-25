# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «103»
 ('13-1', '13-0', 'النَّاسُ — كَانَ нинг исми бўлгани учун раф қилинган, хабари эса يُسَافِرُونَ жумласи.'),
 ('23-6', '23-5', 'شُهُورٍ — أَيَّامٍ га маътуф бўлгани учун унга эргашиб жар қилинган: «кунлар ва ойларга».'),
 ('25-13', '25-12', 'الْعَالَمِ — بِلَادِ унга музоф бўлгани учун жар қилинган: «дунё мамлакатлари».'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('13-1', '23-6', '25-13'):   # har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
