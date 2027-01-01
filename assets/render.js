/* ============================================================
   render.js — يبني صفحة القائمة من بيانات menu.js
   لا تحتاج تعديل هذا الملف — كل التغييرات في menu.js
   You never edit this file. All content lives in menu.js
   ============================================================ */
(function () {
  var D = window.MENU_DATA || {};
  var app = document.getElementById('menu-app');
  if (!app) return;
  var lang = 'ar';
  try { lang = localStorage.getItem('qrmenu-lang') || D.defaultLang || 'ar'; } catch (e) {}

  if (!D.name) {
    app.innerHTML = '<div style="padding:30px;text-align:center;font-family:Tahoma">' +
      '⚠️ ملف menu.js مفقود أو فارغ — Missing menu.js data</div>';
    return;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return '&#' + c.charCodeAt(0) + ';';
    });
  }

  function t(o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[lang] || o.ar || o.en || '';
  }

  function money(p) {
    var cur = t(D.currency || { ar: 'ج.س', en: 'SDG' });
    if (p == null || p === '') return (lang === 'ar' ? 'السعر عند الطلب' : 'Ask for price');
    var n = Number(p);
    var v = isNaN(n) ? String(p) : n.toLocaleString('en-US');
    return v + ' ' + cur;
  }

  function digits(s) { return String(s || '').replace(/[^0-9]/g, ''); }

  function updatedText() {
    if (!D.updated) return '';
    try {
      var d = new Date(D.updated + 'T00:00:00');
      return (lang === 'ar' ? 'آخر تحديث: ' : 'Last updated: ') +
        d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB',
          { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) { return ''; }
  }

  function applyTheme() {
    var th = D.theme || {};
    var r = document.documentElement.style;
    if (th.primary) {
      r.setProperty('--primary', th.primary);
      r.setProperty('--primary-2', th.primary);
    }
    if (th.accent) r.setProperty('--accent', th.accent);
    if (th.bg) r.setProperty('--bg', th.bg);
    var m = document.querySelector('meta[name=theme-color]');
    if (m && th.primary) m.setAttribute('content', th.primary);
  }

  function markActiveChip() {
    if (window._qrChipScroll) window.removeEventListener('scroll', window._qrChipScroll);
    var chips = [].slice.call(document.querySelectorAll('.chip'));
    if (!chips.length) return;
    var secs = chips.map(function (a) {
      return document.getElementById(a.getAttribute('href').slice(1));
    });
    var upd = function () {
      var y = window.scrollY + 120, i = 0, k;
      for (k = 0; k < secs.length; k += 1) { if (secs[k] && secs[k].offsetTop <= y) i = k; }
      chips.forEach(function (a, kk) { a.classList.toggle('active', kk === i); });
    };
    window._qrChipScroll = upd;
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }

  function render() {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.title = t(D.name) + (lang === 'ar' ? ' — قائمة الطعام' : ' — Menu');

    var links = {
      wa: D.whatsapp ? 'https://wa.me/' + digits(D.whatsapp) +
        '?text=' + encodeURIComponent((lang === 'ar' ?
          'السلام عليكم، حبيت أطلب من ' : 'Hello! I would like to order from ') + t(D.name)) : '',
      call: D.phone ? 'tel:+' + digits(D.phone) : ''
    };

    var cats = (D.categories || []).filter(function (c) { return (c.items || []).length > 0; });

    var h = '';
    h += '<header class="hero"><div class="wrap">';
    h += '<div class="logo">' +
      (D.logoImg ? '<img src="' + esc(D.logoImg) + '" alt="">' : esc(D.logo || '🍽️')) + '</div>';
    h += '<div><h1>' + esc(t(D.name)) + '</h1>';
    if (t(D.tagline)) h += '<div class="tagline">' + esc(t(D.tagline)) + '</div>';
    var up = updatedText();
    if (up) h += '<div class="updated">' + esc(up) + '</div>';
    h += '</div></div>';
    h += '<button class="lang-btn" id="langBtn" type="button">' +
      (lang === 'ar' ? 'English' : 'عربي') + '</button>';
    h += '</header>';

    if (cats.length) {
      h += '<nav class="chips"><div class="wrap"><div class="track">';
      cats.forEach(function (c) {
        h += '<a class="chip" href="#' + esc(c.id) + '">' +
          (c.icon ? esc(c.icon) + ' ' : '') + esc(t(c.name)) + '</a>';
      });
      h += '</div></div></nav>';
    }

    h += '<main class="wrap">';
    if (t(D.about)) {
      h += '<div class="item about" style="margin-top:14px"><div class="info"><div class="ds">' +
        esc(t(D.about)) + '</div></div></div>';
    }
    if (!cats.length) {
      h += '<div class="item" style="margin-top:14px"><div class="info"><div class="nm">' +
        (lang === 'ar' ? 'القائمة قادمة قريباً 🌟' : 'Menu coming soon 🌟') + '</div></div></div>';
    }
    cats.forEach(function (c) {
      h += '<section id="' + esc(c.id) + '">';
      h += '<div class="sec-head"><span class="ic">' + esc(c.icon || '🍽️') + '</span><h2>' +
        esc(t(c.name)) + '</h2><span class="line"></span></div>';
      (c.items || []).forEach(function (it) {
        h += '<div class="item' + (it.soldOut ? ' sold' : '') + '">';
        h += '<div class="info"><div class="nm">' + esc(t(it.name));
        if (it.soldOut) h += '<span class="badge">' + (lang === 'ar' ? 'غير متوفر' : 'Sold out') + '</span>';
        h += '</div>';
        if (t(it.desc)) h += '<div class="ds">' + esc(t(it.desc)) + '</div>';
        h += '</div>';
        if (it.img) h += '<img class="img" src="' + esc(it.img) + '" alt="">';
        h += '<div class="pr">' + esc(money(it.price)) + '</div>';
        h += '</div>';
      });
      h += '</section>';
    });

    h += '<footer><div class="brand">' +
      esc(t(D.poweredBy) || (lang === 'ar' ? 'قائمة رقمية' : 'Digital menu')) + '</div>';
    h += '<div class="hint">📲 ' +
      (lang === 'ar' ? 'امسح الكود واطلب واتساب' : 'Scan the code & order on WhatsApp') + '</div>';
    h += '</footer></main>';

    h += '<div class="fab">';
    if (links.wa) h += '<a class="wa" target="_blank" rel="noopener" href="' + links.wa + '">💬 ' +
      (lang === 'ar' ? 'اطلب واتساب' : 'WhatsApp') + '</a>';
    if (links.call) h += '<a class="call" href="' + links.call + '">📞 ' +
      (lang === 'ar' ? 'اتصل بنا' : 'Call us') + '</a>';
    h += '</div>';

    app.innerHTML = h;

    document.getElementById('langBtn').addEventListener('click', function () {
      lang = (lang === 'ar') ? 'en' : 'ar';
      try { localStorage.setItem('qrmenu-lang', lang); } catch (e) {}
      render();
    });

    markActiveChip();
  }

  applyTheme();
  render();
})();
