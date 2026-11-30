# -*- coding: utf-8 -*-
# 6, 7-darslar Eshitish Матни qayta yig'ildi (29.11.2026; mk1314.py qolipi; ishlatish: python3 mk0607.py 6).
# Nima o'zgardi (eski mk06.py / mk07.py o'rniga):
#   - bosh qism bo'laklab, ekranda yozuvi bilan: 6 — bismillah | dars (ar + 0.5 s + uz, u06/r06 — SARHAD);
#     7 — bismillah | bob (ar + 0.5 s + uz b8/B2uz — Davronbek, 8-darsdagi) | dars (ar + 0.5 s + uz b7/H7uz1 — Davronbek, alohida);
#   - mavzu (0-qator «حِوَارٌ») aytiladi: arabchasi dars audiosidan, o'zbekchasi uN/u00 «Suhbat.» (6 — SARHAD, alohida; 7 — u01/g/g0, Davronbek);
#   - qavsli variantdan bittasi: 6 — u03, u05 (SARHAD); 7 — u09, u11 (Davronbek) qayta generatsiya (eskilari «yoki …» bilan edi).
# Ovoz: 6-dars o'zbekchasi SARHAD (EQ bilan, atempo 0.9 — mk06 dagidek), 7-dars — Davronbek (EQ yo'q, atempo 0.95).
# Gap chegarasi — line_bounds() (0-qator ham), Scribe bilan check_bounds() (clamp bilan): 6 — align/out/c06.scribe.json
# (dlg06 vaqtida, siljish c06.align.json bo'yicha), 7 — align/out/c07.scribe.json (a7 butun fayl, sarlavha so'zlari tashlanadi).
import os, sys, json, re, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_t import *
R = '/home/claude/arab-tili'; S = os.path.dirname(HERE)
N = int(sys.argv[1]); T = HERE + '/tmp%02d' % N; os.makedirs(T, exist_ok=True)
AUD = R + '/' + [f for f in os.listdir(R) if re.match(r'a%d-[0-9a-f]{8}\.mp3$' % N, f)][0]
HDR = S + '/hdr/h%d.mp3' % N
TGT = -18.0
page = open(R + '/%d.html' % N, encoding='utf-8').read()
TM = json.JSONDecoder().raw_decode(page[page.find('TM=[[') + 3:])[0]
seg = {}
for li, wi, a, t3, b in TM:
    x = seg.setdefault(li, [a, b]); x[0] = min(x[0], a); x[1] = max(x[1], b)
lis = sorted(k for k in seg if k)
os.chdir(S + '/d%02d' % N)
exec(open('../d71/data71.py', encoding='utf-8').read()); exec(open('data%02d.py' % N, encoding='utf-8').read())
os.chdir(HERE)
if N == 6:
    UZF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
           'atempo=0.9,highpass=f=90,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=3,equalizer=f=6000:t=q:w=1:g=1.5,'
           'acompressor=threshold=-20dB:ratio=2.5:attack=5:release=90')
else:
    UZF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
           'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25,areverse,atempo=0.95')
def uzp(src, dst):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', UZF, '-ar', str(SR), '-ac', '1', dst + '.p.wav'])
    return cut(dst + '.p.wav', dst, gain=TGT - lufs(dst + '.p.wav'))
U = HERE + '/u%02d' % N
uz = {li: uzp(U + '/u%02d.mp3' % li, T + '/u%02d.wav' % li) for li in [0] + lis}
g_ar, g_h = TGT - lufs(AUD), TGT - lufs(HDR)
s1, s2 = sil(T + '/s1.wav', 0.6), sil(T + '/s2.wav', 1.0)
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', AUD, '-af', 'silencedetect=noise=-36dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
SIL = list(zip([float(x) for x in re.findall(r'silence_start: (-?[\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
CUT = line_bounds(seg, SIL)   # 0-qator (mavzu) ham — uzt96.py da ham shunday (R0)
SC = [w for w in json.load(open(R + '/align/out/c%02d.scribe.json' % N))['words'] if w.get('type', 'word') == 'word']
if N == 6:
    AL = json.load(open(R + '/align/out/c06.align.json'))
    off = TM[[i for i, x in enumerate(TM) if x[0] != 0][0]][2] + 0.04 - AL[0]['start']
else:
    off = 0.0; SC = [w for w in SC if w['start'] >= seg[1][0] - 0.3]   # a7 butun: bismillah, bob, dars, mavzu so'zlari tashlanadi
pos = [(li, wi) for li, wi, *_ in TM if li != 0]
assert len(SC) == len(pos), (len(SC), len(pos))
def clamp(s, e):
    for x, y in SIL:
        if s + 0.1 < x < e and y >= e - 0.05: return x
    return e
check_bounds(CUT, [(li, w['start'] + off, clamp(w['start'] + off, w['end'] + off)) for (li, wi), w in zip(pos, SC)])
print("bo'laklar tekshirildi: hammasi to'g'ri")
VB, VA, VE = json.load(open(S + '/hdr/hcfg.json'))[str(N)]
s05, s08 = sil(T + '/s05.wav', 0.5), sil(T + '/s08.wav', 0.8)
hb_ = cut(HDR, T + '/hb_.wav', 0, VB, g_h)
B0 = ('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', '')
if N == 6:
    hd = cut(HDR, T + '/hd.wav', VB, dur(HDR), g_h)
    hru = uzp(U + '/r06.mp3', T + '/hr.wav')
    HEAD = [(hb_, B0), (s08, None), (hd, ('اَلدَّرْسُ السَّادِسُ', '6-дарс')), (s05, 'x'), (hru, 'x')]
else:
    hv = cut(HDR, T + '/hv.wav', VB, VA, g_h); hd = cut(HDR, T + '/hd.wav', VA, dur(HDR), g_h)
    hbu = uzp(HERE + '/b8/B2uz.mp3', T + '/hbu.wav'); hru = uzp(HERE + '/b7/H7uz1.mp3', T + '/hr.wav')
    HEAD = [(hb_, B0), (s08, None), (hv, ('الْوَحْدَةُ الثَّانِيَةُ: الْأُسْرَةُ', '2-боб: Оила')), (s05, 'x'), (hbu, 'x'), (s08, None),
            (hd, ('اَلدَّرْسُ السَّابِعُ', '7-дарс')), (s05, 'x'), (hru, 'x')]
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
LN = {}
for li in [0] + lis:
    sp, ws, tr = L[li]
    LN[li] = [' '.join(w['v'] + w['pu'] for w in ws), re.sub(r'\s+', ' ', ' '.join(c[0] for c in tr)).strip(), sp]
json.dump({'m': M, 'l': LN}, open(HERE + '/l%d.json' % N, 'w'), ensure_ascii=False)
print('l%d' % N, round(t, 1), len(M), {k: [round(x, 2) for x in v] for k, v in CUT.items()})
