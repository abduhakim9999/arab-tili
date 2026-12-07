# -*- coding: utf-8 -*-
"""Eshitish «Синхрон» yo'lagi (07.12.2026; docs/texnik/05-eshitish.md «Синхрон», docs/texnik/26-tarjima-korinish.md).
Har gap arabcha tartibda bo'lak-bo'lak: arabcha bo'lak (dars ovozidan, TM so'z vaqtlari bo'yicha qirqiladi — bepul)
→ 0,5 s → o'zbekcha bo'lak (ElevenLabs, sNN/L-k.mp3) → keyingi bo'lak. «Синхрон»i yo'q gap (bitta bo'lak) va bosh qism —
Матн yo'lagidan (lNN) o'zgarmay olinadi.
  python3 -I src/build/scratchpad/listen/mksx.py 98     → sNN-xxxxxxxx.mp3, tinglash.html LIST[n].s (f, m, l)
Manba: src/build/sinxron/N.json («sx»), N.html (D, TM, dars ovozi), tinglash.html (Матн yo'lagi)."""
import os, sys, json, re, hashlib, glob
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_t import run, dur, lufs, cut, sil, concat, SR
R = os.path.abspath(os.path.join(HERE, '../../../..')); os.chdir(R)
N = int(sys.argv[1])
TGT = -18.0
UZF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
       'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25,areverse,atempo=0.95')
G_AU, G_BO, G_GAP = 0.5, 0.9, 1.0          # arabcha→o'zbekcha, bo'lak→bo'lak, gap→gap
T = '/tmp/mksx%d' % N; os.makedirs(T, exist_ok=True)
dec = json.JSONDecoder()
pg = open('%d.html' % N, encoding='utf-8').read()
TM = dec.raw_decode(pg, pg.find('TM=[') + 3)[0]
D = re.findall(r'\["([^"]*)",`([^`]*)`\]', re.search(r'var D=\[\n(.*?)\n\];', pg, re.S).group(1))
AU = re.search(r'<audio[^>]*src="(a%d-[0-9a-f]+\.mp3)"' % N, pg).group(1)
SX = json.load(open('src/build/sinxron/%d.json' % N, encoding='utf-8'))['sx']
tg = open('tinglash.html', encoding='utf-8').read()
i0 = tg.find('var LIST=') + 9; L, e0 = dec.raw_decode(tg, i0)
O = [x for x in L if x['n'] == N][0]
W = {}
for t in TM: W[(t[0], t[1])] = t


def soz(li, j):
    f = D[li][1].split('/')[j].split('|')[0].split('~')
    return f[0] + (f[1] if len(f) > 1 and not re.match(r'^\(', f[1]) else '')


def korinish(s):                                   # ekranda: {…} belgisi olinadi, [ ] va ( ) qoladi
    return re.sub(r'[{}]', '', s).strip()


main = T + '/main.wav'; run(['ffmpeg', '-v', 'error', '-y', '-i', O['f'], '-ar', str(SR), '-ac', '1', main])
au = T + '/au.wav'; run(['ffmpeg', '-v', 'error', '-y', '-i', AU, '-ar', str(SR), '-ac', '1', au])
seg = {}
for m in O['m']:
    if m[1] in ('ar', 'uz'): seg[(m[0], m[1])] = m
first = min(m[2] for m in O['m'] if m[1] != 'h')
parts, M, Lx, t = [], [], {}, 0.0
p = T + '/h.wav'; cut(main, p, 0.0, first, fo=0.01); parts.append(p); t = dur(p)
M += [list(m) for m in O['m'] if m[1] == 'h']
k = 0
lines = sorted({m[0] for m in O['m'] if m[1] == 'ar'})
for li in lines:
    sp = O['l'][str(li)][2] if str(li) in O['l'] else ''
    if str(li) not in SX:                          # bitta bo'lak — Матн yo'lagidan
        for kind in ('ar', 'uz'):
            if (li, kind) not in seg: continue
            m = seg[(li, kind)]; k += 1; p = T + '/p%03d.wav' % k
            cut(main, p, m[2], m[3], fi=0.005, fo=0.02); d = dur(p)
            parts.append(p); M.append([str(li), kind, round(t, 2), round(t + d, 2)]); t += d
            g = G_AU if kind == 'ar' else G_GAP
            k += 1; parts.append(sil(T + '/p%03d.wav' % k, g)); t += g
        Lx[str(li)] = O['l'][str(li)]
        continue
    bl = SX[str(li)]
    ws = [w for b in bl for w in b[0]]
    a0, b0 = W[(li, ws[0])][2], W[(li, ws[-1])][3]
    sp_w = T + '/s%02d.wav' % li; cut(au, sp_w, a0, b0); gain = TGT - lufs(sp_w)
    for n, b in enumerate(bl):
        key = '%d-%d' % (li, n)
        w0, w1 = b[0][0], b[0][-1]
        a = W[(li, w0)][2] - 0.05
        if n + 1 < len(bl):
            nx = W[(li, bl[n + 1][0][0])][2]
            e = min(W[(li, w1)][4] + 0.08, nx - 0.01)
        else:
            e = W[(li, w1)][3] + 0.12
        k += 1; p = T + '/p%03d.wav' % k; cut(au, p, max(0, a), e, gain=gain); d = dur(p)
        parts.append(p); M.append([key, 'ar', round(t, 2), round(t + d, 2)]); t += d
        k += 1; parts.append(sil(T + '/p%03d.wav' % k, G_AU)); t += G_AU
        src = HERE + '/s%d/%s.mp3' % (N, key)
        q = T + '/u%s.p.wav' % key
        run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', UZF, '-ar', str(SR), '-ac', '1', q])
        k += 1; p = T + '/p%03d.wav' % k; cut(q, p, gain=TGT - lufs(q)); d = dur(p)
        parts.append(p); M.append([key, 'uz', round(t, 2), round(t + d, 2)]); t += d
        g = G_BO if n + 1 < len(bl) else G_GAP
        k += 1; parts.append(sil(T + '/p%03d.wav' % k, g)); t += g
        Lx[key] = [' '.join(soz(li, j) for j in b[0]), korinish(b[1]), sp if n == 0 else '']
out = T + '/s.mp3'; concat(parts, out)
h8 = hashlib.md5(open(out, 'rb').read()).hexdigest()[:8]
nf = 's%d-%s.mp3' % (N, h8)
for f in glob.glob('s%d-*.mp3' % N):
    if f != nf: os.remove(f)
import shutil; shutil.copy(out, nf)
O['s'] = {'f': nf, 'm': M, 'l': Lx}
tg = tg[:i0] + json.dumps(L, ensure_ascii=False) + tg[e0:]
open('tinglash.html', 'w', encoding='utf-8').write(tg)
print(nf, 'davomi', round(dur(nf), 1), 's;', len([m for m in M if m[1] == 'ar']), 'arabcha bo\'lak; hisob', round(t, 1))
