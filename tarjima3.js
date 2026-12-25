/* Таржима кўриниши: «Сўзма-сўз» / «Маъноси» / «Синхрон» (07.12.2026, sinov — 98-dars).
   Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.
   Ma'lumot: TR (ustoz tarjimasi), window.SX (sinxron bo'laklar) va window.SZ (har so'zning shu matndagi bitta ma'nosi) — src/build/sinxron/N.json;
   SZ yo'q so'zda — D ning 4-maydoni (lug'at ma'nosi). */
(function () {
  var tx = document.getElementById('tx');
  if (!tx || typeof D == 'undefined' || typeof TR == 'undefined') return;
  var SX = window.SX || {}, SZ = window.SZ || {}, K = 'tj-tur', tur = 'mano';
  /* «Синхрон» 10.12.2026 dan «Таркиб» ichida (gap tagida) — «Таржима» menyusidan olindi (foydalanuvchi: «tarkibda shu sinxron qolavergani yaxshi»
     → menyudan olib tashlash → «Shunday qil»); «Таркиб» o'chiqda doim «Маъноси». Eski «sx» tanlovi — «mano» ga */
  tur = 'mano';

  var st = document.createElement('style');
  st.textContent =
    '#tt{position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
    '#tt .tj-l{position:absolute;top:-6px;left:50%;transform:translateX(-50%);padding:0 5px;border-radius:6px;background:var(--bg);color:var(--hl);font:600 10px/13px system-ui,-apple-system,sans-serif;white-space:nowrap;pointer-events:none}' +
    '#tt .tj-l:empty{display:none}' +
    '.tjp{position:fixed;z-index:60;min-width:170px;padding:6px;border:1px solid var(--bd);border-radius:12px;background:var(--cd);box-shadow:0 8px 24px rgba(0,0,0,.18)}' +
    '.tjp button{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;padding:0 10px;border:0;border-radius:8px;background:none;color:var(--tx);font:inherit;font-size:15px;text-align:left;cursor:pointer}' +
    '.tjp button.on{color:var(--ac);font-weight:600;background:rgba(15,118,110,.1)}' +
    '.tjp button i{flex:0 0 14px;font-style:normal}' +
    '.tjp .tj-n{flex:0 0 20px;height:20px;border-radius:999px;background:var(--bd);color:var(--mu);font:600 11px/20px system-ui,-apple-system,sans-serif;text-align:center}' +
    '.tjp button.on .tj-n{background:var(--ac);color:var(--cd)}' +
    /* «Синхрон»da bo'laklar ostida to'liq tarjima — kichikroq, xiraroq (07.12.2026, foydalanuvchi: «har bitta sinxronda gapni tagiga ma'nosini qo'ysa» → «Qil»;
       ЎЗ ovozi o'qiydigan matn ekranda tursin, o'zbekcha so'z yonishi ham shunda) */
    '#tx.tj-sx .ln.tj-bor .tr{font-size:calc(var(--fs,22px) * .6);opacity:.8}' +
    /* so'zma-so'z ma'no — «Таркиб» ichida (07.12.2026, foydalanuvchi: «so'zma-so'z tarjimani tarkibni ichiga tiqib qo'ysak … tarjima yoqilgan paytda»):
       «Таркиб» + «Таржима» yoqiq — har so'z tagida: arabcha → ma'no (.tjg) → vazifa (data-s) */
    '.ws span[data-i]>.tjg{display:none}' +
    '#tx.tartib .ws{column-gap:10px;row-gap:14px}' +   /* qatorlar orasida tarkib3 yorlig'i (til) va simiga joy */
    '#tx.tartib .ws span[data-i]>.tjg{display:block!important;margin:-4px auto 2px!important;padding:1px 6px!important;border:0!important;border-radius:6px!important;background:var(--bg)!important;font:500 13px/1.25 system-ui,-apple-system,sans-serif!important;color:var(--tx)!important;opacity:.82;text-align:center;direction:ltr;unicode-bidi:isolate;white-space:nowrap;cursor:inherit}' +
    /* jar harfi + majrur — bitta guruh, tagida bitta ma'no (rangsiz, 08.12.2026 kech) (.tjj/.tjw/.tjg2/.tjs); yashirin so'z — «(бу)» (.tjh) */
    '.tjj,.tjw{display:contents}.tjj>.tjg2{display:none}' +
    '#tx.tartib .tjj:not(.tjh),#tx.tartib.nv .tjj.tjh{display:flex;flex-direction:column;align-items:center}' +
    '#tx.tartib .tjj:not(.tjh)>.tjw,#tx.tartib.nv .tjj.tjh>.tjw{display:flex;align-items:center;gap:4px}' +
    '#tx.tartib .tjj:not(.tjh)>.tjg2,#tx.tartib.nv .tjj.tjh>.tjg2{display:block;margin:-4px auto 2px;padding:1px 6px;border-radius:6px;background:var(--bg);font:500 13px/1.25 system-ui,-apple-system,sans-serif;color:var(--tx);opacity:.82;text-align:center;direction:ltr;unicode-bidi:isolate;white-space:nowrap}' +
    /* uzun ma'no bir qatorda — ustun kengayadi (07.12.2026, foydalanuvchi skrinshoti: «чунки яхшилигингиз» ikki qatorga bo'lingan edi) */
    /* yashirin so'z arabcha qatorda, ma'nosi pastki ma'nolar qatorida (07.12.2026) */
    '#tx.tartib.nv .tjj.tjh{align-self:stretch;justify-content:flex-end}#tx.tartib.nv .tjj.tjh>.tjw{flex:1;justify-content:center}' +
    /* «Таркиб»da gap tarjimasi umuman chiqmaydi (xirasi ham) — «Таржима» u yerda faqat so'zlar ma'nosini yoqadi (07.12.2026, foydalanuvchi:
       «tarkibda shundoqham pastida ma'no bo'lsa tarjimani qo'shmasakchi» → «tarkibga kirganda tarjima chiqmasligi kerak» → «Qil») */
    '#tx.tartib .ln .tr,#tx.tartib .sx{display:none!important}' +
    /* tugmalar: o'ngdan chapga — Ҳаракат · Таржима ‖ Таркиб; «Таркиб» oldida ajratgich (07.12.2026, foydalanuvchi: «faqat o'ngdan chapga») */
    '.tgbar #bl{position:relative;margin-right:10px!important;overflow:visible}.tgbar #bl::after{content:"";position:absolute;top:20%;bottom:20%;right:-9px;width:2px;border-radius:1px;background:var(--bd);pointer-events:none}' +
    '.tjq.tjqh{color:var(--mu)!important}.tjq.tjqh.tjbo{background:none!important}' +
    /* so'z ichidagi yashirin so'z (13.12.2026): xiralash pilla qatoriga emas, har pillaga — yashirin so'z belgilansa faqat o'z pillasi (.tjqon) yorug' */
    '#tx.tartib .ln.t3dim .ws span[data-i].t3hv:not(.t3f)>.tjg>.tjq:not(.tjqon){opacity:.32}' +
    '#tx.tartib .ln.t3dim .tjj.tjgv:not(.tjbon):not(.tjtgon):not(.t3fj)>.tjg2{opacity:1}#tx.tartib .ln.t3dim .tjj.tjgv:not(.tjbon):not(.tjtgon):not(.t3fj)>.tjg2>.tjq:not(.tjqon){opacity:.32}' +
    '.tjj.tjh>.tjg2{color:var(--mu)!important;font-style:italic}.tjs{font-weight:inherit}' +
    /* yashirin so'z qatorda yolg'iz qolsa ham ramkasi to'liq bo'yda (09.12.2026, foydalanuvchi: «Kainatun g'alati bo'lib qolgan» — guruh qatorni to'ldirib,
       كَائِنَةٌ yolg'iz qolganda t3r ramkasi (inset 6px) yassi bo'lardi) */
    '#tx.tartib.nv .tjj.tjh>.tjw{min-height:calc(var(--fs,22px) * 1.9)}' +
    /* ma'nosiz yashirin so'z (كَائِنٌ) tagida bo'sh pilla ko'rinmasin — joyi qoladi (09.12.2026, foydalanuvchi) */
    '.tjj.tjbo>.tjg2{background:none!important}' +
    /* бошидаги وَ / فَـ — алоҳида пилла, ҳарф тагида (ўнгда), қолгани ёнида; SZ «ҳарф|қолгани» (09.12.2026, foydalanuvchi) */
    '#tx.tartib .ws span[data-i]>.tjg.tjv,#tx.tartib .tjj.tjv>.tjg2{display:flex!important;flex-direction:row;direction:rtl;gap:4px;width:max-content;padding:0!important;background:none!important;opacity:1}' +
    '#tx.tartib .ws span[data-i]>.tjg.tjv{margin:-4px 0 2px auto!important}#tx.tartib .tjj.tjv>.tjg2{margin:-4px 0 2px}' +
    /* арабча сўз ҳам ўнгга — ҳарф пилла устида турсин (пиллалар сўздан кенг бўлса ҳам) */
    '#tx.tartib .ws span.tjvs{text-align:right!important}#tx.tartib .tjj.tjv{align-items:flex-start!important}' +
    '.tjq{display:block;padding:1px 6px;border-radius:6px;background:var(--bg);font-style:normal;opacity:.82;direction:ltr;unicode-bidi:isolate;white-space:nowrap}' +
    /* har pilla o'z bo'lagi tagida: harf va qolgani — ikki ustun, ustun kengligi arabcha bo'lak va pilladan kattasi (`tekis()`; 09.12.2026, foydalanuvchi:
       «va dan keyingi ma'nosi surilib ketgan … vaning tagida o'ziniki, undan keyingisiniki o'zini tagida bo'lishi kerak» → «Hammasini to'g'irla») */
    '#tx.tartib .q3.tjvh{margin-right:var(--tjmr,0px);margin-left:var(--tjml,4px)}' +
    '#tx.tartib .tjv .tjq{box-sizing:border-box;min-width:var(--tjw,0px);text-align:center}' +
    /* teskari o'qiladigan guruh — guruhdagi so'z bosilganda o'zbekcha tartibi guruh yonida, kartada (TG; 09.12.2026, foydalanuvchi: «ba'zi so'zlarni
       teskari o'qish kerak o'zbekchada to'g'ri chiqish uchun» → raqamsiz → «O'zi bosganda mutaalliq chiqadi-ku, o'shanda chiqadigan qilsa» → «Qil»).
       So'zlar o'ramsiz, odatdagidek oqadi (o'ram guruhni bo'linmas qilib, yonida bo'sh joy qolsa ham keyingi so'zlarni pastga tushirardi — foydalanuvchi:
       «Nega ba'zi joylari bo'sh bo'lsa ham keyingi qatorga tushgan»). Qavs yo'q — hamma narsa xiralashadi, guruhning o'zi ajralib turadi; karta — guruh
       ustida, tarkib3 sim va yorliqlariga tegmaydigan joyda (09.12.2026, foydalanuvchi: «Qoidalar degan joyi ham yonib turibdi … xiralashsa»,
       «aynan o'sha so'zga yaqin joyda tursa, tushunarliroq», «yashil chizig'ing kerak bo'lmaydi») */
    '#tx.tartib.nv .ln.t3dim .ws span[data-i].tjtgon:not(.t3f),#tx.tartib.nv .ln.t3dim .ws .tjtgon span[data-i]:not(.t3f),#tx.tartib.nv .ln.t3dim .ws .tjtgon span.t3h:not(.t3f),#tx.tartib.nv .ln.t3dim .ws .tjtgon span.t3h.t3r:not(.t3f){opacity:1}' +
    '#tx.tartib .tjj.tjtgon.tjbon>.tjg2{opacity:.82!important}' +
    '#tx.tjtg-on>.ln:not(.tjtg-ln),#tx.tjtg-on>.svq,#tx.tjtg-on .tjtg-ln>.t3pl,#tx.tjtg-on .tjtg-ln .ck>:not(.r1):not(.tr),#tx.tjtg-on .tjtg-ln .r1>.sp{opacity:.3;transition:opacity .15s}' +
    '.tjtgt{display:none;position:absolute;left:50%;top:0;transform:translateX(-50%);z-index:15;box-sizing:border-box;width:max-content;max-width:calc(100% - 12px);padding:4px 12px;border:1.5px solid var(--ac);border-radius:10px;background:var(--cd);box-shadow:0 3px 10px rgba(20,30,25,.15);font:500 14px/1.35 system-ui,-apple-system,sans-serif;color:var(--tx);text-align:center;direction:ltr;unicode-bidi:isolate;pointer-events:none}' +
    /* jar va majrur pillasi so'z ramkasidan tashqarida — tarkib3 simi uning ustidan o'tib yozuvni chizmasin: pilla sim ustida */
    '#tx.tartib .tjj:not(.tjh)>.tjg2{position:relative;z-index:4}' +
    /* belgilangan so'z foni «Таркиб»da yo'q (09.12.2026 kech; avval — faqat arabchasi ostida, ramkadan chiqib turardi) — tarkib3.js «#tx.tartib .ws span.on» */
    /* boshqa so'zlar xiralashganda ularning jar-majrur pillasi ham xiralashadi va tarkib3 simi ostida qoladi (sim xira so'zlar ustidan o'tadi, 09.12.2026) */
    '#tx.tartib .ln.t3dim .tjj:not(.tjh):not(.tjbon):not(.tjtgon):not(.t3fj)>.tjg2{opacity:.32;z-index:2}' +
    /* «Таржима» o'chiq: ma'no pillalari joy olmaydi — so'zlar oddiy matndek zich, harf (وَ / فَـ) so'ziga yopishib; qatorlar yoqiqdagidek
       (tarkib3 qator(): o'lchov ikki holatda — .tjo ma'nolar enida, .tjz zich), so'z boshqa qatorga o'tmaydi (23.12.2026, foydalanuvchi; avval pilla joyi bo'sh turardi) */
    '#tx.tartib:is(.hidetr:not(.tjo),.tjz) .ws span[data-i]>.tjg,#tx.tartib:is(.hidetr:not(.tjo),.tjz) .tjj.tjj>.tjg2{display:none!important}' +
    '#tx.tartib:is(.hidetr:not(.tjo),.tjz) .ws{column-gap:12px}#tx.tartib:is(.hidetr:not(.tjo),.tjz) .q3.tjvh{margin:0}#tx.tartib:is(.hidetr:not(.tjo),.tjz) .q3.tjvh.tjvk::after,#tx.tartib:is(.hidetr:not(.tjo),.tjz) .q3.tjvk2::before{content:none}' +
    '#tx.tartib.nv:is(.hidetr:not(.tjo),.tjz) .ws span[data-i]>span.t3h{margin-left:4px}' +
    /* «Таркиб»da gap tagida — «Синхрон» bo'laklari (SX; 10.12.2026, foydalanuvchi: o'zbekcha tartibdagi gap ko'rilgach — «tarkibda shu sinxron
       qolavergani yaxshi … mayda-mayda bo'lak qilib gaplarni tushunish oson, tartib ham arabchaga yaqinroq»): faqat «Таркиб» + «Таржима» yoqiqda;
       «Таржима» o'chiq — yo'q (o'quvchi o'zi tuzadi); har bo'lak — alohida pilla */
    '.tjut{display:none}' +
    '#tx.tartib:not(.hidetr) .tjut{display:block;margin:10px 0 2px;padding:5px 8px 7px;border-radius:10px;background:var(--bg);text-align:left;direction:ltr;unicode-bidi:isolate}' +
    '.tjut i{display:block;margin:0 0 3px 4px;font:600 10.5px/1.3 system-ui,-apple-system,sans-serif;font-style:normal;letter-spacing:.04em;color:var(--ac)}' +
    '.tjut .tjuq{display:block;width:100%;margin:3px 0 0;padding:3px 9px;border:0;border-radius:8px;background:var(--cd);font:500 15px/1.35 system-ui,-apple-system,sans-serif;color:var(--tx);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s}' +
    '.tjut .tjuq.on{background:rgba(15,118,110,.14)}' +
    '.tjut .tjuq[data-k]::before{content:attr(data-k);display:inline-block;min-width:16px;height:16px;margin:0 7px 0 -2px;border-radius:8px;background:var(--mu);color:var(--cd);font:600 10.5px/16px system-ui,sans-serif;text-align:center;vertical-align:1px;opacity:.75}' +
    /* arabchada bo'lak chegarasi — keyingi bo'lak birinchi so'zining o'ng yonida ingichka kulrang tik chiziq (10.12.2026, foydalanuvchi: «chiziq yaxshi»);
       raqamli variantda chiziq tepasida raqam (1-bo'lakda — faqat raqam) */
    '.tjcn{display:none}#tx.tartib:not(.hidetr) .ws .tjcn{display:block;position:absolute;pointer-events:none;z-index:3}' +
    '#tx.tartib:not(.hidetr) .ws .tjcb{top:6%;bottom:6%;right:-7px;width:2.5px;border-radius:2px;background:var(--mu);opacity:.5}' +
    '#tx.tartib .ws .tjj.tjh{position:relative}' +   /* bo'lak yashirin so'zdan boshlansa — chiziq uning guruhi yonida (10.12.2026) */
    '#tx.tartib:not(.hidetr) .ws .tjck{top:-9px;right:-14px;min-width:16px;height:16px;border-radius:8px;background:var(--mu);color:var(--cd);font:600 10.5px/16px system-ui,sans-serif;font-style:normal;text-align:center;direction:ltr;opacity:.75}' +
    /* pastdagi qator bosilsa — shu bo'lak so'zlari yorug', qolgani xira */
    '#tx.tartib .ln.tjut-on .ws>*:not(.tjcho){opacity:.25;transition:opacity .15s}' +
    '.tjtgt.on{display:block}.tjtgt::after{content:"";position:absolute;left:var(--tja,50%);bottom:-6px;width:9px;height:9px;background:var(--cd);border:solid var(--ac);border-width:0 1.5px 1.5px 0;transform:translateX(-50%) rotate(45deg)}.tjtgt.tjpas::after{bottom:auto;top:-6px;border-width:1.5px 0 0 1.5px}.tjtgt div+div{margin-top:2px;padding-top:2px;border-top:1px solid var(--bd)}.tjtgt i{margin-right:6px;font:600 10.5px/1 system-ui,-apple-system,sans-serif;font-style:normal;letter-spacing:.04em;color:var(--ac)}' +
    /* jar va majrur pillasidagi so'z belgilanganda pilla xiralashmaydi (.tjbon — t3dim xiralashtirmaydi, yuqorida), ma'nosi o'z joyida ko'rinib turadi;
       avval pilla .15 gacha xiralashib, so'zning o'z ma'nosi yonidagi pufakchada chiqardi — olib tashlandi (12.12.2026, foydalanuvchi, 100-dars 3-gap
       skrinshoti: «bosgandagi mano kerakmas», «bosganda mutaalliqlar chiqyapti-ku, bu xalaqit qiladi» → «Olib tashla») */
    /* qo'shilib yoziladigan harf (فَـ) ajratilganda uziladi — ikki tomoniga tatvil: «فَـ  ـقَدْ» (وَ — qo'shilmaydi, tatvilsiz) */
    '#tx.tartib .q3.tjvh.tjvk::after,#tx.tartib .q3.tjvk2::before{content:"\\0640"}' +
    '.sx-r.on{background:rgba(234,88,12,.13)}' +
    /* blok — o'ng chetdan tekis (arabcha ham, o'zbekcha ham), och fonli oyna (08.12.2026, foydalanuvchi: «harflar o'ngga chapga surilib ketishini to'g'rilasa … oyna ichiga olib qo'ysa» → «Qil») */
    '.sxk{display:inline-flex;flex-direction:column;align-items:flex-start;max-width:100%;margin:0 0 8px 8px;padding:2px 10px 6px;border-radius:12px;background:var(--bg);vertical-align:top}' +
    '.sxa{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:0 4px;direction:rtl}' +
    '.sx-r{display:block;direction:ltr;width:100%;margin-top:-4px;padding:2px 0 0;border:0;border-radius:10px;background:none;font:inherit;color:var(--tx);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.sx-r.on{border-radius:10px}' +
    /* .sx-u — <i>: «.ws span» qoidalari (arabcha shrift, so'z bosish) tegmasin */
    '.sx-u{display:block;font-style:normal;font-weight:500;font-size:calc(var(--fs,22px) * .62);line-height:1.4;font-family:system-ui,-apple-system,sans-serif;text-align:right;direction:ltr;unicode-bidi:isolate}' +
    /* bog'lovchi — faqat qalin (07.12.2026: rangli fon tarkib ranglari bilan adashmasin, «→ «чунки»» takrori olindi; ostida — arabcha harfi) */
    '#tx.hidetr .sx:not(.rev) .sx-u{filter:blur(5px);user-select:none}';
  document.head.appendChild(st);

  /* «Таржима» tugmasi (07.12.2026, foydalanuvchi): oddiy bosish — yoqish/o'chirish (avvalgidek);
     bosib turish — tur ro'yxati; tepasida qizil yozuv — «Синхрон», «Таркиб»da «Сўзма-сўз» */
  /* tartib — o'rganish yo'li (07.12.2026, foydalanuvchi: «birinchi so'zma-so'z, keyin sinxron, oxirida to'liq tarjima») */
  var TUR = [['mano', 'Маъноси']];   /* bitta tur — bosib turish ro'yxati ochilmaydi */
  function nomi(t) { for (var i = 0; i < TUR.length; i++) if (TUR[i][0] == t) return TUR[i][1]; return '' }
  var tt = document.getElementById('tt'), lab = null, pop = null;
  if (tt) {
    tt.insertAdjacentHTML('beforeend', '<span class="tj-l"></span>');   /* «▾» olib tashlandi (07.12.2026, foydalanuvchi: «bosib turadigan bo'lsin») */
    lab = tt.querySelector('.tj-l');
    tt.onclick = null; tt.removeAttribute('onclick');
    var tm = null, lp = false, x0 = 0, y0 = 0;
    var bekor = function () { if (tm) { clearTimeout(tm); tm = null } };
    /* «Таркиб»да ro'yxat yo'q — u yerda «Таржима» faqat so'z ma'nolarini yoqadi/o'chiradi, Синхрон/Маъноси yo'q: bosib turish oddiy bosishdek
       (09.12.2026, foydalanuvchi: «tarjima joyida bosib tursa Sinxron va ma'nosi degan joyga chiqyapti. Tarkibda bu narsa yo'q-ku» → «yechim qil») */
    tt.addEventListener('pointerdown', function (e) { lp = false; x0 = e.clientX; y0 = e.clientY; bekor(); if (tx.classList.contains('tartib') || TUR.length < 2) return; tm = setTimeout(function () { tm = null; lp = true; och() }, 450) });
    tt.addEventListener('pointermove', function (e) { if (tm && (Math.abs(e.clientX - x0) > 10 || Math.abs(e.clientY - y0) > 10)) bekor() });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { tt.addEventListener(n, bekor) });
    tt.addEventListener('contextmenu', function (e) { e.preventDefault() });
    tt.addEventListener('click', function (e) {
      if (lp) { lp = false; return }
      yop(); window.ttr();
    });
  }
  function och() {
    yop();
    pop = document.createElement('div'); pop.className = 'tjp'; pop.setAttribute('role', 'menu');
    TUR.forEach(function (b) {
      var e = document.createElement('button'); e.type = 'button'; e.setAttribute('role', 'menuitem');
      e.className = b[0] == tur ? 'on' : '';
      e.innerHTML = '<i>' + (b[0] == tur ? '✓' : '') + '</i><b class="tj-n">' + (TUR.indexOf(b) + 1) + '</b>' + b[1];
      e.onclick = function (ev) { ev.stopPropagation(); yop(); if (typeof hidetr != 'undefined' && hidetr) window.ttr(); qoy(b[0]) };
      pop.appendChild(e);
    });
    document.body.appendChild(pop);
    /* tugma pastda tursa (pastki panel) — ro'yxat tepaga ochiladi (07.12.2026, foydalanuvchi skrinshoti) */
    var r = tt.getBoundingClientRect(), w = pop.offsetWidth, ph = pop.offsetHeight;
    var tepa = r.top + r.height / 2 > window.innerHeight / 2;
    pop.style.top = Math.round(tepa ? Math.max(8, r.top - ph - 10) : r.bottom + 6) + 'px';
    pop.style.left = Math.round(Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2))) + 'px';
  }
  function yop() { if (pop) { pop.remove(); pop = null } }
  document.addEventListener('click', function (e) { if (pop && !e.target.closest('.tjp') && !e.target.closest('#tt')) yop() }, true);
  window.addEventListener('scroll', yop, { passive: true });

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') }
  /* sinxron matni bir xil ko'rinishda — qalin/och bo'laklar yo'q (08.12.2026, foydalanuvchi: «to'q rang qilib ba'zi joyini och rang qilish kerak emas, hech nima o'rgatmaydi»);
     manbadagi {…} (bog'lovchi) va […] (qo'shilgan so'z) belgilari faqat ma'lumotda qoladi */
  function matn(s) { return esc(String(s).replace(/[{}\[\]]/g, '')) }
  function soz(k) { var p = k.split('-'); return (D[+p[0]][1].split('/')[+p[1]] || '').split('|') }
  /* qizil yozuv: «Таркиб»da — «Сўзма-сўз», aks holda faqat «Синхрон»da; to'liq tarjimada yozilmaydi */
  function yozuv() { if (lab) lab.textContent = tx.classList.contains('tartib') ? 'Сўзма-сўз' : tur == 'sx' ? nomi(tur) : '' }
  function harakatli() { return typeof show == 'undefined' || show }

  /* yashirin (maҳzuf) so'zlar ma'nosi — harakatsiz yozuv bo'yicha; faqat o'zbekchada aytiladiganlari */
  var YASH = { 'هذا': '(бу)', 'هذه': '(бу)', 'هو': '(у)', 'هي': '(у)', 'انا': '(мен)', 'أنا': '(мен)', 'انت': '(сен)', 'أنت': '(сен)', 'نحن': '(биз)', 'هم': '(улар)' };
  /* umumiy borliq (كَائِنٌ، مَوْجُودٌ، مُسْتَقِرٌّ) — sifat yoki hol bo'lsa «(бўлган)» («давлатлардан бўлган кўпи»); xabar bo'lsa — bo'sh,
     gap o'zbekchasida «бор» / «мавжуд» bo'lsa — darsning `YM` ida «(бор)» / «(мавжуд)» («гап-ўрин»: `T3.GH` dagi L va i). `YM` umumiysini ham almashtiradi ('' — bo'sh).
     Qoida — docs/qoidalar/tarjima.md 4 (09.12.2026, foydalanuvchi: «kainunning ma'nosi yo'q … o'zbekchada ham ma'no bersa bo'ladi» → «Hammasini tuzat») */
  function yashMano(h) {
    var o = window.T3 && T3.GH && T3.GH()[+h.getAttribute('data-h')], bt = plain(h.textContent).replace(/[ًٌٍَُِّْ]/g, ''), YM = window.YM || {};
    if (o && YM[o.L + '-' + o.i] != null) return YM[o.L + '-' + o.i];
    if (YASH[bt]) return YASH[bt];
    if (!o || !/^(كائن|موجود|مستقر)/.test(bt)) return '';
    var d = String(o.why || '');
    if (/сифати|маҳзуф сифат|маҳзуф ҳол/.test(d)) return '(бўлган)';
    /* xabar — o'zbekchadagi kesim qo'shimchasi: «(-дир)» («энг машҳурларидан · (-дир)»), mubtadosi أَنَا / أَنْتَ / نَحْنُ … bo'lsa — «(ман)», «(сан)», «(миз)»;
       كَانَ / لَيْسَ / لَا … ning xabari — bo'sh (kesimni o'zi beradi: «бўлади», «эди», «йўқ»). 12.12.2026, foydalanuvchi: «kainunga ma'no berilmagan …» → «o'zing o'ylab yaxshi yechim ber» */
    if (/хабар/.test(d)) {
      var m = d.match(/([؀-ۿً-ْٰ]+) нинг маҳзуф хабари/), x = m ? m[1].replace(/[ًٌٍَُِّْٰ]/g, '') : '';
      if (/^(كان|[يتأن]كون?|ليس|لست|[أا]صبح|صار|ظل|بات|[أا]مسى|[أا]ضحى|زال|دام|لا$)/.test(x)) return '';
      var SH = { 'انا': '(-ман)', 'أنا': '(-ман)', 'نحن': '(-миз)', 'انت': '(-сан)', 'أنت': '(-сан)', 'انتم': '(-сиз)', 'أنتم': '(-сиз)' };
      return SH[x] || '(-дир)';   /* chiziqcha — alohida so'z emas, kesimga qo'shiladigan qo'shimcha; pilla o'z tagida qoladi, o'zbekcha tartib — Синхронда (16.12.2026, foydalanuvchi: «o'zini tagida turgani qolavergani yaxshi» → «ha shunday») */
    }
    return '';
  }
  /* guruh tagidagi qo'shimcha — o'sha jar harfining rangida */
  /* rangli qo'shimcha: data-q — m (asosiy bo'lak, .q3m), b (boshdagi bo'lak — jar harfi), o (oxirgi bo'lak — olmosh; .q3n — يَأْكُلُونَ dagi oxirgi ن, olmosh emas) */
  /* 08.12.2026 (kech) dan o'chiq — o'zbekcha ma'no rangsiz, har biri och fonli oynada (foydalanuvchi: «o'zbekchadagi ranglar ko'zni chalg'ityapti» → «Ha, to'g'rilar»);
     {…} belgilari ma'lumotda qoladi */
  function rang() {
    return;
    [].forEach.call(tx.querySelectorAll('.tjs'), function (b) {
      var h = tx.querySelector('.ws span[data-i="' + b.getAttribute('data-hk') + '"]'); if (!h) return;
      var qs = h.querySelectorAll('.q3:not(.q3n)'), sel = b.getAttribute('data-q');
      var q = sel == 'o' ? qs[qs.length - 1] : sel == 'b' ? qs[0] : (h.querySelector('.q3m') || qs[0]);
      b.style.color = getComputedStyle(q || h).color;
    });
  }
  /* ma'nodagi {…} — arabcha holatni bildiradigan o'zbekcha qo'shimcha, so'z rangida (08.12.2026, foydalanuvchi: «o'zbekcha so'zlarni ham tarkib
     bo'yicha ranglariga moslashsa» → faqat qo'shimcha → «o'zbekcha ifodalasa bo'ladiganlarini qilamiz»): {ни} — asosiy bo'lak rangi,
     {дан<} — boshdagi jar harfi (بِ، لِ، مِنْ…), {им>} — oxiridagi olmosh; jar guruhida oddiy {га} — jar harfi so'zining rangi */
  function bez(g, k, kh) {
    var o = '', re = /\{([^}]*)\}/g, m, i = 0;
    while ((m = re.exec(g))) {
      o += esc(g.slice(i, m.index)); i = re.lastIndex;
      var t = m[1], z = t.slice(-1), sel = 'm', key = k;
      if (z == '<' || z == '>') { t = t.slice(0, -1); sel = z == '<' ? 'b' : 'o' } else if (kh) { key = kh; sel = 'b' }
      o += '<b class="tjs" data-hk="' + key + '" data-q="' + sel + '">' + esc(t) + '</b>';
    }
    return o + esc(g.slice(i));
  }
  /* «Синхрон»: har bo'lak — blok (.sxk): tepada arabcha bo'lak, aynan tagida o'zbekchasi; bloklar matndek o'ngdan chapga oqadi, oxirida to'liq tarjima (.tr)
     (08.12.2026, foydalanuvchi: «har bitta ma'nosini o'z tagiga o'zi bilan bitta qilib qo'yib ketsak … tagiga qarab o'qib ketaveradigan»; vazifa yozuvlari olindi — «Таркиб»da bor)
     (07.12.2026, foydalanuvchi: «har gapni tagida bo'lgan yaxshimasmi sinxron tarjima?» → «Qil»; raqamlar olib tashlandi).
     «Таркиб»da matn yaxlit (ramka va chiziqlar butun gapga). Joylash DOM ni o'zgartiradi — tur yoki «Таркиб» almashsa build() qayta chizadi. */
  function sxJoy() {
    var tb = tx.classList.contains('tartib');
    [].forEach.call(tx.querySelectorAll('.ln'), function (ln, i) {
      var bl = SX[i]; if (!bl) return;
      ln.classList.add('tj-bor');
      if (tb || ln.querySelector('.sxk')) return;
      var r0 = ln.querySelector('.r1'), ws0 = r0 && r0.querySelector('.ws'); if (!ws0) return;
      var sp = {}, bor = {}, aL = null;
      [].forEach.call(ln.querySelectorAll('.ws span[data-i]'), function (e) { sp[+e.getAttribute('data-i').split('-')[1]] = e });
      bl.forEach(function (r) {
        var k = document.createElement('div'); k.className = 'sx sxk';
        var a = document.createElement('div'); a.className = 'sxa'; k.appendChild(a);
        r[0].forEach(function (j) { if (sp[j]) { a.appendChild(sp[j]); bor[j] = 1 } });
        k.insertAdjacentHTML('beforeend', '<button type="button" class="sx-r" data-l="' + i + '" data-w="' + r[0].join(',') + '"><i class="sx-u">' + matn(r[1]) + '</i></button>');
        ws0.appendChild(k); aL = a;
      });
      Object.keys(sp).forEach(function (j) { if (!bor[j] && aL) aL.appendChild(sp[j]) });   /* bo'lakka kirmay qolgan so'z bo'lsa — oxirgisiga */
      [].forEach.call(ln.querySelectorAll('.r1'), function (r) { if (r !== r0 && !r.querySelector('.ws span[data-i]')) r.remove() });
    });
  }
  function chiz() {
    /* oldingi guruhlarni yechish: so'zlar o'z joyiga, keyin qo'shilganlar o'chadi */
    [].forEach.call(tx.querySelectorAll('.tjj'), function (g) { var w = g.querySelector('.tjw'); while (w && w.firstChild) g.parentNode.insertBefore(w.firstChild, g); g.remove() });
    [].forEach.call(tx.querySelectorAll('.tjg'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.tjvs'), function (e) { e.classList.remove('tjvs') });   /* .sx — sxJoy joylashi bilan; yangisi build() dan keyin */
    [].forEach.call(tx.querySelectorAll('.tjvh'), function (e) { e.classList.remove('tjvh', 'tjvk'); e.style.removeProperty('--tjmr'); e.style.removeProperty('--tjml') });
    [].forEach.call(tx.querySelectorAll('.tjvk2'), function (e) { e.classList.remove('tjvk2') });
    [].forEach.call(tx.querySelectorAll('.ws span.t3h'), function (e) { e.style.removeProperty('--tjgl') });
    if (RO) RO.disconnect();
    [].forEach.call(tx.querySelectorAll('.ln.tj-bor'), function (e) { e.classList.remove('tj-bor') });
    var s0 = tx.querySelector('.ws span[data-i]');
    if (s0) tx.style.setProperty('--tj-af', getComputedStyle(s0).fontFamily);
    tx.classList.toggle('tj-sx', tur == 'sx');
    yozuv();
    /* har so'z tagida ma'no (.tjg; ko'rinishi CSS da — «Таркиб» + «Таржима»; tarkib3 so'z matnini q3 dan oladi).
       SZ «+» — jar harfi: keyingi so'z bilan bitta guruh, ma'no guruh tagida, {…} — harf bergan qo'shimcha (harf rangida) */
    function guruh(nodes, html, cls) {
      var g = document.createElement('div'); g.className = 'tjj' + (cls ? ' ' + cls : '');
      var w = document.createElement('div'); w.className = 'tjw'; nodes[0].parentNode.insertBefore(g, nodes[0]);
      nodes.forEach(function (n) { w.appendChild(n) }); g.appendChild(w);
      var t = document.createElement('div'); t.className = 'tjg2'; t.innerHTML = html; g.appendChild(t); return g;
    }
    if (tur == 'sx') sxJoy();   /* guruhlashdan oldin — jar harfi va majrur bir bo'lakda qoladi */
    var sp = [].slice.call(tx.querySelectorAll('.ws span[data-i]')), olingan = {};
    sp.forEach(function (s, n) {
      var k = s.getAttribute('data-i'); if (olingan[k]) return;
      var p = k.split('-'), f = soz(k), g = SZ[p[0]] && SZ[p[0]][+p[1]] != null ? SZ[p[0]][+p[1]] : (f[3] || '').replace(/^!/, '');
      /* «ҳарф|қолгани» — бошидаги وَ / فَـ ўз ма'носи билан алоҳида пиллада (09.12.2026, foydalanuvchi: «va mukofotlarda qo'shilib turibdi …
         alohida qilsak yaxshiroq» → «vaning o'zini, faning o'zini ma'nolari bor … shu jumladagi ma'nosiga qarab qo'yish kerak»; docs/qoidalar/tarjima.md 4) */
      var hv = null, ix = typeof g == 'string' ? g.indexOf('|') : -1;
      if (ix > 0) { hv = g.slice(0, ix); g = g.slice(ix + 1) }
      function ikki(h, r) { return '<i class="tjq">' + esc(h) + '</i><i class="tjq">' + r + '</i>' }
      if (g == '+') {
        var nx = sp[n + 1], nk = nx && nx.getAttribute('data-i'), np = nk && nk.split('-');
        if (!nx || np[0] != p[0] || nx.parentNode != s.parentNode) return;
        var ng = SZ[np[0]] && SZ[np[0]][+np[1]] != null ? SZ[np[0]][+np[1]] : (soz(nk)[3] || '').replace(/^!/, '');
        olingan[nk] = 1;
        if (hv != null) guruh([s, nx], ikki(hv, bez(ng, nk, k)), 'tjv');
        else guruh([s, nx], bez(ng, nk, k));
        return;
      }
      if (!g) return;
      var e = document.createElement('span'); e.className = 'tjg' + (hv != null ? ' tjv' : ''); e.innerHTML = hv != null ? ikki(hv, bez(g, k)) : bez(g, k); s.appendChild(e);
      if (hv != null) s.classList.add('tjvs');
    });
    /* «ҳарф|қолгани» — harf va qolgani o'z pillasi ustida (tekis) */
    [].forEach.call(tx.querySelectorAll('span.tjvs,.tjj.tjv'), function (u) {
      var q = u.querySelectorAll('.q3'), h = q[0]; if (!h) return;
      h.classList.add('tjvh');
      /* oxirgi harfi keyingisiga qo'shiladigan bo'lsa (ف، ب، ل …) — tatvil; qo'shilmaydiganlar: ا أ إ آ د ذ ر ز و ؤ ة ء ى */
      if (q[1] && /[\u0626\u0628\u062A-\u062E\u0633-\u063A\u0641-\u0647\u064A]$/.test(plain(h.textContent).replace(/[\u064B-\u0652\u0670]/g, ''))) { h.classList.add('tjvk'); q[1].classList.add('tjvk2') }
      if (RO) RO.observe(u);
    });
    /* yashirin so'z (tarkib3 .t3h) — tagida qavsda ma'nosi; ma'nosiz bo'lsa ham guruh (bo'sh qator) — arabcha qatorda tursin */
    [].forEach.call(tx.querySelectorAll('.ws span.t3h'), function (h) {
      var m = yashMano(h), s = h.parentNode;
      /* so'z ichidagi yashirin so'z (وَ(كَائِنٌ) مِنْ …, tarkib3 ghosts; 13.12.2026) — ma'nosi o'sha so'z pillalari qatorida, harf pillasidan keyin
         (ustunlarni tekis() tekislaydi); «ҳарф|қолгани» pillasi bo'lmasa — eskicha, so'zdan oldin */
      if (s && s.matches && s.matches('span[data-i]')) {
        var u = s.closest('.tjj.tjv') || (s.classList.contains('tjvs') ? s : null),
          row = u && (u === s ? s.querySelector(':scope>.tjg') : u.querySelector(':scope>.tjg2')), c = row && row.querySelectorAll(':scope>.tjq');
        if (c && c.length >= 2) {
          var e = document.createElement('i'); e.className = 'tjq tjqh' + (m ? '' : ' tjbo'); e.innerHTML = m ? esc(m) : '&nbsp;';
          row.insertBefore(e, c[c.length - 1]); if (u !== s) u.classList.add('tjgv'); return;
        }
        var w0 = s.closest('.ws > *'); w0.parentNode.insertBefore(h, w0);
      }
      guruh([h], m ? esc(m) : '&nbsp;', m ? 'tjh' : 'tjh tjbo');
    });
    /* «Таркиб»da gap tagida «Синхрон» bo'laklari (SX) — oxirgi .tr dan oldin («Қоидалар» qutisi .tr dan keyin qo'yiladi) */
    [].forEach.call(tx.querySelectorAll('.tjut'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.tjcn'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.ln'), function (ln, i) {
      if (!SX[i]) return;
      var trs = ln.querySelectorAll('.tr'), tr = trs[trs.length - 1], d = document.createElement('div');
      var bl = SX[i], NUM = !!window.TJN;
      bl.forEach(function (r, n) {
        var j0 = Math.min.apply(null, r[0]), w = ln.querySelector('.ws span[data-i="' + i + '-' + j0 + '"]'); if (!w || bl.length < 2) return;
        /* bo'lak oldidagi yashirin so'z (.tjj.tjh) shu bo'lakka tegishli — chiziq uning o'ng yonida (10.12.2026, foydalanuvchi: «Qil»;
           100-dars 2-gap «(бўлган) фикрингизда», 10-gap «(у) Аҳмад») */
        var u = w.closest('.ws > *'), h = u;
        while (h && h.previousElementSibling && h.previousElementSibling.matches('.tjj.tjh')) h = h.previousElementSibling;
        if (h && h !== u) w = h;
        if (n) w.insertAdjacentHTML('beforeend', '<i class="tjcn tjcb"></i>');
        if (NUM) w.insertAdjacentHTML('beforeend', '<i class="tjcn tjck">' + (n + 1) + '</i>');
      });
      d.className = 'tjut'; d.innerHTML = '<i>СИНХРОН</i>' + bl.map(function (r, n) {
        return '<button type="button" class="tjuq" data-l="' + i + '" data-w="' + r[0].join(',') + '"' + (NUM && bl.length > 1 ? ' data-k="' + (n + 1) + '"' : '') + '>' +
          matn(r[1]).replace(/ (—|-)/g, '\u00a0$1').replace(/(\S)-(?=\S)/g, '$1-\u2060') + '</button>';   /* tire yolg'iz qatorga tushmasin, «илм-фан» bo'linmasin */
      }).join('');
      if (tr) tr.parentNode.insertBefore(d, tr); else ln.appendChild(d);
    });
    tx.classList.toggle('tjsz', !!tx.querySelector('.ws span[data-i]>.tjg'));   /* so'zma-so'z ma'nosi bor dars (tarkib3: katta quti, zamir joyi) */
    tgQoy();
    rang();
    if (window.T3 && T3.qator) T3.qator(1);
    if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout);
  }
  /* harf ustuni: W1 = max(harf, 1-pilla), qolgani ustuni: W2 = max(qolgani, 2-pilla); harf o'z ustuni o'rtasida (q3 chetlari --tjmr/--tjml),
     qolgani — 2-pilla o'rtasida, pillalar ustun kengligida (--tjw). Pilla kengligi — matni (Range) + padding, chetlar hisobga olinmaydi —
     qayta hisoblansa ham shu son chiqadi (ResizeObserver aylanib qolmaydi). Shrift, harakat, «Таржима» yoqilishi — o'lcham o'zgaradi, qayta hisoblanadi */
  function tekis(u) {
    if (!u.matches('span.tjvs,.tjj.tjv')) return false;
    var q = u.querySelectorAll('.q3'), c = u.querySelectorAll('.tjq'), h = q[0], G = [].slice.call(u.querySelectorAll('.ws span[data-i]>span.t3h'));
    if (q.length < 2 || c.length != 2 + G.length || !h || !h.classList.contains('tjvh') || !c[0].getClientRects().length) return false;
    var hr = h.getBoundingClientRect(), L = 1e9, R = -1e9;
    for (var i = 1; i < q.length; i++) { var r = q[i].getBoundingClientRect(); if (r.width) { L = Math.min(L, r.left); R = Math.max(R, r.right) } }
    if (!(R > L) || !hr.width) return false;
    function en(e) { var g = document.createRange(), cs = getComputedStyle(e); g.selectNodeContents(e); return g.getBoundingClientRect().width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) }
    /* ustunlar o'ngdan: harf, yashirin so'z(lar) (13.12.2026), qolgani. Ustun eni W = max(arabchasi, pillasi); har ustun o'z pillasi o'rtasida:
       harf — o'ng cheti (--tjmr), keyingi ustun — oldingisining chap cheti (--tjml harfda, --tjgl yashirin so'zda); n — o'z (cheti olingan) bo'shlig'i */
    var gp = parseFloat(getComputedStyle(c[0].parentNode).columnGap) || 4, o = false,
      E = [{ e: h, l: hr.left, r: hr.right, w: hr.width, k: '--tjml' }];
    G.forEach(function (g) { var b = g.getBoundingClientRect(); E.push({ e: g, l: b.left, r: b.right, w: b.width, k: '--tjgl' }) });
    E.push({ l: L, r: R, w: R - L });
    if (E.some(function (x) { return !x.w })) return false;
    var W = E.map(function (x, j) { return Math.max(x.w, en(c[j])) }), C = [], x0 = 0;
    W.forEach(function (w, j) { C.push(x0 + w / 2); x0 += w + gp });
    function qy(e, k, v) { v = v.toFixed(1) + 'px'; if (e.style.getPropertyValue(k) != v) { e.style.setProperty(k, v); o = true } }
    qy(h, '--tjmr', (W[0] - E[0].w) / 2);
    for (var j = 0; j < E.length - 1; j++) {
      var m0 = parseFloat(getComputedStyle(E[j].e).marginLeft) || 0, n = Math.max(0, E[j].l - m0 - E[j + 1].r);
      qy(E[j].e, E[j].k, Math.max(0, C[j + 1] - C[j] - (E[j + 1].w + E[j].w) / 2 - n));
    }
    c.forEach ? c.forEach(function (e, j) { qy(e, '--tjw', W[j]) }) : [].forEach.call(c, function (e, j) { qy(e, '--tjw', W[j]) });
    return o;
  }
  /* teskari guruh (TG: {"gap": [[boshi, oxiri, "o'zbekcha tartibi"(, "h" — oldidagi yashirin so'z ham)]]}) — guruh birliklari (.ws ning bevosita bolalari:
     so'z yoki .tjj) GR ro'yxatida; guruhdagi so'z bosilganda (tarkib3 dagidek: shu so'z yana bosilsa — yopiladi) birliklarga .tjtgon, hamma narsa xiralashadi, guruh yonida karta */
  var TG = window.TG || {}, GR = [], tgA = null, tgT = 0, tgU = null, tgMO = window.MutationObserver ? new MutationObserver(function () {
    if (tgA && !tgA.classList.contains('t3f')) tgYop();   /* tarkib3 belgini tozaladi (clr: bo'sh joy, relayout …) — birga yopiladi */
  }) : null;
  function tgQoy() {
    tgYop(); GR = [];
    Object.keys(TG).forEach(function (L) {
      (TG[L] || []).forEach(function (g) {
        var a = tx.querySelector('.ws span[data-i="' + L + '-' + g[0] + '"]'), b = tx.querySelector('.ws span[data-i="' + L + '-' + g[1] + '"]');
        if (!a || !b) return;
        var ws = a.closest('.ws'); if (!ws || b.closest('.ws') !== ws) return;
        var U = [].filter.call(ws.children, function (e) { return e.matches('span[data-i],.tjj') });
        var i0 = -1, i1 = -1;
        U.forEach(function (u, n) { if (u === a || u.contains(a)) i0 = n; if (u === b || u.contains(b)) i1 = n });
        if (i0 < 0 || i1 < i0) return;
        if (g[3] == 'h' && i0 > 0 && U[i0 - 1].classList.contains('tjh')) i0--;   /* oldidagi yashirin so'z ham guruhda (كَائِنَةٌ بِالْمَمْلَكَةِ — «… подшоҳлигида бўлган») */
        GR.push({ u: U.slice(i0, i1 + 1), t: g[2], ln: ws.closest('.ln') });
      });
    });
  }
  function tgTop(t) { for (var i = 0; i < GR.length; i++) if (GR[i].u.some(function (u) { return u === t || u.contains(t) })) return GR[i]; return null }
  /* guruh (yoki pilla) birliklarining qatorlar bo'yicha qutilari — tx ga nisbatan */
  function tgQ(U) {
    var c = tx.getBoundingClientRect(), Q = [];
    U.forEach(function (u) {
      var r = u.getBoundingClientRect(); if (!r.width) return;
      var q = null; Q.forEach(function (x) { if (Math.abs(x.t - r.top) < 12) q = x });
      if (!q) Q.push(q = { t: r.top, b: r.bottom, l: r.left, r: r.right });
      q.t = Math.min(q.t, r.top); q.b = Math.max(q.b, r.bottom); q.l = Math.min(q.l, r.left); q.r = Math.max(q.r, r.right);
    });
    Q.forEach(function (q) { q.t -= c.top; q.b -= c.top; q.l -= c.left; q.r -= c.left });
    return Q.sort(function (x, y) { return x.t - y.t });
  }
  /* karta so'zlarni surmaydi — xiralashgan qo'shni qator ustida suzib turadi (09.12.2026, foydalanuvchi: «bosganda so'z pastga surilib qolyapti.
     Bu so'zlar joyida turaveradigan qilsa bo'lmaydimi?» → «Qil»; avvalgi usul — guruh qatoriga margin-top, karta ochilgan bo'sh joyda — bekor).
     Joyi: guruh birinchi qatori tepasida (yorliqlar ustida); u yorug' narsani (ramka, yorliq, ochiq guruh) yopsa, ekranda ko'rinmasa yoki gap
     kartasidan chiqsa — oxirgi qatori pastida (ikkalasidan kam xalaqit beradigani). Strelka (--tja) bosilgan so'zga qaraydi */
  function tgJoy(U, t) {
    if (!TGT || !TGT.classList.contains('on')) return;
    var Q = tgQ(U); if (!Q.length) return;
    var c = tx.getBoundingClientRect(), W = c.width, w = TGT.offsetWidth, H = TGT.offsetHeight, q0 = Q[0], q1 = Q[Q.length - 1],
      ln = U[0].closest('.ln'), lr = ln ? ln.getBoundingClientRect() : c, lT = lr.top - c.top, lB = lr.bottom - c.top,
      lg = document.getElementById('lg'), top0 = lg && lg.getClientRects().length ? Math.max(0, lg.getBoundingClientRect().bottom) : 0,
      bar = document.querySelector('.tgbar'), bot = bar && bar.getClientRects().length ? bar.getBoundingClientRect().top : innerHeight;
    /* yorug' narsalar (tx ga nisbatan): ramkadagi so'zlar va ochiq guruh (o'zbekchasi bilan), tarkib yorliqlari */
    var L = [], Y = [];
    function qo(r, A) { if (r.width > 1 && r.height > 1) A.push({ l: r.left - c.left, r: r.right - c.left, t: r.top - c.top, b: r.bottom - c.top }) }
    [].forEach.call(tx.querySelectorAll('.ws > *'), function (u) { if (u.matches('.t3f,.tjtgon') || u.querySelector('.t3f,.tjtgon')) qo(u.getBoundingClientRect(), L) });
    [].forEach.call(tx.querySelectorAll('.t3c'), function (e) { if (!e.hidden) { qo(e.getBoundingClientRect(), L); qo(e.getBoundingClientRect(), Y) } });
    function xOf(q) { return Math.min(Math.max((q.l + q.r) / 2, w / 2 + 6), W - w / 2 - 6) }
    /* tepada: guruh qatoriga yopishgan yorliqlardan (ramka tillari) ham yuqorida */
    var xA = xOf(q0), yT = q0.t;
    Y.forEach(function (o) { if (o.t < q0.t + 6 && o.b > q0.t - 24 && o.r > xA - w / 2 && o.l < xA + w / 2) yT = Math.min(yT, o.t) });
    var A = { top: yT - 9 - H, x: xA, pas: false }, B = { top: q1.b + 9, x: xOf(q1), pas: true };
    function baho(k) {
      var r = { l: k.x - w / 2, r: k.x + w / 2, t: k.top, b: k.top + H }, s = 0, vt = c.top + k.top;
      if (L.some(function (o) { return o.l < r.r - 2 && o.r > r.l + 2 && o.t < r.b - 2 && o.b > r.t + 2 })) s += 4;   /* yorug' narsani yopadi */
      if (vt < top0 + 6 || vt + H > bot - 6) s += 2;   /* ekranda ko'rinmaydi (tepadagi yopishqoq qator ostida yoki pastki tugmalar ortida) */
      if (k.top < lT || k.top + H > lB) s += 1;   /* gap kartasidan chiqadi */
      return (k.s = s);
    }
    var K = baho(A) <= baho(B) ? A : B;
    TGT.classList.toggle('tjpas', K.pas);
    TGT.style.left = K.x + 'px'; TGT.style.top = K.top + 'px';
    /* strelka — bosilgan so'zga; u kartaga qo'shni qatorda bo'lmasa (guruh ikki qatorda) — shu qatordagi guruh bo'lagiga */
    var qk = K.pas ? q1 : q0, tr = t && t.getClientRects().length ? t.getBoundingClientRect() : null,
      ax = tr && (tr.top + tr.bottom) / 2 - c.top > qk.t && (tr.top + tr.bottom) / 2 - c.top < qk.b ? (tr.left + tr.right) / 2 - c.left : (qk.l + qk.r) / 2;
    TGT.style.setProperty('--tja', Math.min(Math.max(ax - (K.x - w / 2), 14), w - 14) + 'px');
    /* ikkala joy ham ekrandan chiqsa — guruh ekran o'rtasiga suriladi (karta tx ichida, birga siljiydi) */
    if (K.s & 2) U[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  var TGT = null;
  function tgYop() {
    [].forEach.call(tx.querySelectorAll('.tjtgon'), function (o) { o.classList.remove('tjtgon') });
    if (TGT) TGT.classList.remove('on');
    [].forEach.call(tx.querySelectorAll('.tjj.tjbon'), function (o) { o.classList.remove('tjbon') });
    [].forEach.call(tx.querySelectorAll('.tjqon'), function (o) { o.classList.remove('tjqon') });
    tx.classList.remove('tjtg-on'); [].forEach.call(tx.querySelectorAll('.ln.tjtg-ln'), function (o) { o.classList.remove('tjtg-ln') });
    tgA = null; tgU = null; if (tgMO) tgMO.disconnect();
  }
  /* jar va majrur pillasidagi so'z bosilganda yonida o'z ma'nosi kartasi (pufakcha) yo'q — 12.12.2026 da olib tashlandi (yuqoridagi CSS izohi) */
  function tgOch(k, t) {
    k.u.forEach(function (u) { u.classList.add('tjtgon') }); tx.classList.add('tjtg-on'); if (k.ln) k.ln.classList.add('tjtg-ln');
    tgA = t; tgT = Date.now();
    if (!TGT) { TGT = document.createElement('div'); TGT.className = 'tjtgt'; TGT.setAttribute('role', 'status'); tx.appendChild(TGT) }
    TGT.innerHTML = '<div><i>ЎЗБЕКЧА</i>' + esc(k.t) + '</div>'; TGT.classList.add('on'); tgU = k.u;
  }
  /* bosishdan keyin (tarkib3 belgilagach): belgilangan so'z bor pilla xiralashmaydi (.tjbon); tarkib3 belgini tozalasa — hammasi yopiladi */
  function tgKey(t) {
    setTimeout(function () {
      if (tgA !== t) return;
      [].forEach.call(tx.querySelectorAll('.tjj:not(.tjh)'), function (g) { if (g.querySelector('.t3f:not(.t3h)') && !g.classList.contains('t3fj')) g.classList.add('tjbon') });
      /* so'z ichidagi yashirin so'z belgilansa — faqat o'z pillasi yorug' (13.12.2026) */
      [].forEach.call(tx.querySelectorAll('.ws span[data-i]>span.t3h.t3f'), function (h) {
        var u = h.parentNode.closest('.tjj.tjv') || h.parentNode, P = u.querySelectorAll('.tjq.tjqh')[[].indexOf.call(u.querySelectorAll('span[data-i]>span.t3h'), h)];
        if (P) P.classList.add('tjqon');
      });
      if (tgU) tgJoy(tgU, t);   /* tarkib3 chizib bo'lgach — uning yorliq va simlarini chetlab */
      if (tgMO && t.classList.contains('t3f')) tgMO.observe(t, { attributes: true, attributeFilter: ['class'] });
    }, 0);
  }
  /* tarkib3 bosish qoidasi bilan bir xil (capture — undan oldin): so'z bosilsa — uning guruhi ochiladi (boshqasi yopiladi), shu so'z 300 ms dan keyin
     yana bosilsa yoki bo'sh joy bosilsa — yopiladi */
  tx.addEventListener('click', function (ev) {
    if (!tx.classList.contains('tartib') || tx.classList.contains('hidetr')) return;
    var sh = document.getElementById('sh'); if (sh && sh.classList.contains('on')) return;
    if (ev.target.closest('.t3c')) return;
    var t = ev.target.closest('.ws span.t3h') || ev.target.closest('.ws span[data-i]');
    if (t && t === tgA) { if (Date.now() - tgT > 300) tgYop(); return }
    tgYop();
    var k = t && tgTop(t);
    if (k) tgOch(k, t); else if (t) { tgA = t; tgT = Date.now() }
    if (t) tgKey(t);
  }, true);
  /* «Таркиб»dagi Синхрон qatori bosilsa — o'sha bo'lakning arabcha so'zlari yorug', qolgani xira; yana bosilsa yoki boshqa joy bosilsa — yopiladi */
  function utYop() {
    [].forEach.call(tx.querySelectorAll('.tjuq.on'), function (x) { x.classList.remove('on') });
    [].forEach.call(tx.querySelectorAll('.tjcho'), function (x) { x.classList.remove('tjcho') });
    [].forEach.call(tx.querySelectorAll('.ln.tjut-on'), function (x) { x.classList.remove('tjut-on') });
  }
  tx.addEventListener('click', function (ev) {
    var b = ev.target.closest('.tjuq');
    if (!b) { if (!ev.target.closest('.tjut')) utYop(); return }
    var on = b.classList.contains('on'); utYop(); if (on) return;
    var ln = b.closest('.ln'), L = b.getAttribute('data-l'), W = b.getAttribute('data-w').split(',');
    b.classList.add('on'); ln.classList.add('tjut-on');
    W.forEach(function (j) {
      var e = ln.querySelector('.ws span[data-i="' + L + '-' + j + '"]'), u = e && e.closest('.ws > *'); if (!u) return;
      u.classList.add('tjcho');
      /* oldidagi yashirin so'z ham shu bo'lakniki — u ham yorug' (10.12.2026) */
      for (var p = u.previousElementSibling; p && p.matches('.tjj.tjh'); p = p.previousElementSibling) p.classList.add('tjcho');
    });
  }, true);
  var RO = window.ResizeObserver ? new ResizeObserver(function (es) {
    var o = false; es.forEach(function (e) { if (tekis(e.target)) o = true });
    if (o && window.T3 && T3.relayout) requestAnimationFrame(T3.relayout);
  }) : null;
  function qoy(t) {
    tur = t; try { localStorage.setItem(K, t) } catch (e) { }
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') });
    if (typeof window.build == 'function') window.build(); else chiz();   /* joylash o'zgaradi — toza chizish */
  }

  tx.addEventListener('click', function (ev) {
    var b = ev.target.closest('.sx-r'); if (!b) return;
    var blk = b.parentNode;
    if (tx.classList.contains('hidetr') && !blk.classList.contains('rev')) { blk.classList.add('rev'); return }
    var on = b.classList.contains('on');
    [].forEach.call(tx.querySelectorAll('.sx-r.on'), function (x) { x.classList.remove('on') });
    if (on) { [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') }); return }
    b.classList.add('on');
    hl(+b.getAttribute('data-l'), b.getAttribute('data-w').split(',').map(Number));
  });

  window.TJ3 = { tekis: function () { [].forEach.call(tx.querySelectorAll('span.tjvs,.tjj.tjv'), tekis) } };
  function wrap(n, f) { var o = window[n]; if (typeof o != 'function') return; window[n] = function () { var r = o.apply(this, arguments); f(); return r } }
  wrap('build', chiz);
  wrap('ttr', function () { tgYop(); [].forEach.call(tx.querySelectorAll('.sx.rev'), function (x) { x.classList.remove('rev') }); if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout) });
  wrap('bol', function () { tgYop(); yozuv(); if (tur == 'sx' && Object.keys(SX).length && typeof window.build == 'function') window.build(); requestAnimationFrame(function () { rang(); if (window.T3 && T3.relayout) T3.relayout() }) });
  chiz();
})();
