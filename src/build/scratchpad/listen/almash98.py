# -*- coding: utf-8 -*-
"""98-dars Eshitish Матн: o'zgargan o'zbekcha gaplarni almashtirish (07.12.2026; ustoz hujjati tarjimasi — «Н3-8.1.98л.т-т-м»).
Butun faylni qayta yig'ish o'rniga (mk98.py — eski TM / hdr yo'llari) eski l98 faylidagi o'sha gapning «uz» bo'lagi yangi klip bilan
almashtiriladi (mk98 ishlovi: UZF + −18 LUFS), qolgan hamma bo'lak joyida qoladi, keyingi vaqtlar surilib boradi.
1-qadam (repo ildizidan):  python3 -I src/build/scratchpad/listen/almash98.py      → yangi lNN fayli, LIST (f, m, l), l98.json,
   NN.html UZT (o, w — o'zgarmagan qatorlar surilgan), align/in/u98-N.uz.* (o'zgargan qatorlar) + q98-N.uz.mp3 (whisper tekshiruvi)
2-qadam (align.yml natijasidan keyin):  ... almash98.py --fin   → o'zgargan qatorlar UZT.w
Faqat ba'zi qatorlar: ikkala qadamga ham  --ch 11,14,16  (07.12.2026, «Маъноси» tozalanganda).
Boshqa dars: --n 99 --ch 10 (08.12.2026; yangi klip — uNN/uXX.mp3)."""
import os, sys, json, re, subprocess, hashlib, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from build_t import run, dur, lufs, cut, concat, SR
from lat import lat
R = os.path.abspath(os.path.join(HERE, '../../../..')); os.chdir(R)
N = 98
CH = [2, 3, 6, 7, 11, 12, 13, 14, 15, 16, 17, 18]
if '--n' in sys.argv:                               # 08.12.2026: boshqa dars (99: --n 99 --ch 10)
    N = int(sys.argv[sys.argv.index('--n') + 1])
if '--ch' in sys.argv:                              # 07.12.2026: faqat shu qatorlar (masalan --ch 11,14,16 — «Маъноси» tozalanganda)
    CH = [int(x) for x in sys.argv[sys.argv.index('--ch') + 1].split(',')]
TGT = -18.0
UZF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
       'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.25,areverse,atempo=0.95')
T = '/tmp/almash%d' % N; os.makedirs(T, exist_ok=True)
dec = json.JSONDecoder()
pg = open('%d.html' % N, encoding='utf-8').read()
TR = dec.raw_decode(pg, pg.find('var TR=') + 7)[0]
def uztxt(li): return re.sub(r'\s+', ' ', ' '.join(c[0] for c in TR[li])).strip()
def soz(li): return re.sub(r'\s*\([^)]*\)', '', uztxt(li))          # ovozda aytiladigani (qavssiz)

tg = open('tinglash.html', encoding='utf-8').read()
i0 = tg.find('var LIST=') + 9; L, e0 = dec.raw_decode(tg, i0)
O = [x for x in L if x['n'] == N][0]

if '--fin' not in sys.argv:
    old = O['f']; ow = T + '/old.wav'
    run(['ffmpeg', '-v', 'error', '-y', '-i', old, '-ar', str(SR), '-ac', '1', ow])
    D = dur(ow)
    parts, prev, k = [], 0.0, 0
    NEW = {}
    for li in CH:
        src = HERE + '/u%d/u%02d.mp3' % (N, li)
        p = T + '/u%02d.p.wav' % li
        run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', UZF, '-ar', str(SR), '-ac', '1', p])
        NEW[li] = cut(p, T + '/u%02d.wav' % li, gain=TGT - lufs(p))
    seg = {m[0]: m for m in O['m'] if m[1] == 'uz'}
    for li in CH:
        a, b = seg[li][2], seg[li][3]
        pc = T + '/p%02d.wav' % k; k += 1
        run(['ffmpeg', '-v', 'error', '-y', '-i', ow, '-af', 'atrim=start=%.3f:end=%.3f,asetpts=PTS-STARTPTS' % (prev, a), pc])
        parts += [pc, NEW[li]]; prev = b
    pc = T + '/p%02d.wav' % k
    run(['ffmpeg', '-v', 'error', '-y', '-i', ow, '-af', 'atrim=start=%.3f,asetpts=PTS-STARTPTS' % prev, pc]); parts.append(pc)
    out = T + '/l%d.mp3' % N; concat(parts, out)
    # yangi vaqtlar
    sh, M = 0.0, []
    for m in O['m']:
        y = list(m)
        if m[1] == 'uz' and m[0] in CH:
            d = dur(NEW[m[0]]); y[2] = round(m[2] + sh, 2); y[3] = round(m[2] + sh + d, 2); sh += d - (m[3] - m[2])
        elif sh:                                   # 08.12.2026: faqat almashgan bo'lakdan keyingilari suriladi (avval «> 15 s» — 98 da 2-qator boshda edi)
            y[2] = round(m[2] + sh, 2); y[3] = round(m[3] + sh, 2)
        M.append(y)
    print('farq', round(sh, 2), 's; eski', round(D, 2), 'yangi', round(dur(out), 2))
    assert abs(dur(out) - (D + sh)) < 0.15, (dur(out), D + sh)
    h8 = hashlib.md5(open(out, 'rb').read()).hexdigest()[:8]
    nf = 'l%d-%s.mp3' % (N, h8); shutil.copy(out, nf); os.remove(old); shutil.copy(out, HERE + '/l%d.mp3' % N)
    SH = {}                                            # qator → «uz» bo'lagi surilishi (eski → yangi)
    for m0, m1 in zip(O['m'], M):
        if m0[1] in ('ar', 'uz'): SH[(m0[0], m0[1])] = round(m1[2] - m0[2], 3)
    O['f'] = nf; O['m'] = M
    for li in CH: O['l'][str(li)][1] = uztxt(li)
    tg = tg[:i0] + json.dumps(L, ensure_ascii=False) + tg[e0:]
    open('tinglash.html', 'w', encoding='utf-8').write(tg)
    J = json.load(open(HERE + '/l%d.json' % N, encoding='utf-8'))
    J['m'] = [x for x in M]; J['l'] = {k_: v for k_, v in O['l'].items()}
    json.dump(J, open(HERE + '/l%d.json' % N, 'w'), ensure_ascii=False)
    # UZT
    m = re.search(r'UZT\s*=\s*', pg); U, ue = dec.raw_decode(pg, m.end())
    U['f'] = nf
    U['o'] = {r: round(v + SH[(int(r), 'ar')], 3) for r, v in U['o'].items()}
    U['w'] = {r: [[round(a + SH[(int(r), 'uz')], 2) for a in v[0]], round(v[1] + SH[(int(r), 'uz')], 2)]
              for r, v in U['w'].items() if int(r) not in CH}
    pg = pg[:m.end()] + json.dumps(U, ensure_ascii=False) + pg[ue:]
    open('%d.html' % N, 'w', encoding='utf-8').write(pg)
    json.dump(U, open(HERE + '/uzt%d.json' % N, 'w'), ensure_ascii=False)
    # align/in — o'zgargan qatorlar (ctc moslash) va whisper tekshiruvi (q98-…, matnsiz)
    off = json.load(open('align/in/u%d.off.json' % N))
    for mm in M:
        if mm[1] != 'uz': continue
        li, a, b = mm[0], mm[2], mm[3]; off[str(li)] = a
        if li not in CH: continue
        for nm in ('u', 'q'):
            run(['ffmpeg', '-v', 'error', '-y', '-i', nf, '-ss', str(a), '-to', str(b), '-c:a', 'libmp3lame', '-q:a', '3', 'align/in/%s%d-%d.uz.mp3' % (nm, N, li)])
        open('align/in/u%d-%d.uz.txt' % (N, li), 'w').write(lat(soz(li)) + '\n')
        for f in ('align/out/u%d-%d.uz.align.json' % (N, li),):
            if os.path.exists(f): os.remove(f)
    json.dump(off, open('align/in/u%d.off.json' % N, 'w'))
    print('yangi fayl', nf, '| align/in:', len(CH), 'qator')
else:
    m = re.search(r'UZT\s*=\s*', pg); U, ue = dec.raw_decode(pg, m.end())
    seg = {mm[0]: mm for mm in O['m'] if mm[1] == 'uz'}
    for li in CH:
        ws = json.load(open('align/out/u%d-%d.uz.align.json' % (N, li)))
        pt = soz(li).split(); assert len(ws) == len(pt), (li, len(ws), len(pt), [w['text'] for w in ws])
        a = seg[li][2]
        U['w'][str(li)] = [[round(a + x['start'], 2) for x in ws], round(a + ws[-1]['end'], 2)]
    U['w'] = {k: U['w'][k] for k in sorted(U['w'], key=int)}
    pg = pg[:m.end()] + json.dumps(U, ensure_ascii=False) + pg[ue:]
    open('%d.html' % N, 'w', encoding='utf-8').write(pg)
    json.dump(U, open(HERE + '/uzt%d.json' % N, 'w'), ensure_ascii=False)
    print('UZT.w', len(U['w']))
