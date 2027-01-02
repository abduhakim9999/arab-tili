/* Yangi qolip: sarlavha, pastki panel, pleyer, animatsiyalar (dars sahifasi uchun) */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var h1 = $('.w > h1'), home = $('a.home'), au = $('audio');
  if (!h1 || !$('.tabs')) return;

  /* --- sarlavha --- */
  var m = h1.textContent.match(/^\s*(\d+)-дарс:\s*(.*)$/) || [0, '', h1.textContent];
  try { var mo = m[1] || (h1.textContent.match(/^[\s\u2063]*Урок\s+(\d+)\s*:/) || [])[1]; if (mo) localStorage.setItem('oxirgi-dars', mo); } catch (e) {}   /* ruscha «Урок N:» ham (14.12.2026) — bosh sahifa shu darsga aylanadi (yol.html oxKitob) */
  var dh = document.createElement('div');
  dh.className = 'dh';
  dh.innerHTML =
    '<a href="' + (home ? home.getAttribute('href') : './') + '" aria-label="Дарслар"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>' +
    '<div class="tt">' + (m[1] ? '<small>' + m[1] + '-дарс</small>' : '') + '<b></b></div>' +
    '<button class="q" type="button" aria-label="Ёрдам"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg></button>' +
    '<div class="hpop"></div>';
  $('.tt b', dh).textContent = m[2];
  h1.parentNode.insertBefore(dh, h1);
  var qb = $('.q', dh), hp = $('.hpop', dh), hint = $('#p1 .hint');
  if (hint) hp.appendChild(hint); else qb.style.display = 'none';
  qb.addEventListener('click', function (e) { e.stopPropagation(); hp.classList.toggle('on'); qb.classList.toggle('on'); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.hpop')) { hp.classList.remove('on'); qb.classList.remove('on'); } });

  /* --- pastki panel --- */
  var IC = [
    '<path d="M5 6h14M5 10h14M5 14h10M5 18h7"/>',
    '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>'
  ];
  var tabs = $('.tabs'), ind = document.createElement('div');
  ind.className = 'ind';
  tabs.insertBefore(ind, tabs.firstChild);
  for (var i = 1; i <= 3; i++) {
    var b = document.getElementById('t' + i);
    if (b) b.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[i - 1] + '</svg>');
  }
  function cur() { for (var i = 1; i <= 3; i++) { var p = document.getElementById('p' + i); if (p && !p.classList.contains('hide')) return i; } return 1; }
  function stagger() {
    if (RM) return;
    var g = document.querySelectorAll('#p2 > *');
    for (var i = 0; i < g.length && i < 14; i++) {
      g[i].style.animation = 'none'; void g[i].offsetWidth;
      g[i].style.animation = 'rise .35s ' + (i * 45) + 'ms both';
    }
  }
  function sync() {
    var n = cur();
    ind.style.transform = 'translateX(' + (n - 1) * 100 + '%)';
    document.body.classList.toggle('nop', n != 1);
    hp.classList.remove('on'); qb.classList.remove('on');
    if (n == 2) stagger();
  }
  if (typeof window.tab === 'function') {
    var _tab = window.tab;
    window.tab = function (n) { _tab(n); sync(); };
  }
  sync();


  /* lug'at: bosib turganda belgilash menyusi chiqmasin */
  (function () {
    var p2 = document.getElementById('p2');
    if (!p2) return;
    ['contextmenu', 'selectstart', 'dragstart'].forEach(function (n) { p2.addEventListener(n, function (e) { if (!(e.target && e.target.tagName === 'INPUT')) e.preventDefault(); }); });
    ['contextmenu', 'selectstart', 'dragstart'].forEach(function (n) { document.addEventListener(n, function (e) { if (!(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) e.preventDefault(); }); });

    /* lug'atda qidirish: o'zbekcha (kirill yoki lotin) va arabcha (harakatli yoki harakatsiz) */
    if (!p2.querySelector('.g')) return;
    var LAT = [["o'", 'ў'], ["g'", 'ғ'], ['sh', 'ш'], ['ch', 'ч'], ['yo', 'ё'], ['yu', 'ю'], ['ya', 'я'], ['ye', 'е'], ['ts', 'ц']],
        L1 = { a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з', c: 'с', w: 'в' };
    function arN(t) {
      return t.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه');
    }
    function uzN(t) {
      t = t.toLowerCase().replace(/[ʻʼ’‘`´]/g, "'");
      if (/[a-z]/.test(t)) {
        LAT.forEach(function (p) { t = t.split(p[0]).join(p[1]); });
        t = t.replace(/[a-z]/g, function (c) { return L1[c] || c; }).replace(/'/g, 'ъ');
      }
      return t.replace(/э/g, 'е').replace(/ё/g, 'е');
    }
    function norm(t) { return uzN(arN(t)).replace(/\s+/g, ' '); }
    var box = document.createElement('div');
    box.className = 'lq';
    box.innerHTML = '<div class="lqb"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<input type="text" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Қидириш: ўзбекча ёки арабча"><button class="lqx" type="button" aria-label="Тозалаш">×</button></div><div class="lqn"></div>';
    p2.insertBefore(box, p2.firstChild);
    var inp = box.querySelector('input'), cnt = box.querySelector('.lqn'), G = null, tq = null;
    function idx() {
      G = [].map.call(p2.querySelectorAll('.g'), function (g) {
        return { g: g, t: norm(g.textContent), ex: [].map.call(g.querySelectorAll('.eb'), function (e) { return { e: e, t: norm(e.textContent) }; }) };
      });
    }
    function run() {
      if (!G) idx();
      var q = norm(inp.value.trim()), n = 0;
      box.classList.toggle('on', !!inp.value);
      G.forEach(function (x) {
        var hit = !q || x.t.indexOf(q) > -1;
        x.g.classList.toggle('lqh', !hit);
        if (hit) n++;
        x.ex.forEach(function (e) { e.e.classList.toggle('lqm', !!q && e.t.indexOf(q) > -1); });
      });
      cnt.textContent = q ? (n ? n + ' та топилди' : 'Ҳеч нарса топилмади') : '';
    }
    inp.addEventListener('input', function () { clearTimeout(tq); tq = setTimeout(run, 120); });
    box.querySelector('.lqx').addEventListener('click', function () { inp.value = ''; run(); inp.focus(); });
  })();
  /* --- pleyer --- */
  if (!au) return;
  var box = au.parentNode; box.style.display = 'none';
  var pb = document.createElement('div');
  pb.className = 'pbar';
  pb.innerHTML =
    '<button class="pb" type="button" aria-label="Ўқиш / тўхтатиш"><i class="i1"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l12 8-12 8z" fill="currentColor"/></svg></i><i class="i2"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg></i></button>' +
    '<div class="md"><div class="pq1"><div class="lb">Матнни тинглаш</div><span class="pqt">0:00</span></div>' +
    '<div class="pq2"><button class="pqs" type="button" data-d="-1" aria-label="Олдинги гап"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor"/></svg></button>' +
    '<div class="pqk"><div class="pqr"><i></i></div><b></b></div>' +
    '<button class="pqs" type="button" data-d="1" aria-label="Кейинги гап"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor"/></svg></button></div></div>' +
    (window.UZT ? '<button class="uzb" type="button" aria-label="Ўзбекча таржима">ЎЗ</button>' : '<i class="uzb0"></i>') +
    '<button class="sp" type="button" aria-label="Тезлик">1×</button>';
  document.body.appendChild(pb);
  /* 19.11.2026: tepada uzun chiziq — o'tgan vaqt · surgich · umumiy vaqt; pastda ЎЗ · ⏮ ▶ ⏭ · 1× (gap raqami va 🎧 olib tashlandi) */
  (function () { var q2 = pb.querySelector('.pq2'), nx = q2.querySelectorAll('.pqs')[1]; q2.insertBefore(pb.querySelector('.pb'), nx);
    var q0 = document.createElement('div'); q0.className = 'pq0';
    q0.appendChild(pb.querySelector('.pqt')); q0.appendChild(pb.querySelector('.pqk'));
    var pd = document.createElement('span'); pd.className = 'pqd'; pd.textContent = '0:00'; q0.appendChild(pd);
    pb.insertBefore(q0, pb.firstChild); pb.insertBefore(pb.querySelector('.uzb,.uzb0'), pb.querySelector('.md')); pb.classList.add('mid'); })();
  var lb = $('.lb', pb), bar = $('.pqk i', pb), sp = $('.sp', pb), lastLn = null;
  $('.pb', pb).addEventListener('click', function () { if (typeof ppl === 'function') ppl(); });
  var tk = $('.pqk', pb), th = $('.pqk b', pb), tm = $('.pqt', pb), td = $('.pqd', pb), drag = false, dragP = 0;
  function fmt(t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function setP(p) { p = Math.max(0, Math.min(1, p)) * 100; bar.style.width = p + '%'; th.style.left = p + '%'; }
  function draw() {
    var d = au.duration;
    if (!d || !isFinite(d)) { tm.textContent = fmt(au.currentTime); return; }
    var t = drag ? dragP * d : au.currentTime;
    if (!drag) setP(t / d);
    tm.textContent = fmt(t); td.textContent = fmt(d);
  }
  function pos(e) { var r = tk.getBoundingClientRect(); return (e.clientX - r.left) / r.width; }
  tk.addEventListener('pointerdown', function (e) {
    if (!au.duration) return;
    drag = true; dragP = Math.max(0, Math.min(1, pos(e)));
    tk.classList.add('dr'); setP(dragP); draw();
    try { tk.setPointerCapture(e.pointerId); } catch (x) {}
    e.preventDefault();
  });
  tk.addEventListener('pointermove', function (e) {
    if (!drag) return;
    dragP = Math.max(0, Math.min(1, pos(e))); setP(dragP); draw();
  });
  function endDrag() {
    if (!drag) return;
    drag = false; tk.classList.remove('dr');
    if (window.tanlovBekor) tanlovBekor();   /* 18.12.2026: сургич сурилса — танланган сўз бекор, ▶ сургичдаги жойдан */
    if (au.duration) au.currentTime = dragP * au.duration;
    draw();
  }
  tk.addEventListener('pointerup', endDrag);
  tk.addEventListener('pointercancel', endDrag);
  [].forEach.call(pb.querySelectorAll('.pqs'), function (b) {
    b.addEventListener('click', function () {
      if (!au.duration) return;
      if (window.tanlovBekor) tanlovBekor();   /* 18.12.2026: ⏮ ⏭ — танланган сўз бекор */
      var d = parseFloat(b.getAttribute('data-d')), t = au.currentTime, st = [];
      /* oldingi / keyingi gap (05.11.2026): gap boshlari TM dan; gap boshidan 1.2 s o'tgan bo'lsa ◀ shu gap boshiga */
      if (typeof TM !== 'undefined' && TM.length) {
        var seen = {}; TM.forEach(function (w) { if (window.svqYashirin && svqYashirin(w[0])) return; if (!(w[0] in seen) || w[2] < seen[w[0]]) seen[w[0]] = w[2]; });
        for (var k in seen) st.push(seen[k]); st.sort(function (x, y) { return x - y; });
        var i = -1; st.forEach(function (x, j) { if (x <= t + 0.05) i = j; });
        var to = d > 0 ? st[i + 1] : (i >= 0 && t - st[i] > 1.2 ? st[i] : st[Math.max(0, i - 1)]);
        if (to == null) to = d > 0 ? au.duration - 0.1 : 0;
        if (typeof setLoop === 'function') setLoop(-1);
        au.currentTime = Math.max(0, to - 0.05);
      } else au.currentTime = Math.max(0, Math.min(au.duration - 0.1, t + d * 5));
      draw();
      if (!RM) { b.classList.add('pop'); setTimeout(function () { b.classList.remove('pop'); }, 170); }
    });
  });
  /* qulf ekrani va bildirishnomadagi pleyer (08.11.2026, Media Session): dars nomi, ▶/⏸, ⏮/⏭ — gapma-gap, surish */
  if ('mediaSession' in navigator) try {
    var MS = navigator.mediaSession, msQ = pb.querySelectorAll('.pqs');
    var msTitle = ((m[1] ? m[1] + '-дарс: ' : '') + (m[2] || '')).replace(/\s+/g, ' ').trim() || document.title;
    var msMeta = function () { try { MS.metadata = new MediaMetadata({ title: msTitle, artist: 'Араб тили', album: 'نُورُ الطَّالِبِ', artwork: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }); } catch (e) {} };
    var msPos = function () { try { if (au.duration && isFinite(au.duration)) MS.setPositionState({ duration: au.duration, playbackRate: au.playbackRate || 1, position: Math.max(0, Math.min(au.currentTime, au.duration)) }); } catch (e) {} };
    var msAct = function (k, f) { try { MS.setActionHandler(k, f); } catch (e) {} };
    msAct('play', function () { au.play().catch(function () {}); });
    msAct('pause', function () { au.pause(); });
    msAct('previoustrack', function () { if (msQ[0]) msQ[0].click(); });
    msAct('nexttrack', function () { if (msQ[1]) msQ[1].click(); });
    msAct('seekto', function (d) { if (d && d.seekTime != null) { if (window.tanlovBekor) tanlovBekor(); au.currentTime = d.seekTime; draw(); msPos(); } });
    msAct('seekbackward', null); msAct('seekforward', null);
    ['play', 'pause', 'ended'].forEach(function (ev) { au.addEventListener(ev, function () { if (ev === 'play') msMeta(); MS.playbackState = au.paused ? 'paused' : 'playing'; msPos(); }); });
    ['loadedmetadata', 'seeked', 'ratechange'].forEach(function (ev) { au.addEventListener(ev, msPos); });
    msMeta();
  } catch (e) {}
  (function loop() { if (!au.paused) draw(); requestAnimationFrame(loop); })();
  function state() { pb.classList.toggle('on', !au.paused && !au.ended); }
  function label() {
    var w = $('#tx .ws span.pl'), ln = w ? w.closest('.ln') : null;
    if (ln !== lastLn) {
      if (lastLn) lastLn.classList.remove('cur');
      if (ln) ln.classList.add('cur');
      lastLn = ln;
      var t = '';
      if (ln) {
        var all = document.querySelectorAll('#tx .ln'), k = [].indexOf.call(all, ln);
        try { t = TR[k].map(function (x) { return x[0]; }).join(' '); } catch (e) {}
      }
      lb.textContent = t || 'Матнни тинглаш';
    }
    draw();
  }
  ['play', 'pause', 'ended'].forEach(function (ev) { au.addEventListener(ev, function () { state(); label(); }); });
  au.addEventListener('timeupdate', label);
  au.addEventListener('loadedmetadata', label);
  /* o'qilayotgan gap ekran tepasida ushlab turiladi (05.11.2026: teparoq) */
  if (typeof window.follow === 'function') {
    var fA = null;
    /* ekranning ko'rinadigan qismi: tepada — yorliqlar (va ranglar qatori), pastda — Таркиб/Таржима tugmalari yoki pleyer */
    function oyna() {
      var bar = document.querySelector('.tabs'), top = bar ? bar.getBoundingClientRect().bottom + 8 : 70;
      [].forEach.call(document.querySelectorAll('.lq,.lgd.lgo'), function (x) { var q = x.getBoundingClientRect(); if (q.height && q.top <= top + 16 && q.bottom > top - 8) top = q.bottom + 8; }); /* ranglar qatori tepada tursa — uning ostiga (11.11.2026: legenda tabdan sal pastda turadi — +16, aks holda gap uning ostida qolardi) */
      /* 18.12.2026: .tgbar — position:fixed, offsetParent doim null edi → chegara pleyer bo'lib, tugmalar qatori ostidagi matn «ko'rinadi» deb hisoblanardi */
      var tgb = document.querySelector('.tgbar'), bot = (tgb && tgb.getClientRects().length && tgb.offsetHeight ? tgb : pb).getBoundingClientRect().top - 10; if (bot < top + 120) bot = window.innerHeight - 10;
      return { top: top, bot: bot };
    }
    function sur(dy) {
      var sc = document.scrollingElement || document.documentElement;
      var from = sc.scrollTop, to = Math.max(0, Math.min(sc.scrollHeight - window.innerHeight, from + dy)), t0 = 0;
      if (Math.abs(to - from) < 4) return;
      if (fA) cancelAnimationFrame(fA);
      function st(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 380), q = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; window.scrollTo(0, from + (to - from) * q); fA = p < 1 ? requestAnimationFrame(st) : null; }
      fA = requestAnimationFrame(st);
    }
    window.follow = function (e) {
      if (!e) return;
      var ln = e.closest('.ln') || e, r = ln.getBoundingClientRect(), wr = e.getBoundingClientRect();
      var o = oyna(), top = o.top, bot = o.bot;
      var av = bot - top;
      var tall = r.height > av * 0.6, a1 = tall ? e.closest('.r1') : null, ar = a1 ? a1.getBoundingClientRect() : null, ref = !tall ? r : (ar && (ar.height <= av * 0.6 || wr.bottom - ar.top <= av * 0.8) ? ar : wr); /* Таркибда гап баланд — арабча матн қисми тепага, қути ости кўринади */
      if (ref.top >= top - 2 && ref.top <= top + av * 0.1 && (ref.bottom <= bot || wr.bottom <= bot)) return; /* o'qilayotgan gap ekran tepasida turadi */
      sur(ref.top - top - 4);
    };
    /* 18.12.2026 (foydalanuvchi: «arabchani o'qib bo'lib, o'zbekchaga o'tganda ekran surilmayapti — tepada qolib ketyapti»): «ЎЗ» rejimida gapning
       o'zbekcha qismi o'qila boshlaganda ekran shu gap tarjimasini (Таркибда — «СИНХРОН» qutisi, aks holda — «Маъноси») tugmalar va pleyer
       ustida to'liq ko'rsatadi: kam surib — sig'sa arabchasi ham ekranda qoladi; tarjima ekrandan baland bo'lsa — uning boshi tepaga.
       «Таржима» o'chiq (tarjima ko'rinmaydi) — surilmaydi. Chaqiruvchi — pastdagi UZT bloki. */
    window.uzFollow = function (ln) {
      if (!ln) return;
      var U = [].filter.call(ln.querySelectorAll('.tjut,.tr'), function (x) { return x.offsetHeight > 0 && x.getClientRects().length; });
      if (!U.length) return;
      var t = 1e9, b = -1e9; U.forEach(function (x) { var q = x.getBoundingClientRect(); t = Math.min(t, q.top); b = Math.max(b, q.bottom); });
      var o = oyna();
      if (t >= o.top - 2 && b <= o.bot + 2) return; /* tarjima to'liq ko'rinib turibdi */
      sur(b - t <= o.bot - o.top && t >= o.top - 2 ? b - o.bot + 4 : t - o.top - 4);
    };
  }
  /* abzasning bo'sh joyi bosilsa — o'sha gap boshidan o'qiladi (11.11.2026, foydalanuvchi) */
  (function () {
    var tx = document.getElementById('tx');
    if (!tx || typeof TM === 'undefined') return;
    tx.addEventListener('click', function (e) {
      if (e.target.closest('.ws span,.ts,[data-i],button,a,input,select,textarea,label,.sheet,.zo')) return;
      var ln = e.target.closest('.ln'); if (!ln) return;
      var sel = window.getSelection && String(window.getSelection()); if (sel) return;
      var li = [].indexOf.call(document.querySelectorAll('.ln'), ln), st = null;
      TM.forEach(function (w) { if (w[0] === li && (st === null || w[2] < st)) st = w[2]; });
      if (st === null) return;
      if (typeof setLoop === 'function') setLoop(-1);
      if ('stopAt' in window) window.stopAt = null;
      var go = function () { au.currentTime = Math.max(0, st - 0.05); };
      if (au.readyState >= 1) go(); else au.addEventListener('loadedmetadata', function f() { au.removeEventListener('loadedmetadata', f); go(); });
      if (au.paused) { var p = au.play(); if (p && p.catch) p.catch(function () {}); }
    });
  })();
  /* «Тайёрлов» savollari yopiq (19.11.2026, foydalanuvchi): dars boshidagi raqamli savollar («1-», «2-» …) va
     ulardan oldingi «…:» bilan tugaydigan qatorlar («تَهْيِئَةٌ:», «فَكِّرْ فِي الْإِجَابَةِ…:») bitta tugmaga yig'iladi.
     Tugma — sarlavhaning o'zi (foydalanuvchi tanlovi, 1-variant): arabcha «تَهْيِئَةٌ», tagida «Тайёрлов · N савол»;
     sarlavha qatori ichida takrorlanmaydi (.svq-h). Sarlavha qatori yo'q bo'lsa — «Саволлар · N та».
     Bosilsa ochiladi, dars qayta ochilsa yana yopiq. Yopiqda audio ularni o'tkazib yuboradi (91, 93 da savollar
     ovozda bor; 95, 97 da yo'q), ⏮/⏭ va «N / M гап» ham sanamaydi (window.svqYashirin); ochiqda faqat sarlavha qatori. */
  var SVQ = null;
  (function () {
    if (typeof D === 'undefined' || !D || !D.length) return;
    var a = -1, b = -1, n = 0, sor = false;
    for (var i = 0; i < D.length; i++) {
      if (/^\s*\d+\s*-\s*$/.test(D[i][0] || '')) {
        if (a >= 0 && i !== b + 1) break;
        if (a < 0) a = i; b = i; n++; if (/؟/.test(D[i][1])) sor = true;
      } else if (a >= 0) break;
    }
    if (a < 0 || n < 2 || !sor) return;
    var q0 = a, oxiri = function (k) { var w = String(D[k][1]).split('/'); return w[w.length - 1].split('|')[0]; };
    while (a - 1 >= 1 && !D[a - 1][0] && /:\s*$/.test(oxiri(a - 1))) a--;
    /* sarlavha: savollardan oldingi birinchi qisqa qator (1–3 so'z) */
    var h = a < q0 && String(D[a][1]).split('/').length <= 3 ? a : -1;
    SVQ = { a: a, b: b, h: h, n: n, och: false };
  })();
  function svqOxir() { return SVQ.och ? SVQ.h : SVQ.b; }
  window.svqYashirin = function (l) { return !!SVQ && l >= SVQ.a && l <= svqOxir(); };
  if (SVQ) (function () {
    var tx = document.getElementById('tx'); if (!tx) return;
    var w = null, ob = null;
    var CHV = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function och(v) {
      if (!w || SVQ.och === v) return;
      SVQ.och = v; w.classList.toggle('och', v); w.querySelector('.svq-b').setAttribute('aria-expanded', String(v));
      if (window.T3 && T3.relayout) requestAnimationFrame(T3.relayout);
    }
    function qur() {
      if (tx.querySelector('.svq')) return;
      var L = tx.querySelectorAll('.ln'); if (L.length <= SVQ.b) return;
      w = document.createElement('div'); w.className = 'svq' + (SVQ.och ? ' och' : '');
      var ich = '<span class="svq-t">Саволлар · ' + SVQ.n + ' та</span>';
      if (SVQ.h >= 0) {
        var H = L[SVQ.h], ar = [].map.call(H.querySelectorAll('.ws span[data-i]'), function (e) { return e.textContent; }).join(' ').replace(/[\s~:：]+$/, '');
        var uz = [].map.call(H.querySelectorAll('.tr .ts'), function (e) { return e.textContent; }).join(' ').replace(/[\s:：]+(\u2063?)$/, '$1');
        H.classList.add('svq-h');
        ich = '<span class="svq-m"><span class="svq-a" lang="ar" dir="rtl"></span><span class="svq-s">' + (uz ? '<span class="svq-u"></span> · ' : '') + '<span>' + SVQ.n + ' савол</span></span></span>';
        w.innerHTML = '<button type="button" class="svq-b sar" aria-expanded="' + SVQ.och + '">' + ich + CHV + '</button><div class="svq-i"></div>';
        w.querySelector('.svq-a').textContent = ar;
        if (uz) w.querySelector('.svq-u').textContent = uz;
      } else w.innerHTML = '<button type="button" class="svq-b" aria-expanded="' + SVQ.och + '">' + ich + CHV + '</button><div class="svq-i"></div>';
      tx.insertBefore(w, L[SVQ.a]);
      var inn = w.querySelector('.svq-i');
      for (var i = SVQ.a; i <= SVQ.b; i++) inn.appendChild(L[i]);
      w.querySelector('.svq-b').addEventListener('click', function () { och(!SVQ.och); });
      /* ‹ › yoki boshqa yo'l bilan yopiq savoldagi so'z tanlansa — o'zi ochiladi */
      if (window.MutationObserver) {
        if (ob) ob.disconnect();
        ob = new MutationObserver(function () { if (!SVQ.och && inn.querySelector('.ws span.on')) och(true); });
        ob.observe(inn, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
    }
    qur();
    /* build() matnni qayta yasaydi (Ҳаракат va h.k.) — blok qaytadan */
    var ob0 = window.build; if (typeof ob0 === 'function') window.build = function () { var r = ob0.apply(this, arguments); qur(); return r; };
    /* ko'rinmaydigan qatorlar (yopiqda — hammasi, ochiqda — sarlavha) audiosi o'tkaziladi: ichiga tushsa — keyingi gap boshiga */
    if (typeof TM === 'undefined' || !au) return;
    var raf = 0;
    function sakra() {
      var e = svqOxir(); if (e < SVQ.a || !au.duration) return;
      var s = null, nx = null, t = au.currentTime;
      TM.forEach(function (x) {
        if (x[0] >= SVQ.a && x[0] <= e) { if (s === null || x[2] < s) s = x[2]; }
        else if (x[0] > e && (nx === null || x[2] < nx)) nx = x[2];
      });
      if (s === null || nx === null || nx <= s) return;
      if (t >= s - 0.05 && t < nx - 0.1) { try { au.currentTime = Math.max(0, nx - 0.05); } catch (er) {} }
    }
    function loop() { sakra(); raf = !au.paused && !au.ended ? requestAnimationFrame(loop) : 0; }
    au.addEventListener('play', function () { if (!raf) raf = requestAnimationFrame(loop); });
    au.addEventListener('seeked', sakra);
  })();
  /* oxiriga yetganda boshiga qaytadi; oxirida turib ▶ bosilsa boshidan o'qiydi */
  au.addEventListener('ended', function () { setTimeout(function () { try { au.currentTime = 0; } catch (e) {} draw(); label(); }, 60); });
  au.addEventListener('play', function () { if (au.duration && au.currentTime >= au.duration - 0.3) { try { au.currentTime = 0; } catch (e) {} } });
  au.addEventListener('seeked', draw);
  au.addEventListener('durationchange', draw);
  /* tezlik (05.11.2026): 1× → 1.25× → 1.5× → 0.5× → 0.75× → 1×; barcha darslarda eslab qolinadi */
  var RT = [1, 1.25, 1.5, 0.5, 0.75], SR = 1;
  function rate() { return au.playbackRate || 1; }
  function setRate(r) {
    au.playbackRate = r; au.preservesPitch = true; au.webkitPreservesPitch = true;
    [].forEach.call(document.querySelectorAll('.spd button'), function (b) { b.classList.toggle('on', parseFloat(b.textContent) === r); });
    SR = r; try { localStorage.setItem('dars-tezlik', r); } catch (e) {}
  }
  function showRate() { sp.textContent = String(rate()) + '×'; }
  /* bosib turilsa — tezliklar ro'yxati chiqadi (05.11.2026) */
  var spm = document.createElement('div'), lpT = null, lpDone = false;
  spm.className = 'spm';
  spm.innerHTML = [0.5, 0.75, 1, 1.25, 1.5].map(function (r) { return '<button type="button" data-r="' + r + '">' + r + '×</button>'; }).join('');
  pb.appendChild(spm);
  function spmShow(on) { spm.classList.toggle('on', on); if (on) [].forEach.call(spm.children, function (b) { b.classList.toggle('on', +b.getAttribute('data-r') === rate()); }); }
  spm.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); setRate(+b.getAttribute('data-r')); showRate(); spmShow(false); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.spm') && !e.target.closest('.pbar .sp')) spmShow(false); });
  sp.addEventListener('pointerdown', function () { lpDone = false; clearTimeout(lpT); lpT = setTimeout(function () { lpDone = true; spmShow(true); try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} }, 450); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { sp.addEventListener(ev, function () { clearTimeout(lpT); }); });
  sp.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  sp.addEventListener('click', function () {
    if (lpDone) { lpDone = false; return; }
    if (spm.classList.contains('on')) { spmShow(false); return; }
    var i = RT.indexOf(rate());
    setRate(RT[(i + 1) % RT.length]);
    showRate();
    if (!RM) { sp.classList.add('pop'); setTimeout(function () { sp.classList.remove('pop'); }, 170); }
  });
  try { SR = parseFloat(localStorage.getItem('dars-tezlik')) || 1; } catch (e) {} if (RT.indexOf(SR) < 0) SR = 1;
  setRate(SR); au.addEventListener('loadedmetadata', function () { setRate(SR); showRate(); });

  /* o'zbekcha tarjima (05.11.2026, sinov: 95-dars). «ЎЗ» yoqilsa pleyer Eshitishdagi yaxlit faylni (arabcha gap + o'zbekcha tarjima)
     o'ynaydi — bitta fayl, ekran o'chsa ham uzilmaydi. TM vaqtlari gap siljishi (o) bo'yicha shu faylga ko'chiriladi.
     Ma'lumot sahifada: window.UZT = {f: 'lNN-....mp3', o: {qator: siljish_soniya}} */
  if (window.UZT && typeof TM !== 'undefined') (function () {
    var ub = $('.uzb', pb), on = false, ORIG = au.getAttribute('src'), cur = 'a', LN = [], K = 'dars' + m[1] + '-holat';
    try { on = localStorage.getItem('dars-uz') === '1'; } catch (e) {}
    var T0 = TM.map(function (w) { return w.slice(); }), BY = {};
    T0.forEach(function (w) { var q = BY[w[0]] || (BY[w[0]] = { l: w[0], a: 1e9, b: 0 }); q.a = Math.min(q.a, w[2]); q.b = Math.max(q.b, w[4] != null ? w[4] : w[3]); });
    Object.keys(BY).forEach(function (k) { if (UZT.o[k] != null) LN.push(BY[k]); });
    LN.sort(function (x, y) { return x.a - y.a; });
    function toL(t) { var q = null; LN.forEach(function (x) { if (x.a - 0.4 <= t) q = x; }); return q ? Math.max(0, t + UZT.o[q.l]) : 0; }
    function toA(t) { var q = null; LN.forEach(function (x) { if (x.a + UZT.o[x.l] - 0.4 <= t) q = x; }); if (!q) return 0; var o = UZT.o[q.l]; return t - o <= q.b ? t - o : q.b + 0.2; }
    var HO = window.HDR && UZT.h ? { e: HDR.e, t: HDR.rows.map(function (r) { return r.t; }) } : null;
    function setTM(f) {
      /* 06.11.2026: sarlavha (bob, dars raqami) vaqtlari ham ЎЗ faylinikiga almashadi */
      if (HO) { HDR.rows.forEach(function (r, i) { r.t = f && UZT.h[i] ? UZT.h[i] : HO.t[i]; }); HDR.e = f ? UZT.h[UZT.h.length - 1][1] : HO.e; }
      TM.forEach(function (w, i) {
      /* 06.11.2026: Eshitish faylida yo'q qator (masalan 0 — sarlavha) ЎЗ rejimida belgilanmaydi — aks holda bosh qism o'qilayotganda u yonib qoladi */
      var has = UZT.o[w[0]] != null, o = f ? (has ? UZT.o[w[0]] : 1e6) : 0;
      for (var j = 2; j < w.length; j++) if (T0[i][j] != null) w[j] = T0[i][j] + o; }); }
    function swap(to, keepPlay) {
      if (to === cur) return;
      var t = au.currentTime || 0, go = keepPlay && !au.paused, nt = to === 'l' ? toL(t) : toA(t);
      if (typeof setLoop === 'function') setLoop(-1);
      try { if (typeof stopAt !== 'undefined') stopAt = null; } catch (e) {}
      cur = to; setTM(to === 'l'); au.pause(); au.src = to === 'l' ? UZT.f : ORIG; au.load();
      au.addEventListener('loadedmetadata', function () { try { if (typeof progSeek !== 'undefined') progSeek = true; au.currentTime = nt; } catch (e) {} setRate(SR); if (go) { var p = au.play(); if (p && p.catch) p.catch(function () {}); } }, { once: true });
    }
    /* joyni eslab qolish: sahifa yozgan vaqt doim asl dars audiosi vaqtida saqlansin */
    function fixAt() { if (cur !== 'l') return; try { var S = JSON.parse(localStorage.getItem(K) || '{}') || {}; S.at = Math.round(toA(au.currentTime) * 10) / 10; localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }
    ['timeupdate', 'pause'].forEach(function (ev) { au.addEventListener(ev, fixAt); });
    window.addEventListener('pagehide', fixAt);
    document.addEventListener('visibilitychange', function () { if (document.hidden) fixAt(); });
    function paint() { ub.classList.toggle('on', on); ub.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    ub.addEventListener('click', function () {
      on = !on; try { localStorage.setItem('dars-uz', on ? '1' : '0'); } catch (e) {}
      swap(on ? 'l' : 'a', true); paint();
      if (!RM) { ub.classList.add('pop'); setTimeout(function () { ub.classList.remove('pop'); }, 170); }
    });
    if (on) { if (au.readyState >= 1) setTimeout(function () { swap('l', false); }, 0); else au.addEventListener('loadedmetadata', function () { setTimeout(function () { swap('l', false); }, 0); }, { once: true }); }
    paint();
    /* 18.12.2026: gapning o'zbekcha qismi o'qila boshlasa — ekran o'sha gap tarjimasiga (window.uzFollow). O'zbekcha qism = ЎЗ faylida gap arabchasi
       tugagandan keyingi gap boshlanguncha. Dars sahifasidagi follow() shartlari bilan bir xil: foydalanuvchi o'zi sursa (uScr) 2,5 s kutiladi,
       bitta so'z/gap tinglanayotganda (stopAt, takrorsiz) surilmaydi. Har gapda bir marta. */
    (function () {
      var uL = -1;
      function qaysi(t) {
        for (var i = 0; i < LN.length; i++) {
          var x = LN[i], n = LN[i + 1];
          if (t > x.b + UZT.o[x.l] + 0.15 && (!n || t < n.a + UZT.o[n.l] - 0.1)) return x.l;
        }
        return -1;
      }
      au.addEventListener('timeupdate', function () {
        var l = cur === 'l' && !au.paused ? qaysi(au.currentTime) : -1;
        if (l < 0) { uL = -1; return; }
        if (l === uL || !window.uzFollow) return;
        if ('uScr' in window && Date.now() - window.uScr < 2500) return;
        try { if (stopAt !== null && !(loopL >= 0)) return; } catch (e) {}
        uL = l; window.uzFollow(document.querySelectorAll('#tx .ln')[l]);
      });
    })();
    /* 07.11.2026: ЎЗ rejimida o'zbekcha tarjima o'qilayotganda unga mos arabcha so'zlar yonadi (arabcha o'qilganda o'zbekcha yonganidek).
       UZT.w = {qator: [[o'zbekcha so'z boshlari (ЎЗ fayli vaqtida)], oxiri]}; so'z -> uning .ts bo'lagi -> data-w dagi arabcha so'zlar */
    if (UZT.w) (function () {
      var lnK = -1, wK = -2, LW = Object.keys(UZT.w).map(function (k) { return [+k, UZT.w[k][0], UZT.w[k][1]]; });
      function wrap(ln) {
        if (ln.querySelector('.uw')) return; var d = 0;
        [].forEach.call(ln.querySelectorAll('.tr'), function (tr) {
          var tw = document.createTreeWalker(tr, NodeFilter.SHOW_TEXT), ns = [], n; while ((n = tw.nextNode())) ns.push(n);
          ns.forEach(function (n) {
            var fr = document.createDocumentFragment();
            n.nodeValue.split(/(\s+)/).forEach(function (w) {
              if (!w) return; if (/^\s+$/.test(w) || d || w.charAt(0) === '(') { if (!/^\s+$/.test(w)) d = w.indexOf(')') < 0; fr.appendChild(document.createTextNode(w)); return; }
              var sp = document.createElement('span'); sp.className = 'uw'; sp.textContent = w; fr.appendChild(sp);
            });
            n.parentNode.replaceChild(fr, n);
          });
        });
      }
      function clr() { [].forEach.call(document.querySelectorAll('#tx .pu'), function (e) { e.classList.remove('pu'); }); }
      (function lp() {
        if (cur === 'l') {
          var t = au.currentTime, q = null;
          LW.forEach(function (x) { if (t >= x[1][0] - 0.1 && t <= x[2] + 0.4) q = x; });
          var ln = q && document.querySelectorAll('#tx .ln')[q[0]], k = -1;
          if (ln) { wrap(ln); q[1].forEach(function (s, j) { if (t >= s - 0.06) k = j; }); }
          var key = q ? q[0] + ':' + k : '';
          if (key !== wK) {
            wK = key; clr();
            var u = ln && k >= 0 ? ln.querySelectorAll('.uw')[k] : null, ts = u && u.closest('.ts');
            if (ts) {
              ts.classList.add('pu');
              (ts.getAttribute('data-w') || '').split(',').forEach(function (j) { var e = ln.querySelector('.ws span[data-i="' + q[0] + '-' + j + '"]'); if (e) e.classList.add('pu'); });
            }
          }
        } else if (wK !== -2) { wK = -2; clr(); }
        requestAnimationFrame(lp);
      })();
    })();
    window.UZT0 = T0;
    window.UZA = function () { return cur === 'l' ? toA(au.currentTime) : au.currentTime; };
  })();

  showRate(); state(); label();
  setTimeout(showRate, 600);

  /* 29.12.2026: 🎧 va «?» — bir xil doira, bir chiziqda (`.lq` nomi «Луғат» qidiruv qatori bilan bir xil edi: 2px yuqoriga siljigan, ramkasi boshqa) */
  (function () { var c = document.createElement('style'); c.textContent = '.dh .lq{position:static;margin:0 8px 0 0;padding:0;border:0;box-shadow:var(--sh);color:var(--tx)}'; document.head.appendChild(c); })();
  /* --- test natijasi: sanab chiqish va yulduzchalar --- */
  var p3 = document.getElementById('p3');
  if (p3 && window.MutationObserver) {
    new MutationObserver(function () {
      var el = $('.qsc', p3);
      if (!el || el.getAttribute('data-a')) return;
      var mm = el.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (!mm) return;
      el.setAttribute('data-a', '1');
      var a = +mm[1], n = +mm[2], as = el.getAttribute('data-asos');
      /* kirishli dars (28.11.2026, savol.js): dars natijasi — «Асосий» qavatdan (data-asos «to'g'ri/jami»; «-» — hali tugamagan) */
      if (as) { var ma = as.match(/^(\d+)\/(\d+)$/); if (ma) natija80(el, +ma[1], +ma[2], 1); }   /* 29.11.2026: «Асосий» hammasi yechilsa */
      else natija80(el, a, n);
      if (RM || !a) return;
      var t0 = 0, dur = Math.min(1400, 350 + a * 45);
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / dur), v = Math.round(a * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + ' / ' + n;
        if (p < 1) requestAnimationFrame(step); else if (a / n >= 0.8) stars(el);
      }
      el.textContent = '0 / ' + n;
      requestAnimationFrame(step);
    }).observe(p3, { childList: true });
  }
  /* 25.11.2026 (foydalanuvchi: «80% o'tgandan keyin lug'atlari tushishi kerak», «olib tashlanadi», «qil»): natija ostida qator — dars so'zlari
     «Машқ» bo'limiga faqat 80% dan keyin tushadi (yol.html yigish, takror.html otganlar). Ilgari 80% olingan bo'lsa (yol R.d[n].b) — ham «ўтилди».
     Ruscha profilda `yol` → `ru-yol` (tg.js Profil); matn ruschaga lugat-qobiq.txt orqali */
  /* toliq (29.11.2026, kirishli dars; foydalanuvchi: «Asosiy to'liq o'tiladigan qilsakchi?» → «qil»): dars — «Асосий»нинг hammasi yechilsa
     (a === n → 100%), 80% emas */
  function natija80(el, a, n, toliq) {
    var sc = document.querySelector('script[data-key]'), dn = sc ? +((sc.getAttribute('data-key') || '').match(/^dars(\d+)-holat$/) || [0, 0])[1] : 0;
    if (!dn || !n) return;
    var b = 0, sn = /\/sinov-[^\/]*$/.test(location.pathname), R = null;
    try { R = JSON.parse(localStorage.getItem(sn ? 'yol-sinov' : 'yol') || 'null'); } catch (e) {}
    if (R && R.d && R.d[dn]) b = +R.d[dn].b || 0;
    var pr = toliq ? (a === n ? 100 : 0) : Math.round(a * 100 / n);
    var ok = Math.max(pr, b) >= 80, q = document.createElement('p');
    if (!document.getElementById('q80css')) {
      var st = document.createElement('style'); st.id = 'q80css';
      st.textContent = '.q80{margin:0 0 12px;text-align:center;font-size:14px;line-height:1.45;color:var(--mu)}.q80.ok{color:var(--ac);font-weight:600}';
      document.head.appendChild(st);
    }
    q.className = 'q80' + (ok ? ' ok' : '');
    q.textContent = ok ? 'Дарс ўтилди ✓ Сўзлари «Луғат» бўлимига қўшилади.' : toliq ? 'Асосий саволларнинг ҳаммаси ечилса, дарс ўтилади ва сўзлари «Луғат» бўлимига қўшилади.' :
      '80% олсангиз, дарс ўтилади ва сўзлари «Луғат» бўлимига қўшилади.';
    if (!(ok && el.closest('.qnt'))) el.parentNode.insertBefore(q, el.nextSibling);   /* yangi natija oynasida (savol.js natV) «Дарс ўтилди» va so'zlar qatori o'zida bor */
    /* BALL (26.11.2026; takror.js REY): dars birinchi marta 80% dan o'tsa — +100 (xo<dars>, darsga bir marta; ilgari o'tilgan bo'lsa — yo'q). 04.01.2027 dan bekor —
       dars to'liq yechilganda 500 (savol.js dtugadi, tg.js darsYech) */
    if (pr >= 80 && b < 80 && window.Ball && !(Ball.hft && Ball.hft())) Ball.bonus('xo' + dn, 100, el, { i: 'dars', t: 'Дарс ўтилди!', s: dn + '-дарс' });   /* 28.11.2026: katta tabrik (tg.js katta) */
    otdiYoz(dn, pr, n, sn, R);
    if (window.Ball && Ball.yubor) Ball.yubor(1500);   /* 31.12.2026: dars natijasi va bali serverga darhol — «Рейтинг»da hammada bir xil ko'rinsin (tg.js yubor) */
  }
  /* 26.11.2026 (foydalanuvchi: «O'zi … mashq ishlangandan keyin tushishi kerak edi-ku», «tekshirib tuzat»): dars o'tilgani va so'zlari
     «Машқ»ga tushishi DARS SAHIFASINING O'ZIDA yoziladi — avval faqat bosh sahifa (yol.html yigish) yozardi: darsdan to'g'ri «Машқ»ga
     o'tilsa so'zlar tushmasdi, savollar o'zgargach (eski to'plam) natija umuman hisoblanmasdi. 80% bo'lsa: R.d[dars] (yol, yol-t) va W.s[dars]
     (soz) — yol.html yigish() bilan bir xil; R.tu — bosh sahifa «Луғат» tugmasidagi sonni yangilasin (yol.html sonYangi; yigish o'qib, o'chiradi). Ruscha — tg.js Profil */
  function otdiYoz(dn, p, n, sn, R) {
    if (p < 80) return;
    var ls = localStorage, ky = sn ? 'yol-sinov' : 'yol', kb = sn ? 'soz-sinov' : 'soz', W = null, t = Date.now();
    try {
      R = R && typeof R === 'object' ? R : {}; R.v = 1; R.d = R.d || {}; R.e = R.e || {};
      var r = R.d[dn] || {};
      if (r.s !== p || r.j !== n || r.b == null || p > r.b) {
        if ((r.b || 0) < 80) { R.tu = R.tu || []; if (R.tu.indexOf(dn) < 0) R.tu.push(dn); }
        R.d[dn] = { b: Math.max(r.b || 0, p), s: p, j: n, t: t };
        ls.setItem(ky, JSON.stringify(R)); ls.setItem(ky + '-t', String(t));
      }
      try { W = JSON.parse(ls.getItem(kb) || 'null'); } catch (e) {}
      W = W && typeof W === 'object' ? W : {}; W.v = 1; W.s = W.s || {};
      if (!W.s[dn]) { W.s[dn] = t; W.t = t; ls.setItem(kb, JSON.stringify(W)); }
    } catch (e) {}
  }
  /* BALL (26.11.2026, foydalanuvchi: «qancha ko'p shug'ullansa, shuncha ball»): dars «Машқ»idagi har javob takror jurnaliga —
     xd<dars>:<savol> (tg.js Ball.yoz; 04.01.2027 gacha to'g'ri — 10 ball, endi ball dars to'liq yechilganda). Savol kodi dars sahifasining o'zida (qans/qshow). */
  (function () {
    var sc = document.querySelector('script[data-key]'), dn = sc ? +(((sc.getAttribute('data-key') || '').match(/^dars(\d+)-holat$/) || [0, 0])[1]) : 0;
    if (!dn || !window.Ball || typeof window.qans !== 'function' || typeof window.qshow !== 'function') return;
    var q0 = window.qans, s0 = window.qshow, t0 = Date.now();
    window.qshow = function () { t0 = Date.now(); return s0.apply(this, arguments); };
    window.qans = function (b) {
      var q = window.QZ && window.QZ[window.qi], yangi = !!q && q.ch == null, r = q0.apply(this, arguments);
      if (yangi && q.ch != null) Ball.yoz('xd' + dn + ':' + (q.k || q.l + '-' + q.w), !!q.ok, Date.now() - t0, b);   /* q.k — «qator-so'z~n» (bir so'zga bir necha savol, 28.11.2026) */
      if (yangi && q.ok && window.QTX && QTX.dtugadi) QTX.dtugadi(dn);   /* dars to'liq yechildimi — haftalik 500 (02.01.2027) */
      return r;
    };
  })();
  /* 🎧 tugmasida tinglash bali — «+100/дақ» (30.12.2026, ish/eshitish-yozuv; foydalanuvchi: «heckim eshitmayapti», «eshitish muhim» → «Qil»): narx — tg.js Ball.eNarx, 04.01.2027 gacha «+20» */
  function ebl() {
    var a = document.querySelector('.dh .lq'), n = window.Ball && Ball.eNarx && Ball.faol() ? Ball.eNarx(Date.now()) : 0; if (!a || !n) return;
    var c = document.createElement('style');
    c.textContent = '.dh .lq{position:relative}.dh .lq svg{transform:translateY(-4px)}.dh .lq .ebl{position:absolute;left:calc(50% + 3px);bottom:-9px;transform:translateX(-50%);height:17px;padding:0 5px;border-radius:9px;background:linear-gradient(180deg,#fffbe8,#ffe9a8);box-shadow:0 0 0 1px rgba(226,154,0,.55);' +
      'color:#8a4f00;font:800 10px/17px system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;pointer-events:none}';
    document.head.appendChild(c);
    var b = document.createElement('span'); b.className = 'ebl'; b.textContent = '+' + n + '/дақ'; a.appendChild(b);
    a.setAttribute('aria-label', 'Тинглаш, ҳар дақиқасига ' + n + ' балл');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ebl); else ebl();   /* 🎧 tugmasini sahifa shell.js dan keyin qo'shadi */
  if (au && window.Ball && /^dars\d+-holat$/.test((document.querySelector('script[data-key]') || { getAttribute: function () { return ''; } }).getAttribute('data-key') || '')) {
    Ball.eshit(au);   /* dars audiosini tinglash ham «Эшитиш» bali (06.12.2026; narxi — Ball.eNarx; fiqh — yo'q) */
    /* bugungi tinglash bali — pleyer ustki chetida, darsda audio birinchi marta qo'yilgach (06.12.2026; tg.js Ball.eshitBelgi) */
    if (Ball.eshitBelgi) au.addEventListener('play', function bq() {
      au.removeEventListener('play', bq);
      var pq = document.querySelector('.pbar'); if (!pq || pq.querySelector('.be')) return;
      var bs = document.createElement('span'); bs.hidden = true; pq.appendChild(bs); Ball.eshitBelgi(bs);
    });
  }
  function stars(el) {
    if (!el.animate) return;
    for (var i = 0; i < 10; i++) {
      var s = document.createElement('span');
      s.className = 'qstar';
      s.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" fill="' + (i % 3 ? '#facc15' : '#f97316') + '"/></svg>';
      el.appendChild(s);
      var ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.5, d = 70 + Math.random() * 50;
      s.animate([
        { transform: 'translate(0,0) scale(.3)', opacity: 0 },
        { opacity: 1, offset: 0.25 },
        { transform: 'translate(' + Math.cos(ang) * d + 'px,' + Math.sin(ang) * d + 'px) scale(1) rotate(' + (Math.random() * 300 - 150) + 'deg)', opacity: 0 }
      ], { duration: 1100 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
      (function (s) { setTimeout(function () { s.remove(); }, 1600); })(s);
    }
  }
})();

/* --- Биринчи очилиш: интерактив тур + Ҳаракат/Таржима/Таркиб ни эслаб қолиш --- */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var bt = { h: $('#tg'), t: $('#tt'), b: $('#bl') };
  if (!bt.h || !bt.t || !bt.b || !$('.tabs')) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PK = 'fe-pref';
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function on(b) { return b.classList.contains('on') ? 1 : 0; }

  /* 1) Сукут бўйича ҳаммаси ўчиқ; фойдаланувчи ўзгартирса, барча дарсларда шу эсда туради */
  var pref = null;
  try { pref = JSON.parse(lsGet(PK) || 'null'); } catch (e) {}
  if (!pref) pref = { h: 0, t: 0, b: 0 };
  pref.b = 0; /* Таркиб ҳар доим ўчиқ очилади, эслаб қолинмайди */
  ['h', 't', 'b'].forEach(function (k) { if (on(bt[k]) !== (pref[k] ? 1 : 0)) bt[k].click(); });
  ['h', 't', 'b'].forEach(function (k) {
    bt[k].addEventListener('click', function (e) {
      if (!e.isTrusted) return;
      lsSet(PK, JSON.stringify({ h: on(bt.h), t: on(bt.t), b: on(bt.b) }));
    });
  });

  /* 2) Йўриқнома — «Дарс матни» кўрсатмаси (30.11.2026; фойдаланувчи: ҳар бўлимга ўз овозли кўрсатмаси, матн кўрсатилгач → «Qil»).
     Эски 5 қадамли тур (fe-tour) ўрнида: qollanma.js «matn» мавзуси пастдан чиқадиган ойнада; биринчи киришда бир марта ўзи очилади,
     кейин «?» ичидаги «▶ Кўрсатма» билан. «matn-qol»: йўқ — очилмаган, '1' — очилган, '2' — охиригача кўрилган (аккаунтга ҳам —
     tg.js/baza.js GEN, бирлаштиришда каттаси). Алоҳида ⓘ йўқ: «?» ёнма-ён, ранглар йўлакчасида ўз ⓘ си бор. docs/texnik/20-yoriqnoma.md */
  var MQ = 'matn-qol';
  function mqOch() {
    if (lsGet(MQ) !== '2') lsSet(MQ, '1');
    var hp = $('.hpop'), q = $('.dh .q');
    if (hp) hp.classList.remove('on');
    if (q) q.classList.remove('on');
    if (typeof window.tab === 'function') window.tab(1);
    if (!window.TIL && document.documentElement.lang === 'ru') window.TIL = 'ru';   /* ruscha dars sahifasi (ruN.html) — ruscha mavzu va rasmlar */
    var o = { varaq: true, tugadi: function () { lsSet(MQ, '2'); } };
    if (window.Qollanma) { window.Qollanma.och('matn', o); return; }
    var s = document.createElement('script'); s.src = 'qollanma.js'; s.onload = function () { window.Qollanma.och('matn', o); }; document.head.appendChild(s);
  }
  var hp0 = $('.hpop');
  if (hp0) {
    var rb = document.createElement('button');
    rb.type = 'button'; rb.className = 'mqbtn'; rb.setAttribute('data-matn-qol', ''); rb.textContent = '▶ Кўрсатма';   /* «?» ичида энг тепада */
    rb.addEventListener('click', function (e) { e.stopPropagation(); mqOch(); });
    hp0.insertBefore(rb, hp0.firstChild);
  }
  if (!lsGet(MQ) && !navigator.webdriver) setTimeout(function () {
    var d = document.documentElement;
    if (lsGet(MQ) || d.classList.contains('kq-yopiq') || document.getElementById('kr-d') || document.querySelector('.qsl') || document.getElementById('vo')) return;
    var p1 = document.getElementById('p1'); if (p1 && p1.classList.contains('hide')) return;   /* «Матн» очиқ бўлсагина */
    mqOch();
  }, 900);
})();

/* --- Ҳаракат/Таржима/Таркиб пастда, плеер устида --- */
(function () {
  var tg = document.getElementById('tg');
  if (!tg || !tg.parentNode) return;
  var row = tg.parentNode;
  row.classList.add('tgbar');
  document.body.classList.add('lo2');
  var tb = document.querySelector('.tabs'), w = document.querySelector('.w');
  if (tb && w && w.firstChild !== tb) w.insertBefore(tb, w.firstChild);
  var pb = document.querySelector('.pbar');
  function fit() {
    var h = pb && pb.offsetHeight ? pb.offsetHeight + 8 : 0;
    document.documentElement.style.setProperty('--pbh', h + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  if (pb && window.ResizeObserver) new ResizeObserver(fit).observe(pb);
})();


/* --- Белгиланган сўздан «Play»: сўз (ёки таржима бўлаги) босилгач, Play ўша сўздан бошланади ---
   18.12.2026 (фойдаланувчи, 101-дарс скриншоти: «плеер кетаётган пайтда бошқа жойини босганда ҳам плеерники ёниб қоляпти,
   ҳам босган жойини … қанақа ўчирса бўлади» → «Кўриб энг яхшисини қил»). Қоида — кўринган белги = ▶ бошланадиган жой:
   - ▶ сўздан фақат унинг белгиси ҳали кўриниб турса бошланади (қайта босиб ўчирилган, сургич / ⏮ ⏭ дан кейин — тўхтаган жойдан);
   - ижро пайтида босилган сўз ва таржимадаги жуфти BT (3 с) ёниб туради — кейинги сўзга ўтганда ўчиб кетмайди
     (аввал 1 с га ҳам етмасди), «ЎЗ» нинг ўзбекча қисмида ҳам қолиб кетмайди (аввал кейинги арабча сўзгача 5–8 с), сўнг ўзи ўчади;
     плеер жойидан қимирламайди; шу 3 с ичида ⏸ босилса — белги қолади ва ▶ ўша сўздан;
   - сургич, ⏮ ⏭, қулф экранидаги сургич — танланган сўз бекор (window.tanlovBekor). */
(function () {
  if (typeof window.ppl != 'function' || typeof window.hl != 'function') return;
  var pick = null, oh = window.hl, op = window.ppl, BT = 3000, tap = null;   /* tap — ижро пайтида босилган: {els, p, tm} */
  function onEls() { return [].slice.call(document.querySelectorAll('#tx .ws span.on,#tx .ts.on')); }
  function tapOff(och) { if (!tap) return; clearTimeout(tap.tm); var e = tap.els; tap = null; if (och) e.forEach(function (x) { x.classList.remove('on') }); }
  window.hl = function (l, ws) {
    var r = oh.apply(this, arguments);
    var p = ws && ws.length ? [l, Math.min.apply(null, ws)] : null;
    tapOff(false);
    if (window.au && !au.paused && p) {
      pick = null;
      var els = onEls();
      if (els.length) { tap = { els: els, p: p }; tap.tm = setTimeout(function () { tapOff(true) }, BT); }
    } else pick = p;
    return r;
  };
  /* ижрода кейинги сўзга ўтилганда (show1) янги босилган белги ўчмасин; қайта босиб ўчирилган бўлса — тегилмайди */
  if (typeof window.show1 == 'function') {
    var os = window.show1;
    window.show1 = function () {
      if (tap && !tap.els.some(function (x) { return x.classList.contains('on') })) tapOff(false);
      var r = os.apply(this, arguments);
      if (tap) tap.els.forEach(function (x) { if (x.isConnected) x.classList.add('on') });
      return r;
    };
  }
  window.tanlovBekor = function () {
    pick = null; tapOff(false);
    onEls().forEach(function (x) { x.classList.remove('on') });
  };
  window.ppl = function () {
    var p = pick; pick = null;
    if (p && !document.querySelector('#tx [data-i="' + p[0] + '-' + p[1] + '"].on')) p = null;   /* белгиси йўқ — тўхтаган жойдан */
    if (p && window.au && au.paused && window.TM) {
      for (var k = 0; k < TM.length; k++) if (TM[k][0] == p[0] && TM[k][1] == p[1]) {
        if (window.loopL >= 0 && typeof setLoop == 'function') setLoop(-1);
        progSeek = true; stopAt = null; au.currentTime = Math.max(0, TM[k][2] - 0.05);
        break;
      }
    }
    return op.apply(this, arguments);
  };
  if (window.au) {
    au.addEventListener('play', function () { pick = null });
    /* ижрода босилган белги 3 с ичида ⏸ бўлса — ўзи ўчмайди, ▶ ўша сўздан */
    au.addEventListener('pause', function () { if (tap) { var p = tap.p; tapOff(false); pick = p; } });
  }
})();

/* --- Ранглар изоҳи (легенда): одатда ёпиқ, 🎨 тугмаси билан очилади; ҳолати шу браузерда сақланади --- */
(function () {
  var lg = document.getElementById('lg');
  if (!lg || !lg.parentNode) return;
  var K = 'lgo';
  function get() { try { return localStorage.getItem(K) == '1'; } catch (e) { return false; } }
  function put(v) { try { localStorage.setItem(K, v ? '1' : '0'); } catch (e) {} }
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'lgb';
  lg.parentNode.insertBefore(b, lg);
  function draw() {
    var o = lg.classList.contains('lgo');
    b.textContent = o ? '🎨 Ранглар ▴' : '🎨 Ранглар ▾';
    b.classList.toggle('op', o);
    b.setAttribute('aria-expanded', o ? 'true' : 'false');
    b.classList.toggle('on', lg.classList.contains('on'));
  }
  if (get()) lg.classList.add('lgo');
  b.addEventListener('click', function () {
    var o = !lg.classList.contains('lgo');
    lg.classList.toggle('lgo', o); put(o); draw();
  });
  if (window.MutationObserver) new MutationObserver(draw).observe(lg, { attributes: true, attributeFilter: ['class'] });
  draw();
})();


/* --- «?» — умумий фойдаланиш йўриқномаси: ҳар нарса алоҳида қатор --- */
(function () {
  var hp = document.querySelector('.dh .hpop'), qb = document.querySelector('.dh .q');
  if (!hp) return;
  var old = hp.querySelector('.hint'); if (old) old.remove();
  if (qb) qb.style.display = '';
  function row(k, t) { return '<li><span class="gk">' + k + '</span><span class="gt">' + t + '</span></li>'; }
  var tk = !!window.TKG;
  var h = '<div class="guide"><b class="gh">Тугмалар</b><ul>' +
    row('<i class="gb">Ҳаракат</i>', 'ҳарфлардаги ҳаракатлар ёқилади ёки ўчади') +
    row('<i class="gb">Таржима</i>', 'ҳар гапнинг ўзбекча таржимаси') +
    row('<i class="gb">Таркиб</i>', 'сўзлар ранги ва гап тузилиши') +
    (document.getElementById('lg') ? row('<i class="gb">🎨 Ранглар</i>', 'қайси ранг нимани билдиради (Таркиб ёқилганда)') : '') +
    '</ul><b class="gh">Матн билан</b><ul>' +
    row('👆', 'сўзни босинг — ▶ шу сўздан бошланади') +
    row('✋', 'босиб туринг — сўз изоҳи') +
    row('↔️', 'суринг — шу ердан давом') +
    row('🤏', 'икки бармоқ — ҳарф катта-кичик') +
    '</ul>' + (tk ? '<b class="gh">Таркиб белгилари</b><ul>' +
    /* 30.11.2026: эскирган қаторлар (доимий стрелка, шибҳи жумла картаси, изофа ёйи — tarkib2) ҳозирги кўринишга мосланди (docs/tarkib-korinishi.md) */
    row('<i class="ga">▢</i>', 'босилганда: бўлак рамкада, боғланган сўзга чизиқ ва номи') +
    row('<i class="gd">كَائِنٌ</i>', 'пунктир рамка — яширин (маҳзуф) сўз, айтилмайди') +
    row('<i class="gd" style="border:0"><span style="color:var(--cm)">فَرْضُ</span> <span style="color:var(--nj)">الْوُضُوءِ</span></i>', 'изофа — музофун илайҳ жар рангида') +
    row('<i class="ga">▤</i>', '«Қоидалар» — шу гапдаги қоидалар, босилса сўзлари рамкада') +
    row('<i class="gd" style="border:0"><span style="color:var(--cf)">أَنْزَلْ</span><span style="color:var(--co)">نَا</span><span style="color:var(--cb)">هُ</span></i>', 'қўшилган замир — ўз вазифаси рангида') +
    row('<i class="gs">исмийя</i>', 'гап тури: исмийя ёки феълийя') +
    '</ul>' : '') + '<a href="yoriqnoma.html" style="display:block;margin-top:10px;font-weight:700;color:var(--ac);text-decoration:none">📖 Тўлиқ йўриқнома →</a></div>';
  hp.insertAdjacentHTML('afterbegin', h);
  var mb = hp.querySelector('.mqbtn'); if (mb) hp.insertBefore(mb, hp.firstChild);   /* 30.11.2026: «▶ Кўрсатма» — энг тепада */
})();

/* --- Таркиб ва Ҳаракат ҳар доим ЁПИҚ очилади (31.10.2026, фойдаланувчи қарори); керак бўлса тугма билан ёқилади.
       13.11.2026: «Созламалар» → «Ҳаракатлар» ёқилган бўлса (sozlama.harakat), дарс ҳаракат билан очилади (сукут — ўчиқ, ўзгармади) --- */
(function () {
  var har = false;
  try { har = JSON.parse(localStorage.getItem('sozlama') || '{}').harakat === true; } catch (e) {}
  if (typeof window.bol == 'function' && document.getElementById('bl') && window.bolak) window.bol();
  if (typeof window.tog == 'function' && document.getElementById('tg') && !!window.show !== har) window.tog();
})();

/* --- Таркиб / Таржима / Ҳаракат алмашганда саҳифа сакрамайди: гап рақами экранда ўз жойида қолади (10.12.2026, фойдаланувчи: «oynani
       o'zgartirganda qatorlar o'ynab ketmasin, aynan qator raqami turgan joy bir xil bo'lsin» → «Nima maslahat berasan» → «Qil»).
       Mo'ljal gap: audio o'ynayotgan va o'qilayotgan gap (.ln.cur) ekranda ko'rinsa — o'sha; aks holda raqami ekranda ko'rinib turgan birinchi gap;
       raqam ko'rinmasa — ekran tepasini egallab turgan gap (almashgach raqami ekran tepasiga). Almashgach shu gap raqami (.t3gn; raqamsiz gapda —
       kartaning tepasi) aynan o'sha nuqtaga qaytadi; yangi ko'rinishda tepadagi ranglar qatori (#lg) uni yopsa — uning ostiga.
       Ko'rinish bir necha kadrda joylashadi (tarkib3 rowFix, tarjima3) — 0.7 s davomida har kadrda va o'lcham o'zgarganda (bo'yashdan oldin)
       tekislanadi; foydalanuvchi surishni boshlasa to'xtaydi.
       18.12.2026: bosilgan so'z ekranda bo'lsa — mo'ljal gap raqami emas, o'sha so'z (tanla()).
       23.12.2026 (foydalanuvchi: «Tarjima ochib yoqilganda surilib ketyapti»): uzun gap o'rtasida raqam ekranda yo'q yoki pastda edi — tepadagi
       o'qilayotgan so'zlar 100–300 px sakrardi. Endi raqam faqat ekranning yuqori uchdan birida bo'lsa mo'ljal; aks holda — o'qilayotgan joydagi
       birinchi so'z. Surilmasdan qayta bosilsa — o'sha mo'ljalning o'zi (yoqib-o'chirishda joy asta siljib ketmaydi). --- */
(function () {
  var tx = document.getElementById('tx');
  if (!tx) return;
  var se = document.scrollingElement || document.documentElement, M = null, S = null, raf = 0;
  function lns() { return tx.querySelectorAll('.ln'); }
  function kor(x) { return x && x.getClientRects().length > 0; }
  function raqam(ln) { var n = ln.querySelector('.t3gn'); return (kor(n) ? n : ln).getBoundingClientRect(); }
  function soz(k) { return tx.querySelector('.ws span[data-i="' + k + '"]'); }
  /* so'zning o'z yozuvi (.q3) — Таркибда oldiga yashirin so'z qo'shilib, span ikki qatorga bo'linsa ham aniq joy */
  function sozJ(w) { var q = w.querySelector('.q3'); return (kor(q) ? q : w).getBoundingClientRect(); }
  /* o'qilayotgan joydagi birinchi so'z: y0 dan pastda, to'liq ko'rinadigani; ln berilsa — shu gap ichida */
  function birinchi(y0, bot, ln) {
    var W = (ln || tx).querySelectorAll('.ws span[data-i]'), i, r;
    for (i = 0; i < W.length; i++) {
      if (!kor(W[i])) continue;
      r = sozJ(W[i]);
      if (r.top >= y0 && r.bottom <= bot) return { s: W[i].getAttribute('data-i'), y: r.top };
    }
    return null;
  }
  /* ekranning ochiq qismi: tepada qotgan tablar va ranglar qatori ostidan, pastdagi tugmalar va pleyer ustigacha */
  function oraliq() {
    var top = 0, bot = innerHeight;
    [].forEach.call(document.querySelectorAll('.tabs,#lg,.tgbar,.pbar'), function (x) {
      if (!kor(x)) return;
      var p = getComputedStyle(x).position; if (p != 'fixed' && p != 'sticky') return;
      var r = x.getBoundingClientRect(); if (!r.height) return;
      if (r.top < innerHeight / 2) { if (r.top <= top + 16 && r.bottom > top) top = r.bottom; }
      else if (r.top < bot) bot = r.top;
    });
    return [top, bot];
  }
  function tanla() {
    var o = oraliq(), top = o[0], bot = o[1], L = lns(), i, r;
    /* 18.12.2026 (foydalanuvchi: «ayni o'sha balandligi deb tursa»): bosilgan (belgili) so'z ekranda ko'rinib tursa — mo'ljal shu so'zning o'zi,
       almashgach aynan o'sha balandlikda qoladi (Таркибda gap kattalashib, uzun gap o'rtasidagi so'z pastga sakrardi) */
    var w = tx.querySelector('.ws span[data-i].on');
    if (kor(w)) { r = sozJ(w); if (r.top >= top - 2 && r.bottom <= bot + 2) { i = w.getAttribute('data-i'); return S && S.s == i && Math.abs(se.scrollTop - S.sc) <= 2 ? { s: i, y: S.y } : { s: i, y: r.top }; } }
    /* oxirgi almashishdan beri surilmagan — o'sha mo'ljal, o'sha balandlik */
    if (S && Math.abs(se.scrollTop - S.sc) <= 2) {
      w = S.s ? soz(S.s) : L[S.k];
      if (kor(w)) { r = S.s ? sozJ(w) : raqam(w); if (r.bottom > top && r.top < bot) return { s: S.s, k: S.k, y: S.y }; }
    }
    /* y0 — Таркиб yoqilganda chiqadigan ranglar qatori mo'ljalni yopmasin (u chiqib turgan bo'lsa, top o'zi uning osti) */
    var y0 = top + (kor(document.getElementById('lg')) ? 0 : Math.min(60, (bot - top) * .15)), m;
    if (window.au && !au.paused && !au.ended) {
      var c = tx.querySelector('.ln.cur');
      if (kor(c)) {
        r = c.getBoundingClientRect();
        if (r.bottom > top + 20 && r.top < bot - 20) {
          r = raqam(c);
          if (r.top >= top - 2 && r.bottom <= bot) return { k: [].indexOf.call(L, c), y: r.top };
          m = birinchi(y0, bot, c) || birinchi(top - 2, bot, c); if (m) return m;
        }
      }
    }
    for (i = 0; i < L.length; i++) {
      if (!kor(L[i])) continue;
      r = raqam(L[i]);
      if (r.top >= top - 2 && r.bottom <= top + (bot - top) / 3) return { k: i, y: r.top };
      if (r.top > bot) break;
    }
    m = birinchi(y0, bot) || birinchi(top - 2, bot); if (m) return m;
    for (i = 0; i < L.length; i++) {
      if (!kor(L[i])) continue;
      r = L[i].getBoundingClientRect();
      if (r.top < top && r.bottom > top) return { k: i, y: -1e9 };
    }
    return null;
  }
  function tekisla() {
    if (!M) return;
    if (Date.now() > M.t) { M = null; return; }
    var q;
    if (M.s) { var w = soz(M.s); if (!kor(w)) return; q = sozJ(w); }
    else { var ln = lns()[M.k]; if (!kor(ln)) return; q = raqam(ln); }
    var y = Math.max(M.y, oraliq()[0] + 4), d = q.top - y;
    if (Math.abs(d) >= 1) window.scrollTo(0, se.scrollTop + d);
    S = { s: M.s, k: M.k, y: M.y, sc: se.scrollTop };
  }
  function kadr() { raf = 0; if (!M) return; tekisla(); if (M) raf = requestAnimationFrame(kadr); }
  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest || !e.target.closest('#bl,#tt,#tg')) return;
    var m = tanla(); if (!m) return;
    m.t = Date.now() + 700; M = m;
    if (window.au && !au.paused && 'uScr' in window) window.uScr = Date.now();   /* «follow» shu orada gapni boshqa joyga surmasin */
    if (!raf) raf = requestAnimationFrame(kadr);
  }, true);
  window.addEventListener('click', function () { if (M) tekisla(); });   /* tugma o'z ishini qilgach — darhol (birinchi kadrdayoq joyida) */
  if (window.ResizeObserver) new ResizeObserver(function () { if (M) tekisla(); }).observe(tx);
  ['touchstart', 'wheel', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { M = null; }, { passive: true }); });
})();

/* Siljitgich (06.11.2026): o'ng chetda ushlab suriladigan tutqich + bo'lim/gap yozuvi + tepada o'qilgan qism chizig'i.
   Sahifa surilganda chiqadi, 1.5 s dan keyin yashirinadi. Matn: .ln (gap), Луғат: .g (so'z). */
(function () {
  if (window.__fs) return; window.__fs = 1;
  var d = document, st = d.createElement('style');
  st.textContent = '#fsbar{position:fixed;left:0;top:0;height:3px;width:0;background:var(--ac,#2f6fd6);z-index:60;pointer-events:none;transition:width .1s}' +
    /* 08.12.2026: yashirin tutqich bosishni o'zi olmaydi — ilgari ko'rinmas holda ham o'ng chetdagi tugmalarni (dars tepasidagi «?» ning o'ng yarmi) to'sardi */
    '#fsth{position:fixed;right:0;width:18px;height:52px;border-radius:9px 0 0 9px;background:var(--ac,#2f6fd6);z-index:61;opacity:0;transition:opacity .25s;touch-action:none;cursor:grab;pointer-events:none}' +
    '#fsth.on{opacity:.9;pointer-events:auto}#fsth::before{content:"";position:absolute;left:-14px;right:0;top:-10px;bottom:-10px}' +
    '#fsbub{position:fixed;right:30px;z-index:61;background:#222;color:#fff;font:500 14px/1.3 system-ui,sans-serif;padding:8px 12px;border-radius:10px;white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none}' +
    '#fsbub small{display:block;font-weight:400;font-size:11px;opacity:.75}#fsbub.on{opacity:1}';
  d.head.appendChild(st);
  var bar = d.createElement('div'), th = d.createElement('div'), bub = d.createElement('div');
  bar.id = 'fsbar'; th.id = 'fsth'; bub.id = 'fsbub';
  th.setAttribute('aria-label', 'Саҳифани суриш');
  d.body.appendChild(th); /* 06.11.2026: tepadagi chiziq olib tashlandi — yuklanish chizig'i bilan bir xil ko'rinardi */ d.body.appendChild(bub);
  var se = d.scrollingElement || d.documentElement, drag = false, hideT = null, off = 0;
  function pb() { var p = d.querySelector('.pbar'); return p && p.offsetParent !== null ? p.getBoundingClientRect().height : 0; }
  function track() { var top = 60, bot = innerHeight - pb() - 12; return [top, Math.max(top + 80, bot)]; }
  function max() { return Math.max(1, se.scrollHeight - innerHeight); }
  function label() {
    var tb = d.querySelector('.tabs button.on'), name = tb ? tb.textContent.trim() : '', sub = '';
    var pg = [].filter.call(d.querySelectorAll('#p1,#p2,#p3'), function (p) { return !p.classList.contains('hide'); })[0];
    var sel = pg && pg.id === 'p1' ? '#tx .ln' : pg && pg.id === 'p2' ? '#p2 .g' : null;
    if (sel) {
      var els = d.querySelectorAll(sel), mid = innerHeight * 0.35, k = -1;
      for (var i = 0; i < els.length; i++) { var r = els[i].getBoundingClientRect(); if (r.height > 0 && r.top <= mid) k = i; }
      if (k < 0) k = 0;
      sub = pg.id === 'p1' ? (k === 0 ? 'Сарлавҳа' : k + '-гап') : (k + 1) + '-сўз';
    }
    return (name ? name + (sub ? ' · ' + sub : '') : sub);
  }
  function upd() {
    var f = Math.min(1, Math.max(0, se.scrollTop / max())), t = track();
    var y = t[0] + f * (t[1] - t[0] - 52);
    th.style.top = y + 'px'; bub.style.top = (y + 4) + 'px';
    bub.innerHTML = (label() || '') + '<small>' + Math.round(f * 100) + '%</small>';
  }
  function show() {
    if (se.scrollHeight < innerHeight * 1.6) { th.classList.remove('on'); return; }
    th.classList.add('on'); clearTimeout(hideT);
    if (!drag) hideT = setTimeout(function () { th.classList.remove('on'); bub.classList.remove('on'); }, 1500);
  }
  addEventListener('scroll', function () { upd(); if (!drag) show(); }, { passive: true });
  addEventListener('resize', upd);
  th.addEventListener('pointerdown', function (e) {
    if (!th.classList.contains('on')) return;
    drag = true; th.setPointerCapture(e.pointerId); off = e.clientY - th.getBoundingClientRect().top;
    bub.classList.add('on'); clearTimeout(hideT); e.preventDefault();
  });
  th.addEventListener('pointermove', function (e) {
    if (!drag) return; var t = track(), y = e.clientY - off;
    var f = Math.min(1, Math.max(0, (y - t[0]) / (t[1] - t[0] - 52)));
    se.scrollTop = f * max(); upd();
  });
  function end() { if (!drag) return; drag = false; show(); setTimeout(function () { if (!drag) bub.classList.remove('on'); }, 600); }
  th.addEventListener('pointerup', end); th.addEventListener('pointercancel', end);
  upd();
})();

/* 06.11.2026: oxirgi gap pastdagi pleyer va tugmalar ostida qolmasin — .w pastki bo'shlig'i ular balandligiga qarab o'rnatiladi */
(function () {
  var w = document.querySelector('.w'); if (!w) return;
  function fix() {
    var top = innerHeight;
    [].forEach.call(document.querySelectorAll('body > *, .w *'), function (e) {
      var cs = getComputedStyle(e); if (!(cs.position === 'fixed' || (cs.position === 'sticky' && cs.bottom !== 'auto')) || cs.display === 'none' || e.id === 'fsth' || e.id === 'fsbub' || e.id === 'fsbar') return;
      var r = e.getBoundingClientRect(); if (r.height > 0 && r.height < innerHeight * 0.5 && r.bottom > innerHeight * 0.6 && r.top < top) top = r.top;
    });
    var need = Math.round(innerHeight - top + 32);
    if (need > 40) w.style.setProperty('padding-bottom', need + 'px', 'important');
  }
  addEventListener('resize', fix); addEventListener('load', fix); document.addEventListener('click', function () { setTimeout(fix, 300); });
  setTimeout(fix, 500); setTimeout(fix, 1500);
})();
/* So'z oynasi: holat yorlig'i («● раф қилинган») bosilsa — Наҳв жадвали (nahv.html#R:zamma) ochiladi (11.11.2026).
   14.11.2026 dan ruscha sahifada ham (jadval ruscha qatlam bilan; alomat ruscha matndan ham topiladi). */
document.addEventListener('click', function (e) {
  var s = e.target.closest && e.target.closest('#sb .hk span');
  if (!s) return;
  var c = (s.className.match(/(?:^|\s)c([RNJZ])(?:\s|$)/) || [])[1]; if (!c) return;
  var al = document.getElementById('sb').getAttribute('data-al');   /* 27.12.2026: aniq qator — tarkib3.js alH (oynadagi matndan topish «Аломати» yorlig'ida ishlamay qolgandi) */
  if (al && al.charAt(0) === c) { location.href = 'nahv.html#' + al; return; }
  var t = (document.querySelector('#sb .tk') || {}).textContent || '', g = '', m = t.match(/аломати[^,.;]*?(замма|фатҳа|касра|сукун)/);
  if (!m) m = t.match(/признак[^,.;]*?(дамма|фатха|касра|сукун)/);
  if (m) g = { 'замма': 'zamma', 'фатҳа': 'fatha', 'касра': 'kasra', 'сукун': 'sukun', 'дамма': 'zamma', 'фатха': 'fatha' }[m[1]];
  else if ((m = t.match(/(?:аломати|признак(?:\s+—)?)\s+([\u0648\u064A\u0627\u0646])(?![\u0600-\u06FF])/))) g = { '\u0648': 'vov', '\u064A': 'yo', '\u0627': 'alif', '\u0646': 'nun' }[m[1]];
  location.href = 'nahv.html#' + c + (g ? ':' + g : '');
});

/* --- «Билмайман» belgisi: darsning «Луғат» yorlig'ida (13.11.2026; hamma darslar; qoida — docs/texnik.md 15 «So'z bazasi») ---
   Belgi so'z bazasiga yoziladi (localStorage «soz»: b — bilmayman, k — bilaman); xaritadagi dars oxiri saralashida oldindan belgilangan turadi.
   Qator ↔ baza: sahifadagi VOC ning kitob raqami (kn) → data/lugat.json dagi id; dars raqami tg.js ning data-key («darsNN-holat») dan.
   Bazaga kirmaydigan so'zda (atoqli ot, takror yozuv) belgi chiqmaydi. lugat.json faqat «Луғат» ochilganda yuklanadi. */
(function () {
  var SN = /\/sinov-[^\/]*$/.test(location.pathname), KB = SN ? 'soz-sinov' : 'soz';
  var sc = document.querySelector('script[data-key]'), DN = sc ? +((sc.getAttribute('data-key') || '').match(/^dars(\d+)-holat$/) || [0, 0])[1] : 0;   /* faqat arab tili darslari (fiqh emas) */
  var ID = null, yuk = false, p2 = document.getElementById('p2');
  if (!DN || !p2 || typeof VOC === 'undefined') return;
  var BM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.2L5.5 21V4.5a1 1 0 0 1 1-1z"/></svg>';
  var css = document.createElement('style');
  css.textContent = '#p2 .g .bm{width:44px;height:44px;flex:none;margin:-6px -6px 0 -10px;padding:0;border:0;border-radius:12px;background:none;color:var(--mu);opacity:.45;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '#p2 .g .bm svg{width:22px;height:22px}#p2 .g .bm[aria-pressed="true"]{color:#b3261e;opacity:1}#p2 .g .bm[aria-pressed="true"] svg{fill:currentColor}' +
    '#p2 .lgh{display:flex;align-items:baseline;justify-content:space-between;margin:14px 4px 4px 0;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--mu)}#p2 .lgh b{color:var(--tx);font-weight:600}' +
    '#p2 .lgo{margin:14px 0 24px}#p2 .lgo-t{display:flex;align-items:center;gap:10px;width:100%;padding:14px 16px;border:0;border-radius:14px;background:color-mix(in srgb,var(--mu) 9%,transparent);color:var(--tx);font:inherit;font-size:15.5px;text-align:left;cursor:pointer}' +
    '#p2 .lgo-t i{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:rgba(19,134,90,.14);color:#13865a;font-size:13px;font-style:normal;font-weight:700}' +
    '#p2 .lgo-t b{margin-left:auto;font-weight:400;color:var(--mu)}#p2 .lgo-t svg{width:18px;height:18px;color:var(--mu);transition:transform .2s}#p2 .lgo.och .lgo-t svg{transform:rotate(180deg)}' +
    '#p2 .lgo:not(.och):not(.qd) .lgo-l{display:none}#p2 .lgo-l .g{opacity:.6!important;animation:none!important}#p2 .lgo-l .g .exs{display:none}#p2 .lgo.qd .lgo-l .g .exs{display:block}' +
    '#p2 .lg-ym{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:8px;font-size:12px;font-style:normal;font-weight:600;color:#1565c0;background:rgba(21,101,192,.10);vertical-align:2px}';
  document.head.appendChild(css);
  function ol() { var W; try { W = JSON.parse(localStorage.getItem(KB) || '{}') || {}; } catch (e) { W = {}; } W.v = 1; W.b = W.b || {}; W.k = W.k || {}; W.s = W.s || {}; return W; }
  /* 22.11.2026 (foydalanuvchi: «har bitta darsda hamma lug'at bo'limida bo'ladi»; dizayn — A variant, Claude tanladi): darsda eski so'z ham bor —
     `ay` (aynan shu ma'noli yozuv) belgisi va holati o'sha yozuvniki; `asl` + `ay`siz — yangi ma'no (o'z kartasi).
     O'quvchi biladigan so'zlar (takror jurnali: turli kunlarda 3 marta to'g'ri, yoki «биламан» deb belgilangan) pastda yopiq «Аввал ўрганилган (N)»da;
     tepada «Ўрганиладиган сўзлар». Belgi qaytarib olinsa — faqat «билмайман» o'chadi (oldin «биламан» bo'lardi — guruh almashib ketmasin). */
  var BY = null, KJ = SN ? 'takror-sinov-j' : 'takror-j', OCH = false;
  function qmi(r) { return r && !r.tk && r.asl && !r.ay && r.tur !== 'atoqli'; }   /* keyingi ma'no — o'z kartasi bor */
  function nishon(r) { var t = r && (r.ay ? BY[r.ay] : r); return t && (t.tk || qmi(t)) ? t.id : 0; }
  function bilgan() {                                  /* takror.html sozlar() bilan bir xil: d ≥ 3 kun — биламан */
    var j = [], K = {}, tz = new Date().getTimezoneOffset();
    try { j = (JSON.parse(localStorage.getItem(KJ) || '{}').j) || []; } catch (e) {}
    j.slice().sort(function (a, b) { return a[1] - b[1]; }).forEach(function (e) {
      var m = /^w(\d+)[auos]$/.exec(e[0]); if (!m) return;
      var x = K[m[1]] = K[m[1]] || { d: 0, k: null };
      if (e[2] === 1) { x.d = 0; x.k = null; return; }
      var kn = Math.floor((e[1] - tz * 60000) / 864e5); if (kn !== x.k) { x.k = kn; x.d++; }
    });
    var W = ol(), a = W.a || {};
    return function (id) { return !!id && !W.b[id] && ((K[id] && K[id].d >= 3) || a[id] || W.k[id]); };   /* 23.11.2026: «Билмайман» belgisi ustun (мустаҳкам so'zni ham qaytaradi) */
  }
  function chiz() {
    if (!ID) return;
    var W = ol();
    [].forEach.call(p2.querySelectorAll('.g'), function (g, i) {
      if (g.getAttribute('data-vi') == null) g.setAttribute('data-vi', i);
      var q = VOC[+g.getAttribute('data-vi')], id = q && nishon(ID[q[0]]), hd = g.querySelector('.hd'), b = hd && hd.querySelector('.bm');
      if (!id || !hd) return;
      if (!b) {
        b = document.createElement('button');
        b.className = 'bm'; b.type = 'button'; b.setAttribute('aria-label', '«Билмайман» деб белгилаш'); b.innerHTML = BM;
        b.onclick = function (e) {
          e.stopPropagation();
          var W = ol();
          if (W.b[id]) delete W.b[id]; else { W.b[id] = Date.now(); delete W.k[id]; }   /* qiymat — bosilgan vaqt (takror.js: shundan keyin «билмайман»); eski W.a qoladi — qaytarib olinsa oldingi pog'onasiga (takror.html wOl, 31.12.2026) */
          W.t = Date.now();
          try { localStorage.setItem(KB, JSON.stringify(W)); } catch (x) {}
          b.setAttribute('aria-pressed', W.b[id] ? 'true' : 'false');
        };
        hd.appendChild(b);
      }
      b.setAttribute('aria-pressed', W.b[id] ? 'true' : 'false');
    });
    setTimeout(guruhla, 0);                            /* qatorlar ko'rinishi (tuz) qurilgandan keyin */
  }
  function guruhla() {
    if (!ID) return;
    var bil = bilgan(), yuq = [], eski = [];
    [].forEach.call(p2.querySelectorAll('.g[data-vi]'), function (g) {
      var r = ID[(VOC[+g.getAttribute('data-vi')] || [])[0]], id = nishon(r), ym = g.querySelector('.lg-ym');
      if (bil(id)) eski.push(g); else yuq.push(g);
      var yangi = qmi(r) && bil(r.asl);                /* so'zni biladi, bu ma'nosi yangi */
      if (yangi && !ym) { var d = g.querySelector('.mn > div:not(.vno):not(.la-y)'); if (d) d.insertAdjacentHTML('beforeend', ' <i class="lg-ym">янги маъно</i>'); }
      else if (!yangi && ym) ym.parentNode.removeChild(ym);
    });
    var vi = function (a, b) { return a.getAttribute('data-vi') - b.getAttribute('data-vi'); };
    yuq.sort(vi); eski.sort(vi);
    var h = p2.querySelector('.lgh'), o = p2.querySelector('.lgo');
    if (!eski.length) {                                /* hali hech narsa o'rganilmagan — oddiy ro'yxat */
      if (h) h.parentNode.removeChild(h);
      yuq.forEach(function (g) { p2.appendChild(g); });
      if (o) o.parentNode.removeChild(o);
      return;
    }
    if (!h) { h = document.createElement('div'); h.className = 'lgh'; }
    h.innerHTML = yuq.length ? '<span>Ўрганиладиган сўзлар</span><b>' + yuq.length + '</b>' : '<span>Бу дарсдаги ҳамма сўзни биласиз</span><b>✓</b>';
    if (!o) {
      o = document.createElement('div'); o.className = 'lgo';
      o.innerHTML = '<button type="button" class="lgo-t" aria-expanded="false"><i aria-hidden="true">✓</i><span>Аввал ўрганилган</span><b></b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="lgo-l"></div>';
      o.querySelector('.lgo-t').onclick = function () { OCH = !OCH; o.classList.toggle('och', OCH); this.setAttribute('aria-expanded', OCH ? 'true' : 'false'); };
    }
    o.classList.toggle('och', OCH);
    o.querySelector('.lgo-t b').textContent = eski.length;
    p2.appendChild(h);
    yuq.forEach(function (g) { p2.appendChild(g); });
    p2.appendChild(o);
    var l = o.querySelector('.lgo-l');
    eski.forEach(function (g) { l.appendChild(g); });
    var inp = p2.querySelector('.lq input');           /* qidiruvda yopiq bo'lim ham ko'rinadi */
    if (inp && !inp._lg) { inp._lg = 1; inp.addEventListener('input', function () { var c = p2.querySelector('.lgo'); if (c) c.classList.toggle('qd', !!inp.value.trim()); }); }
    if (inp) o.classList.toggle('qd', !!inp.value.trim());
  }
  function yukla() {
    if (yuk) { chiz(); return; }
    yuk = true;
    fetch(SN ? 'sinov-lugat.json' : 'data/lugat.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      ID = {}; BY = {};
      j.s.forEach(function (r) { BY[r.id] = r; if (r.d === DN) ID[r.kn] = r; });
      chiz();
    }).catch(function () { yuk = false; });
  }
  /* «Дарс луғати» кўрсатмаси (30.11.2026; фойдаланувчи: ҳар бўлимга ⓘ ва ўз овозли кўрсатмаси — 6 та жойнинг тўртинчиси; матн кўрсатилгач → «Qil»):
     қидирув қаторининг ўнг четида ⓘ — qollanma.js «dlug» мавзуси пастдан чиқадиган ойнада; «Луғат» ёрлиғи биринчи марта очилганда бир марта
     ўзи очилади (кириш коди / кириш ойнаси очиқ бўлса — улар ёпилгач), кейин ⓘ билан. «dlug-qol»: йўқ — очилмаган, '1' — очилган,
     '2' — охиригача кўрилган (сариқ нуқта йўқолади; аккаунтга ҳам — tg.js/baza.js GEN, бирлаштиришда каттаси). docs/texnik/20-yoriqnoma.md */
  var DQ = 'dlug-qol', lqb = p2.querySelector('.lq .lqb');
  function dqL() { try { return localStorage.getItem(DQ); } catch (e) { return '2'; } }
  function dqS(v) { try { localStorage.setItem(DQ, v); } catch (e) {} }
  function dqOch() {
    if (dqL() !== '2') dqS('1');
    if (!window.TIL && document.documentElement.lang === 'ru') window.TIL = 'ru';   /* ruscha dars sahifasi (ruN.html) — ruscha mavzu va rasmlar */
    var o = { varaq: true, tugadi: function () { dqS('2'); var n = p2.querySelector('.lqi i'); if (n) n.parentNode.removeChild(n); } };
    if (window.Qollanma) { window.Qollanma.och('dlug', o); return; }
    var s = document.createElement('script'); s.src = 'qollanma.js'; s.onload = function () { window.Qollanma.och('dlug', o); }; document.head.appendChild(s);
  }
  if (lqb) {
    var ib = document.createElement('button');
    ib.type = 'button'; ib.className = 'lqi'; ib.setAttribute('aria-label', 'Қандай ишлатилади — кўрсатма');
    ib.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.7" r=".7" fill="currentColor"/></svg>' + (dqL() !== '2' ? '<i></i>' : '');
    ib.addEventListener('click', function (e) { e.stopPropagation(); dqOch(); });
    lqb.parentNode.insertBefore(ib, lqb.nextSibling); lqb.parentNode.classList.add('lqr');
  }
  function dqBir(n) {
    if (dqL() || navigator.webdriver || !lqb) return;
    if (document.documentElement.classList.contains('kq-yopiq') || document.getElementById('kr-d')) { if (n < 430) setTimeout(function () { dqBir(n + 1); }, 700); return; }
    if (p2.classList.contains('hide') || document.querySelector('.qsl') || document.getElementById('vo')) return;   /* «Луғат» очиқ бўлсагина; бошқа кўрсатма устига эмас */
    dqOch();
  }
  var gl0 = window.gl, tab0 = window.tab;
  if (typeof gl0 === 'function') window.gl = function () { gl0.apply(this, arguments); chiz(); };
  if (typeof tab0 === 'function') window.tab = function (n) { tab0.apply(this, arguments); if (n == 2) { yukla(); setTimeout(function () { dqBir(0); }, 900); } };
  if (!p2.classList.contains('hide')) { yukla(); setTimeout(function () { dqBir(0); }, 900); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) chiz(); });
})();

/* --- Dars «Луғат» yorlig'ining ko'rinishi — A variant (14.11.2026, foydalanuvchi tanlovi; dizayn: https://claude.ai/artifact/HptYYYpetUFM84qJyrHYa1, «LgA»):
   har qatorda chap chetda «Билмайман» belgisi (bazaga kirmaydigan so'zda — bo'sh joy), ma'no chapda, arabcha o'ngda; «мؤ.» va «ج» shakllari
   arabcha ostida kichik yorliqlarda; misollar ostida och fonda (ma'no chapda, arabcha o'ngda). Dars sahifalariga tegilmaydi — gl() chizgandan keyin qayta tuziladi. */
(function () {
  var p2 = document.getElementById('p2');
  if (!p2 || typeof VOC === 'undefined') return;
  var RU = document.documentElement.lang === 'ru' || window.TIL === 'ru';
  var NOM = { 'مؤ.': RU ? 'жен.' : 'муаннас', 'ج': RU ? 'мн.ч.' : 'кўплиги' };
  var css = document.createElement('style');
  css.textContent =
    '#p2 .g.la{display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:14px 4px 20px 0;border-bottom:2px solid color-mix(in srgb,var(--mu) 30%,var(--bd))}' +
    '#p2 .g.la .hd,#p2 .g.la .hd.lg{display:flex;flex-direction:row;direction:ltr;align-items:flex-start;gap:8px}' +
    '#p2 .g.la .bm,#p2 .g.la .la-sp{order:0;width:44px;height:44px;flex:none;margin:-4px -4px 0 -8px}' +
    '#p2 .g.la .mn{order:1;flex:1;min-width:34%;text-align:left;padding-top:6px;font-size:15.5px;line-height:1.5}' +
    '#p2 .g.la .vno{display:inline;margin-right:5px;font-size:12px}#p2 .g.la .vno+div{display:inline}' +
    '#p2 .g.la .la-w{order:2;display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:0;max-width:62%}' +
    '#p2 .g.la .la-w .vw{display:block;max-width:100%;white-space:normal;text-align:right;font-size:27px;line-height:1.55;overflow:visible}' +
    '#p2 .g.la .la-f{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px}' +
    '#p2 .g.la .la-c{display:inline-flex;align-items:center;gap:6px;padding:2px 10px;border-radius:10px;background:color-mix(in srgb,var(--mu) 11%,transparent);font-size:12.5px;color:var(--mu)}' +
    '#p2 .g.la .la-c bdi{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:19px;line-height:1.5;color:var(--tx)}' +
    /* 27.11.2026 (foydalanuvchi: «so'zning o'zi, tarjimasi alohida, matndagisi bilan matndagi tarjimasi alohida — qorishib ketmasin»; docs/qoidalar/lugat.md):
       misol chiziq ostida, «МАТНДА» sarlavhali qutida; arabcha doim tepada, tarjima ostida; bitta misol
       29.11.2026 SINOV (foydalanuvchi: «oq fon emas … to'qroq jigarrang», «e'tibor so'z va ma'nosida bo'lishi kerak», «boshqa so'zga o'tadigan chiziq ajralib tursin»):
       misol qutisi och-jigarrang (oq emas), «МАТНДА» ustidagi chiziq yo'q, so'zlar orasida qalinroq chiziq */
    '#p2 .g.la .exs{margin:6px 0 0 40px;padding-top:4px}' +
    '#p2 .g.la .la-mt{font-size:11px;letter-spacing:.08em;font-weight:600;color:var(--mu);margin:0 0 6px 2px}' +
    '#p2 .g.la .eb{display:block;padding:8px 12px;border-radius:12px;background:color-mix(in srgb,var(--bd) 70%,var(--bg));border:0}#p2 .g.la .eb.la-yo{display:none}' +
    '#p2 .g.la .eb .ar2{font-size:21px;line-height:1.6;text-align:right}#p2 .g.la .eb .ex{margin:2px 0 0;font-size:14px}' +
    /* jar harfi (27.11.2026): tepadagi «(فِي ..)», ma'nodagi «(...да)», misolda harf va o'zbekcha qo'shimcha — bitta to'q sariq rangda */
    '#p2 .g.la{--jr:#c0570f}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #p2 .g.la{--jr:#f2a35e}}:root[data-theme="dark"] #p2 .g.la{--jr:#f2a35e}' +
    '#p2 .g.la .la-p.jr,#p2 .g.la .la-ju{color:var(--jr)}' +
    '#p2 .g.la .la-jr{color:var(--jr);background:color-mix(in srgb,var(--jr) 15%,transparent);border-radius:3px;font-size:inherit}' +
    '#p2 .g.la .mn .la-hx{font-weight:400;font-size:15px;color:var(--mu)}#p2 .g.la .la-hmt{display:inline-block;margin-left:6px;padding:0 8px;border-radius:9px;font-size:11.5px;font-weight:600;line-height:1.6;vertical-align:2px;white-space:nowrap;color:#13865a;background:color-mix(in srgb,#13865a 13%,transparent)}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #p2 .g.la .la-hmt{color:#7fd4ad}}:root[data-theme="dark"] #p2 .g.la .la-hmt{color:#7fd4ad}' +
    '#p2 .g.la .la-jm{color:var(--mu);font-size:.85em;margin:0 .35em}' +   /* «ج», «مؤ.» — kichik kulrang: birlik va jam ajralib tursin (27.11.2026) */
    '#p2 .g.la:has(.bm[aria-pressed="true"]){background:rgba(179,38,30,.045);border-radius:14px}' +
    '#p2 .g.la .la-y{font-size:13.5px;line-height:1.45;color:var(--mu);margin-top:3px}' +
    '#p2 .g.la .la-q{margin-left:40px;font-size:12px;color:#9a6a12}#p2 .g.la .la-q::before{content:"\\270E  "}' +
    /* 19.11.2026 (foydalanuvchi): ko'plik/muannas «ج»/«مؤ.» dan keyin so'z yonida; uzun so'z ustida, ma'no tagida; tepasi belgisiz; faqat misolda ma'noda yozilgan qism yashil */
    '#p2 .g.la .la-j{font-size:.75em;white-space:nowrap}#p2 .g.la .la-p{font-size:.75em;white-space:nowrap;unicode-bidi:isolate}#p2 .g.la .la-im{color:var(--mu);font-family:inherit;margin:0 .35em}' +
    '#p2 .g.la .la-g{color:var(--em1,#13865a);background:color-mix(in srgb,var(--em1,#13865a) 14%,transparent);border-radius:3px}' +
    '#p2 .g.la .la-g{font-size:inherit}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #p2 .g.la .la-g{color:#7fd4ad}}:root[data-theme="dark"] #p2 .g.la .la-g{color:#7fd4ad}' +   /* tungi rejimda yashil o'qilsin (27.11.2026) */   /* sahifadagi «.g span:last-child{15px}» ga tushmasin */
    '#p2 .g.la .mn{font-size:17px;font-weight:500}#p2 .g.la .mn .vno,#p2 .g.la .mn .la-y{font-weight:400}#p2 .g.la .mn .la-y{font-size:13.5px}' +
    '#p2 .g.la .la-n{color:var(--mu);font-weight:400;margin-right:5px}' +   /* ma'no raqami oddiy kulrang (foydalanuvchi: rangli doiracha shart emas) */
    '#p2 .g.la .la-kc{display:inline-block;font-size:11.5px;line-height:1.5;font-weight:600;color:var(--mu);background:color-mix(in srgb,var(--mu) 11%,transparent);border-radius:999px;padding:0 7px;margin-right:6px;vertical-align:2px}' +   /* ko'chma ma'no yorlig'i «кўч.» (07.12.2026, lugat.md 3b) */
    '#p2 .g.la .mn .vno{display:none}' +                                     /* so'z tartib raqami ko'rsatilmaydi — ma'no raqami bilan aralashmasin */
    '#p2 .g.la .la-yi{display:inline-block;margin:3px 12px 0 0}' +   /* asosiy ma'no kattaroq */
    '#p2 .g.la .hd.st{flex-wrap:wrap}#p2 .g.la .hd.st .la-w{flex:1 1 0;max-width:none}#p2 .g.la .hd.st .mn{order:3;flex:1 0 100%;padding:0 0 0 40px}';
  document.head.appendChild(css);
  /* Kitob lug'ati kelmagan darsda Claude qoralamasi (19.11.2026, foydalanuvchi: «B variant»; docs/texnik.md 14): VOC[i][4] —
     y: muhim boshqa ma'no (kulrang «яна:»), q: qoralama (belgisi faqat ko'rish/sinov sahifasida). */
  var KOR = !!window.KORISH || /\/sinov-[^\/]*$/.test(location.pathname);
  function tuz() {
    var hamma = [].slice.call(p2.querySelectorAll('.g'));
    [].forEach.call(p2.querySelectorAll('.g:not(.la)'), function (g) {
      var hd = g.querySelector('.hd'), ar = hd && hd.querySelector('.ar.vw'), mn = hd && hd.querySelector('.mn');
      if (!ar || !mn) return;
      var e = (VOC[hamma.indexOf(g)] || [])[4];
      /* ma'nolar raqamli (foydalanuvchi, 19.11.2026): «1.» «2.» oddiy kulrang; matndagi ma'no(lar) katta; boshqa ma'nolar (e.y, «;» bilan) —
         tagida kichik kulrang, raqam davom etadi; jami bitta ma'no bo'lsa — raqamsiz */
      var md = [].filter.call(mn.children, function (d) { return !d.classList.contains('vno'); }),
        yy = e && e.y ? e.y.split(/;\s*/) : [], k = 0, ko = md.length + yy.length > 1;
      var jr = /\((?!\u0647\u064F)[^()]*\.\.\)\s*$/.test(ar.textContent);   /* jar harfli yozuv — ma'nodagi «(...га)» ham to'q sariq */
      if (jr) md.forEach(function (d) { d.innerHTML = d.innerHTML.replace(/\((\.\.\.[^()]*)\)/g, '<span class="la-ju">($1)</span>'); });
      if (e && e.hm != null && md.length > 1) md.forEach(function (d, i) {   /* bog'lovchi harf (27.11.2026): asosiy ma'nolar, shu darsdagisi ajratilgan */
        d.classList.add(i === e.hm ? 'la-hm' : 'la-hx');
        if (i === e.hm) d.insertAdjacentHTML('beforeend', ' <span class="la-hmt">шу дарсда</span>');
      });
      if (ko) md.forEach(function (d) { d.innerHTML = '<span class="la-n">' + (++k) + '.</span>' + d.innerHTML.replace(/^\s*\d+\.\s*/, '').replace(/;\s*$/, ''); });
      /* 07.12.2026 (foydalanuvchi: «ko'chma ma'noda keltirilgan bo'lsa — ko'chmaligini bildirib yozib ketish kerak»; lugat.md 3b): so'zning o'z ma'nosi
         birinchi, matndagi ko'chma ma'no tagida xuddi shunday kattalikda — ma'lumotda «кўч. …», ekranda kichik kulrang «кўч.» yorlig'i */
      md.forEach(function (d) { d.innerHTML = d.innerHTML.replace(/^((?:<span class="la-n">[^<]*<\/span>)?)\s*кўч\.\s*/, '$1<span class="la-kc">кўч.</span>'); });
      if (yy.length) mn.insertAdjacentHTML('beforeend', '<div class="la-y">' + yy.map(function (x) { return '<span class="la-yi">' + (ko ? '<span class="la-n">' + (++k) + '.</span>' : '') + x + '</span>'; }).join('') + '</div>');
      if (e && e.q && KOR) g.insertAdjacentHTML('beforeend', '<div class="la-q">қоралама</div>');
      var qs = ar.innerHTML.split(/\s+(مؤ\.|ج)\s+/), w = document.createElement('div'), f = '';
      w.className = 'la-w';
      for (var i = 1; i + 1 < qs.length; i += 2) f += ' <span class="la-j"><span class="la-jm">' + qs[i] + '</span>' + qs[i + 1] + '</span>';
      ar.innerHTML = bosh(qs[0]) + (e && e.mq ? ' <span class="la-j la-mq"><span class="la-jm">(مؤ.)</span></span>' : '') + f;   /* 26.11.2026 (foydalanuvchi): «ة»siz muannas ot — so'z yonida «(مؤ.)» (VOC 5-qismi "mq") */
      hd.insertBefore(w, ar); w.appendChild(ar);
      var q = VOC[hamma.indexOf(g)] || [];
      var ebs = [].slice.call(g.querySelectorAll('.eb')), bir = null;
      if (ebs.length) {                                /* bitta misol (27.11.2026): dars matnidagisi (jar belgilisi oldin) → jar belgilisi → birinchisi */
        /* 29.11.2026 (lugat.md 4): tahlil qilingan (yashil belgili) misol ustun — kitob misollari orasida so'zning o'zi yo'q gap chiqib qolmasin
           (11 جَمِيلَةٌ, 14 تَمَامٌ, 70 قَدْ … da dialogning boshqa gapi ko'rinardi) */
        var bel = function (e) { return /\{(?!\^)/.test(e.textContent); }, eb2 = ebs.filter(bel).length ? ebs.filter(bel) : ebs;
        var jrb = function (e) { return /\{\^/.test(e.textContent); }, mt = eb2.filter(matnda);
        bir = mt.filter(jrb)[0] || mt[0] || eb2.filter(jrb)[0] || eb2[0];
        ebs.forEach(function (e) { if (e !== bir) e.classList.add('la-yo'); });
        var exs = g.querySelector('.exs');
        if (exs && !exs.querySelector('.la-mt')) exs.insertAdjacentHTML('afterbegin', '<div class="la-mt">' + (matnda(bir) ? 'МАТНДА' : 'МИСОЛ') + '</div>');
      }
      ebs.forEach(function (eb) {
        var a2 = eb.querySelector('.ar2');               /* belgisiz (kitob) misolda so'z o'zi topiladi; «{^…}» (jar harfi) bunga xalal bermaydi */
        if (!/\{(?!\^)|\[/.test(eb.textContent) && a2 && q[1]) a2.innerHTML = topib(a2.innerHTML, q[1]);
        [].forEach.call(eb.children, function (d) { if (/[{\[]/.test(d.textContent)) d.innerHTML = belgi(d.innerHTML); });
      });
      if (!hd.querySelector('.bm')) { var sp = document.createElement('span'); sp.className = 'la-sp'; hd.insertBefore(sp, hd.firstChild); }
      g.classList.add('la');
    });
    [].forEach.call(p2.querySelectorAll('.g.la .hd .bm'), function (b) {   /* belgi (keyin qo'shilgan) — bo'sh joy o'rniga, chap chetga */
      var hd = b.parentNode, sp = hd.querySelector('.la-sp'); if (sp) hd.removeChild(sp);
      if (hd.firstChild !== b) hd.insertBefore(b, hd.firstChild);
    });
  }
  function bosh(h) {                                   /* «(إِلَى ..)», «(هُ هُ)» — qavs kichik, bir butun (qatorga bo'linmaydi — 22.11.2026); jar harfi — to'q sariq (27.11.2026) */
    return h.replace(/\((\u0647\u064F[^()]*|[^()]*?\.{2,3})\)/g, function (m, x) {
      if (/^\u0647\u064F\s+\u0647\u064F$/.test(x)) return '<span class="la-p la-im">' + (RU ? 'два маф\'уля' : 'икки мафъулли') + '</span>';   /* 28.11.2026 (foydalanuvchi): «(هُ هُ)» o'rniga yozuv — docs/qoidalar/lugat.md 2 */
      return '<span class="la-p' + (/^\u0647\u064F/.test(x) ? '' : ' jr') + '">(' + x + ')</span>';
    });   /* 19.11.2026: tepasi kitobdagidek belgisiz (foydalanuvchi) */
  }
  var MATN = null;
  function matnda(eb) {                                /* misol dars matnidanmi: hamma so'zi matnning bitta qatorida (qisqartirilgan gap ham) */
    if (MATN === null) MATN = (window.D || []).map(function (r) { return ' ' + String(r && r[1] || '').split('/').map(function (x) { return yl(x.split('|')[0].replace(/~/g, ' ')); }).join(' ') + ' '; });
    var a = eb && eb.querySelector('.ar2'), t = a ? a.textContent.split(/[\s\u2013\u2014-]+/).map(yl).filter(Boolean) : [];
    return t.length > 0 && MATN.some(function (q) { return t.every(function (w) { return q.indexOf(' ' + w + ' ') >= 0 || q.indexOf(' \u0648' + w + ' ') >= 0 || q.indexOf(' \u0641' + w + ' ') >= 0; }); });   /* و / ف oldi qo'shimchasi bilan ham */
  }
  function belgi(h) { return h.replace(/\{\^([^{}]*)\}/g, '<span class="la-jr">$1</span>').replace(/\{([^{}]*)\}/g, '<span class="la-g">$1</span>').replace(/\[([^\[\]]*)\]/g, '$1'); }   /* […] — eski belgi, endi ko'rsatilmaydi */
  function yl(x) { return String(x || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/\u0629/g, '\u062A').replace(/\u0649/g, '\u064A').replace(/[^\u0621-\u064A]/g, ''); }
  function topib(h, yoz) {                             /* belgisiz (kitob) misolda so'zni o'zi topib yashil qiladi; topilmasa — tegilmaydi */
    var F = yoz.replace(/\((?:[^()]*\.\.|\u0647\u064F[^()]*)\)/g, ' ').split(/\s+(?:–|ج|مؤ\.)\s+|،|\(|\)/).map(yl).map(function (f) { return f.replace(/^\u0627\u0644(?=..)/, ''); }).filter(function (f) { return f.length > 1; });
    if (!F.length) return h;
    var tt = h.split(/(\s+)/), ok = false;
    for (var i = 0; i < tt.length && !ok; i += 2) {
      var t = yl(tt[i]); if (!t) continue;
      var c = [t], m = t.replace(/^[\u0648\u0641]/, '');
      [t, m].forEach(function (x) { c.push(x); [/^\u0628?\u0627\u0644/, /^\u0644\u0644/, /^\u0643\u0627\u0644/, /^[\u0628\u0644\u0643\u0633]/].forEach(function (r) { if (r.test(x)) c.push(x.replace(r, '')); }); });
      ok = F.some(function (f) {
        return c.some(function (x) {
          return x === f || (f.length > 2 && x.indexOf(f) === 0) || (f.length > 2 && f.charAt(0) === '\u064A' && x.length > 2 && x.slice(1).indexOf(f.slice(1)) === 0);
        });
      });
      if (ok) tt[i] = '<span class="la-g">' + tt[i] + '</span>';
    }
    return tt.join('');
  }
  function olch() {                                    /* arabchasi yarimdan keng yoki ikki qator — ustida, ma'no tagida to'liq enda */
    [].forEach.call(p2.querySelectorAll('.g.la .hd'), function (hd) {
      var w = hd.querySelector('.la-w'), a = w && w.querySelector('.vw'); if (!a || !hd.clientWidth) return;
      hd.classList.remove('st');
      var lh = parseFloat(getComputedStyle(a).lineHeight) || 40;
      if (w.offsetWidth > (hd.clientWidth - 44) * 0.5 || a.offsetHeight > lh * 1.4) hd.classList.add('st');
    });
  }
  var gl1 = window.gl;
  if (typeof gl1 === 'function') window.gl = function () { gl1.apply(this, arguments); tuz(); olch(); };
  if (window.ResizeObserver) new ResizeObserver(function () { olch(); }).observe(p2);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(olch);
  new MutationObserver(function () { if (p2.querySelector('.g:not(.la)') || p2.querySelector('.hd > .bm:not(:first-child)')) { tuz(); olch(); } }).observe(p2, { childList: true, subtree: true });
  tuz(); olch();
})();

/* --- «Белгиланганларни ёдлаш» — dars «Луғат»ida belgilangan so'zlarni yodlash (06.12.2026; foydalanuvchi: «lug'at bo'limida bilmagan so'zlar
   belgilanadi … o'shalar ustida lug'at bo'limi ichida o'zi o'rganib yodlab qolish uchun bitta mashq» → «O'zing o'ylab qil»;
   docs/texnik/15-yol-soz-bazasi.md «Белгиланганларни ёдлаш»). Qidiruv ostida tugma — kamida bitta «Билмайман» belgisi bo'lsa (sanog'i belgi bilan
   birga o'zgaradi; qidiruvda yashirin). Ichida 2 bosqich: 1) Ёдлаш — ikki tomonli karta («Машқ» kartasidek: A — so'z va dars gapi arabcha,
   B — ma'no va gap tarjimasi, har biri o'z joyida; karta bosilsa aylanadi, yana bosilsa qaytadi), «Билмадим» — so'z 3 kartadan keyin qaytadi,
   «Билдим» — chiqadi; 2) Текширув — «Маъноси?», 4 variant (qolganlari shu dars lug'atidan, fe'lga — avval fe'l ma'nolari), xato — oxirida qayta.
   Hech narsa yozilmaydi: belgi, daraja, jurnal, ball o'zgarmaydi (daraja faqat «Машқ»da turli kunlarda o'zgaradi; ball yo'q — belgi qo'yib-olib
   ball yig'ilmasin). Ma'lumot ro'yxat qatorlaridan (yuqoridagi A ko'rinish) — ekrandagidek; ruschada ru.js o'giradi (src/ru/lugat-umumiy.txt).
   Telefon «орқага» — tg.js OYNA «#lyd». */
(function () {
  var p2 = document.getElementById('p2'), sc = document.querySelector('script[data-key]');
  if (!p2 || typeof VOC === 'undefined' || !window.MutationObserver || !sc || !/^dars\d+-holat$/.test(sc.getAttribute('data-key') || '')) return;
  var BM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.2L5.5 21V4.5a1 1 0 0 1 1-1z" fill="currentColor" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  var AR = 'font-family:"DarsNaskh","Noto Naskh Arabic","Geeza Pro","Traditional Arabic",serif;direction:rtl;';
  var css = document.createElement('style');
  css.textContent =
    ':root{--lyr:#b3261e;--lyg:#13865a;--lyj:#c0570f}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--lyr:#f0a39b;--lyg:#7fd4ad;--lyj:#f2a35e}}:root[data-theme="dark"]{--lyr:#f0a39b;--lyg:#7fd4ad;--lyj:#f2a35e}' +
    '#p2 .ly0{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:12px 0 6px;padding:12px 12px 12px 14px;border:1px solid color-mix(in srgb,var(--lyr) 24%,var(--bd));border-radius:16px;background:color-mix(in srgb,var(--lyr) 6%,var(--cd));color:var(--tx);font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#p2 .ly0[hidden],#p2 .lq.on~.ly0{display:none}' +
    '#p2 .ly0i{width:40px;height:40px;flex:none;border-radius:12px;background:color-mix(in srgb,var(--lyr) 13%,transparent);color:var(--lyr);display:flex;align-items:center;justify-content:center}#p2 .ly0i svg{width:20px;height:20px}' +
    '#p2 .ly0t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#p2 .ly0t b{font-size:16px;font-weight:600}#p2 .ly0t small{font-size:13.5px;color:var(--mu)}' +
    '#p2 .ly0>svg{width:20px;height:20px;flex:none;color:var(--mu)}' +
    'html.ly-on,html.ly-on body{overflow:hidden}' +
    '#lyd{position:fixed;inset:0;z-index:10000;display:flex;justify-content:center;background:var(--bg);color:var(--tx);overscroll-behavior:contain}' +
    '#lyd .ly-in{display:flex;flex-direction:column;width:100%;max-width:560px;height:100%;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 6px) 16px calc(env(safe-area-inset-bottom,0px) + 14px)}' +
    '#lyd .ly-h{display:flex;align-items:center;gap:8px;min-height:50px}' +
    '#lyd .ly-x{width:44px;height:44px;margin-left:-10px;padding:0;border:0;border-radius:12px;background:none;color:var(--mu);display:flex;align-items:center;justify-content:center;cursor:pointer}#lyd .ly-x svg{width:22px;height:22px}' +
    '#lyd .ly-t{flex:1;min-width:0;font-size:15px;font-weight:600}#lyd .ly-n{font-size:15px;font-weight:600;color:var(--mu);font-variant-numeric:tabular-nums}' +
    '#lyd .ly-bar{height:6px;margin:2px 0 14px;border-radius:3px;background:color-mix(in srgb,var(--mu) 16%,transparent);overflow:hidden}#lyd .ly-bar i{display:block;height:100%;width:0;border-radius:3px;background:var(--ac);transition:width .3s}' +
    '#lyd .ly-b{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto}' +
    '#lyd .ly-k{flex:1 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:260px;box-sizing:border-box;padding:22px 18px;border:1px solid var(--bd);border-radius:22px;background:var(--cd);text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}' +
    '#lyd .ly-k.ly-ts{flex:0 0 auto;min-height:0;padding:16px 16px 18px;cursor:default}' +
    '#lyd .ly-2{display:grid;width:100%;align-items:center}#lyd .ly-2>div{grid-area:1/1;min-width:0}' +
    '#lyd .ly-k.sa .ly-vb,#lyd .ly-k.sb .ly-va{visibility:hidden}' +
    '#lyd .ly-q{margin-bottom:6px;font-size:18px;font-weight:700}' +
    '#lyd .ly-w{' + AR + 'font-size:40px;line-height:1.6}#lyd .ly-ts .ly-w{font-size:34px}' +
    '#lyd .ly-m{font-size:24px;line-height:1.35;font-weight:700;color:var(--ac)}#lyd .ly-m div+div{margin-top:6px}' +
    '#lyd .ly-gx{margin-top:22px;padding:0 4px;box-sizing:border-box}#lyd .ly-ts .ly-gx{margin-top:14px}' +
    '#lyd .ly-gx::before{content:"";display:block;width:44px;height:2px;margin:0 auto 14px;border-radius:1px;background:currentColor;opacity:.14}' +
    '#lyd .ly-gp{' + AR + 'font-size:23px;line-height:1.85}#lyd .ly-ts .ly-gp{font-size:21px}' +
    '#lyd .ly-gt{font-size:16px;line-height:1.5}#lyd .ly-tr{display:none;margin-top:8px;padding-top:8px;border-top:1px solid var(--bd);font-size:15px;line-height:1.5}#lyd .ly-k.och .ly-tr{display:block}' +
    '#lyd .la-g{color:var(--ac);background:var(--tint,rgba(15,122,79,.1));border-radius:5px;padding:0 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
    '#lyd .la-jr,#lyd .la-ju,#lyd .la-p.jr{color:var(--lyj)}#lyd .la-j,#lyd .la-p{font-size:.7em;white-space:nowrap}#lyd .la-jm,#lyd .la-im{margin:0 .35em;font-size:.85em;color:var(--mu)}#lyd .la-im{font-family:inherit}' +
    '#lyd .ly-v{display:flex;flex-direction:column;gap:10px;margin-top:14px}' +
    '#lyd .ly-o{min-height:52px;padding:12px 16px;border:1px solid var(--bd);border-radius:14px;background:var(--cd);color:var(--tx);font:inherit;font-size:16px;line-height:1.35;text-align:left;cursor:pointer}' +
    '#lyd .ly-o.to{border-color:var(--lyg);background:color-mix(in srgb,var(--lyg) 13%,var(--cd))}#lyd .ly-o.xa{border-color:var(--lyr);background:color-mix(in srgb,var(--lyr) 11%,var(--cd))}#lyd .ly-v.bit .ly-o{pointer-events:none}' +
    '#lyd .ly-f{display:flex;gap:10px;padding-top:14px}#lyd .ly-f:empty{display:none}' +
    '#lyd .ly-bt{flex:1;min-height:52px;padding:0 12px;border:1px solid var(--bd);border-radius:14px;background:var(--cd);color:var(--tx);font:inherit;font-size:16px;font-weight:600;cursor:pointer}' +
    '#lyd .ly-bt.ly-ha{border-color:var(--ac);background:var(--ac);color:var(--bg)}' +
    '#lyd .ly-end{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px 8px;text-align:center}' +
    '#lyd .ly-ok{width:72px;height:72px;border-radius:50%;background:color-mix(in srgb,var(--lyg) 15%,transparent);color:var(--lyg);display:flex;align-items:center;justify-content:center}#lyd .ly-ok svg{width:36px;height:36px}' +
    '#lyd .ly-end h3{margin:6px 0 0;font-size:22px}#lyd .ly-end p{max-width:340px;margin:0;font-size:15px;line-height:1.5;color:var(--mu)}';
  document.head.appendChild(css);

  function aralash(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tozala(el) {                                /* ma'no raqami, «янги маъно», «шу дарсда», qidiruv belgisi — kartaga kerak emas */
    [].forEach.call(el.querySelectorAll('.la-n,.lg-ym,.la-hmt,.vno'), function (x) { x.parentNode.removeChild(x); });
    [].forEach.call(el.querySelectorAll('mark'), function (m) { m.outerHTML = m.innerHTML; });
    return el;
  }
  function soz(g) {                                    /* ro'yxat qatoridan karta ma'lumoti (ekrandagidek) */
    var w = g.querySelector('.hd .vw'), mn = g.querySelector('.hd .mn');
    if (!w || !mn) return null;
    var md = [].filter.call(mn.children, function (d) { return !d.classList.contains('vno') && !d.classList.contains('la-y'); }),
      hm = md.filter(function (d) { return d.classList.contains('la-hm'); });
    if (hm.length) md = hm;                            /* bog'lovchi harf — shu darsdagi ma'nosi */
    var m = md.map(function (d) { return tozala(d.cloneNode(true)).innerHTML.trim(); }).filter(Boolean);
    if (!m.length) return null;
    var mt = md.map(function (d) { return tozala(d.cloneNode(true)).textContent.replace(/[⁣​]/g, '').replace(/\s+/g, ' ').trim(); }).join('; ');
    var eb = g.querySelector('.eb:not(.la-yo)'), a2 = eb && eb.querySelector('.ar2'), ex = eb && eb.querySelector('.ex');
    return { k: w.textContent + '|' + mt, w: w.innerHTML, a: /^\u0627?\u0644\u0644\u0647(\u0645)?$/.test(w.textContent.replace(/[^\u0621-\u064A]/g, '')), m: m, mt: mt, ga: a2 ? a2.innerHTML : '', gt: ex ? ex.innerHTML : '',
      f: /моқ(?![а-яёўқғҳ])|ть(ся)?(?![а-яё])/i.test(mt) ? 'f' : /ҳарф|юклама|предлог|союз|частиц/i.test(mt) ? 'h' : 'i' };   /* tur: fe'l («-моқ», ruscha «-ть»), harf, ism — variantlar shu turdan */
  }
  function qatorlar(faqatB) {                          /* bazaga kiradigan qatorlar (belgi tugmasi bor); faqatB — belgilanganlari */
    var L = [], bor = {};
    [].forEach.call(p2.querySelectorAll('.g'), function (g) {
      var b = g.querySelector('.hd .bm');
      if (!b || (faqatB && b.getAttribute('aria-pressed') !== 'true')) return;
      var s = soz(g); if (s && !bor[s.k]) { bor[s.k] = 1; L.push(s); }
    });
    return L;
  }

  /* tugma — qidiruv ostida */
  var KO = null, tq = null;
  function tugma() {
    tq = null;
    var n = p2.querySelectorAll('.g .hd .bm[aria-pressed="true"]').length, lq = p2.querySelector('.lq');
    if (!KO) {
      if (!n) return;
      KO = document.createElement('button');
      KO.type = 'button'; KO.className = 'ly0';
      KO.innerHTML = '<span class="ly0i">' + BM + '</span><span class="ly0t"><b>Белгиланганларни ёдлаш</b><small></small></span>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      KO.addEventListener('click', och);
    }
    if (KO.parentNode !== p2 || (lq ? KO.previousElementSibling !== lq : p2.firstElementChild !== KO)) p2.insertBefore(KO, lq ? lq.nextSibling : p2.firstChild);
    if (n) { var t = qatorlar(true).length; if (KO._n !== t) { KO._n = t; KO.querySelector('small').textContent = t + ' та сўз'; } }   /* _n — ru.js o'girgan matnni qayta yozib aylanib qolmasin */
    KO.hidden = !n;
  }
  new MutationObserver(function () { if (!tq) tq = setTimeout(tugma, 60); }).observe(p2, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });

  /* mashq oynasi */
  var D = null, S = null, TM = 0;
  function el(s) { return D.querySelector(s); }
  function och() {
    var L = qatorlar(true);
    if (!L.length) return;
    if (!D) {
      D = document.createElement('div');
      D.id = 'lyd'; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true'); D.setAttribute('aria-label', 'Белгиланганларни ёдлаш');
      D.innerHTML = '<div class="ly-in"><div class="ly-h"><button type="button" class="ly-x" aria-label="Ёпиш"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '<div class="ly-t"></div><div class="ly-n"></div></div><div class="ly-bar"><i></i></div><div class="ly-b"></div><div class="ly-f"></div></div>';
      D.addEventListener('click', bos);
    }
    S = { L: L, H: qatorlar(false) };
    document.body.appendChild(D);
    document.documentElement.classList.add('ly-on');
    boshla1();
  }
  function yop() {
    clearTimeout(TM);
    if (D && D.parentNode) D.parentNode.removeChild(D);
    document.documentElement.classList.remove('ly-on');
    S = null;
  }
  function sarlavha(t, n, jami) {
    el('.ly-t').textContent = t;
    el('.ly-n').textContent = jami ? n + ' / ' + jami : '';
    el('.ly-bar i').style.width = (jami ? 100 * n / jami : 100) + '%';
  }
  function karta(s, test) {
    return '<div class="ly-k sa' + (test ? ' ly-ts' : '') + '">' + (test ? '<div class="ly-q">Маъноси?</div>' : '') +
      '<div class="ly-2"><div class="ly-va"><div class="ly-w" lang="ar">' + s.w + '</div></div>' +
      (test ? '' : '<div class="ly-vb"><div class="ly-m">' + s.m.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div></div>') + '</div>' +
      (s.ga ? '<div class="ly-gx ly-2"><div class="ly-va"><div class="ly-gp" lang="ar">' + s.ga + '</div>' + (test && s.gt ? '<div class="ly-tr">' + s.gt + '</div>' : '') + '</div>' +
        (test ? '' : '<div class="ly-vb"><div class="ly-gt">' + s.gt + '</div></div>') + '</div>' : '') + '</div>';
  }
  function aylan(k, f) {                               /* takror.html aylan() bilan bir xil harakat */
    var kam = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!k.animate || kam) { f(); return; }
    if (k._ay) return; k._ay = 1;
    var P = 'perspective(1400px) ', a = k.animate([{ transform: P + 'rotateY(0deg)' }, { transform: P + 'rotateY(90deg)' }], { duration: 170, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
    a.onfinish = function () {
      f();
      var b = k.animate([{ transform: P + 'rotateY(-90deg)' }, { transform: P + 'rotateY(0deg)' }], { duration: 240, easing: 'cubic-bezier(0,0,.2,1)' });
      a.cancel(); b.onfinish = function () { k._ay = 0; };
    };
  }
  /* 1-bosqich: kartalar */
  function boshla1() { S.b = 1; S.Q = aralash(S.L.slice()); S.ok = 0; kart1(); }
  function kart1() {
    if (!S.Q.length) { boshla2(); return; }
    S.och = false;
    sarlavha('1-босқич · Ёдлаш', S.ok, S.L.length);
    el('.ly-b').innerHTML = karta(S.Q[0], false);
    el('.ly-b').scrollTop = 0;
    el('.ly-f').innerHTML = '<button type="button" class="ly-bt" data-a="ag">Таржимасини кўриш</button>';
  }
  function ag() {
    var k = el('.ly-k'); if (!k) return;
    aylan(k, function () {
      var a = k.classList.contains('sa'); k.classList.toggle('sa', !a); k.classList.toggle('sb', a);
      if (!S.och) { S.och = true; el('.ly-f').innerHTML = '<button type="button" class="ly-bt" data-a="yoq">Билмадим</button><button type="button" class="ly-bt ly-ha" data-a="ha">Билдим</button>'; }
    });
  }
  function baho(bildi) {
    var s = S.Q.shift();
    if (bildi) S.ok++; else S.Q.splice(Math.min(3, S.Q.length), 0, s);   /* bilmagani 3 kartadan keyin qaytadi */
    kart1();
  }
  /* 2-bosqich: «Маъноси?» */
  function boshla2() {
    S.b = 2; S.Q = aralash(S.L.slice()); S.ok = 0; S.xs = null;
    if (S.H.length < 2) { tamom(); return; }           /* variant yo'q — tekshiruvsiz */
    S.xs = {};
    sav2();
  }
  function variantlar(s) {
    var bor = {}, V = [];
    bor[s.mt] = 1;
    aralash(S.H.slice()).forEach(function (x) { if (!bor[x.mt] && !x.a) { bor[x.mt] = 1; V.push(x); } });   /* «اللّٰه» noto'g'ri variant bo'lib chiqmaydi */
    V.sort(function (a, b) { return (b.f === s.f) - (a.f === s.f); });   /* bir turdagilar oldin */
    return aralash(V.slice(0, 3).concat([s]));
  }
  function sav2() {
    if (!S.Q.length) { tamom(); return; }
    var s = S.Q[0];
    sarlavha('2-босқич · Текширув', S.ok, S.L.length);
    el('.ly-b').innerHTML = karta(s, true) + '<div class="ly-v"></div>';
    el('.ly-b').scrollTop = 0;
    el('.ly-f').innerHTML = '';
    var v = el('.ly-v');
    variantlar(s).forEach(function (x) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ly-o'; b.textContent = x.mt; b._t = x === s;
      v.appendChild(b);
    });
  }
  function javob(b) {
    var v = el('.ly-v'); if (!v || v.classList.contains('bit')) return;
    v.classList.add('bit'); el('.ly-k').classList.add('och');
    var s = S.Q.shift();
    if (b._t) {
      b.classList.add('to'); S.ok++;
      sarlavha('2-босқич · Текширув', S.ok, S.L.length);
      TM = setTimeout(function () { if (S && S.b === 2) sav2(); }, s.gt ? 1100 : 700);
    } else {
      b.classList.add('xa'); S.xs[s.k] = 1; S.Q.push(s);   /* xato — oxirida qayta */
      [].forEach.call(v.children, function (x) { if (x._t) x.classList.add('to'); });
      el('.ly-f').innerHTML = '<button type="button" class="ly-bt ly-ha" data-a="dv">Давом этиш</button>';
    }
  }
  function tamom() {
    S.b = 3;
    var x = S.xs ? Object.keys(S.xs).length : -1;
    sarlavha('Тайёр', 0, 0);
    el('.ly-b').innerHTML = '<div class="ly-end"><div class="ly-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      '<h3>' + S.L.length + ' та сўз ёдланди</h3>' +
      (x === 0 ? '<p>Текширувда ҳаммасини биринчи уринишда топдингиз.</p>' : x > 0 ? '<p>Текширувда ' + x + ' та сўзда хато бўлди — улар қайта сўралди.</p>' : '') +
      '<p>Белгилар ўрнида қолади. Дарс ўтилгач, бу сўзлар «Луғат»да кунма-кун такрорланади.</p></div>';
    el('.ly-f').innerHTML = '<button type="button" class="ly-bt" data-a="qayta">Яна бир марта</button><button type="button" class="ly-bt ly-ha" data-a="yop">Луғатга қайтиш</button>';
  }
  function bos(e) {
    if (!S) return;
    var t = e.target.closest('button'), a = t && t.getAttribute('data-a');
    if (t && t.classList.contains('ly-x')) { yop(); return; }
    if (t && t.classList.contains('ly-o')) { javob(t); return; }
    if (!t && S.b === 1 && e.target.closest('.ly-k')) { ag(); return; }
    if (a === 'ag') ag();
    else if (a === 'ha' || a === 'yoq') baho(a === 'ha');
    else if (a === 'dv') sav2();
    else if (a === 'qayta') { S.L = qatorlar(true); if (S.L.length) boshla1(); else yop(); }
    else if (a === 'yop') yop();
  }
  document.addEventListener('keydown', function (e) {
    if (!S || !D || !D.parentNode) return;
    if (e.key === 'Escape') { e.preventDefault(); yop(); }
    else if (S.b === 1 && (e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); ag(); }
  });
  tugma();
})();

/* --- «Билмайман» belgisi so'z oynasida (14.11.2026, foydalanuvchi: «Сўзларни саралаш» o'rniga — matndagi so'z bosilganda yoki Луғатda belgilansin) ---
   Matndagi so'z lug'at yozuviga harakatsiz yozuvi bo'yicha bog'lanadi (ar, qavsdagi, ko'plik, muannas, fe'l shakllari; «ال» va «وَ/فَ/بِ/لِ/كَ» oldi qo'shimchasiz).
   Topilsa — oyna tepasida «Билмайман» tugmasi (so'z bazasi «soz»: b ↔ k, darsning Луғат belgisi bilan bir xil). Topilmasa — tugma yo'q (to'qilmaydi). */
(function () {
  var SN = /\/sinov-[^\/]*$/.test(location.pathname), KB = SN ? 'soz-sinov' : 'soz';
  var sc = document.querySelector('script[data-key]'), DN = sc ? +((sc.getAttribute('data-key') || '').match(/^dars(\d+)-holat$/) || [0, 0])[1] : 0;
  var sb = document.getElementById('sb'), MAP = null, yuk = false, POS = {}, BYID = {};
  if (!DN || !sb || !window.MutationObserver) return;
  var BM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 0 1 1 1V21l-6.5-4.2L5.5 21V4.5a1 1 0 0 1 1-1z"/></svg>';
  var css = document.createElement('style');
  css.textContent = '.zo-bm{display:flex;align-items:center;gap:8px;margin:10px auto 0;height:40px;padding:0 16px;border-radius:20px;border:1.5px solid var(--bd,#e3ddd0);background:none;color:var(--mu,#6b716c);font:inherit;font-size:15px;font-weight:600;cursor:pointer}' +
    '.zo-bm svg{width:19px;height:19px}.zo-bm[aria-pressed="true"]{border-color:#b3261e;background:rgba(179,38,30,.08);color:#b3261e}.zo-bm[aria-pressed="true"] svg{fill:currentColor}';
  document.head.appendChild(css);
  function yal(x) { return String(x || '').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/[^\u0621-\u064A]/g, ''); }
  function variant(w) {                                /* so'z → qidiriladigan shakllar */
    var v = [w], m = w.replace(/^[\u0648\u0641]/, '');
    [w, m].forEach(function (x) {
      if (/^\u0627\u0644/.test(x)) v.push(x.slice(2));
      if (/^[\u0628\u0644\u0643]\u0627\u0644/.test(x)) v.push(x.slice(3));
      if (/^\u0644\u0644/.test(x)) v.push(x.slice(2));
      v.push(x);
    });
    return v;
  }
  function ol() { var W; try { W = JSON.parse(localStorage.getItem(KB) || '{}') || {}; } catch (e) { W = {}; } W.v = 1; W.b = W.b || {}; W.k = W.k || {}; W.s = W.s || {}; return W; }
  function qur(j) {
    MAP = {};
    j.s.forEach(function (r) {                         /* 19.11.2026: qoralama yozuvda matndagi o'rinlari (mw) bor — so'z aniq o'z yozuviga */
      BYID[r.id] = r;
      if (r.d === DN && r.mw) r.mw.forEach(function (k) { POS[k] = r; });
    });
    var qosh = function (s, r) {
      String(s || '').split(/[\s\u060C,;:.()\/]+/).concat([s]).forEach(function (p) {
        var k = yal(p); if (k.length < 2) return; k = k.replace(/^\u0627\u0644/, '') || k;
        if (!MAP[k] || (r.d === DN && MAP[k].d !== DN)) MAP[k] = r;   /* shu darsdagi yozuv ustun */
      });
    };
    j.s.forEach(function (r) {
      if (!r.tk || r.asl) return;
      [r.ar, r.al, r.mn].concat(r.jam || [], r.fel || []).forEach(function (s) { if (s) qosh(s, r); });
    });
  }
  function top(txt) { var a = variant(yal(txt)); for (var i = 0; i < a.length; i++) if (a[i] && MAP[a[i]]) return MAP[a[i]]; return null; }
  function qoy() {
    var mid = sb.querySelector('.zo-mid'); if (!mid || sb.querySelector('.zo-bm')) return;
    var ki = window.OPK && OPK.getAttribute ? OPK.getAttribute('data-i') : '', rp = ki ? POS[ki] : null;
    var c = mid.cloneNode(true), mn = c.querySelector('.mnl'); if (mn) mn.parentNode.removeChild(mn);
    var r = rp ? (rp.asl ? BYID[rp.asl] : rp) : top(c.textContent);
    if (!r || !r.tk) return;
    var W = ol(), b = document.createElement('button');
    b.type = 'button'; b.className = 'zo-bm';
    var yoz = function () { b.setAttribute('aria-pressed', W.b[r.id] ? 'true' : 'false'); b.innerHTML = BM + '<span>Билмайман</span>'; };
    b.onclick = function (e) {
      e.stopPropagation(); W = ol();
      if (W.b[r.id]) delete W.b[r.id]; else { W.b[r.id] = Date.now(); delete W.k[r.id]; }   /* 22.11.2026: qaytarib olish «биламан» qilmaydi (avval «биламан» bo'lgani — qaytadi, 31.12.2026: eski W.a qoladi); 23.11: qiymat — bosilgan vaqt */
      W.t = Date.now();
      try { localStorage.setItem(KB, JSON.stringify(W)); } catch (x) {}
      yoz();
    };
    yoz();
    var hk = sb.querySelector('.hk'), hd = sb.querySelector('.zo-hd');
    (hk || hd).insertAdjacentElement('afterend', b);
  }
  /* Fe'l boshqaruvi (27.11.2026, foydalanuvchi: 98-darsda حَصَلْتُ عَلَى dagi عَلَى «-га» deb chiqdi — «boshqa ma'noda emasmi?»):
     bosilgan harf oldidagi 1–3 so'z ichida lug'atda «(عَلَى ..)» kabi belgisi aynan shu harf bo'lgan fe'l bo'lsa —
     harfning alohida ma'nosi o'rniga «Феъл бошқаруви»: fe'l + harf va fe'lning ma'nosi (ruschada — ma'nosiz; yozuv U+2063 bilan — ru.js o'girmaydi). */
  var RU = /\/ru\d+\.html$/.test(location.pathname);
  css.textContent += '.zo-sl{text-align:center;margin:-4px 0 8px}.zo-slt{font-size:12px;font-weight:700;color:var(--mu,#6b716c)}' +
    '.zo-sla{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:24px;line-height:1.6;color:var(--tx,#1f2421)}.zo-slm{font-size:15px;color:var(--tx,#1f2421)}';
  function silaQoy() {
    if (sb.querySelector('.zo-sl')) return;
    var mid = sb.querySelector('.zo-mid'), ki = window.OPK && OPK.getAttribute ? OPK.getAttribute('data-i') : '';
    var h = ki ? POS[ki] : null; if (!mid || !h || h.tur !== 'harf') return;
    var hk = yal(h.ar), p = ki.split('-');
    for (var k = 1; k <= 3 && +p[1] - k >= 0; k++) {
      var f = POS[p[0] + '-' + (+p[1] - k)]; if (!f || f.tur !== 'fel') continue;
      var b = f.yozuv || f.fel ? f : (f.ay && BYID[f.ay]) || f;
      var y = b.yozuv || (b.fel || []).slice(-1)[0] || '', m = y.match(/\(([^()]*)\)\s*$/);
      if (!m || yal(m[1]) !== hk) continue;
      var mn = ((f.uz && f.uz[0]) || (b.uz && b.uz[0]) || '').replace(/^\s*1\.\s*/, '').replace(/</g, '&lt;');
      var d = document.createElement('div'); d.className = 'mnl zo-sl';
      d.innerHTML = '<div class="zo-slt">' + (RU ? '\u2063Управление глагола\u2063' : 'Феъл бошқаруви') + '</div><div class="zo-sla" dir="rtl" lang="ar">' + b.ar + ' ' + m[1].replace(/[\s.…]+$/, '') + '</div>' +
        (RU || !mn ? '' : '<div class="zo-slm">' + mn + '</div>');
      var o = mid.querySelector('.mnl'); if (o) o.parentNode.replaceChild(d, o); else mid.appendChild(d);
      return;
    }
  }
  new MutationObserver(function () {
    if (!sb.querySelector('.zo-mid')) return;
    if (MAP) { qoy(); silaQoy(); return; }
    if (yuk) return; yuk = true;
    fetch(SN ? 'sinov-lugat.json' : 'data/lugat.json').then(function (x) { if (!x.ok) throw 0; return x.json(); }).then(function (j) { qur(j); qoy(); silaQoy(); }).catch(function () { yuk = false; });
  }).observe(sb, { childList: true, subtree: true });
})();

/* --- «Созламалар» → Арабча ёзув катталиги (13.11.2026; docs/texnik.md 16) ---
   Sozlama — boshlang'ich holat: o'zgartirilganda (sozlama.oqT) har darsga BIR MARTA qo'llanadi («sozlama-q» da belgilanadi),
   keyin darsning o'z «Aa» tugmasi va saqlangan o'lchami ustun. Sozlama hech o'zgartirilmagan bo'lsa — hech narsa qilinmaydi.
   («Ҳаракат» va «Таржима» sozlamasi alohida kod talab qilmaydi — yuqoridagi «fe-pref» ning o'zi.) */
(function () {
  var sc = document.querySelector('script[data-key]'), K = sc ? sc.getAttribute('data-key') || '' : '';
  if (!/-holat$/.test(K) || typeof fz !== 'function') return;
  var Z, Q;
  try { Z = JSON.parse(localStorage.getItem('sozlama') || '{}') || {}; } catch (e) { return; }
  if (!Z.oqT) return;
  try { Q = JSON.parse(localStorage.getItem('sozlama-q') || '{}') || {}; } catch (e) { Q = {}; }
  if (Q[K] >= Z.oqT) return;
  try {
    var maq = { k: 18, o: 22, K: 28 }[Z.yozuv];
    if (maq && typeof fs === 'number' && fs !== maq) fz(maq - fs);
  } catch (e) {}
  Q[K] = Z.oqT;
  try { localStorage.setItem('sozlama-q', JSON.stringify(Q)); } catch (e) {}
})();

/* --- Za'kar / muannas yorlig'i darsning «Луғат» yorlig'ida (26.11.2026; foydalanuvchi: «za'kar va muannasni ... biroz ochib yozsa
   bo'lmaydimi? Xuddi o'qilayotganga ulanib ketgandek», «eng yaxshisini qil»; takror.html jinsAj bilan bir xil qoida):
   ma'nodagi «(мз)» / «(мн)» (ruscha darsda «(м.)» / «(ж.)») so'zga yopishib o'qilardi — matndan olinadi, ma'no oxirida alohida kichik
   kulrang yorliq «музаккар» / «муаннас» (ruscha «м. р.» / «ж. р.»). Har raqamli ma'noga o'zi; bitta ma'noda ikki xil jins bo'lsa — joyida.
   gl() qayta chizsa ham (MutationObserver) qo'yiladi. */
(function () {
  var p2 = document.getElementById('p2');
  if (!p2 || typeof VOC === 'undefined') return;
  var JNR = /(\s*)\(((?:[^()]*?[.\s,])??)(мз|мн|м\.|ж\.)(?:\s*,\s*(мн|ж\.))?\)/g,   /* «(мз)», «(га.мз)», «(мз, мн)», ruscha «(м.)», «(м., ж.)» */
    BOR = /\((?:[^()]*?[.\s,])?(?:мз|мн|м\.|ж\.)(?:\s*,\s*(?:мн|ж\.))?\)/, RU = document.documentElement.lang === 'ru';
  var css = document.createElement('style');
  css.textContent = '#p2 .jn{display:inline-block;font-size:10.5px;line-height:1.45;font-weight:500;letter-spacing:.01em;color:var(--mu);background:none;border:1px solid color-mix(in srgb,var(--mu) 38%,transparent);border-radius:6px;padding:0 5px;margin-left:3px;white-space:nowrap;vertical-align:1px}';   /* 08.12.2026: kichik, ingichka hoshiyali (takror.html .jn bilan bir xil; foydalanuvchi: «kichkina … hoshiya») */
  document.head.appendChild(css);
  var NOM = RU ? { 'мз': '\u2063м. р.\u2063', 'мн': '\u2063ж. р.\u2063', ik: '\u2063м. и ж. р.\u2063' } :   /* ruschasi tayyor — ru.js qayta o'girmasin (U+2063; joyla 26.11.2026: «м» MISS) */
    { 'мз': 'музаккар', 'мн': 'муаннас', ik: 'музаккар ва муаннас' };
  function jnO(s, f) { return s.replace(JNR, function (z, w, p, a, b) { p = p.replace(/[\s.,]+$/, ''); return (p ? w + '(' + p + ')' : '') + f(b ? 'ik' : a === 'мз' || a === 'м.' ? 'мз' : 'мн'); }); }
  function nom(k) { return '<span class="jn">' + NOM[k] + '</span>'; }
  function jins(h) {
    return h.split(/(?=\s\d+\.\s?[^\d\s.<])/).map(function (p) {
      var g = {}, t = jnO(p, function (k) { g[k] = 1; return ''; }), k = Object.keys(g), m;
      if (!k.length) return p;
      if (k.length > 1) return jnO(p, function (q) { return ' ' + nom(q); });
      t = t.replace(/\s+([;,])/g, '$1'); m = /[\s;,\u2063]*$/.exec(t);
      var a = t.slice(0, m.index), z = m[0];
      if (a.charAt(0) === '\u2063' && z.indexOf('\u2063') >= 0) { a += '\u2063'; z = z.replace('\u2063', ''); }   /* ruscha ma'no: belgi juft qolsin (ru.js tegmaydi) */
      return a + ' ' + nom(k[0]) + z;
    }).join('');
  }
  function hammasi() {
    [].forEach.call(p2.querySelectorAll('.mn > div:not(.vno), .la-yi'), function (d) { if (BOR.test(d.innerHTML)) d.innerHTML = jins(d.innerHTML); });
  }
  hammasi();
  if (window.MutationObserver) new MutationObserver(hammasi).observe(p2, { childList: true, subtree: true });
})();

/* KOMPYUTER — dars sahifasi (05.12.2026, foydalanuvchi: maket → «Qil»; docs/texnik/24-kompyuter.md «Kompyuter tartibi»):
   keng oyna (≥1000px) + sichqoncha yoki yotiq planshet (≥1000×600, 06.12.2026) — html.kd (shell.css): so'z bir bosilganda izohi o'ngdagi panelda (op), oyna ochilmaydi, sahifa siljimaydi (zoVis);
   uzoq bosish, ‹ ›, ✕ — avvalgidek. Telefon, tik planshet — o'zgarmaydi. */
(function () {
  var tx = document.getElementById('tx'), H = document.documentElement;
  if (!tx || !document.getElementById('sh') || typeof window.op !== 'function' || !window.matchMedia) return;
  var mq = matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine), (min-width: 1000px) and (min-height: 600px) and (pointer: coarse)');
  function q() { H.classList.toggle('kd', mq.matches); }
  q();
  if (mq.addEventListener) mq.addEventListener('change', q); else if (mq.addListener) mq.addListener(q);
  var zv = window.zoVis;
  window.zoVis = function (el) { if (!H.classList.contains('kd') && zv) return zv(el); };
  var d = null;
  tx.addEventListener('pointerdown', function (e) {
    var s = e.target.closest && e.target.closest('.ws span[data-i]');
    d = s && e.button === 0 ? { s: s, x: e.clientX, y: e.clientY, t: Date.now() } : null;
  }, true);
  tx.addEventListener('pointerup', function (e) {
    var a = d; d = null;
    if (!a || !H.classList.contains('kd') || Date.now() - a.t > 440 || Math.abs(e.clientX - a.x) > 10 || Math.abs(e.clientY - a.y) > 10) return;
    setTimeout(function () { try { window.op(a.s); } catch (x) {} }, 0);
  });
})();
