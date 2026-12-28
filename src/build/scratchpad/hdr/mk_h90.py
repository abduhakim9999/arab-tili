# 90-dars bob nomi «…: الْمِهَنُ» — «ن» dan keyingi ortiqcha tovush («mihana» bo'lib eshitilardi) kesildi, pulsiz (28.12.2026; foydalanuvchi: «Bunday xatolar bo'lmasin»).
# Ishlatish (repo ildizidan): python3 src/build/scratchpad/hdr/mk_h90.py. Manbalarda ham (hdr/h90, h91 — bob va 91 raqami, listen/l90), qayta yig'ilganda qaytib chiqmasin. Vaqtlar siljimaydi.
import sys, glob
sys.path.insert(0, 'src/build/scratchpad/hdr'); import mk_h3 as K
import numpy as np
from scipy.signal import correlate
g = lambda p: glob.glob(p + '-????????.mp3')[0]; M = {}
def joy(ref, a, b, f, lo, hi):
    """ref[a:b] ovozi f faylining qayerida — siljish, s."""
    r = K.dec(ref, 16000)[int(a * 16000):int(b * 16000)]; x = K.dec(f, 16000)[int(lo * 16000):int(hi * 16000)]
    q = correlate(x, r, 'valid', method='fft') / np.sqrt(np.convolve(x.astype(float) ** 2, np.ones(len(r)), 'valid') * float((r ** 2).sum()) + 1e-3); i = int(q.argmax()); assert q[i] > .95, (f, q[i])
    return lo + i / 16000 - a
A90 = g('a90'); KES = 5.80
if __name__ == '__main__':
    J = [(p, joy(A90, 4.8, 5.78, p, 4.2, 7.0)) for p in (g('l90'), g('t90'), K.S + '/hdr/h90.mp3', K.S + '/hdr/h91.mp3', K.S + '/listen/l90.mp3')]
    d91 = joy(g('a91'), 4.0, 5.75, K.S + '/hdr/h91.mp3', 6.4, 9.6)
    for p, d in [(A90, 0.0)] + J:
        N = K.almash(p, KES + d - .1, KES + d + .42, 0, kes=KES + d)
        if '/' in p: open(p, 'wb').write(N)
        else: K.yoz(M, p, N)
    p = K.S + '/hdr/h91.mp3'; N = K.almash(p, 5.72 + d91, min(6.4 + d91, K.dec(p, 16000).size / 16000 - .1), 0, kes=5.82 + d91); open(p, 'wb').write(N)
    print({k: round(v, 3) for k, v in J}, round(d91, 3)); print(M, K.T.almashtir(M), 'faylda havola yangilandi')
