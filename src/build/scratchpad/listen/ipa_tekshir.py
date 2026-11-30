# -*- coding: utf-8 -*-
"""IPA bilan yasalgan arabcha kliplarni avtomat tekshirish (29.11.2026; bepul, CPU).
Sabab: 14-darsda /qaʃqadarjawijjun/ «qashqadarJAwiJun» bo'lib chiqdi — model bo'g'insiz IPA'ni
lotin yozuvidagi so'z deb o'qib, «j» ni «dʒ» qilgan. Har yangi Луғат klipi foydalanuvchiga
ko'rsatilishidan OLDIN shu skriptdan o'tadi (docs/texnik/05-eshitish.md).

  python3 -I ipa_tekshir.py 14                 # tayyor darslar: 10, 11, 12, 13, 14, 99
  python3 -I ipa_tekshir.py royxat.json        # yangi dars: {"uNN/v/f/a05_0.mp3": "/sabʕun/", ...}

Har klip uchun: kutilgan IPA va «adashish» variantlari (j→dʒ, x→ks, q→k — IPA harfini lotin harfi
deb o'qish) CTC bo'yicha solishtiriladi; variant yaqinroq bo'lsa — XATO. Moslik juda yomon bo'lsa
(loss/fonema > CHEGARA) — klipda boshqa narsa ham o'qilgan (masalan «/» «شَرْطَةٌ مَائِلَةٌ» bo'lib) — XATO.
Umumiy moslik o'zi xato belgisi emas: model inglizcha — ʕ→r, ħ→x, ðˤ→v, oxirgi unli cho'ziq chiqadi,
to'g'ri kliplar ham 1–3 oralig'ida (o'lchandi 29.11.2026, 10–14, 99-darslar). Xato bo'lsa chiqish kodi 1.
Model: facebook/wav2vec2-lv-60-espeak-cv-ft (ctcscore.py, phcheck.py bilan bir xil).
"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
CHEGARA = 6.0          # loss / fonema: oddiy kliplar 0.6–4, «/» so'z bo'lib o'qilgani 15–21 (99-dars xom kliplari)
ALMASH = {'j': ['dʒ'], 'x': ['k', 's'], 'q': ['k']}
# ma'lum, hal qilingan xom kliplar: «/» ham o'qilgan, yig'ma klipga so'zli bo'lagi qirqib olingan (mkv99.py)
TANISH = {'u99/v/f/a33_0.mp3', 'u99/v/f/a65_0.mp3', 'u99/v/f/a70_3.mp3'}

def dars(n):
    """Tayyor darslardan (klip, ipa) ro'yxati."""
    out = []
    def add(fs, pat, i):
        for k, (w, p) in enumerate(fs or []):
            if p.startswith('/'): out.append((pat % (i, k), p, w))
    if n == '10':
        for i, fs in enumerate(json.load(open(H + '/u10_forms.json', encoding='utf-8'))): add(fs, 'u10/v/f/f%02d_%d.mp3', i)
    elif n in ('11', '12'):
        for i, fs in enumerate(json.load(open(H + '/forms1112.json', encoding='utf-8'))[n]): add(fs, 'u' + n + '/v/f/a%02d_%d.mp3', i)
    elif n in ('13', '14'):
        R = json.load(open(H + '/reuse1314.json', encoding='utf-8'))
        for i, fs in enumerate(json.load(open(H + '/forms1314.json', encoding='utf-8'))[n]):
            for k, (w, p) in enumerate(fs or []):
                if p.startswith('/') and '%s/%02d_%d' % (n, i, k) not in R: out.append(('u%s/v/f/a%02d_%d.mp3' % (n, i, k), p, w))
    elif n == '99':
        for o in json.load(open(H + '/u99/v/forms.json', encoding='utf-8')): add(o['f'], 'u99/v/f/a%02d_%d.mp3', o['i'])
    else:
        sys.exit('dars %s uchun ro\'yxat yo\'q — {klip: ipa} JSON bering' % n)
    return out

def main():
    a = sys.argv[1]
    items = [(k, v, '') for k, v in json.load(open(a, encoding='utf-8')).items()] if a.endswith('.json') else dars(a)
    import torch, librosa
    from transformers import Wav2Vec2Processor, AutoModelForCTC
    M = 'facebook/wav2vec2-lv-60-espeak-cv-ft'
    P = Wav2Vec2Processor.from_pretrained(M); m = AutoModelForCTC.from_pretrained(M).eval()
    voc = P.tokenizer.get_vocab(); blank = m.config.pad_token_id
    keys = sorted((t for t in voc if t), key=len, reverse=True)
    def tok(p):
        s = p.strip('/')
        for c in 'ˈˌ. ': s = s.replace(c, '')
        out, i = [], 0
        while i < len(s):
            for t in keys:
                if s.startswith(t, i): out.append(t); i += len(t); break
            else:
                if s[i] in 'ːˤ': i += 1; continue      # modelda yo'q belgi (cho'ziqlik, tafxim) — tashlanadi
                return None
        return out
    def loss(L, t):
        ids = torch.tensor([voc[x] for x in t])
        return torch.nn.functional.ctc_loss(L.unsqueeze(1), ids.unsqueeze(0), torch.tensor([L.shape[0]]),
                                            torch.tensor([len(ids)]), blank=blank, reduction='sum', zero_infinity=True).item()
    bad = 0
    for f, p, w in items:
        if f in TANISH: continue
        fp = f if f.startswith('/') else os.path.join(H, f)
        t = tok(p)
        if not os.path.exists(fp) or not t:
            print('?  ', f, p, '(fayl yoki IPA o\'qilmadi)'); bad += 1; continue
        y, _ = librosa.load(fp, sr=16000)
        with torch.no_grad(): lg = m(P(y, sampling_rate=16000, return_tensors='pt').input_values).logits[0]
        L = torch.log_softmax(lg, -1); a0 = loss(L, t); sabab = []
        if a0 / len(t) > CHEGARA: sabab.append('boshqa narsa ham o\'qilgan (%.1f)' % (a0 / len(t)))
        for c, z in ALMASH.items():
            if c in t:
                b = [q for x in t for q in (z if x == c else [x])]
                if loss(L, b) < a0: sabab.append('%s→%s' % (c, ''.join(z)))
        if sabab:
            bad += 1; print('XATO', f, w, p, '|', ', '.join(sabab), '| eshitildi:', P.decode(lg.argmax(-1)))
    print('tekshirildi: %d, xato: %d' % (len(items), bad))
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
