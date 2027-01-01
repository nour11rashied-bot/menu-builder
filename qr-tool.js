/* ============================================================
   qr-tool.js — منطق مولّد أكواد QR
   يحتاج إنترنت أول مرة فقط لتحميل المكتبة، ثم يعمل فوراً
   QR tool logic — needs internet ONCE to load the library
   ============================================================ */
(function () {
  var SOURCES = [
    'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js',
    'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
    'https://unpkg.com/qrcode-generator@1.4.4/qrcode.js'
  ];

  var go = document.getElementById('go');
  var msg = document.getElementById('msg');
  var out = document.getElementById('out');

  function load(i) {
    if (i >= SOURCES.length) {
      msg.textContent = '⚠️ تعذّر تحميل المكتبة — تأكد من الإنترنت ثم أعد فتح الصفحة / Could not load QR library — check internet & reopen';
      go.textContent = '❌ خطأ — Error';
      return;
    }
    var s = document.createElement('script');
    s.src = SOURCES[i];
    s.onload = function () { if (window.qrcode) ready(); else load(i + 1); };
    s.onerror = function () { load(i + 1); };
    document.head.appendChild(s);
  }

  function ready() {
    go.disabled = false;
    go.textContent = 'توليد الكود — Generate QR';
    go.onclick = generate;
  }

  function slug(u) {
    return u.replace(/^https?:\/\//i, '')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'qr';
  }

  function generate() {
    var url = document.getElementById('url').value.trim();
    if (!url) { msg.textContent = '⚠️ اكتب الرابط أولاً / Enter the URL first'; return; }
    if (!/^https?:\/\//i.test(url)) url = 'https://' + url;

    var lvl = document.getElementById('ecc').value || 'H';
    try {
      var qr = window.qrcode(0, lvl);   // 0 = حجم تلقائي / auto version
      qr.addData(url);
      qr.make();

      var count = qr.getModuleCount();
      var quiet = 4;                    // الحدود البيضاء / quiet zone
      var px = parseInt(document.getElementById('size').value, 10) || 2048;
      var scale = Math.floor(px / (count + quiet * 2));
      var real = scale * (count + quiet * 2);

      var c = document.createElement('canvas');
      c.width = real;
      c.height = real;
      var x = c.getContext('2d');
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, real, real);
      x.fillStyle = document.getElementById('col').value || '#000000';
      for (var r = 0; r < count; r += 1) {
        for (var q = 0; q < count; q += 1) {
          if (qr.isDark(r, q)) {
            x.fillRect((quiet + q) * scale, (quiet + r) * scale, scale, scale);
          }
        }
      }

      var dataUrl = c.toDataURL('image/png');
      out.style.display = 'block';
      out.innerHTML = '';

      var img = new Image();
      img.src = dataUrl;
      out.appendChild(img);

      var a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'qr-' + slug(url) + '-' + real + 'px.png';
      a.textContent = '⬇️ تحميل PNG للطباعة / Download print PNG';
      a.className = 'btn';
      out.appendChild(a);

      var cm = (real / 300 * 2.54).toFixed(1);
      var meta = document.createElement('div');
      meta.className = 'meta';
      meta.textContent = '✅ ' + real + '×' + real + 'px — بدقة 300dpi يطبع بنقاء حتى ~' + cm + ' سم — ECC ' + lvl;
      out.appendChild(meta);

      msg.textContent = '';
    } catch (e) {
      msg.textContent = '⚠️ الرابط طويل جداً أو غير صالح / URL too long or invalid';
    }
  }

  load(0);
})();
