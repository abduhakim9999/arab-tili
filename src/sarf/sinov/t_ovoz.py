from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    err = []
    pg.on('pageerror', lambda e: err.append(str(e)))
    pg.goto('http://127.0.0.1:8766/sarf.html')
    pg.evaluate("localStorage.setItem('kirish-ok','eed39e36')")
    pg.goto('http://127.0.0.1:8766/sarf.html')
    pg.wait_for_timeout(1500)
    for K in ['b2/m-قول','b1/m-أسر','b1/m-وعد','b1/m-وقي','b1/m-بيع','b1/m-ضرب','b1/m-فرر','b1/m-يسر']:
     r = pg.evaluate("""async(K)=>{var v=byId(K).v;var a=new Audio(v.au.f);
      await new Promise(function(ok,no){a.onloadedmetadata=ok;a.onerror=function(){no('err')};setTimeout(ok,5000)});
      var s=v.au.s,bad=[];Object.keys(v.T).forEach(function(k){if(v.T[k]&&s[k]&&s[k].length!=v.T[k].length)bad.push(k)});
      return {f:v.au.f,dur:a.duration,mm0:s.mm[0],last:s.nafyj[13],bad:bad,kat:Object.keys(s).length}}""", K)
     print(K, json.dumps(r, ensure_ascii=False))
    print('XATOLAR:', err or "yo'q")
    b.close()
