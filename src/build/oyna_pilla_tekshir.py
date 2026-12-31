#!/usr/bin/env python3
"""So'z oynasidagi ma'no so'zma-so'z pillasi bilan bir xilmi (12.12.2026; qoida — docs/qoidalar/tarjima.md 4, «ҳарф|қолгани»).
Foydalanuvchi (100-dars 7-gap, وَأَنْ): «Va'larning o'ziga yarasha ma'nosi bor» → oynada ham و / فَـ ning shu gapdagi ma'nosi.
Tekshiruv: `src/build/sinxron/N.json` → `sz` dagi «ҳарф|қолгани» pillasi bo'lgan har so'zda `N.html` `D` 4-maydoni
(oyna ma'nosi) o'sha harf ma'nosi bilan boshlanishi kerak («ва|ёзади» → «ва ёзади (ёзинг)», «эса|+» → «эса …иши мумкин»).
Farq bo'lsa — XATO (chiqish kodi 1); «joyla»da `tekshir_data.py` chaqiradi.
Sifat/hol jumla fe'li (12.12.2026, 100-dars 12-gap يَحْضُرُهُ — «унга келадиган»): IRB `tj` («сифат» / «ҳол») bo'lgan so'z pillasi
sifatdosh («…ган») yoki ravishdosh («…иб», «…б», «…ҳолда»), oyna ma'nosi — bitta, vergulsiz (fe'lning o'z ma'nosi);
IRB `jm` «… нинг сифати бўлиб» / «ҳол» deydigan fe'lda `tj` yo'q bo'lsa — XATO (mavsulli — «силатул мавсул» — tegilmaydi).
Yashirin kainun (13.12.2026): tarkib izohidan vazifasi (sifat / hol / xabar) tanilmasa — XATO (ma'nosi bo'sh qolmasin).
Ishlatish: python3 src/build/oyna_pilla_tekshir.py"""
import json, re, glob, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

X = []
def irb(s):
    """Tarkib ma'lumoti (`var IRB=`): «gap-so'z» → harf tavsifi (birinchi «k» qatori)."""
    i = s.find('var IRB=')
    if i < 0: return {}
    try:
        d, _ = json.JSONDecoder().raw_decode(s[i + 8:])
    except ValueError:
        return {}
    return {k: (v.get('k') or [['', '']])[0][1] for k, v in d.items() if isinstance(v, dict)}

for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    s = open(h, encoding='utf-8').read()
    i = s.index('var D='); j = s.index('\n];', i)
    rows = re.findall(r'`([^`]*)`', s[i:j])
    sz = json.load(open(f, encoding='utf-8')).get('sz', {})
    K = irb(s)
    # hol vavi (tarkibda «вовул ҳол») — pillada «ҳолда» (docs/qoidalar/tarjima.md 4, 12.12.2026)
    for g, m in sz.items():
        for k, p in enumerate(m):
            if '|' in p and K.get('%s-%d' % (g, k), '').startswith('вовул ҳол') and p.split('|', 1)[0].strip() != 'ҳолда':
                X.append('XATO %s-dars %s-%d: tarkibda «вовул ҳол», pillada «%s» — «ҳолда|…» bo\'lsin' % (n, g, k, p))
    for g, m in sz.items():
        if int(g) >= len(rows): continue
        toks = rows[int(g)].split('/')
        for k, p in enumerate(m):
            if '|' not in p or k >= len(toks): continue
            harf = p.split('|', 1)[0].strip()
            if not harf: continue
            q = toks[k].split('|')
            mn = q[3].lstrip('!') if len(q) > 3 else ''
            if not mn.lower().startswith(harf.lower()):
                X.append('XATO %s-dars %s-%d %s: oynada «%s», pillada «%s» — oyna ma\'nosi «%s …» bilan boshlansin'
                         % (n, g, k, q[0].split('~')[0], mn, p, harf))
def irbt(s):
    i = s.find('var IRB=')
    if i < 0: return {}
    try:
        d, _ = json.JSONDecoder().raw_decode(s[i + 8:])
    except ValueError:
        return {}
    return d

TJ = {'сифат': re.compile(r'ган$'), 'ҳол': re.compile(r'(б|ҳолда)$')}
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    s = open(h, encoding='utf-8').read()
    i = s.index('var D='); j = s.index('\n];', i)
    rows = re.findall(r'`([^`]*)`', s[i:j])
    sz = json.load(open(f, encoding='utf-8')).get('sz', {})
    for k, E in irbt(s).items():
        if not isinstance(E, dict): continue
        g, w = k.split('-')[0], k.split('-')[-1]
        if not w.isdigit(): continue
        w = int(w)
        jm, t = E.get('jm') or '', E.get('tj')
        fel = 'феъл' in (E.get('s') or '') or 'феъли' in ((E.get('k') or [['', '']])[0][1] or '')
        if not t and fel and re.search(r'нинг (иккинчи |учинчи )?сифати бўлиб|ҳол бўлиб|ҳоли бўлиб|жумлаи ҳолийя', jm) and g in sz:
            X.append('XATO %s-dars %s: «%s» — sifat/hol jumla fe\'li, IRB `tj` yo\'q (pilla sifatdosh/ravishdosh bo\'lsin)' % (n, k, jm[:60]))
        if not t: continue
        if t not in TJ:
            X.append('XATO %s-dars %s: `tj` «%s» — faqat «сифат» yoki «ҳол»' % (n, k, t)); continue
        p = (sz.get(g) or [])[w] if w < len(sz.get(g) or []) else ''
        p = re.sub(r'[{}<>\[\]]', '', p.split('|')[-1]).strip()
        if not TJ[t].search(p):
            X.append('XATO %s-dars %s: `tj` %s, pillada «%s» — %s bo\'lsin' % (n, k, t, p, '«…ган»' if t == 'сифат' else '«…иб» / «…ҳолда»'))
        if int(g) < len(rows):
            q = (rows[int(g)].split('/') + [''] * 99)[w].split('|')
            mn = q[3] if len(q) > 3 else ''
            if ',' in mn:
                X.append('XATO %s-dars %s: oyna ma\'nosi «%s» — bitta ma\'no (fe\'lning o\'zi) bo\'lsin' % (n, k, mn))

# 13.12.2026 (docs/qoidalar/tarjima.md 4; foydalanuvchi: «la ni felga qo'shib istamayman qilib qo'yish kerakmi», «erishgan bo'lmaydimi» → «Hammasini tuzat hato bo'lmasin keyin»):
# 1) ma'nosi keyingi so'zda qo'shimcha bo'lgan harf (inkor لَا, so'roq هَلْ, أَمَّا …) alohida «…ма» / «…ми» pillasida emas — «+», keyingi so'z bilan bitta pilla;
# 2) mavsul ot o'rnida («кишилар{нинг}», «нарса» — «шундайки» emas) bo'lsa, silasining fe'li sifatdosh («…ган»), tuslangan emas.
MOZIY = re.compile(r'(ди|дилар|дим|динг|дик|дингиз)$')   # o'tgan zamon tuslangan
HOZ = re.compile(r'(а|й)ди(лар)?$')                        # «қилади», «ўйнайди» — hozirgi-kelasi zamon (moziy emas)
# 18.12.2026 (101/9 «{у>}{туфайли<}» → ekranda «утуфайли»): qavsli qismlar orasida bo'sh joysiz faqat qo'shimcha turadi;
# ko'makchi (туфайли, билан, учун …) — alohida so'z: «{у>} {туфайли<}» (docs/qoidalar/tarjima.md 5)
QOSH = {'и', 'ни', 'нинг', 'инг', 'га', 'ка', 'қа', 'да', 'та', 'дан', 'тан', 'даги', 'гача', 'дай', 'лар', 'ми', 'чи', 'ки', 'ги', 'дир'}
TUSL = re.compile(r'(ди|дилар|дим|динг|дик|дингиз|ади|йди|адилар|йдилар|аман|айман|асан|айсан|асиз|айсиз|амиз|аймиз)$')
def tkg(s):
    i = s.find('TKG=')
    if i < 0: return {}
    try:
        d, _ = json.JSONDecoder().raw_decode(s[i + 4:])
    except ValueError:
        return {}
    return d
def toza(p): return re.sub(r'[{}<>\[\]]', '', p.split('|')[-1]).strip()
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    s = open(h, encoding='utf-8').read()
    sz = json.load(open(f, encoding='utf-8')).get('sz', {})
    for g, m in sz.items():
        for k, p in enumerate(m):
            for q in re.findall(r'\}\{([^}]*)\}|>\}([^\s{}|+]+)', p):
                q = (q[0] or q[1]).rstrip('<>')
                if q and q not in QOSH:
                    X.append('XATO %s-dars %s-%d: «%s» — «%s» qo\'shimcha emas, alohida so\'z: oldidan bo\'sh joy («{у>} {туфайли<}»)' % (n, g, k, p, q))
            if re.match(r'^(…|\.\.\.)', p.split('|')[-1].strip()):
                X.append('XATO %s-dars %s-%d: «%s» — harf ma\'nosi keyingi so\'zda qo\'shimcha: «+» va keyingi so\'z bilan bitta pilla («иста{ма}йман»)' % (n, g, k, p))
    for g, L in tkg(s).items():
        m = sz.get(g) or []
        for e in L or []:
            if len(e) < 4 or e[3] != 'j' or 'сила' not in str(e[2]): continue
            st = e[0]
            if st < 1 or st >= len(m): continue
            mv, fl = toza(m[st - 1]), toza(m[st])
            if not mv or mv == '+': continue
            if mv.startswith('шундайки'):
                # 18.12.2026 (101/9 «шундайки · қўлга киритди» → «қўлга киритган»): sifat mavsul silasida moziy fe'l — «-ган», shaxssiz
                if MOZIY.search(fl) and not HOZ.search(fl):
                    X.append('XATO %s-dars %s-%d: sifat mavsul («шундайки»), moziy sila fe\'li «%s» — «…ган» bo\'lsin («қўлга киритган»)' % (n, g, st, fl))
                continue
            if TUSL.search(fl) and not fl.endswith('ган'):
                X.append('XATO %s-dars %s-%d: mavsul ot o\'rnida («%s»), sila fe\'li «%s» — sifatdosh («…ган») bo\'lsin' % (n, g, st, mv, fl))

# 3) yashirin kainun (كَائِنٌ، مَوْجُودٌ، مُسْتَقِرٌّ) ma'nosi kodda vazifadan chiqadi (`tarjima3.js` `yashMano`: sifat/hol — «(бўлган)», xabar — «(-дир)» /
#    كَانَ … xabari — bo'sh); tarkib izohidan vazifa tanilmasa — ma'no jim bo'sh qolardi: XATO (13.12.2026, foydalanuvchi: «Ha to'g'irla»)
AR = '[\u0600-\u06ff\u064b-\u0652\u0670]+'
def tq(d):
    m = re.search('бўлмиш (?:маҳзуф )?(' + AR + ')', d) or re.search('\\((' + AR + ')\\)', d)
    return m.group(1) if m else ''
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    ym = json.load(open(f, encoding='utf-8')).get('ym') or {}
    for L, E in tkg(open(h, encoding='utf-8').read()).items():
        for e in E or []:
            if len(e) < 4 or e[3] != 's' or 'маҳзуф' not in str(e[2]): continue
            d = re.sub('маҳзуф мубтадо ' + AR, '', str(e[2]))
            t = re.sub('[\u064b-\u0652\u0670]', '', tq(d))
            if not re.match('(كائن|موجود|مستقر)', t) or '%s-%s' % (L, e[0]) in ym: continue
            if not re.search('сифати|маҳзуф сифат|маҳзуф ҳол|хабар', d):
                X.append('XATO %s-dars %s-%s: yashirin %s — vazifasi tanilmadi («%s»), ma\'nosi bo\'sh qoladi: tarkib izohini qolipga keltir yoki `ym` ga yoz' % (n, L, e[0], t, d[:70]))

# 3a) yashirin kainun xabar, mubtadosi أَنَا / أَنْتَ / نَحْنُ … — «(-ман)», «(-сан)» … bo'lsin (31.12.2026: 102-dars 13-gap وَأَنْتَ فِي بَيْتِكَ da «(-дир)» chiqib qolgan edi).
#     Kod shaxsni faqat tarkib izohi «أَنَا нинг маҳзуф хабари» desa biladi; izohda mubtado aytilmagan bo'lsa — `ym` ga yoziladi.
SHAXS = {'انا': '(-ман)', 'انت': '(-сан)', 'نحن': '(-миз)', 'انتم': '(-сиз)', 'انتن': '(-сиз)'}
def yal(w): return re.sub('[\u064b-\u0652\u0670]', '', w).replace('أ', 'ا').replace('ٱ', 'ا')
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    s = open(h, encoding='utf-8').read(); I = irbt(s); ym = json.load(open(f, encoding='utf-8')).get('ym') or {}
    MB = {}   # gap → [(so'z indeksi, olmosh yoki '')] — mubtadolar
    for k, v in I.items():
        if isinstance(v, dict) and re.search('(^|\\+|\u200b)мубтадо', str(v.get('s') or '')):
            q = [yal(x[0]) for x in v.get('k') or [] if x[0] and 'мубтадо' in x[1]]
            g, _, w = k.partition('-'); MB.setdefault(g, []).append((int(w), q[0] if q and q[0] in SHAXS else ''))
    for L, E in tkg(s).items():
        for e in E or []:
            if len(e) < 4 or e[3] != 's' or 'хабар' not in str(e[2]) or 'нинг маҳзуф хабари' in str(e[2]): continue
            if not re.match('(كائن|موجود|مستقر)', yal(tq(re.sub('маҳзуф мубтадо ' + AR, '', str(e[2]))))): continue
            m = sorted(MB.get(str(L), [])); i = int(e[0])
            c = [x for x in m if x[0] > i][:1] if 'муқаддам' in str(e[2]) else [x for x in m if x[0] < i][-1:]
            if c and c[0][1] and ym.get('%s-%s' % (L, i)) != SHAXS[c[0][1]]:
                X.append('XATO %s-dars %s-%s: yashirin xabar mubtadosi — olmosh, tagida «%s» bo\'lsin (`ym`)' % (n, L, i, SHAXS[c[0][1]]))

# 4) kesimlik qo'shimchasi — chiziqcha bilan va o'z tagida (16.12.2026, foydalanuvchi: «o'zini tagida turgani qolavergani yaxshi» → «ha shunday»):
#    `ym` da «(дир)», «(ман)» … chiziqchasiz yozilsa — XATO («(-дир)»; «(бор)», «(мавжуд)», «(бўлсин)» — to'liq so'z, chiziqchasiz).
# 5) «Маъноси» (ustoz tarjimasi, `TR`) — muqobil qavsdan bittasi, ЎЗ ovozi o'qigani qoladi (docs/qoidalar/tarjima.md 4 «Маъноси»):
#    tarjima tizimi o'tgan darsda so'zga yopishgan muqobil qavs («Аҳволинг(из)», «Ўзинг(из)нинг») — XATO (16.12.2026, 1-dars).
KESIM = re.compile(r'^\((дир|ман|сан|миз|сиз|дирлар)\)$')
YOP = re.compile(r'[А-Яа-яЁёЎўҚқҒғҲҳ]\((?:из|сиз|лар|ингиз|нгиз|мз|мн)\)')
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    for k, v in (json.load(open(f, encoding='utf-8')).get('ym') or {}).items():
        if KESIM.match(v or ''):
            X.append('XATO %s-dars ym %s: «%s» — kesimlik qo\'shimchasi chiziqcha bilan: «(-%s)»' % (n, k, v, v[1:-1]))
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    m = re.search(r'var TR=(\[.*?\]);', open(h, encoding='utf-8').read(), re.S)
    for t in set(YOP.findall(m.group(1))) if m else []:
        X.append('XATO %s-dars «Маъноси»: muqobil qavs «%s…» — ЎЗ ovozi o\'qigan variant qolsin' % (n, t))

# 6) «Синхрон» bo'lagi o'qilganda g'alati chiqmasin — bo'lak chegarasida «—» yo'q, «қайсики,» yo'q (18.12.2026; sinxron_tekshir.tekshir_chiziq,
#    docs/qoidalar/tarjima.md 4 bo'laklash 2). Shu yerda — chunki bu fayl «joyla»da (tekshir_data.py) hamma darsga ishlaydi.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sinxron_tekshir import tekshir_chiziq  # noqa: E402
for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    for x in tekshir_chiziq(json.load(open(f, encoding='utf-8')).get('sx', {})):
        X.append('XATO %s-dars Синхрон %s' % (n, x))

if X:
    print('\n'.join(X)); sys.exit(1)
print("oyna = pilla: hammasi mos")
