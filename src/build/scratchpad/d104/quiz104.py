# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «104»
 ('3-4', '3-3', 'بَعْضُ — زَارَ феълининг фоили («ким келди?» — «баъзи меҳмонлар») бўлгани учун раф қилинган, феълга уланган نَا эса мафъулун биҳ.'),
 ('7-3', '7-2', 'فَرِيقٍ — كُلِّ унга музоф бўлгани учун музофун илайҳ бўлиб жар қилинган: «ҳар бир гуруҳ».'),
 ('12-8', '12-5', 'الْعَوْلَمَةَ — رَفَضَ феълининг мафъулун биҳи («нимани рад этди?» — «глобаллашувни») бўлгани учун насб қилинган, фоили эса مُعْظَمُ.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('3-4', '7-3', '12-8'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
