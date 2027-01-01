/* ============================================================
   landing.js — إعدادات صفحة الهبوط (Landing page)
   ✏️ عدّل رقم الواتساب هنا فقط — ثم لا تلمس شيئاً آخر
   ✏️ Edit ONLY your WhatsApp number here — nothing else
   ============================================================ */
var LANDING = {
  whatsapp: '+249912345678',   // ⚠️ رقم واتساب عملك بصيغة دولية / your business WhatsApp
  hello: {
    ar: 'السلام عليكم! مهتم بالقائمة الرقمية + كود QR لمطعمي 🍽️',
    en: 'Hello! I am interested in a digital menu + QR code for my restaurant 🍽️'
  }
};

(function () {
  var lang = 'ar';
  try { lang = localStorage.getItem('landing-lang') || 'ar'; } catch (e) {}

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    var b = document.getElementById('langBtn');
    if (b) b.textContent = (lang === 'ar') ? 'English' : 'عربي';
    var num = LANDING.whatsapp.replace(/[^0-9]/g, '');
    var txt = encodeURIComponent(LANDING.hello[lang] || LANDING.hello.ar);
    var href = 'https://wa.me/' + num + '?text=' + txt;
    var links = document.querySelectorAll('.wa-link');
    for (var i = 0; i < links.length; i += 1) links[i].href = href;
  }

  document.getElementById('langBtn').addEventListener('click', function () {
    lang = (lang === 'ar') ? 'en' : 'ar';
    try { localStorage.setItem('landing-lang', lang); } catch (e) {}
    apply();
  });

  apply();
})();
