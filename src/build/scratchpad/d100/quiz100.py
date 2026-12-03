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

Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «100»
 ('4-6', '4-5', 'مَحْبُوبًا — يَكُونَ нинг хабари бўлгани учун насб қилинган, аломати зоҳирий фатҳа (танвинли).'),
 ('7-4', '7-3', 'الرِّيَاضِيَّةِ — الْأَنْشِطَةِ нинг сифати бўлгани учун унга эргашиб жар қилинган.'),
 ('11-1', '11-0', 'النَّتِيجَةَ — سَنُعْلِنُ нинг мафъулун биҳи бўлгани учун насб қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('4-6', '7-4', '11-1'):   # 1-bosqich harakat savollari — har biri turli savolsiz qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
