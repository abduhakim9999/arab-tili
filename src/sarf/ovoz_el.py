# -*- coding: utf-8 -*-
"""Sarf namuna fe'lining to'liq tasrif ovozi — ElevenLabs (Hijazi, eleven_v4), har shakl alohida generatsiya — 02.12.2026.
Pullik: faqat foydalanuvchi ruxsati bilan, narxi oldin aytiladi (≈ 10 kredit / shakl; قَالَ — 156 noyob shakl ≈ 1 700 kredit).
Ishlatish (repo ildizidan):
  1) python3 src/sarf/ovoz_el.py reja b2 قول
       → align/el/<nom>/plan.json: items (jadval tartibi, [bo'lim, raqam, shakl]) va u (noyob shakllar, prompt).
       Prompt qoidasi (docs/texnik/05-eshitish.md «Луғат arabchasi vaqfsiz»): harakat bilan tugagan shakl — IPA
       (src/build/scratchpad/listen/ipa.py), sukun / cho'ziq unli bilan tugagani — harakatli matnning o'zi;
       ـَةٌ li birlik so'zda birinchi bo'g'indan keyin nuqta (/qaː.ʔilatun/) — aks holda Hijazi «-tun» ni yutadi;
       ـًى (مَوْقًى) — IPA (/mawqan/), aks holda tanvin eshitilmaydi.
  2) ElevenLabs flow: bitta tts tuguni → creative_duplicate_flow_nodes → creative_update_flow_nodes (≤50 / chaqiriq)
       → creative_run_flow_nodes (≤20, generations_count=1) → creative_get_flow_run_status (≤20 sessiya) dan
       «sessiya generatsiya imzo» uchligi → align/el/<nom>/urls.txt, dl.sh bilan raw/<sessiya>.mp3;
       sess.txt — har qatorda «tugun sessiya», u tartibida.
     Arzonrog'i (1-bob, 02.12.2026): creative_execute_sandbox bilan 20 tadan generation_id ni c/<prefiks>NNN.mp3 ga
       yig'ib, oxirida bitta 24 kHz all.flac + har klip namuna soni; preview_url → align/el/<nom>/all.mp3, sonlar → S.txt
       (S.txt bo'lsa yig' raw/ o'rniga shundan qirqadi). Batafsil — docs/texnik/07-fellar-sarf.md.
  3) python3 src/sarf/ovoz_el.py yig b2 قول
       → har klip: boshidagi/oxiridagi jimlik kesiladi; 2 s dan uzun klip (model shakldan keyin gapirib ketgan) —
         birinchi ≥0,12 s jimlikkacha; shakllar orasida 0,3 s, bo'limlar orasida 0,6 s jimlik;
         align/out/<nom>e.mp3 + audio.json (kalit — barqaror ID, fayl sarf-<nom>e.mp3) + aud_plan.json.
       Keyin: python3 src/sarf/build_sarf.py sarf.html (mp3 ni ildizga o'zi nusxalaydi)."""
import os, sys, json, re, subprocess, unicodedata
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.join(ROOT, 'src', 'sarf'); sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(ROOT, 'src', 'build', 'scratchpad', 'listen'))
from ovoz_namuna import nom, plan
from ipa import ipa, last_vowel

SR = 24000
GAP, GAPB = 0.3, 0.6          # shakllar / bo'limlar orasidagi jimlik, s
PAD = 0.04                    # kesilgan klip chetida qoldiriladigan jimlik, s
UZUN = 2.0                    # bundan uzun klip — ortiqcha gap bor deb qaraladi


def bogin(s):
    """IPA ni bo'g'inlarga nuqta bilan ajratadi: qultunna → qul.tun.na (har unli oldidagi undosh — yangi bo'g'in)."""
    t = re.findall(r'[aiu]ː?|dʒ|.ˤ|.', s)
    out = ''
    for k, x in enumerate(t):
        if k and x[0] not in 'aiu' and k + 1 < len(t) and t[k + 1][0] in 'aiu' and any(y[0] in 'aiu' for y in t[:k]):
            out += '.'
        out += x
    return out


def prompt(f):
    ws = f.split()
    if not last_vowel(ws[-1]) and not ws[-1].endswith(('ًى', 'ًا')):   # ـًى (مَوْقًى), ـًا (ضَرْبًا) — tanvin, «-an» eshitilishi kerak
        return f
    p = []
    for w in ws:
        s = ipa(w)[1:-1]
        if w.endswith('ةٌ'):                # faqat birinchi bo'g'in ajratiladi: qaː.ʔilatun, maw.ʕuːdatun (02.12.2026 gacha ochiq bo'g'in deb olinardi — ma.wʕuːdatun)
            t = bogin(s).split('.')
            s = t[0] + '.' + ''.join(t[1:])
        elif re.search('[ْ]نَ$|نَّ$', w):   # ـْنَ / ـنَّ bilan tugagan so'z (قُلْنَ، قُلْتُنَّ) — nuqtasiz Hijazi 4–7 s gapirib ketadi
            s = bogin(s)                    # baribir uzun chiqsa (لَمْ يَقُلْنَ): so'zlarni ham nuqta bilan qo'shing — /lam.ja.qul.na/
        p.append(s)
    return '/' + ' '.join(p) + '/'


def reja(bob, r):
    a, j = plan(bob, r)
    items = a + j
    u, seen = [], {}
    for k, i, f in items:
        if f not in seen:
            seen[f] = len(u); u.append({'n': len(u) + 1, 'f': f, 'p': prompt(f)})
    d = os.path.join(ROOT, 'align', 'el', nom(bob, r)); os.makedirs(d, exist_ok=True)
    pf = os.path.join(d, 'plan.json')
    if os.path.exists(pf):   # tugun ID lari saqlanadi
        old = {x['f']: x for x in json.load(open(pf, encoding='utf-8'))['u']}
        for x in u:
            if x['f'] in old and old[x['f']].get('node'): x['node'] = old[x['f']]['node']
    json.dump({'items': items, 'u': u}, open(pf, 'w', encoding='utf-8'), ensure_ascii=False)
    print(pf, len(items), 'shakl,', len(u), 'noyob')
    return items, u


def pcm(f):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                       capture_output=True, check=True).stdout
    return np.frombuffer(b, dtype=np.int16).astype(np.float32) / 32768


def kes(y):
    """Klipdan faqat shaklni oladi: chetdagi jimlik — 10 ms ramka, -40 dB."""
    fr = int(SR * 0.01); n = len(y) // fr
    db = 20 * np.log10(np.sqrt(np.mean(y[:n * fr].reshape(n, fr) ** 2, axis=1)) + 1e-9)
    on = np.where(db > -40)[0]
    s, e = on[0], on[-1] + 1
    if len(y) / SR > UZUN:   # birinchi ≥120 ms jimlikda to'xtaydi
        run = 0
        for k in range(s, n):
            run = run + 1 if db[k] <= -40 else 0
            if run >= 12: e = k - 11; break
    a = max(0, s * fr - int(PAD * SR)); b = min(len(y), e * fr + int(PAD * SR))
    return y[a:b], (len(y) / SR > UZUN)


def yig(bob, r):
    os.chdir(ROOT)
    n = nom(bob, r); d = os.path.join('align', 'el', n)
    P = json.load(open(os.path.join(d, 'plan.json'), encoding='utf-8'))
    if os.path.exists(os.path.join(d, 'S.txt')):
        # 2-usul (02.12.2026): kliplar ElevenLabs sandbox'ida u tartibida bitta faylga ulangan (all.mp3),
        # S.txt — har klipning namunalar soni (24 kHz); yuklab olingan mp3 aynan shu uzunlikda (gapless).
        A = pcm(os.path.join(d, 'all.mp3')); S = list(map(int, open(os.path.join(d, 'S.txt')).read().split()))
        assert len(S) == len(P['u']) and sum(S) == len(A), ('S.txt / all.mp3 mos emas', len(S), sum(S), len(A))
        o = [0]
        for n_ in S: o.append(o[-1] + n_)
        raw = [A[o[k]:o[k + 1]] for k in range(len(S))]
    else:
        S = [l.split() for l in open(os.path.join(d, 'sess.txt')) if l.strip()]
        assert len(S) == len(P['u']), ('sess.txt va plan.json u soni mos emas', len(S), len(P['u']))
        raw = [pcm(os.path.join(d, 'raw', s + '.mp3')) for node, s in S]
    clip, uzun = {}, []
    for x, r0 in zip(P['u'], raw):
        y, cut = kes(r0)
        clip[x['f']] = y
        if cut: uzun.append('%d %s %.2f s' % (x['n'], x['f'], len(y) / SR))
    parts, seg, t, prev = [], {}, 0.0, None
    for k, i, f in P['items']:
        if prev is not None:
            g = GAP if k == prev else GAPB
            parts.append(np.zeros(int(g * SR), np.float32)); t += g
        y = clip[f]
        seg.setdefault(k, []).append([round(t + PAD, 2), round(t + len(y) / SR - PAD, 2)])
        parts.append(y); t += len(y) / SR; prev = k
    parts.append(np.zeros(int(0.3 * SR), np.float32))
    out = os.path.join('align', 'out', n + 'e.mp3')
    raw = (np.concatenate(parts) * 32767).clip(-32768, 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libmp3lame', '-b:a', '48k', out], input=raw, check=True)
    key = '%s/m-%s' % (bob, r)
    AU = json.load(open(os.path.join(HERE, 'audio.json'), encoding='utf-8'))
    AU[key] = {'f': 'sarf-%se.mp3' % n, 's': seg}
    json.dump(AU, open(os.path.join(HERE, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    PL = json.load(open(os.path.join(HERE, 'aud_plan.json'), encoding='utf-8'))
    PL[n] = P['items']
    json.dump(PL, open(os.path.join(HERE, 'aud_plan.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(key, out, '%.1f s' % t, {k: len(v) for k, v in seg.items()})
    print('uzun (kesildi):', *uzun, sep='\n  ')


# ---------- sarfi sag'ir (02.12.2026): bobning birinchi namunasidan 13 shakl, masdari bilan, alohida qisqa fayl ----------
# Tartib va kalitlar sarf.tpl.html dagi SS bilan bir xil (kalit — bo'lim kodi; nahiy — 6-shakl, لَا تَفْعَلْ).
GAP_SS = 0.2   # shakllar orasi, s — yodlash uchun tezroq (02.12.2026, foydalanuvchi: «sal tezroq o'qish kerak»)
SS = [('mm', 0), ('rm', 0), ('ms', None), ('foil', 0), ('maful', 0), ('jahd', 0), ('nafy', 0), ('amr', 0), ('ag', 0),
      ('nahy', 6), ('zm', 0), ('ol', 0), ('tf', 0)]


def reja_ss(bob):
    import importlib
    D = importlib.import_module('data_' + bob); m = D.MODELS[0]
    a, j = plan(bob, m['r'])
    F = {(k, i): f for k, i, f in a + j}
    u = []
    for k, i in SS:
        f = unicodedata.normalize('NFC', m['ms']) if k == 'ms' else F.get((k, i))
        if f: u.append({'n': len(u) + 1, 'k': k, 'f': f, 'p': prompt(f)})
    d = os.path.join(ROOT, 'align', 'el', bob + 'ss'); os.makedirs(d, exist_ok=True)
    pf = os.path.join(d, 'plan.json')
    if os.path.exists(pf):
        old = {x['k']: x for x in json.load(open(pf, encoding='utf-8'))['u']}
        for x in u:
            if x['k'] in old and old[x['k']].get('node') and old[x['k']]['f'] == x['f']: x['node'] = old[x['k']]['node']
    json.dump({'r': m['r'], 'u': u}, open(pf, 'w', encoding='utf-8'), ensure_ascii=False)
    print(pf, len(u), 'shakl:', ' | '.join(x['p'] for x in u))


def yig_ss(bob):
    """align/el/<bob>ss/all.mp3 + S.txt (sandbox usuli) → align/out/<bob>ss-e.mp3, audio.json «<bob>/ss»: {kod: [bosh, oxir]}."""
    os.chdir(ROOT)
    d = os.path.join('align', 'el', bob + 'ss')
    P = json.load(open(os.path.join(d, 'plan.json'), encoding='utf-8'))
    A = pcm(os.path.join(d, 'all.mp3')); S = list(map(int, open(os.path.join(d, 'S.txt')).read().split()))
    assert len(S) == len(P['u']) and sum(S) == len(A), ('S.txt / all.mp3 mos emas', len(S), sum(S), len(A))
    o = [0]
    for n_ in S: o.append(o[-1] + n_)
    parts, seg, t, uzun = [], {}, 0.0, []
    for x, k in zip(P['u'], range(len(S))):
        y, cut = kes(A[o[k]:o[k + 1]])
        if cut: uzun.append('%d %s' % (x['n'], x['f']))
        if parts: parts.append(np.zeros(int(GAP_SS * SR), np.float32)); t += GAP_SS
        seg[x['k']] = [round(t + PAD, 2), round(t + len(y) / SR - PAD, 2)]
        parts.append(y); t += len(y) / SR
    parts.append(np.zeros(int(0.3 * SR), np.float32))
    out = os.path.join('align', 'out', bob + 'ss-t.mp3')
    raw = (np.concatenate(parts) * 32767).clip(-32768, 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libmp3lame', '-b:a', '48k', out], input=raw, check=True)
    AU = json.load(open(os.path.join(HERE, 'audio.json'), encoding='utf-8'))
    AU[bob + '/ss'] = {'f': 'sarf-%sss-t.mp3' % bob, 's': seg}
    json.dump(AU, open(os.path.join(HERE, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(bob + '/ss', out, '%.1f s' % t, len(seg), 'shakl; uzun (kesildi):', uzun or "yo'q")




# ---------- bitta aytish (02.12.2026, foydalanuvchi: «to'xtamasdan aytib ketaveradigan qilsak… vergulni olib tashlab»;
# sinovdan keyin: «yaxshi aytilgan»; oldin alohida qilinganlari — «qolaversin») ----------
# Har bo'lim (mm, mj, rm …) — BITTA generatsiya: shakllar bo'sh joy bilan, vergulsiz, arabcha matn.
# Oxiriga bo'limning birinchi shakli yana qo'shiladi (gap oxiridagi so'z vaqf bo'lib qolmasin), yig'ishda kesiladi.
# Shakllar jimlik bo'yicha ajratiladi: shakllar soni (+1 qo'shimcha) yoki so'zlar soni bilan mos chiqqan eng katta chegara;
# «t» portlashi kabi 0,14 s dan qisqa bo'lak oldingisiga qo'shiladi. Mos kelmasa — bo'lim «TEKSHIR» (qayta generatsiya).
JIM = -40      # dB, 10 ms ramka
def reja_bir(bob, r):
    a, j = plan(bob, r); items = a + j
    B = []
    for k, i, f in items:
        if not B or B[-1]['k'] != k: B.append({'k': k, 'f': []})
        B[-1]['f'].append(f)
    for x in B: x['p'] = ' '.join(x['f'] + [x['f'][0]])
    d = os.path.join(ROOT, 'align', 'el', nom(bob, r) + 'b'); os.makedirs(d, exist_ok=True)
    json.dump({'items': items, 'b': B}, open(os.path.join(d, 'plan.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(d, len(B), "bo'lim,", sum(len(x['p']) for x in B), 'harf')


def bolak(y, forms):
    """Bo'lim klipini shakllarga ajratadi → ([(bosh, oxir)] s, chegara); qo'shimcha oxirgi shakl tashlanadi; bo'lmasa (None, None).
    1) jimlik chegarasi 0,45 → 0,10 s: bo'laklar soni = shakllar (+1) yoki so'zlar soniga teng bo'lsa — tayyor;
    2) bo'lmasa: bitta-ikkita kam chiqqan eng katta chegarada eng uzun bo'lak (mediana × 1,6 dan uzun) o'rtasidagi
       eng past energiya nuqtasidan bo'linadi (ikki shakl orasida pauza qilmay ketgan joy)."""
    fr = int(SR * 0.01); n = len(y) // fr
    db = 20 * np.log10(np.sqrt(np.mean(y[:n * fr].reshape(n, fr) ** 2, axis=1)) + 1e-9)
    on = db > JIM
    fw = [len(f.split()) for f in forms] + [len(forms[0].split())]
    def ajrat(thr):
        seg, st, sil, en = [], None, 0, 0
        for i in range(n):
            if on[i]:
                if st is None: st = i
                sil, en = 0, i
            elif st is not None:
                sil += 1
                if sil >= thr: seg.append([st, en + 1]); st = None
        if st is not None: seg.append([st, en + 1])
        m = []
        for s in seg:                       # qisqa portlash («t») — oldingisiga
            if m and s[1] - s[0] < 14 and s[0] - m[-1][1] < 25: m[-1][1] = s[1]
            else: m.append(s)
        return m
    def mos(m):
        if len(m) == len(fw): return m
        if len(m) == sum(fw):
            g, p = [], 0
            for w in fw: g.append([m[p][0], m[p + w - 1][1]]); p += w
            return g
    zaxira = None
    for thr in range(45, 9, -1):
        m = ajrat(thr); g = mos(m)
        if g: return [(s * 0.01, e * 0.01) for s, e in g[:-1]], thr * 0.01
        if zaxira is None and len(fw) - 2 <= len(m) < len(fw): zaxira = (thr, m)
    if zaxira:
        thr, m = zaxira; m = [list(x) for x in m]
        while len(m) < len(fw):
            d = [e - s for s, e in m]; med = sorted(d)[len(d) // 2]; k = int(np.argmax(d))
            if d[k] < 1.6 * med: return None, None
            s, e = m[k]; a0, a1 = s + (e - s) * 3 // 10, s + (e - s) * 7 // 10
            c = a0 + int(np.argmin(db[a0:a1]))
            m[k:k + 1] = [[s, c], [c + 1, e]]
        return [(s * 0.01, e * 0.01) for s, e in m[:-1]], -thr * 0.01   # manfiy — bo'lib topilgan, tekshirish kerak
    return None, None


def yig_bir(bob, r):
    os.chdir(ROOT)
    n = nom(bob, r); d = os.path.join('align', 'el', n + 'b')
    P = json.load(open(os.path.join(d, 'plan.json'), encoding='utf-8'))
    A = pcm(os.path.join(d, 'all.mp3')); S = list(map(int, open(os.path.join(d, 'S.txt')).read().split()))
    assert len(S) == len(P['b']) and sum(S) == len(A), ('S.txt / all.mp3 mos emas', len(S), sum(S), len(A))
    o = np.cumsum([0] + S)
    parts, seg, t, xato = [], {}, 0.0, []
    for q, x in enumerate(P['b']):
        y = A[o[q]:o[q + 1]]
        b, thr = bolak(y, x['f'])
        if b is None: xato.append(x['k']); continue
        a0 = max(0, int((b[0][0] - PAD) * SR)); a1 = min(len(y), int((b[-1][1] + PAD) * SR))
        if parts: parts.append(np.zeros(int(GAPB * SR), np.float32)); t += GAPB
        for s, e in b: seg.setdefault(x['k'], []).append([round(t + s - a0 / SR, 2), round(t + e - a0 / SR, 2)])
        parts.append(y[a0:a1]); t += (a1 - a0) / SR
        dur = [e - s for s, e in b]
        print('%-6s %2d shakl, chegara %.2f s, shakl %.2f–%.2f s' % (x['k'], len(b), thr, min(dur), max(dur)))
    if xato:
        print("TEKSHIR (ajratib bo'lmadi):", *xato); return
    parts.append(np.zeros(int(0.3 * SR), np.float32))
    out = os.path.join('align', 'out', n + 'b.mp3')
    raw = (np.concatenate(parts) * 32767).clip(-32768, 32767).astype(np.int16).tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libmp3lame', '-b:a', '48k', out], input=raw, check=True)
    key = '%s/m-%s' % (bob, r)
    AU = json.load(open(os.path.join(HERE, 'audio.json'), encoding='utf-8'))
    AU[key] = {'f': 'sarf-%sb.mp3' % n, 's': seg}
    json.dump(AU, open(os.path.join(HERE, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    PL = json.load(open(os.path.join(HERE, 'aud_plan.json'), encoding='utf-8'))
    PL[n] = P['items']
    json.dump(PL, open(os.path.join(HERE, 'aud_plan.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(key, out, '%.1f s' % t)


if __name__ == '__main__':
    if sys.argv[1] in ('reja_ss', 'yig_ss'): {'reja_ss': reja_ss, 'yig_ss': yig_ss}[sys.argv[1]](sys.argv[2])
    else: {'reja': reja, 'yig': yig, 'reja_bir': reja_bir, 'yig_bir': yig_bir}[sys.argv[1]](sys.argv[2], sys.argv[3])
