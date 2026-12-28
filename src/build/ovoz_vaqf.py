#!/usr/bin/env python3
"""Dars raqami va bob nomi ovozi vaqf bilan tugaganini tekshiradi: oxirgi harf undosh bo'lsa, ovoz ham undosh bilan tugashi shart («السَّادِسْ», «السَّادِسُو» emas).
28.12.2026, foydalanuvchi: «Bunday xatolar bo'lmasin» (6-dars «…disu», 91 «…na», 90-dars bobi «mihana»). Pulsiz — fonema modeli (wav2vec2, 1.2 GB, bir marta yuklanadi).
    python3 src/build/ovoz_vaqf.py NN …            sahifa sarlavhalarini (HDR) eshitib tekshiradi, natijani ovoz-vaqf.json ga yozadi (berilmasa — hammasi)
    python3 src/build/ovoz_vaqf.py --fayl X.mp3 «matn»   bitta klip (generatsiyadan keyin, yig'ishdan oldin)
    python3 src/build/ovoz_vaqf.py --tekshir NN …  modelsiz: shu darslarning hozirgi audiosi tekshirilganmi (deploy.sh; tekshirilmagan / xato — 1)
    python3 src/build/ovoz_vaqf.py --qolda NN «sabab»    model adashsa yoki yuklanmasa: spektrogrammada ko'rib, qo'lda tasdiqlash
Yozuv kaliti — audio fayl nomi (xesh): audio almashsa, qayta tekshiriladi. Talab: torch, transformers (pip), ffmpeg; `ovoz_oxiri.py` bilan birga ishlaydi (u — harf kesilishini)."""
import sys, os, re, json, glob, subprocess
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import ovoz_oxiri as O
REG = 'src/build/ovoz-vaqf.json'; KESH = os.path.expanduser('~/.cache/arab-tili-fonema'); URL = 'https://huggingface.co/facebook/wav2vec2-lv-60-espeak-cv-ft/resolve/main/'
UNDOSH = set('بتثجخدذرزسشصضطظغفقكلمن')      # ة ه ح ع ء ا و ي ى — oxiri unlidek eshitilishi tabiiy, tekshirilmaydi
UNLI = set('aeiouɑɔəɐɛɪʊæʌyøœɯɨ')
_m = None
def model():
    global _m
    if _m: return _m
    os.makedirs(KESH, exist_ok=True)
    for f in ('config.json', 'preprocessor_config.json', 'vocab.json', 'pytorch_model.bin'):
        p = KESH + '/' + f
        if not os.path.exists(p) and subprocess.run(['curl', '-sfL', '--retry', '4', '--retry-delay', '20', '-m', '900', '-o', p + '.t', URL + f]).returncode == 0: os.rename(p + '.t', p)
        if not os.path.exists(p): sys.exit('model yuklanmadi (%s) — huggingface.co yopiq bo\'lsa: spektrogrammada ko\'rib, --qolda' % f)
    try: import torch, transformers as tr
    except ImportError: sys.exit('pip install --break-system-packages torch transformers')
    tr.logging.set_verbosity_error(); tr.utils.logging.disable_progress_bar()
    _m = (torch, tr.Wav2Vec2FeatureExtractor.from_pretrained(KESH), tr.AutoModelForCTC.from_pretrained(KESH).eval(), {v: k for k, v in json.load(open(KESH + '/vocab.json')).items()}); return _m
def fonema(x, bosh=3200):
    torch, fe, mo, voc = model(); y = np.concatenate([np.zeros(bosh, np.float32), x, np.zeros(4800, np.float32)])
    with torch.no_grad(): I = mo(fe(y, sampling_rate=16000, return_tensors='pt').input_values).logits.argmax(-1)[0].tolist()
    o = []; p = None
    for i in I:
        if i != p and i != mo.config.pad_token_id and not voc[i].startswith('<'): o.append(voc[i])
        p = i
    return o
def tekshir(t, x):
    """(xatomi, fonemalar) — oxirgi undosh sust bo'lsa model bitta eshitishda tushirib qoldirishi mumkin: 5 xil siljitib eshitiladi, ko'pchilik hal qiladi."""
    F = [fonema(x)]; y = lambda f: O.harf(t) in UNDOSH and (not f or f[-1][0] in UNLI)
    if not y(F[0]): return 0, F[0]
    F += [fonema(x, b) for b in (3280, 3360, 3440, 4100)]; Y = [f for f in F if not y(f)]; return (0, Y[0]) if len(Y) > 2 else (1, F[0])
def sahifa(N):
    for p in sorted(glob.glob('[0-9]*.html'), key=lambda p: int(p[:-5])):
        if N and int(p[:-5]) not in N: continue
        s = open(p, encoding='utf-8').read(); f = re.search(r'<audio[^>]*src="(a\d+-[0-9a-f]{8}\.mp3)"', s); h = re.search(r'HDR\s*=\s*(?=\{)', s)
        if f and h: yield int(p[:-5]), f[1], [r for r in O.dec.raw_decode(s[h.end():])[0]['rows'] if r.get('t')]
if __name__ == '__main__':
    A = sys.argv[1:]; N = [int(a) for a in A if a.isdigit()]
    if A[:1] == ['--fayl']:
        b, f = tekshir(A[2], O.pcm(A[1])); print('%s: %s — %s' % (A[1], ' '.join(f), 'XATO: oxiri harakat bilan (vaqf emas)' if b else 'joyida')); sys.exit(1 if b else 0)
    R = json.load(open(REG, encoding='utf-8')) if os.path.exists(REG) else {}
    if '--tekshir' in A:
        X = [(n, f, R.get(f)) for n, f, _ in sahifa(N) if not str(R.get(f, 'XATO')).startswith('ok')]
        for n, f, r in X: print('%d-dars %s: %s' % (n, f, r or 'sarlavha ovozi tekshirilmagan'))
        print('vaqf: %s' % ('%d dars tekshirilmagan / xato' % len(X) if X else 'hammasi tekshirilgan')); sys.exit(1 if X else 0)
    k = 0
    for n, f, S in sahifa(N):
        for q in [q for q in R if re.match('a%d-' % n, q)]: del R[q]
        if '--qolda' in A: R[f] = 'ok qo\'lda: ' + A[-1]; continue
        x = O.pcm(f); o = []; b = 0
        for r in S: c, ff = tekshir(r['a'], x[int(r['t'][0] * O.SR):int((r['t'][1] + .02) * O.SR)]); b |= c; o.append(' '.join(ff))
        R[f] = ('XATO ' if b else 'ok ') + ' | '.join(o); k += b; print('%d-dars %s' % (n, R[f]), flush=True)
    json.dump(dict(sorted(R.items(), key=lambda q: int(re.match(r'a(\d+)', q[0])[1]))), open(REG, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print('xato: %d' % k); sys.exit(1 if k else 0)
