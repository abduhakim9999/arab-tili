/* ҚОБИҚ — bitta ilova (13.11.2026; docs/texnik.md 18).
   Asosiy sahifalarning hammasida bir xil: tepa tasma uslubi (.q-hd), qator kartalari (.q-rw) va pastdagi 4 tugma
   (Бош саҳифа · Луғат · Рейтинг · Грамматика · Яна). Ishlatish: <script src="qobiq.js"> → Qobiq.nav('yol' | 'takror' | 'reyting' | 'qoida' | 'yana').
   Mashg'ulot va imtihon paytida (body.y-ses, body.tq-ses) tugmalar yashirinadi. Dars sahifalarida qobiq yo'q — ular to'liq ekranda o'qiladi. */
(function () {
  var SN = /\/sinov-[^\/]*$/.test(location.pathname) ? 'sinov-' : '';
  /* Til (14.11.2026; docs/texnik.md 12): ruscha rejimda kod o'sha — ruscha qatlam ulanadi (ru-index.js lug'at va ma'lumot,
     ru.js ekrandagi matnni o'giradi). Funksiya bitta: o'zbekcha sahifa o'zgarsa, ruschasi ham o'zgaradi. */
  try {
    if (localStorage.getItem('til') === 'ru' && !window.RU_DICT) {
      window.TIL = 'ru'; document.documentElement.lang = 'ru';
      document.write('<script src="' + SN + 'ru-index.js"><\/script><script src="' + SN + 'ru.js"><\/script>');
    }
  } catch (e) {}
  var UY = SN + 'yol.html';                            /* asosiy ekran — xarita */
  function sv(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var B = [
    /* 14.11.2026: «Йўл» → «Бош саҳифа» (uy belgisi); xaritada qayta bosilsa — kitob tanlash oynasi (yol.html Qobiq.ustiga) */
    ['yol', 'Бош саҳифа', UY, sv('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>')],
    /* 13.11.2026: «Такрорлаш» → «Луғат» (bilmagan so'zlar lug'atga tushadi, takror ham o'sha yerdan boshlanadi); kalit va fayl nomi o'zgarmadi */
    /* 14.11.2026 (foydalanuvchi qarori): «Луғат» → «Машқ» (ichida takror, statistika va Луғат); yangi «Рейтинг». Kalit va fayl nomi o'zgarmadi */
    /* 08.12.2026 (foydalanuvchi: «Машқ» boshqa joylarda ham bor, bu yer — lug'atga oid; «Hammasini to'g'rila»): «Машқ» → «Луғат»; ichidagi so'zlar ro'yxati — «Барча сўзлар» */
    ['takror', 'Луғат', SN + 'takror.html', sv('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>')],
    ['reyting', 'Рейтинг', SN + 'reyting.html', sv('<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H5a3 3 0 0 0 3 4"/><path d="M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4"/><path d="M8 20h8"/>')],
    ['qoida', 'Грамматика', SN + 'qoidalar.html', sv('<path d="M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2zM12 6v14"/>')],
    ['yana', 'Яна', SN + 'yana.html', sv('<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>')]
  ];

  var css =
    /* tepa tasma: hamma asosiy sahifada bir xil yashil tasma, oq sarlavha */
    '.q-hd{background:var(--em2,#0c5e3f);color:#fff;padding:calc(8px + env(safe-area-inset-top,0px)) 16px 12px}' +
    '.q-hr{display:flex;align-items:center;gap:10px;min-height:48px;max-width:528px;margin:0 auto}' +
    '.q-hr h1{margin:0;font-size:24px;line-height:1.15;font-weight:700}' +
    '.q-hr small{display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f6dc94}' +
    '.q-hr>div{flex:1;min-width:0}' +
    '.q-or{width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.14);color:#fff;text-decoration:none;display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.q-or svg{width:22px;height:22px}' +
    '.q-w{max-width:560px;margin:0 auto;padding:14px 16px calc(104px + env(safe-area-inset-bottom,0px));box-sizing:border-box}' +
    '.q-h{margin:20px 4px 8px;font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--ac)}' +
    /* qator kartasi: hajmli (pastida qalin chiziq), bosilganda pastga tushadi */
    '.q-rw{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;box-sizing:border-box;padding:10px 14px 13px;margin:0 0 10px;border-radius:18px;border:1.5px solid var(--bd);background:var(--cd);box-shadow:inset 0 -3px 0 var(--bd);color:var(--tx);text-decoration:none;font:inherit;font-size:16.5px;font-weight:700;text-align:left;cursor:pointer;transition:transform .06s,box-shadow .06s}' +
    '.q-rw:active{transform:translateY(2px);box-shadow:inset 0 -1px 0 var(--bd)}' +
    '.q-rw[hidden]{display:none}' +
    '.q-rw .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}' +
    '.q-rw small{font-size:13.5px;font-weight:400;line-height:1.35;color:var(--mu)}' +
    '.q-rw .ch{width:18px;height:18px;flex-shrink:0;color:var(--mu)}' +
    '.q-ib{width:44px;height:44px;border-radius:14px;background:var(--tint);color:var(--ac);display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.q-ib svg{width:24px;height:24px}' +
    /* pastki tugmalar */
    '.q-nav{position:fixed;z-index:20;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom,0px));width:calc(100% - 24px);max-width:536px;height:66px;box-sizing:border-box;padding:0 4px;border-radius:24px;background:var(--cd);box-shadow:0 6px 20px rgba(0,0,0,.3);display:flex;align-items:stretch}' +
    '.q-nav a{flex:1;min-width:0;font:600 11.5px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--mu);text-decoration:none;white-space:nowrap;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;-webkit-tap-highlight-color:transparent}' +
    '.q-nav .i{position:relative;width:56px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center;transition:background .15s}' +
    '.q-nav svg{width:24px;height:24px}' +
    '.q-nav .on{color:var(--ac);font-weight:700}' +
    '.q-nav .on .i{background:var(--tint)}' +
    '.q-nav .i b{position:absolute;right:2px;top:-3px;min-width:18px;height:18px;box-sizing:border-box;padding:0 5px;border-radius:9px;background:#c99434;color:#2B1D00;font-size:11px;font-weight:700;line-height:18px;text-align:center}' +
    '.q-nav a:focus-visible{outline:2px solid var(--ac);outline-offset:-4px;border-radius:18px}' +
    'body.y-ses .q-nav,body.tq-ses .q-nav{display:none}' +
    /* KOMPYUTER (05.12.2026, foydalanuvchi: maket → «Qil»; docs/texnik/24-kompyuter.md «Kompyuter tartibi»): keng oyna + sichqoncha yoki yotiq planshet —
       pastki tugmalar chapdagi menyuga aylanadi (html.kq — nav() qo'yadi), sahifa o'ngga suriladi; imtihon/mashg'ulotda menyu yashirin */
    '@media (min-width:1000px) and (hover:hover) and (pointer:fine),(min-width:1000px) and (min-height:600px) and (pointer:coarse){' +
    'html.kq body{padding-left:232px}html.kq body.y-ses,html.kq body.tq-ses{padding-left:0}' +
    'html.kq .q-nav{left:0;top:0;bottom:0;transform:none;width:232px;max-width:none;height:auto;border-radius:0;box-shadow:none;border-right:1px solid var(--bd);flex-direction:column;align-items:stretch;gap:4px;padding:22px 14px}' +
    'html.kq .q-nav::before{content:"نُورُ الطَّالِبِ";direction:rtl;text-align:right;font:700 28px/1.6 "DarsNaskh","Noto Naskh Arabic",serif;color:var(--em2,#0c5e3f);padding:0 10px 16px}' +
    'html.kq .q-nav a{flex:none;flex-direction:row;justify-content:flex-start;gap:10px;height:48px;padding:0 8px;border-radius:12px;font-size:15px;font-weight:500;color:var(--tx)}' +
    'html.kq .q-nav a:hover{background:var(--tint)}html.kq .q-nav .on{background:var(--tint);color:var(--ac);font-weight:700}' +
    'html.kq .q-nav .i{width:36px}html.kq .q-nav .on .i{background:none}html.kq .q-nav .i b{right:-6px}' +
    /* o'rtaga qo'yilgan fixed qatorlar (reyting «Сиз», xabarlar) — menyusiz qismning o'rtasiga; pastki tugmalar yo'q — pastroq */
    'html.kq body:not(.y-ses):not(.tq-ses) :is(.r-me,.lg-ts,.s-ok){left:calc(50% + 116px)}html.kq body:not(.tq-ses) .r-me{bottom:24px}}' +
    /* «Тез орада» (ruscha rejimda tarjimasi hali yo'q bo'lim — Qobiq.tez) */
    '.q-rw.q-tz{opacity:.62;cursor:default}.q-rw.q-tz:active{transform:none}' +
    '.q-tzb{flex-shrink:0;padding:3px 9px;border-radius:9px;background:var(--tint,#e8f3ee);color:var(--ac,#0f7a4f);font-size:12px;font-weight:700;white-space:nowrap}';
  try { var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st); } catch (e) {}

  /* sw.js: oldin bosh sahifa ro'yxatdan o'tkazardi; endi u xaritaga o'tkazib yuboradi — shuning uchun qobiq sahifalari o'zi ro'yxatdan o'tkazadi */
  if (!SN && 'serviceWorker' in navigator) try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}

  function J(k, d) { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } }
  /* «Луғат» ustidagi son — bugungi takror savollari soni: takror.html yozgan xulosadan (xarita tepasidagi «такрор» bilan bir xil).
     Xulosa kechagi bo'lsa — o'sha kungi «ertaga» soni; undan eski bo'lsa — «!» (takrorlar kutmoqda, soni noma'lum). */
  function son() {
    var x = J(SN ? 'takror-sinov-xulosa' : 'takror-xulosa', null), sl = 0;
    if (!x || x.v !== 1) return '';
    if (SN) try { sl = +localStorage.getItem('takror-sinov-kun') || 0; } catch (e) {}
    var kun = Math.floor((Date.now() + sl * 864e5 - new Date().getTimezoneOffset() * 6e4) / 864e5);
    return (x.kun === kun ? x.qoldi : x.kun === kun - 1 ? x.ertaga : '!') || '';
  }
  function birXil(a, b) { return a.split('#')[0] === b.split('#')[0]; }

  var Q = window.Qobiq = {
    SN: SN, UY: UY, ustiga: null, ru: window.TIL === 'ru',
    /* ruscha rejimda tarjimasi hali yo'q bo'lim (14.11.2026, foydalanuvchi: «скоро» bo'lib tursin): qator ochilmaydi, «›» o'rnida yorliq */
    tez: function (a) {
      if (!a) return;
      a.removeAttribute('href'); a.classList.add('q-tz'); a.setAttribute('aria-disabled', 'true');
      a.onclick = function (e) { e.preventDefault(); };
      var ch = a.querySelector('.ch'), b = document.createElement('span'); b.className = 'q-tzb'; b.textContent = 'Тез орада';
      if (ch) ch.parentNode.replaceChild(b, ch); else a.appendChild(b);
    },
    /* faol — qaysi tugma yonadi. Tarix: asosiy ekrandan bo'limga — oddiy o'tish; bo'limdan bo'limga — almashtirish
       (telefonning «orqaga» tugmasi doim asosiy ekranga qaytaradi, bo'limlar tarixda yig'ilmaydi). */
    nav: function (faol) {
      var n = document.getElementById('q-nav');
      if (!n) { n = document.createElement('nav'); n.id = 'q-nav'; n.className = 'q-nav'; n.setAttribute('aria-label', 'Асосий бўлимлар'); document.body.appendChild(n); }
      document.documentElement.classList.add('kq');   /* kompyuterda chapdagi menyu (CSS @media) */
      var s = son();
      /* tg.js uchun: dars va ichki sahifalardan «orqaga» shu bo'limga qaytaradi */
      try { sessionStorage.setItem('qobiq-uy', B.filter(function (b) { return b[0] === faol; })[0][2]); } catch (e) {}
      n.innerHTML = B.map(function (b) {
        return '<a' + (b[0] === faol ? ' class="on" aria-current="page"' : '') + ' href="' + b[2] + '" data-q="' + b[0] + '"><span class="i">' + b[3] +
          (b[0] === 'takror' && s ? '<b>' + s + '</b>' : '') + '</span>' + b[1] + '</a>';
      }).join('');
      [].forEach.call(n.querySelectorAll('a'), function (a) {
        a.onclick = function (e) {
          var q = a.getAttribute('data-q');
          if (q === faol) { e.preventDefault(); if (Q.ustiga) Q.ustiga(); else window.scrollTo(0, 0); return; }
          if (faol === 'yol') return;                  /* asosiy ekrandan: oddiy o'tish (Telegramda tg.js o'zi almashtiradi) */
          e.preventDefault();
          if (q === 'yol' && history.length > 1 && document.referrer && birXil(a.href, document.referrer)) history.back();
          else location.replace(a.href);
        };
      });
    }
  };
})();
