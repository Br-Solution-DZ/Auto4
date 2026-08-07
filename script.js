/* =========================================================
   NOVA AUTO — JavaScript principal
   Aucun framework, aucune dépendance, aucun build nécessaire.
   ========================================================= */

(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  /* ---------------------------------------------------------
     1) CONFIGURATION RAPIDE
     Remplacez ces valeurs avant de publier le site.
     Le numéro WhatsApp doit être écrit sans +, espace ni tiret.
     --------------------------------------------------------- */
  const CONFIG = {
    businessName: "NOVA AUTO",
    whatsappNumber: "213550000000",
    phoneDisplay: "+213 (0) 550 00 00 00",
    timeZone: "Africa/Algiers",
    storageCart: "nova-auto-cart-v1",
    storageLanguage: "nova-auto-language-v1",
    maxQuantityPerVehicle: 3
  };

  /* ---------------------------------------------------------
     2) TRADUCTIONS
     Le français affiché dans le HTML est collecté au chargement.
     Les textes dynamiques et toute la version arabe sont ici.
     --------------------------------------------------------- */
  const translations = {
    fr: {
      "meta.title": "NOVA AUTO | Showroom automobile à Blida",
      "meta.description": "NOVA AUTO — showroom automobile premium à Blida. Véhicules sélectionnés, accompagnement, reprise et livraison partout en Algérie.",
      "language.switch": "Passer en arabe",
      "opening.openUntil": "Ouvert · jusqu'à {time}",
      "opening.closed": "Fermé maintenant",
      "results.one": "{count} véhicule disponible",
      "results.many": "{count} véhicules disponibles",
      "product.add": "Ajouter au panier",
      "product.added": "Dans le panier",
      "product.ask": "Demander sur WhatsApp",
      "product.reference": "Réf.",
      "toast.added": "Véhicule ajouté au panier",
      "toast.updated": "Quantité mise à jour",
      "toast.removed": "Véhicule retiré du panier",
      "toast.cleared": "Votre panier a été vidé",
      "toast.maximum": "Quantité maximale atteinte",
      "cart.orderIntro": "Bonjour NOVA AUTO, je souhaite recevoir une offre pour ma sélection :",
      "cart.orderTotal": "Total indicatif",
      "cart.orderOutro": "Pouvez-vous me confirmer la disponibilité et le prix final ?",
      "whatsapp.general": "Bonjour NOVA AUTO, je souhaite obtenir plus d'informations sur vos véhicules.",
      "whatsapp.trade": "Bonjour NOVA AUTO, je souhaite faire estimer mon véhicule pour une reprise. Pouvez-vous m'indiquer les informations et photos nécessaires ?",
      "whatsapp.appointment": "Bonjour NOVA AUTO, je souhaite prendre rendez-vous au showroom. Quels créneaux sont disponibles ?",
      "whatsapp.product": "Bonjour NOVA AUTO, je souhaite avoir plus d'informations sur le véhicule {name} ({reference}), affiché à {price}.",
      "aria.openMenu": "Ouvrir le menu",
      "aria.closeMenu": "Fermer le menu",
      "aria.openCart": "Ouvrir le panier",
      "aria.closeCart": "Fermer le panier",
      "aria.remove": "Retirer {name} du panier",
      "aria.add": "Ajouter {name} au panier",
      "aria.ask": "Demander des informations sur {name}",
      "aria.gallery": "Agrandir : {caption}",
      "legal.privacyTitle": "Politique de confidentialité"
    },
    ar: {
      "meta.title": "نوفا أوتو | صالة عرض سيارات في البليدة",
      "meta.description": "نوفا أوتو — صالة عرض سيارات مميزة في البليدة. سيارات مختارة، مرافقة، استبدال وتوصيل إلى جميع ولايات الجزائر.",
      "language.switch": "التبديل إلى الفرنسية",
      "accessibility.skip": "الانتقال إلى المحتوى",
      "announcement.delivery": "التوصيل متاح إلى 58 ولاية",
      "nav.home": "الرئيسية",
      "nav.vehicles": "السيارات",
      "nav.services": "خدماتنا",
      "nav.gallery": "المعرض",
      "nav.reviews": "آراء العملاء",
      "nav.contact": "اتصل بنا",
      "nav.whatsapp": "تحدث مع مستشار",
      "cart.short": "السلة",
      "hero.eyebrow": "صالة عرض سيارات · البليدة",
      "hero.title": "طريقك تبدأ <em>باختيار موثوق.</em>",
      "hero.description": "سيارات مختارة بعناية، تعامل شفاف وتجربة صُمّمت لتمنحك راحة البال.",
      "hero.ctaStock": "اكتشف السيارات المتوفرة",
      "hero.ctaWhatsapp": "راسلنا عبر واتساب",
      "hero.statDelivered": "سيارة تم تسليمها",
      "hero.statRating": "تقييم العملاء",
      "hero.statWilayas": "ولاية نخدمها",
      "hero.featuredLabel": "وصل حديثاً",
      "hero.scroll": "اكتشف",
      "product.zeroKm": "0 كم",
      "product.hybrid": "هجين",
      "product.automatic": "أوتوماتيك",
      "product.from": "ابتداءً من",
      "currency": "دج",
      "trust.warrantyTitle": "ضمان واضح",
      "trust.warrantyText": "حتى 12 شهراً",
      "trust.inspectedTitle": "سيارات مفحوصة",
      "trust.inspectedText": "أكثر من 80 نقطة",
      "trust.paymentTitle": "دفع آمن",
      "trust.paymentText": "ملف شفاف",
      "trust.deliveryTitle": "توصيل وطني",
      "trust.deliveryText": "إلى 58 ولاية",
      "vehicles.eyebrow": "التشكيلة المتوفرة",
      "vehicles.title": "سيارتك القادمة<br><em>قد تكون هنا.</em>",
      "vehicles.description": "تشكيلة منتقاة من السيارات الحديثة، مفحوصة وجاهزة للانطلاق.",
      "vehicles.updated": "تم تحديث المخزون اليوم",
      "vehicles.emptyTitle": "لم نعثر على سيارة",
      "vehicles.emptyText": "جرّب فئة أخرى أو غيّر عبارة البحث.",
      "vehicles.reset": "إعادة ضبط الفلاتر",
      "filter.all": "الكل",
      "filter.suv": "دفع رباعي SUV",
      "filter.sedan": "سيدان",
      "filter.city": "سيارات المدينة",
      "filter.electric": "كهربائية",
      "filter.premium": "فاخرة",
      "filter.searchLabel": "البحث عن سيارة",
      "filter.searchPlaceholder": "ابحث…",
      "filter.sortLabel": "ترتيب السيارات",
      "sort.featured": "المميزة أولاً",
      "sort.priceAsc": "السعر: من الأقل",
      "sort.priceDesc": "السعر: من الأعلى",
      "sort.newest": "الأحدث",
      "services.eyebrow": "أكثر من مجرد بيع",
      "services.title": "خدمة متكاملة،<br><em>من الاختيار إلى الطريق.</em>",
      "services.inspectionTitle": "الفحص والضمان",
      "services.inspectionText": "تخضع كل سيارة لفحص دقيق، ونقدم لك تاريخها وحالتها بكل وضوح.",
      "services.included": "مشمول مع الشراء",
      "services.financeTitle": "تمويل يناسبك",
      "services.financeText": "نوجّهك نحو حلول التمويل المتاحة حسب ملفك ومشروعك.",
      "services.study": "دراسة شخصية",
      "services.tradeTitle": "استبدال سيارتك",
      "services.tradeText": "احصل على تقييم عادل واستفد من قيمة سيارتك لاقتناء سيارتك القادمة.",
      "services.estimate": "تقييم مجاني",
      "services.deliveryTitle": "الإجراءات والتوصيل",
      "services.deliveryText": "نرافقك في الملف الإداري مع إمكانية التوصيل إلى جميع أنحاء الجزائر.",
      "services.everywhere": "في جميع أنحاء الجزائر",
      "trade.eyebrow": "استبدال السيارات",
      "trade.title": "هل تريد بيع سيارتك؟<br><em>لنتحدث.</em>",
      "trade.text": "أرسل لنا معلومات سيارتك وسيرد فريقنا عليك بتقييم أولي.",
      "trade.cta": "اطلب تقييماً",
      "trade.step1": "أرسل الصور",
      "trade.step2": "استلم التقييم",
      "trade.step3": "أكمل العملية في الصالة",
      "gallery.eyebrow": "خلف الكواليس",
      "gallery.title": "ادخل إلى<br><em>عالم نوفا.</em>",
      "gallery.description": "من صالة العرض إلى تسليم المفاتيح، نهتم بكل تفصيل لنجعل تجربتك مميزة.",
      "gallery.labelShowroom": "مساحتنا",
      "gallery.caption1": "صالة العرض",
      "gallery.labelSelection": "التشكيلة",
      "gallery.caption2": "طرازات فاخرة",
      "gallery.labelStock": "متوفرة",
      "gallery.caption3": "جاهزة للانطلاق",
      "gallery.labelDetail": "الفحص",
      "gallery.caption4": "عناية بالتفاصيل",
      "gallery.labelPreparation": "التحضير",
      "gallery.caption5": "لمسات متقنة",
      "gallery.labelDelivery": "التسليم",
      "gallery.caption6": "اللحظة المنتظرة",
      "reviews.eyebrow": "عملاء وثقوا بنا",
      "reviews.title": "الثقة تُكتسب،<br><em>عميلاً بعد عميل.</em>",
      "reviews.basedOn": "بناءً على 86 تقييماً موثقاً",
      "reviews.review1": "فريق جاد وشفاف. حصلت على جميع المعلومات قبل زيارتي وكانت السيارة مطابقة تماماً لما عُرض.",
      "reviews.city1": "البليدة · شراء SUV",
      "reviews.review2": "تجربة جميلة جداً من أول محادثة على واتساب إلى غاية التسليم. الإجراءات كانت سريعة وواضحة.",
      "reviews.city2": "الجزائر · شراء سيدان",
      "reviews.review3": "تقييم عادل لسيارتي القديمة، استبدال سهل ومتابعة ممتازة. أوصي بنوفا أوتو دون تردد.",
      "reviews.city3": "المدية · استبدال وشراء",
      "reviews.review4": "قدّرت تجاوب المستشار ووضوح الوثائق. تم التوصيل إلى وهران في الموعد المتفق عليه.",
      "reviews.city4": "وهران · توصيل",
      "reviews.review5": "السيارة ممتازة، السعر المعلن محترم والفريق محترف. سأعود إليهم في عملية الشراء القادمة.",
      "reviews.city5": "سطيف · شراء سيارة فاخرة",
      "reviews.verified": "✓ موثق",
      "contact.eyebrow": "تفضل بزيارتنا",
      "contact.title": "زيارتك القادمة<br><em>تبدأ من هنا.</em>",
      "contact.description": "زر صالة العرض أو اتصل بنا أو راسلنا عبر واتساب. فريقنا في خدمتك.",
      "contact.directions": "الحصول على الاتجاهات",
      "contact.showroom": "صالة نوفا أوتو",
      "contact.addressShort": "طريق الشريعة، البليدة",
      "contact.phone": "الهاتف",
      "contact.whatsappResponse": "رد سريع",
      "contact.hours": "ساعات العمل",
      "contact.sunThu": "الأحد — الخميس",
      "contact.saturday": "السبت",
      "contact.friday": "الجمعة",
      "contact.closed": "مغلق",
      "contact.appointment": "احجز موعداً",
      "cta.eyebrow": "لديك سؤال حول سيارة؟",
      "cta.title": "فريقنا يجيبك عبر واتساب.",
      "cta.button": "ابدأ المحادثة",
      "footer.tagline": "السيارات بكل ثقة. تشكيلة مميزة ومرافقة إنسانية في البليدة وجميع أنحاء الجزائر.",
      "footer.navigation": "التصفح",
      "footer.services": "الخدمات",
      "footer.buy": "شراء سيارة",
      "footer.trade": "استبدال سيارة",
      "footer.finance": "التمويل",
      "footer.delivery": "التوصيل الوطني",
      "footer.warranty": "الضمان والمتابعة",
      "footer.findUs": "موقعنا",
      "footer.address": "طريق الشريعة<br>البليدة 09000، الجزائر",
      "footer.company": "نوفا أوتو ش.ذ.م.م",
      "footer.legalNotice": "يجب استبدال المعلومات القانونية بالبيانات الرسمية لمؤسستك.",
      "footer.rights": "جميع الحقوق محفوظة.",
      "footer.legal": "الإشعارات القانونية",
      "footer.privacy": "الخصوصية",
      "footer.backTop": "العودة إلى الأعلى",
      "cart.eyebrow": "اختياراتك",
      "cart.title": "السلة",
      "cart.emptyTitle": "سلتك فارغة",
      "cart.emptyText": "أضف السيارات التي تهمك لطلب عرض مجمّع.",
      "cart.explore": "استكشف السيارات",
      "cart.estimatedTotal": "المجموع التقديري",
      "cart.disclaimer": "سيؤكد مستشارنا السعر النهائي ومدى التوفر.",
      "cart.orderWhatsapp": "اطلب عبر واتساب",
      "cart.clear": "إفراغ السلة",
      "legal.title": "الإشعارات القانونية",
      "legal.publisherTitle": "ناشر الموقع",
      "legal.publisherText": "نوفا أوتو ش.ذ.م.م — طريق الشريعة، البليدة 09000، الجزائر. السجل التجاري والرقم الجبائي ورقم الإحصاء مذكورة أسفل الصفحة.",
      "legal.hostTitle": "الاستضافة",
      "legal.hostText": "موقع ثابت مستضاف عبر GitHub Pages. شركة GitHub, Inc.، 88 Colin P. Kelly Jr. Street، سان فرانسيسكو، الولايات المتحدة.",
      "legal.dataTitle": "البيانات الشخصية",
      "legal.dataText": "لا يرسل هذا الموقع أي بيانات إلى قاعدة بيانات. تُحفظ السلة داخل متصفحك فقط. تخضع محادثات واتساب لسياسة خصوصية واتساب.",
      "legal.imagesTitle": "المحتوى والصور",
      "legal.imagesText": "النصوص والأسعار والسيارات ومعلومات الاتصال المعروضة تجريبية ويجب استبدالها قبل النشر.",
      "floatingWhatsapp": "كيف نساعدك؟",
      "opening.openUntil": "مفتوح · إلى {time}",
      "opening.closed": "مغلق الآن",
      "results.one": "سيارة واحدة متوفرة",
      "results.many": "{count} سيارات متوفرة",
      "product.add": "أضف إلى السلة",
      "product.added": "في السلة",
      "product.ask": "استفسر عبر واتساب",
      "product.reference": "المرجع",
      "toast.added": "تمت إضافة السيارة إلى السلة",
      "toast.updated": "تم تحديث الكمية",
      "toast.removed": "تم حذف السيارة من السلة",
      "toast.cleared": "تم إفراغ السلة",
      "toast.maximum": "بلغت الكمية القصوى",
      "cart.orderIntro": "مرحباً نوفا أوتو، أود الحصول على عرض للسيارات التالية:",
      "cart.orderTotal": "المجموع التقديري",
      "cart.orderOutro": "هل يمكنكم تأكيد التوفر والسعر النهائي؟",
      "whatsapp.general": "مرحباً نوفا أوتو، أود الحصول على مزيد من المعلومات حول السيارات المتوفرة لديكم.",
      "whatsapp.trade": "مرحباً نوفا أوتو، أود تقييم سيارتي بغرض الاستبدال. ما هي المعلومات والصور المطلوبة؟",
      "whatsapp.appointment": "مرحباً نوفا أوتو، أود حجز موعد في صالة العرض. ما هي المواعيد المتاحة؟",
      "whatsapp.product": "مرحباً نوفا أوتو، أود معرفة المزيد عن سيارة {name} ({reference}) المعروضة بسعر {price}.",
      "aria.openMenu": "فتح القائمة",
      "aria.closeMenu": "إغلاق القائمة",
      "aria.openCart": "فتح السلة",
      "aria.closeCart": "إغلاق السلة",
      "aria.remove": "حذف {name} من السلة",
      "aria.add": "إضافة {name} إلى السلة",
      "aria.ask": "طلب معلومات عن {name}",
      "aria.gallery": "تكبير الصورة: {caption}",
      "legal.privacyTitle": "سياسة الخصوصية"
    }
  };

  /* Conserver les textes français déclarés directement dans le HTML. */
  document.querySelectorAll("[data-i18n], [data-i18n-html], [data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18n || element.dataset.i18nHtml || element.dataset.i18nPlaceholder;
    if (!key || Object.prototype.hasOwnProperty.call(translations.fr, key)) return;
    if (element.dataset.i18nHtml) translations.fr[key] = element.innerHTML.trim();
    else if (element.dataset.i18nPlaceholder) translations.fr[key] = element.getAttribute("placeholder") || "";
    else translations.fr[key] = element.textContent.trim();
  });

  const products = [
    {
      id: "aurora-x7",
      reference: "NA-2501",
      category: "suv",
      categoryLabel: { fr: "SUV familial", ar: "SUV عائلية" },
      name: { fr: "Aurora X7 Hybrid", ar: "أورورا X7 هايبرد" },
      badge: { fr: "Nouveau", ar: "جديد" },
      badgeAccent: true,
      year: 2025,
      fuel: { fr: "Hybride", ar: "هجين" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "0 km", ar: "0 كم" },
      price: 8990000,
      image: "assets/images/vehicle-aurora.webp",
      alt: { fr: "Aurora X7 Hybrid blanche vue de face au coucher du soleil", ar: "سيارة أورورا X7 هايبرد بيضاء عند الغروب" },
      featured: 1
    },
    {
      id: "orion-s-line",
      reference: "NA-2418",
      category: "sedan",
      categoryLabel: { fr: "Berline", ar: "سيدان" },
      name: { fr: "Orion S Line", ar: "أوريون S لاين" },
      badge: { fr: "Disponible", ar: "متوفرة" },
      badgeAccent: false,
      year: 2024,
      fuel: { fr: "Diesel", ar: "ديزل" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "12 500 km", ar: "12 500 كم" },
      price: 7450000,
      image: "assets/images/vehicle-orion.webp",
      alt: { fr: "Berline Orion S Line blanche dans un décor extérieur", ar: "سيارة أوريون S لاين سيدان بيضاء في الخارج" },
      featured: 2
    },
    {
      id: "e-motion-100",
      reference: "NA-2507",
      category: "electric",
      categoryLabel: { fr: "100% électrique", ar: "كهربائية 100%" },
      name: { fr: "E-Motion 100", ar: "إي موشن 100" },
      badge: { fr: "Électrique", ar: "كهربائية" },
      badgeAccent: true,
      year: 2025,
      fuel: { fr: "Électrique", ar: "كهرباء" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "0 km", ar: "0 كم" },
      price: 6980000,
      image: "assets/images/vehicle-emotion.webp",
      alt: { fr: "Crossover électrique E-Motion vert vu de face", ar: "سيارة إي موشن الكهربائية الخضراء من الأمام" },
      featured: 3
    },
    {
      id: "veloce-c",
      reference: "NA-2423",
      category: "city",
      categoryLabel: { fr: "Citadine sport", ar: "سيارة مدينة رياضية" },
      name: { fr: "Veloce C", ar: "فيلوتشي C" },
      badge: { fr: "Faible km", ar: "مسافة قليلة" },
      badgeAccent: false,
      year: 2024,
      fuel: { fr: "Essence", ar: "بنزين" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "7 800 km", ar: "7 800 كم" },
      price: 4250000,
      image: "assets/images/vehicle-veloce.webp",
      alt: { fr: "Veloce C grise avec finition sportive", ar: "سيارة فيلوتشي C رمادية بتجهيز رياضي" },
      featured: 4
    },
    {
      id: "grand-touring",
      reference: "NA-2512",
      category: "premium",
      categoryLabel: { fr: "Premium", ar: "فاخرة" },
      name: { fr: "Grand Touring", ar: "غراند تورينغ" },
      badge: { fr: "Signature", ar: "سيغنتشر" },
      badgeAccent: true,
      year: 2025,
      fuel: { fr: "Hybride", ar: "هجين" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "0 km", ar: "0 كم" },
      price: 12900000,
      image: "assets/images/vehicle-grand.webp",
      alt: { fr: "Grand Touring noire dans un paysage boisé", ar: "سيارة غراند تورينغ سوداء وسط الأشجار" },
      featured: 5
    },
    {
      id: "atlas-4x4",
      reference: "NA-2411",
      category: "suv",
      categoryLabel: { fr: "SUV 4x4", ar: "SUV دفع رباعي" },
      name: { fr: "Atlas 4x4", ar: "أطلس 4x4" },
      badge: { fr: "Garanti", ar: "مضمونة" },
      badgeAccent: false,
      year: 2024,
      fuel: { fr: "Diesel", ar: "ديزل" },
      transmission: { fr: "Automatique", ar: "أوتوماتيك" },
      mileage: { fr: "18 500 km", ar: "18 500 كم" },
      price: 9750000,
      image: "assets/images/vehicle-atlas.webp",
      alt: { fr: "SUV Atlas 4x4 noir vu de face", ar: "سيارة أطلس 4x4 سوداء من الأمام" },
      featured: 6
    }
  ];

  /* ---------------------------------------------------------
     3) ÉTAT ET OUTILS
     --------------------------------------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  let currentLanguage = "fr";
  let activeFilter = "all";
  let searchTerm = "";
  let sortMode = "featured";
  let cart = loadCart();
  let toastTimer = null;
  let lastFocusedElement = null;
  let lightboxIndex = 0;
  let currentReview = 0;
  let scrollTicking = false;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); }
    catch (error) { return null; }
  }

  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); }
    catch (error) { /* Le site reste fonctionnel si le stockage est bloqué. */ }
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(safeStorageGet(CONFIG.storageCart) || "[]");
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => products.some((product) => product.id === item.id))
        .map((item) => ({
          id: item.id,
          quantity: Math.min(CONFIG.maxQuantityPerVehicle, Math.max(1, Number(item.quantity) || 1))
        }));
    } catch (error) {
      return [];
    }
  }

  function saveCart() {
    safeStorageSet(CONFIG.storageCart, JSON.stringify(cart));
  }

  function escapeHTML(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function t(key, variables = {}) {
    const languagePack = translations[currentLanguage] || translations.fr;
    let value = languagePack[key];
    if (value === undefined) value = translations.fr[key];
    if (value === undefined) return key;
    return Object.entries(variables).reduce(
      (text, [name, replacement]) => text.replaceAll(`{${name}}`, String(replacement)),
      String(value)
    );
  }

  function localized(field) {
    return field[currentLanguage] || field.fr;
  }

  function formatNumber(number) {
    return new Intl.NumberFormat(currentLanguage === "ar" ? "ar-DZ" : "fr-DZ", {
      maximumFractionDigits: 0
    }).format(number);
  }

  function formatPrice(price) {
    return `${formatNumber(price)} ${t("currency")}`;
  }

  function icon(name) {
    return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
  }

  function getProduct(id) {
    return products.find((product) => product.id === id);
  }

  function showToast(message) {
    const toast = $("#toast");
    const text = $("#toastText");
    if (!toast || !text) return;
    text.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function setBodyLock() {
    const shouldLock = $("#cartDrawer")?.classList.contains("is-open") ||
      $("#lightbox")?.classList.contains("is-open") ||
      $("#mobileMenu")?.classList.contains("is-open") ||
      $("#legalDialog")?.open;
    document.body.classList.toggle("no-scroll", Boolean(shouldLock));
  }

  /* ---------------------------------------------------------
     4) LANGUE FR / AR ET RTL
     --------------------------------------------------------- */
  function applyTranslations() {
    $$('[data-i18n]').forEach((element) => {
      const value = t(element.dataset.i18n);
      if (value !== element.dataset.i18n) element.textContent = value;
    });

    $$('[data-i18n-html]').forEach((element) => {
      const value = t(element.dataset.i18nHtml);
      if (value !== element.dataset.i18nHtml) element.innerHTML = value;
    });

    $$('[data-i18n-placeholder]').forEach((element) => {
      const value = t(element.dataset.i18nPlaceholder);
      if (value !== element.dataset.i18nPlaceholder) element.setAttribute("placeholder", value);
    });

    $$('[data-alt-fr]').forEach((image) => {
      image.alt = image.dataset[currentLanguage === "ar" ? "altAr" : "altFr"] || image.alt;
    });

    document.title = t("meta.title");
    const description = $('meta[name="description"]');
    if (description) description.setAttribute("content", t("meta.description"));

    const switchButton = $("#languageSwitch");
    const switchLabel = $("#languageLabel");
    if (switchLabel) switchLabel.textContent = currentLanguage === "fr" ? "AR" : "FR";
    if (switchButton) switchButton.setAttribute("aria-label", t("language.switch"));

    const mapFrame = $("#mapFrame");
    if (mapFrame) mapFrame.title = currentLanguage === "ar" ? "موقع صالة نوفا أوتو في البليدة" : "Localisation de NOVA AUTO à Blida";

    updateMenuAccessibility();
    updateCartAccessibility();
    updateOpeningStatus();
    updateGalleryAccessibility();
  }

  function setLanguage(language, persist = true) {
    currentLanguage = language === "ar" ? "ar" : "fr";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    if (persist) safeStorageSet(CONFIG.storageLanguage, currentLanguage);

    applyTranslations();
    renderProducts();
    renderCart();
    updateLightboxContent(false);
    updateWhatsAppLinks();
    goToReview(currentReview, false);
  }

  $("#languageSwitch")?.addEventListener("click", () => {
    setLanguage(currentLanguage === "fr" ? "ar" : "fr");
  });

  /* ---------------------------------------------------------
     5) CATALOGUE, RECHERCHE ET FILTRES
     --------------------------------------------------------- */
  function getFilteredProducts() {
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
    let result = products.filter((product) => {
      const categoryMatches = activeFilter === "all" || product.category === activeFilter;
      const searchable = [
        product.name.fr,
        product.name.ar,
        product.categoryLabel.fr,
        product.categoryLabel.ar,
        product.reference,
        product.fuel.fr,
        product.fuel.ar
      ].join(" ").toLocaleLowerCase();
      return categoryMatches && (!normalizedSearch || searchable.includes(normalizedSearch));
    });

    result = [...result].sort((a, b) => {
      if (sortMode === "price-asc") return a.price - b.price;
      if (sortMode === "price-desc") return b.price - a.price;
      if (sortMode === "newest") return b.year - a.year || a.featured - b.featured;
      return a.featured - b.featured;
    });

    return result;
  }

  function productCardTemplate(product, index) {
    const isInCart = cart.some((item) => item.id === product.id);
    const badgeClass = product.badgeAccent ? " product-badge--accent" : "";
    const addLabel = isInCart ? t("product.added") : t("product.add");
    return `
      <article class="product-card" data-product-id="${escapeHTML(product.id)}" style="transition-delay:${Math.min(index * 65, 260)}ms">
        <div class="product-card__media">
          <img src="${escapeHTML(product.image)}" alt="${escapeHTML(localized(product.alt))}" width="500" height="375" loading="lazy">
          <div class="product-card__badges">
            <span class="product-badge${badgeClass}">${escapeHTML(localized(product.badge))}</span>
          </div>
          <button class="product-card__quick" type="button" data-product-inquiry="${escapeHTML(product.id)}" aria-label="${escapeHTML(t("aria.ask", { name: localized(product.name) }))}">
            ${icon("arrow-up")}
          </button>
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span>${escapeHTML(localized(product.categoryLabel))}</span>
            <span>${escapeHTML(t("product.reference"))} ${escapeHTML(product.reference)} · ${product.year}</span>
          </div>
          <h3>${escapeHTML(localized(product.name))}</h3>
          <div class="product-card__specs">
            <div class="product-spec">${icon("road")}<span>${escapeHTML(localized(product.mileage))}</span></div>
            <div class="product-spec">${icon("fuel")}<span>${escapeHTML(localized(product.fuel))}</span></div>
            <div class="product-spec">${icon("gear")}<span>${escapeHTML(localized(product.transmission))}</span></div>
          </div>
          <div class="product-card__price">
            <small>${escapeHTML(t("product.from"))}</small>
            <strong>${escapeHTML(formatNumber(product.price))} <span>${escapeHTML(t("currency"))}</span></strong>
          </div>
          <div class="product-card__actions">
            <button class="product-add${isInCart ? " is-added" : ""}" type="button" data-product-add="${escapeHTML(product.id)}" aria-label="${escapeHTML(t("aria.add", { name: localized(product.name) }))}">
              ${isInCart ? "<span aria-hidden=\"true\">✓</span>" : icon("cart")}
              <span>${escapeHTML(addLabel)}</span>
            </button>
            <button class="product-inquiry" type="button" data-product-inquiry="${escapeHTML(product.id)}" aria-label="${escapeHTML(t("aria.ask", { name: localized(product.name) }))}" title="${escapeHTML(t("product.ask"))}">
              ${icon("whatsapp")}
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderProducts() {
    const grid = $("#productGrid");
    const empty = $("#catalogEmpty");
    const result = getFilteredProducts();
    if (!grid || !empty) return;

    grid.innerHTML = result.map(productCardTemplate).join("");
    empty.hidden = result.length > 0;
    grid.hidden = result.length === 0;

    const count = result.length;
    const countElement = $("#resultsCount");
    if (countElement) countElement.textContent = t(count === 1 ? "results.one" : "results.many", { count: formatNumber(count) });

    requestAnimationFrame(() => {
      $$(".product-card", grid).forEach((card) => card.classList.add("is-visible"));
    });
  }

  $("#filterList")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    $$("[data-filter]", $("#filterList")).forEach((item) => item.classList.toggle("is-active", item === button));
    renderProducts();
  });

  $("#vehicleSearch")?.addEventListener("input", (event) => {
    searchTerm = event.target.value;
    renderProducts();
  });

  $("#vehicleSort")?.addEventListener("change", (event) => {
    sortMode = event.target.value;
    renderProducts();
  });

  $("#resetFilters")?.addEventListener("click", () => {
    activeFilter = "all";
    searchTerm = "";
    sortMode = "featured";
    const search = $("#vehicleSearch");
    const sort = $("#vehicleSort");
    if (search) search.value = "";
    if (sort) sort.value = "featured";
    $$("[data-filter]", $("#filterList")).forEach((button) => button.classList.toggle("is-active", button.dataset.filter === "all"));
    renderProducts();
  });

  $("#productGrid")?.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-product-add]");
    const inquiryButton = event.target.closest("[data-product-inquiry]");
    if (addButton) addToCart(addButton.dataset.productAdd);
    if (inquiryButton) inquireProduct(inquiryButton.dataset.productInquiry);
  });

  /* ---------------------------------------------------------
     6) PANIER LOCAL
     --------------------------------------------------------- */
  function cartQuantity() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function cartTotal() {
    return cart.reduce((sum, item) => {
      const product = getProduct(item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }

  function addToCart(id) {
    const product = getProduct(id);
    if (!product) return;
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      if (existing.quantity >= CONFIG.maxQuantityPerVehicle) {
        showToast(t("toast.maximum"));
        return;
      }
      existing.quantity += 1;
      showToast(t("toast.updated"));
    } else {
      cart.push({ id, quantity: 1 });
      showToast(t("toast.added"));
    }
    saveCart();
    renderCart();
    syncProductButtons();
    bumpCartCount();
  }

  function updateCartItem(id, delta) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    if (delta > 0 && item.quantity >= CONFIG.maxQuantityPerVehicle) {
      showToast(t("toast.maximum"));
      return;
    }
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
    syncProductButtons();
    showToast(t("toast.updated"));
  }

  function removeCartItem(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
    syncProductButtons();
    showToast(t("toast.removed"));
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
    syncProductButtons();
    showToast(t("toast.cleared"));
  }

  function cartItemTemplate(item) {
    const product = getProduct(item.id);
    if (!product) return "";
    return `
      <article class="cart-item" data-cart-id="${escapeHTML(product.id)}">
        <div class="cart-item__image"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(localized(product.alt))}" width="88" height="78"></div>
        <div class="cart-item__info">
          <span>${escapeHTML(localized(product.categoryLabel))} · ${product.year}</span>
          <h3>${escapeHTML(localized(product.name))}</h3>
          <strong>${escapeHTML(formatPrice(product.price))}</strong>
          <div class="cart-item__quantity">
            <button type="button" data-cart-minus="${escapeHTML(product.id)}" aria-label="−">${icon("minus")}</button>
            <span>${formatNumber(item.quantity)}</span>
            <button type="button" data-cart-plus="${escapeHTML(product.id)}" aria-label="+">${icon("plus")}</button>
          </div>
        </div>
        <button class="cart-item__remove" type="button" data-cart-remove="${escapeHTML(product.id)}" aria-label="${escapeHTML(t("aria.remove", { name: localized(product.name) }))}">${icon("x")}</button>
      </article>`;
  }

  function renderCart() {
    const itemsContainer = $("#cartItems");
    const emptyState = $("#cartEmpty");
    const footer = $("#cartFooter");
    const count = $("#cartCount");
    const total = $("#cartTotal");
    const hasItems = cart.length > 0;

    if (itemsContainer) itemsContainer.innerHTML = cart.map(cartItemTemplate).join("");
    if (emptyState) emptyState.hidden = hasItems;
    if (footer) footer.hidden = !hasItems;
    if (count) count.textContent = formatNumber(cartQuantity());
    if (total) total.textContent = formatPrice(cartTotal());
  }

  function syncProductButtons() {
    $$('[data-product-add]').forEach((button) => {
      const product = getProduct(button.dataset.productAdd);
      const isInCart = cart.some((item) => item.id === button.dataset.productAdd);
      button.classList.toggle("is-added", isInCart);
      button.innerHTML = isInCart
        ? `<span aria-hidden="true">✓</span><span>${escapeHTML(t("product.added"))}</span>`
        : `${icon("cart")}<span>${escapeHTML(t("product.add"))}</span>`;
      if (product) button.setAttribute("aria-label", t("aria.add", { name: localized(product.name) }));
    });
  }

  function bumpCartCount() {
    const count = $("#cartCount");
    if (!count) return;
    count.classList.remove("bump");
    void count.offsetWidth;
    count.classList.add("bump");
  }

  function openCart() {
    closeMobileMenu();
    lastFocusedElement = document.activeElement;
    const drawer = $("#cartDrawer");
    const overlay = $("#pageOverlay");
    if (!drawer || !overlay) return;
    overlay.hidden = false;
    requestAnimationFrame(() => {
      overlay.classList.add("is-visible");
      drawer.classList.add("is-open");
    });
    drawer.setAttribute("aria-hidden", "false");
    $("#cartTrigger")?.setAttribute("aria-expanded", "true");
    setBodyLock();
    window.setTimeout(() => $("#cartClose")?.focus(), 180);
  }

  function closeCart(restoreFocus = true) {
    const drawer = $("#cartDrawer");
    const overlay = $("#pageOverlay");
    if (!drawer || !overlay || !drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-visible");
    drawer.setAttribute("aria-hidden", "true");
    $("#cartTrigger")?.setAttribute("aria-expanded", "false");
    window.setTimeout(() => { overlay.hidden = true; }, 360);
    setBodyLock();
    if (restoreFocus && lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  function updateCartAccessibility() {
    const trigger = $("#cartTrigger");
    const close = $("#cartClose");
    if (trigger) trigger.setAttribute("aria-label", t("aria.openCart"));
    if (close) close.setAttribute("aria-label", t("aria.closeCart"));
  }

  $("#cartTrigger")?.addEventListener("click", openCart);
  $("#cartClose")?.addEventListener("click", () => closeCart());
  $("#pageOverlay")?.addEventListener("click", () => closeCart());
  $("#cartExplore")?.addEventListener("click", () => {
    closeCart(false);
    $("#vehicules")?.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });
  $("#cartClear")?.addEventListener("click", clearCart);
  $("#checkoutWhatsApp")?.addEventListener("click", checkoutOnWhatsApp);

  $("#cartItems")?.addEventListener("click", (event) => {
    const plus = event.target.closest("[data-cart-plus]");
    const minus = event.target.closest("[data-cart-minus]");
    const remove = event.target.closest("[data-cart-remove]");
    if (plus) updateCartItem(plus.dataset.cartPlus, 1);
    if (minus) updateCartItem(minus.dataset.cartMinus, -1);
    if (remove) removeCartItem(remove.dataset.cartRemove);
  });

  /* ---------------------------------------------------------
     7) WHATSAPP
     --------------------------------------------------------- */
  function whatsappURL(message) {
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsApp(message) {
    window.open(whatsappURL(message), "_blank", "noopener,noreferrer");
  }

  function updateWhatsAppLinks() {
    $$(".js-whatsapp").forEach((link) => {
      const messageType = link.dataset.message || "general";
      link.href = whatsappURL(t(`whatsapp.${messageType}`));
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  $$(".js-whatsapp").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const messageType = link.dataset.message || "general";
      openWhatsApp(t(`whatsapp.${messageType}`));
    });
  });

  function inquireProduct(id) {
    const product = getProduct(id);
    if (!product) return;
    openWhatsApp(t("whatsapp.product", {
      name: localized(product.name),
      reference: product.reference,
      price: formatPrice(product.price)
    }));
  }

  function checkoutOnWhatsApp() {
    if (!cart.length) return;
    const lines = cart.map((item) => {
      const product = getProduct(item.id);
      if (!product) return "";
      return `• ${localized(product.name)} (${product.reference}) × ${item.quantity} — ${formatPrice(product.price * item.quantity)}`;
    }).filter(Boolean);
    const message = [
      t("cart.orderIntro"),
      "",
      ...lines,
      "",
      `${t("cart.orderTotal")} : ${formatPrice(cartTotal())}`,
      "",
      t("cart.orderOutro")
    ].join("\n");
    openWhatsApp(message);
  }

  /* ---------------------------------------------------------
     8) HORAIRES DYNAMIQUES — FUSEAU AFRICA/ALGIERS
     --------------------------------------------------------- */
  const schedule = {
    Sun: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
    Mon: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
    Tue: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
    Wed: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
    Thu: { open: 9 * 60, close: 18 * 60 + 30, closeLabel: "18:30" },
    Fri: null,
    Sat: { open: 10 * 60, close: 17 * 60, closeLabel: "17:00" }
  };

  function getAlgiersTime() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: CONFIG.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return {
      weekday: values.weekday,
      minutes: Number(values.hour) * 60 + Number(values.minute)
    };
  }

  function updateOpeningStatus() {
    let isOpen = false;
    let label = t("opening.closed");
    try {
      const now = getAlgiersTime();
      const today = schedule[now.weekday];
      isOpen = Boolean(today && now.minutes >= today.open && now.minutes < today.close);
      if (isOpen) label = t("opening.openUntil", { time: today.closeLabel });
    } catch (error) {
      isOpen = false;
    }

    [
      [$("#openingBadge"), $("#openingText")],
      [$("#openingBadgeContact"), $("#openingTextContact")]
    ].forEach(([badge, text]) => {
      if (!badge || !text) return;
      badge.classList.toggle("is-open", isOpen);
      badge.classList.toggle("is-closed", !isOpen);
      text.textContent = label;
    });
  }

  /* ---------------------------------------------------------
     9) MENU MOBILE, HEADER, PARALLAX ET NAVIGATION ACTIVE
     --------------------------------------------------------- */
  function updateMenuAccessibility() {
    const menu = $("#mobileMenu");
    const toggle = $("#menuToggle");
    const isOpen = menu?.classList.contains("is-open");
    if (toggle) toggle.setAttribute("aria-label", t(isOpen ? "aria.closeMenu" : "aria.openMenu"));
  }

  function openMobileMenu() {
    const menu = $("#mobileMenu");
    const toggle = $("#menuToggle");
    if (!menu || !toggle) return;
    menu.classList.add("is-open");
    toggle.classList.add("is-active");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    updateMenuAccessibility();
    setBodyLock();
  }

  function closeMobileMenu() {
    const menu = $("#mobileMenu");
    const toggle = $("#menuToggle");
    if (!menu || !toggle) return;
    menu.classList.remove("is-open");
    toggle.classList.remove("is-active");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    updateMenuAccessibility();
    setBodyLock();
  }

  $("#menuToggle")?.addEventListener("click", () => {
    $("#mobileMenu")?.classList.contains("is-open") ? closeMobileMenu() : openMobileMenu();
  });

  $$("#mobileMenu a").forEach((link) => link.addEventListener("click", closeMobileMenu));

  function handleScroll() {
    const scrollY = window.scrollY;
    const header = $("#siteHeader");
    const progress = $("#scrollProgress");
    if (header) header.classList.toggle("is-scrolled", scrollY > 50);

    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0}%`;
    }

    if (!prefersReducedMotion.matches && window.innerWidth > 760) {
      const heroMedia = $("#heroMedia");
      const hero = $("#accueil");
      if (heroMedia && hero && scrollY <= hero.offsetHeight + 100) {
        const offset = Math.min(125, scrollY * .14);
        heroMedia.style.transform = `translate3d(0, ${offset}px, 0) scale(1.055)`;
      }
    }
    scrollTicking = false;
  }

  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      requestAnimationFrame(handleScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) closeMobileMenu();
    handleScroll();
  });

  const navSections = $$("main section[id]");
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      $$(".nav-link").forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
      });
    }, { rootMargin: "-34% 0px -55% 0px", threshold: [0, .1, .3, .6] });
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* Vidéo du hero : l'image poster reste visible si hero-video.mp4 manque. */
  const heroVideo = $("#heroVideo");
  if (heroVideo) {
    const useFallback = () => document.body.classList.add("video-fallback");
    heroVideo.addEventListener("error", useFallback);
    heroVideo.addEventListener("loadeddata", () => document.body.classList.remove("video-fallback"));
    window.setTimeout(() => { if (heroVideo.readyState < 2) useFallback(); }, 3500);
    if (prefersReducedMotion.matches) {
      heroVideo.pause();
      useFallback();
    }
  }

  /* ---------------------------------------------------------
     10) ANIMATIONS D'APPARITION ET COMPTEURS
     --------------------------------------------------------- */
  function initializeRevealAnimations() {
    const elements = $$(".reveal");
    if (!("IntersectionObserver" in window) || prefersReducedMotion.matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .1 });
    elements.forEach((element) => observer.observe(element));
  }

  function animateCounter(element) {
    const target = Number(element.dataset.count) || 0;
    if (prefersReducedMotion.matches) {
      element.textContent = formatNumber(target);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = formatNumber(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const counters = $$(".counter");
  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        instance.unobserve(entry.target);
      });
    }, { threshold: .7 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------------------------------------------------
     11) GALERIE LIGHTBOX
     --------------------------------------------------------- */
  const galleryItems = $$("[data-gallery-index]");

  function updateGalleryAccessibility() {
    galleryItems.forEach((item) => {
      const caption = $(".gallery-item__caption strong", item)?.textContent || "";
      item.setAttribute("aria-label", t("aria.gallery", { caption }));
    });
  }

  function updateLightboxContent(animate = true) {
    const item = galleryItems[lightboxIndex];
    const image = $("#lightboxImage");
    const caption = $("#lightboxCaption");
    const counter = $("#lightboxCounter");
    if (!item || !image || !caption || !counter) return;
    const source = $("img", item);
    const captionText = $(".gallery-item__caption strong", item)?.textContent || "";
    const apply = () => {
      image.src = source.src;
      image.alt = source.alt;
      caption.textContent = captionText;
      counter.textContent = `${formatNumber(lightboxIndex + 1)} / ${formatNumber(galleryItems.length)}`;
      image.classList.remove("is-changing");
    };
    if (animate) {
      image.classList.add("is-changing");
      window.setTimeout(apply, 150);
    } else {
      apply();
    }
  }

  function openLightbox(index) {
    closeCart(false);
    lastFocusedElement = document.activeElement;
    lightboxIndex = index;
    updateLightboxContent(false);
    const lightbox = $("#lightbox");
    if (!lightbox) return;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    setBodyLock();
    window.setTimeout(() => $("#lightboxClose")?.focus(), 120);
  }

  function closeLightbox() {
    const lightbox = $("#lightbox");
    if (!lightbox?.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    setBodyLock();
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  function moveLightbox(direction) {
    lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
    updateLightboxContent(true);
  }

  galleryItems.forEach((item) => item.addEventListener("click", () => openLightbox(Number(item.dataset.galleryIndex))));
  $("#lightboxClose")?.addEventListener("click", closeLightbox);
  $("#lightboxPrev")?.addEventListener("click", () => moveLightbox(-1));
  $("#lightboxNext")?.addEventListener("click", () => moveLightbox(1));
  $("#lightbox")?.addEventListener("click", (event) => { if (event.target === event.currentTarget) closeLightbox(); });

  let touchStartX = 0;
  $("#lightbox")?.addEventListener("pointerdown", (event) => { touchStartX = event.clientX; });
  $("#lightbox")?.addEventListener("pointerup", (event) => {
    const distance = event.clientX - touchStartX;
    if (Math.abs(distance) > 60) moveLightbox(distance > 0 ? -1 : 1);
  });

  /* ---------------------------------------------------------
     12) SLIDER DES AVIS
     --------------------------------------------------------- */
  const reviewCards = $$(".review-card");
  const reviewDots = $$("#reviewDots i");

  function goToReview(index, smooth = true) {
    const track = $("#reviewTrack");
    if (!reviewCards.length || !track) return;
    currentReview = (index + reviewCards.length) % reviewCards.length;
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = reviewCards[0].offsetWidth + gap;
    const target = step * currentReview * (currentLanguage === "ar" ? -1 : 1);
    track.scrollTo({
      left: target,
      behavior: smooth && !prefersReducedMotion.matches ? "smooth" : "auto"
    });
    reviewDots.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === currentReview));
  }

  $("#reviewPrev")?.addEventListener("click", () => goToReview(currentReview - 1));
  $("#reviewNext")?.addEventListener("click", () => goToReview(currentReview + 1));

  let reviewScrollTimer;
  $("#reviewTrack")?.addEventListener("scroll", () => {
    clearTimeout(reviewScrollTimer);
    reviewScrollTimer = window.setTimeout(() => {
      const track = $("#reviewTrack");
      if (!track) return;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      reviewCards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardDistance = Math.abs(rect.left + rect.width / 2 - trackCenter);
        if (cardDistance < distance) { distance = cardDistance; nearest = index; }
      });
      currentReview = nearest;
      reviewDots.forEach((dot, index) => dot.classList.toggle("is-active", index === nearest));
    }, 90);
  }, { passive: true });

  /* ---------------------------------------------------------
     13) MENTIONS LÉGALES
     --------------------------------------------------------- */
  function openLegalDialog(mode = "legal") {
    const dialog = $("#legalDialog");
    const title = $("#legalDialogTitle");
    if (!dialog || !title) return;
    title.textContent = t(mode === "privacy" ? "legal.privacyTitle" : "legal.title");
    lastFocusedElement = document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    setBodyLock();
  }

  function closeLegalDialog() {
    const dialog = $("#legalDialog");
    if (!dialog?.open) return;
    dialog.close();
    setBodyLock();
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  $("#legalButton")?.addEventListener("click", () => openLegalDialog("legal"));
  $("#privacyButton")?.addEventListener("click", () => openLegalDialog("privacy"));
  $("#legalClose")?.addEventListener("click", closeLegalDialog);
  $("#legalDialog")?.addEventListener("click", (event) => {
    const dialog = event.currentTarget;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) closeLegalDialog();
  });
  $("#legalDialog")?.addEventListener("close", setBodyLock);

  /* ---------------------------------------------------------
     14) CLAVIER, FOCUS ET FINITIONS
     --------------------------------------------------------- */
  function trapFocus(event, container) {
    const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter((element) => element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("keydown", (event) => {
    const lightboxOpen = $("#lightbox")?.classList.contains("is-open");
    const cartOpen = $("#cartDrawer")?.classList.contains("is-open");
    const menuOpen = $("#mobileMenu")?.classList.contains("is-open");

    if (event.key === "Escape") {
      if (lightboxOpen) closeLightbox();
      else if (cartOpen) closeCart();
      else if (menuOpen) closeMobileMenu();
      return;
    }

    if (lightboxOpen && event.key === "ArrowLeft") moveLightbox(currentLanguage === "ar" ? 1 : -1);
    if (lightboxOpen && event.key === "ArrowRight") moveLightbox(currentLanguage === "ar" ? -1 : 1);
    if (event.key === "Tab" && lightboxOpen) trapFocus(event, $("#lightbox"));
    if (event.key === "Tab" && cartOpen) trapFocus(event, $("#cartDrawer"));
  });

  /* Fermer le menu si l'utilisateur clique hors du header. */
  document.addEventListener("click", (event) => {
    const header = $("#siteHeader");
    if (header && !header.contains(event.target) && $("#mobileMenu")?.classList.contains("is-open")) closeMobileMenu();
  });

  /* Année automatique. */
  const year = $("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     15) INITIALISATION
     --------------------------------------------------------- */
  const savedLanguage = safeStorageGet(CONFIG.storageLanguage);
  const initialLanguage = savedLanguage === "ar" || savedLanguage === "fr" ? savedLanguage : "fr";

  initializeRevealAnimations();
  setLanguage(initialLanguage, false);
  renderCart();
  renderProducts();
  updateWhatsAppLinks();
  updateOpeningStatus();
  handleScroll();
  window.setInterval(updateOpeningStatus, 60 * 1000);

  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
})();
