# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «89»
 ('14-1', '14-0', 'سَنَوَاتُ — تَبْلُغُ нинг фоили бўлгани учун раф қилинган, الدِّرَاسَةِ га музоф бўлгани учун эса танвинсиз.'),
 ('17-4', '17-2', 'الْمَرْحَلَةَ — يُنْهِيَ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса الطَّالِبُ.'),
 ('12-10', '12-9', 'الرَّوْضَةِ — الْحَضَانَةِ га маътуф бўлгани учун унга эргашиб жар қилинган.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('12-10', '14-1', '17-4'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
