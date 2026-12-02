/* ҚОБИҚ — bitta ilova (13.11.2026; docs/texnik.md 18).
   Asosiy sahifalarning hammasida bir xil: tepa tasma uslubi (.q-hd), qator kartalari (.q-rw) va pastdagi 4 tugma
   (Бош саҳифа · Машқ · Рейтинг · Грамматика · Яна). Ishlatish: <script src="qobiq.js"> → Qobiq.nav('yol' | 'takror' | 'reyting' | 'qoida' | 'yana').
   Mashg'ulot va imtihon paytida (body.y-ses, body.tq-ses) tugmalar yashirinadi.
   02.12.2026: tugmalar ustida «Эшитиш» mini-pleyeri (.q-mp; «Грамматика»dagi karta o'rniga — docs/grammatika-pleyer-reja.md 2). Dars sahifalarida qobiq yo'q — ular to'liq ekranda o'qiladi. */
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
    ['takror', 'Машқ', SN + 'takror.html', sv('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>')],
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
    '.q-w{max-width:560px;margin:0 auto;padding:14px 16px calc(104px + var(--qmp,0px) + env(safe-area-inset-bottom,0px));box-sizing:border-box}' +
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
    /* «Эшитиш» mini-pleyeri (02.12.2026): tugmalar ustida, hamma bo'limda. Ko'rinsa body.q-mpo → --qmp (64px): sahifalar pastki joyi
       va tugmalar ustidagi qatorlar (yol.html .y-cta, reyting.html .r-me, takror.html .lg-ts) shuncha yuqoriga suriladi */
    'body.q-mpo{--qmp:64px}body.q-mpo.y-ses,body.q-mpo.tq-ses{--qmp:0px}' +
    '.q-mp{position:fixed;z-index:20;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));width:calc(100% - 24px);max-width:536px;height:56px;box-sizing:border-box;padding:0 4px 0 8px;border-radius:18px;background:var(--cd);box-shadow:0 6px 20px rgba(0,0,0,.26);display:flex;align-items:center;gap:11px;color:var(--tx);text-decoration:none;overflow:hidden;-webkit-tap-highlight-color:transparent;transition:transform .08s}' +
    '.q-mp:active{transform:translateX(-50%) scale(.985)}' +
    '.q-mp .ic{width:40px;height:40px;border-radius:11px;background:#6B4FA0;color:#F3D58C;display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.q-mp .ic svg{width:22px;height:22px}' +
    '.q-mp .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}' +
    '.q-mp b{font-size:15px;line-height:1.25;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.q-mp small{font-size:12.5px;line-height:1.3;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.q-mp .pl{width:44px;height:44px;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--tx)}' +
    '.q-mp .pl svg{width:24px;height:24px}' +
    '.q-mp .pr{position:absolute;left:12px;right:12px;bottom:0;height:3px;border-radius:2px;background:var(--bd)}' +
    '.q-mp .pr i{display:block;height:100%;border-radius:2px;background:#8A6CC4}' +
    '.q-mp:focus-visible{outline:2px solid var(--ac);outline-offset:2px}' +
    'body.y-ses .q-mp,body.tq-ses .q-mp{display:none}' +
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

  /* «Эшитиш» mini-pleyeri (02.12.2026; foydalanuvchi: «Эшитиш» «Грамматика»da ortiqcha → «yaxshi yo'lni topib qil»).
     Bo'limlar alohida sahifa — ovoz bo'lim almashganda to'xtaydi, shuning uchun qator tinglash.html ni ochadi: oxirgi dars va rejim,
     to'xtagan joy (tinglash.html «tinglash-joy») va chiziqcha; ?o=1 — o'sha gapdan darrov davom etadi. Hech tinglamagan — «Эшитиш» (o'zi
     o'ynamaydi: birinchi kirishda ko'rsatma ochilsin). Ruscha rejimda yo'q — «Эшитиш» ruschalanmagan (avval kartasi «Тез орада» edi).
     Haqiqiy pleyer (bo'lim almashganda ham to'xtamaydi) — bitta sahifali qobiq bilan (reja 2, ish tartibi 1–2). */
  var MN = { l: 'Матн', v: 'Луғат', t: 'Таркиб' };
  function vq(t) { t = Math.max(0, t | 0); return (t / 60 | 0) + ':' + ('0' + t % 60).slice(-2); }
  function mp() {
    if (Q.ru || !document.body) return;
    var a = document.getElementById('q-mp'), n = null, m = 'l', j = null, b, k, f = 0, h = 'tinglash.html';
    try { n = localStorage.getItem('tinglash-dars'); m = localStorage.getItem('tinglash-mode') || 'l'; j = JSON.parse(localStorage.getItem('tinglash-joy') || 'null'); } catch (e) {}
    if (j && n && String(j.n) === String(n)) {
      b = j.u || n + '-дарс'; k = n + '-дарс · ' + (MN[j.m] || MN.l) + (j.d ? ' · ' + vq(j.t) + ' / ' + vq(j.d) : '');
      f = j.d ? Math.min(1, Math.max(0, j.t / j.d)) : 0; h += '?o=1';
    } else if (n) { b = n + '-дарс'; k = 'Эшитиш · ' + (MN[m] || MN.l); h += '?o=1'; }
    else { b = 'Эшитиш'; k = 'Дарсларни тинглаб ўрганиш'; }
    if (!a) { a = document.createElement('a'); a.id = 'q-mp'; a.className = 'q-mp'; document.body.appendChild(a); }
    a.href = h; a.setAttribute('aria-label', 'Эшитиш: ' + b);
    a.innerHTML = '<span class="ic">' + sv('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.6" height="7" rx="1.6" fill="currentColor" stroke="none"/><rect x="16.4" y="14" width="4.6" height="7" rx="1.6" fill="currentColor" stroke="none"/>') + '</span>' +
      '<span class="t"><b></b><small></small></span><span class="pl"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></span>' +
      (f ? '<span class="pr"><i style="width:' + (f * 100).toFixed(1) + '%"></i></span>' : '');
    a.querySelector('b').textContent = b; a.querySelector('small').textContent = k;
    document.body.classList.add('q-mpo');
  }

  /* orqaga qaytilganda (bfcache) yoki ilovaga qaytilganda — tinglashdagi yangi joy ko'rinsin */
  addEventListener('pageshow', function (e) { if (e.persisted && document.getElementById('q-mp')) mp(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && document.getElementById('q-mp')) mp(); });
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
      var s = son();
      mp();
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
