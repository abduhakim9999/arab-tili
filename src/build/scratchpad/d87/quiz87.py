# -*- coding: utf-8 -*-
exec(open(os.path.join(HERE, '..', 'd100', 'quiz100.py'), encoding='utf-8').read().split('Q = [')[0])
Q = [  # (kalit, sabab-so'z kaliti, izoh) — 1-bosqich harakat savollari; boshqa bosqichlar (tur) — src/build/savol-tuzatish.json «87»
 ('10-5', '10-4', 'سُكَّانِ — الْأَغْنِيَاءِ га маътуф бўлгани учун унга эргашиб жар қилинган: «бойларнинг ва аҳолининг фарзандлари».'),
 ('15-4', '15-1', 'كَثِيراً — يُوَاجِهُونَ нинг мафъулун биҳи бўлгани учун насб қилинган, фоили эса феълга уланган و.'),
 ('22-3', '22-0', 'طَلَبَ — كَانَ нинг хабари бўлгани учун насб қилинган, исми эса هَدَفُ.'),
]
TRK = {k: [r, t] for k, r, t in Q}
QOV = {}
for k in ('10-5', '15-4', '22-3'):   # 1-bosqich harakat savollari — har biri turli qatorda (23-savollar.md Qolip 5)
    li, wi = map(int, k.split('-'))
    QOV[k] = f3(L[li][1][wi]['v'])
