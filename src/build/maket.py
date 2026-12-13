#!/usr/bin/env python3
"""Maket — ko'rinish o'zgarishidan OLDIN foydalanuvchiga «Ҳозир / Янги» solishtirish rasmi (09.12.2026, foydalanuvchi:
«Biror narsani qilishdan oldin avval maketini ko'rsat, bo'ladi deganimdan keyin ishga kirishasan, buni qat'iy eslab qol»).

Usul: o'zgarish ish tarmog'ida, commit QILINMAGAN holda (yoki commit qilingan — farq `--eski` ga nisbatan olinadi) qilinadi;
skript ikkita mahalliy server ochadi: «Янги» — ishchi papka, «Ҳозир» — o'sha fayllarning `--eski` (sukut: origin/tayyor) dagi
nusxasi (farq qilgan fayllar gitdan, qolgani ishchi papkadan). Ko'rish shimi (src/build/korish-shim.js) bilan — kirish kodi va
yo'riqnoma chiqmaydi, server o'chiq. Telefon o'lchami: 393×800, DPR 2.75.

Kadr: --kadr "sarlavha|holat|bosiladigan so'z"
  holat — vergul bilan: tarkib (Таркиб yoqiq), tarjima (Таржима yoqiq), matn (Таркиб o'chiq), panelsiz (pastdagi qotgan panellar rasmda yashiriladi — uzun gap kartasi to'liq ko'rinsin); bo'sh — sahifa sukuti
  so'z — data-i («10-0»); bir necha — «+» bilan («10-0+10-3» — ketma-ket bosiladi); bo'sh — hech narsa bosilmaydi;
         «!10-0» — bosib turish (so'z oynasi), rasm — butun ekran
  rasm — o'sha so'z turgan gap kartasi (.ln) tepasidan 45px qo'shib; so'z yo'q bo'lsa — --gap dagi gap kartasi

Misol:
  python3 src/build/maket.py --sahifa 99.html --gap 10 \\
     --kadr "Таржима ёқиқ — мубтадо босилган|tarkib,tarjima|10-0" \\
     --kadr "Таржима ўчиқ — мубтадо босилган|tarkib|10-0" --chiqish /tmp/maket.png
So'ng rasm SendUserFile bilan yuboriladi; «Бўлади» deyilmaguncha commit/qosh/joyla qilinmaydi.
"""
import argparse, functools, http.server, os, subprocess, sys, threading

R = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip() or os.getcwd()


def git(*a, b=False):
    p = subprocess.run(['git', '-C', R] + list(a), capture_output=True)
    return p.stdout if b else p.stdout.decode('utf-8', 'replace')


def server(eski):
    """eski=None — ishchi papka; aks holda farq qilgan fayllar `eski` commitdan"""
    farq, yangi = set(), set()
    if eski:
        farq = set(x for x in git('diff', '--name-only', eski).split('\n') if x)
        yangi = set(l[3:] for l in git('status', '--porcelain').split('\n') if l.startswith('??'))

    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass

        def do_GET(self):
            yol = self.path.split('?')[0].split('#')[0].lstrip('/') or 'index.html'
            if eski and yol in yangi:
                return self.send_error(404)
            if eski and yol in farq:
                d = git('show', '%s:%s' % (eski, yol), b=True)
                if not d:
                    return self.send_error(404)
                self.send_response(200)
                self.send_header('Content-Type', self.guess_type(yol))
                self.send_header('Content-Length', str(len(d)))
                self.end_headers()
                self.wfile.write(d)
                return
            return super().do_GET()

    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=R))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s.server_address[1]


def kadrlar(pg, port, sahifa, gap, K, pre, papka):
    out = []
    for n, (sar, holat, soz) in enumerate(K):
        pg.goto('http://127.0.0.1:%d/%s%s' % (port, sahifa, '#g%s' % gap if gap else ''))
        pg.wait_for_timeout(1500)
        H = set(x.strip() for x in holat.split(',') if x.strip())
        def tx(c): return pg.evaluate("c=>{var t=document.getElementById('tx');return !!t&&t.classList.contains(c)}", c)
        if 'tarkib' in H and not tx('tartib'): pg.click('#bl'); pg.wait_for_timeout(400)
        if 'matn' in H and tx('tartib'): pg.click('#bl'); pg.wait_for_timeout(400)
        if 'tarjima' in H and tx('hidetr'): pg.click('#tt'); pg.wait_for_timeout(400)
        if ('tarkib' in H or 'matn' in H) and 'tarjima' not in H and not tx('hidetr'): pg.click('#tt'); pg.wait_for_timeout(400)
        S = [x for x in soz.split('+') if x]
        uzun = any(x.startswith('!') for x in S)
        S = [x.lstrip('!') for x in S]
        nishon = '#tx .ws span[data-i="%s"]' % S[0] if S else '#tx .ws span[data-i^="%s-"]' % gap
        pg.evaluate("s=>{var e=document.querySelector(s);e&&e.closest('.ln').scrollIntoView({block:'center'})}", nishon)
        pg.wait_for_timeout(400)
        for s in S:
            if uzun:
                pg.evaluate("s=>{var e=document.querySelector(s);e&&window.op&&window.op(e)}", '#tx .ws span[data-i="%s"]' % s)
            else:
                pg.click('#tx .ws span[data-i="%s"]' % s)
            pg.wait_for_timeout(700)
        if uzun:  # oynadagi ↳ izohlar ko'rinsin
            pg.evaluate("()=>{var z=document.querySelector('.zn');z&&z.scrollIntoView({block:'center'})}"); pg.wait_for_timeout(400)
        if 'panelsiz' in H:  # pastdagi qotgan panellar (Таркиб/Таржима, pleyer) uzun gap kartasini yopmasin — faqat rasm uchun
            pg.evaluate("()=>{[].forEach.call(document.querySelectorAll('body *'),function(e){var c=getComputedStyle(e);if((c.position=='fixed'||c.position=='sticky')&&e.getBoundingClientRect().top>innerHeight/2)e.style.visibility='hidden'})}")
            pg.wait_for_timeout(200)
        r = None if uzun else pg.evaluate("s=>{var e=document.querySelector(s);if(!e)return null;var l=e.closest('.ln').getBoundingClientRect();return [l.top,l.height]}", nishon)
        f = os.path.join(papka, '%s-%d.png' % (pre, n))
        if r:
            y = max(0, r[0] - 45)
            pg.screenshot(path=f, clip={'x': 0, 'y': y, 'width': 393, 'height': max(50, min(r[1] + 55, 800 - y))})
        else:
            pg.screenshot(path=f)
        out.append(f)
    return out


def yig(K, A, B, chiqish):
    from PIL import Image, ImageDraw, ImageFont
    try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 44)
    except OSError: F = ImageFont.load_default()
    qator = []
    for (sar, _, _), a, b in zip(K, A, B):
        o, w = Image.open(a), Image.open(b)
        lab = 130 if sar else 70
        im = Image.new('RGB', (o.width + w.width + 20, max(o.height, w.height) + lab), 'white')
        d = ImageDraw.Draw(im)
        if sar: d.text((20, 8), sar, fill=(40, 40, 40), font=F)
        d.text((20, lab - 60), 'Ҳозир', fill=(120, 120, 120), font=F)
        d.text((o.width + 40, lab - 60), 'Янги', fill=(16, 120, 80), font=F)
        im.paste(o, (0, lab)); im.paste(w, (o.width + 20, lab)); qator.append(im)
    T = Image.new('RGB', (max(i.width for i in qator), sum(i.height for i in qator) + 30 * (len(qator) - 1)), 'white')
    y = 0
    for i in qator: T.paste(i, (0, y)); y += i.height + 30
    T.save(chiqish)
    return T.size


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--sahifa', required=True, help='masalan 99.html (ruscha — ru12.html)')
    ap.add_argument('--gap', default='', help='gap raqami (data-i boshidagi son) — sahifa shu gapdan ochiladi')
    ap.add_argument('--kadr', action='append', required=True, help='"sarlavha|holat|so\'z"')
    ap.add_argument('--eski', default='origin/tayyor', help='«Ҳозир» qaysi holatdan (sukut: origin/tayyor)')
    ap.add_argument('--chiqish', default='/tmp/maket.png')
    a = ap.parse_args()
    K = [(k.split('|') + ['', ''])[:3] for k in a.kadr]
    if not git('diff', '--name-only', a.eski).strip():
        print('DIQQAT: ishchi papka %s bilan bir xil — «Ҳозир» va «Янги» farq qilmaydi' % a.eski)
    shim = open(os.path.join(R, 'src/build/korish-shim.js'), encoding='utf-8').read().replace('__NOM__', 'maket')
    papka = os.path.dirname(os.path.abspath(a.chiqish)) or '.'
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        X = []
        for pre, eski in (('hozir', a.eski), ('yangi', None)):
            pg = b.new_page(viewport={'width': 393, 'height': 800}, device_scale_factor=2.75, is_mobile=True, has_touch=True)
            xato = []; pg.on('pageerror', lambda e, xato=xato: xato.append(str(e)[:150]))
            pg.add_init_script("Object.defineProperty(navigator,'webdriver',{get:()=>false});" + shim)
            X.append(kadrlar(pg, server(eski), a.sahifa, a.gap, K, 'maket-' + pre, papka))
            print(pre, 'sahifa xatosi:', len(xato), *xato[:3])
            pg.close()
        b.close()
    print('maket:', a.chiqish, yig(K, X[0], X[1], a.chiqish))


if __name__ == '__main__':
    main()
