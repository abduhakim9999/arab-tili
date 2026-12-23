#!/usr/bin/env python3
"""Таркиб ovozida (tNN-….mp3) faqat ayrim bo'laklarni almashtirish — qolgan ovozga tegilmaydi (23.12.2026; foydalanuvchi: «Tuzat» —
mahzuf so'z oldidagi ortiqcha «أَوْ»). Butun ovoz qayta yasalmaydi va qayta siqilmaydi: mp3 kadrlari jimlik ichida kesib-ulanadi,
tinglash.html dagi vaqtlar (LIST[NN].t.m) suriladi.
    python3 src/build/tk_almash.py 17 2j4.0 4j2.0 …      (repo ildizidan; kalit — `tkbuild.py NN --dry` dagi birinchi ustun)
    RATE=+0% CLR=0 python3 src/build/tk_almash.py 93 …   (93 — tezlik oddiy; sukut -10%, CLR=1)
Matn — tkbuild.py dagi hozirgi qoida bilan (speak). Talab: edge-tts, ffmpeg."""
import sys, os, re, json, io, asyncio, subprocess, hashlib, tempfile, contextlib, struct
N, KEYS = sys.argv[1], sys.argv[2:]
RATE = os.environ.get('RATE', '-10%'); CLR = os.environ.get('CLR', '1') == '1'
G = {}; sv = sys.argv; sys.argv = ['tkbuild.py', N]
with contextlib.redirect_stdout(io.StringIO()):
    exec(compile(open('src/build/tkbuild.py', encoding='utf-8').read().split('# SU=1:')[0], 'tkbuild', 'exec'), G)
sys.argv = sv
L, ting, oi, oend = G['L'], G['ting'], G['oi'], G['oend']
CH = {c['key']: c for c in G['chunks']}; T = L['t']
TMP = tempfile.mkdtemp(prefix='tka')
FR = 576 / 24000.0; MARG = 0.25; DELAY = 1105 / 24000.0
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.1,areverse'
if CLR: TRIM += ',highpass=f=90,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=3,equalizer=f=6000:t=q:w=1:g=1.5'
def run(*a): subprocess.run(list(a), check=True)
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def frames(b):
    """MPEG-2 Layer III 24 kHz kadrlari: (bayt boshi, uzunligi)."""
    BR = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]
    p = 0
    if b[:3] == b'ID3': p = 10 + ((b[6] & 127) << 21 | (b[7] & 127) << 14 | (b[8] & 127) << 7 | (b[9] & 127))
    o = []
    while p + 4 <= len(b):
        h = struct.unpack('>I', b[p:p + 4])[0]
        if h >> 21 != 0x7FF: break
        assert (h >> 19) & 3 == 2 and (h >> 17) & 3 == 1 and (h >> 10) & 3 == 1, 'MPEG-2 L3 24 kHz emas'
        ln = 72 * BR[(h >> 12) & 15] * 1000 // 24000 + ((h >> 9) & 1); o.append((p, ln)); p += ln
    return o
def info(b, f): i = b.find(b'Info', f[0], f[0] + 40); return i if i >= 0 else b.find(b'Xing', f[0], f[0] + 40)
def crc16(d):
    c = 0
    for x in d:
        c ^= x
        for _ in range(8): c = (c >> 1) ^ 0xA001 if c & 1 else c >> 1
    return c
async def syn(t, f):
    import edge_tts
    for _ in range(5):
        try: await edge_tts.Communicate(t, G['VOICE'], rate=RATE).save(f); return
        except Exception as e: err = e; await asyncio.sleep(2)
    raise err
src = open(T['f'], 'rb').read(); F = frames(src)
ih = info(src, F[0]); assert ih > 0, 'Info kadri yo\'q'
body = F[1:]                                   # 0-kadr — Info (dekoder tashlaydi)
M = [list(m) for m in T['m']]; ar = [m for m in M if m[1] == 'ar']
jobs = sorted(((m[2], m[3], m) for m in ar if m[0] in KEYS), key=lambda x: x[0]); assert len(jobs) == len(KEYS), 'kalit topilmadi'
out, prev, shift, nm = [], 0, 0, {}
rawf = lambda t: int(round((t + DELAY) / FR))   # kontent vaqti -> kadr
for st, en, m in jobs:
    c = CH[m[0]]; assert len(c['clips']) == 1
    a = os.path.join(TMP, re.sub(r'\W', '_', m[0]))
    asyncio.run(syn(c['clips'][0][0], a + '.mp3'))
    run('ffmpeg', '-v', 'error', '-y', '-i', a + '.mp3', '-af', TRIM, '-ar', '24000', '-ac', '1', a + '.wav')
    d = dur(a + '.wav')
    run('ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-t', str(MARG), '-i', 'anullsrc=r=24000:cl=mono', '-i', a + '.wav', '-f', 'lavfi', '-t', '0.5', '-i', 'anullsrc=r=24000:cl=mono',
        '-filter_complex', '[0:a][1:a][2:a]concat=n=3:v=0:a=1[o]', '-map', '[o]', '-ar', '24000', '-ac', '1', '-b:a', '32k', a + '.seg.mp3')
    sb = open(a + '.seg.mp3', 'rb').read(); sf = frames(sb); sf = sf[1:] if info(sb, sf[0]) > 0 else sf
    k1, k2 = rawf(st - MARG), rawf(en + MARG)
    need = int(round((MARG + d + MARG + DELAY) / FR)); sf = sf[:need]
    out += [src[p:p + n] for p, n in body[prev:k1]] + [sb[p:p + n] for p, n in sf]
    pos = k1 + shift                            # yangi oqimdagi kadr
    nm[m[0]] = (pos * FR + MARG, pos * FR + MARG + d)
    prev = k2; shift += len(sf) - (k2 - k1); m.append(shift * FR)
out += [src[p:p + n] for p, n in body[prev:]]
# vaqtlar
cur = 0.0
for m in M:
    if len(m) > 4 and m[1] == 'ar' and m[0] in nm:
        cur = m.pop(); m[2], m[3] = round(nm[m[0]][0], 2), round(nm[m[0]][1], 2)
    elif m[1] == 'ar': m[2], m[3] = round(m[2] + cur, 2), round(m[3] + cur, 2)
# Info kadri: kadr soni, bayt, musiqa uzunligi, CRC
hd = bytearray(src[F[0][0]:F[0][0] + F[0][1]]); hd0 = bytes(hd); i = ih - F[0][0]; size = len(hd) + sum(map(len, out))
fl = struct.unpack('>I', hd[i + 4:i + 8])[0]; q = i + 8
if fl & 1: hd[q:q + 4] = struct.pack('>I', len(out)); q += 4
if fl & 2: hd[q:q + 4] = struct.pack('>I', size); q += 4
if fl & 4: q += 100
if fl & 8: q += 4
e = q + 34                                       # LAME CRC (ffmpeg: birinchi 190 bayt, CRC o'rni nol)
def crc(h): z = bytearray(h[:190]); z[e:e + 2] = b'\0\0'; return crc16(bytes(z))
crcok = len(hd) >= 190 and struct.unpack('>H', bytes(hd0[e:e + 2]))[0] == crc(hd0)
if len(hd) >= e + 2:
    hd[q + 28:q + 32] = struct.pack('>I', size)
    if crcok: hd[e:e + 2] = struct.pack('>H', crc(hd))
new = src[:F[0][0]] + bytes(hd) + b''.join(out)
name = 't%s-%s.mp3' % (N, hashlib.md5(new).hexdigest()[:8])
os.remove(T['f'])
open(name, 'wb').write(new)
L['t'] = dict(T, f=name, m=M)
open('tinglash.html', 'w', encoding='utf-8').write(ting[:oi] + json.dumps(L, ensure_ascii=False) + ting[oend:])
print(N, T['f'], '->', name, '| bo\'lak', len(KEYS), '| siljish %.2f s' % (shift * FR), '| CRC', crcok)
