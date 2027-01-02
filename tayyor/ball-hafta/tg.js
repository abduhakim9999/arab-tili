/* Telegram Mini App ulanishi + natijalarni Telegram bulutida saqlash */
(function () {
  var me = document.currentScript;
  /* TIL PROFILI (21.11.2026, foydalanuvchi: «ruschaga o'tkazganda reyting, hammasi o'z boshqa bo'lishi kerak — boshqa odamga aylangandek»;
     docs/texnik.md 12): ruscha rejimda natija kalitlari alohida — «ru-» oldi bilan (ruscha o'quvchi noldan boshlaydi, o'zbekchadagilar joyida qoladi).
     Sahifa kodi o'zgarmaydi: localStorage/sessionStorage chaqiruvlari shu yerda o'raladi (tg.js hamma sahifada birinchi yuklanadi).
     Umumiy qoladi: akkaunt (baza-kod, baza-tg, ism), til, sozlamalar, yo'riqnoma belgilari. Profil: ruN.html — ruscha, N.html — o'zbekcha,
     boshqa sahifalar — «til» bo'yicha. Ko'rish sahifasida (korish-shim.js, «korish:<nom>:» oldi) ham ishlaydi. Serverga — baza.js (hujjatda «ru»). */
  try {
    var PK = { 'soz': 1, 'takror-j': 1, 'takror-xulosa': 1, 'takror-mashgulot': 1, 'takror-qosh': 1, 'yol': 1, 'yol-t': 1, 'yol-xato': 1, 'yol-kitob': 1, 'yol-xulosa': 1,
      'reyting-kesh2': 1, 'oxirgi-dars': 1, 'baza-eski': 1, 'baza-r': 1, 'baza-rk': 1, 'takror-zina': 1 };   /* takror-zina — «Машқ» zinasi oxirgi sonlari (26.11.2026) */
    var PRE = /^dars\d+-holat(-t)?$/, KOR = /^(korish:[^:]*:)?([\s\S]*)$/;
    var pRU = false, pth = location.pathname;
    if (/(^|[\/-])ru\d+\.html$/.test(pth)) pRU = true;
    else if (!/(^|[\/-])\d+\.html$/.test(pth)) pRU = window.localStorage.getItem('til') === 'ru';
    var g0 = Storage.prototype.getItem, ps0 = Storage.prototype.setItem, pr0 = Storage.prototype.removeItem, pJoriy = pRU;
    var fiz = function (k) {                            /* mantiqiy kalit → joriy profildagi haqiqiy kalit */
      if (!pJoriy || typeof k !== 'string') return k;
      var m = KOR.exec(k), l = m[2];
      return PK[l] === 1 || PRE.test(l) ? (m[1] || '') + 'ru-' + l : k;
    };
    Storage.prototype.getItem = function (k) { return g0.call(this, fiz(k)); };
    Storage.prototype.setItem = function (k, v) { return ps0.call(this, fiz(k), v); };
    Storage.prototype.removeItem = function (k) { return pr0.call(this, fiz(k)); };
    window.Profil = {
      til: pRU ? 'ru' : 'uz',
      p: function () { return pJoriy ? 'ru-' : ''; },   /* joriy profil oldi (baza.js) */
      fiz: function (k) { return fiz(k); },
      kalitmi: function (k) { return PK[k] === 1 || PRE.test(k); },
      /* fn ni boshqa profilda bajarish («Аккаунтни ўчириш» ikkala profilni tozalaydi) */
      bilan: function (til, fn) { var e = pJoriy; pJoriy = til === 'ru'; try { return fn(); } finally { pJoriy = e; } },
      /* haqiqiy kalit bilan (o'ramsiz) — baza.js ikkala profilni bir hujjatga yig'adi */
      xom: { ol: function (st, k) { return g0.call(st, k); }, yoz: function (st, k, v) { return ps0.call(st, k, v); }, ochir: function (st, k) { return pr0.call(st, k); } }
    };
  } catch (e) {}
  /* ko'rinish: «Созламалар» → Кўриниш (yorug / tungi; avto — telefon sozlamasi). docs/texnik.md 16 */
  try { var _k = JSON.parse(localStorage.getItem('sozlama') || '{}').kor; if (_k === 'yorug' || _k === 'tungi') document.documentElement.setAttribute('data-theme', _k === 'tungi' ? 'dark' : 'light'); } catch (e) {}
  /* DARSNING O'SHA JOYI — oyna ichidagi sahifa (29.12.2026, foydalanuvchi: natijadagi «xatoni bossa darsdagi o'sha joyga kirib yana o'rganish … O'sha
     joyning o'zida bo'lganini nazarda tutyapman … ayniqsa bob imtihoni, yakuniy imtihonlarda»; docs/texnik/23-savollar.md «Darsning o'sha joyi»).
     NN.html?joy=5-4 — DarsJoy.och (shu fayl oxirida) ochgan ramka: faqat dars matni, 5-gapga siljigan, 4-so'zi bosilgan (Таркиб, Таржима va Ҳаракат yoqiq).
     Faqat ko'rish: telefonga hech narsa yozilmaydi (natija, joy, oxirgi dars, ball), Telegram, statistika va kirish bo'laklari ishlamaydi —
     ularni tashqi sahifa bajargan. Ramkadan tashqarida (?joy= havolasi) — oddiy dars sahifasi. */
  try {
    var jm = /[?&]joy=(\d+)(?:-(\d+))?(?:&|$)/.exec(location.search), jp = window.parent;
    if (jm && jp !== window && jp.JOY_RAM === 1) {
      window.JOY = jm[1] + (jm[2] ? '-' + jm[2] : '');
      var jg = Storage.prototype.getItem;
      /* dars holatidan faqat harf kattaligi olinadi (joy, yorliq, savollar — yo'q) */
      var harf = function (v) { try { var f = JSON.parse(v || '{}').fs; return f ? JSON.stringify({ fs: f }) : null; } catch (e) { return null; } };
      Storage.prototype.getItem = function (k) { k = String(k); return /(^|:)fe-tour$/.test(k) ? '1' : /-qol$/.test(k) ? '2' : /(^|:)(ru-)?fe-pref$/.test(k) ? null : /(^|:)(ru-)?dars\d+-holat$/.test(k) ? harf(jg.call(this, k)) : jg.call(this, k); };
      Storage.prototype.setItem = Storage.prototype.removeItem = function () {};
      var jst = document.createElement('style');
      jst.textContent = 'html.joy .tabs,html.joy .dh,html.joy .w>h1,html.joy .tgbar,html.joy .pbar,html.joy #lg,html.joy #fsth,html.joy #fsbub{display:none!important}html.joy{scroll-behavior:auto!important}html.joy a.kb{display:none!important}' +
        'html.joy .ln.joy-ln{box-shadow:0 0 0 2px var(--ac),0 8px 24px rgba(20,30,25,.10)!important}';
      document.head.appendChild(jst); document.documentElement.classList.add('joy');
      /* oyna ichida boshqa sahifaga o'tilmaydi (jadval, Сарф, «Татбиқ» havolalari — yopiq); Escape: so'z oynasi, bo'lmasa — butun oyna */
      document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href],#sb .hk span'); if (!a || /^#/.test(a.getAttribute('href') || '')) return;
        e.preventDefault(); e.stopPropagation();
      }, true);
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        var s = document.getElementById('sh'); if (s && s.classList.contains('on')) { s.classList.remove('on'); return; }
        try { jp.DarsJoy.yop(); } catch (x) {}
      });
      addEventListener('load', function () {
        var n = 0;
        (function bor() {
          var t = document.getElementById('tx'), e = t && t.querySelector('.ws span[data-i="' + window.JOY + '"]') || t && t.querySelector('.ws span[data-i^="' + jm[1] + '-"]');
          if ((!e || !window.T3) && ++n < 60) { setTimeout(bor, 100); return; }
          if (!e) { try { jp.DarsJoy.tayyor(); } catch (x) {} return; }
          var hr = document.getElementById('tg'); if (hr && !hr.classList.contains('on')) hr.click();   /* «Ҳаракат» — xato ko'pincha so'z oxiri harakatida */
          if (!t.classList.contains('tartib')) document.getElementById('bl').click();
          if (t.classList.contains('hidetr')) document.getElementById('tt').click();
          setTimeout(function () {
            e = t.querySelector('.ws span[data-i="' + window.JOY + '"]') || t.querySelector('.ws span[data-i^="' + jm[1] + '-"]');
            var l = e.closest('.ln'); l.classList.add('joy-ln');
            if (jm[2]) e.click();
            /* izoh qatorlari ochilib bo'yi o'zgargach ham o'rtada tursin — barmoq bilan surilguncha */
            var tegdi = 0, joyla = function () { if (!tegdi) l.scrollIntoView({ block: l.offsetHeight > innerHeight * .8 ? 'start' : 'center', behavior: 'instant' }); };
            ['touchstart', 'wheel', 'pointerdown'].forEach(function (x) { addEventListener(x, function () { tegdi = 1; }, { once: true, passive: true, capture: true }); });
            setTimeout(function () { joyla(); try { jp.DarsJoy.tayyor(); } catch (x) {} }, 350); setTimeout(joyla, 900); setTimeout(joyla, 1700);
          }, 150);
        })();
      });
      return;
    }
  } catch (e) {}
  /* KOMPYUTERDA KATTA KO'RINISH (05.12.2026, foydalanuvchi: «ba'zi foydalanuvchilar kompyuterda ishlatayotgan ekan, kompyuterda kichkina bo'lib
     qolayotgan ekan» → 1-variant: ustun kengroq, shrift va arabcha matn kattaroq, telefon o'zgarmaydi → «Qil»; docs/texnik/24-kompyuter.md).
     Keng ekranli kompyuterda sahifa o'z ichidagi ramkaga (#kz-ram, iframe) olinadi va ramka Z baravar kattalashtiriladi — brauzerdagi «Ctrl +»
     bilan aynan bir xil: ramkadagi sahifa (640×600 dan kichik bo'lmagan) oynani ko'radi, hamma kod o'zgarishsiz ishlaydi. Sahifaning o'ziga
     CSS zoom qo'yilmaydi — getBoundingClientRect va vh/vw buziladi (tarkib chiziqlari, oynalar; sinab ko'rildi). Telefon, planshet (sensorli),
     Telegram (ilova ham, web.telegram.org ham), tor oyna — o'zgarmaydi. Tashqi sahifada boshqa hech narsa ishlamaydi (KZ_RAM). */
  try {
    var kzZ = function () {    /* ekran balandligi 760 da 1 baravar; 1.6 dan oshmaydi; 0.05 qadam */
      var h = innerHeight, w = innerWidth, s = (window.screen && screen.height) || h;
      return Math.floor(Math.min(1.6, s / 760, h / 600, w / 640) * 20) / 20;
    };
    var kzIchki = false;
    try { kzIchki = window.parent !== window && window.parent.KZ_RAM === 1; } catch (e) {}
    if (kzIchki) {
      /* ramka ichida: belgi (?ram=1) olinadi, manzil va sarlavha tashqi oynaga ko'chiriladi (yangilansa shu sahifa ochiladi), tashqi havola — butun oynada */
      if (/[?&]ram=1(&|$)/.test(location.search)) {
        var kzQ = location.search.slice(1).split('&').filter(function (x) { return x && x !== 'ram=1'; }).join('&');
        history.replaceState(history.state, '', location.pathname + (kzQ ? '?' + kzQ : '') + location.hash);
      }
      var kzSinx = function () {
        try {
          var p = window.parent;
          if (p.location.href !== location.href) p.history.replaceState(p.history.state, '', location.href);
          if (document.title && p.document.title !== document.title) p.document.title = document.title;
        } catch (e) {}
      };
      kzSinx();
      ['DOMContentLoaded', 'pageshow', 'hashchange', 'popstate'].forEach(function (t) { addEventListener(t, kzSinx); });
      document.addEventListener('click', function (ev) {
        var a = ev.target.closest && ev.target.closest('a[href]');
        if (a && !a.target && a.origin !== location.origin && !/^(#|javascript:)/.test(a.getAttribute('href'))) a.target = '_top';
      }, true);
    } else if (window.top === window && !window.TelegramWebviewProxy && !/tgWebApp/.test(location.hash) &&
        !/tgWebApp(Data|Version)/.test(sessionStorage.getItem('__telegram__initParams') || '') &&
        matchMedia('(hover: hover) and (pointer: fine)').matches && kzZ() >= 1.1) {
      /* Safari (WebKit): iframe'ga zoom qo'yilsa ichki sahifa kattalashadi-yu, eni kattalashmagan oyna bo'yicha quriladi (o'ngga surilib ketadi) —
         unda transform: scale. Boshqa brauzer ham shunday chiqsa — yuklanganda tekshirib (KZ_YUK) transform'ga o'tiladi. */
      var kzT = (/AppleWebKit/.test(navigator.userAgent) && !/(Chrome|Chromium|CriOS|Edg|OPR|FxiOS|Firefox)\//.test(navigator.userAgent)) ||
        !(window.CSS && CSS.supports && CSS.supports('zoom', '2'));   /* eski brauzer (zoom yo'q) — ham transform */
      var kzOl = function () {
        var z = Math.max(1, kzZ());
        return 'width:' + Math.ceil(innerWidth / z) + 'px;height:' + Math.ceil(innerHeight / z) + 'px;' +
          (kzT ? 'transform:scale(' + z + ');transform-origin:0 0' : 'zoom:' + z);
      };
      window.KZ_YUK = function (f) {
        try {
          if (!kzT && f.contentDocument.documentElement.clientWidth > Math.ceil(innerWidth / Math.max(1, kzZ())) * 1.1) { kzT = true; f.style.cssText = kzOl(); }
          f.contentWindow.focus();
        } catch (e) {}
      };
      var kzSrc = location.pathname + location.search + (location.search ? '&' : '?') + 'ram=1' + location.hash;
      document.write('<style>html,body{margin:0!important;padding:0!important;height:100%!important;overflow:hidden!important;background:var(--bg,#fff)!important}' +
        '#kz-ram{position:fixed!important;left:0!important;top:0!important;border:0!important;margin:0!important;padding:0!important;display:block!important;max-width:none!important}</style>' +
        '<iframe id="kz-ram" allow="fullscreen; autoplay; clipboard-write; screen-wake-lock" allowfullscreen onload="KZ_YUK(this)"' +
        ' src="' + kzSrc.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '" style="' + kzOl() + '"></iframe><plaintext hidden>');
      window.KZ_RAM = 1;      /* qolgan sahifa kodi (<plaintext> ichida) ishlamaydi; tg.js ning qolgan bloklari ham to'xtaydi */
      addEventListener('resize', function () { var f = document.getElementById('kz-ram'); if (f) f.style.cssText = kzOl(); });
      return;
    }
  } catch (e) {}
  /* KIRISH KODI (26.11.2026, foydalanuvchi: «hozircha hamma ishlatmasligi uchun kodli qilib qo'yamiz», «oddiy bitta parolli, 4 xonali»,
     «butun sayt yopiladi»; 26.11.2026: «kodi bir marta teriladigan bo'lsin, har kuni so'raydigan emas»; docs/texnik/22-kirish-kodi.md). Ikkala tilda, Telegramda ham.
     Kod to'g'ri bo'lsa — shu qurilmada doimiy ochiq («kirish-ok» = KX); faqat kod almashsa (yoki brauzer tozalansa) — yana bir marta so'raladi
     (eski «KX:kun» yozuvi ham qabul qilinib, «KX» ga o'tkaziladi). Kodning o'zi yozilmaydi — faqat KX; almashtirish: `node src/build/kirish-kod.js 1234`.
     5 xatodan keyin 30 s kutish. Bu «eshik qulfi»: tekshiruv brauzerda (repo ochiq) — haqiqiy himoya pullik versiyada, server bilan. */
  try {
    (function () {
      var KX = 'eed39e36', H = document.documentElement;
      function xesh(s) { var h = 0x811c9dc5; s = 'nurut-tolib:' + s; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }
      function G(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
      function S(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
      function ochiq() { var o = G('kirish-ok'); if (o === KX) return true; if (o && o.indexOf(KX + ':') === 0) { S('kirish-ok', KX); return true; } return false; }
      var ru = window.Profil ? Profil.til === 'ru' : G('til') === 'ru';
      var T = ru ? { b: 'Код доступа', s: 'Введите 4-значный код', x: 'Неверный код', k: 'Слишком много попыток. Через ', kk: ' с', o: 'Удалить' }
        : { b: 'Кириш коди', s: '4 хонали кодни киритинг', x: 'Нотўғри код', k: 'Кўп марта хато. ', kk: ' сониядан кейин', o: 'Ўчириш' };
      var st = null, d = null, v = '', band = false;
      function css() {
        if (st) return;
        st = document.createElement('style');
        st.textContent = 'html.kq-yopiq{overflow:hidden}html.kq-yopiq body{visibility:hidden}' +
          '.kq{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;' +
          'padding:calc(20px + var(--tgt,env(safe-area-inset-top))) 20px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box;overflow-y:auto;' +
          'background:#fbf8f1;color:#1f2a24;font:17px/1.4 system-ui,-apple-system,sans-serif;-webkit-user-select:none;user-select:none}' +
          '.kq-i{width:76px;height:76px;border-radius:18px;box-shadow:0 6px 18px rgba(0,0,0,.18)}' +
          '.kq-b{font-size:20px;font-weight:700}.kq-m{margin:0;min-height:1.4em;text-align:center;font-size:15px;color:#6b6f66}' +
          '.kq-d{display:flex;gap:18px;margin:2px 0 10px}.kq-d i{width:14px;height:14px;border-radius:50%;border:2px solid #167a4f;transition:background .12s}' +
          '.kq-d i.on{background:#167a4f}.kq-d.bad{animation:kqsh .35s}@keyframes kqsh{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}' +
          '.kq-k{display:grid;grid-template-columns:repeat(3,68px);gap:12px 22px}' +
          '.kq-k button{width:68px;height:68px;padding:0;border-radius:50%;border:1px solid #e3dccb;background:#fff;color:inherit;' +
          'font:500 26px system-ui,-apple-system,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
          '.kq-k button:active{background:#e3dccb}.kq-k button.kq-x{border:0;background:none;font-size:24px}' +
          'html[data-theme="dark"] .kq{background:#06281d;color:#f1e9d4}html[data-theme="dark"] .kq-m{color:#a6b7a8}' +
          'html[data-theme="dark"] .kq-d i{border-color:#dcb460}html[data-theme="dark"] .kq-d i.on{background:#dcb460}' +
          'html[data-theme="dark"] .kq-k button{background:#0c3527;border-color:#1b4a38}html[data-theme="dark"] .kq-k button.kq-x{background:none}' +
          '@media (prefers-color-scheme:dark){html:not([data-theme="light"]) .kq{background:#06281d;color:#f1e9d4}html:not([data-theme="light"]) .kq-m{color:#a6b7a8}' +
          'html:not([data-theme="light"]) .kq-d i{border-color:#dcb460}html:not([data-theme="light"]) .kq-d i.on{background:#dcb460}' +
          'html:not([data-theme="light"]) .kq-k button{background:#0c3527;border-color:#1b4a38}html:not([data-theme="light"]) .kq-k button.kq-x{background:none}}' +
          '@media (max-height:540px){.kq-i{display:none}.kq-k{gap:8px 18px}.kq-k button{width:56px;height:56px;font-size:22px}}';
        (document.head || H).appendChild(st);
      }
      function kutish() { var t = +(G('kirish-kut') || 0) - Date.now(); return t > 0 ? t : 0; }
      function yoz(t) { var m = d && d.querySelector('.kq-m'); if (m) m.textContent = t; }
      function nuqta() { if (!d) return; var n = d.querySelectorAll('.kq-d i'); for (var i = 0; i < n.length; i++) n[i].className = i < v.length ? 'on' : ''; }
      function sana() { var w = kutish(); if (!d) return; if (!w) { yoz(T.s); return; } yoz(T.k + Math.ceil(w / 1000) + T.kk); setTimeout(sana, 1000); }
      function silkit() { var b = d.querySelector('.kq-d'); b.classList.remove('bad'); void b.offsetWidth; b.classList.add('bad'); }
      function ochil() {
        band = false; v = ''; H.classList.remove('kq-yopiq');
        if (d && d.parentNode) d.parentNode.removeChild(d);
        d = null; document.removeEventListener('keydown', tug, true);
      }
      function tekshir() {
        band = true;
        if (xesh(v) === KX) { S('kirish-ok', KX); S('kirish-xato', null); S('kirish-kut', null); nuqta(); setTimeout(ochil, 150); return; }
        var n = +(G('kirish-xato') || 0) + 1;
        if (n >= 5) { S('kirish-kut', String(Date.now() + 30000)); n = 0; }
        S('kirish-xato', String(n)); silkit();
        setTimeout(function () { band = false; v = ''; nuqta(); if (kutish()) sana(); else yoz(T.x); }, 400);
      }
      function bos(x) {
        if (band || !d) return;
        if (x === 'x') { v = v.slice(0, -1); nuqta(); return; }
        if (kutish() || v.length >= 4) return;
        v += x; nuqta(); if (v.length === 4) tekshir();
      }
      function tug(e) {
        if (!d) return;
        if (/^[0-9]$/.test(e.key)) bos(e.key); else if (e.key === 'Backspace') bos('x'); else return;
        e.preventDefault(); e.stopPropagation();
      }
      function yop() {
        if (d || ochiq() || window.KORISH) return;   /* github.io ko'rish sahifasi — kod so'ralmaydi (09.12.2026, foydalanuvchi: «so'ralmaydigan bo'laversin») */
        css(); H.classList.add('kq-yopiq');
        d = document.createElement('div'); d.className = 'kq'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', T.b);
        var h = '<img class="kq-i" src="icon-192.png" alt="" onerror="this.remove()"><b class="kq-b">' + T.b + '</b><p class="kq-m">' + T.s + '</p>' +
          '<div class="kq-d"><i></i><i></i><i></i><i></i></div><div class="kq-k">';
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'x'].forEach(function (k) {
          h += k === '' ? '<span></span>' : k === 'x' ? '<button type="button" class="kq-x" data-k="x" aria-label="' + T.o + '">⌫</button>' : '<button type="button" data-k="' + k + '">' + k + '</button>';
        });
        d.innerHTML = h + '</div>';
        d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button[data-k]'); if (b) bos(b.getAttribute('data-k')); });
        H.appendChild(d);                       /* body hali yo'q bo'lishi mumkin — <html> ga; body yopiq (ko'rinmaydi) */
        document.addEventListener('keydown', tug, true);
        if (kutish()) sana();
      }
      document.addEventListener('visibilitychange', function () { if (!document.hidden) yop(); });
      yop();
    })();
  } catch (e) {}
  /* «Офлайн сақлаш» o'chirilgan bo'lsa — saqlangan dars ovozlari (sw.js keshi) har sahifa ochilganda tozalanadi: telefonda yig'ilib qolmaydi */
  try { if (JSON.parse(localStorage.getItem('sozlama') || '{}').oflayn === false && window.caches) caches.delete('arab-tili-audio'); } catch (e) {}
  /* «baza-vt» (14.11.2026, foydalanuvchi: kerakli hamma narsa akkaunt orqali saqlansin): serverga ham ketadigan sozlama va dars holati
     kalitlarining o'zgargan vaqti (baza.js birlashtirishda yangisini tanlaydi; ro'yxat — baza.js GEN bilan bir xil) va «baza-oz» (yuborilmagan
     o'zgarish bor). Hamma sahifada — baza.js yo'q sahifada (dars, Сарф, Феъллар) ham. baza.js serverdan yozganda (BAZA_ICHKI) belgilanmaydi. */
  try {
    var GEN = /^(dars\d+-holat|sarf-holat|soat-holat|fl200_(best|mist|t)|sozlama|sozlama-q|til|dars-uz|dars-tezlik|izoh-til|tinglash-(opt|mode|dars)|fe-pref|fe-tour|takror-qol|reyting-qol|erob-qol|matn-qol|bosh-qol|esh-qol|dlug-qol|gram-qol|yana-qol|bq-kor|oxirgi-dars)$/;
    var s0 = Storage.prototype.setItem, r0 = Storage.prototype.removeItem;
    var belgi = function (st, k) {
      if (window.BAZA_ICHKI || !GEN.test(k)) return;
      try { var m = JSON.parse(st.getItem('baza-vt') || '{}'), t = Date.now(); m[window.Profil ? Profil.fiz(k) : k] = t;   /* ruscha profilda — «ru-…» (baza.js) */ s0.call(st, 'baza-vt', JSON.stringify(m)); if (!st.getItem('baza-oz')) s0.call(st, 'baza-oz', String(t)); } catch (e) {}
    };
    Storage.prototype.setItem = function (k, v) { if (this !== window.localStorage) return s0.call(this, k, v); var o = this.getItem(k); s0.call(this, k, v); if (o !== String(v)) belgi(this, k); };
    Storage.prototype.removeItem = function (k) { if (this !== window.localStorage) return r0.call(this, k); var o = this.getItem(k); r0.call(this, k); if (o !== null) belgi(this, k); };
  } catch (e) {}
  var KEY = me.getAttribute('data-key') || '';
  var HOME = me.getAttribute('data-home') || '';
  /* ҚОБИҚ (13.11.2026): bosh sahifaga qaytadigan sahifalar (darslar, Сарф, Наҳв, йўриқнома…) oxirgi ochilgan bo'limga qaytadi —
     qobiq.js uni sessionStorage «qobiq-uy» ga yozadi (yol.html / takror.html / qoidalar.html / yana.html). Yozuv bo'lmasa — bosh sahifa
     (u xaritaga o'tkazadi). Ikkala tilda bir xil (14.11.2026). */
  var UY = '';
  try { UY = sessionStorage.getItem('qobiq-uy') || ''; } catch (e) {}
  if (!/^[a-z-]+\.html$/.test(UY)) UY = '';
  function uyMi(p) { return /\/(index\.html)?$/.test(p); }   /* sayt ildizi (bosh sahifa) */
  if (UY && uyMi(new URL(HOME || 'x', location.href).pathname)) HOME = UY;
  var TK = KEY + '-t', W = null, tm = null, last = 0, BLOCK = false;
  var CK = window.Profil ? Profil.fiz(KEY) : KEY;     /* Telegram bulutidagi nom: ruscha profilda «ru-…» (localStorage kalitlari Profil orqali o'zi) */
  var LT0 = 0; try { LT0 = +(localStorage.getItem(TK) || 0); } catch (e) {}

  /* bosilganda darhol belgi: sahifa yuklanayotganini ko'rsatadi */
  try {
    var css = document.createElement('style');
    css.textContent = 'html.go body{pointer-events:none}' +
      'html.go::before{content:"";position:fixed;z-index:99;left:0;top:0;height:3px;width:100%;background:#0f7a4f;transform-origin:left;animation:gobar 1.4s cubic-bezier(.2,.8,.2,1) forwards}' +
      'html.go::after{content:"";position:fixed;inset:0;z-index:98;background:rgba(0,0,0,.05)}' +
      '@keyframes gobar{from{transform:scaleX(.08)}to{transform:scaleX(.9)}}';
    (document.head || document.documentElement).appendChild(css);
  } catch (e) {}
  /* qulf ko'pi bilan 5 s (06.11.2026): sahifa kelmasa (sekin internet) — ekran qotib qolmasin */
  var goT = null;
  function goOff() { clearTimeout(goT); document.documentElement.classList.remove('go'); }
  function goOn() { document.documentElement.classList.add('go'); clearTimeout(goT); goT = setTimeout(goOff, 5000); }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) goOff(); });
  function inTg() {
    if (W) return true;
    if (window.TelegramWebviewProxy || /tgWebApp/.test(location.hash)) return true;
    /* 11.11.2026: telegram-web-app.js Telegramdan tashqarida ham bu kalitga «{}» yozadi —
       ilovada (PWA) havolalar location.replace bo'lib, telefon «orqaga» tugmasi ilovani yopardi. */
    try {
      var p = JSON.parse(sessionStorage.getItem('__telegram__initParams') || '{}');
      return !!(p && (p.tgWebAppData || p.tgWebAppVersion));
    } catch (e) { return false; }
  }
  /* KIRISH (14.11.2026, foydalanuvchi qarori; docs/texnik.md 17). Kech (foydalanuvchi: «kerakli hamma narsa akkaunt orqali saqlansin, boshqa
     telefonda ham ochilsin»): Telegramdan tashqarida **kirishsiz faqat 1-darsni o'qish va eshitish**; natija yaratadigan hammasi — Telegram orqali
     kirgandan keyin. Telegram ichida, sinov va ko'rish (github.io /tayyor/) sahifalarida so'ralmaydi. Kirish — baza.js (ulashBoshla / ulashTekshir).
       N-dars (N≠1), takror.html (Луғат), sarf.html, feellar.html, tinglash.html (1-darsdan boshqa) — sahifa ochilganda;
       1-dars — «Луғат» / «Машқ» yorlig'i bosilganda (oynani yopsa bo'ladi); yol.html — so'z saralash va imtihon boshlanganda (Kirish.oyna). */
  var Kirish = window.Kirish = (function () {
    function G(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function kerak() { return !(inTg() || G('baza-tg') || window.KORISH || /\/sinov-[^\/]*$/.test(location.pathname)); }
    var TG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.4 3.6 2.9 10.7c-1 .4-1 1.1-.2 1.4l4.7 1.5 1.8 5.6c.2.6.4.8.9.8s.6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.8zM9.8 14.3l8.2-5.2c.4-.2.7-.1.4.2l-6.9 6.3-.3 3.2z"/></svg>';
    var d = null, xbEl, kt = null;
    function xb(t) { if (xbEl) xbEl.textContent = t; }
    function yop() { clearInterval(kt); if (d && d.parentNode) d.parentNode.removeChild(d); d = null; document.documentElement.style.overflow = ''; }
    function tek() {
      if (document.hidden || !d || !window.Baza || !Baza.ulashKutmoqda()) return;
      Baza.ulashTekshir(function (ok, tugadi) {
        if (ok) { clearInterval(kt); xb('Уланди ✓'); setTimeout(yop, 800); }
        else if (tugadi) { clearInterval(kt); xb('Вақт тугади. Қайта босинг.'); }
      });
    }
    function kut() { clearInterval(kt); kt = setInterval(tek, 3000); }
    var css = false;
    function oyna(yopsa) {           /* yopsa — «Ёпиш» tugmasi (1-dars yorliqlari, xarita); aks holda — «Бош саҳифага қайтиш» */
      if (d || !document.body) return;
      if (!css) { css = true; var st = document.createElement('style');
      st.textContent = '#kr-d{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(8,20,14,.62);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
        '.kr-k{width:100%;max-width:400px;box-sizing:border-box;padding:26px 20px 14px;border-radius:24px;background:#fff;color:#1b1f1d;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:inherit}' +
        '.kr-ib{width:64px;height:64px;margin:0 auto;border-radius:50%;background:#e3f4fd;color:#2AABEE;display:flex;align-items:center;justify-content:center}.kr-ib svg{width:34px;height:34px}' +
        '.kr-k h2{margin:14px 0 8px;font-size:21px;line-height:1.3}.kr-k p{margin:0 0 18px;font-size:15px;line-height:1.5;color:#5a635f}' +
        '.kr-tg{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:54px;border:0;border-radius:16px;background:#2AABEE;color:#fff;font-size:17px;font-weight:700;font-family:inherit;cursor:pointer}.kr-tg svg{width:24px;height:24px}' +
        '.kr-x{margin:10px 0 0;min-height:1.4em;font-size:14px;line-height:1.4;color:#0f7a4f}.kr-uy{display:inline-block;margin-top:4px;padding:10px;color:#5a635f;font-size:15px}' +
        '@media (prefers-color-scheme:dark){html:not([data-theme="light"]) .kr-k{background:#1e2522;color:#e8ecea}html:not([data-theme="light"]) .kr-k p,html:not([data-theme="light"]) .kr-uy{color:#a9b3ae}html:not([data-theme="light"]) .kr-ib{background:#16384a}html:not([data-theme="light"]) .kr-x{color:#6fd3a3}}' +
        'html[data-theme="dark"] .kr-k{background:#1e2522;color:#e8ecea}html[data-theme="dark"] .kr-k p,html[data-theme="dark"] .kr-uy{color:#a9b3ae}html[data-theme="dark"] .kr-ib{background:#16384a}html[data-theme="dark"] .kr-x{color:#6fd3a3}';
      document.head.appendChild(st); }
      d = document.createElement('div');
      d.id = 'kr-d'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'kr-h');
      d.innerHTML = '<div class="kr-k"><div class="kr-ib">' + TG + '</div><h2 id="kr-h">Давом этиш учун киринг</h2>' +
        /* 14.11.2026 (foydalanuvchi): ortiqcha gap yo'q — sarlavha va tugma */
        '<button class="kr-tg" id="kr-b">' + TG + 'Telegram орқали кириш</button><p class="kr-x" id="kr-x" role="status"></p>' +
        (yopsa ? '<button class="kr-uy" id="kr-y" style="border:0;background:none;font:inherit;cursor:pointer">Ёпиш</button>' : '<a class="kr-uy" href="' + (HOME || 'yol.html') + '">Бош саҳифага қайтиш</a>') + '</div>';
      document.body.appendChild(d);
      document.documentElement.style.overflow = 'hidden';
      xbEl = d.querySelector('#kr-x');
      if (yopsa) d.querySelector('#kr-y').onclick = yop;
      d.querySelector('#kr-b').onclick = function () {
        var B = window.Baza;
        if (!B || !B.ulashBoshla) { xb('Бир оз кутиб, қайта босинг…'); return; }
        var tok = B.ulashBoshla();
        try { window.open('https://t.me/Arabtilihivar_bot/darslar?startapp=kir_' + tok, '_blank'); } catch (e) {}
        xb('Telegram очилди. У ерда тасдиқланг ва шу саҳифага қайтинг.');
        kut();
      };
      /* baza.js yo'q sahifada «jim» yuklanadi: o'zi sinxronlamaydi, faqat kirish uchun */
      var yuk = function () { if (window.Baza && Baza.ulashKutmoqda()) { xb('Telegram\'да тасдиқлашингиз кутилмоқда…'); kut(); } };
      if (window.Baza) yuk();
      else { window.BAZA_JIM = 1; var sc = document.createElement('script'); sc.src = 'baza.js'; sc.onload = yuk; sc.onerror = function () { xb('Интернетни текширинг.'); }; document.head.appendChild(sc); }
    }
    document.addEventListener('visibilitychange', tek);
    return { kerak: kerak, oyna: oyna };
  })();
  (function () {
    if (!Kirish.kerak()) return;
    var m = /^dars(\d+)-holat$/.exec(KEY), dars1 = !!m && +m[1] === 1, nom = (location.pathname.match(/([a-z]+)\.html$/) || [])[1] || '';
    var avto = (m && !dars1) || /^(takror|sarf|feellar)$/.test(nom) || (nom === 'tinglash' && !/[?&]d=0*1(&|$)/.test(location.search));
    function boshla() {
      if (avto) { Kirish.oyna(false); return; }
      if (dars1 && typeof window.tab === 'function') {      /* 1-dars: Матн ochiq, «Луғат» (t2) va «Машқ» (t3) — kirgach */
        var t0 = window.tab;
        window.tab = function (n) { if ((n === 2 || n === 3) && Kirish.kerak()) { Kirish.oyna(true); return; } return t0.apply(this, arguments); };
        if (document.querySelector('#t2.on,#t3.on')) t0(1);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boshla); else boshla();
  })();
  /* sahifalar orasida o'tish: Telegramda tarix yig'ilmasin */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || a.target || a.hasAttribute('download') || a.origin !== location.origin ||
        /^(#|javascript:)/.test(a.getAttribute('href')) || a.pathname === location.pathname) return;
    goOn();
    var href = a.href;
    if (UY && uyMi(a.pathname) && !uyMi(location.pathname)) href = new URL(UY, location.href).href;   /* bosh sahifa havolasi → oxirgi bo'lim */
    if (inTg()) { ev.preventDefault(); location.replace(href); return; }
    /* ilova/brauzer: kelgan sahifaga («‹») qaytishda — tarixda orqaga (tarix aylanib qolmasin) */
    if (history.length > 1 && document.referrer && href.split('#')[0] === document.referrer.split('#')[0]) {
      ev.preventDefault(); history.go(GU ? -2 : -1);   /* oyna uchun qo'shilgan holat bo'lsa — uni ham o'tib */
    } else if (href !== a.href) { ev.preventDefault(); location.replace(href); }
  });
  window.addEventListener('pageshow', goOff);

  /* YUKLANISH (28.12.2026; docs/texnik/01-sayt-joylash.md «Yuklanish tartibi»): sahifa telefondagi nusxadan ochiladi, yangi versiya jim yuklanadi
     va keyingi sahifaga o'tganda yoki ilova qayta ochilganda chiqadi — parda, «Янгилаш» tugmasi va o'zi qayta yuklanish yo'q */
  try {
    if ('serviceWorker' in navigator) {
      var SWK = navigator.serviceWorker, bosh0 = Date.now();
      /* sahifa ochilib bo'ldimi: hamma fayli keldi va #app (bo'lsa) chizildi; ko'pi bilan 30 s kutiladi */
      var ochilgach = function (kut, fn) {
        var i = setInterval(function () {
          var el = document.getElementById('app');
          if ((document.readyState !== 'complete' || (el && (el.textContent || '').length < 150)) && Date.now() - bosh0 < 30000) return;
          clearInterval(i); setTimeout(fn, kut);
        }, 300);
      };
      if (!SWK.controller) {
        /* birinchi kirish: oflayn nusxa (hamma darslar, ≈7 MB) bosh ekran chizilgach 4 s dan keyin yuklana boshlaydi (o'quvchi darhol dars bossa, internet darsga qolsin) — oldin birga yuklanib,
           sekin internetda bosh ekranni to'sib qo'yardi. Ro'yxatdan o'tkazish hamma sahifada bor (qobiq.js, NN.html…) — shu yerda kechiktiriladi */
        var reg0 = SWK.register;
        SWK.register = function () { var a = arguments; return new Promise(function (ok, no) { ochilgach(4000, function () { reg0.apply(SWK, a).then(ok, no); }); }); };
      } else {
        /* 10.11.2026: yangi versiyani ilovaga qaytganda va ochiq turganda (10 daqiqada bir) so'rash —
           brauzer o'zi faqat sahifa qayta ochilganda tekshiradi (orqa fondan qaytganda emas) */
        var chkAt = Date.now();
        var check = function () {
          if (document.hidden || !navigator.onLine || Date.now() - chkAt < 60000) return;
          chkAt = Date.now();
          SWK.getRegistration().then(function (r) { if (r) return r.update(); }).catch(function () {});
        };
        window.addEventListener('online', check);
        window.addEventListener('focus', check);
        document.addEventListener('visibilitychange', function () { setTimeout(check, 500); });
        setInterval(check, 600000);
        try { if (window.Telegram && Telegram.WebApp && Telegram.WebApp.onEvent) Telegram.WebApp.onEvent('activated', check); } catch (e2) {}
        /* yangi versiya kutayotgan va shu sahifa allaqachon undan ochilgan bo'lsa (sw.js «ALMASHISH») — ishga tushirish.
           Audio yuklanayotgan yoki o'ynayotgan bo'lsa — keyinroq (uni eski worker berib turibdi) */
        var almash = function () {
          var a = document.querySelectorAll('audio'), i;
          for (i = 0; i < a.length; i++) if (a[i].networkState === 2 || (!a[i].paused && !a[i].ended)) { setTimeout(almash, 10000); return; }
          SWK.getRegistration().then(function (r) {
            if (!r || !r.waiting || !SWK.controller) return;
            var ch = new MessageChannel();
            ch.port1.onmessage = function (e) { if (e.data && e.data.ok && r.waiting) r.waiting.postMessage({ t: 'yangi' }); };
            SWK.controller.postMessage({ t: 'almash' }, [ch.port2]);
          }).catch(function () {});
        };
        ochilgach(2000, almash);
      }
    }
  } catch (e) {}

  /* mahalliy yozuvlarga vaqt belgisi */
  if (KEY) {
    try {
      var orig = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (BLOCK && this === window.localStorage && k === KEY) return;
        orig.call(this, k, v);
        if (this === window.localStorage && k === KEY) {
          orig.call(this, TK, String(Date.now()));
          if (W) { clearTimeout(tm); tm = setTimeout(up, 4000); }
        }
      };
    } catch (e) {}
  }

  function up() {
    if (!W || !KEY) return;
    var now = Date.now();
    if (now - last < 8000) { clearTimeout(tm); tm = setTimeout(up, 8000); return; }
    last = now;
    try {
      var p = JSON.stringify({ t: +(localStorage.getItem(TK) || now), v: localStorage.getItem(KEY) || '' });
      if (p.length < 4000) W.CloudStorage.setItem(CK, p);
    } catch (e) {}
  }

  function pull() {
    W.CloudStorage.getItem(CK, function (err, val) {
      if (err || !val) return;
      try {
        var c = JSON.parse(val), lt = LT0;
        if (c.v && c.t > lt + 1000) {
          localStorage.setItem(KEY, c.v);
          localStorage.setItem(TK, String(c.t));
          if (!sessionStorage.getItem(CK + '-r')) { sessionStorage.setItem(CK + '-r', '1'); BLOCK = true; location.reload(); }
        }
      } catch (e) {}
    });
  }


  /* «Орқага» avval ochiq oynani yopadi (18.11.2026, foydalanuvchi: oyna ichida «орқага» bosilsa darsdan chiqib ketardi).
     Telegram «‹» (Androidda telefon tugmasi ham shu) va chap chetdan surish — orqa(); brauzer/ilovada telefon tugmasi — tarix: oyna ochilganda
     (bosishdan keyin — Chrome bosishsiz qo'shilgan holatni o'tkazib yuboradi) bitta {orqa:1} holat qo'shiladi, oyna yopilsa olib tashlanadi.
     Yo'riqnoma o'ynatkichi (.qs) tarixni o'zi boshqaradi. Majburiy kirish oynasi ro'yxatda yo'q (yopilsa, kirishsiz o'tib ketardi).
     Yangi oyna qo'shilsa — shu ro'yxatga (tepadagi oyna birinchi). docs/texnik.md 1. */
  var ESC = function () { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); };
  var OYNA = [
    ['.qsl', function () { if (window.Qollanma) Qollanma.yop(); }, 1],
    ['#vo', function (e) { e.querySelector('.vo-x').click(); }],                                     /* yo'riqnoma videosi (Vid.och, shu faylning oxirida) */
    ['#bq-o', function (e) { e.querySelector('.bq-x').click(); }],                                   /* pastdan chiqadigan ball oynasi (Ball.oyna; 28.12.2026) — ikki qavat bo'lsa, avval ustidagisi */
    ['#dj', function (e) { e.querySelector('.dj-x').click(); }],                                     /* darsning o'sha joyi (DarsJoy.och, shu faylning oxirida; 29.12.2026) */
    ['#lyd', function (e) { e.querySelector('.ly-x').click(); }],                                    /* dars «Луғат»: «Белгиланганларни ёдлаш» (shell.js; 06.12.2026) */
    ['.tour', function (e) { var x = e.querySelector('.tx'); if (x) x.click(); else e.remove(); }],   /* dars turi */
    ['#ysm.on', function (e) { if (window.yClose) yClose(); else e.classList.remove('on'); }],          /* sarf.html: shakl qanday yasalgani oynasi (03.12.2026) — jadval oynasidan oldin yopiladi */
    ['html:not(.kd) #sh.on', function (e) { e.classList.remove('on'); }],                                 /* dars: so'z / izoh oynasi (kompyuterda — panel, oyna emas: html.kd) */
    ['#tp.on', function (e) { var b = e.querySelector('.bk'); if (b) b.click(); }],                       /* sarf.html: tur oynasi (sarfi sag'ir; 02.12.2026) — jadval oynasi (#sh.on) undan oldin yopiladi */
    ['#app.mq', function () { if (window.qchiq) qchiq(); }],                                              /* sarf.html: bob mashqi to'liq ekranda (29.12.2026) — ustidagi oynalar (#ysm, #sh, #tp) undan oldin yopiladi */
    ['#yp', ESC],                                                                                         /* yol.html: dars, imtihon, kitob oynasi */
    ['#bd.on', ESC],                                                                                      /* yol.html: boblar ro'yxati */
    ['.hpop.on', function (e) { e.classList.remove('on'); var q = document.querySelector('.dh .q'); if (q) q.classList.remove('on'); }],
    ['.spm.on', function (e) { e.classList.remove('on'); }],
    ['#nvs.on', function (e) { e.classList.remove('on'); }],                                             /* nahv.html: «Эъроб аломатлари» катак ойнаси (02.12.2026) */                                             /* pleyer tezligi */
    ['.opts.on', function () { var b = document.getElementById('shb'); if (b) b.click(); }],            /* tinglash.html: sozlamalar va «Дарслар» varag'i (02.12.2026) */
    ['#tqd', function (e) { e.click(); }],                                                                /* takror.html: oldingi kartani ko'rish → «Давом этиш» */
    ['body.tq-ses #yop, body.tq-ses #mq0', function (e) { e.click(); }]                                  /* takror.html: mashg'ulot (✕ kabi yopiladi, «Машқ» qoladi; javoblar har kartada saqlangan). 26.11.2026 */
  ];
  function ochiqOyna(hammasi) {
    for (var i = 0; i < OYNA.length; i++) {
      if (OYNA[i][2] && !hammasi) continue;
      var e = document.querySelector(OYNA[i][0]);
      if (e && e.getClientRects().length) return { e: e, yop: OYNA[i][1] };
    }
    return null;
  }
  var GU = false, TASH = 0;                    /* GU — tarixda oyna holati bor; TASH — o'zimiz qilgan history.back() (popstate e'tiborsiz) */
  /* 22.12.2026 (ish/lugat-joy; foydalanuvchi: «lug'atda bilamanni bosgandan keyin … qatorni boshiga qaytib qolyapti»): «orqaga» tarixi
     qaytarilganda (o'zimiz yoki telefon «orqaga» tugmasi) brauzer sahifani oyna OCHILGAN paytdagi joyiga qaytarar edi (popstate'dan keyin,
     tarixdagi saqlangan joy). takror.html da «Биламан» savoli ochilganda sahifa tepaga chiqadi — yopilgach ro'yxat boshiga tushib qolardi,
     o'quvchi keyin barmoq bilan sursa ham. Endi popstate'dan keyin sahifa kod qo'ygan joyda qoladi (brauzer tiklagan joy ustidan) */
  function joyQol(y) { if (y == null) return; var f = function () { if (Math.abs(window.pageYOffset - y) > 1) window.scrollTo(0, y); }; if (window.requestAnimationFrame) requestAnimationFrame(f); setTimeout(f, 0); }
  var TASH_Y = null;
  /* 08.12.2026: sahifa oyna ochiq paytda o'zi qayta yuklansa (yangi versiya), tarixdagi {orqa:1} holat qoladi, GU esa yo'qolardi — telefon
     «orqaga» tugmasi oynani (takror.html mashg'ulotini) yopmay, bir bosish «yo'qolib», keyingisi sahifadan chiqarardi. Endi holat tanib olinadi:
     oyna ochiq bo'lsa «orqaga» uni yopadi, yopiq bo'lsa ortiqcha holat birinchi bosishda olib tashlanadi (tekshir()). */
  try { GU = !!(history.state && history.state.orqa); } catch (e) {}
  function tekshir() {
    var o = ochiqOyna(false);
    if (o && !GU) { try { history.pushState({ orqa: 1 }, ''); GU = true; } catch (e) {} }
    else if (!o && GU && history.state && history.state.orqa) { GU = false; TASH++; TASH_Y = window.pageYOffset; history.back(); }
    if (W && !HOME) try { if (ochiqOyna(true)) W.BackButton.show(); else W.BackButton.hide(); } catch (e) {}   /* bosh sahifada «‹» faqat oyna ochiqda */
  }
  ['click', 'pointerup', 'touchend', 'keyup'].forEach(function (t) {
    document.addEventListener(t, function () { setTimeout(tekshir, 0); setTimeout(tekshir, 450); }, true);
  });
  addEventListener('popstate', function () {
    if (TASH) { TASH--; joyQol(TASH_Y); TASH_Y = null; return; }
    if (!GU || (history.state && history.state.orqa)) return;   /* ustidagi boshqa holat (yo'riqnoma) olindi — bizniki joyida */
    GU = false;
    var o = ochiqOyna(false); if (o) { o.yop(o.e); joyQol(window.pageYOffset); }   /* oyna yopilgach kod qo'ygan joy (takror.html — ro'yxatdagi o'rni) */
    setTimeout(tekshir, 0);
  });
  function orqa() {
    var o = ochiqOyna(true);
    if (o) { o.yop(o.e); setTimeout(tekshir, 0); return; }
    if (!HOME) { tekshir(); return; }
    document.documentElement.classList.add('go'); location.replace(HOME);
  }

  /* iPhone'dagidek: ekranning chap chetidan o'ngga surib bosh sahifaga qaytish */
  if (HOME) (function () {
    var x0 = 0, y0 = 0, t0 = 0, on = false, lock = 0, dx = 0, b, sh;
    function set(v, anim) {
      b.style.transition = anim ? 'transform .22s ease-out' : 'none';
      b.style.transform = v ? 'translateX(' + v + 'px)' : '';
      sh.style.transition = b.style.transition;
      sh.style.opacity = v ? String(Math.max(0, .35 - v / innerWidth * .35)) : '0';
    }
    document.addEventListener('touchstart', function (e) {
      var t = e.touches[0];
      if (e.touches.length > 1 || t.clientX > 28) return;
      b = document.body;
      if (!sh) { sh = document.createElement('div'); sh.style.cssText = 'position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:2147483646'; document.documentElement.appendChild(sh); }
      x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); on = true; lock = 0; dx = 0;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (!on) return;
      var t = e.touches[0], mx = t.clientX - x0, my = t.clientY - y0;
      if (!lock) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; lock = Math.abs(mx) > Math.abs(my) && mx > 0 ? 1 : 2; }
      if (lock !== 1) { on = false; return; }
      e.preventDefault(); dx = Math.max(0, mx); set(dx);
    }, { passive: false });
    function end() {
      if (!on) return; on = false;
      if (lock !== 1) return;
      var v = dx / Math.max(1, Date.now() - t0);
      if (dx > innerWidth * .33 || (v > .5 && dx > 40)) {
        if (ochiqOyna(true)) { set(0, true); orqa(); return; }   /* oyna ochiq — sahifa joyida, oyna yopiladi */
        set(innerWidth, true);
        document.documentElement.classList.add('go');
        setTimeout(function () { location.replace(HOME); }, 180);
      } else set(0, true);
    }
    document.addEventListener('touchend', end);
    document.addEventListener('touchcancel', end);
    addEventListener('pageshow', function () { if (b) set(0); });
  })();

  /* PLANSHETDA TO'LIQ EKRAN (06.12.2026, foydalanuvchi iPad skrinshoti bilan: «Planshetda kichik ochilyapgan ekan tog'irlasa boladimi» →
     «Qaysi biri yaxshi bolsa qil»; docs/texnik/25-planshet.md). Telegram planshetda mini ilovani kichik suzuvchi oynada ochadi — Telegram 8.0+
     da requestFullscreen bilan butun ekranga. Faqat planshet: platform ios/android va ekranning kichik tomoni ≥ 600px; telefon va kompyuter
     (tdesktop, macos, web) — o'zgarmaydi. Foydalanuvchi to'liq ekrandan o'zi chiqsa — shu ochilishda qayta majburlanmaydi (sessionStorage).
     To'liq ekranda Telegram tugmalari (yopish/orqaga, ⋯) sahifa ustida turadi: html.tg-fs, --tgt = safeAreaInset.top + contentSafeAreaInset.top —
     sahifa shuncha pastdan boshlanadi; tepada tasma #tg-fs (rangi tagidagi narsadan olinadi — yashil tasma ostida yashil); yopishqoq qatorlar
     va to'liq ekranli oynalar tepasi ham shuncha past (yangi yopishqoq qator yoki to'liq ekranli oyna qo'shilsa — shu ro'yxatga). */
  function tolaEkran(w) {
    try {
      var s = window.screen || {}, H = document.documentElement, SK = 'tg-fs-chiqdi';
      if (!(w.platform === 'ios' || w.platform === 'android') || Math.min(s.width || 0, s.height || 0) < 600) return;
      if (!w.isVersionAtLeast || !w.isVersionAtLeast('8.0') || typeof w.requestFullscreen !== 'function' || !w.onEvent) return;
      var fs = !!w.isFullscreen, bar = null, raf = 0, T = 0, P = 'html.tg-fs ';
      var st = document.createElement('style');
      st.textContent = 'html.tg-fs{padding-top:var(--tgt);scroll-padding-top:var(--tgt)}' +
        '#tg-fs{display:none}' + P + '#tg-fs{display:block;position:fixed;left:0;right:0;top:0;height:var(--tgt);z-index:8;pointer-events:none;background:var(--bg,#fbf8f1)}' +
        P + '.lq,' + P + 'body.lo2 .tabs,' + P + '.y-bb,' + P + '.y-biw,' + P + '.tbs{top:var(--tgt)!important}' +   /* dars «Луғат» qidiruvi, yol bob tasmasi, Сарф yorliqlari */
        P + '.lgd{top:calc(52px + var(--tgt))!important}' + P + '.nv-tabs{top:calc(6px + var(--tgt))!important}' +       /* Таркиб ranglari, Эъроб аломатлари */
        P + '#lyd .ly-in{padding-top:calc(var(--tgt) + 6px)!important}' +      /* «Белгиланганларни ёдлаш» (shell.js) */
        P + '.qs-in{padding-top:calc(var(--tgt) + 10px)!important}' +         /* Йўриқнома o'ynatkichi (qollanma.js) */
        P + '.sh .bh{padding-top:max(12px,var(--tgt))!important}' +            /* Сарф to'liq ekranli oynasi */
        'html.tg-fs.kd #sh{top:calc(16px + var(--tgt))!important}' +            /* yotiq planshet (kompyuter tartibi, 24): dars so'z paneli, */
        '@media (min-width:1000px) and (min-height:600px) and (pointer:coarse){html.tg-fs.kq .q-nav{padding-top:calc(22px + var(--tgt))!important}' +   /* chap menyu, */
        'html.tg-fs.kq body:not(.y-ses) .y-cta{top:calc(24px + var(--tgt))!important}html.tg-fs.kq body:not(.y-ses) .y-yon{top:calc(94px + var(--tgt))!important}}';   /* bosh sahifa o'ng ustuni */
      (document.head || H).appendChild(st);
      var rang = function () {                /* tasma rangi — uning ostida chap chetdagi aylanadigan narsaning (to'liq qoplaydigan) foni: butun enli tasma */
        raf = 0;                              /* ostida — o'sha rang, tor ustun (planshetda 560px) ostida — sahifa foni; qotirilgan (fixed) narsalar — */
        if (!bar || !T) return;               /* kompyuter menyusi, siljitgich, oynalar — hisobga olinmaydi */
        var ls = document.elementsFromPoint ? document.elementsFromPoint(2, T + 1) : [document.elementFromPoint(2, T + 1)], c = '';
        for (var i = 0; i < ls.length && !c; i++) {
          var el = ls[i], q = el, fx = false;
          for (; q && q.nodeType === 1; q = q.parentElement) if (getComputedStyle(q).position === 'fixed') { fx = true; break; }
          for (; !fx && el && el.nodeType === 1 && !c; el = el.parentElement) {
            var b = getComputedStyle(el).backgroundColor || '', m = /rgba\([^)]*,\s*([\d.]+)\)/.exec(b) || /\/\s*([\d.]+)\s*\)/.exec(b);
            if (b && b !== 'transparent' && (!m || +m[1] > .9)) c = b;
          }
        }
        bar.style.background = c;
      };
      var kech = function () { if (!raf && T) raf = requestAnimationFrame(rang); };
      var tepa = function () {
        var a = w.safeAreaInset || {}, b = w.contentSafeAreaInset || {};
        T = fs ? Math.round((+a.top || 0) + (+b.top || 0)) : 0;
        if (T) H.style.setProperty('--tgt', T + 'px'); else H.style.removeProperty('--tgt');
        H.classList.toggle('tg-fs', !!T);
        if (T && !bar && document.body) { bar = document.createElement('div'); bar.id = 'tg-fs'; document.body.appendChild(bar); }
        kech();
      };
      w.onEvent('fullscreenChanged', function () {
        if (fs && !w.isFullscreen) { try { sessionStorage.setItem(SK, '1'); } catch (e) {} }   /* o'zi chiqdi */
        fs = !!w.isFullscreen; tepa();
      });
      w.onEvent('fullscreenFailed', function (e) { if (e && e.error === 'ALREADY_FULLSCREEN') { fs = true; tepa(); } });   /* keyingi sahifada */
      w.onEvent('safeAreaChanged', tepa);
      w.onEvent('contentSafeAreaChanged', tepa);
      addEventListener('resize', tepa);
      addEventListener('load', kech);
      document.addEventListener('scroll', kech, { capture: true, passive: true });
      document.addEventListener('click', function () { setTimeout(kech, 350); }, true);   /* oyna ochildi/yopildi, ko'rinish almashdi */
      if (!document.body) document.addEventListener('DOMContentLoaded', tepa);
      tepa();
      var chiq = ''; try { chiq = sessionStorage.getItem(SK) || ''; } catch (e) {}
      if (!fs && !chiq) w.requestFullscreen();
    } catch (e) {}
  }

  function start() {
    var w = window.Telegram && Telegram.WebApp;
    if (!w || !w.initData) return;          /* oddiy brauzer */
    W = w;
    try { w.ready(); w.expand(); } catch (e) {}
    tolaEkran(w);
    if (w.BackButton) {
      try {
        if (HOME) { w.BackButton.show(); w.BackButton.onClick(orqa); }
        else { w.BackButton.hide(); w.BackButton.onClick(orqa); }   /* bosh sahifa: Telegram o'zi yopadi; oyna ochiqda «‹» uni yopadi (tekshir) */
      } catch (e) {}
    }
    if (KEY && w.CloudStorage && w.isVersionAtLeast && w.isVersionAtLeast('6.9')) {
      pull();
      document.addEventListener('visibilitychange', function () { if (document.hidden) { last = 0; up(); } });
    }
    document.documentElement.classList.add('in-tg');
    document.dispatchEvent(new Event('tgready'));
  }

  /* statistika: kim kirgan va hozir kim ishlayapti (Google Sheets'ga) */
  var STAT_URL = 'https://script.google.com/macros/s/AKfycbxksQz-jII6bVIWKgl63gfASBRDr4SGsScYJg0jogaulyzOoVluyGtf6pU1TIZV-ntRcA/exec';
  /* Telegram foydalanuvchisi: skript yuklanmasa ham manzildagi tgWebAppData'dan olinadi */
  function tgUser() {
    try {
      var h = location.hash.slice(1), q = '';
      var m = /(?:^|&)tgWebAppData=([^&]*)/.exec(h);
      if (m) q = decodeURIComponent(m[1]);
      else { var ip = JSON.parse(sessionStorage.getItem('__telegram__initParams') || '{}'); q = ip.tgWebAppData || ''; }
      var um = /(?:^|&)user=([^&]*)/.exec(q);
      return um ? JSON.parse(decodeURIComponent(um[1])) : null;
    } catch (e) { return null; }
  }
  /* brauzer ID: localStorage + cookie (biri o'chsa ham ikkinchisidan tiklanadi) */
  function webId() {
    var r = '';
    try { r = localStorage.getItem('stat-id') || ''; } catch (e) {}
    if (!r) { var c = /(?:^|; )statid=([a-z0-9]+)/.exec(document.cookie); if (c) r = c[1]; }
    if (!r) r = 'web' + Math.random().toString(36).slice(2, 10);
    try { localStorage.setItem('stat-id', r); } catch (e) {}
    try { document.cookie = 'statid=' + r + '; max-age=63072000; path=/; SameSite=Lax'; } catch (e) {}
    return r;
  }
  /* Ismsiz brauzer birinchi kuni sanalmaydi (08.12.2026, foydalanuvchi: «Brauzerlar bu claude orqali kirishlar … yozmaydigan qilsachi» → «Hop»;
     docs/texnik/08-bot.md): Claude ilovasi ichida ochilgan havola har safar yangi brauzer bo'lib, jadvalga bir martalik «(браузер)» qatori
     bo'lib tushardi. Shu brauzer birinchi ko'rilgan kun (Toshkent) — yozilmaydi, keyingi kunlari qaytib kelsa — yoziladi.
     Telegram, oldin Telegram orqali kirgan qurilma (stat-tg) va kodli (akkauntli) qurilma — avvalgidek darhol.
     Eski brauzer (stat-id shu o'zgarishdan oldin bor) — birinchi kun «0», ya'ni darhol sanaladi. Webid ham shu kungacha yaratilmaydi. */
  function yangiBrauzer() {
    var kn = String(Math.floor((Date.now() + 18000000) / 86400000)), b = '';
    try { b = localStorage.getItem('stat-bir') || ''; } catch (e) {}
    if (!b) { var c = /(?:^|; )statbir=(\d+)/.exec(document.cookie); if (c) b = c[1]; }
    if (!b) {
      var eski = ''; try { eski = localStorage.getItem('stat-id') || ''; } catch (e) {}
      b = eski || /(?:^|; )statid=/.test(document.cookie) ? '0' : kn;
    }
    try { localStorage.setItem('stat-bir', b); } catch (e) {}
    try { document.cookie = 'statbir=' + b + '; max-age=63072000; path=/; SameSite=Lax'; } catch (e) {}
    return b === kn;
  }
  function kodli() { try { return /^[a-z0-9]{20,64}$/.test(localStorage.getItem('baza-kod') || ''); } catch (e) { return false; } }
  function stat(t) {
    if (!STAT_URL) return;
    /* avtomatik brauzer (Claude sinovi, bot) va kompyuterdagi nusxa statistikaga yozilmaydi (05.11.2026) */
    if (navigator.webdriver || /Headless|bot|crawl|spider|Lighthouse/i.test(navigator.userAgent) || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)) return;
    try {
      var u = (W && W.initDataUnsafe && W.initDataUnsafe.user) || tgUser(), d;
      if (u) {
        d = { id: 'tg' + u.id, fn: u.first_name || '', ln: u.last_name || '', un: u.username || '' };
        try { localStorage.setItem('stat-tg', JSON.stringify(d)); } catch (e) {}
      } else {
        var o = null; try { o = JSON.parse(localStorage.getItem('stat-tg') || 'null'); } catch (e) {}
        if (o && o.id) d = o;                       /* shu qurilmada oldin Telegram orqali kirgan */
        else if (!kodli() && yangiBrauzer()) return; /* ismsiz brauzer — birinchi kuni yozilmaydi (yuqorida) */
        else d = { id: webId(), fn: '', ln: '', un: '' };
      }
      d.t = t; d.p = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
      fetch(STAT_URL, { method: 'POST', mode: 'no-cors', keepalive: true, body: JSON.stringify(d) }).catch(function () {});
    } catch (e) {}
  }
  /* kunlik kirish — o'z bazamizga ham (08.12.2026; ega uchun «Статистика» sahifasi, docs/texnik/28-statistika.md): qurilma kuniga bir marta.
     Google Sheets'ga yozish (yuqoridagi stat) o'zgarmadi — «Ҳозир» va umumiy son hamon o'sha yerdan. */
  function kir() {
    if (navigator.webdriver || /Headless|bot|crawl|spider|Lighthouse/i.test(navigator.userAgent) || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)) return;
    try {
      var kn = String(Math.floor((Date.now() + 18000000) / 86400000));     /* Toshkent kuni */
      if (localStorage.getItem('stat-kir') === kn) return;
      var u = (W && W.initDataUnsafe && W.initDataUnsafe.user) || tgUser(), k = localStorage.getItem('baza-kod') || '';
      var o = { amal: 'kir', tg: u || localStorage.getItem('baza-tg') ? 1 : 0 };
      if (/^[a-z0-9]{20,64}$/.test(k)) o.kod = k;
      else if (u) o.u = 'tg' + u.id;
      else if (!localStorage.getItem('stat-tg') && yangiBrauzer()) return;   /* ismsiz brauzer — birinchi kuni yo'q (stat-kir yozilmaydi: ertaga yana uriniladi) */
      else o.u = webId();
      fetch(/(^|\.)vercel\.app$/.test(location.hostname) ? '/api/stat' : 'https://nurut-tolib.vercel.app/api/stat',
        { method: 'POST', headers: { 'Content-Type': 'text/plain' }, keepalive: true, body: JSON.stringify(o) })
        .then(function (r) { if (r.ok) try { localStorage.setItem('stat-kir', kn); } catch (e) {} }).catch(function () {});
    } catch (e) {}
  }
  function statStart() {
    stat('open'); kir();
    setInterval(function () { if (!document.hidden) stat('ping'); }, 60000);
  }

  var sc = document.createElement('script');
  sc.src = 'https://telegram.org/js/telegram-web-app.js';
  sc.onload = function () { start(); statStart(); };
  sc.onerror = statStart;
  document.head.appendChild(sc);
})();

/* Audio yuklanishi — haqqoniy holat (12.11.2026; avvalgisi pleyer buferi foizini ko'rsatardi va qotib qolardi).
   Audio o'ynashni kutib qolsa: SW dan so'raladi (message 'aud') — fayl telefondami, yuklanyaptimi, necha foiz.
   • yuklanyapti      → «⬇️ Аудио юкланяпти… N%» (N — faylning haqiqiy yuklangan qismi)
   • telefonda tayyor → pleyer o'zi qayta ulanadi va o'sha joydan davom etadi (heal) — chiqib-kirish shart emas
   • yuklanmadi / internet yo'q → sababi yoziladi + «Юклаш» tugmasi (bosilsa qayta yuklaydi) */
(function () {
  if (window.KZ_RAM) return;   /* kompyuterdagi tashqi ramka — sahifa ichkarida (yuqoridagi «KOMPYUTERDA KATTA KO'RINISH») */
  var box = null, txt = null, btn = null, t = null, cur = null, poll = null, since = 0, heals = 0, lastHeal = 0, tried = false, shownAt = 0;
  function el() {
    if (box) return box;
    box = document.createElement('div');
    box.setAttribute('role', 'status');
    box.style.cssText = 'position:fixed;left:50%;top:calc(10px + var(--tgt,env(safe-area-inset-top)));transform:translateX(-50%);z-index:100;' +
      'background:var(--cd,#fff);color:var(--tx,#1e2a26);border:1px solid var(--bd,#e0dccf);border-radius:999px;padding:6px 8px 6px 14px;' +
      'font:600 13.5px/1.3 system-ui,-apple-system,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.15);display:none;white-space:nowrap;' +
      'align-items:center;gap:10px;max-width:calc(100vw - 24px)';
    txt = document.createElement('span'); txt.style.cssText = 'overflow:hidden;text-overflow:ellipsis;padding-right:6px';
    btn = document.createElement('button'); btn.type = 'button'; btn.textContent = 'Юклаш';
    btn.style.cssText = 'display:none;border:0;border-radius:999px;padding:6px 14px;font:700 13.5px/1.2 system-ui,-apple-system,sans-serif;' +
      'background:var(--ac,#0f7a4f);color:#fff;cursor:pointer';
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (cur) { tried = false; heals = 0; since = Date.now(); set('⬇️ Аудио юкланяпти…', false); ask(cur, true, function (s) { if (!s) heal(cur, true); }); } });
    box.appendChild(txt); box.appendChild(btn);
    (document.body || document.documentElement).appendChild(box);
    return box;
  }
  function set(text, withBtn) { el(); txt.textContent = text; btn.style.display = withBtn ? 'block' : 'none'; box.style.display = 'flex'; if (!shownAt) shownAt = Date.now(); }
  function hide() { clearTimeout(t); t = null; clearInterval(poll); poll = null; cur = null; shownAt = 0; if (box) box.style.display = 'none'; }
  function src(a) { return String(a.currentSrc || a.src || '').split('#')[0].split('?')[0]; }
  /* SW dan holat: cb({cached, loading, got, total}) yoki cb(null) — SW yo'q / javob bermadi */
  function ask(a, start, cb) {
    var c = navigator.serviceWorker && navigator.serviceWorker.controller, done = false;
    function fin(v) { if (!done) { done = true; cb(v); } }
    if (!c || !/\.mp3$/i.test(src(a))) return fin(null);
    try {
      var ch = new MessageChannel();
      ch.port1.onmessage = function (e) { fin(e.data || null); };
      c.postMessage({ t: 'aud', url: src(a), start: !!start }, [ch.port2]);
      setTimeout(function () { fin(null); }, 1500);
    } catch (e) { fin(null); }
  }
  /* pleyerni qayta ulash: joy, tezlik saqlanadi; o'ynayotgan bo'lsa davom etadi */
  function heal(a, force) {
    var now = Date.now();
    if (!force && (heals >= 4 || now - lastHeal < 4000)) return;
    heals++; lastHeal = now;
    var at = a.currentTime || 0, rate = a.playbackRate || 1, want = !a.paused || force || now - playAt < 4000;
    function back() {
      a.removeEventListener('loadedmetadata', back);
      try { if ('progSeek' in window) window.progSeek = true; if (at > 0.05) a.currentTime = at; a.playbackRate = rate; } catch (e) {}
      if (want) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
    }
    a.addEventListener('loadedmetadata', back);
    /* manzilga «?h=…» qo'shiladi: shunchaki load() qilinsa Chrome o'z xotirasidagi eski bo'laklarni (va ularning manbasini)
       qayta ishlatadi — qotish takrorlanadi. Yangi manzil — yangi ulanish. SW va server «?…» ni hisobga olmaydi. */
    try { var u = src(a); if (/\.mp3$/i.test(u)) a.src = u + '?h=' + now.toString(36); else a.load(); } catch (e) {}
    cur = a; since = now; if (!poll) poll = setInterval(tick, 700);
  }
  function tick() {
    var a = cur; if (!a) return;
    var wait = Date.now() - since;
    if (!navigator.onLine) { ask(a, false, function (s) { if (cur !== a) return; if (s && s.cached) heal(a); else set('📵 Интернет йўқ', true); }); return; }
    ask(a, !tried, function (s) {
      if (cur !== a) return;
      tried = true;
      if (!s) { /* SW yo'q (birinchi kirish): foizsiz; uzoq qotsa — qayta ulanadi, bo'lmasa tugma */
        if (wait > 6000 && heals < 2) heal(a);
        set(wait > 15000 ? '⚠️ Аудио юкланмади' : '⏳ Аудио юкланяпти…', wait > 15000); return;
      }
      if (s.cached) { set('⏳ Аудио очиляпти…', false); if (wait > 1200) heal(a); return; }
      if (s.loading) {
        var p = s.total ? Math.min(99, Math.floor(s.got / s.total * 100)) : -1;
        set('⬇️ Аудио юкланяпти…' + (p >= 0 ? ' ' + p + '%' : ''), false); return;
      }
      set('⚠️ Аудио юкланмади', true);
    });
  }
  function wait(ev) {
    var a = ev.target; if (!a || !/^(AUDIO|VIDEO)$/.test(a.tagName)) return;
    if (a.paused && ev.type != 'waiting') return;
    if (ev.type == 'stalled' && a.readyState >= 3) return; /* yetarli yuklangan bo'lsa «stalled» da yozuv chiqmasin */
    if (cur === a) return;
    cur = a; clearTimeout(t); since = Date.now(); heals = 0; tried = false; t0 = a.currentTime;
    t = setTimeout(function () { if (cur === a) { tick(); clearInterval(poll); poll = setInterval(tick, 700); } }, 500);
  }
  var t0 = 0, playAt = 0, errAt = 0;
  document.addEventListener('play', function (ev) { if (ev.target && /^(AUDIO|VIDEO)$/.test(ev.target.tagName)) playAt = Date.now(); }, true);
  function done(ev) {
    if (cur && cur !== ev.target) return;
    var now = Date.now();
    if (ev.type === 'emptied' && now - lastHeal < 3000) return;   /* o'zimiz qayta ulayapmiz */
    if (ev.type === 'pause' && now - errAt < 1500) return;        /* xatodan keyin brauzer o'zi to'xtatdi — foydalanuvchi emas */
    hide();
  }
  /* pleyer xato bersa (ulanish uzildi, javob mos kelmadi): foydalanuvchi o'ynatmoqchi bo'lgan bo'lsa — o'zi qayta ulanadi */
  function fail(ev) {
    var a = ev.target; if (!a || !/^(AUDIO|VIDEO)$/.test(a.tagName)) return;
    var now = Date.now(), want = !a.paused || cur === a || now - playAt < 4000;
    if (!want) return;
    errAt = now;
    if (cur !== a) { cur = a; since = now; heals = 0; tried = false; t0 = a.currentTime; }
    if (heals < 3 && navigator.onLine) { set('⏳ Аудио очиляпти…', false); heals++; lastHeal = 0; heal(a, true); }
    else { clearInterval(poll); poll = setInterval(tick, 700); tick(); }
  }
  document.addEventListener('waiting', wait, true);
  document.addEventListener('stalled', wait, true);
  ['playing', 'canplaythrough', 'pause', 'ended', 'emptied'].forEach(function (n) { document.addEventListener(n, done, true); });
  document.addEventListener('error', fail, true);
  /* audio vaqti oldinga yursa — yozuv yopiladi */
  document.addEventListener('timeupdate', function (ev) {
    var a = ev.target; if (cur !== a) return;
    if (!a.paused && !a.seeking && a.currentTime > t0 + 0.3 && a.readyState >= 3) hide(); else if (a.seeking || a.currentTime < t0) t0 = a.currentTime;
  }, true);
  window.addEventListener('online', function () { if (cur) { tried = false; tick(); } });
})();

/* BALL (26.11.2026, foydalanuvchi: «qancha ko'p foydalansa, shuncha ball»; qoida — takror.js REY, docs/texnik.md 19). takror.js'ni
   yuklamaydigan sahifalar (dars, Сарф, Эшитиш) javobni shu yerdan takror jurnaliga yozadi; ball serverda va «Рейтинг»da jurnaldan
   hisoblanadi. Shu yerda: yozish (o'qib-qo'shib-yozish — boshqa sahifa yozganini o'chirmaydi), ball ko'rinishi, tinglash vaqti.
   28.11.2026 (foydalanuvchi: «qilinsin va necha kun qolganini bilinib tursin … nima qancha ball berishi yo'riqnomalar bo'lishi kerak. Va ball
   olganda odam ekranda rag'batlanadigan, ball berilganini ko'rsatadigan bir motion … chiqadigan bo'lsin»):
   - savol (xd…, xs…) — kunning birinchi javobi, yangi ham, takror ham 10 (28.12.2026 gacha takrori 3 edi — REY.TAK;
     foydalanuvchi: «birinchi topganda buncha, keyin topsa buncha emas, hammasini bir xil qilgan yaxshi»; takror.js kunHisob bilan bir xil — olsa);
   - ko'rinish (28.12.2026 dan 3D belgilar — pastda BELGI): uch() — tanga aylanib sakraydi va «+10» bilan 1 soniyada uchib ketadi; katta() — bonus: dars
     (kitob va yulduz), bob (medal), kitob (kubok), 🔥 olov (gulxan) — nurlar, sanaladigan son, konfetti (bosilsa yopiladi, navbat bilan); toast() — tepada «Сўз «Биламан»га
     чиқди +50», «Сўз «Мустаҳкам» бўлди +100» (ketma-ket bo'lsa son qo'shiladi, ekranni to'smaydi); Telegram'da tebranish; prefers-reduced-motion — harakatsiz;
   - olov(): bugun seriya sharti bajarilganda bir marta «Бугунги олов ёнди!» (takror.js kunlik; yuklanmagan bo'lsa — o'zi yuklaydi);
   - qoida(): «Баллар» oynasi — nimaga qancha ball; yangi qoidagacha necha kun qolgani (qoldi()); [data-bq] bosilsa ochiladi. */
(function () {
  if (window.KZ_RAM || window.JOY) return;   /* kompyuterdagi tashqi ramka — sahifa ichkarida (yuqoridagi «KOMPYUTERDA KATTA KO'RINISH»); JOY — faqat ko'rish (tepada) */
  var DAN = 1795978800000, TZ = 5 * 3600000, TEZ = 700, B = 10, ESH = 10, ESH_MAX = 20, ESH_DAQ = 5, ESH_DAQ2 = 20, ESH_DAN = 1797188400000, ESH_DAQ3 = 100, ESH_DAN3 = 1799002800000,
    HFT = 1799002800000, DARS = 500, BOB3 = 2000, KITOB3 = { 1: 10000, 2: 20000 };   /* takror.js REY bilan bir xil */
  function eNarx(t) { return t >= ESH_DAN3 ? ESH_DAQ3 : t >= ESH_DAN ? ESH_DAQ2 : ESH_DAQ; }   /* tinglash daqiqasi bali: 04.01.2027 dushanbadan — 100 (30.12.2026), 14.12.2026 dan — 20, oldin — 5 */
  var SN = /\/sinov-[^\/]*$/.test(location.pathname), KJ = SN ? 'takror-sinov-j' : 'takror-j', KE = SN ? 'ball-sinov-eshit' : 'ball-eshit',
    KO = SN ? 'ball-sinov-olov' : 'ball-olov';
  var LS = null; try { LS = window.localStorage; } catch (e) {}
  function L(k) { try { return LS ? LS.getItem(k) : null; } catch (e) { return null; } }
  function S(k, v) { try { if (LS) LS.setItem(k, v); } catch (e) {} }
  function kun(t) { return Math.floor((t + TZ) / 864e5); }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* HAFTALIK BALL (02.01.2027, ish/ball-hafta; qoida — takror.js «HAFTALIK BALL»): HFT dan dars (xh<dars>) va yakunlar (xy<kalit>) balli haftasiga bir marta.
     hft() — kuchga kirganmi; hafta(k) — shu hafta olinganmi; hBal(k) — necha ball; hBel(k, sinf) — belgi: sariq «+500» (olinmagan) yoki yashil «500 ✓» */
  function hb(t) { var d = kun(t); return (d - ((d + 3) % 7)) * 864e5 - TZ; }
  if (window.KORISH) HFT = Math.min(HFT, hb(Date.now()));
  function hft() { return Date.now() >= HFT; }
  function hafta(k) { var t0 = Math.max(HFT, hb(Date.now())); return ol().some(function (e) { return e && e[0] === k && e[1] >= t0; }); }
  function hBal(k) { return k.slice(0, 2) === 'xh' ? DARS : k.charAt(2) === 'K' ? KITOB3[k.slice(3)] || KITOB3[2] : BOB3; }
  function ming(n) { return n > 9999 ? String(n).replace(/(\d)(?=(\d{3})+$)/g, '$1\u00A0') : String(n); }
  function hBel(k, c) { if (!hft()) return ''; var o = hafta(k), n = ming(hBal(k)); css(); return '<span class="' + (c || 'qhb') + (o ? ' ol' : '') + '">' + (o ? n + ' ✓' : '+' + n) + '</span>'; }
  function ol() { try { return (JSON.parse(LS.getItem(KJ) || '{}') || {}).j || []; } catch (e) { return []; } }
  function qosh(e) {
    if (!LS) return;
    try { var j = ol(); j.push(e); LS.setItem(KJ, JSON.stringify({ v: 1, j: j })); if (!LS.getItem('baza-oz')) LS.setItem('baza-oz', String(Date.now())); } catch (x) {}
    if (!window.Baza && !YZ) { YZ = 1; setTimeout(function () { bazaOl(function () {}); }, 3000); }
  }
  /* NATIJANI SERVERGA DARHOL YUBORISH (31.12.2026, ish/ball-sinx; foydalanuvchi: «Nega odamni o'ziga boshqacha ball, boshqalarda boshqacha ball
     ko'rsatyapti» → «To'g'irla»): dars, Сарф, Эшитиш sahifalarida baza.js yo'q — ball bosh sahifa ochilguncha telefonda qolardi. Endi: mashq
     natijasi chiqqanda (shell.js natija80, sarf.html qres, yol.html yakNatija) — yubor(); shu sahifadan chiqilganda / ilova yopilganda — oxirgi
     yuborishdan 3 daqiqa o'tgan bo'lsa (baza.js YOZ kabi). Har javobda yuborilmaydi — ombor chegarasi (Upstash). baza.js bu yerda «jim»
     (BAZA_JIM) — o'zi kuzatmaydi, faqat chaqirilganda yuboradi; ko'rish va sinov sahifalarida ishlamaydi */
  var YZ = 0;
  function bazaOl(cb) {
    if (window.Baza) return cb();
    if (SN || window.KORISH) return;
    window.BAZA_JIM = 1;
    var s = document.createElement('script'); s.src = ASOS + 'baza.js'; s.onload = function () { if (window.Baza) cb(); }; document.head.appendChild(s);
  }
  function yubHoz() { if (L('baza-oz')) bazaOl(function () { try { Baza.sinx(); } catch (e) {} }); }
  function yubor(ms) { setTimeout(yubHoz, ms || 0); }
  document.addEventListener('visibilitychange', function () { if (YZ && document.hidden && Date.now() - (+L('baza-t') || 0) > 3 * 60000) yubHoz(); });
  /* yangi qoida kuchga kirganmi (30.11.2026); ko'rish va sinov manzillarida — hozirdan («+10» ko'rinsin) */
  function faol() { return Date.now() >= DAN || !/(^|\.)nurut-tolib\.vercel\.app$/.test(location.hostname); }
  /* yangi qoidagacha necha kun (Toshkent kuni bilan; 0 — kuchda) */
  function qoldi() { var t = Date.now(); return t >= DAN ? 0 : Math.max(1, kun(DAN) - kun(t)); }
  function tezmi(ms) { return ms > 0 && ms < TEZ; }
  function savolmi(k) { return /^x[dis]/.test(k); }
  /* shu TO'G'RI javob qancha ball beradi (takror.js kunHisob bilan bir xil; j — yangi yozuvdan oldingi jurnal):
     savol — bugun bu savolga javob berilgan bo'lsa 0, aks holda B; boshqasi — bugun hali ball bermagan bo'lsa B */
  function olsa(j, k, ms, t) {
    if (tezmi(ms) || (/^x[di]/.test(k) && (t || Date.now()) >= HFT)) return 0;   /* «Эъроб» va yakun javobi — HFT dan alohida ball yo'q (darsYech, yakNatija) */
    var d = kun(t || Date.now()), x = (j || []).filter(function (e) { return e && e[0] === k && typeof e[1] === 'number'; }).sort(function (a, b) { return a[1] - b[1]; }), i;
    if (!savolmi(k)) { for (i = 0; i < x.length; i++) if (x[i][2] === 3 && kun(x[i][1]) === d && !tezmi(x[i][3])) return 0; return B; }
    var kd = {};
    for (i = 0; i < x.length; i++) { var dd = kun(x[i][1]); if (kd[dd]) continue; kd[dd] = 1; if (dd === d) return 0; }
    return B;
  }
  var XY = null, XT = 0, TR = 0;                               /* oxirgi bosilgan joy — «+10» o'sha yerdan chiqadi */
  document.addEventListener('pointerdown', function (e) { XY = [e.clientX, e.clientY]; XT = Date.now(); if (!TR) { TR = 1; rasm('tanga', function () {}); } }, true);
  function kam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function hapt(k) { try { var h = window.Telegram && Telegram.WebApp && Telegram.WebApp.HapticFeedback; if (h) { if (k) h.notificationOccurred('success'); else h.impactOccurred('light'); } } catch (e) {} }
  /* 3D belgilar (28.12.2026, foydalanuvchi: «Ball olganda chiqadigan belgilarniham takomillashtir»): src/build/belgi/yig.py chizadi. Rasm yuklanmasa
     (internet yo'q, keshda ham yo'q) — pastdagi chizma (IKON) chiqadi */
  var ASOS = ((document.currentScript || {}).src || '').replace(/[^\/]*$/, ''),
    BELGI = { tanga: 'ball-tanga-70322c9d.webp', dars: 'ball-dars-c5700c7a.webp', bob: 'ball-bob-99faa915.webp', kitob: 'ball-kitob-6d41ce79.webp', soz: 'ball-soz-562a81a1.webp', mus: 'ball-mus-33ede9cf.webp',
      olov: 'olov-h-7510007e.webp', otin: 'olov-o-26b2df9d.webp', olovk: 'olov-k-0131b768.webp' }, BOR = {};
  function rasm(k, cb, ms) {                           /* rasm tayyor bo'lsa cb(true); ms (sukut 900) da kelmasa — cb(false) */
    if (BOR[k]) return cb(true);
    var i = new Image(), t = setTimeout(function () { t = 0; cb(false); }, ms || 900);
    i.onload = function () { BOR[k] = i; if (t) { clearTimeout(t); cb(true); } };
    i.onerror = function () { if (t) { clearTimeout(t); cb(false); } };
    i.src = ASOS + BELGI[k];
  }
  function U(k) { return 'url(' + ASOS + BELGI[k] + ')'; }
  var TANGA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.2" fill="#f2a900"/><circle cx="12" cy="12" r="9" fill="#ffd34d" stroke="#e39600" stroke-width="1.1"/>' +
    '<path d="M12 6.4l1.65 3.35 3.7.54-2.68 2.6.63 3.68L12 14.85l-3.3 1.72.63-3.68-2.68-2.6 3.7-.54z" fill="#e08c00"/></svg>';
  var IKON = {
    dars: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.86 6.5 19.75l1.05-6.12L3.1 9.3l6.15-.9z" fill="#fff" stroke="#b86e00" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    bob: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2.5h4l1 4.5-3 1zM17 2.5h-4l-1 4.5 3 1z" fill="#2f8f5b"/><circle cx="12" cy="14.5" r="7" fill="#fff" stroke="#b86e00" stroke-width="1.3"/>' +
      '<path d="M12 10.6l1.2 2.45 2.7.4-1.95 1.9.46 2.68L12 16.76l-2.41 1.27.46-2.68-1.95-1.9 2.7-.4z" fill="#e08c00"/></svg>',
    kitob: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5.5a5 5 0 0 1-10 0z" fill="#fff" stroke="#b86e00" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M7 5H4.2v1.6A3.4 3.4 0 0 0 7.3 10M17 5h2.8v1.6a3.4 3.4 0 0 1-3.1 3.4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M12 13.5v3.3M8.2 20.5h7.6l-.9-3.7H9.1z" fill="#fff" stroke="#b86e00" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    soz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l6.5 7h-4v8.5h-5V11h-4z" fill="#fff" stroke="#b86e00" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    mus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 2.6v5.6c0 4.4-2.9 7.9-7 9.8-4.1-1.9-7-5.4-7-9.8V5.6z" fill="#fff" stroke="#b86e00" stroke-width="1.3" stroke-linejoin="round"/><path d="M8.7 12.1l2.4 2.4 4.3-4.8" fill="none" stroke="#b86e00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    olov: '<span class="bt-e">🔥</span>'
  };
  var RANG = ['#f6c343', '#ef8a3a', '#3fb27f', '#5b9cf0', '#e75d7c', '#a678e8', '#ffd966'];
  function css() {
    if (document.getElementById('ball-css')) return;
    var s = document.createElement('style'); s.id = 'ball-css';
    var F = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif', ZM = 'radial-gradient(circle at 34% 28%,#fff6c2,#f9c935 46%,#dc9a08)';
    s.textContent =
      /* kichik: 3D tanga aylanib sakraydi, yonida «+10» — fonsiz, javob matnini yopmaydi */
      /* haftalik ball belgisi (02.01.2027): savol oynasi tepasida (savol.js nav, yol.html yakSavol) va bosh sahifa qatorlarida (.y-hbl — yol.html) */
      '.qhb,.y-hbl{display:inline-block;box-sizing:border-box;height:20px;padding:0 8px;border-radius:10px;background:linear-gradient(180deg,#fffbe8,#ffe9a8);box-shadow:0 0 0 1px rgba(226,154,0,.55);color:#8a4f00;' +
      'font:800 12px/20px system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;white-space:nowrap;font-variant-numeric:tabular-nums}.qhb.ol,.y-hbl.ol{background:rgba(22,163,74,.13);box-shadow:none;color:var(--y-ok,#15803d)}' +
      'html[data-theme="dark"] .qhb.ol{color:#4ade80}@media (prefers-color-scheme:dark){html:not([data-theme="light"]) .qhb.ol{color:#4ade80}}' +
      '.bu-t{position:absolute;left:0;top:0;margin:-14px}' +
      '.bu{position:fixed;z-index:2147483000;pointer-events:none;width:0;height:0}' +
      '.bu-p{position:absolute;left:0;top:0;display:flex;align-items:center;gap:4px;font:900 23px/1 ' + F + ';color:#e07f00;white-space:nowrap;font-variant-numeric:tabular-nums;' +
      'text-shadow:0 0 3px #fff,0 0 3px #fff,2px 0 0 #fff,-2px 0 0 #fff,0 2px 0 #fff,0 -2px 0 #fff,1.5px 1.5px 0 #fff,-1.5px 1.5px 0 #fff,1.5px -1.5px 0 #fff,-1.5px -1.5px 0 #fff,0 5px 10px rgba(120,70,0,.35);transform:translate(-50%,-50%);animation:buP 1s forwards}' +
      '.bu-c{width:34px;height:34px;display:block;filter:drop-shadow(0 4px 5px rgba(140,80,0,.35))}.bu-c svg{display:block;width:100%;height:100%;animation:buC .75s ease-out}' +
      '.bu-c.r3{background:' + U('tanga') + ' 0 0/1600% 100% no-repeat;animation:bu3 .4s steps(16,jump-none) 2}@keyframes bu3{from{background-position:0 0}to{background-position:100% 0}}' +
      '.bu-r{position:absolute;left:-34px;top:-34px;width:68px;height:68px;box-sizing:border-box;border-radius:50%;border:3px solid #ffc83d;opacity:0;animation:buR .6s ease-out forwards}' +
      '.bu-s{position:absolute;left:-6px;top:-6px;width:12px;height:12px;background:#ffc23a;clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);opacity:0;animation:buS .75s ease-out forwards}.bu-s:nth-of-type(odd){background:#ff8f3f;width:8px;height:8px;left:-4px;top:-4px}' +
      '@keyframes buP{0%{opacity:0;transform:translate(-50%,-20%) scale(.35);animation-timing-function:cubic-bezier(.2,.8,.3,1)}16%{opacity:1;transform:translate(-50%,-105%) scale(1.16);animation-timing-function:ease-in-out}28%{transform:translate(-50%,-120%) scale(1);animation-timing-function:linear}68%{opacity:1;transform:translate(-50%,-235%) scale(1);animation-timing-function:ease-in}100%{opacity:0;transform:translate(-50%,-345%) scale(.9)}}' +
      '@keyframes buC{from{transform:rotateY(0)}to{transform:rotateY(720deg)}}' +
      '@keyframes buR{0%{opacity:.95;transform:scale(.2)}100%{opacity:0;transform:scale(1.7)}}' +
      '@keyframes buS{0%{opacity:1;transform:rotate(var(--a)) translateY(0) scale(.4)}65%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(-56px) scale(1)}}' +
      /* katta: bonus */
      '.bt{position:fixed;inset:0;z-index:2147483001;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;' +
      'background:radial-gradient(circle at 50% 46%,rgba(255,210,90,.30),rgba(0,0,0,.5) 72%);animation:btF .3s ease-out}.bt.ket{animation:btK .35s ease-in forwards}' +
      '.bt-w{position:relative;display:flex;justify-content:center}' +
      '.bt-nur{position:absolute;left:50%;top:0;width:380px;height:380px;margin:-190px 0 0 -190px;border-radius:50%;pointer-events:none;' +
      'background:repeating-conic-gradient(rgba(255,206,70,.6) 0 9deg,transparent 9deg 30deg);-webkit-mask:radial-gradient(circle,#000 22%,transparent 66%);mask:radial-gradient(circle,#000 22%,transparent 66%);animation:btN 7s linear infinite}' +
      '.bt{--b:132px}.bt.d2{--b:156px}.bt.d3{--b:186px}.bt-k{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:232px;max-width:80vw;margin-top:calc(var(--b)*.62);padding:calc(var(--b)*.56) 28px 22px;box-sizing:border-box;border-radius:28px;' +
      'background:linear-gradient(180deg,#fffdf4,#fff0c4);box-shadow:0 22px 50px rgba(0,0,0,.35),0 0 0 2px rgba(238,176,36,.65);text-align:center;color:#5a3900;font-family:' + F + ';animation:btP .6s cubic-bezier(.2,1.45,.4,1)}' +
      '.bt-m{position:absolute;left:50%;top:calc(var(--b)*-.62);width:var(--b);height:calc(var(--b)*1.139);margin-left:calc(var(--b)*-.5);display:flex;align-items:center;justify-content:center;animation:btM .8s cubic-bezier(.2,1.3,.4,1)}' +
      '.bt-m::before{content:"";position:absolute;left:14%;right:14%;bottom:-3%;height:12%;border-radius:50%;background:radial-gradient(closest-side,rgba(120,70,0,.38),transparent)}' +
      '.bt-m>i{position:absolute;inset:0;filter:drop-shadow(0 6px 8px rgba(120,70,0,.28))}' + ['dars', 'bob', 'kitob'].map(function (k) { return '.bt-m>i.' + k + '{background:' + U(k) + ' 100% 0/1600% 100% no-repeat;animation:bt3 1s steps(16,jump-none)}'; }).join('') +
      '@keyframes bt3{from{background-position:0 0}to{background-position:100% 0}}' +
      /* rasm kelmasa — avvalgi yassi medal */
      '.bt-m>s{width:calc(var(--b)*.7);height:calc(var(--b)*.7);border-radius:50%;background:' + ZM + ';box-shadow:0 8px 20px rgba(196,124,0,.45),inset 0 -4px 0 rgba(0,0,0,.12),0 0 0 4px #fffaf0;display:flex;align-items:center;justify-content:center;text-decoration:none}.bt-m>s svg{width:60%;height:60%}' +
      /* olov — «Рейтинг»dagi gulxanning o'zi, kichikdan yonib o'sadi */
      '.bt-g,.bt-g i{position:absolute;inset:0}.bt-g .o{background:' + U('otin') + ' 0 0/200% 100%}.bt-g .o.f{background-position:100% 0}.bt-g span{position:absolute;inset:0;overflow:hidden;transform-origin:50% 88%;animation:btO 1s .15s cubic-bezier(.3,1.5,.5,1) backwards}' +
      '.bt-g span i{right:auto;width:1600%;background:' + U('olov') + ' 0 0/100% 100%;animation:btH 1.1s steps(16) infinite}@keyframes btO{from{transform:scale(.12)}}@keyframes btH{to{transform:translateX(-100%)}}' +
      '.bt.ol .bt-n{color:#e8590c;text-shadow:0 2px 0 #fff,0 5px 14px rgba(232,89,12,.35)}.bt-s img{width:17px;height:17px;vertical-align:-3px}' +
      '.bt.d2 .bt-n{font-size:52px}.bt.d3 .bt-n{font-size:60px}.bt.d3 .bt-k{background:linear-gradient(180deg,#fffdf0,#ffe59a);box-shadow:0 24px 56px rgba(0,0,0,.4),0 0 0 4px #f3b62c,0 0 0 8px rgba(255,236,170,.55)}.bt.d3 .bt-t{font-size:19px}' +
      '.bt.d2 .bt-nur{width:460px;height:460px;margin:-230px 0 0 -230px}.bt.d3 .bt-nur{width:600px;height:600px;margin:-300px 0 0 -300px}.bt.d1 .bt-nur{opacity:.7}' +
      '.bt-n{font-size:46px;line-height:1.05;font-weight:900;color:#e38700;letter-spacing:.01em;font-variant-numeric:tabular-nums;text-shadow:0 2px 0 #fff,0 5px 14px rgba(227,135,0,.35)}' +
      '.bt-t{font-size:17.5px;line-height:1.3;font-weight:800}.bt-s{font-size:13.5px;line-height:1.35;color:#87652a}' +
      '.bt-q{position:absolute;top:-18px;width:9px;height:14px;border-radius:2px;opacity:0;pointer-events:none;animation:btQ var(--d) cubic-bezier(.25,.6,.45,1) var(--k) forwards}.bt-q:nth-of-type(3n){border-radius:50%;width:10px;height:10px}' +
      '@keyframes btF{from{opacity:0}}@keyframes btK{to{opacity:0}}' +
      '@keyframes btP{0%{opacity:0;transform:scale(.5) translateY(30px)}100%{opacity:1;transform:none}}' +
      '@keyframes btN{to{transform:rotate(360deg)}}' +
      '@keyframes btM{0%{transform:translateY(70px) scale(0)}60%{transform:translateY(-10px) scale(1.1)}100%{transform:none}}' +
      '@keyframes btQ{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:.85;transform:translate(var(--x),108vh) rotate(var(--r))}}' +
      /* toast: so'z «Биламан»ga chiqdi */
      '.bk{position:fixed;left:50%;top:calc(12px + var(--tgt,env(safe-area-inset-top,0px)));z-index:2147483001;pointer-events:none;display:flex;align-items:center;gap:10px;max-width:92vw;padding:7px 16px 7px 7px;box-sizing:border-box;border-radius:999px;' +
      'background:linear-gradient(180deg,#fffbef,#ffe8a6);box-shadow:0 10px 28px rgba(0,0,0,.22),0 0 0 1.5px rgba(230,160,20,.6);color:#5a3900;font:700 14.5px/1.25 ' + F + ';white-space:nowrap;' +
      'transform:translate(-50%,-150%);opacity:0;transition:transform .45s cubic-bezier(.2,1.35,.4,1),opacity .25s}.bk.on{transform:translate(-50%,0);opacity:1}.bk.ket{transform:translate(-50%,-60%);opacity:0}' +
      '.bk-m{flex:none;width:52px;height:52px;margin:-10px -2px -10px -6px;background:center/contain no-repeat;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}.bk.on .bk-m{animation:bkM .7s .15s cubic-bezier(.2,1.4,.4,1) backwards}@keyframes bkM{from{transform:scale(0) rotate(-50deg)}}' +
      '.bk-m.soz{background-image:' + U('soz') + '}.bk-m.mus{background-image:' + U('mus') + '}' +
      '.bk.soz{background:linear-gradient(180deg,#f3fcf7,#c9eed9);box-shadow:0 10px 28px rgba(0,0,0,.22),0 0 0 1.5px rgba(38,150,92,.55);color:#0f4a2e}.bk.soz b{color:#12804c}' +
      '.bk.mus{background:linear-gradient(180deg,#f4f8ff,#cfe0ff);box-shadow:0 10px 28px rgba(0,0,0,.22),0 0 0 1.5px rgba(54,112,220,.55);color:#173a7c}.bk.mus b{color:#1f57c8}' +
      '.bk span{overflow:hidden;text-overflow:ellipsis}.bk b{flex:none;font-size:20px;font-weight:900;color:#e38700;font-variant-numeric:tabular-nums}.bk b.zarb{animation:bkZ .4s ease-out}' +
      '@keyframes bkZ{50%{transform:scale(1.35)}}@media (max-width:350px){.bk{gap:6px;padding-right:12px;font-size:13px;width:max-content;white-space:normal}.bk-m{width:44px;height:44px;margin:-8px 0 -8px -5px}.bk b{font-size:18px}}' +
      '@media (prefers-reduced-motion:reduce){.bu-p{animation:buPR 1s linear forwards}.bu-c,.bu-c.r3,.bu-c svg,.bt-k,.bt-m,.bt-m>i,.bt-g span,.bt-g span i,.bk.on .bk-m,.bk b.zarb{animation:none!important}.bu-r,.bu-s,.bt-nur,.bt-q{display:none}.bk{transition:opacity .2s}' +
      '@keyframes buPR{0%,70%{opacity:1}100%{opacity:0}}}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* kichik ball: tanga aylanib sakraydi, yulduzchalar sochiladi, «+10» bilan birga yuqoriga uchib ketadi — 1 soniya, matn ustida turib qolmaydi (kuniga yuzlab marta
     chiqadi); el — tugma (bo'lmasa oxirgi bosilgan joy) */
  function uch(n, el) {
    if (!n || !faol() || !document.body) return;
    css();
    var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null, x, y, i;
    if (r && r.width) { x = r.left + r.width / 2; y = r.top + 4; }
    else if (XY && Date.now() - XT < 2500) { x = XY[0]; y = XY[1] - 26; }
    else { x = innerWidth / 2; y = innerHeight * 0.45; }
    rasm('tanga', function (bor) {
      var d = document.createElement('div'), h = '<i class="bu-r"></i>';
      for (i = 0; i < 8; i++) h += '<i class="bu-s" style="--a:' + (i * 45 + 22) + 'deg;animation-delay:' + (i % 2 ? 40 : 0) + 'ms"></i>';
      d.className = 'bu'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = h + '<span class="bu-p"><span class="bu-c' + (bor ? ' r3">' : '">' + TANGA) + '</span>+' + n + '</span>';
      d.style.left = Math.max(64, Math.min(innerWidth - 64, x)) + 'px'; d.style.top = Math.max(76, y) + 'px';
      document.body.appendChild(d); hapt(0);
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 1100);
    }, 300);
  }
  /* HFT dan «Эъроб» / yakun savoli: javobga alohida ball yo'q — tanga raqamsiz, tepadagi sariq «+500» belgisiga uchib tushadi (belgi yo'q yoki shu hafta
     olingan bo'lsa — hech narsa) */
  function tangaga(el) {
    var q = document.querySelector('.qhb:not(.ol)'), r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null, p, x, y;
    if (!q || !faol() || kam() || !q.animate || !(p = q.getBoundingClientRect()).width) return;
    css();
    if (r && r.width) { x = r.left + r.width / 2; y = r.top + r.height / 2; } else if (XY) { x = XY[0]; y = XY[1]; } else return;
    rasm('tanga', function (bor) {
      var d = document.createElement('div'), dx = p.left + p.width / 2 - x, dy = p.top + p.height / 2 - y;
      d.className = 'bu'; d.setAttribute('aria-hidden', 'true'); d.style.left = x + 'px'; d.style.top = y + 'px';
      d.innerHTML = '<span class="bu-c bu-t' + (bor ? ' r3">' : '">' + TANGA) + '</span>';
      document.body.appendChild(d);
      var a = d.animate([{ transform: 'translate(0,0) scale(.5)', opacity: 0 }, { transform: 'translate(0,-34px) scale(1.15)', opacity: 1, offset: .25 },
        { transform: 'translate(' + dx * .6 + 'px,' + (dy * .6 - 30) + 'px) scale(1)', opacity: 1, offset: .65 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.5)', opacity: .9 }], { duration: 620, easing: 'cubic-bezier(.4,0,.5,1)' }),
        ol_ = function () { if (!d.parentNode) return; d.parentNode.removeChild(d); var z = document.querySelector('.qhb:not(.ol)'); if (z) z.animate([{ scale: '1' }, { scale: '1.22' }, { scale: '1' }], { duration: 260 }); };
      a.onfinish = ol_; setTimeout(ol_, 900); hapt(0);
    }, 300);
  }
  /* katta bonus — o'rtada 3D belgi (o.i: dars | bob | kitob | olov), nurlar, son 0 dan sanaladi, konfetti; o.t — sarlavha, o.s — ostidagi yozuv.
     Bir nechtasi bo'lsa — navbat bilan; bosilsa yoki 2,6–3,6 s dan keyin (kattasi uzoqroq) yopiladi */
  var NAV = [], BAND = false;
  function katta(n, o) {
    if (!n || !faol() || !document.body) return;
    NAV.push([n, o || {}]); if (!BAND) keyingi();
  }
  function keyingi() {
    var x = NAV.shift(); if (!x) { BAND = false; return; }
    BAND = true; css();
    var i = BELGI[x[1].i] ? x[1].i : 'dars';
    rasm(i, function (bor) { if (i === 'olov' && bor) rasm('otin', function (b) { chiq(x, i, b); }); else chiq(x, i, bor); });
  }
  /* bi — belgi turi; bor — 3D rasmi tayyor. Mukofot kattalashgan sari belgi, son, nurlar va konfetti ham kattalashadi (d1 dars, olov | d2 bob | d3 kitob) */
  function chiq(x, bi, bor) {
    var n = x[0], o = x[1], km = kam(), d = document.createElement('div'), i, h = '', dj = bi === 'kitob' ? 3 : bi === 'bob' ? 2 : 1;
    if (!km) for (i = 0; i < [0, 24, 40, 70][dj]; i++) h += '<i class="bt-q" style="left:' + Math.round(3 + Math.random() * 94) + '%;--x:' + Math.round(Math.random() * 120 - 60) + 'px;--r:' + Math.round(Math.random() * 1080 - 540) +
      'deg;--d:' + (1.1 + Math.random() * 0.9).toFixed(2) + 's;--k:' + (Math.random() * 0.35).toFixed(2) + 's;background:' + RANG[i % RANG.length] + '"></i>';
    d.className = 'bt d' + dj + (bi === 'olov' ? ' ol' : ''); d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite');
    d.innerHTML = h + '<div class="bt-w"><div class="bt-nur"></div><div class="bt-k"><div class="bt-m">' + (!bor ? '<s>' + IKON[bi] + '</s>' : bi === 'olov' ? '<div class="bt-g"><i class="o"></i><span><i></i></span><i class="o f"></i></div>' : '<i class="' + bi + '"></i>') + '</div><b class="bt-n">+' + (km ? ming(n) : 0) + '</b>' +
      '<span class="bt-t">' + esc(o.t || '') + '</span>' + (o.s ? '<small class="bt-s">' + esc(o.s).replace('🔥', '<img src="' + ASOS + BELGI.olovk + '" alt="🔥">') + '</small>' : '') + '</div></div>';
    document.body.appendChild(d); hapt(1);
    if (!km) {
      var nb = d.querySelector('.bt-n'), t0 = 0;
      var f = function (ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 700); nb.textContent = '+' + ming(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); };
      setTimeout(function () { requestAnimationFrame(f); }, 200);
    }
    var tm, yop = function () {
      if (d.classList.contains('ket')) return; clearTimeout(tm); d.classList.add('ket');
      setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); keyingi(); }, 340);
    };
    d.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); yop(); });
    tm = setTimeout(yop, [0, 2600, 3000, 3600][dj]);
  }
  /* toast — tepada, ekranni to'smaydi (so'z «Биламан»ga chiqdi +50); ko'rinib turganda yana kelsa — son qo'shiladi */
  var BK = null, BKt = 0, BKn = 0, BKc = 0;
  function toast(n, o) {
    if (!n || !faol() || !document.body) return;
    css(); o = o || {};
    if (BK && BK.parentNode && !BK.classList.contains('ket')) {
      BKn += n; BKc++; var b = BK.querySelector('b'); b.textContent = '+' + BKn;
      if (o.i === 'soz' || o.i === 'mus') BK.querySelector('span+span').textContent = BKc + ' та сўз ' + (o.i === 'mus' ? '«Мустаҳкам» бўлди' : '«Биламан»га чиқди'); b.classList.remove('zarb'); void b.offsetWidth; b.classList.add('zarb');
    } else {
      BKn = n; BKc = 1; BK = document.createElement('div'); BK.className = 'bk ' + (o.i === 'mus' ? 'mus' : 'soz'); BK.setAttribute('role', 'status'); BK.setAttribute('aria-live', 'polite');
      BK.innerHTML = '<span class="bk-m ' + (o.i === 'mus' ? 'mus' : 'soz') + '"></span><span>' + esc(o.t || '') + '</span><b>+' + n + '</b>';
      document.body.appendChild(BK);
      var bk = BK; requestAnimationFrame(function () { requestAnimationFrame(function () { bk.classList.add('on'); }); });
    }
    hapt(0); clearTimeout(BKt);
    var bk2 = BK; BKt = setTimeout(function () { bk2.classList.add('ket'); setTimeout(function () { if (bk2.parentNode) bk2.parentNode.removeChild(bk2); }, 400); }, 2000);
  }
  /* takror.js kerak bo'lsa (olov sharti) — bir marta yuklanadi */
  var TQ = null;
  function takrorOl(cb) {
    if (window.Takror && Takror.kunlik) return cb(Takror);
    if (TQ) { TQ.push(cb); return; }
    TQ = [cb];
    var s = document.createElement('script'); s.src = (SN ? 'sinov-' : '') + 'takror.js';
    s.onload = function () { var q = TQ || []; TQ = null; if (window.Takror && Takror.kunlik) q.forEach(function (f) { try { f(Takror); } catch (e) {} }); };
    s.onerror = function () { TQ = null; };
    (document.head || document.documentElement).appendChild(s);
  }
  /* 🔥 bugun olov yondimi (takror.js kunlik().ok) — kuniga bir marta katta tabrik; j — jurnal (takror.html o'z xotirasidagisini beradi) */
  function olov(j) {
    if (!faol() || !LS) return;
    takrorOl(function (T) {
      var t = Date.now(), d = String(kun(t));
      if (L(KO) === d) return;
      var k = T.kunlik(j || ol(), t, kOpt(t));
      if (!k.ok) return;
      S(KO, d);
      setTimeout(function () { katta(k.mukofot, { i: 'olov', t: 'Бугунги олов ёнди!', s: k.seriya > 1 ? '🔥 ' + k.seriya + ' кун кетма-кет' : 'Эртага ҳам ёқинг' }); }, 650);
    });
  }
  /* javob: [kalit, vaqt, 3 | 1, ms]; → berilgan ball (ko'rsatish uchun) */
  function yoz(k, ok, ms, el) {
    var t = Date.now(), b = ok ? olsa(ol(), k, ms, t) : 0;
    qosh([k, t, ok ? 3 : 1, Math.max(0, Math.min(60000, Math.round(ms || 0)))]);
    if (b) { uch(b, el); olov(); }
    else if (ok && hft() && /^x[di]/.test(k) && !tezmi(ms)) tangaga(el);
    return b;
  }
  /* darsning hamma savoli yechildi va xatolari tuzatildi (savol.js dtugadi — oxirgi javobda chaqiradi): shu hafta hali olinmagan bo'lsa xh<dars> yoziladi.
     K — dars savollari kalitlari («qator-so'z~n»). Qayta yechishda oxirgi xh dan beri HAR savolga to'g'ri javob bo'lsin (eski javoblarni ko'rib chiqish,
     bitta xatoni tuzatish — hisob emas). bir — dars umrida birinchi marta to'liq tugadi (javoblarning bir qismi oldingi haftalarda bo'lishi mumkin) */
  function darsYech(n, K, bir) {
    var kh = 'xh' + n, kd = 'xd' + n + ':', S = {}, avval = false;
    if (!hft() || !K.length || hafta(kh)) return false;
    ol().filter(function (e) { return e && typeof e[1] === 'number' && e[1] >= HFT && (e[0] === kh || String(e[0]).indexOf(kd) === 0); }).sort(function (a, b) { return a[1] - b[1]; })
      .forEach(function (e) { if (e[0] === kh) { S = {}; avval = true; } else S[e[0].slice(kd.length)] = e[2] === 3; });
    if (!K.every(function (k) { return S[k]; }) && !(bir && !avval)) return false;
    qosh([kh, Date.now(), 0]);
    return true;
  }
  /* takror.js kunlik uchun: so'z belgilari («Биламан» — 7 kunlik tekshiruvdan o'tsa +50) va DAN gacha — sinov */
  function kOpt(t) { var w = null; try { w = JSON.parse(LS.getItem(SN ? 'soz-sinov' : 'soz') || 'null'); } catch (e) {} return { soz: w, dan: t >= DAN ? null : 0 }; }
  /* bonus (xo<dars> — dars birinchi marta o'tildi, HFT gacha; xy<kalit> — bob/kitob imtihoni 80%): jurnalda bo'lsa — yozilmaydi; xy — har haftada bir marta.
     o — katta tabrik matni ({ i, t, s }; bo'lmasa — kichik «+N») */
  function bonus(k, n, el, o) {
    var j = ol(), t = Date.now(), d = kun(t), h0 = k.slice(0, 2) === 'xy' ? d - ((d + 3) % 7) : -Infinity;   /* hafta boshi — dushanba (takror.js haftaBoshi) */
    for (var i = 0; i < j.length; i++) if (j[i] && j[i][0] === k && kun(j[i][1]) >= h0) return 0;
    qosh([k, Date.now(), 0]);
    if (o) katta(n, o); else uch(n, el);
    olov();
    return n;
  }
  /* «ЭШИТИШ» — HAR DAQIQA (06.12.2026, foydalanuvchi: «hamma ovozlar ham 5 minut emas … ekran o'chib qoladi, eshitilish davom etaveradi.
     Bunday paytlarda ham hisoblanadimi? … har minutiga beradigan qilsak», «ba'zi odamlar rosa ko'p eshitdim lekin ball bermadi deyapti» →
     tekshiruv → taklif → «Qil»). Avval: 5 s lik taymer «o'ynayaptimi» deb qarardi, oraliq 70 s dan oshsa kesardi — ekran o'chib, telefon
     taymerni to'xtatganda (audio esa davom etganda) tinglash deyarli sanalmasdi; har audio boshi va oxirida 5 s gacha yo'qolardi; ball
     tushgani ko'rinmasdi. Endi:
     - tinglangan vaqt — audioning o'zi qancha oldinga surilgani (currentTime farqi ÷ tezlik; o'sha oraliqdagi soat vaqtidan oshmaydi —
       oldinga surib ball yig'ib bo'lmaydi). Kuzatuv: timeupdate, play/pause/seeking/ratechange, 5 s taymer, ilovaga qaytish — ekran o'chiq
       payt qaytganda to'liq qo'shiladi; orqaga surish (gapni takrorlash) — tinglangani sanalaveradi;
     - har to'liq daqiqa — ESH_DAQ ball (14.12.2026 dan 20, 04.01.2027 dan 100 — eNarx), kunlik chegara yo'q (06.12.2026 kech, foydalanuvchi: «300 lik limitni ol, ortiqcha narsa kerakmas,
       tushunarli bo'lsin»); qoldiq soniyalar keyingi audioga o'tadi, yarim kechada nolga tushadi;
     - jurnal yozuvi ['xm', oxirgi daqiqa vaqti, 0, daqiqalar] — 5 daqiqada bir yoki tinglash to'xtaganda (jurnal kichik tursin);
       ball-eshit = { k: kun, s: ms qoldiq, p: yozilmagan daqiqa, pt: oxirgi daqiqa vaqti };
     - ko'rinish: eshitBelgi(el) — tanga, «+115 · 23 дақ.» (bugungi tinglash), har daqiqada yangilanadi (hodisa «ball-eshit»). */
  function eSt() {
    var s = null; try { s = JSON.parse(L(KE) || 'null'); } catch (e) {}
    return s && s.p != null ? s : { k: s && s.k || 0, s: 0, p: 0, pt: 0 };   /* eski { k, s, n } — qoldig'i tashlanadi */
  }
  function eSaqla(s) { S(KE, JSON.stringify(s)); }
  /* bugun tinglashdan: { d: daqiqa, b: ball } — jurnaldagi (takror.js kunHisob bilan bir xil) + hali yozilmagan daqiqalar */
  function eshBugun(s) {
    var t = Date.now(), d = kun(t), j = ol(), dq = 0, b = 0, ne = 0, i, e, mn;
    for (i = 0; i < j.length; i++) {
      e = j[i]; if (!e || (e[0] !== 'xe' && e[0] !== 'xm') || typeof e[1] !== 'number' || kun(e[1]) !== d) continue;
      if (e[0] === 'xe') { if (ne >= ESH_MAX) continue; ne++; b += ESH; dq += 5; } else { mn = Math.max(1, Math.min(60, Math.floor(+e[3]) || 1)); b += eNarx(e[1]) * mn; dq += mn; }
    }
    s = s || eSt();
    if (s.k === d && s.p) { b += eNarx(s.pt || t) * s.p; dq += s.p; }
    return { d: dq, b: b };
  }
  function eXabar() { try { window.dispatchEvent(new CustomEvent('ball-eshit')); } catch (e) {} }
  /* yozilmagan daqiqalarni jurnalga yozish */
  function eYoz(s) {
    s = s || eSt();
    if (!s.p) return;
    qosh(['xm', s.pt || Date.now(), 0, s.p]);
    s.p = 0; eSaqla(s); eXabar(); olov();
  }
  /* tinglangan ms ni qo'shish: har to'liq daqiqa — ball */
  function eQosh(ms) {
    if (!(ms > 0) || !LS) return;
    var t = Date.now(), d = kun(t), s = eSt(), yangi = 0;
    if (s.k !== d) { eYoz(s); s = { k: d, s: 0, p: 0, pt: 0 }; }
    s.s += ms;
    while (s.s >= 60000) { s.s -= 60000; s.p++; s.pt = t; yangi++; }
    eSaqla(s);
    if (s.p >= 5) eYoz(s); else if (yangi) eXabar();
  }
  function eshit(a) {
    if (!a || a.__ball || !LS) return;
    a.__ball = 1;
    eYoz();                                              /* oldingi safar yozilmay qolgani */
    var P = null, ACC = 0, tm = 0;                       /* P — oxirgi kuzatuv { s: manba, c: joy (s), r: tezlik, t: soat } */
    function topla(maj) { if (ACC >= 5000 || (maj && ACC > 0)) { var x = ACC; ACC = 0; eQosh(x); } }
    function kuz(maj) {
      var t = Date.now(), c = +a.currentTime || 0, src = a.currentSrc || a.src || '';
      if (P && P.s === src && c > P.c) {
        var ms = Math.min((c - P.c) * 1000 / P.r, t - P.t + 1500);
        if (ms > 0) ACC += ms;
      }
      P = !a.paused && !a.ended ? { s: src, c: c, r: Math.max(0.25, +a.playbackRate || 1), t: t } : null;
      topla(maj);
    }
    ['timeupdate', 'play', 'playing', 'seeking', 'ratechange'].forEach(function (h) { a.addEventListener(h, function () { kuz(); }); });
    /* to'xtadi: hisob darhol; keyingi audio 4 s ichida boshlanmasa — jurnalga (o'ynash ro'yxatida har audio oxirida yozilmasin) */
    ['pause', 'ended'].forEach(function (h) {
      a.addEventListener(h, function () { kuz(true); clearTimeout(tm); tm = setTimeout(function () { if (a.paused) eYoz(); }, 4000); });
    });
    setInterval(function () { kuz(); }, 5000);
    document.addEventListener('visibilitychange', function () { kuz(true); if (document.hidden) eYoz(); });
    window.addEventListener('pagehide', function () { kuz(true); eYoz(); });
  }
  /* bugungi tinglash belgisi: el ichiga — tanga, «+B», «N дақ.»; 0 bo'lsa yashirin; bosilsa «Баллар» oynasi (data-bq) */
  function eshitBelgi(el) {
    if (!el || !LS) return;
    ecss();
    el.classList.add('be'); el.setAttribute('data-bq', ''); el.setAttribute('role', 'button'); el.tabIndex = 0;
    var chiz = function () {
      var x = eshBugun();
      el.hidden = !x.d || !faol();
      var ru = window.Profil ? Profil.til === 'ru' : L('til') === 'ru';   /* dars sahifasida ru.js qobiq lug'atini ishlatmaydi — matn shu yerda */
      el.innerHTML = (BOR.tanga ? '<i class="r3" aria-hidden="true"></i>' : '<i aria-hidden="true">' + TANGA + '</i>') + '<b>+' + x.b + '</b><small>' + x.d + (ru ? ' мин' : ' дақ.') + '</small>';
      el.setAttribute('aria-label', ru ? 'Сегодня прослушано: ' + x.d + ' мин, ' + x.b + ' б.' : 'Бугун тинглаш: ' + x.d + ' дақиқа, ' + x.b + ' балл');
    };
    chiz(); rasm('tanga', function (b) { if (b) chiz(); });
    window.addEventListener('ball-eshit', chiz);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) chiz(); });
  }
  function ecss() {
    if (document.getElementById('be-css')) return;
    var s = document.createElement('style'); s.id = 'be-css';
    s.textContent = '.be{display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 9px 0 3px;box-sizing:border-box;border-radius:13px;background:linear-gradient(180deg,#fffbe8,#ffe9a8);' +
      'box-shadow:0 0 0 1px rgba(226,154,0,.5);color:#8a4f00;font:700 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;white-space:nowrap;font-variant-numeric:tabular-nums;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '.be[hidden]{display:none}.be i{display:block;width:21px;height:21px}.be i.r3{background:' + U('tanga') + ' 0 0/1600% 100% no-repeat}.be i svg{display:block;width:100%;height:100%}.be b{font-weight:800}.be small{font-size:11.5px;font-weight:600;color:#a0712a}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* «Баллар» oynasi — nimaga qancha ball (28.11.2026); yangi qoidagacha — necha kun qolgani. [data-bq] bosilsa ochiladi.
     01.12.2026 (foydalanuvchi skrinshot bilan: «bu bo'limni yaxshila» → taklif → «qil»): guruhlar ilova bo'limlari bo'yicha (o'quvchi «qayerda
     ball olaman» deb qaraydi), sarlavha qisqa — sharti tagida (ikki qatorga bo'linmaydi), belgilar bitta uslubda (QI; dars/bob/kitob/so'z —
     tabrikdagi IKON chizmasining o'zi), video tugmasi tepada (.bq-vc), «Кунлик олов» qatorida bugungi holat (holat()). Ball qoidasi o'zgarmadi.
     28.12.2026 (foydalanuvchi: «har birisini o'ziga mos nom bilan nomlash kerak» → maket → «Ha»): guruh nomi va tartibi — «Рейтинг»dagi ustunlar bilan bir xil (reyting.html TUR).
     Qator: [belgi kaliti, sarlavha, sharti, ball, sinf] */
  var DAR_ = Date.now() >= 1799002800000;   /* 04.01.2027 00:00 — daraja bali bir xil 50 (takror.js REY.DAR) */
  var HFT_ = hft(), RU_ = document.documentElement.lang === 'ru' || window.TIL === 'ru';   /* 04.01.2027 dan — haftalik ball; ruschada faqat 1-kitob */
  var QR = [
    ['Эъроб'],
    !HFT_ && ['savol', 'Тўғри жавоб', 'Янги ва такрор савол, якунлардагиси ҳам', '+10'],
    !HFT_ && ['dars', 'Дарс ўтилса', '«Асосий» қисми тўлиқ ёки 80%', '+100'],
    HFT_ && ['dars', 'Дарс 100% ечилса', 'Хатолари ҳам тузатилса, ҳафтасига бир марта', '+' + DARS],
    ['Сарф'],
    ['savol', 'Тўғри жавоб', 'Янги ва такрор савол', '+10'],
    ['Якунлар'],
    ['bob', '«Боб якуни»', '80% дан ўтса, ҳафтасига бир марта', HFT_ ? '+' + BOB3 : '+1000'],
    !HFT_ && ['kitob', '«Китоб якуни»', '80% дан ўтса, ҳафтасига бир марта', '+5000'],
    HFT_ && ['kitob', '«1-китоб якуни»', '80% дан ўтса, ҳафтасига бир марта', '+' + ming(KITOB3[1])],
    HFT_ && !RU_ && ['kitob', '«2-китоб якуни»', '80% дан ўтса, ҳафтасига бир марта', '+' + ming(KITOB3[2])],
    ['Луғат'],   /* 08.12.2026: pastki tugma «Машқ» → «Луғат» */
    ['mashq', 'Тўғри топилган сўз', 'Куннинг биринчи жавобида', '+10'],   /* 08.12.2026: xato qilingan kuni qayta topilgani ball bermaydi (takror.js REY.QAT — 14.12.2026 dan) */
    ['soz', 'Сўз «Биламан»га чиқса', DAR_ ? 'Ҳар сўзга бир марта' : '', '+50'],
    ['mus', DAR_ ? 'Сўз «Мустаҳкам»га чиқса' : 'Сўз «Мустаҳкам» бўлса', DAR_ ? 'Ҳар чиққанида, қайта чиқса ҳам' : '7 ва 21 кунлик текширувдан ўтса', DAR_ ? '+50' : '+100'],
    ['takror', 'Мустаҳкам сўз такрорланса', 'Ҳар сўз 30 кунда бир марта', '+10'],
    ['Эшитиш'],
    ['eshit', 'Ҳар дақиқа тинглаш', Date.now() < ESH_DAN3 ? 'Душанба, 4 январдан. Ҳозирча — 20 балл' : '', '+100'],   /* 30.12.2026: 20 → 100 (ESH_DAN3 dan) */
    ['Олов'],
    ['olov', 'Кунлик мақсадга етилса', 'Мақсад — ўтган ҳафтадаги ўртачангизга қараб', '+150']
  ].filter(function (r) { return r; });
  /* belgilar — hammasi bitta uslubda: oq to'ldirish, qator rangidagi chiziq (currentColor) */
  function qsv(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="#fff" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
  function qik(k) { return IKON[k].replace(/#b86e00/g, 'currentColor').replace(/stroke="#fff" stroke-width="1.6"/g, 'stroke="currentColor" stroke-width="1.3"'); }
  var QI = {
    savol: qsv('<circle cx="12" cy="12" r="8.6"/><path d="M8.3 12.4l2.6 2.6 4.9-5.4" fill="none" stroke-width="1.8"/>'),
    takror: qsv('<path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke-width="1.8"/><path d="M19.3 4.4v4.4h-4.4" fill="none" stroke-width="1.8"/>'),
    dars: qik('dars'), bob: qik('bob'), kitob: qik('kitob'), soz: qik('soz'), mus: qik('mus'),
    mashq: qsv('<rect x="3.8" y="5.6" width="16.4" height="12.8" rx="2.6"/><path d="M8 10.3h8M8 13.9h4.6" fill="none" stroke-width="1.6"/>'),
    eshit: qsv('<path d="M5.4 14.6V12a6.6 6.6 0 0 1 13.2 0v2.6" fill="none" stroke-width="1.6"/><rect x="3.6" y="13.2" width="4.4" height="6.6" rx="1.9"/><rect x="16" y="13.2" width="4.4" height="6.6" rx="1.9"/>'),
    olov: qsv('<g transform="translate(-1.75 -.76) scale(1.1)"><path d="M12.4 2.6c.5 2.9-.9 4.5-2.5 6.3-1.5 1.7-3 3.5-3 6.1a5.6 5.6 0 0 0 11.2 0c0-2.1-.9-3.7-2-5-.3 1.2-.9 2-1.9 2.5.6-3-.1-6.8-1.8-9.9z" fill="#ffb648"/>' +
      '<path d="M12 19.6a2.7 2.7 0 0 1-2.7-2.7c0-1.3.9-2.2 1.7-3.1.3.7.8 1.1 1.4 1.3.2-.8.1-1.6-.1-2.4 1.4 1 2.4 2.4 2.4 4.2a2.7 2.7 0 0 1-2.7 2.7z" stroke="none"/></g>')
  };
  var QE = ['Хато ёки жуда тез (0,7 сониядан тез) жавоб — 0 балл, минус йўқ.', HFT_ ? 'Сарф саволи кунига бир марта ҳисобланади. Хато топилган куни қайта ечилса — балл йўқ, эртасига бор.' : 'Савол кунига бир марта ҳисобланади. Хато топилган куни қайта ечилса — балл йўқ, эртасига бор.',
    HFT_ ? 'Ҳар душанба 00:00 да «Ҳафта» рейтинги янгиланади, дарс ва якунлар яна балл беради.' : '«Ҳафта» рейтинги ҳар душанба 00:00 да янгиланади.'];
  function qcss() {
    if (document.getElementById('bq-css')) return;
    var s = document.createElement('style'); s.id = 'bq-css';
    s.textContent = '.bq{position:fixed;inset:0;z-index:190;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}.bq.on{opacity:1}' +
      '.bq-v{width:100%;max-width:520px;max-height:88%;overflow-y:auto;overscroll-behavior:contain;background:var(--cd,#fff);color:var(--tx,#1d2b24);border-radius:22px 22px 0 0;' +
      'padding:0 16px calc(18px + env(safe-area-inset-bottom,0px));box-sizing:border-box;transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.3,1);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}' +
      '.bq.on .bq-v{transform:none}.bq-tut{height:18px;display:flex;align-items:center;justify-content:center}.bq-tut::before{content:"";width:40px;height:4px;border-radius:2px;background:var(--bd,#d9dfdb)}' +
      '.bq-hd{display:flex;align-items:center;gap:8px;padding:2px 0 8px}.bq-hd b{flex:1;min-width:0;font-size:19px;line-height:1.25}' +
      '.bq-vc{flex:none;display:flex;align-items:center;gap:5px;height:36px;padding:0 13px 0 10px;border:1px solid var(--bd,#d9dfdb);border-radius:18px;background:none;color:var(--ac,#0c7a50);font:inherit;font-weight:700;font-size:14px;cursor:pointer}' +
      '.bq-vc svg{width:15px;height:15px;fill:currentColor}' +
      '.bq-x{width:36px;height:36px;border:0;border-radius:50%;background:color-mix(in srgb,var(--mu,#6b7a72) 14%,transparent);color:var(--tx,#1d2b24);font-size:17px;line-height:36px;padding:0;cursor:pointer}' +
      '.bq-yn{display:flex;gap:12px;align-items:center;margin:0 0 10px;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,#f6dc94 34%,var(--cd,#fff));border:1px solid #e9c66a}' +
      '.bq-yn i{flex:none;font-style:normal;font-size:26px}.bq-yn b{display:block;font-size:15.5px}.bq-yn small{display:block;font-size:13px;color:var(--mu,#6b7a72)}' +
      '.bq-k{flex:none;min-width:46px;padding:6px 8px;border-radius:12px;background:#e38700;color:#fff;text-align:center;font-weight:900;font-size:20px;line-height:1}.bq-k small{display:block;margin-top:2px;font-size:10.5px;font-weight:700;color:#fff3d6}' +
      '.bq-h{margin:12px 2px 4px;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--mu,#6b7a72)}' +
      '.bq-r{display:flex;align-items:center;gap:12px;padding:8px 2px;border-top:1px solid color-mix(in srgb,var(--bd,#d9dfdb) 70%,transparent)}.bq-h+.bq-r{border-top:0}' +
      '.bq-r>i{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:17px;font-weight:800;background:color-mix(in srgb,#f2b330 18%,transparent);color:#b86e00}' +
      '.bq-r>i svg{display:block;width:21px;height:21px}' +
      '.bq-r>span{flex:1;min-width:0}.bq-r b{display:block;font-size:15px;font-weight:650}.bq-r small{display:block;font-size:12.5px;line-height:1.35;color:var(--mu,#6b7a72);text-wrap:balance}' +
      '.bq-ol{display:flex;align-items:center;flex-wrap:wrap;gap:3px 8px;margin-top:6px;font-size:12.5px;line-height:1.3;font-weight:700;font-variant-numeric:tabular-nums}.bq-ol[hidden]{display:none}' +
      '.bq-ob{flex:1;min-width:48px;max-width:110px;height:5px;border-radius:3px;overflow:hidden;background:color-mix(in srgb,var(--mu,#6b7a72) 24%,transparent)}.bq-ob u{display:block;height:100%;border-radius:3px;background:#e38700}' +
      '.bq-ot{color:#b86e00}.bq-ol.ok .bq-ot{color:#1f8a55}.bq-os{font-weight:600;color:var(--mu,#6b7a72)}' +
      '.bq-r>em{flex:none;font-style:normal;font-weight:900;font-size:16px;color:#d07c00;font-variant-numeric:tabular-nums}.bq-r.t>em{color:#1f8a55}.bq-r.t>i{background:color-mix(in srgb,#2fa064 16%,transparent);color:#1f8a55}' +
      '.bq-e{margin:12px 0 0;padding:10px 12px 10px 28px;border-radius:14px;background:color-mix(in srgb,var(--mu,#6b7a72) 8%,transparent);font-size:13px;line-height:1.45;color:var(--mu,#6b7a72)}.bq-e li+li{margin-top:4px}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* «Кунлик олов» qatorida bugungi holat (01.12.2026) — «Машқ» sarlavhasidagi «🔥 N кун» bloki bilan bir xil hisob (takror.html seriya bloki,
     takror.js kunlik): maqsadgacha — «Бугун: 320 / 550», yongan — «Бугун ёнди ✓» */
  function holat(el) {
    if (!el || !LS) return;
    takrorOl(function (T) {
      var t = Date.now(), k = T.kunlik(ol(), t, kOpt(t));
      var f = Math.min(100, Math.round(k.bugun * 100 / k.chegara));
      el.innerHTML = k.ok ? '<span class="bq-ot">Бугун ёнди ✓</span>' + (k.seriya > 1 ? '<span class="bq-os">🔥 ' + k.seriya + ' кун кетма-кет</span>' : '')
        : '<i class="bq-ob" aria-hidden="true"><u style="width:' + f + '%"></u></i><span class="bq-ot">Бугун: ' + k.bugun + ' / ' + k.chegara + '</span>';
      el.className = 'bq-ol' + (k.ok ? ' ok' : ''); el.hidden = false;
      var em = el.closest('.bq-r'); em = em && em.querySelector('em'); if (em) em.textContent = '+' + k.mukofot;   /* mukofot — shaxsiy maqsadning yarmi */
    });
  }
  /* «Ҳар дақиқа тинглаш» qatorida bugungi holat (06.12.2026): «Бугун: N дақиқа · +B»; hali tinglanmagan bo'lsa — yo'q */
  function eHolat() {
    if (!LS) return '';
    var x = eshBugun();
    return x.d ? '<span class="bq-ol"><span class="bq-ot">Бугун: ' + x.d + ' дақиқа · +' + x.b + '</span></span>' : '';
  }
  var BQK = /\/sinov-[^\/]*$/.test(location.pathname) ? 'bq-sinov-kor' : 'bq-kor';   /* «Нимага қанча балл» ochilgan — «Рейтинг» ⓘ yonidagi sariq nuqta yo'qoladi */
  function qoida() {
    var q = qoldi(), h = '<div class="bq-hd"><b>Нимага қанча балл</b>' +
      (window.Vid && Vid.bor && Vid.bor('ball') ? '<button class="bq-vc" type="button" data-vid="ball" aria-label="Баллар ҳақида видео"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg><span>Видео</span></button>' : '') +
      '<button class="bq-x" aria-label="Ёпиш">✕</button></div>';
    if (q) h += '<div class="bq-yn"><span class="bq-k">' + q + '<small>кун</small></span><span><b>Янги баллар ' + (q > 1 ? q + ' кундан кейин' : 'эртадан') + '</b>' +
      '<small>Душанба, 30 ноябрдан. Ҳозирча: тўғри жавоб — 1 балл, кунига 200 гача.</small></span></div>';
    QR.forEach(function (r) {
      if (r.length === 1) { h += '<div class="bq-h">' + r[0] + '</div>'; return; }
      h += '<div class="bq-r' + (r[4] ? ' ' + r[4] : '') + '"><i aria-hidden="true">' + (QI[r[0]] || '') + '</i><span><b>' + r[1] + '</b>' + (r[2] ? '<small>' + r[2] + '</small>' : '') +
        (r[0] === 'olov' ? '<span class="bq-ol" data-o hidden></span>' : r[0] === 'eshit' ? eHolat() : '') + '</span><em>' + r[3] + '</em></div>';
    });
    h += '<ul class="bq-e">' + QE.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
    var d = oyna(h, 'Баллар'); if (!d) return;
    holat(d.querySelector('[data-o]'));
    try { if (LS) LS.setItem(BQK, '1'); } catch (e) {}
    [].forEach.call(document.querySelectorAll('.vd-nq[data-bn]'), function (n) { n.remove(); });
  }
  /* pastdan chiqadigan oyna (qoida(); 28.12.2026 — «Рейтинг»da o'quvchi ball tarkibi ham): h — ichi (.bq-x tugmasi bilan), nom — aria-label */
  function oyna(h, nom) {
    /* 28.12.2026 (foydalanuvchi: «Нимага қанча балл» bosilmayapti): oyna ichidan ikkinchisi ustidan ochiladi (ko'pi bilan ikki qavat); ostidagisi — #bq-ost,
       ustidagisi yopilgach yana #bq-o bo'ladi — #bq-o doim eng ustidagi oyna (Escape, «orqaga» — OYNA) */
    var ost = document.getElementById('bq-o');
    if (!document.body || (ost && document.getElementById('bq-ost'))) return null;
    qcss(); if (ost) ost.id = 'bq-ost';
    var d = document.createElement('div'); d.className = 'bq'; d.id = 'bq-o';
    d.innerHTML = '<div class="bq-v" role="dialog" aria-modal="true" aria-label="' + esc(nom) + '"><div class="bq-tut"></div>' + h + '</div>';
    var yop = function () { if (!d.id) return; d.id = ''; if (ost && ost.id) ost.id = 'bq-o'; d.classList.remove('on'); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 300); };
    d.querySelector('.bq-x').onclick = yop;
    d.onclick = function (e) { if (e.target === d) yop(); };
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    return d;
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-bq]'); if (b) { e.preventDefault(); qoida(); } });
  document.addEventListener('keydown', function (e) { var d = document.getElementById('bq-o'); if (d && e.key === 'Escape') d.querySelector('.bq-x').click(); });
  window.Ball = { hft: hft, hafta: hafta, hBal: hBal, hBel: hBel, darsYech: darsYech, yoz: yoz, bonus: bonus, yubor: yubor, eshit: eshit, eshitBelgi: eshitBelgi, eshBugun: eshBugun, eNarx: eNarx, uch: uch, katta: katta, toast: toast, olov: olov, olsa: olsa, faol: faol, qoldi: qoldi, qoida: qoida, BQK: BQK, oyna: oyna, B: B, DAN: DAN };
})();

/* VIDEO YO'RIQNOMA (26.11.2026; foydalanuvchi: «har bir joyda o'zini ko'rsatadigan videosi bo'lgani yaxshimi yo hammasini bir joyda?» → Claude:
   ikkalasi — har bo'limda o'z videosi (sarlavha yonidagi ⓘ, birinchi kirishda bir marta o'zi ochiladi), hammasi «Йўриқнома»da ham ro'yxat;
   «yaxshi variantni o'ylab, o'shani qil»). Pastdan chiqadigan oyna — 23.11.2026 dagi «Сўз йўли» oynasi (takror.html dan shu yerga ko'chdi):
   bo'sh joy, ✕, tepadagi chiziqni pastga surish, Escape yoki «Орқага» (OYNA «#vo») yopadi. Fayl nomlari faqat shu yerda (Vid.R).
   q — qoralama: asosiy saytda (nurut-tolib.vercel.app) ko'rinmaydi, faqat ko'rish/sinov manzillarida — ovozli nusxa qo'yilgach q olib tashlanadi.
   kq — «ko'rdi» belgisi: yo'q — hali ochilmagan, '1' — ochilgan, '2' — oxirigacha ko'rilgan (ⓘ yonidagi sariq nuqta .vd-nq yo'qoladi).
   Videolar hozircha faqat o'zbekcha (ruscha profilda — yo'q). Reja — docs/yoriqnoma-video-reja.md; texnika — docs/texnik.md 20. */
(function () {
  if (window.KZ_RAM || window.JOY) return;   /* kompyuterdagi tashqi ramka — sahifa ichkarida (yuqoridagi «KOMPYUTERDA KATTA KO'RINISH»); JOY — faqat ko'rish (tepada) */
  var SN = /\/sinov-[^\/]*$/.test(location.pathname);
  var R = {
    soz: { mp4: 'vsoz-d8687017.mp4', p: 'vsoz-be735e75.jpg', nom: 'Сўз йўли', iz: 'Сўз 4 поғонадан қандай ўтади', v: '1:58' },   /* 08.12.2026 kech: 6-sahna — ✓ dan keyin belgi tekshiruvi savoli (`ish/yoriqnoma-belgi`) */   /* 30.11.2026: 2-sahna — «Асосий» */
    ball: { mp4: 'vball-13344bc3.mp4', p: 'vball-385e2121.jpg', nom: 'Баллар ва рейтинг', iz: 'Нимага қанча балл, 🔥 олов, «Рейтинг»', v: '2:29',   /* 23.12.2026: tinglash har daqiqa 20 (9-nusxa); 06.12.2026: reytingda o'z ball tarkibi va o'z atrofi (6-nusxa, docs/ball-video.md) */   /* Farruh ovozi bilan (26.11.2026); foydalanuvchi eshitib «hammasini joyla» dedi — q olib tashlandi */
      esk: 1,   /* 28.12.2026: eski ballarni aytadi (docs/ball-video.md «Eskirgan joylari») — yangi nusxa qo'yilgach esk olib tashlanadi */
      kq: SN ? 'reyting-sinov-qol' : 'reyting-qol' }
  };
  var LS = null; try { LS = window.localStorage; } catch (e) {}
  function L(k) { try { return LS ? LS.getItem(k) : null; } catch (e) { return null; } }
  function S(k, v) { try { if (LS) LS.setItem(k, v); } catch (e) {} }
  function bor(k) {
    var x = R[k];
    if (!x || x.esk || (window.Profil ? Profil.til : 'uz') === 'ru') return false;
    return !x.q || !/(^|\.)nurut-tolib\.vercel\.app$/.test(location.hostname);
  }
  function korgan(k) { var x = R[k]; return !x || !x.kq || L(x.kq) === '2'; }
  function tamom(k) {
    var x = R[k]; if (x && x.kq && L(x.kq) !== '2') S(x.kq, '2');
    [].forEach.call(document.querySelectorAll('.vd-nq[data-vid="' + k + '"]'), function (n) { n.remove(); });
  }
  function css() {
    if (document.getElementById('vo-css')) return;
    var s = document.createElement('style'); s.id = 'vo-css';
    s.textContent = '.vo{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}' +
      '.vo.on{opacity:1}' +
      '.vo-v{width:100%;max-width:520px;height:84%;display:flex;flex-direction:column;background:#0b2a1f;color:#f4eeda;border-radius:22px 22px 0 0;padding:0 14px calc(14px + env(safe-area-inset-bottom,0px));box-sizing:border-box;transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}' +
      '.vo.on .vo-v{transform:none}' +
      '.vo-tut{flex-shrink:0;height:20px;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab}' +
      '.vo-tut::before{content:"";width:40px;height:4px;border-radius:2px;background:rgba(255,255,255,.35)}' +
      '.vo-hd{flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:0 0 10px 2px}' +
      '.vo-hd b{font-size:17px}' +
      '.vo-x{width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:18px;line-height:38px;padding:0}' +
      '.vo video{flex:1;min-height:0;width:100%;border-radius:16px;background:#000;object-fit:contain}' +
      '.vd-nq{position:absolute;top:4px;right:3px;width:8px;height:8px;border-radius:50%;background:#f2c14e;box-shadow:0 0 0 2px var(--em2,#0c5e3f)}';
    (document.head || document.documentElement).appendChild(s);
  }
  /* o.avto — o'zi ochilganda video o'zi boshlanmaydi (▶ bosiladi); o.tamom — oxirigacha ko'rilganda (sahifaning o'z belgisi uchun) */
  function och(k, o) {
    o = o || {};
    var x = R[k];
    if (!x || !bor(k) || document.getElementById('vo') || !document.body) return false;
    css();
    if (x.kq && !L(x.kq)) S(x.kq, '1');
    var d = document.createElement('div'); d.className = 'vo'; d.id = 'vo';
    d.innerHTML = '<div class="vo-v" role="dialog" aria-modal="true" aria-label="' + x.nom + '"><div class="vo-tut"></div><div class="vo-hd"><b>' + x.nom + '</b><button class="vo-x" aria-label="Ёпиш">✕</button></div>' +
      '<video src="' + x.mp4 + '" poster="' + x.p + '" controls playsinline preload="metadata"' + (o.avto ? '' : ' autoplay') + ' title="' + x.nom + '"></video></div>';
    var v = d.querySelector('video'), ic = d.querySelector('.vo-v'), tu = d.querySelector('.vo-tut'), bitdi = false;
    var tug = function () { if (bitdi) return; bitdi = true; tamom(k); if (o.tamom) o.tamom(); };
    var yop = function () {
      if (!d.id) return; d.id = ''; try { v.pause(); } catch (e) {}
      d.classList.remove('on'); setTimeout(function () { d.remove(); }, 300);
    };
    v.addEventListener('ended', tug);
    v.addEventListener('timeupdate', function () { if (v.duration && v.currentTime >= v.duration - 1.5) tug(); });
    d.querySelector('.vo-x').onclick = yop;
    d.onclick = function (e) { if (e.target === d) yop(); };
    var y0 = null, dy = 0;                              /* tepadagi chiziqni pastga surish — yopadi */
    tu.addEventListener('pointerdown', function (e) { y0 = e.clientY; dy = 0; ic.style.transition = 'none'; try { tu.setPointerCapture(e.pointerId); } catch (x) {} });
    tu.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); ic.style.transform = 'translateY(' + dy + 'px)'; });
    var qo = function () { if (y0 === null) return; y0 = null; ic.style.transition = ''; if (dy > 80) { ic.style.transform = 'translateY(100%)'; yop(); } else ic.style.transform = ''; };
    tu.addEventListener('pointerup', qo); tu.addEventListener('pointercancel', qo);
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add('on'); }); });
    return true;
  }
  /* birinchi kirishda bir marta (kirish kodi / kirish oynasi / yo'riqnoma ochiq bo'lsa va avtomat brauzerda — yo'q) */
  function birMarta(k, kut) {
    var x = R[k];
    if (!x || !x.kq || L(x.kq) || !bor(k) || navigator.webdriver) return;
    setTimeout(function () {
      if (L(x.kq) || document.documentElement.classList.contains('kq-yopiq') || document.getElementById('kr-d') || document.querySelector('.qsl') || document.getElementById('vo')) return;
      och(k, { avto: true });
    }, kut || 700);
  }
  /* [data-vid] bosilsa — o'sha video (ⓘ, «🔥 N кун», «Йўриқнома» ro'yxati) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-vid]');
    if (b && !b.classList.contains('vd-nq') && och(b.getAttribute('data-vid'))) e.preventDefault();
  });
  document.addEventListener('keydown', function (e) { var d = document.getElementById('vo'); if (d && e.key === 'Escape') d.querySelector('.vo-x').click(); });
  window.Vid = { R: R, bor: bor, och: och, korgan: korgan, birMarta: birMarta, css: css };
})();

/* DARSNING O'SHA JOYI (29.12.2026; ichkarisi — shu fayl boshida, «?joy=»). DarsJoy.och({ u: '9.html', k: '5-4', n: 9, nom: 'Бомдод азони' }) — pastdan
   chiqadigan oynada darsning aynan o'sha gapi, so'zi bosilgan holda; ✕, chetini bosish, Escape yoki «Орқага» yopadi, ostidagi sahifa joyida qoladi.
   [data-dj="u|k|n|nom"] elementi bosilsa — o'zi ochiladi (savol.js, yol.html xatolar ro'yxati). */
(function () {
  if (window.KZ_RAM || window.JOY) return;
  var D = null, old = '';
  function css() {
    if (document.getElementById('dj-css')) return;
    var s = document.createElement('style'); s.id = 'dj-css';
    s.textContent = '#dj{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center;background:rgba(10,20,16,.45);animation:djf .2s}' +
      '.dj-b{display:flex;flex-direction:column;width:100%;max-width:720px;height:88vh;height:88dvh;border-radius:22px 22px 0 0;overflow:hidden;background:var(--bg,#f7f5ef);animation:djs .28s cubic-bezier(.2,.8,.2,1)}' +
      '.dj-h{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 18px;border-bottom:1px solid var(--bd,#ebe6da);background:var(--cd,#fff)}.dj-h div{flex:1;min-width:0}' +
      '.dj-h small{display:block;font-size:12.5px;color:var(--mu,#6b716c)}.dj-h b{display:block;font-size:16.5px;line-height:1.3;color:var(--tx,#1c1f1d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.dj-x{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:color-mix(in srgb,var(--mu,#6b716c) 12%,transparent);color:var(--mu,#6b716c);font:400 20px/44px system-ui,sans-serif;padding:0;cursor:pointer}' +
      '.dj-r{position:relative;flex:1;min-height:0}.dj-r iframe{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .2s}.dj-r.ok iframe{opacity:1}' +
      '.dj-r::before{content:"";position:absolute;left:50%;top:40%;width:30px;height:30px;margin-left:-15px;border-radius:50%;border:3px solid var(--bd,#ebe6da);border-top-color:var(--ac,#0f7a4f);animation:dja .8s linear infinite}.dj-r.ok::before{display:none}' +
      '@keyframes djf{from{opacity:0}}@keyframes djs{from{transform:translateY(100%)}}@keyframes dja{to{transform:rotate(1turn)}}' +
      '@media (prefers-reduced-motion:reduce){#dj,.dj-b{animation:none}}@media (min-width:760px) and (min-height:700px){#dj{align-items:center}.dj-b{height:80vh;border-radius:22px}}' +
      '[data-dj]{cursor:pointer}.dj-k{display:inline-flex;align-items:center;gap:5px;margin-top:6px;font-size:13.5px;font-weight:600;color:var(--ac,#0f7a4f)}.dj-k svg{width:16px;height:16px}';
    document.head.appendChild(s);
  }
  function yop() { if (!D) return; D.parentNode.removeChild(D); D = null; document.documentElement.style.overflow = old; }
  function och(o) {
    yop(); css(); window.JOY_RAM = 1;
    D = document.createElement('div'); D.id = 'dj'; D.setAttribute('role', 'dialog'); D.setAttribute('aria-modal', 'true');
    D.innerHTML = '<div class="dj-b"><div class="dj-h"><div><small></small><b></b></div><button type="button" class="dj-x" aria-label="Ёпиш">✕</button></div><div class="dj-r"><iframe allow="autoplay" title="Дарс"></iframe></div></div>';
    D.querySelector('small').textContent = o.n + '-дарс · ' + String(o.k).split('-')[0] + '-гап'; D.querySelector('b').textContent = o.nom || '';
    D.querySelector('iframe').src = o.u + (o.u.indexOf('?') < 0 ? '?' : '&') + 'joy=' + o.k;
    D.querySelector('.dj-x').onclick = yop;
    D.onclick = function (e) { if (e.target === D) yop(); };
    document.body.appendChild(D); old = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    setTimeout(tayyor, 9000);   /* ramka xabar bermasa ham ko'rinsin */
  }
  function tayyor() { if (D) D.querySelector('.dj-r').classList.add('ok'); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && D) { e.stopImmediatePropagation(); yop(); } }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !D && e.target.matches && e.target.matches('[data-dj]')) e.target.click(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-dj]'); if (!a) return;
    var x = a.getAttribute('data-dj').split('|'); e.preventDefault(); och({ u: x[0], k: x[1], n: x[2], nom: x[3] });
  });
  css();
  window.DarsJoy = { och: och, yop: yop, tayyor: tayyor,
    /* «Дарсда кўриш» belgisi — bosiladigan element ichiga */
    belgi: '<span class="dj-k"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6v14"/><path d="M12 6c-2-1.6-4.6-2-8-2v14c3.4 0 6 .4 8 2 2-1.6 4.6-2 8-2V4c-3.4 0-6 .4-8 2z"/></svg>Дарсда кўриш</span>' };
})();
