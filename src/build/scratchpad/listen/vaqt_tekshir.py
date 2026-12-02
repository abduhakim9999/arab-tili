# -*- coding: utf-8 -*-
"""Луғат yo'lagi vaqtlari saytdagi mp3 ning o'ziga mosligini tekshirish va tuzatish (02.12.2026; bepul, faqat ffmpeg).

Sabab: 7–9-darslarda (11.11.2026) Луғат mp3 si to'rt marta qayta yig'ilgan, vaqt ma'lumoti esa birinchi
yig'ishdan qolgan — `tinglash.html` (va undan `data/lugat.json` `au`) dagi vaqtlar faylga mos kelmagan:
so'z ovozi 0–7 s kech boshlanib, kartada boshqa so'z yoki o'zbekcha tarjima eshitilgan («عَمٌّ» o'rnida «жам: амакилар»).

  python3 -I vaqt_tekshir.py            # hamma dars: tekshiradi (xato bo'lsa chiqish kodi 1)
  python3 -I vaqt_tekshir.py 7 8 9 --yoz  # shu darslar vaqtini fayldan qayta hisoblab yozadi:
                                          # tinglash.html (LIST v.m), listen/vN.json (+ vN.mp3 = saytdagi fayl), data/lugat.json (au)

Usul: yo'lak tartibi qat'iy — arabcha, 0.6 s, o'zbekcha, 0.6 s, arabcha (aynan o'sha), 1.4 s (`lugat_yolak.py`, `lugat2.py`);
qo'yilgan sukut raqamli (−60 dB dan past), shuning uchun bo'laklar boshi 0.02 s aniqlikda topiladi. Bo'lak oxiri keyingi
bo'lak boshidan olinadi (boshi − 0.6 yoki − 1.4). To'g'ri darslarda (5, 10, 13, 99) hisob ma'lumot bilan 0.03 s ichida mos.
Har yangi Луғат yo'lagi saytga qo'yilishidan oldin shu tekshiruvdan o'tadi (docs/texnik/05-eshitish.md)."""
import json, os, re, subprocess, sys, shutil
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(H + '/../../../..')
TG = R + '/tinglash.html'

def royxat():
    s = open(TG, encoding='utf-8').read()
    m = re.search(r'var LIST=(\[.*\]);', s)
    L = json.loads(m.group(1))
    assert json.dumps(L, ensure_ascii=False) == m.group(1)
    return s, m, L

def sukut(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=noise=-60dB:d=0.5', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', e)]
    en = [float(x) for x in re.findall(r'silence_end: ([0-9.]+)', e)]
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
    if len(en) < len(st): en.append(d)
    return list(zip(st, en)), d

def hisob(v):
    """Fayldan vaqtlar: [[i, 'ar'|'uz'|'ar2', bosh, oxir], ...] (bosh qism 'h' qatorlarisiz), fayl uzunligi."""
    sil, d = sukut(R + '/' + v['f'])
    hend = [m for m in v['m'] if m[1] == 'h'][-1][3]
    tartib = [m[0] for m in v['m'] if m[1] == 'ar']
    seg, cur = [], None
    for a, b in sil:
        if b <= hend - 0.3: continue
        if cur is None: cur = b; continue
        seg.append([cur, a, b - a]); cur = b            # [nutq boshi, oxiri, keyingi sukut]
    if cur is not None and d - cur > 0.2: seg.append([cur, d, 9])      # fayl oxiridagi qoldiq (mp3 to'ldirmasi) bo'lak emas
    items = [[]]
    for s in seg:
        items[-1].append(s)
        if s[2] >= 1.3: items.append([])
    items = [x for x in items if x]
    if len(items) != len(tartib):
        raise ValueError("faylda %d so'z bo'lagi, ma'lumotda %d" % (len(items), len(tartib)))
    B = []
    for i, it in zip(tartib, items):
        n = len(it); ds = [s[1] - s[0] for s in it]; b0 = [s[0] for s in it]; k = None
        for kk in range((n - 1) // 2, 0, -1):           # arabcha k shakl ... o'zbekcha ... o'sha k shakl
            # shakllar BOSHI orasidagi masofa ikki bo'lakda bir xil bo'lsin; bo'lak oxiri ishonchsiz (so'z oxiridagi
            # −60 dB atrofidagi sado mp3 da ikki joyda har xil kodlanadi), shuning uchun oxirgi shakl uzunligi bo'shroq solishtiriladi
            if all(abs((b0[j] - b0[0]) - (b0[n - kk + j] - b0[n - kk])) < 0.04 for j in range(kk)) and abs(ds[kk - 1] - ds[n - 1]) < 0.6:
                k = kk; break
        if k is None: raise ValueError("%s-yozuv: arabcha bo'lak ikki marta topilmadi %s" % (i, [round(x, 2) for x in ds]))
        B.append([i, it[0][0] - 0.01, it[k][0] - 0.01, it[n - k][0] - 0.01])
    M = []
    for j, (i, a, u, a2) in enumerate(B):
        ae = u - 0.6; ue = a2 - 0.6
        a2e = B[j + 1][1] - 1.4 if j + 1 < len(B) else a2 + (ae - a)
        if abs((ae - a) - (a2e - a2)) > 0.05: raise ValueError("%s-yozuv: ikki arabcha bo'lak uzunligi har xil" % i)
        M += [[i, 'ar', round(a, 2), round(ae, 2)], [i, 'uz', round(u, 2), round(ue, 2)], [i, 'ar2', round(a2, 2), round(a2e, 2)]]
    return M, d

def tekshir(L, faqat=None):
    xato = []
    for e in L:
        v = e.get('v')
        if not isinstance(v, dict) or (faqat and e['n'] not in faqat): continue
        try:
            M, d = hisob(v)
        except ValueError as x:
            xato.append(e['n']); print('%3d  XATO: %s' % (e['n'], x)); continue
        old = [m for m in v['m'] if m[1] != 'h']
        farq = max(max(abs(a[2] - b[2]), abs(a[3] - b[3]) if a[1] != 'uz' else 0) for a, b in zip(M, old))
        ok = farq <= 0.45 and max(abs(a[2] - b[2]) for a, b in zip(M, old)) <= 0.06
        print("%3d  %s  eng katta farq %.2f s (fayl %.1f s, ma'lumot oxiri %.1f s)" % (e['n'], 'mos ' if ok else 'XATO', farq, d, old[-1][3]))
        if not ok: xato.append(e['n'])
    return xato

if __name__ == '__main__':
    A = [a for a in sys.argv[1:] if a != '--yoz']; yoz = '--yoz' in sys.argv; N = [int(a) for a in A]
    s, m, L = royxat()
    if not yoz:
        x = tekshir(L, N); print('xato darslar:', x or "yo'q"); sys.exit(1 if x else 0)
    lug = open(R + '/data/lugat.json', encoding='utf-8').read().split('\n')
    dj = lambda o: json.dumps(o, separators=(',', ':'))
    for e in L:
        if e['n'] not in N: continue
        v = e['v']; M, d = hisob(v)
        eski = {m[0]: [m[2], m[3]] for m in v['m'] if m[1] == 'ar'}; yangi = {m[0]: [m[2], m[3]] for m in M if m[1] == 'ar'}
        v['m'] = [m for m in v['m'] if m[1] == 'h'] + M
        json.dump({'m': v['m'], 'l': v['l']}, open(H + '/v%d.json' % e['n'], 'w', encoding='utf-8'), ensure_ascii=False)
        shutil.copyfile(R + '/' + v['f'], H + '/v%d.mp3' % e['n'])
        almash = 0
        for k, ln in enumerate(lug):
            if not ln.startswith('{"id":') or '"d":%d,' % e['n'] not in ln[:40]: continue
            for i in eski:
                t = '"au":' + dj(eski[i])
                if t in ln: lug[k] = ln.replace(t, '"au":' + dj(yangi[i])); almash += 1; break
        print("%d-dars: %d bo'lak yangilandi, lugat.json da %d so'z ovozi" % (e['n'], len(M), almash))
    open(TG, 'w', encoding='utf-8').write(s[:m.start(1)] + json.dumps(L, ensure_ascii=False) + s[m.end(1):])
    open(R + '/data/lugat.json', 'w', encoding='utf-8').write('\n'.join(lug))
