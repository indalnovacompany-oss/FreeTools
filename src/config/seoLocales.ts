import type { LocaleCode, CatKey } from "./locales";
import type { CountrySlug } from "./countryTools";
import { absoluteUrl } from "./site";

export type SeoLangCode = "hi" | "es" | "fr" | "de" | "ar" | "pt" | "ja";

export interface SeoLangMeta {
  lang: SeoLangCode;
  localeCode: LocaleCode;
  ogLocale: string;
  countryCode: string;
  nativeLabel: string;
  englishLabel: string;
  dir: "ltr" | "rtl";
  title: string;
  h1: string;
  description: string;
  allToolsLabel: string;
  categoriesLabel: string;
  faqLabel: string;
  switchEnglishLabel: string;
  countryCta?: {
    slug: CountrySlug;
    label: string;
    desc: string;
  };
  catNames: Record<CatKey, string>;
  faqs: { q: string; a: string }[];
}

export const SEO_LANGUAGES: SeoLangMeta[] = [
  {
    lang: "hi",
    localeCode: "hi-IN",
    ogLocale: "hi_IN",
    countryCode: "IN",
    nativeLabel: "हिन्दी",
    englishLabel: "Hindi",
    dir: "ltr",
    title: "iLove Free Tool हिन्दी — 119 फ्री ऑनलाइन टूल्स (PDF, EMI, Dev, AI, QR)",
    h1: "रोज़ के काम के 119 फ्री टूल्स",
    description:
      "बिना लॉगिन सीधे ब्राउज़र में चलने वाले फ्री PDF, EMI/SIP, GST, CGPA, टेक्स्ट, QR, बारकोड और डेवलपर टूल्स। कोई फ़ाइल सर्वर पर अपलोड नहीं होती।",
    allToolsLabel: "सभी 74 मुख्य टूल्स",
    categoriesLabel: "सभी श्रेणियाँ",
    faqLabel: "अक्सर पूछे जाने वाले सवाल",
    switchEnglishLabel: "English version देखें",
    catNames: {
      pdf: "PDF टूल्स",
      money: "मनी कैलकुलेटर",
      calc: "छात्र और डेली कैलकुलेटर",
      text: "टेक्स्ट टूल्स",
      util: "यूटिलिटी और डेव टूल्स",
      dev: "डेव और AI टूल्स",
    },
    faqs: [
      { q: "क्या सभी टूल्स बिल्कुल फ्री हैं और लॉगिन नहीं चाहिए?", a: "हाँ, बिना अकाउंट और बिना वॉटरमार्क के सभी टूल्स फ्री हैं।" },
      { q: "क्या मेरी PDF या टेक्स्ट फ़ाइलें सर्वर पर अपलोड होती हैं?", a: "नहीं। सभी 119 टूल्स सीधे आपके ब्राउज़र में काम करते हैं — कुछ भी सर्वर पर सेव नहीं होता।" },
      { q: "क्या ये मोबाइल फोन पर ठीक से चलते हैं?", a: "हाँ, हर टूल Android, iPhone, टैबलेट और कंप्यूटर पर तेज़ और साफ दिखता है।" },
    ],
  },
  {
    lang: "es",
    localeCode: "es-ES",
    ogLocale: "es_ES",
    countryCode: "ES",
    nativeLabel: "Español",
    englishLabel: "Spanish",
    dir: "ltr",
    title: "iLove Free Tool Español — 119 Herramientas Online Gratis sin Registro",
    h1: "119 herramientas gratis en tu navegador",
    description:
      "Une, divide y rota PDF, calcula préstamos e intereses, convierte textos, genera códigos QR y usa calculadoras de España gratis sin subir archivos.",
    allToolsLabel: "Las 74 herramientas principales",
    categoriesLabel: "Todas las categorías",
    faqLabel: "Preguntas frecuentes",
    switchEnglishLabel: "Ver versión en inglés",
    countryCta: {
      slug: "spain",
      label: "Herramientas para España (5)",
      desc: "Selectividad PAU, Nota de Corte, Beca MEC, preinscripción y matrícula.",
    },
    catNames: {
      pdf: "Herramientas PDF",
      money: "Calculadoras financieras",
      calc: "Calculadoras de estudio y diarias",
      text: "Herramientas de texto",
      util: "Utilidades y desarrollo",
      dev: "Herramientas Dev e IA",
    },
    faqs: [
      { q: "¿Todas las herramientas son gratis y sin registro?", a: "Sí. No necesitas crear cuenta ni pagar suscripciones, y no añadimos marcas de agua." },
      { q: "¿Se suben mis archivos PDF o textos a un servidor?", a: "No. Las 119 herramientas procesan tus archivos y datos localmente dentro de tu navegador." },
      { q: "¿Incluye calculadoras específicas para España?", a: "Sí. Contamos con 5 herramientas educativas para España: PAU, Nota de Corte, Beca MEC, preinscripción y matrícula." },
    ],
  },
  {
    lang: "fr",
    localeCode: "fr-FR",
    ogLocale: "fr_FR",
    countryCode: "FR",
    nativeLabel: "Français",
    englishLabel: "French",
    dir: "ltr",
    title: "iLove Free Tool Français — 119 Outils Gratuits en Ligne sans Inscription",
    h1: "119 outils gratuits dans votre navigateur",
    description:
      "Fusionnez, divisez et pivotez des PDF, calculez vos finances, formatez JSON, générez des codes QR et nettoyez vos textes gratuitement sans téléversement.",
    allToolsLabel: "Les 74 outils principaux",
    categoriesLabel: "Toutes les catégories",
    faqLabel: "Questions fréquentes",
    switchEnglishLabel: "Voir la version anglaise",
    catNames: {
      pdf: "Outils PDF",
      money: "Calculatrices financières",
      calc: "Calculatrices d'étude et quotidiennes",
      text: "Outils texte",
      util: "Utilitaires & développeur",
      dev: "Outils Dev & IA",
    },
    faqs: [
      { q: "Les outils sont-ils gratuits sans compte ?", a: "Oui. Tous les outils fonctionnent gratuitement sans inscription et sans filigrane." },
      { q: "Mes fichiers PDF sont-ils envoyés vers un serveur ?", a: "Non. Les 119 outils exécutent le traitement directement dans votre navigateur." },
      { q: "Puis-je utiliser le site sur téléphone ?", a: "Oui. Chaque page est adaptée aux smartphones, tablettes et ordinateurs." },
    ],
  },
  {
    lang: "de",
    localeCode: "de-DE",
    ogLocale: "de_DE",
    countryCode: "DE",
    nativeLabel: "Deutsch",
    englishLabel: "German",
    dir: "ltr",
    title: "iLove Free Tool Deutsch — 119 Kostenlose Browser-Tools ohne Anmeldung",
    h1: "119 kostenlose Tools direkt im Browser",
    description:
      "PDFs zusammenfügen, teilen & drehen, Finanzrechner, Text-Helfer, QR-Codes, JSON-Formatierer sowie 5 Tools für Studierende in Deutschland (BAföG, NC, Abitur).",
    allToolsLabel: "Alle 74 Kern-Tools",
    categoriesLabel: "Alle Kategorien",
    faqLabel: "Häufige Fragen",
    switchEnglishLabel: "Englische Version ansehen",
    countryCta: {
      slug: "germany",
      label: "Tools für Deutschland (5)",
      desc: "BAföG-Rechner, NC-Checker, Abitur-Rechner, ECTS-Tracker & Deutschlandstipendium.",
    },
    catNames: {
      pdf: "PDF-Tools",
      money: "Finanzrechner",
      calc: "Studien- & Alltagsrechner",
      text: "Text-Tools",
      util: "Helfer & Entwickler-Tools",
      dev: "Dev- & KI-Tools",
    },
    faqs: [
      { q: "Sind alle Tools kostenlos und ohne Login nutzbar?", a: "Ja. Alle 119 Tools funktionieren ohne Registrierung und ohne Wasserzeichen." },
      { q: "Werden meine PDF-Dateien hochgeladen?", a: "Nein. Sämtliche Verarbeitung läuft lokal in deinem Browser — nichts wird auf einen Server geladen." },
      { q: "Gibt es Tools speziell für Deutschland?", a: "Ja. BAföG-Rechner, NC-Vergleich, Abitur-Rechner, ECTS-Check und Deutschlandstipendium-Checkliste." },
    ],
  },
  {
    lang: "ar",
    localeCode: "ar-AE",
    ogLocale: "ar_AE",
    countryCode: "AE",
    nativeLabel: "العربية",
    englishLabel: "Arabic",
    dir: "rtl",
    title: "iLove Free Tool العربية — 119 أداة مجانية عبر المتصفح بدون تسجيل",
    h1: "119 أداة مجانية تعمل مباشرة في متصفحك",
    description:
      "أدوات PDF مجانية للدمج والتقسيم والتدوير، وحاسبات القروض والادخار، وأدوات الطلاب والنصوص وإنشاء رموز QR وJSON بدون رفع ملفات أو تسجيل دخول.",
    allToolsLabel: "جميع الأدوات الأساسية (74)",
    categoriesLabel: "جميع الأقسام",
    faqLabel: "الأسئلة الشائعة",
    switchEnglishLabel: "عرض النسخة الإنجليزية",
    catNames: {
      pdf: "أدوات PDF",
      money: "الحاسبات المالية",
      calc: "حاسبات الدراسة واليوم",
      text: "أدوات النصوص",
      util: "أدوات مساعدة ومطورين",
      dev: "أدوات المطورين والذكاء الاصطناعي",
    },
    faqs: [
      { q: "هل جميع الأدوات مجانية بدون تسجيل؟", a: "نعم. كل الأدوات الـ 119 مجانية تماماً بدون حساب وبدون علامة مائية." },
      { q: "هل يتم رفع ملفات PDF أو النصوص إلى خادم؟", a: "لا. تتم جميع العمليات محلياً داخل متصفحك للحفاظ على خصوصيتك." },
      { q: "هل يعمل الموقع بسهولة على الهاتف؟", a: "نعم. تم تصميم الصفحات لتعمل بسرعة ووضوح على الهواتف والأجهزة اللوحية والحاسوب." },
    ],
  },
  {
    lang: "pt",
    localeCode: "pt-BR",
    ogLocale: "pt_BR",
    countryCode: "BR",
    nativeLabel: "Português",
    englishLabel: "Portuguese",
    dir: "ltr",
    title: "iLove Free Tool Português — 119 Ferramentas Grátis Online sem Login",
    h1: "119 ferramentas grátis no seu navegador",
    description:
      "Junte, divida e gire PDFs, calcule finanças, converta textos, gere QR codes e use 5 ferramentas para o Brasil (ENEM, SISU, FIES, ProUni e validador de CPF).",
    allToolsLabel: "Todas as 74 ferramentas principais",
    categoriesLabel: "Todas as categorias",
    faqLabel: "Perguntas frequentes",
    switchEnglishLabel: "Ver versão em inglês",
    countryCta: {
      slug: "brazil",
      label: "Ferramentas para o Brasil (5)",
      desc: "Calculadora ENEM, simulador SISU, FIES, ProUni e validador real de CPF.",
    },
    catNames: {
      pdf: "Ferramentas PDF",
      money: "Calculadoras financeiras",
      calc: "Calculadoras de estudo e diárias",
      text: "Ferramentas de texto",
      util: "Utilitários e dev",
      dev: "Ferramentas Dev e IA",
    },
    faqs: [
      { q: "Todas as ferramentas são gratuitas e sem login?", a: "Sim. Você usa qualquer ferramenta sem criar conta e sem marca d'água." },
      { q: "Meus arquivos PDF ou CPF são enviados para um servidor?", a: "Não. Todas as 119 ferramentas funcionam localmente no seu navegador." },
      { q: "Existem ferramentas específicas para o Brasil?", a: "Sim: calculadora ENEM, simulador SISU, FIES, checklist ProUni e validador matemático de CPF." },
    ],
  },
  {
    lang: "ja",
    localeCode: "ja-JP",
    ogLocale: "ja_JP",
    countryCode: "JP",
    nativeLabel: "日本語",
    englishLabel: "Japanese",
    dir: "ltr",
    title: "iLove Free Tool 日本語 — 登録不要・無料ブラウザツール119選",
    h1: "ブラウザだけで使える無料ツール119選",
    description:
      "PDF結合・分割・回転、ローンや資産計算、学生向け計算機、文字数カウント、QR作成、JSON整形、日本向け大学・JLPTツールを無料で安全に利用できます。",
    allToolsLabel: "全74種類のコアツール",
    categoriesLabel: "カテゴリー一覧",
    faqLabel: "よくある質問",
    switchEnglishLabel: "英語版を見る",
    countryCta: {
      slug: "japan",
      label: "日本向け学生ツール (5)",
      desc: "EJU得点計算・JLPT対策チェック・学費計算・奨学金・通学定期シミュレーター。",
    },
    catNames: {
      pdf: "PDFツール",
      money: "お金・金融計算",
      calc: "学生・日常計算機",
      text: "テキストツール",
      util: "便利ツール・開発",
      dev: "開発・AIツール",
    },
    faqs: [
      { q: "登録や料金は必要ですか？", a: "不要です。119個すべてのツールを無料・ログインなし・透かしなしで利用できます。" },
      { q: "PDFや入力データはサーバーに送信されますか？", a: "いいえ。ファイルや計算データはすべてお使いのブラウザ内でローカル処理されます。" },
      { q: "日本向けの学生ツールもありますか？", a: "はい。EJU、JLPT、大学学費、奨学金チェック、通学定期計算の5ツールを公開しています。" },
    ],
  },
];

export const SEO_LANG_CODES: SeoLangCode[] = SEO_LANGUAGES.map((l) => l.lang);

export function getSeoLangMeta(lang: string): SeoLangMeta | undefined {
  return SEO_LANGUAGES.find((l) => l.lang === lang);
}

/** Reciprocal hreflang map shared by `/`, all `/[lang]` hubs, and `sitemap.xml`. */
export function getHubLanguageAlternates(): Record<string, string> {
  const map: Record<string, string> = {
    en: absoluteUrl("/"),
  };
  for (const item of SEO_LANGUAGES) {
    map[item.lang] = absoluteUrl(`/${item.lang}`);
  }
  map["x-default"] = absoluteUrl("/");
  return map;
}

/** Primary language code for each country's tool JSON-LD `inLanguage`. */
export const COUNTRY_IN_LANGUAGE: Record<CountrySlug, string> = {
  us: "en-US",
  germany: "de",
  spain: "es",
  turkey: "tr",
  canada: "en-CA",
  australia: "en-AU",
  brazil: "pt-BR",
  japan: "ja",
  "south-korea": "ko",
};
