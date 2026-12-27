#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""data/ fayllarini va Eshitish/sarlavhadagi bob nomini (faqat bobning 1-darsida) tekshiradi (brauzersiz, tez) — deploy.sh har joylashdan oldin chaqiradi.
    python3 src/build/tekshir_data.py
Xato bo'lsa chiqish kodi 1. Batafsil: docs/texnik.md 14."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ajrat import grab, manba_xesh

X = []
def yuk(n):
    return json.load(open(os.path.join('data', n), encoding='utf-8'))
try:
    L, M, Q, D = yuk('lugat.json')['s'], yuk('mashq.json')['s'], yuk('qoida.json')['s'], yuk('darslar.json')['s']
    K = json.load(open('src/build/idlar.json', encoding='utf-8'))
except Exception as e:
    print("XATO: data/ yoki idlar.json o'qilmadi:", e); sys.exit(1)

for nom, rows, tur in (("lug'at", L, 'w'), ('mashq', M, 'q')):
    ids = [r['id'] for r in rows]
    if len(ids) != len(set(ids)):
        X.append("%s: takror raqam bor" % nom)
    ruxsat = set(K[tur].values())
    if set(ids) - ruxsat:
        X.append("%s: idlar.json da yo'q raqamlar: %s" % (nom, sorted(set(ids) - ruxsat)[:10]))
    if set(ids) & set(K['ochgan'][tur]):
        X.append("%s: o'chirilgan raqam qayta ishlatilgan" % nom)
    if ids and max(ids) >= K[tur + 'n']:
        X.append("%s: raqam hisoblagichdan katta" % nom)
wid = set(r['id'] for r in L)
for r in L:
    if not r.get('ar') or not r.get('uz'):
        X.append("lug'at %s: arabcha yoki ma'no bo'sh" % r['id'])
    if r.get('tur') == 'fel' and len(r.get('mz') or []) != len(r['uz'] or []):
        X.append("lug'at %s: fe'lning o'tgan zamon ma'nosi (mz) yo'q yoki uz bilan mos emas — src/build/lugat-moziy.json" % r['id'])
    if 'asl' in r and r['asl'] not in wid:
        X.append("lug'at %s: asl=%s yo'q" % (r['id'], r['asl']))
    if 'au' in r and not (r['au'][0] < r['au'][1]):
        X.append("lug'at %s: ovoz vaqti noto'g'ri" % r['id'])
qk = set(r['k'] for r in Q)
for r in M:
    if sum(1 for v in r['var'] if v[0] == r['gap'][r['w']][0]) != 1:
        X.append("mashq %s: to'g'ri javob variantlarda bitta emas" % r['id'])
    if set(r.get('q', [])) - qk:
        X.append("mashq %s: noma'lum qoida belgisi %s" % (r['id'], sorted(set(r['q']) - qk)))
# manba sahifalar o'zgarganmi (ajrat.py qayta ishga tushirilmagan)
idx = open('index.html', encoding='utf-8').read()
bor = set(x['n'] for x in grab(idx, 'LESSONS'))
if bor != set(d['n'] for d in D):
    X.append("darslar ro'yxati index.html dan farq qiladi: %s" % sorted(bor ^ set(d['n'] for d in D)))
esk = [d['n'] for d in D if not os.path.exists(d['sahifa']) or manba_xesh(open(d['sahifa'], encoding='utf-8').read()) != d['h']]
if esk:
    X.append("dars ma'lumoti o'zgargan, data/ eskirgan: %s" % esk)

# Bosh qismda bob nomi faqat bobning 1-darsida — Eshitish (Матн, Таркиб, Луғат) va dars sahifasi HDR
# (06.12.2026, foydalanuvchi: «Vahdaning birinchi darsida … aytiladigan, yoziladigan qilgan. Qolgan darslarda
# yozilmaydi ham, aytilmaydi ham» → «bundan keyin to'g'ri bo'lsin»; qoida — docs/texnik/05-eshitish.md «Bosh qism»)
import re
BOBD = {}
for d in D:
    BOBD.setdefault(d['bob'], []).append(d['n'])
ICH = {d['n'] for d in D if d['n'] != min(BOBD[d['bob']])}      # bobning 1-darsi emas
bobq = lambda x: x[1] == 'h' and len(x) > 5 and re.match(r'\d+-боб', x[5] or '')
try:
    tg = open('tinglash.html', encoding='utf-8').read()
    LIST = json.JSONDecoder().raw_decode(tg, re.search(r'var LIST\s*=\s*', tg).end())[0]
except Exception as e:
    LIST = []; X.append("tinglash.html LIST o'qilmadi: %s" % e)
for o in LIST:
    n, hm = o['n'], [x for x in o['m'] if x[1] == 'h']
    for nom, t in (('Матн', o), ('Таркиб', o.get('t')), ('Луғат', o.get('v'))):
        if not t:
            continue
        if n in ICH and any(bobq(x) for x in t['m']):
            X.append("Эшитиш %d-dars %s: bob nomi bor — u faqat bobning 1-darsida aytiladi" % (n, nom))
        th = [x for x in t['m'] if x[1] == 'h']
        # Луғат yo'lagida bosh qism bitta bo'lak (yozuvsiz) bo'lishi mumkin — Матн dagidan ancha uzun bo'lsa, ichida bob nomi bor
        if n in ICH and nom != 'Матн' and hm and th and th[-1][3] > hm[-1][3] + 0.5:
            X.append("Эшитиш %d-dars %s: bosh qism (%.2f s) Матн dagidan (%.2f s) uzun — bob nomi qolgan bo'lishi mumkin" % (n, nom, th[-1][3], hm[-1][3]))
for d in D:
    if d['n'] in ICH and os.path.exists(d['sahifa']):
        s = open(d['sahifa'], encoding='utf-8').read()
        m = re.search(r'HDR\s*=\s*\{', s)
        if m and re.search(r'"u":\s*"\d+-боб', s[m.start():m.start() + 600]):
            X.append("%s: sarlavhada bob nomi bor — u faqat bobning 1-darsida" % d['sahifa'])
# tayyor iboralar so'zma-so'z ma'nosi hamma darslarda bir xil (src/build/iboralar.json; 08.12.2026)
import subprocess
_ib = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ibora_tekshir.py')], capture_output=True, text=True)
if _ib.returncode:
    X.append(_ib.stdout.strip())
# yordamchi so'zlar so'zma-so'z ma'nosi hamma darslarda bir xil (src/build/yordamchi.json; docs/qoidalar/tarjima.md 4; 11.12.2026)
_yr = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'yordamchi_tekshir.py')], capture_output=True, text=True)
if _yr.returncode:
    X.append('\n'.join(l for l in _yr.stdout.splitlines() if l.startswith('XATO')))
# so'z oynasidagi و / فَـ ma'nosi so'zma-so'z pillasi bilan bir xil (src/build/oyna_pilla_tekshir.py; docs/qoidalar/tarjima.md 4; 12.12.2026)
_op = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'oyna_pilla_tekshir.py')], capture_output=True, text=True)
if _op.returncode:
    X.append(_op.stdout.strip())
# takror kartasidagi gap tarjimasida so'z ma'nosi belgilanadi (src/build/karta-gap.json; docs/qoidalar/lugat.md 4a; 08.12.2026)
try:
    _kt = subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'karta_tarjima_tekshir.js')], capture_output=True, text=True)
    if _kt.returncode:
        X.append(_kt.stdout.strip())
except FileNotFoundError:
    print("ogohlantirish: node yo'q — karta tarjimasi tekshirilmadi")
# so'z oynasi → «Сарф» / «Татбиқ» ma'lumoti eskirmagan (27.12.2026; docs/mavzular-hisobi.md «Umumiy hisob»)
_mh = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mavzu_hisob.py'), '--tekshir'], capture_output=True, text=True)
if _mh.returncode:
    X.append((_mh.stdout + _mh.stderr).strip()[-400:])
if X:
    print("data/ XATO:"); [print('  -', x) for x in X]
    print("Yechim: python3 src/build/ajrat.py (repo ildizidan), keyin qayta joylash.")
    sys.exit(1)
print("data/ joyida: lug'at %d, mashq %d, qoida %d, dars %d" % (len(L), len(M), len(Q), len(D)))
