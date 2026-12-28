#!/usr/bin/env python3
"""Ovoz bo'lagi oxiridagi sirg'aluvchi undosh (ث ف س ش ص خ ح) kesilib qolmaganini tekshiradi.
28.12.2026, foydalanuvchi: 3-darsda «الدرس الثالي deyapti» → «Bunday xato bo'lmasin». Kesish skripti sokin «ث» ni sukut deb olib tashlagan edi.
    python3 src/build/ovoz_oxiri.py [NN …]          darslar (berilmasa — hammasi): sahifa sarlavhasi (HDR), Эшитиш «Матн» va «Таркиб»
    python3 src/build/ovoz_oxiri.py --fayl X.mp3 «matn»   bitta klip (generatsiyadan keyin, yig'ishdan oldin)
Usul: matnning vaqfdagi oxirgi harfi shu harflardan bo'lsa, oxirgi unlidan keyin shovqin (2,2 kHz dan yuqorisi pastidan kuchli) kamida CHEG ms bo'lishi shart —
unli yoki sukut bilan tugasa, harf yo'qolgan. Xato bo'lsa 1 bilan tugaydi (deploy.sh to'xtaydi). Pulsiz. Луғат (v) — vaqfsiz, tekshirilmaydi.
XATO — yasalgan ovozda (sarlavha, «Таркиб», --fayl). Dars yozuvining o'z gapida (kitob audiosi) sokin «ح», «ف» tabiiy bo'lishi mumkin — faqat DIQQAT
(spektrogrammada ko'riladi; 28.12.2026 da 4 tasi ko'rildi, hammasi joyida: 18-dars 8, 11-gap, 75 — 10, 77 — 11), joylashni to'xtatmaydi.
Talab: ffmpeg, numpy, scipy."""
import sys, os, re, json, glob, subprocess
import numpy as np
from scipy.signal import butter, sosfiltfilt
SR = 16000; H = 160; CHEG = 50; HARF = 'ثفسشصخح'   # ز ظ ذ — jarangli: sukut deb kesilmaydi, shovqini kuchsiz bo'lishi tabiiy
LO = butter(4, [80, 900], 'band', fs=SR, output='sos'); HI = butter(4, 2200, 'high', fs=SR, output='sos')
dec = json.JSONDecoder()
def harf(t):
    """Vaqfda oxirgi eshitiladigan harf; tanvin fatha (cho'ziq o'qiladi) — None."""
    t = re.sub(r'[^\u0621-\u0652\u0670]+$', '', t)
    if re.search('\u064b[\u0627\u0649]?$', t) or re.search('[\u0627\u0649]\u064b$', t): return None
    return re.sub('[\u064b-\u0652\u0670\u0640]', '', t)[-1:] or None
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
def db(x): n = len(x) // H; return 10 * np.log10((x[:n * H].astype(np.float64).reshape(n, H) ** 2).mean(1) + 1e-10)
def dum(x):
    """Oxirgi unlidan keyingi shovqin uzunligi, ms (eng uzun uzluksiz qator). Unli — past chastotasi kuchli kadr (kamida 3 ta ketma-ket)."""
    L = db(x)
    if len(L) < 15: return None
    lo, hi = db(sosfiltfilt(LO, x)), db(sosfiltfilt(HI, x)); n = min(len(lo), len(L)); u = (lo[:n] > lo.max() - 20) & (lo[:n] > hi[:n] + 2)
    u = np.flatnonzero(u[2:] & u[1:-1] & u[:-2]) + 2
    if not len(u): return None
    t = u[-1] + 1; fon = max(np.percentile(hi, 3) + 5, L.max() - 58); q = (hi[t:n] - lo[t:n] > -4) & (hi[t:n] > fon); b = r = 0
    for y in q[:60]: r = r + 1 if y else 0; b = max(b, r)
    return b * 10
def birinchi(x):
    """Eshitish sarlavhasi «arabcha | 0.5 s sukut | o'zbekcha» — faqat arabchasi (eng uzun sukutgacha; bob nomi ichida qisqaroq to'xtash bor)."""
    s = np.flatnonzero(db(x) > -62); g = np.diff(s)
    return x[:(s[g.argmax()] + 20) * H] if len(g) and g.max() >= 33 else x
def royxat(N):
    s = open('tinglash.html', encoding='utf-8').read(); m = re.search(r'LIST\s*=\s*(?=\[)', s); J = {}
    for L in dec.raw_decode(s[m.end():])[0]:
        if N and L['n'] not in N: continue
        for D in (L, L.get('t')):
            if not isinstance(D, dict) or not D.get('m'): continue
            for q in D['m']:
                t = q[4] if q[1] == 'h' and len(q) > 4 else (D['l'].get(str(q[0])) or [''])[0] if q[1] == 'ar' else ''
                if harf(t) in tuple(HARF): J.setdefault(D['f'], []).append((str(q[0]) + q[1], q[2], q[3], t))
    for p in glob.glob('[0-9]*.html'):
        if N and int(p[:-5]) not in N: continue
        s = open(p, encoding='utf-8').read(); f = re.search(r'<audio[^>]*src="(a\d+-[0-9a-f]{8}\.mp3)"', s); h = re.search(r'HDR\s*=\s*(?=\{)', s)
        if not (f and h): continue
        for i, r in enumerate(dec.raw_decode(s[h.end():])[0]['rows']):
            if r.get('t') and harf(r['a']) in tuple(HARF): J.setdefault(f[1], []).append(('hdr%d' % i, r['t'][0], r['t'][1], r['a']))
    return J
def ish(a):
    f, S = a; x = pcm(f); o = []
    for k, s, t, txt in S:
        y = x[int(s * SR):int((t + .03) * SR)]
        if k.endswith('h'): y = birinchi(y)
        o.append((f, k, s, t, txt, dum(y)))
    return o
if __name__ == '__main__':
    A = sys.argv[1:]
    if A[:1] == ['--fayl']:
        h = harf(A[2]); d = dum(pcm(A[1])); yomon = h in tuple(HARF) and (d or 0) < CHEG
        print('%s: oxirgi harf «%s», shovqin %s ms — %s' % (A[1], h, d, 'XATO: harf yo\'q yoki kesilgan' if yomon else 'joyida' if h in tuple(HARF) else 'tekshirilmaydigan harf')); sys.exit(1 if yomon else 0)
    J = royxat([int(a) for a in A if a.isdigit()]); from multiprocessing import Pool
    with Pool(2) as P: R = [r for o in P.imap_unordered(ish, sorted(J.items())) for r in o]
    X = [r for r in R if (r[5] or 0) < CHEG]; kitob = lambda r: r[0][0] == 'l' and r[1].endswith('ar'); E = [r for r in X if not kitob(r)]
    if '--hammasi' in A: json.dump(R, open('/tmp/ovoz_oxiri.json', 'w'), ensure_ascii=False)
    for r in sorted(X): print('%s %s %s %.2f–%.2f s, shovqin %s ms: …%s' % ('DIQQAT' if kitob(r) else 'XATO', r[0], r[1], r[2], r[3], r[5], r[4][-45:]))
    print('ovoz oxiri: %d bo\'lak tekshirildi, xato %d' % (len(R), len(E))); sys.exit(1 if E else 0)
