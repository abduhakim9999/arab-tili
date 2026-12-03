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

/* ---------- bosh sahifa ---------- */
function home(){
  var h='<div class="top"><a class="bk" href="./">‹</a><div class="tt"><h1>Сарф</h1><p>Феъл боблари · тусланиш · машқ</p></div></div>';
  var nv=0;LS.forEach(function(L){nv+=L.verbs.length+L.models.length});
  var last=LS.filter(function(x){return x.id==ST.last})[0]||LS[0],p0=ST[last.id]||{};
  h+='<div class="hero2"><div class="ha ar">عِلْمُ الصَّرْفِ</div>'+
    '<div class="hs"><div><b>'+LS.length+'</b><span>очиқ боб</span></div><div><b>22</b><span>боб жами</span></div><div><b>'+nv+'</b><span>феъл</span></div><div><b>'+(p0.best!=null?p0.best+'%':'—')+'</b><span>машқ</span></div></div>'+
    '<a class="hgo" href="#'+last.id+'">▶ '+(p0.tab?'Давом этиш':'Бошлаш')+': '+last.n+' '+A(last.m)+'</a></div>';
  h+='<div class="srch"><input id="q" type="search" placeholder="Феъл қидириш: باع، يضرب، сотмоқ…" autocomplete="off"></div><div id="qr"></div>';
  var due=(ST.err||[]).length;
  var eL=LS[0].id;(ST.err||[]).some(function(e){if(typeof e[0]=='string'){eL=e[0].split('/')[0];return true}});
  if(due)h+='<a class="it rv" href="#'+eL+'/m"><div class="nb">↻</div><div class="md"><b>Такрор</b><small>Хато қилинган '+due+' та шакл сизни кутяпти</small></div></a>';
  var SAR=['ثُلَاثِيٌّ مُجَرَّدٌ','ثُلَاثِيٌّ مَزِيدٌ','رُبَاعِيٌّ']; 
  DATA.plan.forEach(function(g,gi){
    h+='<div class="stg"><span class="sn">'+(gi+1)+'</span><div><b>'+g[0]+'</b><small class="ar">'+(SAR[gi]||'')+'</small></div></div><div class="tl">';
    if(gi==0)LS.forEach(function(L){var p=ST[L.id]||{};
      h+='<a class="it" href="#'+L.id+'"><div class="nb">'+L.n.replace('-','-<br>')+'</div><div class="md">'+A(L.m)+'<small class="vz">'+A(L.ar)+'</small>'+
        (p.best!=null?'<span class="pg">Машқ: '+p.best+'%</span>':'<span class="pg">Очиқ</span>')+'</div></a>'});
    g[1].forEach(function(x){h+='<div class="it lk"><div class="nb">'+x[0].replace('-','-<br>')+'</div><div class="md">'+A(x[2]||x[1])+'<small class="vz">'+(x[2]?A(x[1]):'')+'тез орада</small></div></div>'});
    h+='</div>';
  });
  $('#app').innerHTML=h;
  $('#q').oninput=function(){search(this.value,$('#qr'))};
}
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
  CUR=L;ST.last=id;save();var p=ST[id]||{};TAB=sub=='m'?'m':(sub=='t'||sub=='f'?'f':(p.tab||'q'));if(TAB=='j'||TAB=='t')TAB='f';
  var h='<div class="top"><a class="bk" href="#">‹</a><div class="tt"><h1>'+L.n+': '+A(L.m)+'</h1><p>'+A(L.ar)+' · '+L.uz+'</p></div></div>'+
    '<div class="tbs" id="tbs">'+[['q','Қоида'],['f','Феъллар'],['m','Машқ']].map(function(t){return '<button data-t="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><div id="tc"></div>';
  $('#app').innerHTML=h;
  [].forEach.call(document.querySelectorAll('#tbs button'),function(b){b.onclick=function(){tab(b.getAttribute('data-t'))}});
  tab(TAB,true);
  if(sub&&/^[mv](\d+$|-)/.test(sub)){var x=byId(id+'/'+sub);if(x&&x.L==L)sheet(x.v)}
}
function tab(t,first){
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
/* ---------- bobdagi turlar ro'yxati (02.12.2026, docs/sarf-reja.md 3.2, 3.5): faqat ma'lumot — qaysi tur keladi, qaysisi kelmaydi.
   03.12.2026 dan bosilmaydi (turga kirish faqat «Феъллар»dan — bir narsa ikki joyda bo'lmasin; foydalanuvchi: «o'zing bilasan»). ---------- */
function turlar(){
  return '<div class="trl">'+(CUR.tur||[]).map(function(t){
    var m=t[1]&&CUR.models.filter(function(x){return x.r==t[1]})[0];
    if(m)return '<div class="tr"><div class="tn">'+t[0]+'<small>'+esc(m.mn)+'</small></div><div class="tv ar">'+v3(m)+'</div></div>';
    return '<div class="tr no"><div class="tn">'+t[0]+'</div><div class="tx">'+(t[2]?arw(t[2]):'бу бобдан келмайди')+'</div></div>'}).join('')+'</div><p class="note" style="margin:6px 2px 0">Ҳар турнинг дарси ва феъллари — «Феъллар» бўлимида.</p>';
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
    '<div class="lg2"><span><span class="ar af">يَـ</span> ўзакка қўшилган</span>'+(c?'<span><span class="ar"><span class="chd">'+c[1].replace(/‍/g,'')+'</span></span> ўзгарган ўзак ҳарфи</span>':'')+
    (ha?'<span><em class="asl">аслида</em> — ўзгаришдан олдин</span>':'')+'</div><div class="ssq">'+q+'</div>'+
    '<p class="lgd">Аввал шу шакллар ёдланади.'+(ha&&!TV&&m.dars&&m.dars.length?' Нима учун ўзгаргани — пастда, «Ўрганиш»да.':'')+'</p></div>';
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
var DQ={0:1};
function drs(m){
  var B=(m.dars||[]).map(function(b){return [b[0],b[1].map(function(p){return p.charAt(0)=='='?'<div class="zj">'+arx(p.slice(1))+'</div>':'<p>'+arx(p)+'</p>'}).join('')]}),q=slq(m);
  if(q)B.push(['Солим билан солиштириш',q]);
  return '<div class="card drs"><h3>Ўрганиш</h3>'+B.map(function(b,i){
    return '<div class="dq'+(DQ[i]?' on':'')+'"><button type="button" onclick="dqT(this,'+i+')">'+b[0]+'<i>›</i></button><div class="db">'+b[1]+'</div></div>'}).join('')+'</div>';
}
function dqT(b,i){DQ[i]=!DQ[i];b.parentNode.classList.toggle('on',!!DQ[i])}
/* tur oynasi: namunaning sarfi sag'iri (jadval — eng tepada, doim ochiq) → «Ўрганиш» (ochiladigan qatorlar) → shu turning fe'llari (fe'l bosilsa — o'z oynasi, tvOpen) */
function tpOpen(mi){var m=CUR.models[mi];if(!m)return;ssStop();if(!TP)TPY=window.pageYOffset||0;TP=m;TV=null;DQ={0:1};tpDraw();window.scrollTo(0,0)}
function tpDraw(){
  var m=TP,g=groups().filter(function(x){return x.m==m})[0],n=1+g.v.length;
  $('#tp').innerHTML='<div class="top"><a class="bk" href="#" onclick="tpClose();return false">‹</a><div class="tt"><h1>'+m.tn+'</h1><p>'+n+' та феъл · '+CUR.n+'</p></div></div>'+
    ssCard(m)+drs(m)+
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
  if(x[0]=='ms'){$('#ssc').innerHTML='<b>масдар</b> — тусланмайди.';ssSay(i);return}
  ssCap();sheet(ssM(),x[0],1);var k=x[2]||0;mark(k,x[0]);ssSay(i);   /* bosilgan shakl qatori bir oz belgilanib turadi (ovoz chiqmasa ham o'chadi) */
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
  el.innerHTML='<div class="srch"><input id="q2" type="search" placeholder="Қидириш: باع، يضرب، сотмоқ…" autocomplete="off"></div><div id="vl"></div>';
  $('#q2').oninput=function(){if(this.value.trim())search(this.value,$('#vl'));else list()};
  function list(){
    $('#vl').innerHTML='<div class="tkl">'+G.map(function(g){
      return '<div class="tk" onclick="tpOpen('+g.mi+')"><div class="tn">'+g.tn+'<small>'+(1+g.v.length)+' та феъл</small></div><div class="tv ar">'+v3(g.m)+'</div><span class="tg">›</span></div>'}).join('')+'</div>'+
      '<p class="note c">Жами '+tot+' та феъл. Турни босинг — дарси, сарфи сағири ва феъллари очилади.</p>';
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
   katak bosilsa — o'qiladi va tagida tuzilishi (detail). */
var SV=null,SC='mm',HIDE=false,CMP=null,PLAY=false,ONE=false,DT='';
function sheet(v,cat,one){
  SV=v;SC=cat||'mm';ONE=!!one;SM='m';CMP=null;HIDE=false;stopSay();PLAY=false;
  var b=$('#sbx');
  var nam=CUR&&CUR.models.indexOf(v)>=0;
  b.innerHTML='<div class="grab"></div><div class="bh"><div class="tt"><div class="hv ar">'+P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r)+(v.ms?' – '+v.ms:'')+'</div>'+
    '<div class="hm">'+esc(v.mn||'')+'</div><div class="hb"><span>'+v.tn+'</span>'+(nam?'<span class="o">намуна</span>':'')+(v.l?'<span>лозим</span>':'')+'</div></div><button class="x" onclick="closeSh()">✕</button></div>'+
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
  $('#sct').textContent=ONE?(CFULL[K]||''):'';DT='';
  if(CMP){   /* ikki fe'lni solishtirish (eski ko'rinishda; hozir chaqirilmaydi) */
    var G=CMP.T[K],r0='<tr class="cmh"><td></td><td class="f">'+C(CMP.T.mm[0],CMP.r)+'</td><td class="f">'+C(v.T.mm[0],v.r)+'</td></tr>';
    F.forEach(function(x,i){if(lab[i].g)r0+='<tr class="gp"><td colspan="3">'+lab[i].g+'</td></tr>';var y=G[i]||'',df=y.replace(/[123]/g,'#')!=x.replace(/[123]/g,'#');
      r0+='<tr><td class="s">'+lab[i].s+(lab[i].p?' '+A(lab[i].p):'')+'</td><td class="f'+(df?' df':'')+'">'+C(y,CMP.r)+'</td><td class="f'+(df?' df':'')+'">'+C(x,v.r)+'</td></tr>'});
    $('#sbd').innerHTML='<table class="tb cmp">'+r0+'</table><p class="note">Сариқ — икки феълда фарқ қиладиган шакллар. <a href="javascript:void 0" onclick="CMP=null;draw()">Солиштиришни ёпиш</a></p>';return}
  var J=MJ[K]&&v.T[MJ[K]]&&!v.l?MJ[K]:null,cols=J?[K,J]:[K],hC=0,hN=0;
  var hd=cols.map(function(k,ci){var c=canSay(v,k);return J||c?'<th'+(c?' data-k="'+k+'"':'')+'>'+(J?(ci?'мажҳул':'маълум'):'Ўқиб бериш')+(c?'<i class="pi"></i>':'')+'</th>':''}).join('');
  var rows=hd?'<tr><th class="lb"></th>'+hd+'</tr>':'';
  F.forEach(function(x,i){
    var g=i>0&&(lab[i].k!=null?lab[i].k%3==0:(F.length==6&&i==3));
    rows+='<tr data-i="'+i+'"'+(g?' class="g"':'')+'><td class="lb">'+(lab[i].p?A(lab[i].p):'')+'<small>'+lab[i].s+'</small></td>'+
      cols.map(function(k){var m=mkF(v,k,i);if(m.n.length)hN=1;if(m.h.indexOf('"chd"')>=0)hC=1;
        return '<td class="f" data-k="'+k+'"><div class="c"><span class="ar fx">'+m.h+'</span>'+(m.n.length?'<small class="nt">'+m.n.join(', ')+'</small>':'')+'</div></td>'}).join('')+'</tr>'});
  var h='<table class="tb2">'+rows+'</table><p class="lgd">'+lgd(hC,hN)+'</p><p class="note">Шаклни босинг — ўқилиши, тузилиши ва шу олмошнинг бошқа шакллари.'+(ONE?'':' Ёнга суринг — кейинги шакл.')+'</p>';
  if(v.l)h+='<p class="note">Бу феъл лозим (ўтимсиз), шунинг учун мажҳул сийғалари ва исми мафъули кўрсатилмади.</p>';
  $('#sbd').innerHTML=h;tbFit();
  if(TP&&SV===TP)ssSync();
  [].forEach.call(document.querySelectorAll('#sbd th[data-k]'),function(t){t.onclick=function(){var k=t.getAttribute('data-k');if(PLAY===k)plStop();else playAll(k)}});
  [].forEach.call(document.querySelectorAll('#sbd td.f'),function(td){td.onclick=function(){if(PLAY)plStop();detail(td)}});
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
/* katak bosilganda: o'qiladi va qator tagida tuzilishi; yana bosilsa yopiladi */
function detail(td){
  var tr=td.parentNode,i=+tr.getAttribute('data-i'),K=td.getAttribute('data-k'),key=K+'|'+i,old=$('#sbd tr.dt');if(old)old.parentNode.removeChild(old);
  [].forEach.call(document.querySelectorAll('#sbd td.sel'),function(x){x.classList.remove('sel')});mark(-1);
  if(DT==key){DT='';stopSay();return}
  DT=key;td.classList.add('sel');say(SV,K,i);
  var v=SV,f=v.T[K][i],lab=labels(SC,v.T[SC].length)[i],h='';
  /* tuzilishi: old qo'shimcha · o'zak · oxirgi qo'shimcha */
  var a=f.search(/[123]/),b=-1;for(var j=f.length-1;j>=0;j--)if(/[123]/.test(f[j])){b=j;break}
  if(a>=0){b++;while(b<f.length&&/[ً-ْ]/.test(f[b]))b++;
    var pre=P(f.slice(0,a),v.r),mid=C(f.slice(a,b),v.r),post=P(f.slice(b),v.r);
    h+='<div class="prt">'+(post?'<span><small>охири</small>'+A(post)+'</span>':'')+'<span class="m"><small>ўзак</small>'+A(mid)+'</span>'+(pre?'<span><small>боши</small>'+A(pre)+'</span>':'')+'</div>'}
  /* shu olmoshning boshqa shakllari */
  if(lab.k!=null){var k=lab.k,L=[];
    CAT.forEach(function(c){var F=v.T[c[0]];if(!F||c[0]==K||(v.l&&MAJ[c[0]]))return;var R=ROWS[c[0]];
      if(R){var ix=R.indexOf(k);if(ix>=0)L.push([CFULL[c[0]],F[ix]])}else if(F.length==14)L.push([CFULL[c[0]],F[k]])});
    if(L.length)h+='<div class="oth"><small>'+A(lab.p)+' — бошқа шаклларда:</small>'+L.map(function(x){return '<div><span>'+x[0]+'</span>'+A(C(x[1],v.r))+'</div>'}).join('')+'</div>'}
  if(!h)return;
  var d=document.createElement('tr');d.className='dt';d.innerHTML='<td colspan="'+tr.children.length+'">'+h+'</td>';tr.parentNode.insertBefore(d,tr.nextSibling);
}
function mark(i,K){[].forEach.call(document.querySelectorAll('#sbd td.f'),function(td){td.classList.toggle('pl',i>=0&&td.getAttribute('data-k')==K&&+td.parentNode.getAttribute('data-i')==i)})}
function plUI(){[].forEach.call(document.querySelectorAll('#sbd th[data-k]'),function(t){t.classList.toggle('on',PLAY===t.getAttribute('data-k'))})}
function plStop(){PLAY=false;stopSay();mark(-1);plUI()}
function playAll(K){
  var n=SV.T[K].length,i=0,A=SV.au&&SV.au.s[K],old=$('#sbd tr.dt');if(old)old.parentNode.removeChild(old);DT='';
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
function closeSh(){stopSay();PLAY=false;$('#sh').classList.remove('on')}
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
  return {t:CN[cat]+' · '+SIGA[sk][1],a:SIGA[sk][0],s:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r)+' — '+v.mn,ds:v3(v)+' — '+v.mn,o:shuffle(d.concat([c])).map(function(x){return {h:A(P(x,v.r)),ok:x==c}}),
          x:A(SIGA[sk][0])+' → '+A(P(c,v.r)),e:[v.id,cat,k],eo:typeof ref=='number'?[ref,cat,k]:null};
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
        q={t:'Бу қайси сийға? ('+(cat=='mm'?'мозий':'музорий')+')',a:P(v.T[cat][k],v.r),s:P(v.T.mm[0],v.r)+' – '+v.mn,ds:v3(v)+' — '+v.mn,o:shuffle(o).map(function(i){return {h:A(SIGA[i][0])+' · '+SIGA[i][1],ok:i==k}}),
           x:A(P(v.T[cat][k],v.r))+' — '+SIGA[k][1]+' ('+A(SIGA[k][0])+')',e:[v.id,cat,k]}}
      else if(ty=='build'){var cat=pick(['mm','rm','jahd','amr']),n=v.T[cat].length,k=Math.floor(Math.random()*n);if(v.l&&MAJ[cat])continue;q=qBuild(v.id,cat,k)}
      else if(ty=='tur'){var ts=[];CUR.models.forEach(function(m){if(m.tn!=v.tn)ts.push(m.tn)});
        q={t:'Бу феъл қайси турдан?',a:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r),da:v3(v),s:v.mn,o:shuffle(shuffle(ts).slice(0,3).concat([v.tn])).map(function(x){return {h:x,ok:x==v.tn}}),x:A(P(v.T.mm[0],v.r))+' — '+v.tn}}
      else if(ty=='mu'){if(!v.alt)continue;var c=P(v.T.rm[0],v.r);
        q={t:'Музорийси қайси? ('+CUR.n+')',a:P(v.T.mm[0],v.r),s:v.mn,o:shuffle([v.T.rm[0]].concat(v.alt)).map(function(x){return {h:A(P(x,v.r)),ok:x==v.T.rm[0]}}),x:CUR.qmu+': '+A(c)}}
      else if(ty=='amr'){if(!v.alta)continue;var c=v.T.amr[0];
        q={t:'Амри ҳозир (мухотаб) қайси?',a:P(v.T.mm[0],v.r)+' – '+P(v.T.rm[0],v.r),da:v3(v),s:v.mn,o:shuffle([c].concat(v.alta)).map(function(x){return {h:A(P(x,v.r)),ok:x==c}}),x:CUR.qamr+': '+A(P(c,v.r))}}
      if(q){out.push(q);break}
    }
  });
  return out;
}
function mashq(el){
  var p=ST[CUR.id]||{},n=errs().length;
  el.innerHTML='<div class="card"><h3>Машқ</h3><p>10 та савол: сийғани топиш, тўғри шаклни танлаш, феълнинг турини ва музорийсини аниқлаш.</p>'+
    (n?'<p>↻ Аввалги хатолардан <b>'+Math.min(4,n)+'</b> таси яна сўралади.</p>':'')+
    (p.best!=null?'<p>Энг яхши натижа: <b>'+p.best+'%</b></p>':'')+'<button class="sbtn full" id="qst">Бошлаш</button></div>';
  $('#qst').onclick=function(){Q={qs:mkQ(),i:0,ok:0,mis:[]};qshow(el)};
}
/* BALL (26.11.2026; tg.js Ball, takror.js REY): har javob takror jurnaliga — xs<savol kodi>; to'g'ri — 10 ball, bitta savol kuniga bir marta */
/* 02.12.2026: atama «музореъ» → «музорий»; ball kodi eski matndan olinadi (o'quvchining eski javoblari bilan bir xil qolsin) */
function qT(t){return t.replace(/узорийси/g,'узореъи').replace(/узорий/g,'узореъ')}
function qkod(q){var x=(CUR&&CUR.id)+'|'+qT(q.t)+'|'+q.a+'|'+q.s,h=5381;for(var i=0;i<x.length;i++)h=((h<<5)+h+x.charCodeAt(i))|0;return (h>>>0).toString(36)}
function qshow(el){
  var q=Q.qs[Q.i];Q.t0=Date.now();
  var h='<div class="card q"><div class="pr"><i style="width:'+(Q.i*100/Q.qs.length)+'%"></i></div><div class="qt">'+(Q.i+1)+' / '+Q.qs.length+(q.rv?' · ↻ такрор':'')+' · '+q.t+'</div>'+
    '<div class="qa ar">'+(q.da||q.a)+'</div><div class="qs">'+(/[؀-ۿ]/.test(q.ds||q.s)?arw(esc(q.ds||q.s)):esc(q.ds||q.s))+'</div>'+
    '<div class="op">'+q.o.map(function(o,i){return '<button data-i="'+i+'">'+o.h+'</button>'}).join('')+'</div><div id="qx"></div></div>';
  el.innerHTML=h;
  [].forEach.call(el.querySelectorAll('.op button'),function(b){b.onclick=function(){
    if(q.done)return;q.done=1;var i=+b.getAttribute('data-i'),ok=q.o[i].ok,E=errs(),key=q.e&&q.e.join('|');
    [].forEach.call(el.querySelectorAll('.op button'),function(x,j){if(q.o[j].ok)x.classList.add('ok')});
    if(q.eo){var ko=q.eo.join('|');for(var j=E.length-1;j>=0;j--)if(E[j].join('|')==ko)E.splice(j,1)}
    if(key){var at=-1;E.forEach(function(e,j){if(e.join('|')==key)at=j});
      if(ok&&at>=0)E.splice(at,1);if(!ok&&at<0)E.push(q.e);save()}
    if(!ok){b.classList.add('no');Q.mis.push(q)}else Q.ok++;
    if(window.Ball)Ball.yoz('xs'+qkod(q),ok,Date.now()-(Q.t0||Date.now()),b);
    $('#qx').innerHTML='<div class="ex">'+(ok?'✓ Тўғри. ':'✗ Нотўғри. ')+q.x+'</div><button class="sbtn full" style="margin-top:10px" id="qn">'+(Q.i+1<Q.qs.length?'Кейинги ›':'Натижа')+'</button>';
    $('#qn').onclick=function(){Q.i++;if(Q.i<Q.qs.length)qshow(el);else qres(el)};
  }});
}
function qres(el){
  var pc=Math.round(Q.ok*100/Q.qs.length),p=ST[CUR.id]=ST[CUR.id]||{};
  if(p.best==null||pc>p.best)p.best=pc;save();
  el.innerHTML='<div class="card res"><div class="sc">'+pc+'%</div><p>'+Q.ok+' / '+Q.qs.length+' тўғри</p>'+
    (Q.mis.length?'<div style="text-align:left">'+Q.mis.map(function(q){return '<div class="izoh"><p>'+q.x+'</p></div>'}).join('')+'<p class="note">Хато қилинганлари кейинги машқларда яна сўралади.</p></div>':'<p>Барака топинг! Ҳаммаси тўғри.</p>')+
    '<button class="sbtn full" id="qa">Яна бир марта</button></div>';
  $('#qa').onclick=function(){Q={qs:mkQ(),i:0,ok:0,mis:[]};qshow(el)};
}

function route(){closeSh();tpHide();var h=decodeURIComponent(location.hash.slice(1));if(/tgWebApp/.test(h))h='';var p=h.split('/');if(p[0])lesson(p[0],p[1]);else home();window.scrollTo(0,0)}
addEventListener('hashchange',route);route();
