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

export type CatKey = "pdf" | "money" | "calc" | "text" | "util";

export interface UIStrings {
  navTools: string;
  navCategories: string;
  navPopular: string;
  navFaq: string;
  searchShort: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  exploreBtn: string;
  popularTitle: string;
  browseTitle: string;
  allTools: string;
  recentTitle: string;
  faqTitle: string;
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
  footerPlatform: string;
  footerTagline: string;
  regionTitle: string;
  searchCountryPlaceholder: string;
  catNames: Record<CatKey, string>;
}

const EN_BASE: UIStrings = {
  navTools: "Tools",
  navCategories: "Categories",
  navPopular: "Popular",
  navFaq: "FAQ",
  searchShort: "Search...",
  heroTitle: "Free tools for everyday work",
  heroSubtitle: "PDF, money, student, text & dev tools. Runs in your browser.",
  searchPlaceholder: "Search any tool (e.g. merge pdf, sip, qr, json)...",
  exploreBtn: "Go",
  popularTitle: "Popular",
  browseTitle: "All tools",
  allTools: "All",
  recentTitle: "Recently used",
  faqTitle: "FAQ",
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
  footerPlatform: "Info",
  footerTagline: "Free, private browser tools. No login required.",
  regionTitle: "Country & Language",
  searchCountryPlaceholder: "Search country...",
  catNames: {
    pdf: "PDF",
    money: "Money",
    calc: "Calculators",
    text: "Text",
    util: "Utilities",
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
    navPopular: "लोकप्रिय",
    navFaq: "सवाल",
    searchShort: "खोजें...",
    heroTitle: "रोज़ के काम के फ्री टूल्स",
    heroSubtitle: "PDF, फाइनेंस, पढ़ाई, टेक्स्ट और यूटिलिटी। सीधे ब्राउज़र में।",
    searchPlaceholder: "कोई भी टूल खोजें (PDF, EMI, QR, CGPA)...",
    exploreBtn: "खोजें",
    popularTitle: "लोकप्रिय",
    browseTitle: "सभी टूल्स",
    allTools: "सभी",
    recentTitle: "हाल ही में उपयोग",
    faqTitle: "सवाल-जवाब",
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
    footerTagline: "फ्री और सुरक्षित ऑनलाइन टूल्स। बिना लॉगिन।",
    regionTitle: "देश और भाषा",
    searchCountryPlaceholder: "देश खोजें...",
    catNames: {
      pdf: "PDF",
      money: "मनी",
      calc: "कैलकुलेटर",
      text: "टेक्स्ट",
      util: "यूटिलिटी",
    },
  },
  "en-HI": {
    ...EN_BASE,
    heroTitle: "Roz ke kaam ke free tools",
    heroSubtitle: "PDF, money, student, text & dev tools. Direct browser mein.",
    searchPlaceholder: "Koi bhi tool search karein (merge pdf, sip, qr)...",
    recentTitle: "Recent tools",
    footerTagline: "Simple, fast aur bilkul free tools.",
  },
  "es-ES": {
    ...EN_BASE,
    navTools: "Herramientas",
    navCategories: "Categorías",
    navPopular: "Populares",
    searchShort: "Buscar...",
    heroTitle: "Herramientas gratis para todo",
    heroSubtitle: "PDF, finanzas, estudio, texto y desarrollo. Sin registro.",
    searchPlaceholder: "Buscar herramienta (PDF, QR, JSON)...",
    exploreBtn: "Ir",
    popularTitle: "Populares",
    allTools: "Todas",
    recentTitle: "Recientes",
    homeBreadcrumb: "Inicio",
    downloadBtn: "Descargar",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    resetBtn: "Reiniciar",
    regionTitle: "País e idioma",
    catNames: { pdf: "PDF", money: "Finanzas", calc: "Cálculo", text: "Texto", util: "Utilidades" },
  },
  "fr-FR": {
    ...EN_BASE,
    navTools: "Outils",
    navCategories: "Catégories",
    navPopular: "Populaires",
    searchShort: "Chercher...",
    heroTitle: "Outils gratuits du quotidien",
    heroSubtitle: "PDF, finance, études, texte et dev. Sans compte.",
    searchPlaceholder: "Chercher un outil (PDF, QR, JSON)...",
    exploreBtn: "OK",
    popularTitle: "Populaires",
    allTools: "Tous",
    recentTitle: "Récents",
    homeBreadcrumb: "Accueil",
    downloadBtn: "Télécharger",
    copyBtn: "Copier",
    copiedBtn: "Copié",
    resetBtn: "Réinitialiser",
    regionTitle: "Pays et langue",
    catNames: { pdf: "PDF", money: "Finance", calc: "Calculs", text: "Texte", util: "Utiles" },
  },
  "de-DE": {
    ...EN_BASE,
    navTools: "Tools",
    navCategories: "Kategorien",
    navPopular: "Beliebt",
    searchShort: "Suchen...",
    heroTitle: "Kostenlose Browser-Tools",
    heroSubtitle: "PDF, Finanzen, Studium, Text & Dev. Ohne Login.",
    searchPlaceholder: "Tool suchen (PDF, QR, JSON)...",
    exploreBtn: "Los",
    popularTitle: "Beliebt",
    allTools: "Alle",
    recentTitle: "Zuletzt",
    homeBreadcrumb: "Start",
    copyBtn: "Kopieren",
    copiedBtn: "Kopiert",
    regionTitle: "Land & Sprache",
    catNames: { pdf: "PDF", money: "Finanzen", calc: "Rechner", text: "Text", util: "Tools" },
  },
  "ar-AE": {
    ...EN_BASE,
    navTools: "الأدوات",
    navCategories: "الأقسام",
    navPopular: "الشائعة",
    navFaq: "الأسئلة",
    searchShort: "بحث...",
    heroTitle: "أدوات مجانية لكل يوم",
    heroSubtitle: "ملفات PDF، مال، دراسة، نصوص وأدوات مطورين. بدون تسجيل.",
    searchPlaceholder: "ابحث عن أداة (PDF، EMI، QR، JSON)...",
    exploreBtn: "ابحث",
    popularTitle: "الأكثر استخداماً",
    browseTitle: "كل الأدوات",
    allTools: "الكل",
    recentTitle: "مؤخراً",
    faqTitle: "الأسئلة الشائعة",
    homeBreadcrumb: "الرئيسية",
    privacyLine: "يعمل في متصفحك · بدون رفع",
    optionsLabel: "الخيارات",
    relatedTitle: "أدوات أخرى",
    viewAll: "عرض الكل",
    downloadBtn: "تحميل",
    copyBtn: "نسخ",
    copiedBtn: "تم النسخ",
    resetBtn: "إعادة",
    footerTagline: "أدوات مجانية تعمل مباشرة في متصفحك.",
    regionTitle: "الدولة واللغة",
    searchCountryPlaceholder: "ابحث عن دولة...",
    catNames: { pdf: "PDF", money: "المال", calc: "حاسبات", text: "نصوص", util: "أدوات" },
  },
  "pt-BR": {
    ...EN_BASE,
    navTools: "Ferramentas",
    navCategories: "Categorias",
    navPopular: "Populares",
    searchShort: "Buscar...",
    heroTitle: "Ferramentas grátis online",
    heroSubtitle: "PDF, finanças, estudo, texto e dev. Sem login.",
    searchPlaceholder: "Buscar ferramenta (PDF, QR, JSON)...",
    exploreBtn: "Ir",
    popularTitle: "Populares",
    allTools: "Todas",
    recentTitle: "Recentes",
    homeBreadcrumb: "Início",
    downloadBtn: "Baixar",
    copyBtn: "Copiar",
    copiedBtn: "Copiado",
    regionTitle: "País e idioma",
    catNames: { pdf: "PDF", money: "Finanças", calc: "Cálculo", text: "Texto", util: "Úteis" },
  },
  "ja-JP": {
    ...EN_BASE,
    navTools: "ツール",
    navCategories: "分類",
    navPopular: "人気",
    searchShort: "検索...",
    heroTitle: "毎日使える無料ツール",
    heroSubtitle: "PDF・お金・学習・テキスト・開発。ログイン不要。",
    searchPlaceholder: "ツールを検索 (PDF, QR, JSON)...",
    exploreBtn: "検索",
    popularTitle: "人気",
    allTools: "すべて",
    recentTitle: "最近",
    homeBreadcrumb: "ホーム",
    downloadBtn: "保存",
    copyBtn: "コピー",
    copiedBtn: "完了",
    regionTitle: "国と言語",
    catNames: { pdf: "PDF", money: "お金", calc: "計算", text: "文章", util: "便利" },
  },
};

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) || LOCALES[0];
}
