#!/usr/bin/env python3
"""Dars audiolarida (aNN — sahifa, lNN — Eshitish «Матн», tNN — «Таркиб») har bo'lak ovozini bir xil balandlikka keltiradi.
26.12.2026, foydalanuvchi: «bismillah degan joyida baland aytib yuboryapti … shunaqa joylari bo'lsa tekshirish iloji bormi?» → 97-dars namunasi → «Hop».
    python3 src/build/ovoz_teng.py 103            shu dars (repo ildizidan): notekis fayl tenglanadi, yangi xesh, havolalar almashadi
    python3 src/build/ovoz_teng.py hammasi        hamma dars
    python3 src/build/ovoz_teng.py --tekshir [NN]  faqat tekshiruv (o'zgartirmaydi; notekis bo'lsa — 1 bilan tugaydi)
Bo'lak chegarasi: TM / HDR (sahifa), LIST m (tinglash.html). Vaqtlar siljimaydi. Teng fayl qayta siqilmaydi. Talab: ffmpeg, numpy, scipy."""
import sys, os, re, json, glob, hashlib, subprocess, tempfile
import numpy as np
from scipy.signal import lfilter
from scipy.ndimage import minimum_filter1d, uniform_filter1d
T = -18.0            # maqsad, LUFS (nutq qismi)
PAST, BALAND = -1.9, 0.9   # shu oraliqdan chiqqan bo'lak — notekis
SR, H = 48000, 480
B1, A1 = [1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585]
B2, A2 = [1, -2, 1], [1, -1.99004745483398, 0.99007225036621]
dec = json.JSONDecoder()

def pcm(f, tmp):
    o = tempfile.mktemp(suffix='.f32', dir=tmp)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', o], check=True)
    return np.memmap(o, np.float32, 'r')
def env(x):
    """K-vaznli energiya, 10 ms."""
    z1 = np.zeros(2); z2 = np.zeros(2); out = []; C = H * 6000
    for i in range(0, len(x), C):
        y, z1 = lfilter(B1, A1, x[i:i + C].astype(np.float64), zi=z1); y, z2 = lfilter(B2, A2, y, zi=z2)
        n = len(y) // H; out.append((y[:n * H].reshape(n, H) ** 2).mean(1))
    return np.concatenate(out)
def lk(e, s, t):
    ee = uniform_filter1d(e[int(s * 100):max(int(s * 100) + 3, int(t * 100))], 5)
    L = 10 * np.log10(ee + 1e-12); return float(-.691 + 10 * np.log10(ee[L > L.max() - 22].mean()))
def bol(e, s, t):
    """Bosh qism bo'lagini ichidagi sukutdan (>= 0.35 s) bo'ladi: arabcha | o'zbekcha."""
    i, j = int(s * 100), min(len(e), int(t * 100)); L = 10 * np.log10(e[i:j] + 1e-12); q = L < L.max() - 32
    out = []; a = k = 0
    while k < len(q):
        if q[k]:
            m = k
            while m < len(q) and q[m]: m += 1
            if m - k >= 35 and k - a > 30 and len(q) - m > 30: out.append((s + a / 100, s + (k + m) / 200)); a = (k + m) // 2
            k = m
        else: k += 1
    return out + [(s + a / 100, t)]

def royxat():
    s = open('tinglash.html', encoding='utf-8').read(); m = re.search(r'LIST\s*=\s*(?=\[)', s)
    LIST = {L['n']: L for L in dec.raw_decode(s[m.end():])[0]}; R = {}
    for n, L in LIST.items():
        if L.get('f'): R['l', n] = (L['f'], [(m[2], m[3], m[1] == 'h', m[0]) for m in L['m']])
        if isinstance(L.get('t'), dict) and L['t'].get('m'): R['t', n] = (L['t']['f'], [(m[2], m[3], m[1] == 'h', m[0]) for m in L['t']['m']])
    for p in glob.glob('[0-9]*.html'):
        n = int(p[:-5]); s = open(p, encoding='utf-8').read()
        f = re.search(r'<audio[^>]*src="(a\d+-[0-9a-f]{8}\.mp3)"', s); t = re.search(r'\bTM\s*=\s*(?=\[)', s); h = re.search(r'HDR\s*=\s*(?=\{)', s)
        if not (f and t): continue
        W = {}; S = []
        for w in dec.raw_decode(s[t.end():])[0]: W.setdefault(w[0], []).append(w)
        if h:
            D = dec.raw_decode(s[h.end():])[0]; S = [(0, D['s0'], True, 'bismillah')] + [(r['t'][0], r['t'][1], True, 'sarlavha') for r in D['rows']]
        S += [(min(x[2] for x in v), max(x[3] for x in v), False, k) for k, v in W.items()]
        R['a', n] = (f.group(1), S)
    return R

def bolaklar(e, S):
    S = sorted(S, key=lambda x: (x[0], x[1])); seg = []
    D = len(e) / 100
    for s, t, h, k in S:
        t = min(t, D)
        for a, b in (bol(e, s, t) if h else [(s, t)]):
            if b - a >= .1: seg.append([a, b, k, lk(e, a, b)])
    out = []                                   # vaqti yozilmagan nutq (oraliqda) — alohida bo'lak
    for i, g in enumerate(seg):
        out.append(g); a, b = g[1], seg[i + 1][0] if i + 1 < len(seg) else D
        if b - a > .7:
            L = 10 * np.log10(uniform_filter1d(e[int(a * 100) + 12:int(b * 100) - 12], 5) + 1e-12) - .691
            y = np.flatnonzero(L > max(g[3], seg[i + 1][3] if i + 1 < len(seg) else g[3]) - 7)   # nafas kuchaymasin
            if len(y) > 25: a2 = a + .12 + y[0] / 100 - .05; b2 = a + .12 + y[-1] / 100 + .05; out.append([a2, b2, 'vaqtsiz', lk(e, a2, b2)])
    return out
notekis = lambda seg, y=0: [g for g in seg if not PAST - 2 * y <= g[3] - T <= BALAND + y]

def ish(a):
    (tr, n), (f, S), faqat = a
    with tempfile.TemporaryDirectory() as tmp:
        x = pcm(f, tmp); seg = bolaklar(env(x), S); yom = notekis(seg, .3 if faqat else 0)   # tekshiruvda sal yumshoqroq (cheklagich)
        r = dict(tr=tr, n=n, f=f, seg=len(seg), yom=len(yom), eski=[min(g[3] for g in seg), max(g[3] for g in seg)], vaqtsiz=[(round(g[0], 1), round(g[1], 1)) for g in seg if g[2] == 'vaqtsiz'])
        if faqat or not yom: return r
        g = [float(np.clip(T - s[3], -12, 16)) for s in seg]; px, py = [0.], [g[0]]
        for k in range(len(seg) - 1):
            p, q = seg[k][1], seg[k + 1][0]; c = (p + q) / 2; h = .04 if q - p < .08 else min((q - p) / 2, .15)
            c = max(c, px[-1] + h + .001); px += [c - h, c + h]; py += [g[k], g[k + 1]]
        P = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-of', 'json', f], capture_output=True).stdout)['streams'][0]
        br = max(48000 if tr == 't' else 64000, int(P['bit_rate'])); o = tmp + '/o.mp3'
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-ar', P['sample_rate'], '-ac', str(P['channels']), '-c:a', 'libmp3lame', '-b:a', str(br), o], stdin=subprocess.PIPE)
        lim = 10 ** (-1.5 / 20); w = int(.006 * SR) | 1; C = SR * 60; Q = 4 * w; rm = 0.; rc = 0
        for i in range(0, len(x), C):
            i0, i1 = max(0, i - Q), min(len(x), i + C + Q)
            y = np.asarray(x[i0:i1], np.float64) * 10 ** (np.interp(np.arange(i0, i1) / SR, px, py) / 20)
            G = np.minimum(1, lim / np.maximum(np.abs(y), 1e-9)); G = uniform_filter1d(minimum_filter1d(G, 2 * w + 1), w)
            k0 = i - i0; k1 = k0 + min(C, len(x) - i); d = -20 * np.log10(G[k0:k1]); rm = max(rm, float(d.max())); rc += int((d > 1).sum())
            ff.stdin.write((y[k0:k1] * G[k0:k1]).astype(np.float32).tobytes())
        ff.stdin.close(); assert ff.wait() == 0
        z = pcm(o, tmp); e2 = env(z); y2 = [lk(e2, s[0], s[1]) for s in seg]
        # vaqt siljimagani: 3 joyda korrelyatsiya
        sh = []
        for t0 in (seg[0][0] + .3, seg[len(seg) // 2][0], seg[-1][0]):
            i = int(t0 * SR); X = np.asarray(x[i:i + SR], np.float64); X = X[:max(0, min(len(X), len(z) - i - 1500))]
            if i < 1500: X = X[1500:]; i += 1500
            sh.append(max((float(np.dot(X, z[i + d:i + d + len(X)])), d) for d in range(-1200, 1201, 6))[1] / 48)
        b = open(o, 'rb').read(); yangi = '%s%d-%s.mp3' % (tr, n, hashlib.md5(b).hexdigest()[:8])
        r.update(yangi_f=yangi, yangi=[min(y2), max(y2)], sh=max(map(abs, sh)), dl=len(z) / SR - len(x) / SR, lim=rm, limf=rc / len(x) * 100, kb=[os.path.getsize(f) // 1024, len(b) // 1024], g=[min(g), max(g)])
        open(yangi, 'wb').write(b)
        return r

def almashtir(M):
    """Havolalar: sahifalar (NN, ruNN), tinglash.html, data/darslar.json, listen/uztNN.json."""
    rx = re.compile('|'.join(map(re.escape, M))); k = 0
    for p in glob.glob('[0-9]*.html') + glob.glob('ru[0-9]*.html') + ['tinglash.html', 'data/darslar.json'] + glob.glob('src/build/scratchpad/listen/uzt*.json'):
        s = open(p, encoding='utf-8', newline='').read(); s2 = rx.sub(lambda m: M[m.group(0)], s)
        if s2 != s: open(p, 'w', encoding='utf-8', newline='').write(s2); k += 1
    for f in M: os.remove(f)
    return k

if __name__ == '__main__':
    A = sys.argv[1:]; faqat = '--tekshir' in A; N = [int(a) for a in A if a.isdigit()]
    if not A: sys.exit(__doc__)
    R = royxat(); J = [(k, v, faqat) for k, v in sorted(R.items()) if not N or k[1] in N]; M = {}; X = 0
    from multiprocessing import Pool
    with Pool(2) as P:
        for r in P.imap_unordered(ish, J):
            s = '%s%-3d %3d bo\'lak, notekis %3d  %.1f…%.1f' % (r['tr'], r['n'], r['seg'], r['yom'], *r['eski'])
            if 'yangi' in r:
                M[r['f']] = r['yangi_f']; s += ' -> %.1f…%.1f | siljish %.1f ms, uzunlik %+.2f | kuch %.0f…%+.0f, cheklagich %.1f dB (%.1f%%) | %d -> %d KB' % (*r['yangi'], r['sh'], r['dl'], *r['g'], r['lim'], r['limf'], *r['kb'])
            elif r['yom']: X += 1
            print(s + ('  vaqtsiz nutq: %s' % r['vaqtsiz'] if r['vaqtsiz'] else ''), flush=True)
    if M: print(len(M), 'audio almashdi;', almashtir({a: b for a, b in M.items() if a != b}), 'faylda havola yangilandi')
    if faqat: print('notekis audio: %d' % X); sys.exit(1 if X else 0)
