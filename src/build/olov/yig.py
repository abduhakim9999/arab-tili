#!/usr/bin/env python3
"""«Рейтинг» gulxani rasmlari (28.12.2026; docs/texnik/19-mashq-reyting.md «Kunlik olov»): olov.c — 3D olov va o'tin (SDF nur yurgizish, C),
bu skript — 16 kadrni yig'ib, repo ildiziga olov-h-<xesh>.webp (olov, 16 kadr yonma-yon), olov-o-<xesh>.webp (o'tin: orqa | old),
olov-k-<xesh>.webp (kichik olov — 7 kun va ustun belgisi) yozadi. Keyin reyting.html va sw.js FILES dagi nomlarni almashtiring.
    python3 src/build/olov/yig.py        (gcc va Pillow kerak; ~10 soniya)"""
import hashlib, os, subprocess, tempfile
from PIL import Image
J = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(J, '../../..'); W, H = 288, 336
with tempfile.TemporaryDirectory() as T:
    exe = os.path.join(T, 'olov')
    subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-fopenmp', os.path.join(J, 'olov.c'), '-o', exe, '-lm'], check=True)
    def kadr(rejim, k, w=W, h=H):
        f = os.path.join(T, 'k'); subprocess.run([exe, str(w), str(h), str(rejim), str(k), '16', f], check=True)
        return Image.frombytes('RGBA', (w, h), open(f, 'rb').read())
    s = Image.new('RGBA', (W * 16, H)); [s.paste(kadr(0, k), (k * W, 0)) for k in range(16)]
    o = Image.new('RGBA', (W * 2, H)); o.paste(kadr(1, 0), (0, 0)); o.paste(kadr(2, 0), (W, 0))
    b = kadr(0, 4, W * 2, H * 2); b = b.crop(b.getbbox()); b = b.resize((round(b.width * 84 / b.height), 84), Image.LANCZOS)
    q = Image.new('RGBA', (84, 84)); q.paste(b, ((84 - b.width) // 2, 0))
    for nom, im, sif in (('olov-h', s, 80), ('olov-o', o, 84), ('olov-k', q, 86)):
        f = os.path.join(T, nom + '.webp'); im.save(f, quality=sif, method=6, alpha_quality=85); d = open(f, 'rb').read()
        n = '%s-%s.webp' % (nom, hashlib.sha256(d).hexdigest()[:8]); open(os.path.join(R, n), 'wb').write(d); print(n, len(d))
