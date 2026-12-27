#!/usr/bin/env python3
"""Таркиб ovozini sahifaga moslash — so'z qo'shilganda yoki olinganda (27.12.2026; 8, 93, 98-darslar: matn audio bo'yicha tuzatildi).
tk_almash.py bo'lakni faqat almashtiradi; bu — sahifadagi bo'laklar ro'yxatini (tkbuild.py) ovozdagisi bilan arabcha matni bo'yicha solishtiradi:
bir xil bo'laklar eski mp3 kadrlari bilan qoladi (qayta siqilmaydi), yangi yoki o'zgargani Hamed ovozida yasaladi (bepul), ortiqchasi tushadi,
kalitlar (qator-so'z) va vaqtlar tinglash.html da yangilanadi.
    python3 src/build/tk_ulash.py 8 [--dry]                 RATE=+0% CLR=0 python3 src/build/tk_ulash.py 93
Talab: edge-tts, ffmpeg. Keyin: tk_mos.py NN."""
import sys, difflib
DRY = '--dry' in sys.argv; sys.argv = [sys.argv[0], sys.argv[1]]
SRC = open('src/build/tk_almash.py', encoding='utf-8').read().split("jobs = sorted(")[0]
exec(compile(SRC, 'tk_almash', 'exec'))
LL0 = T['l']; new = G['chunks']; bosh = [m for m in M if m[1] != 'ar']
A = [(m[0], LL0[m[0]][0]) for m in ar]; B = [(c['key'], c['sa']) for c in new]
rawf = lambda t: int(round((t + DELAY) / FR))
out = []; NM = []; yn = []; k0 = rawf(ar[0][2] - MARG)
out += [src[p:p + n] for p, n in body[:k0]]
for op, i, j, k, l in difflib.SequenceMatcher(None, [x[1] for x in A], [x[1] for x in B], autojunk=False).get_opcodes():
    if op == 'equal':
        a, b = rawf(ar[i][2] - MARG), (rawf(ar[j][2] - MARG) if j < len(ar) else len(body)); sh = (len(out) - a) * FR
        out += [src[p:p + n] for p, n in body[a:b]]
        NM += [[B[k + z][0], 'ar', round(ar[i + z][2] + sh, 2), round(ar[i + z][3] + sh, 2)] for z in range(j - i)]
        continue
    print(op, 'eski', [x[0] for x in A[i:j]], '-> yangi', [x[0] for x in B[k:l]])
    for c in new[k:l]:
        yn.append(c['key'])
        if DRY: continue
        a = os.path.join(TMP, re.sub(r'\W', '_', c['key'])); d = ovoz(c['clips'], a)
        run('ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(MARG), '-i', 'anullsrc=r=24000:cl=mono', '-i', a + '.wav', '-f', 'lavfi', '-t', '1.5', '-i', 'anullsrc=r=24000:cl=mono',
            '-filter_complex', '[0:a][1:a][2:a]concat=n=3:v=0:a=1[o]', '-map', '[o]', '-ar', '24000', '-ac', '1', '-b:a', BIT, a + '.seg.mp3')
        sb = open(a + '.seg.mp3', 'rb').read(); sf = frames(sb); sf = sf[1:] if info(sb, sf[0]) > 0 else sf
        t = len(out) * FR + MARG - DELAY * 0; sf = sf[:int(round((MARG + d + c['gap'] - MARG + DELAY) / FR))]
        NM.append([c['key'], 'ar', round(t, 2), round(t + d, 2)]); out += [sb[p:p + n] for p, n in sf]
if DRY: sys.exit()
M = bosh + NM; KEYS = [c['key'] for c in new]; YANGI = []; crcok = None; shift = len(out) - len(body)
exec(compile(open('src/build/tk_almash.py', encoding='utf-8').read().split("# Info kadri: kadr soni, bayt, musiqa uzunligi, CRC\n")[1].replace("LL = dict(T['l'])", 'LL = {}'), 'tk_almash2', 'exec'))
print('yangi ovoz:', len(yn), yn)
