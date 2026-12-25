#!/usr/bin/env python3
"""Yangi tarkib ko'rinishi (tarkib3.js) — darslarni avtomat tekshirish (19.11.2026). docs/tarkib-korinishi.md 12.
    python3 src/build/t3tekshir.py 10 97      (repo ildizidan; raqamsiz — hamma NN.html; --tez — so'zlarni bosmasdan, «joyla»da)
O'zi localhost server ochadi (Playwright + Chrome). Har dars: Таркиб yoqiladi, har so'z va har «Қоидалар» qatori bosiladi.
XATO (chiqish kodi 1): JS xato, IRB'siz so'z, so'z oynasi ochilmaydi, QMP dagi qoida QT da yo'q, sahifada tarkib3.js yo'q,
    yashirin so'z (كَائِنٌ …) gap boshidagi وَ / فَـ dan OLDIN turibdi (`ghvav`; to'g'risi — وَ(كَائِنٌ) مِنْ …, 13.12.2026).
    kana / inna ipi (`kanaip`, 18.12.2026): «X нинг исми / хабари» so'zi kana / inna ga ulanmagan yoki ismi kana / inna dan oldinda
    (102/3 السَّبَبُ أَنَّ فَوَائِدَ … — ip السَّبَبُ ga borardi; docs/tarkib-korinishi.md «Kana / inna ipi").
    zamir rangi (`zamirrang`, 25.12.2026, foydalanuvchi, 102/2 كُنْتَ: «hammasini tuzat va bundan keyin bunday bo'lmaydigan bo'lsin»):
    har zamir (كُنْتَ dagi تَ, يَأْكُلُونَ dagi و, مَعَكَ dagi كَ) alohida bo'lak va izohidagi vazifasi rangida; vazifasi tanilmasa ham — XATO;
    ta'kid olmoshi ta'kidlangan zamir rangida, fasl — qora. Kutilgan rang tarkib3.js dan mustaqil, IRB matnidan olinadi.
ESLATMA (ko'rib chiqiladi): rangsiz so'z; nishonsiz mubtado / xabar / kana-inna ismi va xabari (sim ulanmagan)."""
import sys, os, re, json, glob, socket, threading, functools, http.server
from playwright.sync_api import sync_playwright

ROOT = os.getcwd()
TEZ = '--tez' in sys.argv   # bosishsiz (har so'z bosilmaydi) — «joyla»da deploy.sh chaqiradi (13.12.2026)
nums = [int(a) for a in sys.argv[1:] if a.isdigit()] or sorted(int(os.path.basename(f)[:-5]) for f in glob.glob('[0-9]*.html'))

JS = r'''()=>{
  const W=T3.WD(), R=T3.RELS(), o={irbsiz:[],rangsiz:[],oynasiz:[],nishonsiz:[],qtsiz:[],soz:0};
  const tx=e=>e?(e.textContent||'').trim():'';
  for(const k in W){const w=W[k];o.soz++;
    if(!w.E||!w.E.k||!w.E.k.length){o.irbsiz.push(k+' '+tx(w.e));continue}
    if(!w.harf&&(!w.mc||w.mc=='0'||w.mc=='?')&&!/фасл|ажратиш/.test(w.role||''))o.rangsiz.push(k+' '+tx(w.e)+' ['+(w.role||'')+']');
    try{if(!T3.zt(k))o.oynasiz.push(k+' '+tx(w.e))}catch(e){o.oynasiz.push(k+' '+tx(w.e)+' '+e.message)}}
  for(const k in R){const r=R[k],w=W[k];if(!w||(r.tg&&r.tg.length))continue;
    if(/^(мубтадо|хабар)$|нинг (исми|хабари)$/.test(w.role||''))o.nishonsiz.push(k+' '+tx(w.e)+' ['+w.role+']')}
  o.ghvav=[];document.querySelectorAll('#tx .ws span.t3h').forEach(g=>{if(g.parentNode.matches('span[data-i]'))return;let n=(g.closest('.ws > *')||g).nextElementSibling;while(n&&(n.classList.contains('t3h')||n.matches('.tjj.tjh')))n=n.nextElementSibling;
    const s=n&&(n.matches('span[data-i]')?n:n.querySelector('span[data-i]')),w=s&&W[s.getAttribute('data-i')];
    if(w&&w.rows&&w.rows.length>1&&w.rows[0].k=='h'&&/^[وف][\u064E]?$/.test(w.rows[0].t))o.ghvav.push(s.getAttribute('data-i')+' '+tx(g))});
  /* kana / inna ipi (18.12.2026, foydalanuvchi: 102/3 «… bunday bo'lmasin to'zat hammasini», «bunaqa xato bo'lmaydimi»):
     «X нинг исми / хабари» so'zi kana / inna ga ulangan bo'lsin; ismi kana / inna dan OLDIN turmasin */
  o.kanaip=[];const KN=w=>!!w&&(w.mc=='cz'||!!w.knh),ky=e=>{const s=e&&e.closest?e.closest('[data-i]'):null;return s?s.getAttribute('data-i'):''};
  for(const k in W){const w=W[k];if(!/[\u0600-\u06FF] нинг (иккинчи )?(исми|хабари)$/.test(w.role||''))continue;
    const r=R[k],sw=r&&r.src?W[ky(r.src[0])]:null;
    if(!r||!r.tg||!r.tg.length||!KN(sw))o.kanaip.push(k+' '+tx(w.e)+' ['+w.role+'] — kana / inna ga ulanmagan')}
  for(const k in R){const r=R[k],sk=ky(r.src&&r.src[0]),sw=W[sk];if(!KN(sw)||sk!==k)continue;
    (r.tg||[]).forEach((t,j)=>{if((r.tl||[])[j]!='исми')return;const tw=W[ky(t)];if(tw&&tw.L==sw.L&&tw.i<sw.i)o.kanaip.push(k+' '+tx(sw.e)+' — исми олдинда ('+ky(t)+')')})}
  /* zamir rangi — tarkib3.js dagi roleC / split dan mustaqil hisob (25.12.2026) */
  o.zamirrang=[];const B=s=>String(s).replace(/[ًٌٍَُِّْٰـ]/g,'').replace(/[^\u0621-\u064A\u0671]/g,'').replace(/[أإآٱ]/g,'ا');
  const RC=u=>/фоил/.test(u)&&!/фоилдан/.test(u)?'co':/мафъул/.test(u)?'cb':/музофун илайҳ|мажрур|жар ўринда/.test(u)?'cj':/исми|мубтадо/.test(u)?'cm':/хабар/.test(u)?'cx':'';
  const zq=u=>String(u).replace(/;.*$/,'').replace(/^.*?замири?( бўлиб)?,?\s*(у\s)?/,'').replace(/\([^)]*\)/g,'');
  for(const k in W){const w=W[k];((w.E&&w.E.k)||[]).forEach(x=>{const t=x[0],u=x[1];if(!t||!(/замир/.test(u.split(',')[0])&&!/феъл|ҳарфи/.test(u.split(',')[0])||/^жамъ вови/.test(u)))return;
    let c=RC(/^жамъ вови/.test(u)?u:zq(u)),m;
    if(/фасл замир|ажратиш \(фасл\)/.test(u))c='0';
    else if((m=u.match(/замир бўлиб (?:(\S+) даги )?(мустатир замир|\S+) ?дан таъкид/))){c='';
      for(let i=w.i-1;i>=0&&!c;i--){const h=W[w.L+'-'+i];if(!h||(m[1]&&B(tx(h.e)).indexOf(B(m[1]))<0))continue;
        for(const y of (h.E&&h.E.k)||[]){if(/^мустатир/.test(m[2])){const q=y[1].match(/мустатир замир(.*)$/);if(q)c=/исми/.test(q[1])?'cm':'co'}else if(y[0]&&B(y[0])==B(m[2])&&/замир/.test(y[1]))c=RC(zq(y[1]))}}}
    const q=[...w.e.querySelectorAll('.q3')].filter(e=>B(e.textContent)==B(t)),ok=c&&q.some(e=>e.classList.contains('n-'+c));
    if(!ok)o.zamirrang.push(k+' '+tx(w.e)+' — '+t+' '+(c?'kerak '+c+', '+(q.length?'hozir '+q.map(e=>(e.className.match(/n-(\S+)/)||[])[1]).join('/'):'ajralmagan'):'vazifasi tanilmadi: '+u.slice(0,50)))})}
  const Q=window.QMP||{},T=window.QT||{},s=new Set();for(const g in Q)(Q[g]||[]).forEach(q=>{if(!T[q])s.add(q)});o.qtsiz=[...s];
  return o}'''
CLICK = r'''async()=>{const sl=()=>new Promise(r=>setTimeout(r,0));let n=0;
  for(const e of document.querySelectorAll('#tx .ws span[data-i]')){e.dispatchEvent(new MouseEvent('click',{bubbles:true}));if(++n%40==0)await sl()}
  for(const h of document.querySelectorAll('.nqb .nq-h')){h.click();for(const r of h.parentNode.querySelectorAll('.nq-r')){r.click();n++}}
  document.body.click();return n}'''


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
xato = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n in nums:
        if 'tarkib3.js' not in open('%d.html' % n, encoding='utf-8').read():
            print('%d: XATO — tarkib3.js ulanmagan' % n); xato += 1; continue
        pg = b.new_page(viewport={'width': 390, 'height': 844})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
        pg.goto('http://127.0.0.1:%d/%d.html' % (port, n)); pg.wait_for_timeout(1200)
        pg.evaluate('bol()'); pg.wait_for_timeout(600)
        r = pg.evaluate(JS); r['bosildi'] = 0 if TEZ else pg.evaluate(CLICK); pg.wait_for_timeout(0 if TEZ else 300)
        r['jsxato'] = sorted(set(errs)); pg.close()
        bad = [k for k in ('jsxato', 'irbsiz', 'oynasiz', 'qtsiz', 'ghvav', 'kanaip', 'zamirrang') if r[k]]
        xato += len(bad)
        print('%d: %d so\'z, %d bosildi — %s' % (n, r['soz'], r['bosildi'], 'XATO: ' + ', '.join(bad) if bad else 'xatosiz'))
        for k in bad + ['rangsiz', 'nishonsiz']:
            if r[k]: print('   %s (%d): %s' % (k, len(r[k]), ' | '.join(r[k][:12])))
    b.close()
srv.shutdown()
sys.exit(1 if xato else 0)
