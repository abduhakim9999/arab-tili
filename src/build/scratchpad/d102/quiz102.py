# -*- coding: utf-8 -*-
def o3(a, b, c, ca, cb, cc, la, lb_, lc):
    return [{"w": a, "c": ca, "lb": la}, {"w": b, "c": cb, "lb": lb_}, {"w": c, "c": cc, "lb": lc}]
def f3(v):
    if v.endswith('ًا'):
        b = v[:-2]; return o3(b + 'ٌ', v, b + 'ٍ', 'R', 'N', 'J', 'танвинли замма', 'танвинли фатҳа', 'танвинли касра')
    if v.endswith('ً'):  # to'g'ri javob variantlar ichida aynan bo'lsin (ajrat.py)
        b = v[:-1]; return o3(b + 'ٌ', v, b + 'ٍ', 'R', 'N', 'J', 'танвинли замма', 'танвинли фатҳа', 'танвинли касра')
    m, tn = v[-1], v[-1] in 'ٌٍ'
    b = v[:-1]
    if tn:
        return o3(b + 'ٌ', b + 'ًا' if not b.endswith('ة') and not b.endswith('ء') else b + 'ً', b + 'ٍ', 'R', 'N', 'J', 'танвинли замма', 'танвинли фатҳа', 'танвинли касра')
    return o3(b + 'ُ', b + 'َ', b + 'ِ', 'R', 'N', 'J', 'замма', 'фатҳа', 'касра')

Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «102»
 ('2-9', '2-8', 'أَطْوَلَ — وَقْتًا нинг сифати бўлгани учун унга эргашиб насб қилинган, ғайри мунсариф (исм тафзил) бўлгани учун танвинсиз фатҳа олган.'),
 ('3-4', '3-1', 'أَكْثَرُ — أَنَّ нинг хабари бўлгани учун раф қилинган, ғайри мунсариф (исм тафзил) бўлгани учун танвинсиз замма олган.'),
 ('9-4', '9-3', 'عُمَرَ — صَدِيقِي дан бадал бўлгани учун унга эргашиб жар қилинган, ғайри мунсариф (атоқли от ва адл) бўлгани учун жарда касра ўрнига фатҳа олган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('2-9', '3-4', '9-4'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
