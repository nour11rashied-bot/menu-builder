/* ============================================================
   🍽️ بيانات قائمة الطعام — مطعم النيل (مطعم تجريبي / DEMO)
   ✏️ لتغيير أي صنف أو سعر: عدّل هذا الملف فقط
   ✏️ To change any item or price: edit ONLY this file
   💡 الأسعار تجريبية — بدّلها بأسعارك الحقيقية
   ============================================================ */

window.MENU_DATA = {

  /* معلومات المطعم / Restaurant info */
  id: "nile",
  updated: "2027-01-01",            // تاريخ آخر تحديث / last updated
  defaultLang: "ar",                // اللغة الافتراضية / default language

  name: { ar: "مطعم النيل", en: "Nile Restaurant" },
  tagline: { ar: "أكل سوداني أصيل — طعم البيت", en: "Authentic Sudanese home-style food" },

  logo: "🍽️",                        // إيموجي — أو استخدم logoImg لصورة
  // logoImg: "logo.png",            // صورة الشعار (اختياري)

  phone: "+249912345678",           // ⚠️ رقم تجريبي — بدّله
  whatsapp: "+249912345678",        // ⚠️ رقم تجريبي — بدّله بصيغة دولية

  theme: {                           // 🎨 ألوان المطعم / restaurant colors
    primary: "#0E6B4A",
    accent: "#D4A017",
    bg: "#FAF7F0"
  },

  currency: { ar: "ج.س", en: "SDG" },

  about: {
    ar: "مطبخ سوداني أصيل في قلب الخرطوم — فطور، غداء، ومشاوي على أصولها 🇸🇩",
    en: "Authentic Sudanese kitchen in the heart of Khartoum — breakfast, lunch & grills done right"
  },

  poweredBy: {
    ar: "قائمة رقمية من [اسم مطبعتك]",
    en: "Digital menu by [Your Print Shop]"
  },

  /* 📋 الأقسام والأصناف / Categories & items */
  categories: [
    {
      id: "breakfast",
      icon: "🥣",
      name: { ar: "الفطور السوداني", en: "Sudanese Breakfast" },
      items: [
        { name: { ar: "فول بالزيت", en: "Ful with Oil" },
          desc: { ar: "فول مدمس بالزيت والكمون والشطة", en: "Slow-cooked fava beans with oil, cumin & chili" },
          price: 3500 },
        { name: { ar: "فول بالطحينة", en: "Ful with Tahini" },
          desc: { ar: "مع الطحينة والليمون", en: "With tahini & lemon" },
          price: 4000 },
        { name: { ar: "طعمية (3 قطع)", en: "Ta'amiya (3 pcs)" },
          desc: { ar: "فول مدشوش مقرمش", en: "Crispy Sudanese falafel" },
          price: 2000 },
        { name: { ar: "بيض بالجبنة", en: "Eggs with Cheese" },
          desc: { ar: "بيض مقلي مع الجبنة", en: "Fried eggs with cheese" },
          price: 4500 },
        { name: { ar: "قراصة بالجبنة", en: "Gurasa with Cheese" },
          desc: { ar: "قراصة طازجة مع الجبنة", en: "Fresh gurasa bread with cheese" },
          price: 5000 }
      ]
    },
    {
      id: "mains",
      icon: "🍛",
      name: { ar: "الغداء — الأطباق الرئيسية", en: "Lunch — Main Dishes" },
      items: [
        { name: { ar: "كسرة وملاح العجور", en: "Kisra with Mullah Agar" },
          desc: { ar: "كسرة طازجة مع ملاح العجور ومكوناتها", en: "Fresh kisra with tomato mullah & sides" },
          price: 9000 },
        { name: { ar: "كسرة وملاح النخا", en: "Kisra with Chicken Mullah" },
          desc: { ar: "دجاج مطبوخ على الطريقة السودانية", en: "Chicken cooked the Sudanese way" },
          price: 11000 },
        { name: { ar: "قراصة بملاح اللحمة", en: "Gurasa with Meat Stew" },
          desc: { ar: "قراصة مع ملاح لحمة غني", en: "Gurasa bread with rich beef stew" },
          price: 10000 },
        { name: { ar: "عصيدة بملاح", en: "Aseeda with Mullah" },
          desc: { ar: "عصيدة الذرة مع الملاح", en: "Corn aseeda with savoury mullah" },
          price: 10000 },
        { name: { ar: "تقليا", en: "Tagalia" },
          desc: { ar: "بامية مع اللحمة على الطريقة السودانية", en: "Okra & beef stew, Sudanese style" },
          price: 12000 },
        { name: { ar: "مكرونة بالتقلية", en: "Pasta with Takleya" },
          desc: { ar: "مكرونة مع صلصة الطماطم السودانية", en: "Pasta with Sudanese tomato sauce" },
          price: 7000 }
      ]
    },
    {
      id: "grills",
      icon: "🍖",
      name: { ar: "المشاوي", en: "Grills" },
      items: [
        { name: { ar: "كباب لحم (3 أسياخ)", en: "Beef Kebab (3 skewers)" },
          desc: { ar: "على الفحم", en: "Charcoal grilled" },
          price: 13000 },
        { name: { ar: "لحمة مشوية مشكلة", en: "Mixed Grill Platter" },
          price: 18000 },
        { name: { ar: "شاورما دجاج", en: "Chicken Shawarma" },
          price: 9000 },
        { name: { ar: "سمك بلطي مشوي", en: "Grilled Tilapia" },
          desc: { ar: "سمك النيل الطازج", en: "Fresh Nile fish" },
          price: 15000 }
      ]
    },
    {
      id: "juices",
      icon: "🥤",
      name: { ar: "العصائر", en: "Fresh Juices" },
      items: [
        { name: { ar: "كركديه", en: "Karkade (Hibiscus)" },
          desc: { ar: "مثلج على أصوله", en: "Served ice cold" },
          price: 1500 },
        { name: { ar: "أرديب", en: "Aradeib (Tamarind)" },
          price: 1500 },
        { name: { ar: "سوبي", en: "Soobi" },
          desc: { ar: "مشروب سوداني تقليدي", en: "Traditional Sudanese drink" },
          price: 1500 },
        { name: { ar: "عصير مانجو", en: "Mango Juice" },
          price: 2500 },
        { name: { ar: "ليمون بالنعنع", en: "Lemon & Mint" },
          price: 1500 },
        { name: { ar: "كوكتيل فواكه", en: "Fruit Cocktail" },
          price: 3500 }
      ]
    },
    {
      id: "hot",
      icon: "☕",
      name: { ar: "الشاي والقهوة", en: "Tea & Coffee" },
      items: [
        { name: { ar: "شاي كنة", en: "Cinnamon Tea" },
          desc: { ar: "شاي بالقرفة والهيل", en: "Tea with cinnamon & cardamom" },
          price: 1000 },
        { name: { ar: "شاي بالنعنع", en: "Mint Tea" },
          price: 1000 },
        { name: { ar: "شاي بالحليب", en: "Milk Tea" },
          price: 1200 },
        { name: { ar: "قهوة سودانية", en: "Sudanese Coffee" },
          desc: { ar: "بالزنجبيل والقرنفل", en: "With ginger & cloves" },
          price: 2000 }
      ]
    },
    {
      id: "desserts",
      icon: "🍮",
      name: { ar: "الحلويات", en: "Desserts" },
      items: [
        { name: { ar: "مهلبية", en: "Mahalabiya" },
          desc: { ar: "بالفانيليا", en: "Vanilla pudding" },
          price: 1800 },
        { name: { ar: "بسبوسة", en: "Basbousa" },
          price: 2000 },
        { name: { ar: "بقلاوة", en: "Baklava" },
          price: 2500 },
        { name: { ar: "جلاب", en: "Jalab" },
          desc: { ar: "حلوى التمر الشهيرة", en: "Famous date dessert" },
          price: 2500,
          soldOut: true }
      ]
    }
  ]
};
