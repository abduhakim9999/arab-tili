# 3-dars raqami ovozi qayta (28.12.2026; foydalanuvchi: «الدرس الثالي deyapti»). Sabab: mk_hnum.py oxirini -45 dB bilan kesgan — oxirgi «ث» (juda sokin
# shovqin, -40…-55 dB) sukut deb olib tashlangan, «اَلدَّرْسُ الثَّالِي» bo'lib qolgan. Yangi: Abdullah, eleven_v4, «اَلدَّرْسُ الثَّالِثْ.» → H3ar.mp3; oxiri -65 dB da.
# Ishlatish (repo ildizidan): python3 src/build/scratchpad/hdr/mk_h3.py — sahifa (aN), Эшитиш Матн/Таркиб/Луғат (l, t, v) va manbalar (hdr/h3, listen/l3, v3).
# Vaqtlar siljimaydi: yangi bo'lak eskisi o'rniga (nutq boshi — o'sha joyda), keyingi sukut ichiga sig'adi. Fayl qayta siqilmaydi: faqat shu joydagi mp3 kadrlari almashadi.
import sys, os, re, subprocess, hashlib, glob
import numpy as np
sys.path.insert(0, 'src/build'); import ovoz_teng as T
S = 'src/build/scratchpad'; KLIP = 'H3ar.mp3'; BOOST = 5.0; UNLI = 1.155   # H3ar.mp3 da oxirgi unli tugashi (spektrogrammadan), s
def dec(f, sr): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], check=True, capture_output=True).stdout, np.float32).copy()
def db(x, sr, w=.01): n = int(sr * w); return np.array([20 * np.log10(np.sqrt((x[i:i + n] ** 2).mean()) + 1e-9) for i in range(0, len(x) - n + 1, n)])
def lufs(x48): e = T.env(np.concatenate([x48, np.zeros(4800, np.float32)])); return T.lk(e, 0, len(x48) / 48000)
def klip(sr, t):
    x = dec(S + '/hdr/' + KLIP, sr); L = db(x, sr); v = np.flatnonzero(L > -65); a = np.flatnonzero(L > -45)[0]
    x = x[int(max(0, a / 100 - .02) * sr):int((v[-1] / 100 + .03) * sr)]
    k = int(round((UNLI - max(0, a / 100 - .02)) * 100)) - 1                 # shu joygacha unli, undan keyin faqat «ث»
    g = np.ones(len(x)); i0 = int((k + 1) / 100 * sr); r = int(.02 * sr); G = 10 ** (BOOST / 20)
    g[i0:i0 + r] = np.linspace(1, G, r); g[i0 + r:] = G; y = x * g
    f = int(.012 * sr); y[-f:] *= np.linspace(1, 0, f); y[:int(.003 * sr)] *= np.linspace(0, 1, int(.003 * sr))
    q = dec_arr(y, sr); y = y * 10 ** ((t - lufs(q)) / 20)
    assert np.abs(y).max() < .95, np.abs(y).max()
    return y.astype(np.float32), (k + 1) / 100
def dec_arr(y, sr):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-ar', '48000', '-f', 'f32le', '-'], input=y.astype(np.float32).tobytes(), check=True, capture_output=True)
    return np.frombuffer(p.stdout, np.float32)
BR1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]; BR2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]
def kadr(b):
    i = 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) if b[:3] == b'ID3' else 0; h = i; F = []
    while i + 4 <= len(b) and b[i] == 0xFF and b[i + 1] & 0xE0 == 0xE0:
        m1 = b[i + 1] >> 3 & 3 == 3; sr = [44100, 48000, 32000][b[i + 2] >> 2 & 3] // (1 if m1 else 2); br = (BR1 if m1 else BR2)[b[i + 2] >> 4]
        n = (144 if m1 else 72) * br * 1000 // sr + (b[i + 2] >> 1 & 1); F.append((i, i + n)); i += n
    return h, F, sr, 1152 if m1 else 576, br
def almash(f, a, b, on, kes=None):
    """[a, b] — sukutdan sukutgacha (eski raqam shu ichida), on — nutq boshi. kes — klip qo'yilmaydi, faqat shu soniyadan keyingisi so'ndiriladi. Qaytaradi: yangi baytlar."""
    B = open(f, 'rb').read(); h, F, sr, ns, br = kadr(B); x = dec(f, sr); A, Z = int(a * sr), int(b * sr); z = x.copy()
    if kes is not None: k = int(kes * sr); q = int(.02 * sr); z[k:Z] = 0; z[k - q:k] *= np.linspace(1, 0, q)
    else:
        y0, un = klip(sr, -18.0); z[A:Z] = 0; p = int((on - .02) * sr); assert p > A and p + len(y0) < Z, (p, len(y0), A, Z); z[p:p + len(y0)] = y0
    t = '/tmp/_h3e.mp3'; subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '%dk' % br, t], input=z.tobytes(), check=True)
    E = open(t, 'rb').read(); h2, F2, *_ = kadr(E); assert len(F) == len(F2), (len(F), len(F2))
    k1 = int((A + 1105) / ns) + 1; k2 = int((Z + 1105) / ns) + 1                 # +1 — birinchi kadr (Info)
    N = B[:F[k1][0]] + E[F2[k1][0]:F2[k2][0]] + B[F[k2][0]:]
    open(t, 'wb').write(N); w = dec(t, sr); assert len(w) == len(x), (len(w), len(x))
    m = np.ones(len(x), bool); m[A - 2 * ns:Z + 3 * ns] = False; d = float(np.abs(w - x)[m].max()); c = float(np.abs(w - z)[A:Z].max())
    print('%-22s %d kadr almashdi; tashqarida farq %.5f; ' % (os.path.basename(f), k2 - k1, d) + ('oxiri %.2f' % kes if kes is not None else 'nutq %.2f–%.2f, oxirgi undosh %.2f dan' % (on, on - .02 + len(y0) / sr, on - .02 + un)))
    assert d < 1e-3
    return N
def yoz(M, f, N):
    """Yangi xeshli nom; havolalar — T.almashtir(M)."""
    g = re.sub('-[0-9a-f]{8}', '-' + hashlib.md5(N).hexdigest()[:8], f); open(g, 'wb').write(N)
    if g != f: M[f] = g
if __name__ == '__main__':
    M = {}
    for tr, a, b, on in (('a', 3.25, 5.22, 3.41), ('l', 4.02, 6.12, 4.21), ('t', 4.02, 6.10, 4.21), ('v', 4.02, 6.12, 4.21)):
        f = glob.glob(tr + '3-????????.mp3')[0]; N = almash(f, a, b, on); g = '%s3-%s.mp3' % (tr, hashlib.md5(N).hexdigest()[:8]); open(g, 'wb').write(N); M[f] = g
    for f, a, b, on in (('/hdr/h3.mp3', 3.25, 5.12, 3.41), ('/listen/l3.mp3', 4.02, 6.12, 4.21), ('/listen/v3.mp3', 4.02, 6.12, 4.21)):
        N = almash(S + f, a, b, on); open(S + f, 'wb').write(N)           # manbalar — keyingi yig'ishda eskisi qaytib chiqmasin
    M = {k: v for k, v in M.items() if k != v}; print(M); print(T.almashtir(M), 'faylda havola yangilandi')
