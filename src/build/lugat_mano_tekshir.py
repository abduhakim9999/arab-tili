# -*- coding: utf-8 -*-
"""Lug'at ma'nosi va yashil belgini tekshirish (06.12.2026; algoritm — docs/qoidalar/lugat.md 3b).

data/lugat.json dagi har yozuvning ko'rinadigan (birinchi tahlil qilingan) misolida tarjimadagi yashil bo'lak ma'noga to'g'ri
keladimi — shubhalilarini chiqaradi. Bu faqat ELAK: chiqqan har yozuvni Claude o'ylab ko'radi (3b dagi savol), xato bo'lsa —
src/build/lugat_mano.py (MANO / BELGI) yoki yangi darsda vocNN.py da tuzatadi, to'g'ri bo'lsa — src/build/lugat-mano-ok.json ga
id va sababini yozadi (keyingi safar chiqmasin).

Turlari:
  MANO   — yashil bo'lak 1-ma'noga o'xshamaydi (matndagi ma'no yo'q yoki chetda bo'lishi mumkin);
  TARTIB — yashil bo'lak raqamli ma'nolarning 1-sida emas, keyingisida (matndagi ma'no birinchi turishi kerak);
  KENG   — yashil bo'lakda qo'shni so'z bor (ва, эса, у, Шунда…) yoki 3+ so'z.

Ishlatish (repo ildizidan, ajrat.py dan keyin): python3 src/build/lugat_mano_tekshir.py [dars …]
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
L = json.load(open(os.path.join(ROOT, 'data', 'lugat.json'), encoding='utf-8'))['s']
OKP = os.path.join(ROOT, 'src', 'build', 'lugat-mano-ok.json')
OK = json.load(open(OKP, encoding='utf-8')) if os.path.exists(OKP) else {}

YORDAM = {'қил', 'бўл', 'эт', 'ол', 'бер', 'бир', 'нар', 'ва', 'ёки'}     # «қилмоқ», «бўлмоқ»… yolg'iz o'xshashlik bermaydi
QOSHNI = {'ва', 'эса', 'ҳам', 'у', 'бу', 'шунда', 'бунда', 'энди', 'лекин', 'чунки', 'шу', 'яъни', 'улар', 'мен', 'сен', 'биз'}


def sozlar(s):
    s = re.sub(r'\([^)]*ҳарфи\)|\((мз|мн|мз,мн)\)', '', s.lower())
    return re.findall(r'[а-яёўқғҳъ]+', s)


def ildizlar(mano):
    out = set()
    for w in sozlar(mano):
        s = w[:-3] if w.endswith('моқ') and len(w) > 4 else w
        out.add(s if len(s) <= 3 else s[:max(3, len(s) - 1)])
    return out


def oxshash(bolak, mano):
    il = ildizlar(mano)
    il = [s for s in il if s not in YORDAM] or list(il)
    return any(len(s) >= 2 and w.startswith(s) for w in sozlar(bolak) for s in il)


def tekshir(darslar=None):
    chiq = []
    for x in L:
        if darslar and x['d'] not in darslar:
            continue
        if str(x['id']) in OK or x['tur'] == 'atoqli' or not x.get('uz'):
            continue
        m = next((m for m in (x.get('xm') or []) if m), None)
        if not m:
            continue
        bol = ' '.join(t for t, k in m if k == 'g')
        if not bol:
            continue
        uz = ' ; '.join(x['uz'])
        qism = [p for p in re.split(r'\s*\d\.\s*', uz) if p.strip()]
        w = bol.lower().split()
        sabab = None
        if len(w) >= 3 or (len(w) == 2 and (w[0] in QOSHNI or w[1] in QOSHNI)):
            sabab = 'KENG'
        elif x['tur'] not in ('harf', 'zamir') and not (re.search(r'\d', bol) and re.search(r'\d', uz)):
            if len(qism) > 1 and not oxshash(bol, qism[0]) and any(oxshash(bol, q) for q in qism[1:]):
                sabab = 'TARTIB'
            elif not oxshash(bol, uz):
                sabab = 'MANO'
        if sabab:
            chiq.append((sabab, x['d'], x['id'], x['ar'], uz, bol))
    for s, d, i, ar, uz, bol in sorted(chiq, key=lambda t: (t[1], t[0])):
        print('%-6s %3d-dars id %-5d %s | %s | yashil: %s' % (s, d, i, ar, uz[:60], bol))
    print('Shubhali: %d (lugat-mano-ok.json da %d ta ko\'rib chiqilgan)' % (len(chiq), len([k for k in OK if not k.startswith('_')])))
    return chiq


if __name__ == '__main__':
    tekshir([int(a) for a in sys.argv[1:]] or None)
