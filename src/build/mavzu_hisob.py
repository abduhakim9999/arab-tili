#!/usr/bin/env python3
"""So'z oynasi → kitob: ma'lumot va mavzular hisobi (27.12.2026; foydalanuvchi: «nima qilingan, nima qilinmagan saqlab borilsa …
agar u kitobda yo'q bo'lsa, kitobga ham qo'shib ketilaveradi, bir-birini to'ldirib ketish kerak»).

    python3 src/build/mavzu_hisob.py        (repo ildizidan; ajrat.py va build_sarf.py oxirida o'zi ishlaydi)

Yasaydi (qo'lda o'zgartirilmaydi):
  data/soz-kitob.json — {f: [[moziy, muzoriy, amr, masdar, bob, qism, sarf ID]…], d: {dars: {«gap-so'z»: f raqami}}, k: {qoida kaliti: tayyor «Татбиқ» darsi}}
  docs/mavzular-hisobi.md — «Umumiy hisob» (belgilar orasi): nahv mavzulari va sarf fe'llari, eng ko'p uchragani tepada
Manba: data/lugat.json (fe'l shakllari, matndagi o'rni — harakati bilan aniq), sarf.html (bor fe'llar), dars sahifalari QMP,
qoidalar.html TB (tayyor «Татбиқ» darslari), src/build/mavzular.json (mavzu → kitob darsi)."""
import json, os, re, sys, glob, collections

R = os.getcwd()
def oq(p): return open(os.path.join(R, p), encoding='utf-8').read()
H = 'ً-ْٰ'
def toza(s): return re.sub(r'\(.*?\)|ـ', '', s or '').strip(' …')
def kal(s): return re.sub('[ْ\\s]', '', toza(s)).replace('ٱ', 'ا')
def harf(s): return re.sub('[^ء-ي]', '', s)

# Mujarrad bobi yozuvdan aniq ko'rinmaydigan fe'llar (illatli, muzoaf): lug'at kitoblari bo'yicha
BOB = {'شَاءَ': 4, 'نَامَ': 4, 'نَالَ': 4, 'رَأَى': 3, 'رَضِيَ': 4, 'بَقِيَ': 4, 'حَيِيَ': 4, 'لَقِيَ': 4, 'نَسِيَ': 4, 'خَافَ': 4}
MAZ = {'Ифъол': 'أَفْعَلَ', 'Тафъил': 'فَعَّلَ', 'Муфоъала': 'فَاعَلَ', 'Инфиъол': 'اِنْفَعَلَ', 'Ифтиъол': 'اِفْتَعَلَ', 'Тафаъъул': 'تَفَعَّلَ', 'Тафоъул': 'تَفَاعَلَ', 'Истифъол': 'اِسْتَفْعَلَ', 'Фаълала': 'فَعْلَلَ'}
NAM = {1: 'ضَرَبَ – يَضْرِبُ', 2: 'نَصَرَ – يَنْصُرُ', 3: 'فَتَحَ – يَفْتَحُ', 4: 'سَمِعَ – يَسْمَعُ', 5: 'حَسِبَ – يَحْسِبُ', 6: 'كَرُمَ – يَكْرُمُ'}


def bob(m, z):
    """→ 'N' (mujarrad) yoki mazid bobi nomi; aniqlanmasa ''"""
    m, z = toza(m), toza(z); h = harf(m)
    if m[:1] == 'ا':
        if re.match('اِ?سْ?تَ', m) and re.match('يَسْ?تَ', z) and len(h) >= 5 and h[3:4] != '' and not re.match('اِ?سْ?تَ[ء-ي]َ[ء-ي]َ?$', m) and h not in ('استمع', 'استلم', 'استند'): return 'Истифъол'
        if h[1:2] == 'ن' and h[2:3] != 'ت': return 'Инфиъол'
        return 'Ифтиъол'
    if h[:1] == 'ت' and re.match('يَتَ', z): return 'Тафоъул' if h[2:3] == 'ا' else 'Тафаъъул'
    if re.match('يُ', z):
        if m[:1] in 'أآ' and not re.match('أَ[ء-ي][%s]*ّ[%s]*[ء-ي]' % (H, H), m): return 'Ифъол'
        if h[1:2] == 'ا' and len(h) >= 4: return 'Муфоъала'
        if 'ّ' in m: return 'Тафъил'
        if len(h) == 4: return 'Фаълала'
        return ''
    for k, v in BOB.items():
        if kal(k) == kal(m): return str(v)
    # o'rtadagi harakat: moziy 2-harf; muzoriyda — oxirgidan oldingi harf(lar)
    zz = re.findall('[ء-ي][%s]*' % H, z)
    if len(h) == 3 and h[1] == 'ا': return '2' if 'و' in harf(z)[1:-1] else '1' if 'ي' in harf(z)[1:-1] else '4'
    if len(zz) >= 3 and zz[-1][0] in 'ويىا' and not re.search('[ُ]', zz[-1]):
        return {'و': '2', 'ي': '1'}.get(zz[-1][0], '4' if re.match('[ء-ي]َ[ء-ي]ِ', m) else '3')
    if re.search('ّ', m) and len(h) == 2: v = re.search('[َُِ]', zz[-2] if len(zz) > 2 else zz[1])
    else: v = re.search('[َُِ]', zz[-2])
    a = re.match('[ء-ي]َ[ء-ي]ّ?([َُِ])', m)
    a, v = a and a.group(1), v and v.group(0)
    return {('َ', 'ِ'): '1', ('َ', 'ُ'): '2', ('َ', 'َ'): '3', ('ِ', 'َ'): '4', ('ِ', 'ِ'): '5', ('ُ', 'ُ'): '6'}.get((a, v), '')


def sarf():
    s = oq('sarf.html'); D, _ = json.JSONDecoder().raw_decode(s[s.index('var DATA=') + 9:])
    P = lambda f, r: re.sub('[123]', lambda x: r[int(x.group(0)) - 1], f)
    o = {}
    for L in D['lessons']:
        for v in L['models'] + L['verbs']:
            k = (kal(P(v['T']['mm'][0], v['r'])), kal(P(v['T']['rm'][0], v['r'])))
            if k not in o or '/m-' in v['id']: o[k] = v
    return o


def main():
    S = sarf(); W = json.loads(oq('data/lugat.json'))['s']; B = {r['id']: r for r in W}
    F, fi, d, soni = [], {}, collections.defaultdict(dict), collections.Counter()
    for r in W:
        if r.get('tur') != 'fel' or not r.get('mw'): continue
        b = r
        while not b.get('fel') and (b.get('ay') or b.get('asl')) and B.get(b.get('ay') or b.get('asl')) is not b:
            b = B[b.get('ay') or b.get('asl')]
        f = b.get('fel') or []
        if len(f) < 2: continue
        k = (kal(f[0]), kal(f[1]))
        if k not in fi:
            v = S.get(k); bb = bob(f[0], f[1])
            fi[k] = len(F)
            F.append([toza(f[0]), toza(f[1]), toza(f[2]) if len(f) > 3 else '', toza(f[-1]) if len(f) > 2 else '', bb, v['tn'] if v else '', v['id'] if v else ''])
        for j in r['mw']: d[str(r['d'])][j] = fi[k]
        soni[k] += len(r['mw'])
    tb = {int(x) for x in re.findall(r'(\d+):', re.search(r'var TB = \{(.*?)\}', oq('qoidalar.html')).group(1))}
    M = {k: v for k, v in json.loads(oq('src/build/mavzular.json')).items() if k[0] != '_'}
    K = {k: next(n for n in v if n in tb) for k, v in M.items() if any(n in tb for n in v)}
    J0 = json.dumps({'v': 1, 'k': K, 'f': F, 'd': dict(sorted(d.items(), key=lambda x: int(x[0])))}, ensure_ascii=False, separators=(',', ':'))
    if '--tekshir' in sys.argv:   # «joyla»da (tekshir_data.py): fayl eskirmaganmi
        if J0 != oq('data/soz-kitob.json'): print('data/soz-kitob.json eskirgan — python3 src/build/mavzu_hisob.py'); sys.exit(1)
        return
    with open('data/soz-kitob.json', 'w', encoding='utf-8') as w: w.write(J0)
    # --- hisob jadvali
    Q = {x['k']: x['nom'] for x in json.loads(oq('data/qoida.json'))['s']}; c = collections.Counter()
    for f in glob.glob('[0-9]*.html'):
        m = re.search(r'^var QMP=(\{.*?\});?$', oq(f), re.M)
        if m:
            for v in json.loads(m.group(1)).values(): c.update(v)
    yoq = sorted(set(c) - set(M)); assert not yoq, "mavzular.json da yo'q qoida: %s" % yoq
    def hol(v):
        t = [n for n in v if n in tb]
        return "❌ kitobda yo'q" if not v else '✅ tayyor' if len(t) == len(v) else '🟡 qisman (%s tayyor)' % ', '.join(map(str, t)) if t else '⏳ navbatda'
    def dr(v): return ', '.join(map(str, v)) + (' (2-jild)' if v and v[0] > 53 else '') if v else '—'
    J = ['| Mavzu | Uchrashi | Qisqa qoida (karta) | «Татбиқ» darsi | Holati |', '|---|---|---|---|---|']
    J += ['| %s (`%s`) | %d | ✅ | %s | %s |' % (Q.get(k, k), k, n, dr(M[k]), hol(M[k])) for k, n in c.most_common()]
    G = collections.defaultdict(list)
    for k, i in fi.items(): G[F[i][4]].append((soni[k], F[i]))
    T = ['| Bob | Darslardagi fe\'llar | Uchrashi | Sarfda bor | Yo\'qlari (ko\'p uchragani oldin) |', '|---|---|---|---|---|']
    for b, v in sorted(G.items(), key=lambda x: -sum(n for n, _ in x[1])):
        y = [f[0] for n, f in sorted(v, key=lambda x: -x[0]) if not f[6]]
        T.append('| %s | %d | %d | %d | %s |' % ((b + '-боб (' + NAM[int(b)] + ')') if b.isdigit() else b + ' боби' if b else '?', len(v), sum(n for n, _ in v), len(v) - len(y), '، '.join(y) or '—'))
    p = 'docs/mavzular-hisobi.md'; s = oq(p); a, z = '<!-- HISOB:BOSHI -->', '<!-- HISOB:OXIRI -->'
    txt = a + '\n### Nahv — %d mavzu: %d tayyor, %d qisman, %d navbatda, %d kitobda yo\'q\n\n' % (len(c), *[sum(hol(M[k])[0] == x for k in c) for x in '✅🟡⏳❌']) + '\n'.join(J) + \
        '\n\n### Sarf — %d fe\'l: %d «Сарф»da bor, %d yo\'q\n\n' % (len(F), sum(bool(f[6]) for f in F), sum(not f[6] for f in F)) + '\n'.join(T) + '\n' + z
    if a in s: s = s[:s.index(a)] + txt + s[s.index(z) + len(z):]; open(p, 'w', encoding='utf-8').write(s)
    print("soz-kitob: %d fe'l (sarfda %d) · «Татбиқ»da tayyor mavzu: %s · bobi aniqlanmagan: %s" % (len(F), sum(bool(f[6]) for f in F), K, [f[0] for f in F if not f[4]]))
    return G


if __name__ == '__main__':
    main()
