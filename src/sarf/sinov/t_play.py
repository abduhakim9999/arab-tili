from playwright.sync_api import sync_playwright
import json, sys
K = sys.argv[1] if len(sys.argv) > 1 else 'b1/m-أسر'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page()
    pg.goto('http://127.0.0.1:8766/sarf.html')
    pg.evaluate("localStorage.setItem('kirish-ok','eed39e36')")
    pg.goto('http://127.0.0.1:8766/sarf.html#' + K)
    pg.wait_for_timeout(1500)
    pg.evaluate("""(K)=>{sheet(byId(K).v,'mm');window.LOG=[];var o=AU;}""", K)
    pg.evaluate("""()=>{playAll();var iv=setInterval(function(){if(!PLAY){clearInterval(iv);window.DONE={t:AU.currentTime,paused:AU.paused}}},20)}""")
    for _ in range(40):
        pg.wait_for_timeout(500)
        d = pg.evaluate("window.DONE||null")
        if d: break
    pg.wait_for_timeout(1200)
    r = pg.evaluate("""(K)=>{var s=byId(K).v.au.s;return {stop:window.DONE,after:AU.currentTime,paused:AU.paused,mmEnd:s.mm[13][1],mjStart:s.mj[0][0]}}""", K)
    print(K, json.dumps(r))
    b.close()
