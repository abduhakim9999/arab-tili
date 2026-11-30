# -*- coding: utf-8 -*-
# 2–5-darslar Eshitish Матни (29.11.2026; mk0607.py qolipi; ishlatish: python3 mk0205.py 2). 1-kitob 1-bob ichidagi darslar — bob nomi aytilmaydi.
# Bosh qism bo'laklab, ekranda yozuvi bilan: bismillah | dars raqami (ar + 0.5 s + uz bN/HNuz). Ikkalasining arabchasi — dars audiosining
# o'zidan (sahifadagi HDR: bismillah 0–s0, raqam s0–e; ваҳда yo'q), keyin mavzu «حِوَارٌ» (arabchasi dars audiosidan) + «Suhbat.» (u01/g/g0), gaplar.
# O'zbekcha — Davronbek (atempo 0.95, EQ yo'q); bir xil gap oldingi darsda bo'lsa — o'sha klip (u01/g/g1, g2, g5–g7; 3-dars u08 → 4, 5-darslarda).
# Qavsli variantdan bittasi (arabchaga mosi): «сенинг (сизнинг)» → sening (كِ), «қаердансан(сиз)» → qayerdansan (أَنْتَ/أَنْتِ),
# «(ёки укам)», «(ёки. фуқаролигинг(из) қаер)» — aytilmaydi.
# Gap chegarasi — line_bounds() (0-qator ham), Scribe (align/out/cNN.scribe.json — butun aNN fayli, sarlavha so'zlari tashlanadi) bilan check_bounds().
import os, sys, json, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_t import *
R = '/home/claude/arab-tili'; S = os.path.dirname(HERE)
N = int(sys.argv[1]); T = HERE + '/tmp%02d' % N; os.makedirs(T, exist_ok=True)
AUD = R + '/' + [f for f in os.listdir(R) if re.match(r'a%d-[0-9a-f]{8}\.mp3$' % N, f)][0]
TGT = -18.0
page = open(R + '/%d.html' % N, encoding='utf-8').read()
TM = json.JSONDecoder().raw_decode(page[page.find('TM=[[') + 3:])[0]
HD = json.JSONDecoder().raw_decode(page[page.find('HDR={') + 4:])[0]
seg = {}
for li, wi, a, t3, b in TM:
    x = seg.setdefault(li, [a, b]); x[0] = min(x[0], a); x[1] = max(x[1], b)
lis = sorted(k for k in seg if k)
os.chdir(S + '/d%02d' % N)
exec(open('../d71/data71.py', encoding='utf-8').read()); exec(open('data%02d.py' % N, encoding='utf-8').read())
os.chdir(HERE)
UZF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
       'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25,areverse,atempo=0.95')
def uzp(src, dst):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', UZF, '-ar', str(SR), '-ac', '1', dst + '.p.wav'])
    return cut(dst + '.p.wav', dst, gain=TGT - lufs(dst + '.p.wav'))
U = HERE + '/u%02d' % N
uz = {li: uzp(U + '/u%02d.mp3' % li, T + '/u%02d.wav' % li) for li in [0] + lis}
g_ar = TGT - lufs(AUD)
s1, s2 = sil(T + '/s1.wav', 0.6), sil(T + '/s2.wav', 1.0)
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', AUD, '-af', 'silencedetect=noise=-36dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
SIL = list(zip([float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
CUT = line_bounds(seg, SIL)   # 0-qator (mavzu) ham — uzt96.py R0
SC = [w for w in json.load(open(R + '/align/out/c%02d.scribe.json' % N))['words'] if w.get('type', 'word') == 'word']
SC = [w for w in SC if w['start'] >= seg[1][0] - 0.3]   # bismillah, dars raqami, mavzu so'zlari tashlanadi
pos = [(li, wi) for li, wi, *_ in TM if li != 0]
assert len(SC) == len(pos), (len(SC), len(pos))
def clamp(s, e):
    for x, y in SIL:
        if s + 0.1 < x < e and y >= e - 0.05: return x
    return e
check_bounds(CUT, [(li, w['start'], clamp(w['start'], w['end'])) for (li, wi), w in zip(pos, SC)])
print("bo'laklar tekshirildi: hammasi to'g'ri")
VB, VE = HD['s0'], HD['e']; assert VE < CUT[0][0], (VE, CUT[0])
s05, s08 = sil(T + '/s05.wav', 0.5), sil(T + '/s08.wav', 0.8)
hb_ = cut(AUD, T + '/hb_.wav', 0, VB, g_ar); hd = cut(AUD, T + '/hd.wav', VB, VE, g_ar)
hru = uzp(HERE + '/b%d/H%duz.mp3' % (N, N), T + '/hr.wav')
row = HD['rows'][-1]
HEAD = [(hb_, ('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', '')), (s08, None), (hd, (row['a'], row['u'])), (s05, 'x'), (hru, 'x')]
items = [(f, ('h', ht) if ht and ht != 'x' else ('hx' if ht == 'x' else None), 0) for f, ht in HEAD] + [(s1, None, 0)]
for li in [0] + lis:
    a0, b0 = CUT[li]
    items += [(cut(AUD, T + '/a%02d.wav' % li, a0, b0, g_ar), 'ar', li), (s1, None, 0), (uz[li], 'uz', li), (s2, None, 0)]
parts, M, t = [], [], 0.0
for f, kind, idx in items:
    d = dur(f); parts.append(f)
    if isinstance(kind, tuple): M.append([0, 'h', round(t, 2), round(t + d, 2), kind[1][0], kind[1][1]])
    elif kind == 'hx': M[-1][3] = round(t + d, 2)
    elif kind: M.append([idx, kind, round(t, 2), round(t + d, 2)])
    t += d
concat(parts, HERE + '/l%d.mp3' % N)
concat([f for f, _ in HEAD], T + '/hh.mp3'); cut(T + '/hh.mp3', T + '/hh.wav')   # Луғат/Таркиб yo'lagi uchun bosh qism
LN = {}
for li in [0] + lis:
    sp, ws, tr = L[li]
    LN[li] = [' '.join(w['v'] + w['pu'] for w in ws), re.sub(r'\s+', ' ', ' '.join(c[0] for c in tr)).strip(), sp]
json.dump({'m': M, 'l': LN}, open(HERE + '/l%d.json' % N, 'w'), ensure_ascii=False)
print('l%d' % N, round(t, 1), len(M), {k: [round(x, 2) for x in v] for k, v in CUT.items()})
