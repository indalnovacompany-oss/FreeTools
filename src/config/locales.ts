export type LocaleCode =
  | "en-IN"
  | "hi-IN"
  | "en-HI"
  | "en-US"
  | "en-GB"
  | "es-ES"
  | "fr-FR"
  | "de-DE"
  | "ar-AE"
  | "pt-BR"
  | "ja-JP";

export interface LocaleMeta {
  code: LocaleCode;
  country: string;
  countryCode: string;
  flag: string;
  language: string;
  nativeName: string;
  dir: "ltr" | "rtl";
  currency: string;
  currencyCode: string;
  defaultLoanAmount: number;
  numberLocale: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: "en-IN", country: "India", countryCode: "IN", flag: "IN", language: "English", nativeName: "English (India)", dir: "ltr", currency: "₹", currencyCode: "INR", defaultLoanAmount: 2500000, numberLocale: "en-IN" },
  { code: "hi-IN", country: "India", countryCode: "IN", flag: "IN", language: "हिन्दी", nativeName: "हिन्दी", dir: "ltr", currency: "₹", currencyCode: "INR", defaultLoanAmount: 2500000, numberLocale: "en-IN" },
  { code: "en-HI", country: "India", countryCode: "IN", flag: "IN", language: "Hinglish", nativeName: "Hinglish", dir: "ltr", currency: "₹", currencyCode: "INR", defaultLoanAmount: 2500000, numberLocale: "en-IN" },
  { code: "en-US", country: "United States", countryCode: "US", flag: "US", language: "English", nativeName: "English (US)", dir: "ltr", currency: "$", currencyCode: "USD", defaultLoanAmount: 250000, numberLocale: "en-US" },
  { code: "en-GB", country: "United Kingdom", countryCode: "GB", flag: "GB", language: "English", nativeName: "English (UK)", dir: "ltr", currency: "£", currencyCode: "GBP", defaultLoanAmount: 200000, numberLocale: "en-GB" },
  { code: "es-ES", country: "Spain", countryCode: "ES", flag: "ES", language: "Español", nativeName: "Español", dir: "ltr", currency: "€", currencyCode: "EUR", defaultLoanAmount: 180000, numberLocale: "es-ES" },
  { code: "fr-FR", country: "France", countryCode: "FR", flag: "FR", language: "Français", nativeName: "Français", dir: "ltr", currency: "€", currencyCode: "EUR", defaultLoanAmount: 200000, numberLocale: "fr-FR" },
  { code: "de-DE", country: "Germany", countryCode: "DE", flag: "DE", language: "Deutsch", nativeName: "Deutsch", dir: "ltr", currency: "€", currencyCode: "EUR", defaultLoanAmount: 250000, numberLocale: "de-DE" },
  { code: "ar-AE", country: "UAE", countryCode: "AE", flag: "AE", language: "العربية", nativeName: "العربية", dir: "rtl", currency: "AED ", currencyCode: "AED", defaultLoanAmount: 750000, numberLocale: "en-AE" },
  { code: "pt-BR", country: "Brazil", countryCode: "BR", flag: "BR", language: "Português", nativeName: "Português", dir: "ltr", currency: "R$", currencyCode: "BRL", defaultLoanAmount: 300000, numberLocale: "pt-BR" },
  { code: "ja-JP", country: "Japan", countryCode: "JP", flag: "JP", language: "日本語", nativeName: "日本語", dir: "ltr", currency: "¥", currencyCode: "JPY", defaultLoanAmount: 30000000, numberLocale: "ja-JP" },
];

export type CatKey = "pdf" | "image" | "money" | "calc" | "text" | "util" | "dev";

export interface FaqEntry {
  q: string;
  a: string;
}

export interface UIStrings {
  navTools: string;
  navCategories: string;
  navBlog: string;
  navAbout: string;
  navContact: string;
  navPopular: string;
  navFaq: string;
  searchShort: string;
  clearBtn: string;
  showAllBtn: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  exploreBtn: string;
  popularTitle: string;
  browseTitle: string;
  allTools: string;
  recentTitle: string;
  faqTitle: string;
  faqs: FaqEntry[];
  noResults: string;
  homeBreadcrumb: string;
  dropTitle: string;
  dropBrowse: string;
  privacyLine: string;
  loadSample: string;
  optionsLabel: string;
  relatedTitle: string;
  viewAll: string;
  downloadBtn: string;
  copyBtn: string;
  copiedBtn: string;
  resetBtn: string;
  footerCategories: string;
  footerExplore: string;
  footerLegal: string;
  footerBlogGuides: string;
  footerAboutUs: string;
  footerContactUs: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDisclaimer: string;
  footerRights: string;
  footerTagline: string;
  regionTitle: string;
  searchCountryPlaceholder: string;
  catNames: Record<CatKey, string>;
}

const EN_FAQS: FaqEntry[] = [
  { q: "Are all tools free with no login?", a: "Yes. Every tool on iLove Free Tool is free with no account and no watermark." },
  { q: "Do my PDFs or text get uploaded?", a: "No. All 122 tools process your files and inputs directly inside your browser — nothing is uploaded to a server." },
  { q: "Can I use it on mobile?", a: "Yes. Every page is mobile-first and works cleanly on phones, tablets, and desktops." },
  { q: "Can I change currency and language?", a: "Yes. Click the flag button at the top to switch countries, currencies, and languages." },
];

const EN_BASE: UIStrings = {
  navTools: "Tools",
  navCategories: "Categories",
  navBlog: "Blog",
  navAbout: "About",
  navContact: "Contact",
  navPopular: "Popular",
  navFaq: "FAQ",
  searchShort: "Search...",
  clearBtn: "Clear",
  showAllBtn: "Show all tools",
  heroTitle: "Free tools for everyday work",
  heroSubtitle: "PDF, money, student, text & dev tools. Runs in your browser.",
  searchPlaceholder: "Search any tool (e.g. merge pdf, sip, qr, json)...",
  exploreBtn: "Go",
  popularTitle: "Popular",
  browseTitle: "All tools",
  allTools: "All",
  recentTitle: "Recently used",
  faqTitle: "FAQ",
  faqs: EN_FAQS,
  noResults: "No tool found. Try PDF, EMI, CGPA, QR or JSON.",
  homeBreadcrumb: "Home",
  dropTitle: "Drop your PDF here",
  dropBrowse: "browse files",
  privacyLine: "Runs in your browser · No upload",
  loadSample: "Try sample",
  optionsLabel: "Options",
  relatedTitle: "More tools",
  viewAll: "See all",
  downloadBtn: "Download",
  copyBtn: "Copy",
  copiedBtn: "Copied",
  resetBtn: "Reset",
  footerCategories: "Categories",
  footerExplore: "Explore",
  footerLegal: "Legal",
  footerBlogGuides: "Blog & Guides",
  footerAboutUs: "About Us",
  footerContactUs: "Contact Us",
  footerPrivacy: "Privacy Policy",
  footerTerms: "Terms & Conditions",
  footerDisclaimer: "Disclaimer",
  footerRights: "All rights reserved.",
  footerTagline: "Free, private browser tools. No login required.",
  regionTitle: "Country & Language",
  searchCountryPlaceholder: "Search country...",
  catNames: {
    pdf: "PDF",
    image: "Image",
    money: "Money",
    calc: "Calculators",
    text: "Text",
    util: "Utilities",
    dev: "Dev & AI",
  },
};

export const TRANSLATIONS: Record<LocaleCode, UIStrings> = {
  "en-IN": EN_BASE,
  "en-US": EN_BASE,
  "en-GB": EN_BASE,
  "hi-IN": {
    ...EN_BASE,
    navTools: "टूल्स",
    navCategories: "कैटेगरी",
    navBlog: "ब्लॉग",
    navAbout: "परिचय",
    navContact: "संपर्क",
    navPopular: "लोकप्रिय",
    navFaq: "सवाल",
    searchShort: "खोजें...",
    clearBtn: "साफ़ करें",
    showAllBtn: "सभी टूल्स देखें",
    heroTitle: "रोज़ के काम के फ्री टूल्स",
    heroSubtitle: "PDF, फाइनेंस, पढ़ाई, टेक्स्ट और यूटिलिटी। सीधे ब्राउज़र में।",
    searchPlaceholder: "कोई भी टूल खोजें (PDF, EMI, QR, CGPA)...",
    exploreBtn: "खोजें",
    popularTitle: "लोकप्रिय",
    browseTitle: "सभी टूल्स",
    allTools: "सभी",
    recentTitle: "हाल ही में उपयोग",
    faqTitle: "सवाल-जवाब",
    faqs: [
      { q: "क्या सभी टूल्स फ्री और बिना लॉगिन हैं?", a: "हाँ। हर टूल बिल्कुल फ्री है, बिना अकाउंट और बिना वॉटरमार्क।" },
      { q: "क्या मेरी PDF या टेक्स्ट अपलोड होते हैं?", a: "नहीं। सभी 122 टूल्स सीधे आपके ब्राउज़र में चलते हैं — कुछ भी सर्वर पर अपलोड नहीं होता।" },
      { q: "क्या यह मोबाइल पर चलता है?", a: "हाँ। यह वेबसाइट फोन, टैबलेट और डेस्कटॉप सभी पर तेज़ चलती है।" },
      { q: "क्या मैं मुद्रा और भाषा बदल सकता हूँ?", a: "हाँ। ऊपर फ्लैग बटन पर क्लिक करके देश, मुद्रा और भाषा बदल सकते हैं।" },
    ],
    noResults: "कोई टूल नहीं मिला। PDF, EMI, CGPA, QR या JSON खोजें।",
    homeBreadcrumb: "होम",
    dropTitle: "PDF फ़ाइल यहाँ रखें",
    dropBrowse: "फ़ाइल चुनें",
    privacyLine: "आपके ब्राउज़र में चलता है · कोई अपलोड नहीं",
    optionsLabel: "सेटिंग्स",
    relatedTitle: "अन्य टूल्स",
    viewAll: "सभी देखें",
    downloadBtn: "डाउनलोड",
    copyBtn: "कॉपी",
    copiedBtn: "कॉपी हुआ",
    resetBtn: "रीसेट",
    footerCategories: "कैटेगरी",
    footerExplore: "एक्सप्लोर",
    footerLegal: "कानूनी",
    footerBlogGuides: "ब्लॉग और गाइड",
    footerAboutUs: "हमारे बारे में",
    footerContactUs: "संपर्क करें",
    footerPrivacy: "गोपनीयता नीति",
    footerTerms: "नियम और शर्तें",
    footerDisclaimer: "अस्वीकरण",
    footerRights: "सर्वाधिकार सुरक्षित।",
    footerTagline: "फ्री और सुरक्षित ऑनलाइन टूल्स। बिना लॉगिन।",
    regionTitle: "देश और भाषा",
    searchCountryPlaceholder: "देश खोजें...",
    catNames: { pdf: "PDF", image: "इमेज", money: "मनी", calc: "कैलकुलेटर", text: "टेक्स्ट", util: "यूटिलिटी", dev: "डेव और AI" },
  },
  "en-HI": {
    ...EN_BASE,
    navAbout: "About",
    navContact: "Contact",
    clearBtn: "Clear",
    showAllBtn: "Saare tools dekhein",
    heroTitle: "Roz ke kaam ke free tools",
    heroSubtitle: "PDF, money, student, text & dev tools. Direct browser mein.",
    searchPlaceholder: "Koi bhi tool search karein (merge pdf, sip, qr)...",
    recentTitle: "Recent tools",
    faqs: [
      { q: "Kya saare tools free aur no-login hain?", a: "Haan. Har tool bilkul free hai, bina account aur bina watermark." },
      { q: "Kya meri files server par upload hoti hain?", a: "Nahi. Saare 122 tools aapke browser mein hi chalte hain — koi upload nahi hota." },
      { q: "Kya ye mobile par smoothly chalega?", a: "Haan. Mobile, tablet aur desktop sabke liye fast aur clean design hai." },
      { q: "Currency aur language kaise change karein?", a: "Upar flag button par click karke country, currency aur language choose karein." },
    ],
    footerTagline: "Simple, fast aur bilkul free tools.",
  },
  "es-ES": {
    ...EN_BASE,
    navTools: "Herramientas",
    navCategories: "Categorías",
    navBlog: "Blog",
    navAbout: "Acerca de",
    navContact: "Contacto",
    navPopular: "Populares",
    searchShort: "Buscar...",
    clearBtn: "Limpiar",
    showAllBtn: "Ver todas",
    heroTitle: "Herramientas gratis para todo",
    heroSubtitle: "PDF, finanzas, estudio, texto y desarrollo. Sin registro.",
    searchPlaceholder: "Buscar herramienta (PDF, QR, JSON)...",
    exploreBtn: "Ir",
    popularTitle: "Populares",
    browseTitle: "Todas",
    allTools: "Todas",
    recentTitle: "Recientes",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿Todas las herramientas son gratis y sin registro?", a: "Sí. Todas son gratuitas, sin cuenta y sin marca de agua." },
      { q: "¿Se suben mis archivos a un servidor?", a: "No. Las 122 herramientas procesan tus archivos en tu navegador." },
      { q: "¿Funciona en móvil?", a: "Sí. Está diseñada para teléfonos, tablets y ordenadores." },
      { q: "¿Puedo cambiar idioma y moneda?", a: "Sí. Pulsa la bandera arriba para cambiar de país, moneda e idioma." },
    ],
    noResults: "No se encontró ninguna herramienta.",
    homeBreadcrumb: "Inicio",
    privacyLine: "Se ejecuta en tu navegador · Sin subidas",
    relatedTitle: "Más herramientas",
    viewAll: "Ver todo",
    downloadBtn: "Descargar",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    resetBtn: "Reiniciar",
    footerCategories: "Categorías",
    footerExplore: "Explorar",
    footerLegal: "Legal",
    footerBlogGuides: "Blog y guías",
    footerAboutUs: "Sobre nosotros",
    footerContactUs: "Contacto",
    footerPrivacy: "Privacidad",
    footerTerms: "Términos",
    footerDisclaimer: "Aviso legal",
    footerRights: "Todos los derechos reservados.",
    footerTagline: "Herramientas privadas en tu navegador. Sin registro.",
    regionTitle: "País e idioma",
    searchCountryPlaceholder: "Buscar país...",
    catNames: { pdf: "PDF", image: "Imagen", money: "Finanzas", calc: "Cálculo", text: "Texto", util: "Utilidades", dev: "Dev e IA" },
  },
  "fr-FR": {
    ...EN_BASE,
    navTools: "Outils",
    navCategories: "Catégories",
    navBlog: "Blog",
    navAbout: "À propos",
    navContact: "Contact",
    navPopular: "Populaires",
    searchShort: "Chercher...",
    clearBtn: "Effacer",
    showAllBtn: "Tout afficher",
    heroTitle: "Outils gratuits du quotidien",
    heroSubtitle: "PDF, finance, études, texte et dev. Sans compte.",
    searchPlaceholder: "Chercher un outil (PDF, QR, JSON)...",
    exploreBtn: "OK",
    popularTitle: "Populaires",
    browseTitle: "Tous les outils",
    allTools: "Tous",
    recentTitle: "Récents",
    faqTitle: "Questions fréquentes",
    faqs: [
      { q: "Tous les outils sont-ils gratuits sans compte ?", a: "Oui, sans inscription et sans filigrane." },
      { q: "Mes fichiers sont-ils envoyés sur un serveur ?", a: "Non. Les 122 outils fonctionnent localement dans votre navigateur." },
      { q: "Fonctionne-t-il sur mobile ?", a: "Oui, sur téléphones, tablettes et ordinateurs." },
      { q: "Puis-je changer de devise et de langue ?", a: "Oui, via le bouton drapeau en haut." },
    ],
    homeBreadcrumb: "Accueil",
    privacyLine: "Exécution locale · Aucun envoi",
    relatedTitle: "Autres outils",
    viewAll: "Tout voir",
    downloadBtn: "Télécharger",
    copyBtn: "Copier",
    copiedBtn: "Copié",
    resetBtn: "Réinitialiser",
    footerCategories: "Catégories",
    footerExplore: "Explorer",
    footerLegal: "Légal",
    footerBlogGuides: "Blog et guides",
    footerAboutUs: "À propos",
    footerContactUs: "Contact",
    footerPrivacy: "Confidentialité",
    footerTerms: "Conditions",
    footerDisclaimer: "Mentions légales",
    footerRights: "Tous droits réservés.",
    footerTagline: "Outils privés dans le navigateur. Sans compte.",
    regionTitle: "Pays et langue",
    searchCountryPlaceholder: "Rechercher un pays...",
    catNames: { pdf: "PDF", image: "Image", money: "Finance", calc: "Calculs", text: "Texte", util: "Utiles", dev: "Dev & IA" },
  },
  "de-DE": {
    ...EN_BASE,
    navTools: "Tools",
    navCategories: "Kategorien",
    navBlog: "Blog",
    navAbout: "Über uns",
    navContact: "Kontakt",
    navPopular: "Beliebt",
    searchShort: "Suchen...",
    clearBtn: "Leeren",
    showAllBtn: "Alle anzeigen",
    heroTitle: "Kostenlose Browser-Tools",
    heroSubtitle: "PDF, Finanzen, Studium, Text & Dev. Ohne Login.",
    searchPlaceholder: "Tool suchen (PDF, QR, JSON)...",
    exploreBtn: "Los",
    popularTitle: "Beliebt",
    browseTitle: "Alle Tools",
    allTools: "Alle",
    recentTitle: "Zuletzt",
    faqTitle: "FAQ",
    faqs: [
      { q: "Sind alle Tools kostenlos und ohne Login?", a: "Ja, komplett kostenlos, ohne Konto und ohne Wasserzeichen." },
      { q: "Werden meine Dateien hochgeladen?", a: "Nein. Alle 122 Tools laufen direkt lokal in deinem Browser." },
      { q: "Funktioniert es auf dem Handy?", a: "Ja, optimiert für Smartphone, Tablet und Desktop." },
      { q: "Kann ich Währung und Sprache wechseln?", a: "Ja, über die Flagge oben rechts." },
    ],
    homeBreadcrumb: "Start",
    privacyLine: "Läuft lokal im Browser · Kein Upload",
    relatedTitle: "Weitere Tools",
    viewAll: "Alle ansehen",
    copyBtn: "Kopieren",
    copiedBtn: "Kopiert",
    footerCategories: "Kategorien",
    footerExplore: "Entdecken",
    footerLegal: "Rechtliches",
    footerBlogGuides: "Blog & Ratgeber",
    footerAboutUs: "Über uns",
    footerContactUs: "Kontakt",
    footerPrivacy: "Datenschutz",
    footerTerms: "AGB",
    footerDisclaimer: "Haftungsausschluss",
    footerRights: "Alle Rechte vorbehalten.",
    footerTagline: "Private Browser-Tools ohne Login.",
    regionTitle: "Land & Sprache",
    searchCountryPlaceholder: "Land suchen...",
    catNames: { pdf: "PDF", image: "Bild", money: "Finanzen", calc: "Rechner", text: "Text", util: "Tools", dev: "Dev & KI" },
  },
  "ar-AE": {
    ...EN_BASE,
    navTools: "الأدوات",
    navCategories: "الأقسام",
    navBlog: "المدونة",
    navAbout: "عن الموقع",
    navContact: "تواصل",
    navPopular: "الشائعة",
    navFaq: "الأسئلة",
    searchShort: "بحث...",
    clearBtn: "مسح",
    showAllBtn: "عرض كل الأدوات",
    heroTitle: "أدوات مجانية لكل يوم",
    heroSubtitle: "ملفات PDF، مال، دراسة، نصوص وأدوات مطورين. بدون تسجيل.",
    searchPlaceholder: "ابحث عن أداة (PDF، EMI، QR، JSON)...",
    exploreBtn: "ابحث",
    popularTitle: "الأكثر استخداماً",
    browseTitle: "كل الأدوات",
    allTools: "الكل",
    recentTitle: "مؤخراً",
    faqTitle: "الأسئلة الشائعة",
    faqs: [
      { q: "هل جميع الأدوات مجانية بدون تسجيل؟", a: "نعم. كل أداة مجانية تماماً بدون حساب وبدون علامة مائية." },
      { q: "هل يتم رفع ملفاتي إلى خادم؟", a: "لا. جميع الأدوات الـ 122 تعمل مباشرة داخل متصفحك." },
      { q: "هل يعمل على الهاتف؟", a: "نعم، مصمم للجوال والأجهزة اللوحية والكمبيوتر." },
      { q: "هل يمكن تغيير العملة واللغة؟", a: "نعم، اضغط على زر العلم بالأعلى لتغيير الدولة والعملة واللغة." },
    ],
    noResults: "لم يتم العثور على أداة مطابقة.",
    homeBreadcrumb: "الرئيسية",
    privacyLine: "يعمل في متصفحك · بدون رفع",
    optionsLabel: "الخيارات",
    relatedTitle: "أدوات أخرى",
    viewAll: "عرض الكل",
    downloadBtn: "تحميل",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ",
    resetBtn: "إعادة",
    footerCategories: "الأقسام",
    footerExplore: "استكشف",
    footerLegal: "قانوني",
    footerBlogGuides: "المدونة والأدلة",
    footerAboutUs: "من نحن",
    footerContactUs: "تواصل معنا",
    footerPrivacy: "سياسة الخصوصية",
    footerTerms: "الشروط والأحكام",
    footerDisclaimer: "إخلاء المسؤولية",
    footerRights: "جميع الحقوق محفوظة.",
    footerTagline: "أدوات مجانية تعمل مباشرة في متصفحك.",
    regionTitle: "الدولة واللغة",
    searchCountryPlaceholder: "ابحث عن دولة...",
    catNames: { pdf: "PDF", image: "الصور", money: "المال", calc: "حاسبات", text: "نصوص", util: "أدوات", dev: "المطورين" },
  },
  "pt-BR": {
    ...EN_BASE,
    navTools: "Ferramentas",
    navCategories: "Categorias",
    navBlog: "Blog",
    navAbout: "Sobre",
    navContact: "Contato",
    navPopular: "Populares",
    searchShort: "Buscar...",
    clearBtn: "Limpar",
    showAllBtn: "Mostrar todas",
    heroTitle: "Ferramentas grátis online",
    heroSubtitle: "PDF, finanças, estudo, texto e dev. Sem login.",
    searchPlaceholder: "Buscar ferramenta (PDF, QR, JSON)...",
    exploreBtn: "Ir",
    popularTitle: "Populares",
    browseTitle: "Todas",
    allTools: "Todas",
    recentTitle: "Recentes",
    faqTitle: "Perguntas frequentes",
    faqs: [
      { q: "Todas as ferramentas são grátis sem login?", a: "Sim. Sem cadastro e sem marca d'água." },
      { q: "Meus arquivos são enviados para algum servidor?", a: "Não. Todas as 122 ferramentas rodam localmente no seu navegador." },
      { q: "Funciona no celular?", a: "Sim, em celulares, tablets e computadores." },
      { q: "Posso mudar idioma e moeda?", a: "Sim, clique na bandeira no topo." },
    ],
    homeBreadcrumb: "Início",
    privacyLine: "Roda no navegador · Sem upload",
    relatedTitle: "Mais ferramentas",
    viewAll: "Ver todas",
    downloadBtn: "Baixar",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    footerCategories: "Categorias",
    footerExplore: "Explorar",
    footerLegal: "Legal",
    footerBlogGuides: "Blog e guias",
    footerAboutUs: "Sobre nós",
    footerContactUs: "Contato",
    footerPrivacy: "Privacidade",
    footerTerms: "Termos",
    footerDisclaimer: "Aviso legal",
    footerRights: "Todos os direitos reservados.",
    footerTagline: "Ferramentas privadas no navegador. Sem login.",
    regionTitle: "País e idioma",
    searchCountryPlaceholder: "Buscar país...",
    catNames: { pdf: "PDF", image: "Imagem", money: "Finanças", calc: "Cálculo", text: "Texto", util: "Úteis", dev: "Dev e IA" },
  },
  "ja-JP": {
    ...EN_BASE,
    navTools: "ツール",
    navCategories: "分類",
    navBlog: "ブログ",
    navAbout: "概要",
    navContact: "お問い合わせ",
    navPopular: "人気",
    searchShort: "検索...",
    clearBtn: "クリア",
    showAllBtn: "すべて表示",
    heroTitle: "毎日使える無料ツール",
    heroSubtitle: "PDF・お金・学習・テキスト・開発。ログイン不要。",
    searchPlaceholder: "ツールを検索 (PDF, QR, JSON)...",
    exploreBtn: "検索",
    popularTitle: "人気",
    browseTitle: "すべて",
    allTools: "すべて",
    recentTitle: "最近",
    faqTitle: "よくある質問",
    faqs: [
      { q: "すべてのツールが無料・ログイン不要ですか？", a: "はい。登録不要・透かしなしで使えます。" },
      { q: "ファイルや文章は送信されますか？", a: "いいえ。122個すべてのツールがブラウザ内で完結します。" },
      { q: "スマホでも使えますか？", a: "はい。スマホ・タブレット・PCに対応しています。" },
      { q: "通貨と言語を変更できますか？", a: "はい。右上の国旗ボタンから変更できます。" },
    ],
    homeBreadcrumb: "ホーム",
    privacyLine: "ブラウザ内で処理 · 送信なし",
    relatedTitle: "関連ツール",
    viewAll: "すべて見る",
    downloadBtn: "保存",
    copyBtn: "コピー",
    copiedBtn: "完了",
    footerCategories: "カテゴリー",
    footerExplore: "リンク",
    footerLegal: "法的情報",
    footerBlogGuides: "ブログ・ガイド",
    footerAboutUs: "運営について",
    footerContactUs: "お問い合わせ",
    footerPrivacy: "プライバシー",
    footerTerms: "利用規約",
    footerDisclaimer: "免責事項",
    footerRights: "All rights reserved.",
    footerTagline: "ログイン不要の無料ブラウザツール。",
    regionTitle: "国と言語",
    searchCountryPlaceholder: "国を検索...",
    catNames: { pdf: "PDF", image: "画像", money: "お金", calc: "計算", text: "文章", util: "便利", dev: "開発・AI" },
  },
};

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) || LOCALES[0];
}
