var SIGA=DATA.siga,LS=DATA.lessons;
var CAT=[['mm','1 · Мозий'],['rm','2 · Музорий'],['foil','3 · Исми фоил'],['maful','4 · Исми мафъул'],['jahd','5 · Жаҳд'],['nafy','6 · Нафий'],
 ['amr','7 · Амри ҳозир'],['ag','8 · Амри ғоиб'],['nahy','9 · Наҳий'],['zm','10 · Замон, макон'],['ol','11 · Исми олат'],['tf','12 · Исми тафзил']];
var MJ={mm:'mj',rm:'rj',jahd:'jahdj',nafy:'nafyj',ag:'agj',nahy:'nahyj'},SM='m';
function curK(v){v=v||SV;var j=MJ[SC];return (SM=='j'&&j&&v.T[j]&&!v.l)?j:SC}
var CFULL={mm:'Феъли мозий',rm:'Феъли музорий',foil:'Исми фоил',maful:'Исми мафъул',jahd:'Феъли жаҳд',nafy:'Феъли нафий',amr:'Амри ҳозир',ag:'Амри ғоиб',nahy:'Наҳий',zm:'Исми замон ва макон',ol:'Исми олат',tf:'Исми тафзил',mj:'Мозий мажҳул',rj:'Музорий мажҳул',agj:'Амри ғоиб мажҳул',nahyj:'Наҳий мажҳул'};
var CN=CFULL;
var K12=['mm','rm','foil','maful','jahd','nafy','amr','ag','nahy','zm','ol','tf'];
var MAJ={mj:1,rj:1,maful:1,agj:1,nahyj:1,jahdj:1,nafyj:1};
var ISMS=['муз. вохид','муз. тасния','муз. жамъ','муан. вохида','муан. тасния','муан. жамъ'],ZL=['вохид','тасния','жамъ'];
var ROWS={amr:[6,7,8,9,10,11],ag:[0,1,2,3,4,5,12,13]};
var L12=['Феъли мозий','Феъли музорий','Исми фоил','Исми мафъул','Феъли жаҳд','Феъли нафий','Амри ҳозир','Амри ғоиб','Наҳий','Исми замон ва макон','Исми олат','Исми тафзил'];
var ST={};try{ST=JSON.parse(localStorage.getItem('sarf-holat')||'{}')||{}}catch(e){}
function save(){try{localStorage.setItem('sarf-holat',JSON.stringify(ST))}catch(e){}}
function $(s){return document.querySelector(s)}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
function A(s){return '<span class="ar">'+s+'</span>'}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
/* o'zak harflari: shakllarda 1,2,3 raqamlari bilan belgilangan */
function P(f,r){return f.replace(/[123]/g,function(d){return r[d-1]})}
function C(f,r){return P(f,r)}
function bare(s){return String(s).replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim()}
function allV(){var a=[];LS.forEach(function(L){L.models.concat(L.verbs).forEach(function(v){a.push({L:L,v:v,id:v.id})})});return a}
/* barqaror ID (02.12.2026): «b2/m-قول», «b2/v-دوم»; eski raqamli manzil (#b2/v39, eski xato yozuvi) — DATA.old orqali */
function byId(id){if(id&&DATA.old.hasOwnProperty(id))id=DATA.old[id];var r=null;allV().forEach(function(x){if(x.id==id)r=x});return r}

/* ---------- ovoz ---------- */
var AU=null,AUt=0,TTS=null;
try{if(window.speechSynthesis&&typeof SpeechSynthesisUtterance!='undefined')TTS=speechSynthesis}catch(e){}
function arVoice(){if(!TTS)return null;var vs=TTS.getVoices()||[];for(var i=0;i<vs.length;i++)if(/^ar/i.test(vs[i].lang))return vs[i];return null}
if(TTS)try{TTS.getVoices();TTS.onvoiceschanged=function(){}}catch(e){}
function audioOf(v,cat,i){var a=v.au&&v.au.s[cat];return a&&a[i]?a[i]:null}
function canSay(v,cat){var a=v.au&&v.au.s[cat];return (a&&a.length==v.T[cat].length&&a.every(Boolean))||!!arVoice()}
var AUF='';
/* to'xtash nuqtasi (02.12.2026): shakl oxiridan +0,3 s, lekin fayldagi KEYINGI shakl boshidan (boshqa bo'lim bo'lsa ham) 0,06 s oldin —
   aks holda ma'lum oxirida majhulning boshi eshitilardi. Tekshiruv RAF va 30 ms taymer bilan (biri sekinlashsa ham to'xtaydi). */
function stA(a){if(!a._st){var s=[];Object.keys(a.s).forEach(function(k){var x=a.s[k];(typeof x[0]=='number'?[x]:x).forEach(function(g){if(g)s.push(g[0])})});
  a._st=s.sort(function(p,q){return p-q})}return a._st}
function cutAt(a,e){var s=stA(a),nx=Infinity;for(var i=0;i<s.length;i++)if(s[i]>e+.01){nx=s[i];break}return Math.max(e+.02,Math.min(e+.3,nx-.06))}
var TCK=0;
function watch(end,fin){clearInterval(TCK);function ok(){if(!AU)return true;if(AU.ended){clearInterval(TCK);fin&&fin();return true}
    if(AU.paused){clearInterval(TCK);return true}
    if(AU.currentTime>=end){AU.pause();clearInterval(TCK);cancelAnimationFrame(RAF);fin&&fin();return true}return false}
  TCK=setInterval(ok,30);(function w(){if(!ok())RAF=requestAnimationFrame(w)})()}
function playSeg(a,seg,done){au({au:a});AU.currentTime=Math.max(0,seg[0]-.04);var p=AU.play();if(p&&p.catch)p.catch(function(){});
  watch(cutAt(a,seg[1]),done)}
function say(v,cat,i,done){
  stopSay();var seg=audioOf(v,cat,i),f=P(v.T[cat][i],v.r||'');
  if(seg){playSeg(v.au,seg,done);return}
  var vo=arVoice();if(!vo){done&&setTimeout(done,600);return}
  var u=new SpeechSynthesisUtterance(f);u.voice=vo;u.lang=vo.lang;u.rate=.8;u.onend=function(){done&&done()};TTS.speak(u);
}
var RAF=0;
function au(v){if(!AU||AUF!=v.au.f){if(AU)AU.pause();AU=new Audio(v.au.f);AU.preload='auto';AUF=v.au.f}return AU}
function stopSay(){clearTimeout(AUt);cancelAnimationFrame(RAF);clearInterval(TCK);if(AU)AU.pause();try{TTS&&TTS.cancel()}catch(e){}}

/* ---------- «Ўрганиш» darslari (05.12.2026, docs/sarf-reja.md 3.13, 4.1; matni src/sarf/darslar.py, build_sarf.py darslar()) ----------
   Foydalanuvchi: «Avval shu 7 taga kirishdan oldin… o'rgatadigan mavzular» → maket → «Qoidada ham o'rganadigan narsa, O'rganishda ham…
   muvofiqlashtirish kerak» → «Qil». Har bilim bitta joyda: umumiy — shu darslarda; bobniki — «Қоида»; qismniki — qism oynasi.
   Bosh sahifada blok (darsBlok), dars sahifasi — #dN (dars), qism qatori → #b1/q-<tur> (lesson() qism oynasini ochadi).
   O'tilgani — ST.dars[N] (mashqning hamma savoli javoblangach). */
var DN=0;
function darsBlok(){var D=DATA.darslar,dn=ST.dars||{},n=D.l.length;
  var h='<p class="note pp">'+D.jami+' дарс · асослардан бошлаб</p><div>';   /* «Ўрганиш» yorlig'i (05.12.2026) — sarlavha yorliqning o'zi */
  D.l.forEach(function(L){h+='<a class="it" href="#d'+L.n+'"><div class="nb">'+L.n+'</div><div class="md">'+A(L.ar)+'<small><b>'+L.t+'</b> · '+L.s+'</small>'+
    (dn[L.n]?'<span class="pg ok">✓ Ўтилди</span>':'')+'</div></a>'});
  if(D.jami>n)h+='<div class="it lk"><div class="nb">'+(n+1)+'–<br>'+D.jami+'</div><div class="md"><b class="dt">'+(n+1)+'–'+D.jami+'-дарслар</b><small>тез орада</small></div></div>';
  return h+'</div>'}
/* so'z: [ ] ichidagi bo'lak — qo'shimcha harf (.af, harf ulanishi — seg) */
function wseg(s){var w=[];s.replace(/\[([^\]]*)\]|[^\[]+/g,function(m,a){w.push(a!=null?[a,'af']:[m,''])});return seg(w)}
/* o'zak kataklari, tagida ف ع ل; o'zgacha o'rin (hamza, illat harfi, takror) — katak bo'yalgan (nomCard bilan bir xil) */
function ozk(r){var H='ءأإؤئ',a=r.split('');
  return '<div class="ozk">'+a.map(function(c,i){var h=H.indexOf(c)>=0;return '<div'+(h||c=='و'||c=='ي'||(i&&a[1]==a[2])?' class="h"':'')+'><span class="ar">'+(h?'ء':c)+'</span><small class="ar">'+'فعل'.charAt(i)+'</small></div>'}).join('')+'</div>'}
function daraxt(){var X=DATA.darslar.daraxt;
  function bx(a,c){return '<div class="dx '+c+'"><b>'+a[0]+'</b><small>'+a[1]+'</small>'+a[2].map(function(t){return '<p>'+t+'</p>'}).join('')+'</div>'}
  return '<p><b>1-савол.</b> '+arx(X.q)+'</p><div class="dxg">'+bx(X.yoq,'y')+bx(X.bor,'b')+'</div>'}
function kch(s){return s.charAt(0).toLowerCase()+s.slice(1)}   // «Кам, нуқсонли» → «кам, нуқсонли» (tiredan keyin)
function qrow(x,n,ar,mn,c){return '<a class="qr'+(c||'')+'" href="#'+x.id+'/q-'+x.t+'"><div class="qz">'+ozk(x.r)+'<b class="ar">'+x.f+'</b></div><div class="qn"><b class="ar">'+ar+'</b><small>'+n+' — '+kch(mn)+'</small>'+(x.yn?'<small class="yn">Бошқа номи: '+x.yn+'</small>':'')+'</div><span class="tg">›</span></a>'}
function qismlar(){var Q=DATA.darslar.qism;
  return Q.map(function(g,gi){return '<div class="card qg"><div class="qgh"><b class="ar">'+g.ar+'</b><small><b>'+g.g+' — '+g.rows.length+' қисм</b>'+g.gi+'</small></div>'+
    g.rows.map(function(r){if(r.it.length==1)return qrow(r.it[0],r.n,r.ar,r.mn);
      return '<div class="qr hd"><div class="qn"><b class="ar">'+r.ar+'</b><small>'+r.n+' — '+kch(r.mn)+': '+r.iz+'</small><small class="yn">Икки хили бор:</small></div></div>'+
        r.it.map(function(x){return qrow(x,x.tn,x.ar,x.mn,' sub')}).join('')}).join('')+
    (gi==Q.length-1?'<p class="note">Қисмни босинг — номи, сарфи сағири, ўзгаришлари ва феъллари очилади.</p>':'')+'</div>'}).join('')}
function dars(n){
  var D=DATA.darslar,L=D.l.filter(function(x){return x.n==n})[0];if(!L)return home();
  DN=n;ST.lp='d'+n;save();var o='',op=0;
  function cl(){if(op){o+='</div>';op=0}}
  L.b.forEach(function(b,i){var k=b[0];
    if(k=='h'){cl();o+='<div class="card dr"><h3>'+b[1]+'</h3>';op=1;return}
    if(k=='qismlar'){cl();o+=qismlar();return}
    if(k=='dq'||k=='nomlar'){if(op!=2){cl();o+='<div class="card drs">';op=2}
      var ps=k=='nomlar'?D.nomlar.concat(b[2]||[]):b[2];
      o+='<div class="dq"><button onclick="this.parentNode.classList.toggle(\'on\')"><span>'+b[1]+'</span><i>›</i></button><div class="db">'+
        ps.map(function(p){return '<p'+(p.charAt(0)=='•'?' class="li"':'')+'>'+arx(p)+'</p>'}).join('')+'</div></div>';return}
    if(op!=1){cl();o+='<div class="card dr">';op=1}
    if(k=='p')o+='<p>'+arx(b[1])+'</p>';
    else if(k=='m')o+='<p class="note c">'+b[1]+'</p>';
    else if(k=='verse')o+='<div class="verse">'+arx(b[1])+'</div>';
    else if(k=='soz')o+='<div class="sz">'+b[1].map(function(x){return '<div><span class="ar">'+wseg(x[0])+'</span><small>'+x[1]+'</small></div>'}).join('')+'</div>';
    else if(k=='ozak')o+=ozk(b[1])+(b[2]?'<p class="note c">'+arx(b[2])+'</p>':'');
    else if(k=='vazn')o+='<div class="vz2">'+b[1].map(function(x){return '<div><span class="ar">'+wseg(x[0])+'</span><i>→</i><span class="ar">'+wseg(x[1])+'</span></div>'}).join('')+'</div>';
    else if(k=='topish')o+='<div class="tp2">'+b[1].map(function(x){return '<div><span class="ar">'+x[0]+'</span><i>→</i><span class="ar">'+x[1]+'</span><i>→ ўзаги</i><span class="ar oz">'+x[2].split('').join(' ')+'</span></div>'}).join('')+'</div>';
    else if(k=='daraxt')o+=daraxt();
  });
  cl();
  if(L.q&&L.q.length)o+='<div class="card dm"><h3>Машқ</h3>'+kat(L.q.length,'dmk')+L.q.map(function(q,i){
    return '<div class="q" id="dmi'+i+'"><div class="qt">'+(i+1)+'-савол · '+q[0]+'</div>'+(q[1]?'<div class="qa">'+A(q[1])+'</div>':'')+
      '<div class="op">'+shuffle(q[2].map(function(t,j){return [t,j]})).map(function(x){return '<button data-ok="'+(x[1]?0:1)+'" onclick="dmA(this,'+i+')">'+arx(x[0])+'</button>'}).join('')+'</div>'+
      '<div class="ex" hidden>'+arx(q[3])+'</div></div>'}).join('')+'<div id="dmd">'+(ST.dars&&ST.dars[n]?'<p class="dmf">✓ Ўтилган дарс</p>':'')+'</div></div>';
  var nx=D.l.filter(function(x){return x.n==n+1})[0];
  o+=nx?'<a class="sbtn full" href="#d'+nx.n+'">Кейинги дарс: '+A(nx.ar)+' ›</a>':'<a class="sbtn full ln" href="#">Бош саҳифа</a>';
  $('#app').innerHTML='<div class="top"><a class="bk" href="#">‹</a><div class="tt"><h1>'+A(L.ar)+'</h1><p>'+n+'-дарс · '+L.t+' · Ўрганиш</p></div></div>'+o;
}
function dmA(b,i){var w=$('#dmi'+i);if(!w||w.classList.contains('dn'))return;w.classList.add('dn');
  var ok=b.getAttribute('data-ok')=='1';b.classList.add(ok?'ok':'no');var k=document.querySelectorAll('#dmk i')[i];if(k)k.className=ok?'ok':'no';
  if(!ok)[].forEach.call(w.querySelectorAll('button'),function(x){if(x.getAttribute('data-ok')=='1')x.classList.add('ok')});
  w.querySelector('.ex').hidden=false;
  if(document.querySelectorAll('.dm .q').length==document.querySelectorAll('.dm .q.dn').length){ST.dars=ST.dars||{};ST.dars[DN]=1;save();
    $('#dmd').innerHTML='<p class="dmf">✓ Дарс тугади</p>'}}
/* ---------- bosh sahifa ---------- */
function home(){
  var h='<div class="top"><a class="bk" href="./">‹</a><div class="tt"><h1>Сарф</h1></div></div>';
  /* bosh karta (06.12.2026; foydalanuvchi skrinshoti: «nimani takomillashtirsak bo'ladi» → maket → «Qil»): 4 ta raqam katagi («очиқ боб», «боб жами», «феъл»,
     «машқ —») olib tashlandi; «N дарсдан M таси ўтилди» + chiziq — birorta dars o'tilmagan bo'lsa chiqmaydi («3/20» kabi «/» yozuvi ishlatilmaydi).
     «Давом этиш» — oxirgi ochilgan joy: ST.lp = 'dN' («Ўрганиш» darsi, dars() qo'yadi) yoki bob id (lesson() qo'yadi); eski o'quvchida — ST.last (bob);
     hech narsa ochilmagan bo'lsa — «Бошлаш: 1-дарс». */
  var D=DATA.darslar,dn=D.l.filter(function(x){return (ST.dars||{})[x.n]}).length,lp=ST.lp||ST.last||'';
  var dl=D.l.filter(function(x){return 'd'+x.n==lp})[0],bl=!dl&&LS.filter(function(x){return x.id==lp})[0],go;
  if(dl)go='▶ Давом этиш: '+dl.n+'-дарс <a-r>'+A(dl.ar)+'</a-r>';
  else if(bl)go='▶ Давом этиш: '+bl.n+' '+A(bl.m);
  else{dl=D.l[0];go='▶ Бошлаш: '+dl.n+'-дарс '+A(dl.ar)}
  h+='<div class="hero2"><div class="ha ar">عِلْمُ الصَّرْفِ</div>'+
    (dn?'<div class="hp"><span>'+D.jami+' дарсдан '+dn+' таси ўтилди</span><div class="hpb"><i style="width:'+Math.max(3,Math.round(dn*100/D.jami))+'%"></i></div></div>':'')+
    '<a class="hgo" href="#'+(dl?'d'+dl.n:bl.id)+'">'+go.replace(/<\/?a-r>/g,'')+'</a></div>';
  /* ikki yorliq (05.12.2026, docs/sarf-reja.md 3.1, 3.13; foydalanuvchi: «o'rganish bilan fe'llar qo'shilib ketgan… fe'llar papka bo'lib…
     alohida bo'lsa» → maket → «Qil»): «Ўрганиш» — darslar ketma-ket; «Боблар» — qidiruv, takror va 22 bob papkalari. Birinchi kirishda «Ўрганиш»,
     keyin oxirgi tanlangani (ST.htab). */
  h+='<div class="tbs ht" id="htb"><button data-t="o">Ўрганиш</button><button data-t="b">Боблар</button></div><div id="hc"></div>';
  $('#app').innerHTML=h;
  [].forEach.call(document.querySelectorAll('#htb button'),function(x){x.onclick=function(){htab(x.getAttribute('data-t'))}});
  htab(ST.htab=='b'?'b':'o');
}
function htab(t){ST.htab=t;save();
  [].forEach.call(document.querySelectorAll('#htb button'),function(x){x.classList.toggle('on',x.getAttribute('data-t')==t)});
  var el=$('#hc');
  if(t=='o'){el.innerHTML=darsBlok();return}
  var h='<div class="srch"><input id="q" type="search" placeholder="Феъл қидириш: بَاعَ ёки сотмоқ" autocomplete="off"><p class="note hz">Ҳаракатсиз ёзсангиз ҳам топади</p></div><div id="qr"></div>';
  var due=(ST.err||[]).length;
  var eL=LS[0].id;(ST.err||[]).some(function(e){if(typeof e[0]=='string'){eL=e[0].split('/')[0];return true}});
  if(due)h+='<a class="it rv" href="#'+eL+'/m"><div class="nb">↻</div><div class="md"><b>Такрор</b><small>Хато қилинган '+due+' та шакл сизни кутяпти</small></div></a>';
  el.innerHTML=h+papkalar();
  $('#q').oninput=function(){search(this.value,$('#qr'))};
  [].forEach.call(el.querySelectorAll('details[data-k]'),function(d){d.addEventListener('toggle',function(){ST.pap=ST.pap||{};ST.pap[d.getAttribute('data-k')]=d.open?1:0;save()})});
}
/* 22 bob papkalari (DATA.papka, build_sarf.py PAPKA): papka → (kichik papka) → bob. Ochiq boblar — sulosiy mujarrad papkasida birinchi;
   ochiq/yopiqligi eslab qolinadi (ST.pap; birinchi marta faqat sulosiy mujarrad ochiq). */
function qsoni(L){var q={};L.models.forEach(function(m){q[m.t.replace(/_.*/,'')]=1});return Object.keys(q).length}
function papkalar(){
  var P=ST.pap||{};
  function op(k,d){return (P[k]!=null?P[k]:d)?' open':''}
  function lk(x){var n=/^\d/.test(x[0]);   /* mujarrad: raqam + namuna; mazid/ruboiy: masdar nomi + vazn, namunasi kichik */
    return '<div class="it lk">'+(n?'<div class="nb">'+x[0].replace(/-.*/,'')+'</div>':'')+'<div class="md">'+(n?A(x[2])+'<small class="vz">'+A(x[1])+' · тез орада</small>':A(x[3])+'<small class="vz">'+A(x[1])+' · '+A(x[2])+'</small><small>'+x[0]+' · тез орада</small>')+'</div></div>'}
  function pap(g,lev){
    var h='<details class="pap'+(lev?' ic':'')+'" data-k="'+g.k+'"'+op(g.k,g.k=='sm')+'><summary><span class="pc">'+(g.s||(g.b||[]).length)+' боб</span><b class="ar pn">'+g.ar+'</b><small class="ps">'+g.n+(g.m?' · '+g.m:'')+'</small></summary><div class="pb">';
    if(g.k=='sm')LS.forEach(function(L){var p=ST[L.id]||{},nv=L.verbs.length+L.models.length;
      h+='<a class="it" href="#'+L.id+'"><div class="nb">'+L.n.replace(/-.*/,'')+'</div><div class="md">'+A(L.m)+'<small class="vz">'+A(L.ar)+'</small>'+
        '<small>'+nv+' феъл · '+qsoni(L)+' қисм</small>'+(p.best!=null?'<span class="pg">Машқ: '+p.best+'%</span>':'')+'</div></a>'});
    (g.b||[]).forEach(function(x){h+=lk(x)});
    (g.sub||[]).forEach(function(x){h+=pap(x,1)});
    return h+'</div></details>'}
  return '<p class="note pp">'+A('أَبْوَابُ الْفِعْلِ')+' · 22 боб</p>'+DATA.papka.map(function(g){return pap(g,0)}).join('')}
function search(q,el){
  q=q.trim();if(!q){el.innerHTML='';return}
  var b=bare(q),lo=q.toLowerCase(),res=[];
  allV().forEach(function(x){var v=x.v,r=v.r,hit=0;
    if(/[؀-ۿ]/.test(q)){for(var c in v.T){if(v.T[c].some(function(f){return bare(P(f,r))==b})){hit=2;break}}
      if(!hit&&(bare(P(v.T.mm[0],r)).indexOf(b)==0||bare(v.ms||'').indexOf(b)==0))hit=1}
    else if((v.mn||'').toLowerCase().indexOf(lo)>=0)hit=1;
    if(hit&&!res.some(function(y){return P(y.v.T.mm[0],y.v.r)==P(v.T.mm[0],r)}))res.push(x)});
  el.innerHTML=res.length?res.slice(0,12).map(function(x){var v=x.v;return '<div class="vb" onclick="location.hash=\''+x.id+'\'"><div class="mn">'+esc(v.mn)+'<span class="tg">'+x.L.n+' · '+v.tn+'</span></div><div class="fm ar">'+v3(v)+'</div></div>'}).join('')
    :'<p class="note">Топилмади. Ҳозирча базада фақат '+LS.map(function(L){return L.n}).join(', ')+' феъллари бор.</p>';
}

/* ---------- dars ---------- */
var CUR=null,TAB='q';
function lesson(id,sub){
  var L=LS.filter(function(x){return x.id==id})[0];if(!L)return home();
  CUR=L;ST.last=id;ST.lp=id;save();var p=ST[id]||{};TAB=sub=='m'?'m':(sub=='t'||sub=='f'||/^q-/.test(sub||'')?'f':(p.tab||'q'));if(TAB=='j'||TAB=='t')TAB='f';
  var h='<div class="top"><a class="bk" href="#">‹</a><div class="tt"><h1>'+L.n+': '+A(L.m)+'</h1><p>'+A(L.ar)+' · '+L.uz+'</p></div></div>'+
    '<div class="tbs" id="tbs">'+[['q','Қоида'],['f','Феъллар'],['m','Машқ']].map(function(t){return '<button data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><div id="tc"></div>';
  $('#app').innerHTML=h;
  [].forEach.call(document.querySelectorAll('#tbs button'),function(b){b.onclick=function(){tab(b.getAttribute('data-t'))}});
  tab(TAB,true);
  if(sub&&/^[mv](\d+$|-)/.test(sub)){var x=byId(id+'/'+sub);if(x&&x.L==L)sheet(x.v)}
  if(sub&&/^q-/.test(sub)){var mi=-1;L.models.forEach(function(m,j){if(mi<0&&m.t==sub.slice(2))mi=j});if(mi>=0)tpOpen(mi)}   /* «Ўрганиш» 3-darsidagi qism qatoridan (05.12.2026) */
}
function tab(t,first){
  $('#app').classList.remove('mq');
  ssStop();TAB=t;ST[CUR.id]=ST[CUR.id]||{};ST[CUR.id].tab=t;save();
  [].forEach.call(document.querySelectorAll('#tbs button'),function(b){b.classList.toggle('on',b.getAttribute('data-t')==t)});
  var f={q:rule,f:feellar,m:mashq}[t];$('#tc').innerHTML='';f($('#tc'));
  if(!first)window.scrollTo(0,0);
}
function arw(s){return s.replace(/([؀-ۿ][؀-ۿً-ْ]*(?:\s*[→،–]\s*[؀-ۿ][؀-ۿً-ْ]*)*)/g,function(m){return A(m)})}
function rule(el){
  var cs=[],c=null;
  CUR.rule.forEach(function(r){
    if(r[0]=='h'||!c){c={h:'',t:0};cs.push(c)}
    if(r[0]=='h')c.h+='<h3>'+arw(r[1])+'</h3>';
    else if(r[0]=='p')c.h+='<p>'+r[1]+'</p>';
    else if(r[0]=='verse')c.h+='<div class="verse">'+r[1]+'</div>';
    else if(r[0]=='ms')c.h+='<table class="ms">'+r[1].map(function(x){return '<tr><td class="ar">'+x[0]+'</td><td class="ar">'+x[1]+'</td><td>'+x[2]+'</td></tr>'}).join('')+'</table>';
    else if(r[0]=='l12')c.h+='<ol class="l12">'+L12.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ol>';
    else if(r[0]=='tur'){c.h+=turlar();c.t=1}
  });
  /* turlar ro'yxati — sahifa boshida (02.12.2026; avval bu yerda bitta namunaning sarfi sag'ir kartasi turardi) */
  el.innerHTML=cs.filter(function(x){return x.t}).concat(cs.filter(function(x){return !x.t})).map(function(x){return '<div class="card">'+x.h+'</div>'}).join('')+
    '<button class="sbtn full" onclick="tab(\'f\')">Феъллар ›</button>';
}
/* ---------- bobdagi turlar ro'yxati (02.12.2026, docs/sarf-reja.md 3.2, 3.5): qaysi tur keladi, qaysisi kelmaydi.
   Keladigan tur bosilsa — «Феъллар»dagi o'sha tur oynasi (tpOpen; bitta oyna, ikki kirish). 03.12.2026 kun bo'yi bosilmasdi; kechqurun foydalanuvchi:
   «ikkita bir xil joy, bittasida bosiladi, bittasida bosilmaydigan bo'lib turibdi» → «Qil». ---------- */
function qGr(sahih,prev){var g=sahih?'s':'m';return prev==g?'':'<div class="trg">'+(sahih?A('اَلصَّحِيحُ')+' Саҳиҳ <small>— ўзагида иллат ҳарфи йўқ</small>':A('اَلْمُعْتَلُّ')+' Мўътал <small>— ўзагида иллат ҳарфи бор</small>')+'</div>'}   /* 05.12.2026, 3.13 */
function turlar(){var pg='';
  return '<div class="trl">'+(CUR.tur||[]).map(function(t){var sh=/^(Солим|Маҳмуз|Музоъаф)/.test(t[0]),gh=qGr(sh,pg);pg=sh?'s':'m';
    var m=t[1]&&CUR.models.filter(function(x){return x.r==t[1]})[0];
    if(m)return gh+'<div class="tr go" onclick="tpOpen('+CUR.models.indexOf(m)+')"><div class="tn">'+(t[3]?A(t[3]):t[0])+'<small>'+t[0]+' · '+esc(m.mn)+'</small></div><div class="tv ar">'+v3(m)+'</div><span class="tg">›</span></div>';
    return gh+'<div class="tr no"><div class="tn">'+(t[3]?A(t[3]):t[0])+'<small>'+t[0]+'</small></div><div class="tx">'+(t[2]?arw(t[2]):'бу бобдан келмайди')+'</div></div>'}).join('')+'</div><p class="note" style="margin:6px 2px 0">Қисмни босинг — номи, сарфи сағири, ўзгаришлари ва феъллари очилади.</p>';
}
/* ---------- tur oynasi va sarfi sag'ir (docs/sarf-reja.md 3.5): namunaning 12 narsasidan birinchi shakl + masdar, Bodariy tartibida
   (nahiy — hozir, لَا تَضْرِبْ). Kataklarda, har shakl tagida nomi; katak bosilsa — o'qiladi va shu shaklning to'liq tuslanishi (sarfi kabir) ochiladi.
   Oyna #tp da (#app yashiriladi); «orqaga» — tg.js OYNA «#tp.on» (‹ bosiladi). ---------- */
var SS=[['mm','мозий'],['rm','музорий'],['ms','масдар'],['foil','исми фоил'],['maful','исми мафъул'],['jahd','жаҳд'],['nafy','нафий'],
 ['amr','амри ҳозир'],['ag','амри ғоиб'],['nahy','наҳий ҳозир',6],['zm','исми замон ва макон'],['ol','исми олат'],['tf','исми тафзил']],SSP=false,TP=null,TV=null,TPY=0,TVY=0,SSt=0;
function ssM(){return TV||TP||CUR.models[0]}
function ssItems(){var m=ssM();return SS.filter(function(x){return x[0]=='ms'?m.ms:(m.T[x[0]]&&!(m.l&&MAJ[x[0]]))})}
function lgd(c,n){return '<span class="af">Рангли</span> — қўшимча'+(c?'; <span class="chd">тагига чизилгани</span> — ўзгарган ўзак ҳарфи':'')+(n?'; <span class="nt">қизил ёзув</span> — ўзак ҳарфига нима бўлгани':'')+'.'}
function ssCap(){var e=$('#ssc');if(e)e.innerHTML='Шаклни босинг — тўлиқ тусланиши (сарфи кабир) очилади.'}
/* sarfi sag'ir kartasi — tur oynasida namunaniki, fe'l oynasida shu fe'lniki (ssM()) */
/* belgilar izohi — jadval tepasida (03.12.2026, foydalanuvchi: «tagidagi tushuntirish sal tushunarsizroq» → maket → «Qil»):
   rangli — o'zakka qo'shilgan; tagiga chizilgan — o'zgargan o'zak harfi (namunasi shu jadvaldan); o'zgargan katakda — «аслида …» (aslS).
   Nima uchun o'zgargani — «Ўрганиш»da (tur oynasida), bu yerda takrorlanmaydi. */
function ssCard(m){
  var ha=0,q=ssItems().map(function(x,i){var k=x[0]=='ms'?{h:m.ms,n:[]}:mkF(m,x[0],x[2]||0),a=x[0]=='ms'?'':aslS(m,x[0],x[2]||0);if(a)ha=1;
    return '<div data-i="'+i+'"'+(x[0]=='ms'?' class="ms"':'')+'><span class="ar">'+k.h+'</span><small>'+x[1]+'</small>'+(a?'<em class="asl">аслида <span class="aa">'+a+'</span></em>':'')+'</div>'}).join(''),
    c=q.match(/<span class="chd">([^<]*)<\/span>/);
  return '<div class="card ssg"><div class="ssh"><h3>Сарфи сағир</h3><button id="ssP">▶ Ўқиб бериш</button></div><div class="ssc" id="ssc"></div>'+
    '<div class="lg2"><span><b class="af">Тўқ сариқ</b> — ўзакка қўшилган ҳарфлар</span>'+(c?'<span><span class="ar"><span class="chd">'+c[1].replace(/‍/g,'')+'</span></span> ўзгарган ўзак ҳарфи</span>':'')+
    (ha?'<span><em class="asl">аслида</em> — ўзгаришдан олдин</span>':'')+'</div><div class="ssq">'+q+'</div>'+
    '<p class="lgd">Аввал шу шакллар ёдланади.'+(ha&&!TV&&m.dars&&m.dars.length?' Нима учун ўзгаргани — пастда, «Ўзгаришлари»да.':'')+'</p></div>';
}
/* ---------- tur darsi (02.12.2026 kech, docs/sarf-reja.md 3.11; foydalanuvchi: «o'rganadigan bo'lsin… muzoaf deganiga kirsa qanday bo'lishini bilsin, qolib ketmasin»):
   m.dars — [[sarlavha,[qatorlar]]] (data_b*.py DARS); «=» bilan boshlangan qator — o'zgarish zanjiri. arx(): yonma-yon arabcha so'zlar (bo'sh joy yoki « – » bilan)
   bitta o'ngdan-chapga bo'lak; «→» bo'lakka kirmaydi — zanjir chapdan o'ngga o'qiladi (asl chapda, natija o'ngda). ---------- */
function arx(s){return s.replace(/[\u0600-\u06FF]+(?:(?: – | )[\u0600-\u06FF]+)*/g,function(m){return A(m)})}
/* solim bilan solishtirish: asosiy shakllar yonma-yon — shu bobning solim namunasi va shu tur namunasi (belgilar — mkF) */
var SLQ=[['mm',0,'мозий','ғоиб'],['mm',2,'мозий','ғоибин'],['mm',5,'мозий','ғоибот'],['rm',0,'музорий','ғоиб'],['rm',2,'музорий','ғоибин'],['rm',5,'музорий','ғоибот'],
 ['jahd',0,'жаҳд','ғоиб'],['amr',0,'амри ҳозир','мухотаб'],['foil',0,'исми фоил','муфрад'],['maful',0,'исми мафъул','муфрад']];
function slq(m){
  var S=solim();if(!S||S==m)return '';
  var r=SLQ.filter(function(x){return m.T[x[0]]&&S.T[x[0]]&&m.T[x[0]][x[1]]!=null&&S.T[x[0]][x[1]]!=null}).map(function(x){var k=mkF(m,x[0],x[1]);
    return '<tr><td class="lb">'+x[2]+'<small>'+x[3]+'</small></td><td><span class="ar">'+mkF(S,x[0],x[1]).h+'</span></td><td><span class="ar">'+k.h+'</span>'+(k.n.length?'<small class="nt">'+k.n.join(', ')+'</small>':'')+'</td></tr>'}).join('');
  return '<table class="sl"><tr><th class="lb"></th><th>солим</th><th>'+tqn(m).toLowerCase()+'</th></tr>'+r+'</table>'+
    '<p class="lgd">'+lgd(r.indexOf('"chd"')>=0,r.indexOf('class="nt"')>=0)+'</p>';
}
function tqn(m){return m.tn.replace(/\s*\(.*\)/,'')}
/* «Ўрганиш» (03.12.2026, foydalanuvchi: «tartibla, uzun bo'lib ketmasdan… bo'limlar yoki oyna ichida bo'lsa-chi… eng asosiy kerak bo'ladigani jadval — eng tepada» → maket → «Qil»):
   dars bo'limlari — ochiladigan qatorlar, sarlavhalar mundarija bo'lib turadi; birinchisi («Таърифи») ochiq; oxirgi qator — «Солим билан солиштириш» (slq).
   DQ — shu tur oynasida ochiq turgan qatorlar (fe'l oynasidan qaytganda saqlanadi; tur yangidan ochilganda — faqat birinchisi). */
var DQ={};
function drs(m){
  var B=(m.dars||[]).filter(function(b){return !m.nom||b[0]!='Таърифи'}).map(function(b){   /* «Таърифи» — tepadagi «Номи» kartasida (nomCard) */return [b[0],b[1].map(function(p){return p.charAt(0)=='='?'<div class="zj">'+arx(p.slice(1))+'</div>':'<p>'+arx(p)+'</p>'}).join('')]}),q=slq(m);
  if(q)B.push(['Солим билан солиштириш',q]);
  return '<div class="card drs"><h3>Ўзгаришлари</h3>'+B.map(function(b,i){
    return '<div class="dq'+(DQ[i]?' on':'')+'"><button type="button" onclick="dqT(this,'+i+')">'+b[0]+'<i>›</i></button><div class="db">'+b[1]+'</div></div>'}).join('')+'</div>';
}
function dqT(b,i){DQ[i]=!DQ[i];b.parentNode.classList.toggle('on',!!DQ[i])}
/* tur oynasi: namunaning sarfi sag'iri (jadval — eng tepada, doim ochiq) → «Ўрганиш» (ochiladigan qatorlar) → shu turning fe'llari (fe'l bosilsa — o'z oynasi, tvOpen) */
function tpOpen(mi){var m=CUR.models[mi];if(!m)return;ssStop();if(!TP)TPY=window.pageYOffset||0;TP=m;TV=null;DQ={};tpDraw();window.scrollTo(0,0)}
/* tur nomi kartasi — tur oynasining eng tepasida (03.12.2026; src/sarf/nom.py): arabcha nomi, o'zak harflari yirik (namunaning o'zagi), tagida
   qiyoslash uchun ف ع ل (foydalanuvchi: «fa ayn lom arabchada yoziladi, asosiysi tepada ajralib turadi, fa ayn lom tagida»); o'zgacha harf
   (hamza, illat harfi, takror) turgan o'rin rangli; nomning ma'nosi va nega shunday atalgani; keyin shu turning «Таърифи» (DARS dan — «Ўрганиш»da endi yo'q). */
function nomCard(m){
  if(!m.nom)return '';
  var r=m.r.split(''),H='ءأإؤئ',T=(m.dars||[]).filter(function(b){return b[0]=='Таърифи'})[0];
  return '<div class="card nm"><div class="nmh"><b>Номи</b><span class="nmu">'+m.tn+'</span></div><div class="nml">Ўзак ҳарфлари</div><div class="nmr">'+
    r.map(function(c,i){var h=H.indexOf(c)>=0;return '<div'+(h||c=='و'||c=='ي'||(i&&r[1]==r[2])?' class="h"':'')+'><span class="ar">'+(h?'ء':c)+'</span><small class="ar">'+'فعل'.charAt(i)+'</small></div>'}).join('')+
    '</div><div class="nml">Остидаги <span class="ar">ف ع ل</span> — ўлчов (вазн)</div>'+[].concat(m.nom[1]).map(function(p){   /* {mm:12} — shu namunaning jadvalidagi shakl (tur kaliti : qator) */
      return '<p>'+arx(p.replace(/\{(\w+):(\d+)\}/g,function(_,K,i){return m.T[K]&&m.T[K][+i]!=null?P(m.T[K][+i],m.r):''}))+'</p>'}).join('')+
    (T?'<div class="nmt">'+T[1].filter(function(p){return p.indexOf('Намуна:')})   /* «Намуна: …» — o'zak kataklarda, asli sarfi sag'irda */
      .map(function(p){return '<p'+(p.charAt(0)=='•'?' class="li"':'')+'>'+arx(p)+'</p>'}).join('')+'</div>':'')+'<p class="nml nmd"><a href="#d2">Ўзак ва иллат ҳарфи — 2-дарс</a> · <a href="#d3">Етти қисм — 3-дарс</a></p></div>'}
function tpDraw(){
  var m=TP,g=groups().filter(function(x){return x.m==m})[0],n=1+g.v.length;
  $('#tp').innerHTML='<div class="top"><a class="bk" href="#" onclick="tpClose();return false">‹</a><div class="tt"><h1>'+A(m.nom?m.nom[0]:m.tn)+'</h1><p>'+m.tn+' · '+n+' та феъл · '+CUR.n+'</p></div></div>'+
    nomCard(m)+ssCard(m)+drs(m)+
    '<section class="grp"><div class="gh"><div class="gt"><span class="gn">'+tqn(m)+' феъллар</span><span class="gc">'+n+' та феъл</span></div><p class="gp">Феълни босинг — сарфи сағири очилади.</p></div>'+
    '<div class="vls">'+vrow(m,'tvOpen(0,'+g.mi+')',1)+g.v.map(function(x){return vrow(x[0],'tvOpen(1,'+x[1]+')')}).join('')+'</div></section>';
  $('#app').style.display='none';$('#tp').classList.add('on');ssCap();ssBind();ssFit();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ssFit);
}
/* fe'l oynasi (tur oynasi ustida, shu #tp da): shu fe'lning sarfi sag'iri; katak bosilsa — to'liq tuslanishi. «‹» tur oynasiga qaytaradi (o'z joyiga) */
function tvOpen(k,i){
  var v=(k?CUR.verbs:CUR.models)[i];if(!v||!TP)return;ssStop();TVY=window.pageYOffset||0;TV=v;
  $('#tp').innerHTML='<div class="top"><a class="bk" href="#" onclick="tpClose();return false">‹</a><div class="tt"><h1>'+A(v3(v))+'</h1><p>'+esc(v.mn||'')+' · '+v.tn+(v.l?' · лозим':'')+'</p></div></div>'+ssCard(v);
  window.scrollTo(0,0);ssCap();ssBind();ssFit();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ssFit);
}
function tpHide(){if(!TP)return;ssStop();TP=TV=null;$('#tp').classList.remove('on');$('#tp').innerHTML='';$('#app').style.display=''}
function tpClose(){if(!TP)return;closeSh();if(TV){ssStop();TV=null;tpDraw();window.scrollTo(0,TVY);return}var y=TPY;tpHide();window.scrollTo(0,y)}
/* tur oynasi yopilganda ro'yxat o'z joyida qolsin: tg.js oynani tarixga qo'shadi, yopilganda history.back() — brauzer o'zi surib yubormasin */
try{history.scrollRestoration='manual'}catch(e){}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){tbFit()});
/* katakka sig'magan shakl — harfi kichrayadi */
function ssFit(){[].forEach.call(document.querySelectorAll('.ssq .ar'),function(e){var f=21;e.style.fontSize='';while(e.scrollWidth>e.clientWidth+1&&f>14){f--;e.style.fontSize=f+'px'}});
  [].forEach.call(document.querySelectorAll('.ssq .asl'),function(e){var a=e.querySelector('.aa'),f=15;a.style.fontSize='';while(e.scrollWidth>e.clientWidth+1&&f>11){f--;a.style.fontSize=f+'px'}})}
function ssMark(i){[].forEach.call(document.querySelectorAll('.ssq div'),function(s){s.classList.toggle('on',+s.getAttribute('data-i')==i)})}
function ssSync(){var k=-1;ssItems().forEach(function(x,i){if(x[0]==SC)k=i});ssMark(k)}
function sayTxt(t,done){stopSay();var vo=arVoice();if(!vo){done&&setTimeout(done,300);return}
  var u=new SpeechSynthesisUtterance(t);u.voice=vo;u.lang=vo.lang;u.rate=.8;u.onend=function(){done&&done()};TTS.speak(u)}
/* ovoz: bobning birinchi namunasida — o'z qisqa fayli (CUR.ssau), boshqa namunalarda — to'liq jadval ovozidagi shu shakl */
function ssSay(i,done){var x=ssItems()[i],m=ssM(),a=m==CUR.models[0]&&CUR.ssau,g=a&&a.s[x[0]];stopSay();if(g){playSeg(a,g,done);return}
  if(x[0]=='ms')sayTxt(m.ms,done);else say(m,x[0],x[2]||0,done)}
function ssStop(){SSP=false;stopSay();var b=$('#ssP');if(b)b.textContent='▶ Ўқиб бериш'}
function ssTap(i){
  ssStop();var x=ssItems()[i];ssMark(i);
  /* bitta shakl o'qilmaydi (03.12.2026, foydalanuvchi: «alohida ovoz eshitilishlari… keyingi so'zlarning boshi ozgina qo'shilib qolyapti… o'chirib qo'y»); butun qator — ▶ */
  if(x[0]=='ms'){$('#ssc').innerHTML='<b>масдар</b> — тусланмайди.';return}
  ssCap();sheet(ssM(),x[0],1);var k=x[2]||0;mark(k,x[0]);   /* bosilgan shakl qatori bir oz belgilanib turadi */
  clearTimeout(SSt);SSt=setTimeout(function(){if(!PLAY)mark(-1)},2200);
}
function ssBind(){
  [].forEach.call(document.querySelectorAll('.ssq div'),function(s){s.onclick=function(){ssTap(+s.getAttribute('data-i'))}});
  $('#ssP').onclick=function(){if(SSP){ssStop();ssMark(-1);return}
    SSP=true;this.textContent='■ Тўхтатиш';ssCap();var I=ssItems(),n=I.length,i=0,a=CUR.ssau,G=a&&I.map(function(x){return a.s[x[0]]});
    /* o'z fayli bo'lsa — uzluksiz o'qiladi (shakllar orasi faylda 0,2 s), qator ovozga ergashadi (02.12.2026: yodlash uchun tezroq) */
    if(G&&G.every(Boolean)&&G.length==Object.keys(a.s).length){stopSay();au({au:a});AU.currentTime=Math.max(0,G[0][0]-.04);
      var p=AU.play();if(p&&p.catch)p.catch(function(){});var cur=-1;
      watch(cutAt(a,G[n-1][1]),function(){ssStop();ssMark(-1)});
      (function w(){if(!SSP||AU.paused)return;var t=AU.currentTime,k=0;while(k+1<n&&t>=G[k+1][0]-.06)k++;if(k!=cur){cur=k;ssMark(k)}requestAnimationFrame(w)})();
      return}
    (function nx(){if(!SSP)return;if(i>=n){ssStop();ssMark(-1);return}ssMark(i);var k=i++;ssSay(k,function(){setTimeout(nx,250)})})()};
}
/* ---------- shakl belgilari (02.12.2026): qo'shimcha — rangli (.af), o'zgargan o'zak harfi — tagiga chizilgan (.chd), tushgan harf — yozuvda (n).
   Qo'lda belgi yo'q: har shakl shu bobning SOLIM qolipiga shu fe'lning o'zagi qo'yilgan «asl» bilan harfma-harf solishtiriladi
   (يَعِدُ ↔ يَوْعِدُ → «و тушди»; بَاعَ ↔ بَيَعَ → «ي → ا»; فَرَّ ↔ فَرَرَ → «идғом»). Harakat ko'chishi ko'rsatilmaydi.
   Bitta harf ham o'zak, ham yonidagi qo'shimchaga to'g'ri kelsa: fo va lom o'rnida qo'shimcha qoladi (تَرْمِينَ، دَعَوْا — lom tushgan),
   ayn o'rnida o'zak qoladi (مَقُولٌ — maf'ulning vovi tushgan, Sibavayh). آ = hamza + alif (آسِرُ ↔ أَأْسِرُ → «أ → ا»).
   Bo'laklar orasida harf ulanishi uzilmasin — ZWJ (savol.js qism() kabi); لا bog'lami bo'linmaydi. ---------- */
var HRK=/[ً-ْٰ]/,ULM='اأإآٱدذرزوؤةء',ALF='اأإآ',ZWJ='‍',MKC={};
function hz(b){return 'أإآؤئء'.indexOf(b)>=0?'ء':b}
function tok(s,r){var o=[],i=0,n=s.length;while(i<n){var j=i+1;while(j<n&&HRK.test(s.charAt(j)))j++;
  var c=s.charAt(i),t={s:s.slice(i,j),b:c,k:0};if(r&&c>='1'&&c<='3'){t.k=+c;t.b=r.charAt(t.k-1);t.s=t.b+s.slice(i+1,j)}o.push(t);i=j}return o}
function ulanadi(a,b){return /[ؠ-ي]/.test(a)&&ULM.indexOf(a)<0&&/[ؠ-ي]/.test(b)&&b!='ء'}
function solim(){if(CUR._sl===undefined)CUR._sl=CUR.models.filter(function(m){return m.t=='salim'})[0]||null;return CUR._sl}
/* harfli (belgisiz) solim shakl → belgili qolip: o'zak harflari tartib bilan birinchi uchragan joyida (مَنْصَرَانِ dagi oxirgi ن — qo'shimcha) */
function rootify(f,r){var k=0,o='';for(var i=0;i<f.length;i++){var c=f.charAt(i);if(k<3&&c==r.charAt(k)){o+=(k+1);k++}else o+=c}return k==3?o:null}
function qolip(v,K,i){
  if(v.t=='salim'&&/[123]/.test(v.T[K][i]))return v.T[K][i];
  var S=solim();if(!S||!S.T[K]||S.T[K][i]==null)return null;var f=S.T[K][i];
  return /[123]/.test(f)?f:rootify(f,S.r)}
function mkF(v,K,i){
  var key=v.id+'|'+K+'|'+i;if(MKC[key])return MKC[key];
  var pl=P(v.T[K][i],v.r),q=qolip(v,K,i);if(!q)return MKC[key]={h:pl,n:[]};
  var id=tok(q,v.r),R=tok(pl),ac=[],a,b;
  R.forEach(function(t,x){if(t.b=='آ'){ac.push({b:'أ',x:x,s:''});ac.push({b:'ا',x:x,s:t.s})}else ac.push({b:t.b,x:x,s:t.s})});
  var n=id.length,m=ac.length,d=[],W=function(t){return t.k==2?4:(t.k?2:3)};
  for(a=0;a<=n;a++){d.push([]);for(b=0;b<=m;b++)d[a].push(0)}
  for(a=n-1;a>=0;a--)for(b=m-1;b>=0;b--){var z=Math.max(d[a+1][b],d[a][b+1]);if(hz(id[a].b)==hz(ac[b].b))z=Math.max(z,W(id[a])+d[a+1][b+1]);else if(id[a].k&&ac[b].b!=' ')z=Math.max(z,.5+d[a+1][b+1]);d[a][b]=z}
  var cl=[],nt=[],gi=[],pv=null;for(b=0;b<m;b++)cl.push('af');
  function sd(p){return !!p&&ac[p[1]].s.indexOf('ّ')>=0&&id[p[0]].s.indexOf('ّ')<0}
  function note(x){if(nt.indexOf(x)<0)nt.push(x)}
  /* oraliq: tushgan harflar (gi). Yonidagi harfda yangi tashdid bo'lsa — idg'om, aks holda tushgan o'zak harfi yoziladi */
  function flush(nx){
    var L=gi.filter(function(x){return id[x].k});
    if(gi.length&&(sd(pv)||sd(nx)))note('идғом');else L.forEach(function(x){note(A(id[x].b)+' тушди')});
    gi=[]}
  a=0;b=0;
  while(a<n||b<m){
    if(a<n&&b<m&&hz(id[a].b)==hz(ac[b].b)&&d[a][b]==W(id[a])+d[a+1][b+1]){flush([a,b]);cl[b]=id[a].k?'':'af';pv=[a,b];a++;b++}
    else if(a<n&&b<m&&id[a].k&&ac[b].b!=' '&&hz(id[a].b)!=hz(ac[b].b)&&d[a][b]==.5+d[a+1][b+1]){   /* o'zak harfi boshqa harfga aylangan */
      flush([a,b]);cl[b]='chd';note(A(id[a].b)+' → '+A(ac[b].b));pv=[a,b];a++;b++}
    else if(a<n&&(b>=m||d[a+1][b]>=d[a][b+1])){gi.push(a);a++}
    else b++;
  }
  flush(null);
  var rc=[];R.forEach(function(){rc.push(null)});
  ac.forEach(function(t,j){var c=cl[j],o=rc[t.x];rc[t.x]=o==null?c:(o=='chd'||c=='chd'?'chd':(o==''||c==''?'':'af'))});
  for(b=1;b<R.length;b++)if(R[b-1].b=='ل'&&ALF.indexOf(R[b].b)>=0&&rc[b]!=rc[b-1]){if(rc[b]=='chd')rc[b-1]='chd';else rc[b]=rc[b-1]}
  var h='',g='',gc=null,last='';
  function out(){if(g)h+=gc?'<span class="'+gc+'">'+g+'</span>':g;g=''}
  R.forEach(function(t,x){
    if(t.b==' '){out();h+=' ';last='';return}
    if(g&&rc[x]!=gc){var j=ulanadi(last,t.b);if(j)g+=ZWJ;out();if(j)g=ZWJ}
    gc=rc[x];g+=t.s;last=t.b});
  out();
  return MKC[key]={h:h,n:nt};
}
/* «аслида» (03.12.2026): shu bobning solim qolipiga shu fe'lning o'zagi qo'yilgan shakl (mkF dagi «asl»), hamzasi imlo bo'yicha o'z kursisida
   (_HAMZA qoidasi: so'z boshida أ/إ; o'rtada — o'zining va oldingi harfning kuchli harakatiga: kasra ئ, zamma ؤ, fatha أ; oxirida — oldingi harakatga;
   أَ + ا → آ). Haqiqiy shakldan farq qilsa qaytaradi (harakat ko'chishi ham: يَقُولُ ← يَقْوُلُ), bo'lmasa ''. */
function hzk(s){return /[ٍِ]/.test(s)?3:(/[ٌُ]/.test(s)?2:(/[ًَ]/.test(s)?1:0))}
/* исми замон ва макон, исми олат — vazni bir nechta (مَفْعَلٌ / مَفْعِلٌ; مِفْعَالٌ / مِفْعَلٌ / مِفْعَلَةٌ): solim qolipi boshqa vaznda bo'lsa
   (مَرْمًى ← مَرْمَيٌ, solimda مَضْرِبٌ; مِقْوَلٌ — o'zgarishsiz), haqiqiy shaklga eng yaqin vazn olinadi (teng bo'lsa — solimniki) */
var QAV={zm:['مَ1ْ2َ3ٌ','مَ1ْ2ِ3ٌ'],ol:['مِ1ْ2َا3ٌ','مِ1ْ2َ3ٌ','مِ1ْ2َ3َةٌ']};
var LVG={'َ':1,'ً':1,'ُ':2,'ٌ':2,'ِ':3,'ٍ':3,'ي':4,'ى':4};   /* yaqin harflar (fatha – tanvin fatha, ي – ى) almashsa — yarim farq */
function lev(a,b){var p=[],i,j;for(j=0;j<=b.length;j++)p.push(j);for(i=1;i<=a.length;i++){var c=[i];for(j=1;j<=b.length;j++)c.push(Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]==b[j-1]?0:(LVG[a[i-1]]&&LVG[a[i-1]]==LVG[b[j-1]]?.5:1))));p=c}return p[b.length]}
function aslS(v,K,i){
  var q=qolip(v,K,i);if(!q)return '';
  var f=P(v.T[K][i],v.r),best=null;
  [q].concat(i==0&&QAV[K]||[]).forEach(function(c){var s=aslQ(c,v.r),d=lev(s,f);if(!best||d<best[1])best=[s,d]});
  function n(s){return s.replace(/[‍ـ]/g,'').replace(/ِيْ/g,'ِي').replace(/ُوْ/g,'ُو')}   /* madd harfi ustidagi sukun — farq emas (اِيْسِرْ = اِيسِرْ) */
  return n(best[0])==n(f)?'':best[0];
}
function aslQ(q,r){
  var T=tok(q,r);return T.map(function(t,j){
    if('أإؤئء'.indexOf(t.b)<0)return t.s;
    var p=j&&T[j-1].b!=' '?T[j-1]:null,nx=j+1<T.length&&T[j+1].b!=' ',h=hzk(t.s),ph=p?hzk(p.s):0,c;
    if(!p)c=h==3?'إ':'أ';
    else if(p.b=='ي'&&ph==0&&p.s.indexOf('ْ')>=0)c='ئ';
    else if(!nx)c='ءأؤئ'.charAt(ph);
    else if(ph==0&&'اوي'.indexOf(p.b)>=0&&h==1)c='ء';
    else c='ءأؤئ'.charAt(Math.max(h,ph));
    return c+t.s.slice(1)}).join('').replace(/أَا/g,'آ');
}
/* ---------- fe'llar: turlar bo'yicha, namuna bilan birga ---------- */
function groups(){
  var G=[];
  CUR.models.forEach(function(m,mi){
    var g={m:m,mi:mi,tn:m.tn,v:[]},mz=P(m.T.mm[0],m.r);
    CUR.verbs.forEach(function(v,vi){if(v.tn==m.tn&&P(v.T.mm[0],v.r)!=mz)g.v.push([v,vi])});
    G.push(g);
  });
  return G;
}
/* moziy – muzore – masdar (28.11.2026) */
function v3(v,F){F=F||P;return F(v.T.mm[0],v.r)+' – '+F(v.T.rm[0],v.r)+(v.ms?' – '+v.ms:'')}
function vrow(v,on,nam){
  return '<div class="vr'+(nam?' nm':'')+'" onclick="'+on+'"><div class="vm"><b>'+esc(v.mn)+'</b>'+(nam?'<span class="nb2">намуна</span>':'')+(v.l?'<span class="lz">лозим</span>':'')+'</div>'+
    '<div class="va ar">'+P(v.T.mm[0],v.r)+'<span> – '+P(v.T.rm[0],v.r)+(v.ms?' – '+v.ms:'')+'</span></div></div>';
}
function feellar(el){
  /* 02.12.2026 kech (foydalanuvchi skrinshot bilan: «Solim, Mahmuz, Muzoaflar bitta bo'lim bo'lib tursin, bunaqa tepada bo'lib turmasdan; ichiga kirganda
     ichidagilar ko'rinsin: Solim haqidagi muhim o'rganiladigan narsalar, keyin Solim fe'llar» → maket → «Qil»): tepadagi tugmachalar (#jmp) va ochiq
     kartalar o'rniga — turlar ro'yxati; tur bosilsa — tur oynasi (tpOpen): dars, sarfi sag'ir, fe'llar. Qidiruv avvalgidek. */
  var G=groups(),tot=0;G.forEach(function(g){tot+=1+g.v.length});
  el.innerHTML='<div class="srch"><input id="q2" type="search" placeholder="Қидириш: بَاعَ ёки сотмоқ" autocomplete="off"></div><div id="vl"></div>';
  $('#q2').oninput=function(){if(this.value.trim())search(this.value,$('#vl'));else list()};
  function list(){
    var pg='';$('#vl').innerHTML='<div class="tkl">'+G.map(function(g){var sh=/^(salim|mudoaf|mahmuz)/.test(g.m.t),gh=qGr(sh,pg);pg=sh?'s':'m';
      return gh+'<div class="tk" onclick="tpOpen('+g.mi+')"><div class="tn"><span class="ar">'+(g.m.nom?g.m.nom[0]:g.tn)+'</span><small>'+g.tn+' · '+(1+g.v.length)+' та феъл</small></div><div class="tv ar">'+v3(g.m)+'</div><span class="tg">›</span></div>'}).join('')+'</div>'+
      '<p class="note c">Жами '+tot+' та феъл. Қисмни босинг — номи, сарфи сағири, ўзгаришлари ва феъллари очилади.</p>';
  }
  list();
}

/* ---------- jadval oynasi ---------- */
/* ONE (02.12.2026): sarfi sag'ir katagidan ochilganda — faqat shu shaklning jadvali: shakllar yorlig'i qatori yo'q (o'rnida shakl nomi, #sct),
   yonga surish ham yo'q (foydalanuvchi: «shu joyi kerakmas… chiqib kirsa bo'ladi»). «Феъллар»dan ochilganda — avvalgidek yorliqlar bilan.
   JADVAL (02.12.2026 kechqurun, foydalanuvchi: «birinchi qatorda ma'lum, ikkinchi qatorda majhul… birinchi 3ta g'oib…» → maket → «Qil»):
   ma'lum va majhul yonma-yon ikki ustun (.tb2, o'ngdan chapga: olmosh va siyg'a nomi | ma'lum | majhul); qatorlar yodlash tartibida,
   uchtadan guruh (g'oib, g'oiba, muxotab, muxotaba, mutakallim) qalin chiziq bilan; yozuv («тушди»…) shakl yonida. «Маълум / Мажҳул» tugmasi yo'q;
   majhuli yo'q joyda (amri hozir, ismlar, lozim fe'l) bitta ustun. O'qish — ustun sarlavhasidagi ▶ (PLAY = o'qilayotgan ustun kodi);
   katak bosilsa — o'qiladi va «қандай ясалди» oynasi (yOpen; 03.12.2026 gacha qator tagida tuzilishi — detail).
   TO'LIQ EKRAN (03.12.2026, foydalanuvchi: «tepadagilar bunga qo'shilib ketgandek… orqasini xiralashtirib qo'yish kerak» → «Qil»): yarim varaq o'rniga
   butun ekran, tepada «‹» (avval o'ngda ✕ va tutqich chiziq). */
var SV=null,SC='mm',HIDE=false,CMP=null,PLAY=false,ONE=false;
function sheet(v,cat,one){
  SV=v;SC=cat||'mm';ONE=!!one;SM='m';CMP=null;HIDE=false;stopSay();PLAY=false;yClose();
  var b=$('#sbx');
  var nam=CUR&&CUR.models.indexOf(v)>=0;
  b.innerHTML='<div class="bh"><button class="x" onclick="closeSh()" aria-label="Орқага">‹</button><div class="tt"><div class="hv ar">'+P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r)+(v.ms?' – '+v.ms:'')+'</div>'+
    '<div class="hm">'+esc(v.mn||'')+'</div><div class="hb"><span>'+v.tn+'</span>'+(nam?'<span class="o">намуна</span>':'')+(v.l?'<span>лозим</span>':'')+'</div></div></div>'+
    '<div class="acts"'+(ONE?'':' style="display:none"')+'><b class="sct" id="sct"></b></div>'+
    '<div class="cats" id="scs"'+(ONE?' style="display:none"':'')+'></div><div class="bd" id="sbd"></div>';
  if(v.au)au(v);
  draw();$('#sh').classList.add('on');tbFit();
}
function cats(v){return CAT.filter(function(c){return v.T[c[0]]&&!(v.l&&MAJ[c[0]])&&!(CMP&&!CMP.T[c[0]])})}
function draw(){
  var v=SV,cs=cats(v);if(!v.T[SC]||(v.l&&MAJ[SC]))SC='mm';
  $('#scs').innerHTML=cs.map(function(c){return '<button data-c="'+c[0]+'" class="'+(c[0]==SC?'on':'')+'">'+c[1]+'</button>'}).join('');
  [].forEach.call(document.querySelectorAll('#scs button'),function(b){b.onclick=function(){SC=b.getAttribute('data-c');stopSay();PLAY=false;draw()}});
  var on=$('#scs .on'),sc=$('#scs');if(on)sc.scrollLeft=on.offsetLeft-sc.offsetLeft-sc.clientWidth/2+on.offsetWidth/2;
  var K=SC,F=v.T[K],lab=labels(K,F.length);
  $('#sct').textContent=ONE?(CFULL[K]||''):'';
  if(CMP){   /* ikki fe'lni solishtirish (eski ko'rinishda; hozir chaqirilmaydi) */
    var G=CMP.T[K],r0='<tr class="cmh"><td></td><td class="f">'+C(CMP.T.mm[0],CMP.r)+'</td><td class="f">'+C(v.T.mm[0],v.r)+'</td></tr>';
    F.forEach(function(x,i){if(lab[i].g)r0+='<tr class="gp"><td colspan="3">'+lab[i].g+'</td></tr>';var y=G[i]||'',df=y.replace(/[123]/g,'#')!=x.replace(/[123]/g,'#');
      r0+='<tr><td class="s">'+lab[i].s+(lab[i].p?' '+A(lab[i].p):'')+'</td><td class="f'+(df?' df':'')+'">'+C(y,CMP.r)+'</td><td class="f'+(df?' df':'')+'">'+C(x,v.r)+'</td></tr>'});
    $('#sbd').innerHTML='<table class="tb cmp">'+r0+'</table><p class="note">Сариқ — икки феълда фарқ қиладиган шакллар. <a href="javascript:void 0" onclick="CMP=null;draw()">Солиштиришни ёпиш</a></p>';return}
  var J=MJ[K]&&v.T[MJ[K]]&&!v.l?MJ[K]:null,cols=J?[K,J]:[K],hC=0,hN=0,hD=0;
  var hd=cols.map(function(k,ci){var c=canSay(v,k);return J||c?'<th'+(c?' data-k="'+k+'"':'')+'>'+(J?(ci?'мажҳул':'маълум'):'Ўқиб бериш')+(c?'<i class="pi"></i>':'')+'</th>':''}).join('');
  var rows=hd?'<tr><th class="lb"></th>'+hd+'</tr>':'';
  F.forEach(function(x,i){
    var g=i>0&&(lab[i].k!=null?lab[i].k%3==0:(F.length==6&&i==3));
    rows+='<tr data-i="'+i+'"'+(g?' class="g"':'')+'><td class="lb">'+(lab[i].p?A(lab[i].p):'')+'<small>'+lab[i].s+'</small></td>'+
      cols.map(function(k){var x=k!==K&&v.T[k].length!=F.length&&lab[i].k!=null?lab[i].k:i,m=mkF(v,k,x),d=!!ys(v,k,x).df;if(m.n.length)hN=1;if(m.h.indexOf('"chd"')>=0)hC=1;if(d)hD=1;
        return '<td class="f'+(d?' dif':'')+'" data-k="'+k+'" data-x="'+x+'"><div class="c"><span class="ar fx">'+m.h+'</span>'+(m.n.length?'<small class="nt">'+m.n.join(', ')+'</small>':'')+'</div></td>'}).join('')+'</tr>'});
  var h='<table class="tb2">'+rows+'</table><p class="lgd">'+lgd(hC,hN)+(hD?' <i class="ydot"></i> — солимдан фарқли шакл.':'')+'</p><p class="note">Шаклни босинг — қандай ясалгани кўрсатилади.'+(ONE?'':' Ёнга суринг — кейинги шакл.')+'</p>';
  if(v.l)h+='<p class="note">Бу феъл лозим (ўтимсиз), шунинг учун мажҳул сийғалари ва исми мафъули кўрсатилмади.</p>';
  $('#sbd').innerHTML=h;tbFit();
  if(TP&&SV===TP)ssSync();
  [].forEach.call(document.querySelectorAll('#sbd th[data-k]'),function(t){t.onclick=function(){var k=t.getAttribute('data-k');if(PLAY===k)plStop();else playAll(k)}});
  [].forEach.call(document.querySelectorAll('#sbd td.f'),function(td){td.onclick=function(){if(PLAY)plStop();ySel(td)}});
}
/* ustunga sig'magan shakl — harfi kichrayadi (oyna ko'rinmay turganda o'lchab bo'lmaydi — sheet() ochgach yana chaqiradi) */
function tbFit(){[].forEach.call(document.querySelectorAll('#sbd .tb2 .fx'),function(e){var f=23,w=e.parentNode.parentNode.clientWidth-8;if(w<=0)return;
  e.style.fontSize='';while(e.offsetWidth>w&&f>15){f--;e.style.fontSize=f+'px'}})}
function labels(cat,n){
  var o=[];
  if(cat=='zm'||cat=='ol'){for(var i=0;i<n;i++)o.push({s:ZL[i]});return o}
  if(cat=='foil'||cat=='maful'||cat=='tf'){for(var i=0;i<n;i++)o.push({s:ISMS[i],g:i==0?'Музаккар':(i==3?'Муаннас':'')});return o}
  var R=ROWS[cat]||[0,1,2,3,4,5,6,7,8,9,10,11,12,13];
  R.forEach(function(k){o.push({s:SIGA[k][1],p:SIGA[k][0],k:k,g:k==0?'Ғоиб (III шахс)':(k==6?'Мухотаб (II шахс)':(k==12?'Мутакаллим (I шахс)':''))})});
  return o;
}
/* ---------- shakl qanday yasalgani: katak bosilsa — oyna (#ysm), orqasi xira (03.12.2026) ----------
   Foydalanuvchi: «…bosganda har bitta fe'lni unda oyna ochilib, orqa xira bo'lib… aynan shu fe'l qanday yasalishini ko'rsatadigan… aynan o'sha fe'l haqida»
   → maket → «Qil». Avvalgi qator tagidagi yashil bo'lak (tuzilishi + «бошқа шаклларда», detail) olib tashlandi: jadvalni ikkiga bo'lardi va chala edi.
   ys(v,K,i) → {st:[{t,f,a,b}], df}: 1) o'zak; keyin asos shakldan qadamma-qadam. Asos — jadvaldagi haqiqiy shakl (moziyning هُوَ shakli, muzoriy,
   ma'lum), qo'shimcha / olmosh / zarra — solim qolipidan (qolip). Asosni ishlatib bo'lmasa (oxiri harf emas yoki tashdidga sukun tushadi) — solim
   qolipidagi asli (hzFix — hamza kursisi). df — «Солимдан фарқи»: qoida bo'yicha chiqqani haqiqiy shakldan farq qilsa (hamza kursisi farq emas) —
   shu katak; aks holda o'zgarish asos shakldan kelgan bo'lsa (par) — o'sha katak (inh). Sababi — shu tur namunasining dars matnidan (ydars, why).
   Jadvalda df bor katakda nuqta (.dif). Qadamlar birdan ko'rinadi, katak o'qilmaydi (03.12.2026, foydalanuvchi: «qayta qurish kerakmas… 1 2 3 qilib»;
   bitta shakl ovozida keyingi shaklning boshi eshitilardi — «o'chirib qo'y»). */
var YSC={},MJR={},YPAR={jahd:'rm',nafy:'rm',nahy:'rm',ag:'rm',amr:'rm',jahdj:'rj',nafyj:'rj',nahyj:'rj',agj:'rj'};
(function(){for(var k in MJ)MJR[MJ[k]]=k})();
function yLb(v,K,i){var n=v.T[K].length;return n==14?{p:SIGA[i][0],s:SIGA[i][1]}:labels(MJR[K]||K,n)[i]}
function cn(K){return CFULL[K]||(CFULL[MJR[K]]?CFULL[MJR[K]]+' мажҳул':'')}
function hrk(t){if(!t)return 0;for(var i=1;i<t.s.length;i++){var c=t.s.charAt(i);if(c=='َ')return 1;if(c=='ُ')return 2;if(c=='ِ')return 3}return 0}
/* hamza kursisi (sarf-reja, _HAMZA): so'z boshida — alif; oxirida — oldingi harakatga; o'rtada — o'zi va oldingisining kuchlirog'iga (kasra > zamma > fatha) */
function hzFix(s){return hzT(tok(s),1)}
function hzT(t,all){   /* all — hamma hamza; aks holda faqat o'zak hamzasi (لِأَ… dagi muzoriy hamzasi so'z boshi hisoblanadi) */
  var o='';
  t.forEach(function(x,j){var b=x.b;
    if((all||x.k)&&'أإؤئء'.indexOf(b)>=0){var p=t[j-1],n=t[j+1],h=hrk(x),q;
      if(!p||p.b==' ')b=h==3?'إ':'أ';
      else{q=(!n||n.b==' ')?hrk(p):Math.max(h,hrk(p));if(p.b=='ا'&&h==1)q=0;b=q==3?'ئ':(q==2?'ؤ':(q==1?'أ':'ء'))}}
    o+=b+x.s.slice(1)});
  return o}
function hzN(s){return s.replace(/[أإؤئء]/g,'ء').replace(/ُوْ/g,'ُو').replace(/ِيْ/g,'ِي')}   /* hamza kursisi va mad harfidagi sukun — farq emas */
function fd(T){return T.search(/[123]/)}
function tpre(T){var i=fd(T);return i<0?'':T.slice(0,i)}
function tsuf(T){var i=T.lastIndexOf('3');return i<0?null:T.slice(i+1)}
/* s oxiridagi a o'rniga b; s a bilan tugamasa yoki qolgani harf bilan tugamasa (tashdid, harakat) — null */
function eop(s,a,b){if(!s||a==null||b==null||s.length<a.length||s.slice(s.length-a.length)!==a)return null;var x=s.slice(0,s.length-a.length);return /[ء-ي]$/.test(x)?x+b:null}
function jz(a,b){
  if(a==b)return /ن[َِ]$/.test(a)?': охиридаги '+A('ن')+' — олмош, тушмайди':'';
  if(a=='ُ'&&b=='ْ')return ': охирги замма сукунга айланади';
  if(/ن[َِ]$/.test(a))return ': охиридаги '+A('ن')+' тушади'+(/وا$/.test(b)?', «вов»дан кейин алиф ёзилади':'');
  return ''}
function ys(v,K,i){
  var key=v.id+'|'+K+'|'+i;if(YSC[key])return YSC[key];
  var act=P(v.T[K][i],v.r),q=qolip(v,K,i),st=[],X=null,par=null,bK=MJR[K]||K,R=ROWS[bK],k=R&&v.T[K].length==R.length?R[i]:i;
  function Q(c,j){return qolip(v,c,j)}
  function AS(c,j){var t=Q(c,j);return t?hzT(tok(t,v.r)):null}
  function AC(c,j){return v.T[c]&&v.T[c][j]!=null?P(v.T[c][j],v.r):null}
  function S(t,f,a,b){st.push({t:t,f:f,a:a||'',b:b||''})}
  function vz(t){return A(P(t,'فعل'))}
  S('Ўзак ҳарфлари',v.r.split('').join(' '));
  if(!q){S(cn(K),act);return YSC[key]={st:st,df:null,K:K,i:i}}
  if(K=='mm'){
    var q0=Q('mm',0);
    if(!i){X=AS('mm',0);S('Мозий — '+vz(q0)+' вазнида',X)}
    else{var a0=AC('mm',0),sf=tsuf(q),e=eop(a0,tsuf(q0),sf);
      S(A(SIGA[0][0])+' шакли'+(e?'':' — асли'),e?a0:AS('mm',0));
      X=e||AS('mm',i);S(A(SIGA[k][0])+' учун охирига '+A('ـ'+sf)+' қўшилади',X,'',sf);if(e)par=['mm',0]}
  }
  else if(K=='mj'){S('Маълуми',AC('mm',i));X=AS('mj',i);S('Мажҳул: биринчи ҳарфи заммали, охирги ўзак ҳарфидан олдингиси касрали бўлади',X)}
  else if(K=='rj'){S('Маълуми',AC('rm',i));X=AS('rj',i);S('Мажҳул: музорий ҳарфи заммали, охирги ўзак ҳарфидан олдингиси фатҳали бўлади',X)}
  else if(K=='rm'){
    var q0=Q('rm',0),p0=tpre(q0),pi=tpre(q),z=fd(q0),s0=tsuf(q0),sf=tsuf(q),c2=q0.charAt(q0.indexOf('2')+1);
    if(!i){X=AS('rm',0);S('Музорий ҳарфи '+A(pi+'ـ')+' қўшилади: биринчи ўзак ҳарфи сокин, иккинчиси '+(c2=='ُ'?'заммали':(c2=='ِ'?'касрали':'фатҳали'))+' ('+vz(q0)+' вазни)',X,pi)}
    else{var a0=AC('rm',0),B=a0&&a0.indexOf(p0)==0?pi+a0.slice(p0.length):null,e=B&&(sf===s0?B:eop(B,s0,sf));
      if(!e)B=hzT(tok(pi+q0.slice(z),v.r));
      S(A(SIGA[k][0])+' учун музорий ҳарфи '+A(pi+'ـ')+' қўшилади'+(e?'':' — асли'),B,pi);
      if(sf!==s0){X=e||AS('rm',i);S('Охирига '+A('ـ'+sf)+' қўшилади',X,'',sf)}else X=e||B;
      if(e)par=['rm',0]}
  }
  else if(K=='amr'){
    var qp=Q('rm',k),ap=AC('rm',k),pp=tpre(qp),s0=tsuf(qp),sf=tsuf(q),pa=tpre(q),Y=ap&&ap.indexOf(pp)==0?eop(ap.slice(pp.length),s0,sf):null,al=!Y;
    if(al){ap=AS('rm',k);Y=hzT(tok(q.slice(fd(q)),v.r))}
    S('Музорийси'+(al?' — асли':''),ap);
    S('Музорий ҳарфи '+A(pp+'ـ')+' ташланади, охири жазм бўлади'+jz(s0,sf),Y);
    if(pa&&Y.charAt(1)=='ْ'){X=hzFix(pa+Y);S('Биринчи ҳарфи сокин — бошига васл ҳамзаси '+A(pa)+' келади'+(pa.indexOf('ُ')>0?' («айн» заммали бўлгани учун — заммали)':' (касрали)'),X,pa)}
    else{X=Y;if(pa)st[st.length-1].t+='. Биринчи ҳарфи ҳаракатли — васл ҳамзаси керак эмас'}
    if(!al)par=['rm',k]}
  else if(YPAR[K]){
    var PK=YPAR[K],qp=Q(PK,k),ap=AC(PK,k),pp=tpre(qp),pc=tpre(q),pt=pc.slice(pc.length-pp.length)===pp?pc.slice(0,pc.length-pp.length):'',
        s0=tsuf(qp),sf=tsuf(q),e=ap?(s0===sf?ap:eop(ap,s0,sf)):null,zr=A(pt.trim());
    if(e==null)ap=AS(PK,k);
    S((PK=='rj'?'Мажҳул музорийси':'Музорийси')+(e==null?' — асли':''),ap);
    X=e!=null?pt+e:AS(K,i);
    S(bK=='nafy'?zr+' келади — музорий ўзгармайди':(bK=='jahd'?zr+' келади ва охирини жазм қилади':(bK=='nahy'?'Наҳий '+zr+'си келади ва охирини жазм қилади':'Амр «лом»и '+zr+' келади ва охирини жазм қилади'))+(bK=='nafy'?'':jz(s0,sf)),X,pt);
    if(e!=null)par=[PK,k]}
  else{   /* ismlar: foil, maful, zm, ol, tf */
    var q0=Q(K,0),c3=q0.lastIndexOf('3'),b3=c3<0?null:q0.slice(0,c3+1),lb=labels(K,v.T[K].length)[i];
    if(!i){var qb=q0;(QAV[K]||[]).forEach(function(c){if(lev(hzT(tok(c,v.r)),act)<lev(hzT(tok(qb,v.r)),act))qb=c});   /* vazni bir nechta (مَفْعَلٌ / مَفْعِلٌ): haqiqiy shaklga yaqini — sarfi sag'irdagi «аслида» (aslS) bilan bir xil */
      X=hzT(tok(qb,v.r));S(cn(K)+' — '+vz(qb)+' вазнида',X)}
    else if(b3&&q.indexOf(b3)==0){var a0=AC(K,0),sf=tsuf(q),e=eop(a0,tsuf(q0),sf);
      S(cn(K)+(e?'':' — асли'),e?a0:AS(K,0));
      X=e||AS(K,i);S(lb.s+': охирига '+A('ـ'+sf)+' қўшилади',X,'',sf);if(e)par=[K,0]}
    else{X=AS(K,i);S(lb.s+' — '+vz(q)+' вазнида',X)}
  }
  if(X==null)X=act;
  var d=null;
  if(hzN(X)!==hzN(act))d={k:K,i:i,x:X,a:act};
  else{st[st.length-1].f=act;if(par){var pr=ys(v,par[0],par[1]).df;if(pr)d={k:pr.k,i:pr.i,x:pr.x,a:pr.a,inh:1}}}
  return YSC[key]={st:st,df:d,K:K,i:i}}
/* dars matnida shu tur namunasining shu shakli: zanjir oxiri (ustun) yoki shakl yozilgan qator */
function hasW(l,f){var i=l.indexOf(f),W=/[ء-يً-ْٰ]/;while(i>=0){if(!W.test(l.charAt(i-1)||' ')&&!W.test(l.charAt(i+f.length)||' '))return true;i=l.indexOf(f,i+1)}return false}
/* bo'lim sarlavhasi shaklning turkumiga mos bo'lsin (بِيعَا — majhul moziy ham, amr ham: «Амри ҳозирда» bo'limi majhulga sabab emas) */
function yCat(K,t){if(!/Мозий|Мажҳул|Музорий|Амри ҳозир|Жазм|Исм/.test(t))return true;
  var b=MJR[K]||K,ok=/^(foil|maful|zm|ol|tf)$/.test(b)?'Исм':({mm:'Мозий',rm:'Музорий',amr:'Амри ҳозир|Жазм',jahd:'Жазм|Музорий',ag:'Жазм|Музорий',nahy:'Жазм|Музорий',nafy:'Музорий'})[b]||'';
  if(K!==b)ok='Мажҳул'+(ok?'|'+ok:'');
  return !ok||new RegExp(ok).test(t)}
/* fb — yaqin katakdan: «o'zgarmaydi» degan qator sabab bo'lmaydi */
function ydars(v,K,i,fb){
  var m=CUR.models.filter(function(x){return x.t==v.t})[0];if(!m||!m.dars||!m.T[K]||m.T[K][i]==null)return null;
  var f=P(m.T[K][i],m.r),b=null;
  m.dars.forEach(function(s){if(!yCat(K,s[0]))return;s[1].forEach(function(l,j){if(b&&b.z)return;
    if(l.charAt(0)=='='){var it=l.slice(1).split(' → ');if(it[it.length-1]==f)b={s:s,j:j,z:1,it:it,m:m}}
    else if(!b&&s[0]!='Таърифи'&&hasW(l,f)&&!(fb&&/ўз ҳолида|ўз ўрнида|тушмайди|солим каби|эълол йўқ|идғом йўқ/.test(l)))b={s:s,j:j,z:0,m:m}})});
  return b}
/* shu turkumda shu katakka o'xshash qatorlar: qo'shimchasi bir xil harakat bilan boshlanadi (masalan, lom sokin bo'ladigan to'qqiz siyg'a) */
function yNear(v,K,i){var q=qolip(v,K,i),g=q&&tsuf(q),o=[];if(g==null)return o;
  v.T[K].forEach(function(_,j){var t=j!=i?qolip(v,K,j):null,h=t?tsuf(t):null;if(h!=null&&h.charAt(0)==g.charAt(0))o.push(j)});
  return o.sort(function(a,c){return Math.abs(a-i)-Math.abs(c-i)})}
/* sababi: topilgan qator + undan oldingi sababli qator («чунки / учун / бўлса») gacha; oraliqdagi boshqa holat (zanjir va kirishi) tashlanadi */
function why(L,j){
  var kw=function(s){return s.charAt(0)!='='&&/чунки|учун|бўлса/.test(s)},o=[j],k=j,p;
  if(L[j].charAt(0)=='='&&j>0&&L[j-1].charAt(0)!='='){k=j-1;o.unshift(k)}
  p=k-1;
  while(!kw(L[k])&&p>=0&&o.length<5){
    if(L[p].charAt(0)=='='){if(p>0&&kw(L[p-1])){o.unshift(p-1,p);break}p-=2;continue}
    o.unshift(p);k=p;p--}
  return o}
function yWhy(R,skip,SH){SH=SH||{};var L=R.s[1],u=SH[R.s[0]]=SH[R.s[0]]||{},ix=why(L,R.j).filter(function(j){var f=j!==skip&&!u[j]&&!/^[^؀-ۿ]{0,24}:$/.test(L[j].trim());u[j]=1;return f});
  return '<div class="yrs"><small>'+(R.fb?'Ўхшаш ҳолат — «Ўзгаришлари», ':'«Ўзгаришлари» — ')+R.s[0]+'</small>'+ix.map(function(j){var l=L[j];
    return l.charAt(0)=='='?'<div class="zj">'+l.slice(1).split(' → ').map(A).join(' → ')+'</div>':'<p>'+arx(l)+'</p>'}).join('')+'</div>'}
function yDf(v,y){
  var d=y.df,r=ydars(v,d.k,d.i),R=r,ch=[d.x,d.a],skip=-1,h='<b class="ydt">Солимдан фарқи</b>',bk=MJR[d.k]||d.k,RW=ROWS[bk],sk=RW&&v.T[d.k].length==RW.length?RW[d.i]:d.i,mad=hzN(d.x).replace(/ءَا/g,'آ')==hzN(d.a);
  /* shu katak darsda yo'q bo'lsa — yaqini: shu turkumdagi o'xshash qator, 1-qatori; keyin «Ўхшаш ҳолат» (fb): ma'lumi, jahdi, muzoriysi, ismda — foil, moziy */
  if(!R)yNear(v,d.k,d.i).concat([0]).forEach(function(j){if(!R&&j!==d.i)R=ydars(v,d.k,j,1)});
  if(!R){var CC=/^(jahd|nafy|nahy|ag)$/.test(bk)&&d.k!==bk?[[bk,d.i],[bk,0]]:[];   /* majhul moziy/muzoriyga ma'lumining sababi to'g'ri kelmaydi (boshqa jarayon) */if(/^(jahd|ag|nahy|amr)$/.test(bk))CC.push(['jahd',sk]);if(YPAR[bk]||bk=='rm')CC.push(['rm',sk],['rm',0]);if(/^(foil|maful|zm|ol|tf)$/.test(bk))CC.push(['foil',0],['mm',0]);
    CC.forEach(function(c){if(!R&&v.T[c[0]]&&!(c[0]==d.k&&c[1]==d.i)){R=ydars(v,c[0],c[1],1);if(R)R.fb=1}})}
  if(mad&&R&&!/мад/.test(R.s[1][R.j]))R=null;
  if(r&&r.z&&r.m===v){var n=-1;r.it.forEach(function(x,j){if(n<0&&hzN(x)==hzN(d.x))n=j});ch=n>=0?r.it.slice(n):r.it;skip=r.j}
  if(d.inh){var lb=yLb(v,d.k,d.i);h+='<p>Ўзгариш асос шаклдан келган — '+cn(d.k)+', '+(lb.p?A(lb.p)+' ':'')+lb.s+':</p>'}
  h+='<div class="zj">'+ch.map(A).join(' → ')+'</div>';
  var nt=mkF(v,d.k,d.i).n;if(nt.length)h+='<small class="nt">'+nt.join(', ')+'</small>';
  var SH={},m0=CUR.models.filter(function(x){return x.t==v.t})[0],IQ=m0&&m0.dars&&m0.dars.filter(function(x){return x[0]=='Идғом қоидаси'})[0];
  if(IQ&&(R?R.s!==IQ:/идғом/.test(nt.join(' '))))h+='<div class="yrs"><small>«Ўзгаришлари» — '+IQ[0]+'</small><p>'+arx(IQ[1][0])+'</p></div>';   /* muzoafda — idg'om qoidasi doim */
  if(R)h+=yWhy(R,skip,SH);
  else if(mad)h+='<div class="yrs"><p>Ҳамзадан кейин алиф келса, иккаласи битта мадли алиф бўлиб ёзилади: '+A('أَا')+' → '+A('آ')+'.</p></div>';
  if(d.inh){var o=ydars(v,y.K,y.i);if(o&&(!R||o.s!==R.s||o.j!==R.j))h+=yWhy(o,-1,SH)}
  return h}
/* bo'laklar: qo'shimcha — .af; harf ulanishi uzilmasin — ZWJ (mkF kabi); qo'shimcha boshidagi harakat o'z harfida qoladi */
function sp(f,a,b){a=a||'';b=(b||'').replace(/^[ً-ْٰ]+/,'');if(!a||f.indexOf(a)!==0)a='';if(!b||f.slice(f.length-b.length)!==b)b='';
  return [[a,'af'],[f.slice(a.length,f.length-b.length),''],[b,'af']]}
function seg(w){w=w.filter(function(p){return p[0]});
  var J=w.map(function(p,n){if(!n)return 0;var a=tok(w[n-1][0]);return ulanadi(a[a.length-1].b,tok(p[0])[0].b)?1:0});
  return w.map(function(p,n){var s=(J[n]?ZWJ:'')+p[0]+(J[n+1]?ZWJ:'');return p[1]?'<span class="'+p[1]+'">'+s+'</span>':s}).join('')}
function ySel(td){var i=+td.getAttribute('data-x'),K=td.getAttribute('data-k');
  [].forEach.call(document.querySelectorAll('#sbd td.sel'),function(x){x.classList.remove('sel')});mark(-1);
  td.classList.add('sel');yOpen(K,i)}
function ySt(j,c,x){return '<div class="yst'+x+'" data-j="'+j+'"><span class="yn">'+(j+1)+'</span><div class="yt">'+c+'</div></div>'}
function yOpen(K,i){
  var v=SV,y=ys(v,K,i),lb=yLb(v,K,i),h='<div class="yb" role="dialog" aria-modal="true"><div class="yh"><button class="x" onclick="yClose()" aria-label="Ёпиш">✕</button>'+
    '<div class="yf"><span class="ar">'+mkF(v,K,i).h+'</span><small>'+cn(K)+' · '+(lb.p?A(lb.p)+' ':'')+lb.s+'</small></div></div><div class="ycap">Қандай ясалди</div>';
  y.st.forEach(function(s,j){h+=ySt(j,'<span>'+s.t+'</span><span class="yw ar">'+seg(sp(s.f,s.a,s.b))+'</span>','')});
  if(y.df)h+=ySt(y.st.length,yDf(v,y),' df');
  h+='</div>';
  var m=$('#ysm');m.innerHTML=h;m.classList.add('on');m.scrollTop=0;
}
function yClose(){var m=$('#ysm');if(m)m.classList.remove('on');[].forEach.call(document.querySelectorAll('#sbd td.sel'),function(x){x.classList.remove('sel')})}
$('#ysm').addEventListener('click',function(e){if(e.target.id=='ysm')yClose()});
function mark(i,K){[].forEach.call(document.querySelectorAll('#sbd td.f'),function(td){td.classList.toggle('pl',i>=0&&td.getAttribute('data-k')==K&&+td.getAttribute('data-x')==i)})}
function plUI(){[].forEach.call(document.querySelectorAll('#sbd th[data-k]'),function(t){t.classList.toggle('on',PLAY===t.getAttribute('data-k'))})}
function plStop(){PLAY=false;stopSay();mark(-1);plUI()}
function playAll(K){
  var n=SV.T[K].length,i=0,A=SV.au&&SV.au.s[K];
  [].forEach.call(document.querySelectorAll('#sbd td.sel'),function(x){x.classList.remove('sel')});
  stopSay();PLAY=K;plUI();
  function go(k){mark(k,K);var tr=$('#sbd tr[data-i="'+k+'"]');if(tr)tr.scrollIntoView({block:'nearest',behavior:'smooth'})}
  if(A&&A.length==n&&A.every(Boolean)){   /* yozilgan ovoz: uzluksiz o'qish, kataklar ovozga ergashadi */
    au(SV);var cur=-1;AU.currentTime=Math.max(0,A[0][0]-.05);var p=AU.play();if(p&&p.catch)p.catch(function(){});
    watch(cutAt(SV.au,A[n-1][1]),function(){if(PLAY===K)plStop()});
    (function w(){if(PLAY!==K||AU.paused)return;var t=AU.currentTime,k=0;while(k+1<n&&t>=A[k+1][0]-.06)k++;
      if(k!=cur){cur=k;go(k)}
      requestAnimationFrame(w)})();
    return}
  (function nx(){if(PLAY!==K)return;if(i>=n){plStop();return}
    go(i);var k=i++;say(SV,K,k,function(){setTimeout(nx,180)})})();
}
function pickCmp(){
  var a=allV().filter(function(x){return x.v!==SV}),b=$('#sbd');
  b.innerHTML='<p class="note">Қайси феъл билан солиштирамиз?</p>'+a.map(function(x,i){var v=x.v;return '<div class="vb" data-i="'+i+'"><div class="mn">'+esc(v.mn)+'<span class="tg">'+v.tn+'</span></div><div class="fm ar">'+v3(v,C)+'</div></div>'}).join('');
  [].forEach.call(b.querySelectorAll('.vb'),function(d){d.onclick=function(){CMP=a[+d.getAttribute('data-i')].v;draw()}});
}
function closeSh(){stopSay();PLAY=false;yClose();$('#sh').classList.remove('on')}
$('#sh').addEventListener('click',function(e){if(e.target.id=='sh')closeSh()});
/* yonga surish — keyingi / oldingi shakl (02.12.2026). Chap chetdan (28 px) boshlangan surish — tg.js niki («orqaga»); yorliqlar qatori o'zi suriladi. */
function catStep(d){
  if(!SV||CMP||ONE)return;var cs=cats(SV),i=0;cs.forEach(function(c,k){if(c[0]==SC)i=k});
  SC=cs[(i+d+cs.length)%cs.length][0];stopSay();PLAY=false;draw();$('#sbd').scrollTop=0;
}
(function(){var x0=null,y0=0,bx=$('#sbx');
  bx.addEventListener('touchstart',function(e){var t=e.touches[0];x0=null;if(e.touches.length>1||t.clientX<=28)return;
    if(e.target.closest&&e.target.closest('.cats,.acts,.seg'))return;x0=t.clientX;y0=t.clientY},{passive:true});
  bx.addEventListener('touchend',function(e){if(x0==null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
    if(Math.abs(dx)<60||Math.abs(dx)<Math.abs(dy)*2)return;catStep(dx<0?1:-1)},{passive:true});
})();

/* ---------- mashq ---------- */
var Q=null;
function uniq(F,k){var c=0;F.forEach(function(x){if(x==F[k])c++});return c==1}
function errs(){return ST.err=ST.err||[]}
/* xato yozuvi: [fe'l ID, shakl turi, siyg'a]; 02.12.2026 gacha [CUR.verbs dagi raqam, …] — eski_id orqali shu bobda topiladi */
function eV(ref){var x=typeof ref=='number'?byId(CUR.id+'/v'+ref):byId(ref);return x&&x.L==CUR?x.v:null}
function qBuild(ref,cat,k){
  var v=eV(ref);if(!v||!v.T[cat]||v.T[cat][k]==null)return null;var F=v.T[cat],c=F[k],d=shuffle(F.filter(function(x,i,a){return x!=c&&a.indexOf(x)==i})).slice(0,3);if(d.length<3)return null;
  var R=ROWS[cat],sk=R?R[k]:k;
  return {t:CN[cat]+' · '+SIGA[sk][1],a:SIGA[sk][0],s:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r)+' — '+v.mn,o:shuffle(d.concat([c])).map(function(x){return {h:A(P(x,v.r)),ok:x==c,f:x}}),ty:'build',v:v,K:cat,k:k,sk:sk,
          e:[v.id,cat,k],eo:typeof ref=='number'?[ref,cat,k]:null};
}
function mkQ(){
  var V=CUR.verbs,out=[],E=errs().filter(function(e){return typeof e[0]=='number'||e[0].indexOf(CUR.id+'/')==0}).slice(0,4);
  E.forEach(function(e){var q=qBuild(e[0],e[1],e[2]);if(q){q.rv=1;out.push(q)}else{var a=errs().indexOf(e);if(a>=0)errs().splice(a,1)}});
  var types=shuffle(['siga','build','tur','mu','siga','build','amr','siga','build','tur']).slice(0,10-out.length);
  types.forEach(function(ty){
    for(var tries=0;tries<30;tries++){
      var vi=Math.floor(Math.random()*V.length),v=V[vi],q=null;
      if(ty=='siga'){var cat=pick(['mm','rm']),k=Math.floor(Math.random()*14);if(!uniq(v.T[cat],k))continue;
        var o=shuffle(SIGA.map(function(s,i){return i}).filter(function(i){return i!=k&&SIGA[i][0]!=SIGA[k][0]})).slice(0,3).concat([k]);
        q={t:'Бу қайси сийға? ('+(cat=='mm'?'мозий':'музорий')+')',a:P(v.T[cat][k],v.r),s:P(v.T.mm[0],v.r)+' – '+v.mn,o:shuffle(o).map(function(i){return {h:A(SIGA[i][0])+'<small>'+SIGA[i][1]+'</small>',ok:i==k,k:i}}),ty:'siga',v:v,K:cat,k:k,sk:k,e:[v.id,cat,k]}}
      else if(ty=='build'){var cat=pick(['mm','rm','jahd','amr']),n=v.T[cat].length,k=Math.floor(Math.random()*n);if(v.l&&MAJ[cat])continue;q=qBuild(v.id,cat,k)}
      else if(ty=='tur'){var ts=CUR.models.filter(function(m){return m.tn!=v.tn}),yq=(QYQ[v.t]||[]).map(function(c){return ts.filter(function(m){return m.t==c})[0]}).filter(Boolean).slice(0,2);
        ts=yq.concat(shuffle(ts.filter(function(m){return yq.indexOf(m)<0}))).slice(0,3).concat([v]);   /* chalg'ituvchi: ikkitasi — eng ko'p adashtiriladigan qism */
        q={t:'Бу феъл қайси қисмдан?',a:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r),s:v.mn,ty:'tur',v:v,o:shuffle(ts).map(function(x){return qQism(x.t,x.tn==v.tn)})}}
      else if(ty=='mu'){if(!v.alt)continue;var c=P(v.T.rm[0],v.r);
        q={t:'Музорийси қайси? ('+CUR.n+')',a:P(v.T.mm[0],v.r),s:v.mn,ty:'mu',v:v,c:c,o:shuffle([v.T.rm[0]].concat(v.alt)).map(function(x){return {h:A(P(x,v.r)),ok:x==v.T.rm[0],f:x}}),iz:CUR.qmu}}
      else if(ty=='amr'){if(!v.alta)continue;var c=v.T.amr[0];
        q={t:'Амри ҳозир (мухотаб) қайси?',a:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r),s:v.mn,ty:'amr',v:v,c:P(c,v.r),o:shuffle([c].concat(v.alta)).map(function(x){return {h:A(P(x,v.r)),ok:x==c,f:x}}),iz:CUR.qamr}}
      if(q){out.push(q);break}
    }
  });
  return out;
}
function mashq(el){
  var p=ST[CUR.id]||{},n=errs().length,ch=false;
  if(Q&&Q.L==CUR.id&&Q.i<Q.qs.length){if(Q.qs[Q.i].done)Q.i++;ch=Q.i>0&&Q.i<Q.qs.length}   /* ✕ yoki «орқага» bilan chiqilgan, tugamagan mashq */
  el.innerHTML='<div class="card"><h3>Машқ</h3><p>10 та савол: сийғани топиш, тўғри шаклни танлаш, феълнинг қисмини ва музорийсини аниқлаш.</p>'+
    (n?'<p>↻ Аввалги хатолардан <b>'+Math.min(4,n)+'</b> таси яна сўралади.</p>':'')+
    (p.best!=null?'<p>Энг яхши натижа: <b>'+p.best+'%</b></p>':'')+(ch?'<button class="sbtn full" id="qdv" style="margin-bottom:10px">Давом этиш — '+(Q.i+1)+'-савол</button>':'')+
    '<button class="sbtn full'+(ch?' ln':'')+'" id="qst">'+(ch?'Бошидан бошлаш':'Бошлаш')+'</button></div>';
  $('#qst').onclick=function(){qbosh(mkQ(),0)};if(ch)$('#qdv').onclick=function(){qshow($('#tc'));window.scrollTo(0,0)};
}
/* BALL (26.11.2026; tg.js Ball, takror.js REY): har javob takror jurnaliga — xs<savol kodi>; to'g'ri — 10 ball, bitta savol kuniga bir marta */
/* 02.12.2026: atama «музореъ» → «музорий»; ball kodi eski matndan olinadi (o'quvchining eski javoblari bilan bir xil qolsin) */
function qT(t){return t.replace(/қайси қисмдан/g,'қайси турдан').replace(/узорийси/g,'узореъи').replace(/узорий/g,'узореъ')}
function qkod(q){var x=(CUR&&CUR.id)+'|'+qT(q.t)+'|'+q.a+'|'+q.s,h=5381;for(var i=0;i<x.length;i++)h=((h<<5)+h+x.charCodeAt(i))|0;return (h>>>0).toString(36)}
/* ---- savol ko'rinishi (29.12.2026, ish/sarf-savol): q.ty — tur | siga | build | mu | amr; q.v — fe'l; q.K, q.k — shakl turi va raqami, q.sk — SIGA raqami.
   Ball kodi (qkod) avvalgidek q.t, q.a, q.s dan — ular ekranga chiqmaydi, o'zgartirilmaydi ---- */
/* qismning belgisi — izoh uchun (matni `DARS` «Таърифи» dan qisqartirilgan) */
var QBL={salim:'ўзакда иллат ҳарфи, ҳамза ва такрор ҳарф йўқ',mahmuz_f:'биринчи ўзак ҳарфи — ҳамза',mudoaf:'иккинчи ва учинчи ўзак ҳарфи бир хил',
  misol_w:'биринчи ўзак ҳарфи — و',misol_y:'биринчи ўзак ҳарфи — ي',ajvaf_w:'ўртадаги ўзак ҳарфи — و',ajvaf_y:'ўртадаги ўзак ҳарфи — ي',
  noqis_w:'охирги ўзак ҳарфи — و',noqis_y:'охирги ўзак ҳарфи — ي',lafif_m:'икки иллат ҳарфи ёнма-ён: ўртада ва охирида',lafif_f:'икки иллат ҳарфи четларда: бошида ва охирида'};
/* eng ko'p adashtiriladigan qismlar — chalg'ituvchi javob uchun */
var QYQ={salim:['mudoaf','mahmuz_f'],mahmuz_f:['salim','misol_w'],mudoaf:['salim','ajvaf_y','ajvaf_w'],misol_w:['misol_y','lafif_f'],misol_y:['misol_w','ajvaf_y'],
  ajvaf_w:['noqis_w','mudoaf'],ajvaf_y:['noqis_y','misol_y'],noqis_w:['ajvaf_w','mudoaf'],noqis_y:['ajvaf_y','lafif_m'],lafif_m:['lafif_f','noqis_y'],lafif_f:['lafif_m','misol_w']};
function qNom(t){var o=null;LS.forEach(function(L){L.models.forEach(function(m,i){if(m.t==t&&!o)o=[(L.tur.filter(function(x){return x[0]==m.tn})[0]||[])[3]||m.tn,m.tn.replace(/ \(.*/,'')]})});return o||['','']}
function qQism(t,ok){var n=qNom(t);return {h:A(n[0])+'<small>'+n[1]+'</small>',ok:ok,t:t}}
function bosh(x){return x.charAt(0).toUpperCase()+x.slice(1)}
/* siyg'aning belgisi: qo'shimcha harflar (qolipdan — tur o'zgarishidan qat'i nazar bir xil) */
function qBelgi(v,K,k){
  var q=qolip(v,K,k);if(!q)return '';var a=tpre(q).split(' ').pop(),b=(tsuf(q)||'').replace(/^[ً-ْ]+/,''),o=[];
  if(K=='rm'||K=='jahd')o.push('бошидаги '+A(a+'ـ'));if(b)o.push('охиридаги '+A('ـ'+b));
  return o.length?'Белгиси — '+o.join(' ва ')+'.':'Охирида қўшимча йўқ.'}
function qOlm(v,K,f){var R=ROWS[K],o=[];v.T[K].forEach(function(x,i){var p=SIGA[R?R[i]:i][0];if(x==f&&o.indexOf(p)<0)o.push(p)});return o.map(A).join(' ва ')}
/* savolning o'rtasi: bo'sh katak («؟»), javobdan keyin to'ladi */
function qOrta(q,on){
  var v=q.v,bk=function(h){return '<span class="bk ar'+(on?' on':'')+'">'+(on?h:'؟')+'</span>'},pl=function(t){return '<span class="pl">'+t+'</span>'},mn='<span class="mn">'+esc(v.mn)+'</span>';
  if(q.ty=='tur')return pl(esc(v.mn))+'<div class="f3">'+[['мозий',P(v.T.mm[0],v.r)],['музорий',P(v.T.rm[0],v.r)]].concat(v.ms?[['масдар',v.ms]]:[]).map(function(x){return '<div>'+A(x[1])+'<small>'+x[0]+'</small></div>'}).join('')+'</div><span class="oz1">'+(on?'Ўзаги':'Аввал ўзагини топинг')+'</span>'+
    (on?ozk(v.r):'<div class="ozk yq">'+'فعل'.split('').map(function(c){return '<div><span class="ar">؟</span><small class="ar">'+c+'</small></div>'}).join('')+'</div>');
  if(q.ty=='siga')return pl(CN[q.K])+'<div class="eq">'+bk(SIGA[q.k][0])+'<span class="ar">'+(on?mkF(v,q.K,q.k).h:P(v.T[q.K][q.k],v.r))+'</span></div><span class="mn">'+A(v3(v))+'</span>'+mn;
  if(q.ty=='build')return pl(CN[q.K])+'<div class="eq"><span class="ar">'+SIGA[q.sk][0]+'</span>'+bk(mkF(v,q.K,q.k).h)+'</div><span class="mn">'+A(v3(v))+'</span>'+mn;
  return pl(q.ty=='mu'?'Мозий → музорий':'Музорий → амр')+'<div class="eq"><span class="ar">'+P(v.T[q.ty=='mu'?'mm':'rm'][0],v.r)+'</span><span class="ar" style="color:var(--mu)">←</span>'+bk(q.c)+'</div>'+mn}
var QSV={tur:'Бу феъл қайси қисмдан?',siga:'Бу қайси сийға?',build:'Мос шаклини топинг',mu:'Музорийси қайси?',amr:'Амри ҳозири қайси?'};
/* izoh: [to'g'ri javobning sababi, tanlangan xato javob haqida] */
function qIzoh(q,o){
  var v=q.v;
  if(q.ty=='tur'){var ko=/^(ajvaf|noqis)/.test(v.t)?' ('+A(P(v.T.rm[0],v.r))+' да кўринади)':'';
    return [arx(bosh(QBL[v.t]))+ko+'.',o&&!o.ok?qNom(o.t)[1]+'да эса '+arx(QBL[o.t].replace('ўзакда ',''))+'.':'']}
  if(q.ty=='siga')return [qBelgi(v,q.K,q.k),o&&!o.ok?'Сиз танлаган '+A(SIGA[o.k][0])+' учун: '+A(P(v.T[q.K][o.k],v.r)):''];
  if(q.ty=='build')return [qBelgi(v,q.K,q.k),o&&!o.ok?'Сиз танлаган '+A(P(o.f,v.r))+' — '+qOlm(v,q.K,o.f)+' шакли.':''];
  var h=o&&!o.ok?{'َ':'фатҳали','ِ':'касрали','ُ':'заммали'}[(o.f.match(/2([َُِ])/)||[])[1]]:'';   /* tanlagan shaklida «айн» harakati */
  return [q.iz+'.',h?'Сиз танлаганда «айн» '+h+(q.ty=='amr'?', амрда эса у музорийдагидек қолади.':'.'):'']}
function qshow(el){
  var q=Q.qs[Q.i];Q.t0=Date.now();$('#app').classList.add('mq');
  el.innerHTML='<div class="mz"><div class="mzt"><button class="x" id="qcl" aria-label="Машқдан чиқиш">✕</button>'+qkat()+'</div>'+
    '<div class="mzn">'+(Q.i+1)+'-савол'+(q.rv?' · ↻ аввалги хато':'')+'</div><h2 class="mzh">'+QSV[q.ty]+'</h2>'+
    '<div class="mzs" id="qor">'+qOrta(q,0)+'</div>'+
    '<div class="mzo'+(q.o.length==3?' u3':'')+'">'+q.o.map(function(o,i){return '<button data-i="'+i+'">'+o.h+'</button>'}).join('')+'</div></div>'+
    '<div class="mzp" id="qx" role="status"><div><button class="sbtn full bm" id="qbm">Билмайман</button></div></div>';
  $('#qcl').onclick=qchiq;$('#qbm').onclick=function(){javob(-1)};
  var B=el.querySelectorAll('.mzo button');[].forEach.call(B,function(b){b.onclick=function(){javob(+b.getAttribute('data-i'))}});
  function javob(i){
    if(q.done)return;q.done=1;var b=B[i],ok=i>=0&&q.o[i].ok,E=errs(),key=q.e&&q.e.join('|');
    [].forEach.call(B,function(x,j){if(q.o[j].ok)x.classList.add('ok')});el.querySelector('.mzo').classList.add('dn');
    if(q.eo){var ko=q.eo.join('|');for(var j=E.length-1;j>=0;j--)if(E[j].join('|')==ko)E.splice(j,1)}
    if(key){var at=-1;E.forEach(function(e,j){if(e.join('|')==key)at=j});
      if(ok&&at>=0)E.splice(at,1);if(!ok&&at<0)E.push(q.e);save()}
    if(!ok){if(b)b.classList.add('no');Q.mis.push(q)}else Q.ok++;
    q.r=ok?1:-1;var kk=el.querySelectorAll('#qkt i')[Q.i];if(kk)kk.className=ok?'ok':'no';
    if(window.Ball)Ball.yoz('xs'+qkod(q),ok,Date.now()-(Q.t0||Date.now()),b||$('#qbm'));
    $('#qor').innerHTML=qOrta(q,1);
    var iz=qIzoh(q,q.o[i]),X=$('#qx'),yas=q.ty=='build';
    X.className='mzp on';X.style.setProperty('--r',ok?'var(--ok)':'var(--bad)');
    X.innerHTML='<div><div class="hh"><span>'+(ok?'✓ Тўғри!':i<0?'Жавоби — яшил катакда':'✕ Нотўғри')+'</span>'+(yas?'<button id="qys">Қандай ясалди ›</button>':'')+'</div><p>'+iz[0]+'</p>'+(iz[1]?'<p class="s2">'+iz[1]+'</p>':'')+
      '<button class="sbtn full" id="qn">'+(Q.i+1<Q.qs.length?'Кейинги ›':'Натижа ›')+'</button></div>';
    var fq=el.querySelector('.mzo').getBoundingClientRect().bottom+12-(window.innerHeight-X.offsetHeight);if(fq>0){el.querySelector('.mz').style.paddingBottom=(X.offsetHeight+12)+'px';fq=el.querySelector('.mzo').getBoundingClientRect().bottom+12-(window.innerHeight-X.offsetHeight);if(fq>0)window.scrollBy({top:fq,behavior:'smooth'})}   /* past ekranda variantlar izoh ostida qolmasin: avval karta qisqaradi, yetmasa — suriladi */
    if(yas)$('#qys').onclick=function(){SV=q.v;yOpen(q.K,q.k)};
    $('#qn').onclick=function(){Q.i++;if(Q.i<Q.qs.length)qshow(el);else qres(el);window.scrollTo(0,0)};
  }
}
/* ✕, telefon «орқага» tugmasi, chapdan surish (tg.js OYNA «#app.mq») */
function qchiq(){tab('m');window.scrollTo(0,0)}
/* katakchalar (06.12.2026): har savolga bitta katak — q.r: 1 to'g'ri, -1 xato; hozirgisi .cur */
function kat(n,id){var h='';for(var i=0;i<n;i++)h+='<i></i>';return '<div class="kt" id="'+id+'">'+h+'</div>'}
function qbosh(qs,qy){Q={qs:qs,i:0,ok:0,mis:[],qy:qy,L:CUR.id};qshow($('#tc'));window.scrollTo(0,0)}   /* qy — faqat xatolarni qayta yechish: eng yaxshi natijaga yozilmaydi */
function qkat(){return '<div class="kt" id="qkt">'+Q.qs.map(function(x,j){return '<i'+(x.r?' class="'+(x.r>0?'ok':'no')+'"':j==Q.i?' class="cur"':'')+'></i>'}).join('')+'</div>'}
function qShakl(q){var v=q.v;return q.ty=='tur'?P(v.T.mm[0],v.r):q.ty=='siga'||q.ty=='build'?mkF(v,q.K,q.k).h:q.c}
function qJavob(q){var v=q.v;return q.ty=='tur'?qNom(v.t)[1]:q.ty=='siga'||q.ty=='build'?A(SIGA[q.sk][0])+' — '+SIGA[q.sk][1]:q.ty=='mu'?A(P(v.T.mm[0],v.r))+' нинг музорийси':A(P(v.T.rm[0],v.r))+' нинг амри'}
function qres(el){
  var n=Q.qs.length,pc=Math.round(Q.ok*100/n),p=ST[CUR.id]=ST[CUR.id]||{},M=Q.mis;$('#app').classList.add('mq');
  if(!Q.qy&&(p.best==null||pc>p.best))p.best=pc;save();
  el.innerHTML='<div class="mzr"><div class="r1"><i>'+(M.length?pc+'%':'✓')+'</i><h3>'+(M.length?'Машқ тугади':'Ҳаммаси тўғри!')+'</h3><p>'+n+' та саволдан '+Q.ok+' таси тўғри</p>'+qkat()+'</div>'+
    (M.length?'<div class="r2"><h4>Хатоларингиз</h4>'+M.map(function(q){return '<div><p><b>'+qJavob(q)+'</b><small>'+qIzoh(q)[0]+'</small></p><span class="ar">'+qShakl(q)+'</span></div>'}).join('')+'</div>':'')+
    '<div class="r3">'+(M.length?'<button class="sbtn full" id="qq">'+(M.length>1?M.length+' та хатони':'Хатони')+' қайта ечиш</button>':'')+'<button class="sbtn full'+(M.length?' ln':'')+'" id="qa">Янги 10 савол</button><button class="sbtn full ln" id="qb">Бобга қайтиш</button></div></div>';
  $('#qa').onclick=function(){qbosh(mkQ(),0)};$('#qb').onclick=qchiq;
  if($('#qq'))$('#qq').onclick=function(){qbosh(M.map(function(q){q.done=0;q.r=0;q.o=shuffle(q.o);return q}),1)};
}

function route(){$('#app').classList.remove('mq');closeSh();tpHide();var h=decodeURIComponent(location.hash.slice(1));if(/tgWebApp/.test(h))h='';var p=h.split('/');if(/^d\d+$/.test(p[0]))dars(+p[0].slice(1));else if(p[0])lesson(p[0],p[1]);else home();window.scrollTo(0,0)}
addEventListener('hashchange',route);route();
