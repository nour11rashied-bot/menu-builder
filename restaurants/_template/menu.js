/* ============================================================
   🆕 قالب مطعم جديد — انسخ مجلد _template وعدّل هذا الملف فقط
   NEW RESTAURANT TEMPLATE — copy the _template folder,
   rename it, and edit ONLY this file.

   الخطوات / Steps:
   1) انسخ مجلد _template وسمّه باسم قصير بالإنجليزية (مثل: olya)
   2) افتح menu.js وعدّل الاسم والأصناف والأسعار والواتساب
   3) افتح index.html بالدبل كليك للمعاينة
   ============================================================ */

window.MENU_DATA = {

  id: "my-restaurant",             // اسم قصير بدون مسافات / short name, no spaces
  updated: "2027-01-01",           // تاريخ آخر تحديث / last updated date
  defaultLang: "ar",               // "ar" أو "en"

  name: { ar: "اسم مطعمك", en: "Your Restaurant" },
  tagline: { ar: "سطر تعريفي قصير", en: "A short tagline" },
  logo: "🍽️",                      // إيموجي — أو ضع صورة في logoImg
  // logoImg: "logo.png",

  phone: "+249900000000",          // ⚠️ بدّل برقم المطعم الحقيقي
  whatsapp: "+249900000000",       // بصيغة دولية / international format

  theme: {                          // 🎨 ألوان المطعم / restaurant colors
    primary: "#0E6B4A",
    accent: "#D4A017",
    bg: "#FAF7F0"
  },

  currency: { ar: "ج.س", en: "SDG" },

  // about: { ar: "فقرة تعريفية قصيرة (اختياري)", en: "Short intro (optional)" },

  poweredBy: {
    ar: "قائمة رقمية من [اسم مطبعتك]",
    en: "Digital menu by [Your Print Shop]"
  },

  categories: [
    {
      id: "section-1",             // اسم قصير بدون مسافات لكل قسم
      icon: "🥣",                    // إيموجي القسم
      name: { ar: "اسم القسم", en: "Section Name" },
      items: [
        {
          name: { ar: "اسم الصنف", en: "Item name" },
          desc: { ar: "وصف قصير (اختياري)", en: "Short description (optional)" },
          price: 1000,
          soldOut: false,          // true = غير متوفر حالياً / currently unavailable
          // img: "photo.jpg"      // صورة الصنف (اختياري)
        },
        {
          name: { ar: "صنف ثاني بدون وصف", en: "Second item, no description" },
          price: 2000
        }
      ]
    }
  ]
};
