#!/usr/bin/env python3
"""Ball olganda chiqadigan 3D belgilar (28.12.2026; docs/texnik/19-mashq-reyting.md «Ball belgilari»): belgi.c — 3D chizma (SDF nur
yurgizish, C), bu skript kadrlarni yig'ib, repo ildiziga yozadi:
    ball-tanga-<xesh>.webp  — tanga, 16 kadr (to'liq aylanish), «+10»
    ball-dars / ball-bob / ball-kitob-<xesh>.webp — katta tabrik: 16 kadr yonma-yon, orqadan burilib kelib to'xtaydi (oxirgi kadr — tinch holat)
    ball-soz / ball-mus-<xesh>.webp — tepadagi xabar belgisi (1 kadr)
Keyin tg.js BELGI va sw.js FILES dagi nomlarni almashtiring.
    python3 src/build/belgi/yig.py        (gcc va Pillow kerak; ~1 daqiqa)"""
import glob, hashlib, math, os, subprocess, tempfile
from PIL import Image
J = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(J, '../../..'); N = 16
TINCH = {1: .22, 2: -.14, 3: .10, 4: .30, 5: .30}
with tempfile.TemporaryDirectory() as T:
    exe = os.path.join(T, 'belgi')
    subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', os.path.join(J, 'belgi.c'), '-o', exe, '-lm'], check=True)
    def kadr(tur, a, w, h):
        f = os.path.join(T, 'k'); subprocess.run([exe, str(w), str(h), str(tur), '%.5f' % a, f], check=True)
        return Image.frombytes('RGBA', (w, h), open(f, 'rb').read())
    def yoz(nom, K, sif):
        w, h = K[0].size; s = Image.new('RGBA', (w * len(K), h)); [s.paste(k, (i * w, 0)) for i, k in enumerate(K)]
        f = os.path.join(T, nom + '.webp'); s.save(f, quality=sif, method=6, alpha_quality=80); d = open(f, 'rb').read()
        for e in glob.glob(os.path.join(R, nom + '-????????.webp')): os.remove(e)
        n = '%s-%s.webp' % (nom, hashlib.sha256(d).hexdigest()[:8]); open(os.path.join(R, n), 'wb').write(d); print(n, len(d))
    yoz('ball-tanga', [kadr(0, -.14 + 2 * math.pi * k / N, 112, 112) for k in range(N)], 80)
    for nom, tur in (('ball-dars', 1), ('ball-bob', 2), ('ball-kitob', 3)):
        b = 1.5 if tur == 1 else math.pi                          # kitob orqasi ko'rinmasin — yonidan ochiladi
        yoz(nom, [kadr(tur, TINCH[tur] - b * (1 - k / (N - 1)) ** 2.4, 288, 328) for k in range(N)], 78)
    yoz('ball-soz', [kadr(5, TINCH[5], 156, 156)], 86); yoz('ball-mus', [kadr(4, TINCH[4], 156, 172)], 86)
