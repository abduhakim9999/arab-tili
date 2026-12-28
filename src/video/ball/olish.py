#!/usr/bin/env python3
"""«Баллар ва рейтинг» videosi uchun haqiqiy ekran rasmlari va bosiladigan joylar (docs/ball-video.md 5).

    python3 src/video/ball/olish.py        (repo ildizidan)

O'zi vaqtinchalik server ochadi, ilovani Playwright (Chrome) bilan bosib chiqadi va yozadi:
    src/video/ball/ekran/NOM.jpg   — 390×844 ekran, 3 baravar zichlikda
    src/video/ball/ekran.js        — window.EK = {NOM: {nishon: [x, y, w, h]}}  (CSS px, ekran ichida)
Soat 16.12.2026 19:00 (Toshkent) ga qo'yiladi — yangi ball qoidasi (30.11.2026 dan) va tinglash bali 20 (14.12.2026 dan) hamma sahifada ishlaydi.
Holat (jurnal) sun'iy: 'xs…' kalitli to'g'ri javoblar — ball beradi, so'z darajalariga tegmaydi.
Ilova ko'rinishi o'zgarsa — qayta ishga tushiriladi.
"""
import os, json, datetime, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, 'ekran'); os.makedirs(OUT, exist_ok=True)
W, H, DPR = 390, 844, 3
KH = 600                                                                        # so'z kartasi ekrani balandligi (karta va variantlar yonma-yon — videoda yirik ko'rinadi)
T0 = datetime.datetime(2026, 12, 16, 14, 0, 0, tzinfo=datetime.timezone.utc)        # 16.12.2026 19:00 Toshkent (chorshanba; tinglash bali 14.12 dan 20)
MS = int(T0.timestamp() * 1000)
KUN = 86400000
RECT = """(q) => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect();
  return r.width ? [r.left, r.top, r.width, r.height].map(v => Math.round(v * 10) / 10) : null; }"""


def jurnal(bugun, kecha=0):
    """bugun / kecha — shu kunlardagi to'g'ri javoblar soni (har biri 10 ball)."""
    j = [['xsk%d' % i, MS - KUN - 3600000 + i * 9000, 3, 1500] for i in range(kecha)]
    j += [['xsb%d' % i, MS - 3600000 + i * 9000, 3, 1500] for i in range(bugun)]
    return json.dumps({'v': 1, 'j': j})


def bosh(j=None, xulosa=None):
    s = "window.KORISH=true;try{localStorage.setItem('kirish-ok','eed39e36');"
    # 08.12.2026: so'z kartasi variantli — to'g'ri variantni bilish uchun Takror.yarat().variant() o'raladi (natija window.__V da; i — to'g'ri
    # variant raqami). Sahifa kodiga tegilmaydi — src/build/qollanma.py BOSH dagi o'ramning o'zi
    s = ("(function(){var T;try{Object.defineProperty(window,'Takror',{configurable:true,enumerable:true,get:function(){return T;},set:function(v){T=v;"
         "try{var y=v&&v.yarat;if(y&&!y.__q){v.yarat=function(){var E=y.apply(this,arguments),f=E&&E.variant;"
         "if(f)E.variant=function(){var V=f.apply(E,arguments);window.__V=V;return V;};return E;};v.yarat.__q=1;}}catch(e){}}});}catch(e){}})();") + s
    if j: s += "if(!localStorage.getItem('takror-j'))localStorage.setItem('takror-j',%s);" % json.dumps(j)
    if xulosa: s += "if(!localStorage.getItem('takror-xulosa'))localStorage.setItem('takror-xulosa',%s);" % json.dumps(json.dumps(xulosa))
    # ilovaning o'zi uchiradigan «+10» rasmga tushmasin — videoda alohida chiziladi (aynan shu ko'rinishda)
    s += "}catch(e){};document.addEventListener('DOMContentLoaded',function(){var c=document.createElement('style');c.textContent='.ball-uch,.bu{display:none!important}';document.head.appendChild(c)});"
    return s


def main():
    assert os.path.exists(os.path.join(D, '..', '..', '..', 'fon', 'bob1.jpg')), 'fon/ yo`q — git sparse-checkout add fon (suratlar rasmga tushmay qoladi)'
    class Jim(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Jim, directory=os.path.join(D, '..', '..', '..')))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    U = 'http://127.0.0.1:%d/' % srv.server_address[1]
    EK, xato = {}, []
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'))

        def sahifa(j=None, xulosa=None, h=H):
            ctx = br.new_context(viewport={'width': W, 'height': h}, device_scale_factor=DPR, color_scheme='light', service_workers='block')
            ctx.add_init_script(bosh(j, xulosa)); ctx.route('**/api/**', lambda r: r.abort())
            pg = ctx.new_page(); pg.clock.install(time=T0)
            pg.on('pageerror', lambda e: xato.append(str(e)[:160]))
            return pg

        def ol(pg, nom, nishon, kut=700):
            pg.wait_for_timeout(kut)
            pg.screenshot(path=os.path.join(OUT, nom + '.jpg'), type='jpeg', quality=92)
            EK[nom] = {n: pg.evaluate(RECT, q) for n, q in nishon.items()}
            EK[nom]['_h'] = pg.viewport_size['height']
            yoq = [n for n, v in EK[nom].items() if not v and n != '_h']
            assert not yoq, '%s: nishon topilmadi: %s' % (nom, yoq)
            print('ekran', nom, flush=True)

        # ---- «Рейтинг»: bu hafta 280 ball (kecha 30, bugun 200 + seriya 50). 06.12.2026: tepada «Бу ҳафта сиз» (.r-tf), ro'yxatda kirganda
        #      o'z atrofi (5-o'rin: 3–7) va «↑ Тепадагиларни кўриш» (#tp); o'z qatori ro'yxatning o'zida (.r-r.men; pastdagi .r-me endi yo'q)
        #      08.12.2026: kartochka yangi ko'rinishda — o'rin (.r-to) va «N-ўринга X балл қолди» (.r-tk) kartochkada, o'z qatorida izoh yo'q
        pg = sahifa(jurnal(20, 3), {'bilgan': 46, 'must': 0, 'jami': 60})
        pg.goto(U + 'reyting.html'); pg.wait_for_selector('.r-r'); pg.wait_for_timeout(1500)
        pg.evaluate("(()=>{const n=document.getElementById('nm'); if(n) n.style.display='none';})()")      # «Намуна…» izohi faqat ko'rish manzilida chiqadi
        ol(pg, 'rey', {'seg': '.r-sg', 'hafta': '.r-sg button[data-t="h"]', 'sozlar': '.r-sg button[data-t="w"]', 'vq': '#sub',
                       'tf': '.r-tf', 'to': '.r-to', 'tk': '.r-tk', 'tp': '#tp', 'ls': '#ls', 'men': '.r-r.men', 'nav': '.q-nav'})
        pg.click('.r-sg button[data-t="w"]'); pg.wait_for_timeout(900)
        pg.evaluate("(()=>{const n=document.getElementById('nm'); if(n) n.style.display='none';})()")
        ol(pg, 'reys', {'seg': '.r-sg', 'sozlar': '.r-sg button[data-t="w"]', 's2': '#s2', 'men': '.r-r.men'})
        pg.context.close()

        # ---- «Машқ» bosh ko'rinishi: bugun 150 va 200 ball
        for nom, n in (('mq150', 15), ('mq200', 20)):
            pg = sahifa(jurnal(n))
            pg.goto(U + 'takror.html'); pg.wait_for_selector('#go'); pg.wait_for_timeout(1500); pg.evaluate('scrollTo(0,0)')
            ol(pg, nom, {'sr': '.mq-sr', 'band': '.mq-h', 'go': '#go', 'nav': '.q-nav', 'navrey': '.q-nav a[href$="reyting.html"]'})
            pg.context.close()

        # ---- «Луғат» kartasi (08.12.2026 dan variantli): savol va variantlar → to'g'ri variant bosildi (yashil, karta aylangan) → keyingi karta
        #      (to'g'ri javobda 1,5 s da o'zi o'tadi). Avval: «Кўрсатиш» (#ko) → «Билдим» (#j1)
        pg = sahifa(jurnal(4), h=KH)
        pg.goto(U + 'takror.html'); pg.wait_for_selector('#go'); pg.wait_for_timeout(1200)
        pg.click('#go'); pg.wait_for_selector('#tqv button'); pg.wait_for_timeout(500)
        assert pg.evaluate("""() => { const bs = [...document.querySelectorAll('#tqv button')], V = window.__V;
          if (!V || !V.ops || V.ops.length !== bs.length || !bs[V.i]) return false; bs[V.i].setAttribute('data-vt', '1'); return true; }"""), 'karta: to`g`ri variant topilmadi (window.__V yo`q)'
        ol(pg, 'karta1', {'kart': '.tq-c', 'vo': '#tqv', 'tv': '#tqv button[data-vt]'}, 400)
        pg.click('#tqv button[data-vt]')
        ol(pg, 'karta2', {'kart': '.tq-c'}, 850)                                    # to'g'risi yashil, karta orqasi
        ol(pg, 'karta3', {'kart': '.tq-c'}, 1900)                                   # keyingi karta
        pg.context.close()

        # ---- dars «Эъроб»i (26.11.2026 gacha «Машқ»): savol → to'g'ri javob → natija. Savol turlari (savol.js): turli savolda to'g'ri variant — o.ok
        TOGRI = "(()=>{const q=QZ[qi];return q.t?q.o.findIndex(x=>x.ok):q.o.findIndex(x=>x.w==get(q.l+'-'+q.w).v)})()"
        pg = sahifa()
        pg.goto(U + '1.html'); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2500)
        if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(500)
        pg.click('#t3'); pg.wait_for_selector('#p3 [data-x]'); pg.evaluate('scrollTo(0,0)')
        for _ in range(40):                                                         # birinchi savol — oddiy harakat savoli bo'lsin (videoda eng tushunarlisi)
            if not pg.evaluate('!!QZ[0].t'): break
            pg.evaluate('qstart()'); pg.wait_for_timeout(150)
        # 06.12.2026: 03.12 dagi «таржима йўналиши»dan keyin 1-darsda harakat savoli birinchi bo'lib chiqmasligi mumkin — boshqa tur ham bo'laveradi
        k = pg.evaluate(TOGRI)
        ol(pg, 'dq1', {'box': '.qbox', 'qo': '.qo', 'ok': '.qo button[data-x="%d"]' % k}, 1000)
        pg.click('.qo button[data-x="%d"]' % k)
        pg.wait_for_selector('.bu', state='detached')                              # ilovaning «+10» nishoni ketgach — videoda u o'zi chiziladi (video.html fly()); 2-nusxa: avval ikkalasi ustma-ust edi
        ol(pg, 'dq2', {'box': '.qbox', 'qo': '.qo', 'ok': '.qo button.ok'}, 150)
        # 30.11.2026: kirishli dars — «Асосий» savollari to'g'ri yechiladi; «Асосий тугади ✓» kartasi (.qkd, .qsc, .q80).
        # 2-nusxa (30.11.2026, foydalanuvchi: «do better video»): ilovaning o'z tabrigi («+100 Дарс ўтилди!», tg.js katta() — .bt-k) alohida
        # ekran (`dpop`), toza karta (`dres`) — tabrik ketgach; keyin bobning qolgan darslari o'tiladi va «Боб якуни» haqiqatan ochiladi
        def asosiy(tez=False):
            for _ in range(160):
                pg.wait_for_timeout(250 if tez else 900)                            # 0,7 s dan tez javob ball bermaydi (1-darsda ball kerak)
                if pg.query_selector('.qkd'): return
                if pg.query_selector('#qb:not(.hide) .pr'): pg.click('#qb .pr'); continue
                pg.click('#p3 [data-x="%d"]' % pg.evaluate(TOGRI))
            raise AssertionError('«Асосий» tugamadi')
        asosiy()
        pg.wait_for_selector('.bt-k'); pg.evaluate('scrollTo(0,0)')
        ol(pg, 'dpop', {'pop': '.bt-k', 'kd': '.qkd'}, 1100)                        # son sanab bo'lgach (0,7 s)
        pg.wait_for_selector('.bt', state='detached'); pg.evaluate('scrollTo(0,0)')
        ol(pg, 'dres', {'box': '.qbox', 'sc': '.qsc', 'q80': '.q80', 'kd': '.qkd'}, 300)

        def uyga():
            pg.goto(U + 'yol.html'); pg.wait_for_selector('.q-nav'); pg.wait_for_timeout(1300)
            pg.evaluate("(() => { const h = document.getElementById('sh'); if (h) h.hidden = true; })()")   # o'zi ochilgan varaq («Бугунги машқ») yopiladi
        YLI = '.y-li[data-i^=y]'
        for n in range(2, 9):                                                       # bobning qolgan darslari — «Боб якуни» ochilguncha
            uyga()
            if not pg.evaluate("/ўтилгач/.test(document.querySelector('%s').textContent)" % YLI): break
            pg.goto(U + '%d.html' % n); pg.wait_for_selector('#t3'); pg.wait_for_timeout(1500)
            if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(300)
            pg.click('#t3'); pg.wait_for_selector('#p3 [data-x]'); asosiy(True)
            print('dars', n, 'o`tildi', flush=True)
        else: raise AssertionError('«Боб якуни» ochilmadi')
        pg.evaluate("document.querySelector('%s').scrollIntoView({block:'center'})" % YLI)
        ol(pg, 'ybob', {'yli': YLI}, 600)
        VARAQ = """(re) => { const sh = document.getElementById('sh'); if (!sh) return false;
            let e = [...sh.querySelectorAll('*')].filter(x => /80%/.test(x.textContent) && x.getBoundingClientRect().width > 0).pop(); if (!e) return false;
            e.setAttribute('data-qol', 'yq');
            while (e.parentElement && e.parentElement !== sh && e.getBoundingClientRect().height < 250) e = e.parentElement;
            e.setAttribute('data-qol2', 'ys');
            const b = [...sh.querySelectorAll('button')].filter(x => new RegExp(re).test(x.textContent) && x.getBoundingClientRect().width > 0).pop(); if (!b) return false;
            b.setAttribute('data-qol3', 'yb'); return true; }"""
        pg.click(YLI); pg.wait_for_timeout(1000)
        assert pg.evaluate(VARAQ, 'ошлаш'), 'Боб якуни varag`i (ochiq) topilmadi'
        ol(pg, 'yak', {'ys': '[data-qol2=ys]', 'yq': '[data-qol=yq]', 'yb': '[data-qol3=yb]'}, 300)
        pg.click('[data-qol3=yb]'); pg.wait_for_selector('.y-o button, .y-g [data-n]'); pg.evaluate('scrollTo(0,0)')
        ol(pg, 'yq1', {'k': '.y-k'}, 500)
        # imtihonning 62 savoli videoga kerak emas: birinchi savolga javob berilib, saqlangan holat oxirgi savolga suriladi (namoyish holati —
        # jurnal(), xulosa kabi), oxirgi savol va natija esa ilovaning o'zida o'tadi: «Қабул қилинди» va haqiqiy «+200» tabrigi
        pg.click('.y-o button, .y-g [data-n]'); pg.wait_for_timeout(500)
        N = pg.evaluate("""() => { const k = Object.keys(localStorage).find(x => /-yak$/.test(x)); if (!k) return 0;
            const x = JSON.parse(localStorage.getItem(k)), N = x.s.length;
            const j = x.s.map((q, n) => n).filter(n => x.s[n] && !x.s[n].lug).pop();    /* 06.12.2026: oxirgi savol lug'at savoli bo'lmasin (boshqa ko'rinish) */
            if (j != null && j !== N - 1) { const t = x.s[j]; x.s[j] = x.s[N - 1]; x.s[N - 1] = t; }
            x.i = N - 1; x.n = N - 1; x.tog = N - 4; x.xato = []; x.dr = {};
            localStorage.setItem(k, JSON.stringify(x)); return N; }""")
        assert N > 10, 'saqlangan imtihon topilmadi'
        uyga(); pg.evaluate("document.querySelector('%s').scrollIntoView({block:'center'})" % YLI); pg.click(YLI); pg.wait_for_timeout(1000)
        assert pg.evaluate(VARAQ, 'Давом'), 'davom tugmasi topilmadi'      # 06.12.2026: varaqda «Ҳа, бошидан бошлаш» ham bor — u tanlanmasin
        pg.click('[data-qol3=yb]')
        try: pg.wait_for_selector('.y-o button, .y-g [data-n]', timeout=8000)
        except Exception:
            pg.screenshot(path='/tmp/olish_debug.png'); open('/tmp/olish_debug.html', 'w').write(pg.evaluate("document.querySelector('#app, main, body').innerHTML.slice(0, 6000)")); raise
        pg.click('.y-o button, .y-g [data-n]'); pg.wait_for_selector('#kn'); pg.click('#kn')
        pg.wait_for_selector('.y-nt'); pg.evaluate('scrollTo(0,0)')
        pg.evaluate("document.querySelectorAll('.y-in > section.y-c:not(.y-nt)').forEach(e => e.remove())")   # «Дарслар бўйича» — holat surilgani uchun to'liq emas (faqat oxirgi savol), videoda ko'rsatilmaydi
        ol(pg, 'ynat', {'nt': '.y-nt'}, 120)                                        # tabrikdan oldin (yol.html: 450 ms)
        pg.wait_for_selector('.bt-k')
        ol(pg, 'ypop', {'pop': '.bt-k', 'nt': '.y-nt'}, 1100)
        pg.wait_for_selector('.bt', state='detached')
        uyga()                                                                      # «Китоб якуни» qatori (hali yopiq — qayerdaligi ko'rsatiladi)
        assert pg.evaluate("""() => { const e = [...document.querySelectorAll('.y-li[data-i^=y]')].filter(x => /китоб якуни/i.test(x.textContent)).pop();
            if (!e) return false; e.setAttribute('data-qol', 'ykit'); e.scrollIntoView({block: 'center'}); return true; }"""), '«Китоб якуни» qatori topilmadi'
        ol(pg, 'ykit', {'yli': '[data-qol=ykit]'}, 600)
        pg.context.close()

        # ---- xato javob (ball ayrilmaydi) — alohida toza holatda, dars natijasiga ta'sir qilmasin
        pg = sahifa()
        pg.goto(U + '1.html'); pg.wait_for_selector('#t3'); pg.wait_for_timeout(2500)
        if pg.query_selector('.tsk'): pg.click('.tsk'); pg.wait_for_timeout(500)
        pg.click('#t3'); pg.wait_for_selector('#p3 [data-x]'); pg.evaluate('scrollTo(0,0)')
        for _ in range(40):
            if not pg.evaluate('!!QZ[0].t'): break
            pg.evaluate('qstart()'); pg.wait_for_timeout(150)
        k = pg.evaluate(TOGRI); x = 0 if k else 1
        ol(pg, 'dx1', {'box': '.qbox', 'no': '.qo button[data-x="%d"]' % x}, 1000)
        pg.click('.qo button[data-x="%d"]' % x)
        ol(pg, 'dx2', {'box': '.qbox', 'no': '.qo button[data-x="%d"]' % x, 'ok': '.qo button[data-x="%d"]' % k, 'res': '#qf'}, 400)
        pg.context.close()

        # ---- «Эшитиш» (06.12.2026: bugun 23 daqiqa tinglangan — sarlavha yonida «+460 · 23 дақ.», #bes)
        ej = json.dumps({'v': 1, 'j': [['xm', MS - 3000000 + i * 300000, 0, 5] for i in range(4)] + [['xm', MS - 600000, 0, 3]]})
        pg = sahifa(ej)
        pg.goto(U + 'tinglash.html?d=1'); pg.wait_for_timeout(2500)
        ol(pg, 'esh', {'play': '#bpl', 'bes': '#bes'}, 300)
        pg.context.close()
        br.close()
    assert not xato, 'sahifa xatosi: %s' % xato[:5]
    open(os.path.join(D, 'ekran.js'), 'w').write('window.EK=' + json.dumps(EK, ensure_ascii=False) + ';')
    print('tayyor:', len(EK), 'ekran')


if __name__ == '__main__':
    main()
