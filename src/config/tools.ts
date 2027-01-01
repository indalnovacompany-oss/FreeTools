export type CategoryId = "pdf" | "image" | "money" | "calc" | "text" | "util" | "dev";
export type ToolStatus = "live";

export interface ToolDefinition {
  id: string;
  slug: string;
  category: CategoryId;
  status: ToolStatus;
  updatedAt: string;
  name: string;
  h1: string;
  shortDesc: string;
  longDesc: string;
  metaDescription: string;
  seoTitle: string;
  seoKeywords: string[];
  applicationCategory: "UtilitiesApplication" | "BusinessApplication" | "EducationalApplication" | "DeveloperApplication";
  icon: string;
  popular?: boolean;
  /** Which lazy widget module renders this tool */
  suite:
    | "pdf"
    | "money"
    | "calc"
    | "text"
    | "util"
    | "qr"
    | "barcode"
    | "text-to-pdf"
    | "image-to-pdf"
    | "image-conv"
    | "currency"
    | "amazon"
    | "dev-ai"
    | "dev-data"
    | "dev-web"
    | "dev-ops";
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  metaDescription: string;
  updatedAt: string;
  icon: string;
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  dotClass: string;
}

const UPDATED = "2026-12-29";

/* Harmonious forest-sage & golden-ochre category palette (standard Tailwind v3 opacity steps) */
export const CATEGORIES: CategoryMeta[] = [
  {
    id: "pdf",
    name: "PDF Tools",
    shortName: "PDF",
    description: "Merge, split, rotate & edit PDFs",
    seoTitle: "Free Browser PDF Tools — Merge, Split, Rotate & Watermark",
    metaDescription: "Merge, split, rotate, delete pages, add page numbers, watermark, and edit PDF metadata directly in your browser with no file upload.",
    updatedAt: UPDATED,
    icon: "FileText",
    accentBgClass: "bg-[#ECEFE7] dark:bg-[#364230]/40",
    accentTextClass: "text-[#364230] dark:text-[#C5D1B8]",
    accentBorderClass: "border-[#D5DBC9] dark:border-[#607157]/40",
    dotClass: "bg-[#364230] dark:bg-[#A3B291]",
  },
  {
    id: "image",
    name: "Image Tools",
    shortName: "Image",
    description: "DNG, HEIC, JPG, PNG, WebP & GIF",
    seoTitle: "Free Browser Image Converter — DNG, HEIC, JPG, PNG, WebP & GIF",
    metaDescription: "Convert DNG, HEIC, JPG, PNG, WebP, and GIF images directly in your browser with resolution, quality, and file-size controls. Zero uploads.",
    updatedAt: "2027-01-01",
    icon: "ImageIcon",
    accentBgClass: "bg-[#EDF1E7] dark:bg-[#607157]/30",
    accentTextClass: "text-[#364230] dark:text-[#C5D1B8]",
    accentBorderClass: "border-[#CFD8C4] dark:border-[#607157]/40",
    dotClass: "bg-[#607157] dark:bg-[#C2CFAB]",
  },
  {
    id: "money",
    name: "Money Calculators",
    shortName: "Money",
    description: "EMI, SIP, FD, RD, PPF & GST",
    seoTitle: "Free Money Calculators — EMI, SIP, FD, RD, PPF, GST & Interest",
    metaDescription: "Calculate loan EMI, SIP returns, FD/RD/PPF maturity, simple and compound interest, GST, discounts, and bill splits in your local currency.",
    updatedAt: UPDATED,
    icon: "Banknote",
    accentBgClass: "bg-[#FBF3DC] dark:bg-[#E4BD62]/15",
    accentTextClass: "text-[#8C6A1D] dark:text-[#EBD17C]",
    accentBorderClass: "border-[#EEE0B4] dark:border-[#E4BD62]/30",
    dotClass: "bg-[#E4BD62]",
  },
  {
    id: "calc",
    name: "Student & Daily Calculators",
    shortName: "Calculators",
    description: "CGPA, attendance, age, BMI & units",
    seoTitle: "Free Student & Daily Calculators — CGPA, SGPA, Attendance, BMI & Units",
    metaDescription: "Convert CGPA, SGPA, marks percentage, track 75% attendance, calculate age, date differences, BMI, averages, and convert units instantly.",
    updatedAt: UPDATED,
    icon: "Calculator",
    accentBgClass: "bg-[#EFF3E9] dark:bg-[#A3B291]/20",
    accentTextClass: "text-[#586A4D] dark:text-[#C2CFAB]",
    accentBorderClass: "border-[#D6DEC9] dark:border-[#A3B291]/30",
    dotClass: "bg-[#A3B291]",
  },
  {
    id: "text",
    name: "Text Tools",
    shortName: "Text",
    description: "Count, clean, sort & style text",
    seoTitle: "Free Online Text Tools — Word Counter, Case Converter & Fancy Fonts",
    metaDescription: "Count words, convert case, remove duplicate lines, sort lines, find and replace, generate lorem ipsum, and copy Unicode fancy fonts in your browser.",
    updatedAt: UPDATED,
    icon: "Type",
    accentBgClass: "bg-[#E9EFE5] dark:bg-[#607157]/25",
    accentTextClass: "text-[#4D5D46] dark:text-[#B5C4A5]",
    accentBorderClass: "border-[#CED8C6] dark:border-[#607157]/35",
    dotClass: "bg-[#607157] dark:bg-[#B5C4A5]",
  },
  {
    id: "util",
    name: "Utilities & Dev Tools",
    shortName: "Utilities",
    description: "QR, barcode, JSON, UUID & timers",
    seoTitle: "Free Utilities & Dev Tools — QR, Barcode, Password, JSON & Timers",
    metaDescription: "Generate QR codes and barcodes, strong passwords, UUIDs, format JSON, encode Base64/URL, run stopwatch or Pomodoro timer, and pick random numbers.",
    updatedAt: UPDATED,
    icon: "Wrench",
    accentBgClass: "bg-[#F6F1DF] dark:bg-[#EBD17C]/15",
    accentTextClass: "text-[#7A6124] dark:text-[#EBD17C]",
    accentBorderClass: "border-[#E6DCBA] dark:border-[#EBD17C]/30",
    dotClass: "bg-[#EBD17C]",
  },
  {
    id: "dev",
    name: "Dev & AI Tools",
    shortName: "Dev",
    description: "LLM, cURL, TS/Zod, JWT, CSS, SQL & crypto",
    seoTitle: "Free Developer & AI Tools — LLM Tokens, cURL, JWT, Cron, Regex & Hashing",
    metaDescription: "26 free browser-only developer tools: LLM token & cost estimator, cURL to code, JSON to TS/Zod/Go/Pydantic, Tailwind converter, JWT decoder, SQL formatter, Regex tester, cron explainer, hash, bcrypt & SSL decoder.",
    updatedAt: "2026-12-30",
    icon: "Terminal",
    accentBgClass: "bg-[#E8ECE6] dark:bg-[#364230]/45",
    accentTextClass: "text-[#2F3B2A] dark:text-[#C5D1B8]",
    accentBorderClass: "border-[#CFD7C9] dark:border-[#607157]/40",
    dotClass: "bg-[#364230] dark:bg-[#E4BD62]",
  },
];

const t = (
  partial: Omit<ToolDefinition, "status" | "updatedAt">
): ToolDefinition => ({
  ...partial,
  status: "live",
  updatedAt: UPDATED,
});

/**
 * 77 REAL, 100% BROWSER-SIDE WORKING CORE TOOLS (+ 45 country-specific tools in countryTools.ts = 122 total)
 * Zero image tools · Zero resume builder · Zero AI · Zero backend uploads
 */
export const TOOLS: ToolDefinition[] = [
  // ── 1. PDF TOOLS (8) ───────────────────────────────────────────────────────
  t({
    id: "merge-pdf", slug: "merge-pdf", category: "pdf", suite: "pdf",
    name: "Merge PDF", h1: "Merge PDF Files Online Free",
    shortDesc: "Combine PDFs into one", longDesc: "Add multiple PDFs, reorder them, and merge into one file directly in your browser.",
    metaDescription: "Merge multiple PDF files into one document directly in your browser. Reorder files before combining with no upload and no watermark.",
    seoTitle: "Merge PDF Online Free — Combine Multiple PDFs in Browser",
    seoKeywords: ["merge pdf", "combine pdf online free", "join pdf files"],
    applicationCategory: "UtilitiesApplication", icon: "Layers", popular: true,
  }),
  t({
    id: "split-pdf", slug: "split-pdf", category: "pdf", suite: "pdf",
    name: "Split PDF", h1: "Split PDF & Extract Page Ranges",
    shortDesc: "Extract selected pages", longDesc: "Pick page ranges like 1-3, 5 and download a new PDF containing only those pages.",
    metaDescription: "Extract specific page ranges (like 1-3, 5) from any PDF right in your browser. Fast, private, and watermark-free.",
    seoTitle: "Split PDF Online Free — Extract Pages in Browser",
    seoKeywords: ["split pdf", "extract pdf pages free", "pdf page extractor"],
    applicationCategory: "UtilitiesApplication", icon: "Scissors",
  }),
  t({
    id: "rotate-pdf", slug: "rotate-pdf", category: "pdf", suite: "pdf",
    name: "Rotate PDF", h1: "Rotate PDF Pages Online Free",
    shortDesc: "Turn pages 90°, 180°, 270°", longDesc: "Fix upside-down or sideways scanned PDFs by rotating all pages or specific page numbers.",
    metaDescription: "Rotate all or selected PDF pages by 90°, 180°, or 270° directly in your browser with instant download and no upload.",
    seoTitle: "Rotate PDF Online Free — Fix Sideways PDF Pages",
    seoKeywords: ["rotate pdf", "rotate pdf pages permanently", "flip pdf"],
    applicationCategory: "UtilitiesApplication", icon: "RotateCw",
  }),
  t({
    id: "delete-pdf-pages", slug: "delete-pdf-pages", category: "pdf", suite: "pdf",
    name: "Delete PDF Pages", h1: "Delete Pages from PDF Free",
    shortDesc: "Remove unwanted pages", longDesc: "Enter page numbers to remove (like 2, 4-6) and download a cleaner PDF.",
    metaDescription: "Remove unwanted pages from a PDF directly in your browser. Enter page numbers or ranges and save the updated file instantly.",
    seoTitle: "Delete PDF Pages Online Free — Remove Pages in Browser",
    seoKeywords: ["delete pdf pages", "remove pages from pdf free"],
    applicationCategory: "UtilitiesApplication", icon: "Trash2",
  }),
  t({
    id: "pdf-page-numbers", slug: "add-page-numbers", category: "pdf", suite: "pdf",
    name: "Add Page Numbers", h1: "Add Page Numbers to PDF Free",
    shortDesc: "Stamp clean page numbers", longDesc: "Number every page of your PDF at the bottom-left, center, or right.",
    metaDescription: "Add clean page numbers to any PDF document directly in your browser. Choose position and font size with zero watermarks.",
    seoTitle: "Add Page Numbers to PDF Online Free",
    seoKeywords: ["add page numbers to pdf", "number pdf pages free"],
    applicationCategory: "UtilitiesApplication", icon: "Hash",
  }),
  t({
    id: "pdf-watermark", slug: "add-watermark", category: "pdf", suite: "pdf",
    name: "Add Watermark", h1: "Add Text Watermark to PDF Free",
    shortDesc: "Stamp diagonal text", longDesc: "Stamp a subtle diagonal text watermark like CONFIDENTIAL or DRAFT across every PDF page.",
    metaDescription: "Stamp a custom diagonal text watermark onto every page of a PDF directly in your browser. Adjust opacity and download instantly.",
    seoTitle: "Add Watermark to PDF Online Free",
    seoKeywords: ["add watermark to pdf", "pdf text watermark free"],
    applicationCategory: "UtilitiesApplication", icon: "Stamp",
  }),
  t({
    id: "pdf-metadata", slug: "edit-pdf-metadata", category: "pdf", suite: "pdf",
    name: "Edit PDF Metadata", h1: "Edit PDF Metadata Online Free",
    shortDesc: "Title, author & keywords", longDesc: "Update a PDF's hidden Title, Author, Subject, and Keywords properties cleanly.",
    metaDescription: "View and edit PDF metadata fields including Title, Author, Subject, and Keywords directly in your browser.",
    seoTitle: "Edit PDF Metadata Online Free — Title & Author",
    seoKeywords: ["edit pdf metadata", "change pdf author title"],
    applicationCategory: "UtilitiesApplication", icon: "FileCog",
  }),
  t({
    id: "text-to-pdf", slug: "text-to-pdf", category: "pdf", suite: "text-to-pdf",
    name: "Text to PDF", h1: "Text to PDF Converter Online Free",
    shortDesc: "Rich text & save as PDF", longDesc: "Write with Headings (H1–H3), Bold, Italic, Underline, sizes, colors, lists & alignment, then save as PDF.",
    metaDescription: "Create clean PDFs with rich text formatting — Bold, Italic, Underline, Headings (H1–H3), font sizes, colors, lists, alignment, and custom margins.",
    seoTitle: "Text to PDF Converter Online Free",
    seoKeywords: ["text to pdf", "notes to pdf free"],
    applicationCategory: "UtilitiesApplication", icon: "FileText",
  }),
  t({
    id: "image-to-pdf", slug: "image-to-pdf", category: "pdf", suite: "image-to-pdf",
    name: "Image to PDF", h1: "Image to PDF Converter Online Free (JPG, PNG, WebP)",
    shortDesc: "Combine photos into PDF", longDesc: "Convert JPG, PNG, and WebP images into a clean multi-page PDF with reordering, page size, and margin controls.",
    metaDescription: "Convert multiple JPG, PNG, or WebP images into one clean PDF directly in your browser. Reorder photos, choose A4/Letter/Fit, and download instantly with zero upload.",
    seoTitle: "Image to PDF Converter Online Free — JPG, PNG & WebP",
    seoKeywords: ["image to pdf", "jpg to pdf converter free", "png to pdf online", "combine images into pdf"],
    applicationCategory: "UtilitiesApplication", icon: "ImagePlus", popular: true,
  }),

  // ── 1B. IMAGE CONVERTERS (3) ───────────────────────────────────────────────
  t({
    id: "dng-to-jpg", slug: "dng-to-jpg", category: "image", suite: "image-conv",
    name: "DNG to JPG", h1: "DNG to JPG Converter Online Free (Browser-Side)",
    shortDesc: "Convert DNG previews to JPG", longDesc: "Extract and convert embedded JPEG previews from DNG RAW files to JPG, PNG, or WebP with quality and resize controls.",
    metaDescription: "Convert DNG RAW photos to JPG, PNG, or WebP directly in your browser with resolution, quality, and file size controls. Zero uploads or watermarks.",
    seoTitle: "DNG to JPG Converter Online Free — No Upload",
    seoKeywords: ["dng to jpg converter", "convert dng to jpg free", "dng raw to jpg online", "proraw dng to jpg"],
    applicationCategory: "UtilitiesApplication", icon: "ImageIcon", popular: true,
  }),
  t({
    id: "heic-to-jpg", slug: "heic-to-jpg", category: "image", suite: "image-conv",
    name: "HEIC to JPG", h1: "HEIC to JPG Converter Online Free (iPhone Photos)",
    shortDesc: "iPhone HEIC → JPG/PNG/WebP", longDesc: "Convert iPhone HEIC and HEIF photos to JPG, PNG, or WebP directly inside your browser with resolution and quality sliders.",
    metaDescription: "Convert iPhone HEIC and HEIF images to JPG, PNG, or WebP right in your browser with quality, resize, and file size control. No upload required.",
    seoTitle: "HEIC to JPG Converter Online Free — No Upload",
    seoKeywords: ["heic to jpg converter", "iphone heic to jpg free", "heif to jpg online"],
    applicationCategory: "UtilitiesApplication", icon: "ImageIcon", popular: true,
  }),
  t({
    id: "image-converter", slug: "image-converter", category: "image", suite: "image-conv",
    name: "Image Converter", h1: "Free Image Converter (JPG, PNG, WebP, GIF, HEIC, DNG)",
    shortDesc: "Resize, compress & convert", longDesc: "Convert PNG, JPG, GIF, WebP, BMP, HEIC, and DNG images with resolution, quality, background fill, and file-size controls.",
    metaDescription: "Free browser image converter supporting JPG, PNG, WebP, GIF, HEIC, and DNG with resolution resizing, quality slider, and live file size preview.",
    seoTitle: "Free Online Image Converter — JPG, PNG, WebP, GIF, HEIC & DNG",
    seoKeywords: ["online image converter free", "png to jpg converter", "webp to jpg", "gif to jpg", "image compressor resize"],
    applicationCategory: "UtilitiesApplication", icon: "ImageIcon",
  }),

  // ── 2. MONEY CALCULATORS (10) ──────────────────────────────────────────────
  t({
    id: "emi-calculator", slug: "emi-calculator", category: "money", suite: "money",
    name: "EMI Calculator", h1: "EMI Calculator — Monthly Loan Payment",
    shortDesc: "Home, car & loan EMI", longDesc: "Calculate monthly loan EMI, total interest, and principal split with live sliders.",
    metaDescription: "Estimate monthly EMI, total interest, and total loan repayment using live sliders in your selected country's currency.",
    seoTitle: "EMI Calculator Online Free — Loan Payment & Interest",
    seoKeywords: ["emi calculator", "home loan emi calculator", "monthly loan calculator"],
    applicationCategory: "BusinessApplication", icon: "Banknote", popular: true,
  }),
  t({
    id: "sip-calculator", slug: "sip-calculator", category: "money", suite: "money",
    name: "SIP Calculator", h1: "SIP Calculator — Mutual Fund Returns",
    shortDesc: "Monthly SIP wealth growth", longDesc: "Estimate future value, total invested amount, and wealth gained from a monthly SIP.",
    metaDescription: "Calculate estimated SIP returns, invested amount, and compounding growth over time directly in your browser.",
    seoTitle: "SIP Calculator Online Free — Mutual Fund Return Estimator",
    seoKeywords: ["sip calculator", "mutual fund sip calculator", "monthly sip returns"],
    applicationCategory: "BusinessApplication", icon: "TrendingUp", popular: true,
  }),
  t({
    id: "fd-calculator", slug: "fd-calculator", category: "money", suite: "money",
    name: "FD Calculator", h1: "FD Calculator — Fixed Deposit Maturity",
    shortDesc: "Fixed deposit interest", longDesc: "Check fixed deposit maturity amount and interest earned with quarterly compounding.",
    metaDescription: "Estimate fixed deposit (FD) maturity value and total interest earned using principal, interest rate, and tenure.",
    seoTitle: "FD Calculator Online Free — Fixed Deposit Maturity",
    seoKeywords: ["fd calculator", "fixed deposit interest calculator"],
    applicationCategory: "BusinessApplication", icon: "Landmark",
  }),
  t({
    id: "rd-calculator", slug: "rd-calculator", category: "money", suite: "money",
    name: "RD Calculator", h1: "RD Calculator — Recurring Deposit",
    shortDesc: "Monthly deposit maturity", longDesc: "Estimate maturity value and total interest from regular monthly recurring deposits.",
    metaDescription: "Calculate recurring deposit (RD) maturity value and interest earned from monthly savings installments.",
    seoTitle: "RD Calculator Online Free — Recurring Deposit Maturity",
    seoKeywords: ["rd calculator", "recurring deposit calculator"],
    applicationCategory: "BusinessApplication", icon: "Coins",
  }),
  t({
    id: "ppf-calculator", slug: "ppf-calculator", category: "money", suite: "money",
    name: "PPF Calculator", h1: "PPF Calculator — Long-Term Returns",
    shortDesc: "Yearly PPF projection", longDesc: "Project Public Provident Fund growth over 15+ years with annual compounding.",
    metaDescription: "Estimate PPF maturity amount, total yearly deposits, and interest earned across 15 to 30 years.",
    seoTitle: "PPF Calculator Online Free — Public Provident Fund",
    seoKeywords: ["ppf calculator", "public provident fund calculator"],
    applicationCategory: "BusinessApplication", icon: "PiggyBank",
  }),
  t({
    id: "simple-interest", slug: "simple-interest-calculator", category: "money", suite: "money",
    name: "Simple Interest", h1: "Simple Interest Calculator",
    shortDesc: "P × R × T ÷ 100", longDesc: "Quickly calculate simple interest and total maturity value for any principal, rate, and years.",
    metaDescription: "Compute simple interest (P×R×T÷100) and total payable amount instantly in your browser.",
    seoTitle: "Simple Interest Calculator Online Free",
    seoKeywords: ["simple interest calculator", "si calculator"],
    applicationCategory: "BusinessApplication", icon: "Percent",
  }),
  t({
    id: "compound-interest", slug: "compound-interest-calculator", category: "money", suite: "money",
    name: "Compound Interest", h1: "Compound Interest Calculator",
    shortDesc: "Yearly, quarterly, monthly", longDesc: "Compare compounding frequencies to see how interest grows on interest over time.",
    metaDescription: "Calculate compound interest with yearly, half-yearly, quarterly, or monthly compounding frequencies.",
    seoTitle: "Compound Interest Calculator Online Free",
    seoKeywords: ["compound interest calculator", "ci calculator"],
    applicationCategory: "BusinessApplication", icon: "LineChart",
  }),
  t({
    id: "gst-calculator", slug: "gst-calculator", category: "money", suite: "money",
    name: "GST Calculator", h1: "GST Calculator — Add or Remove GST",
    shortDesc: "5%, 12%, 18%, 28% GST", longDesc: "Instantly add GST to a net price or extract base price and tax from a GST-inclusive total.",
    metaDescription: "Add or remove GST (5%, 12%, 18%, 28%, or custom rate) with instant net, tax, and gross breakdown.",
    seoTitle: "GST Calculator Online Free — Add or Remove Tax",
    seoKeywords: ["gst calculator", "reverse gst calculator", "remove gst online"],
    applicationCategory: "BusinessApplication", icon: "Receipt", popular: true,
  }),
  t({
    id: "discount-calculator", slug: "discount-calculator", category: "money", suite: "money",
    name: "Discount Calculator", h1: "Discount & Sale Price Calculator",
    shortDesc: "Final price & savings", longDesc: "Find the final price after percentage discount and see exactly how much you save.",
    metaDescription: "Calculate final sale price and total savings from any original price and discount percentage.",
    seoTitle: "Discount Calculator Online Free — Sale Price & Savings",
    seoKeywords: ["discount calculator", "percentage off calculator"],
    applicationCategory: "BusinessApplication", icon: "Tag",
  }),
  t({
    id: "tip-split", slug: "tip-and-bill-split", category: "money", suite: "money",
    name: "Tip & Bill Split", h1: "Tip & Bill Split Calculator",
    shortDesc: "Split bills fairly", longDesc: "Add a tip percentage and divide restaurant or group bills evenly per person.",
    metaDescription: "Split any bill evenly with optional tip percentage and see exact tip, total, and per-person amount.",
    seoTitle: "Tip & Bill Split Calculator Online Free",
    seoKeywords: ["bill split calculator", "tip calculator"],
    applicationCategory: "UtilitiesApplication", icon: "Users",
  }),
  t({
    id: "currency-converter", slug: "currency-converter", category: "money", suite: "currency",
    name: "Currency Converter", h1: "Free Live Currency Converter",
    shortDesc: "USD, INR, EUR, GBP & more", longDesc: "Convert between 12 major world currencies using free ECB exchange rates with instant offline fallback.",
    metaDescription: "Convert INR, USD, EUR, GBP, CAD, AUD, BRL, TRY, JPY, KRW, AED, and SGD using free ECB exchange rates with no sign-up.",
    seoTitle: "Currency Converter Free — Live USD, INR, EUR, GBP Rates",
    seoKeywords: ["currency converter", "usd to inr converter", "live exchange rate calculator"],
    applicationCategory: "BusinessApplication", icon: "ArrowLeftRight", popular: true,
  }),
  t({
    id: "amazon-shipping", slug: "amazon-shipping-calculator", category: "money", suite: "amazon",
    name: "Amazon Seller Fee Calc", h1: "Amazon Shipping & Seller Fee Calculator",
    shortDesc: "Referral, shipping & profit", longDesc: "Estimate Amazon seller referral fees, closing fees, shipping weight-handling slabs, GST, and net profit.",
    metaDescription: "Estimate Amazon India seller fees including Easy Ship, FBA, or Self-Ship weight slabs, referral fee, closing fee, GST on fees, and net profit.",
    seoTitle: "Amazon Shipping & Seller Fee Calculator — Profit Estimator",
    seoKeywords: ["amazon shipping charges calculator", "amazon seller fee calculator india", "amazon fba easy ship calculator"],
    applicationCategory: "BusinessApplication", icon: "Package",
  }),

  // ── 3. STUDENT & DAILY CALCULATORS (10) ────────────────────────────────────
  t({
    id: "cgpa-calculator", slug: "cgpa-to-percentage", category: "calc", suite: "calc",
    name: "CGPA to %", h1: "CGPA to Percentage Calculator",
    shortDesc: "10, 5 & 4 point scale", longDesc: "Convert CGPA to percentage using CBSE (×9.5), VTU, Anna, 4.0, or 5.0 formulas.",
    metaDescription: "Convert CGPA to percentage using CBSE (×9.5), VTU, Anna University, 4.0, or 5.0 formulas right in your browser.",
    seoTitle: "CGPA to Percentage Calculator — CBSE, VTU, Anna & 4.0",
    seoKeywords: ["cgpa to percentage", "cbse cgpa calculator"],
    applicationCategory: "EducationalApplication", icon: "GraduationCap", popular: true,
  }),
  t({
    id: "sgpa-to-cgpa", slug: "sgpa-to-cgpa", category: "calc", suite: "calc",
    name: "SGPA to CGPA", h1: "SGPA to CGPA Calculator",
    shortDesc: "Average semester grades", longDesc: "Enter semester SGPA scores (up to 10 semesters) to calculate overall CGPA and percentage.",
    metaDescription: "Combine multiple semester SGPA scores into your cumulative CGPA and estimated percentage instantly.",
    seoTitle: "SGPA to CGPA Calculator Online Free",
    seoKeywords: ["sgpa to cgpa calculator", "semester gpa calculator"],
    applicationCategory: "EducationalApplication", icon: "BookOpenCheck",
  }),
  t({
    id: "marks-percentage", slug: "marks-percentage-calculator", category: "calc", suite: "calc",
    name: "Marks Percentage", h1: "Marks Percentage Calculator",
    shortDesc: "Obtained ÷ total marks", longDesc: "Calculate exam percentage from marks obtained and total marks instantly.",
    metaDescription: "Find exam percentage from obtained and total marks with an instant visual progress bar.",
    seoTitle: "Marks Percentage Calculator Online Free",
    seoKeywords: ["marks percentage calculator", "exam percentage calculator"],
    applicationCategory: "EducationalApplication", icon: "Award",
  }),
  t({
    id: "attendance-calculator", slug: "attendance-calculator", category: "calc", suite: "calc",
    name: "Attendance Calculator", h1: "Attendance Calculator (75% Rule)",
    shortDesc: "Classes to attend or skip", longDesc: "See how many classes you must attend to hit your target — or can safely miss.",
    metaDescription: "Calculate current attendance percentage and exact classes needed to maintain 75% (or any target).",
    seoTitle: "Attendance Calculator — 75% College Attendance Helper",
    seoKeywords: ["attendance calculator", "75 percent attendance calculator"],
    applicationCategory: "EducationalApplication", icon: "CalendarCheck",
  }),
  t({
    id: "age-calculator", slug: "age-calculator", category: "calc", suite: "calc",
    name: "Age Calculator", h1: "Age Calculator by Date of Birth",
    shortDesc: "Years, months & days", longDesc: "Calculate exact age in years, months, days, total days lived, and next birthday countdown.",
    metaDescription: "Calculate your exact age from date of birth in years, months, days, and days remaining until your next birthday.",
    seoTitle: "Age Calculator Online Free — Exact Age by DOB",
    seoKeywords: ["age calculator", "date of birth age calculator"],
    applicationCategory: "UtilitiesApplication", icon: "Cake",
  }),
  t({
    id: "date-difference", slug: "date-difference-calculator", category: "calc", suite: "calc",
    name: "Date Difference", h1: "Date Difference Calculator",
    shortDesc: "Days between two dates", longDesc: "Measure exact days, weeks, and approximate months between any two calendar dates.",
    metaDescription: "Count exact days, weeks, and months between any start date and end date directly in your browser.",
    seoTitle: "Date Difference Calculator — Days Between Dates",
    seoKeywords: ["date difference calculator", "days between dates"],
    applicationCategory: "UtilitiesApplication", icon: "CalendarDays",
  }),
  t({
    id: "bmi-calculator", slug: "bmi-calculator", category: "calc", suite: "calc",
    name: "BMI Calculator", h1: "BMI Calculator — Body Mass Index",
    shortDesc: "Height & weight check", longDesc: "Compute Body Mass Index from height (cm) and weight (kg) with WHO reference category.",
    metaDescription: "Calculate your Body Mass Index (BMI) using height in cm and weight in kg with standard category ranges.",
    seoTitle: "BMI Calculator Online Free — Body Mass Index",
    seoKeywords: ["bmi calculator", "body mass index calculator"],
    applicationCategory: "UtilitiesApplication", icon: "Scale",
  }),
  t({
    id: "percentage-calculator", slug: "percentage-calculator", category: "calc", suite: "calc",
    name: "Percentage Calculator", h1: "Percentage Calculator",
    shortDesc: "X% of Y & % change", longDesc: "Solve X% of Y, what percent X is of Y, and percentage increase or decrease in one screen.",
    metaDescription: "Fast all-in-one percentage calculator for X% of Y, ratios, and percentage increase or decrease.",
    seoTitle: "Percentage Calculator Online Free",
    seoKeywords: ["percentage calculator", "percent change calculator"],
    applicationCategory: "EducationalApplication", icon: "Divide",
  }),
  t({
    id: "average-calculator", slug: "average-calculator", category: "calc", suite: "calc",
    name: "Average Calculator", h1: "Average, Median & Sum Calculator",
    shortDesc: "Mean, median, min & max", longDesc: "Paste comma or space-separated numbers to get mean, median, sum, count, min, and max.",
    metaDescription: "Calculate average (mean), median, sum, minimum, and maximum from any list of numbers instantly.",
    seoTitle: "Average Calculator — Mean, Median & Sum Free",
    seoKeywords: ["average calculator", "mean median calculator"],
    applicationCategory: "EducationalApplication", icon: "Sigma",
  }),
  t({
    id: "unit-converter", slug: "unit-converter", category: "calc", suite: "calc",
    name: "Unit Converter", h1: "Unit Converter — Length, Weight, Temp & Data",
    shortDesc: "5 unit types in one", longDesc: "Convert length, weight, temperature, area, and data storage sizes accurately in your browser.",
    metaDescription: "Convert units across length, weight, temperature, area, and digital data sizes (KB, MB, GB, TB) instantly.",
    seoTitle: "Unit Converter Free — Length, Weight, Temp, Area & Data",
    seoKeywords: ["unit converter", "length weight temperature converter"],
    applicationCategory: "UtilitiesApplication", icon: "Ruler",
  }),

  // ── 4. TEXT TOOLS (7) ──────────────────────────────────────────────────────
  t({
    id: "word-counter", slug: "word-counter", category: "text", suite: "text",
    name: "Word Counter", h1: "Word & Character Counter Online Free",
    shortDesc: "Words, chars & read time", longDesc: "Live word, character, sentence, paragraph, and reading-time counter as you type or paste.",
    metaDescription: "Count words, characters (with and without spaces), sentences, paragraphs, and estimated reading time in real time.",
    seoTitle: "Word & Character Counter Online Free",
    seoKeywords: ["word counter", "character counter online"],
    applicationCategory: "UtilitiesApplication", icon: "AlignLeft", popular: true,
  }),
  t({
    id: "case-converter", slug: "case-converter", category: "text", suite: "text",
    name: "Case Converter", h1: "Case Converter — Upper, Lower & Title Case",
    shortDesc: "Switch text casing", longDesc: "Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, and snake_case.",
    metaDescription: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, or snake_case in one click.",
    seoTitle: "Case Converter Online Free — Title, Upper & Lower Case",
    seoKeywords: ["case converter", "uppercase to lowercase converter"],
    applicationCategory: "UtilitiesApplication", icon: "CaseSensitive",
  }),
  t({
    id: "remove-duplicates", slug: "remove-duplicate-lines", category: "text", suite: "text",
    name: "Remove Duplicates", h1: "Remove Duplicate Lines Online Free",
    shortDesc: "Clean repeated lines", longDesc: "Strip duplicate entries from lists, emails, or logs with optional case sensitivity.",
    metaDescription: "Remove duplicate lines from any text list instantly in your browser and see how many duplicates were deleted.",
    seoTitle: "Remove Duplicate Lines Online Free",
    seoKeywords: ["remove duplicate lines", "deduplicate list online"],
    applicationCategory: "UtilitiesApplication", icon: "ListFilter",
  }),
  t({
    id: "sort-lines", slug: "sort-lines", category: "text", suite: "text",
    name: "Sort Lines", h1: "Sort Lines Alphabetically or Numerically",
    shortDesc: "A–Z, Z–A & length sort", longDesc: "Sort any list alphabetically, reverse, numerically, by line length, or shuffle randomly.",
    metaDescription: "Sort text lines A–Z, Z–A, numerically, by length, reverse order, or random shuffle directly in your browser.",
    seoTitle: "Sort Lines Online Free — Alphabetical & Numeric",
    seoKeywords: ["sort lines alphabetically", "list sorter online"],
    applicationCategory: "UtilitiesApplication", icon: "ArrowUpDown",
  }),
  t({
    id: "find-replace", slug: "find-and-replace", category: "text", suite: "text",
    name: "Find & Replace", h1: "Find and Replace Text Online Free",
    shortDesc: "Bulk replace words", longDesc: "Quickly locate and replace repeated words or strings with live match counting.",
    metaDescription: "Find and replace all occurrences of any word or phrase in plain text with optional case matching.",
    seoTitle: "Find and Replace Text Online Free",
    seoKeywords: ["find and replace online", "bulk text replace"],
    applicationCategory: "UtilitiesApplication", icon: "Replace",
  }),
  t({
    id: "fancy-font", slug: "fancy-fonts", category: "text", suite: "text",
    name: "Fancy Fonts & Bio", h1: "Fancy Font & Bio Text Generator",
    shortDesc: "Stylish Unicode text", longDesc: "Copy bold script, serif italic, double-struck, gothic, monospace, and spaced Unicode styles.",
    metaDescription: "Turn plain text into stylish Unicode fonts for Instagram, WhatsApp, and bios with one-click copy.",
    seoTitle: "Fancy Font Generator Free — Copy Stylish Text",
    seoKeywords: ["fancy font generator", "stylish bio text"],
    applicationCategory: "UtilitiesApplication", icon: "Sparkles",
  }),
  t({
    id: "lorem-ipsum", slug: "lorem-ipsum-generator", category: "text", suite: "text",
    name: "Lorem Ipsum", h1: "Lorem Ipsum Placeholder Text Generator",
    shortDesc: "Dummy design paragraphs", longDesc: "Generate clean dummy paragraphs or sentences for layouts, mockups, and templates.",
    metaDescription: "Generate 1 to 10 paragraphs of clean Lorem Ipsum placeholder text for UI designs and layouts.",
    seoTitle: "Lorem Ipsum Generator Online Free",
    seoKeywords: ["lorem ipsum generator", "placeholder text generator"],
    applicationCategory: "DeveloperApplication", icon: "FileText",
  }),

  // ── 5. UTILITIES & DEV TOOLS (10) ──────────────────────────────────────────
  t({
    id: "qr-generator", slug: "qr-code-generator", category: "util", suite: "qr",
    name: "QR Code Generator", h1: "Free QR Code Generator with Logo",
    shortDesc: "URL, UPI & Wi-Fi QR", longDesc: "Create scannable high-error-correction PNG QR codes with custom colors and center logo.",
    metaDescription: "Generate scannable PNG QR codes for URLs, UPI IDs, or Wi-Fi networks with optional centered logo directly in your browser.",
    seoTitle: "Free QR Code Generator with Logo — URL, UPI & Wi-Fi",
    seoKeywords: ["qr code generator with logo", "upi qr code generator"],
    applicationCategory: "UtilitiesApplication", icon: "QrCode", popular: true,
  }),
  t({
    id: "barcode-generator", slug: "barcode-generator", category: "util", suite: "barcode",
    name: "Barcode Generator", h1: "Free Barcode Generator Online (PNG)",
    shortDesc: "Code-128 & EAN barcodes", longDesc: "Generate crisp scannable Code-128, CODE39, or EAN-13 barcodes and save as PNG.",
    metaDescription: "Create scannable Code-128, CODE39, and EAN-13 barcodes directly in your browser and download as PNG.",
    seoTitle: "Free Barcode Generator Online — Code 128 & EAN-13",
    seoKeywords: ["barcode generator online free", "code 128 generator"],
    applicationCategory: "UtilitiesApplication", icon: "ScanBarcode",
  }),
  t({
    id: "password-generator", slug: "password-generator", category: "util", suite: "util",
    name: "Password Generator", h1: "Strong Password Generator",
    shortDesc: "Random secure passwords", longDesc: "Generate strong random passwords using Web Crypto with custom length and character rules.",
    metaDescription: "Create strong random passwords using your browser's crypto generator with length, symbols, numbers, and case controls.",
    seoTitle: "Strong Password Generator Online Free",
    seoKeywords: ["password generator", "random strong password"],
    applicationCategory: "UtilitiesApplication", icon: "KeyRound", popular: true,
  }),
  t({
    id: "json-formatter", slug: "json-formatter", category: "util", suite: "util",
    name: "JSON Formatter", h1: "JSON Formatter & Validator Online",
    shortDesc: "Format, minify & check", longDesc: "Beautify, minify, and validate JSON data with instant syntax error messages.",
    metaDescription: "Format, beautify, minify, and validate JSON right in your browser with clear error reporting and one-click copy.",
    seoTitle: "JSON Formatter & Validator Online Free",
    seoKeywords: ["json formatter", "json validator beautifier"],
    applicationCategory: "DeveloperApplication", icon: "Braces",
  }),
  t({
    id: "base64-tool", slug: "base64-encode-decode", category: "util", suite: "util",
    name: "Base64 Encode/Decode", h1: "Base64 Encoder & Decoder (UTF-8)",
    shortDesc: "Convert text ↔ Base64", longDesc: "Encode plain UTF-8 text to Base64 or decode Base64 strings safely in your browser.",
    metaDescription: "UTF-8 safe Base64 encoder and decoder running 100% client-side in your browser.",
    seoTitle: "Base64 Encode & Decode Online Free",
    seoKeywords: ["base64 encode decode", "base64 converter"],
    applicationCategory: "DeveloperApplication", icon: "Binary",
  }),
  t({
    id: "url-encoder", slug: "url-encode-decode", category: "util", suite: "util",
    name: "URL Encode/Decode", h1: "URL Encoder & Decoder Online",
    shortDesc: "Escape query strings", longDesc: "Safely encode or decode URL parameters and special characters.",
    metaDescription: "Encode and decode URL strings and query parameters instantly in your browser.",
    seoTitle: "URL Encode & Decode Online Free",
    seoKeywords: ["url encode decode", "percent encoding tool"],
    applicationCategory: "DeveloperApplication", icon: "Link2",
  }),
  t({
    id: "uuid-generator", slug: "uuid-generator", category: "util", suite: "util",
    name: "UUID Generator", h1: "UUID v4 Generator Online Free",
    shortDesc: "Bulk random UUIDs", longDesc: "Generate 1 to 50 cryptographically random v4 UUIDs with one-click copy.",
    metaDescription: "Generate single or bulk random UUID v4 strings using your browser's crypto.randomUUID API.",
    seoTitle: "UUID v4 Generator Online Free — Bulk Copy",
    seoKeywords: ["uuid generator", "random uuid v4"],
    applicationCategory: "DeveloperApplication", icon: "Fingerprint",
  }),
  t({
    id: "stopwatch", slug: "stopwatch", category: "util", suite: "util",
    name: "Stopwatch", h1: "Online Stopwatch with Laps",
    shortDesc: "Lap timer & milliseconds", longDesc: "Clean millisecond stopwatch with lap recording, pause, and reset.",
    metaDescription: "Free online stopwatch with centisecond precision, lap recording, pause, and reset.",
    seoTitle: "Online Stopwatch with Laps — Free Timer",
    seoKeywords: ["online stopwatch", "stopwatch with laps"],
    applicationCategory: "UtilitiesApplication", icon: "Timer",
  }),
  t({
    id: "study-timer", slug: "pomodoro-countdown-timer", category: "util", suite: "util",
    name: "Pomodoro & Timer", h1: "Pomodoro & Countdown Timer",
    shortDesc: "Focus timer (up to 24h)", longDesc: "Run 10m to 6h presets or any custom countdown up to 24 hours with 6 background themes, fullscreen mode, and chime.",
    metaDescription: "Distraction-free Pomodoro and custom countdown timer up to 24 hours with 6 background themes, fullscreen focus mode, and audio chime.",
    seoTitle: "Pomodoro & Countdown Timer Online Free",
    seoKeywords: ["pomodoro timer online", "countdown timer free"],
    applicationCategory: "EducationalApplication", icon: "Clock",
  }),
  t({
    id: "random-picker", slug: "random-number-picker", category: "util", suite: "util",
    name: "Random Number Picker", h1: "Random Number Generator & Picker",
    shortDesc: "Pick unique random nums", longDesc: "Generate random numbers between any min and max with optional no-repeat mode.",
    metaDescription: "Pick random numbers within any range with support for multiple draws and unique no-duplicate results.",
    seoTitle: "Random Number Generator & Picker Free",
    seoKeywords: ["random number generator", "random number picker"],
    applicationCategory: "UtilitiesApplication", icon: "Dices",
  }),

  // ── 6. DEV & AI TOOLS (26) ─────────────────────────────────────────────────
  t({
    id: "llm-token-cost", slug: "llm-token-cost-calculator", category: "dev", suite: "dev-ai",
    name: "LLM Token & Cost Calc", h1: "LLM Token Counter & API Cost Calculator",
    shortDesc: "OpenAI, Claude & Gemini est.", longDesc: "Estimate prompt token counts and API input/output costs using editable pricing per 1M tokens.",
    metaDescription: "Estimate token counts and API costs for OpenAI, Claude, and Gemini prompts locally in your browser with editable per-1M-token pricing.",
    seoTitle: "LLM Token Counter & API Cost Calculator Free",
    seoKeywords: ["llm token counter", "openai token calculator", "claude gemini api cost calculator"],
    applicationCategory: "DeveloperApplication", icon: "Cpu", popular: true,
  }),
  t({
    id: "curl-to-code", slug: "curl-to-code-converter", category: "dev", suite: "dev-ai",
    name: "cURL to Code", h1: "cURL to Python, JS Fetch, Axios, Go & PHP",
    shortDesc: "Convert cURL to 5 langs", longDesc: "Paste any cURL command and convert it into JavaScript Fetch, Axios, Python requests, Go, or PHP code.",
    metaDescription: "Convert cURL commands into clean JS Fetch, Axios, Python requests, Go net/http, and PHP code instantly in your browser.",
    seoTitle: "cURL to Code Converter — Fetch, Axios, Python, Go & PHP",
    seoKeywords: ["curl to fetch", "curl to python requests", "curl converter online free"],
    applicationCategory: "DeveloperApplication", icon: "Terminal", popular: true,
  }),
  t({
    id: "json-to-ts-zod", slug: "json-to-typescript-zod", category: "dev", suite: "dev-ai",
    name: "JSON to TS & Zod", h1: "JSON to TypeScript Interface & Zod Schema",
    shortDesc: "Generate TS types & Zod", longDesc: "Convert any JSON payload into clean TypeScript interfaces or runtime Zod validation schemas instantly.",
    metaDescription: "Convert JSON to TypeScript interfaces and Zod schemas with email/URL inference locally in your browser.",
    seoTitle: "JSON to TypeScript & Zod Schema Generator Free",
    seoKeywords: ["json to typescript", "json to zod schema", "typescript interface generator"],
    applicationCategory: "DeveloperApplication", icon: "FileCode2",
  }),
  t({
    id: "json-to-go-pydantic", slug: "json-to-go-pydantic", category: "dev", suite: "dev-ai",
    name: "JSON to Go & Pydantic", h1: "JSON to Go Struct & Python Pydantic Model",
    shortDesc: "Go structs & BaseModels", longDesc: "Transform JSON payloads into typed Go structs with json tags or Python Pydantic BaseModel classes.",
    metaDescription: "Convert JSON into Go structs with json tags or Python Pydantic BaseModel definitions directly in your browser.",
    seoTitle: "JSON to Go Struct & Pydantic Model Converter Free",
    seoKeywords: ["json to go struct", "json to pydantic model", "python baseModel generator"],
    applicationCategory: "DeveloperApplication", icon: "Code2",
  }),
  t({
    id: "tailwind-css-converter", slug: "tailwind-to-css-converter", category: "dev", suite: "dev-ai",
    name: "Tailwind ↔ CSS", h1: "Tailwind CSS to Plain CSS Converter",
    shortDesc: "Convert classes ↔ CSS", longDesc: "Convert common Tailwind utility classes into plain CSS rules or map basic CSS declarations back to Tailwind.",
    metaDescription: "Convert Tailwind CSS utility classes to plain CSS declarations and reverse common CSS back to Tailwind classes in your browser.",
    seoTitle: "Tailwind CSS to Plain CSS Converter Online Free",
    seoKeywords: ["tailwind to css converter", "css to tailwind converter"],
    applicationCategory: "DeveloperApplication", icon: "Palette",
  }),
  t({
    id: "llm-prompt-formatter", slug: "llm-prompt-formatter", category: "dev", suite: "dev-ai",
    name: "LLM Prompt Formatter", h1: "Markdown & XML Prompt Formatter for LLMs",
    shortDesc: "Clean code prompts for AI", longDesc: "Wrap code files, roles, and tasks in clean Markdown or Claude-style XML tags with an estimated token count.",
    metaDescription: "Format code files, roles, and instructions into clean Markdown or XML prompts for ChatGPT, Claude, and Gemini with token estimates.",
    seoTitle: "LLM Prompt & Code Formatter — Markdown & XML Free",
    seoKeywords: ["llm prompt formatter", "xml prompt template claude", "code to prompt formatter"],
    applicationCategory: "DeveloperApplication", icon: "Sparkles",
  }),
  t({
    id: "json-diff", slug: "json-diff-checker", category: "dev", suite: "dev-data",
    name: "JSON Diff Checker", h1: "JSON Diff Checker — Compare Two JSONs",
    shortDesc: "Added, removed & changed", longDesc: "Compare two JSON objects structurally and spot added, removed, and modified keys with exact paths.",
    metaDescription: "Compare two JSON payloads side by side and highlight added, removed, and changed paths cleanly in your browser.",
    seoTitle: "JSON Diff Checker Online Free — Compare JSON Files",
    seoKeywords: ["json diff checker", "compare two json online", "json difference tool"],
    applicationCategory: "DeveloperApplication", icon: "GitCompareArrows",
  }),
  t({
    id: "jwt-decoder", slug: "jwt-decoder", category: "dev", suite: "dev-data",
    name: "JWT Decoder", h1: "JWT Token Decoder & Inspector Online",
    shortDesc: "Decode header & payload", longDesc: "Inspect JWT header, payload claims, and expiration timestamps locally with zero server upload.",
    metaDescription: "Decode JSON Web Token (JWT) headers, payloads, and expiry times directly in your browser without sending tokens to any server.",
    seoTitle: "JWT Decoder & Inspector Online Free — Client-Side",
    seoKeywords: ["jwt decoder online", "json web token inspector", "decode jwt payload"],
    applicationCategory: "DeveloperApplication", icon: "ShieldCheck",
  }),
  t({
    id: "xml-yaml-to-json", slug: "xml-yaml-to-json", category: "dev", suite: "dev-data",
    name: "XML / YAML to JSON", h1: "XML & YAML to JSON Converter",
    shortDesc: "XML ↔ JSON ↔ YAML", longDesc: "Convert XML to JSON using your browser's DOMParser, or convert between YAML and JSON cleanly.",
    metaDescription: "Convert XML to JSON, YAML to JSON, and JSON to YAML directly inside your browser with no file upload.",
    seoTitle: "XML & YAML to JSON Converter Online Free",
    seoKeywords: ["xml to json converter", "yaml to json", "json to yaml online"],
    applicationCategory: "DeveloperApplication", icon: "FileJson",
  }),
  t({
    id: "csv-to-json-sql", slug: "csv-to-json-sql", category: "dev", suite: "dev-data",
    name: "CSV to JSON & SQL", h1: "CSV to JSON & SQL INSERT Generator",
    shortDesc: "Convert CSV rows fast", longDesc: "Parse CSV rows into a formatted JSON array or ready-to-run SQL INSERT statements directly in your browser.",
    metaDescription: "Convert CSV spreadsheets into JSON arrays or SQL INSERT INTO queries locally in your browser with zero uploads.",
    seoTitle: "CSV to JSON & SQL Insert Converter Online Free",
    seoKeywords: ["csv to json converter", "csv to sql insert generator"],
    applicationCategory: "DeveloperApplication", icon: "Table2",
  }),
  t({
    id: "css-flex-grid-gen", slug: "css-flexbox-grid-generator", category: "dev", suite: "dev-web",
    name: "Flexbox & Grid Gen", h1: "CSS Flexbox & Grid Visual Generator",
    shortDesc: "Interactive layout CSS", longDesc: "Visually configure CSS Flexbox or Grid columns, alignment, and gap, then copy the clean CSS snippet.",
    metaDescription: "Build CSS Flexbox and CSS Grid layouts visually with live preview and one-click CSS copy right in your browser.",
    seoTitle: "CSS Flexbox & Grid Generator Online Free",
    seoKeywords: ["css flexbox generator", "css grid generator visual"],
    applicationCategory: "DeveloperApplication", icon: "LayoutGrid",
  }),
  t({
    id: "css-shadow-gradient-gen", slug: "css-box-shadow-gradient-generator", category: "dev", suite: "dev-web",
    name: "Shadow & Gradient Gen", h1: "CSS Box Shadow & Gradient Generator",
    shortDesc: "Live CSS visual builder", longDesc: "Tweak box-shadow offset, blur, and opacity or design two-color linear gradients with instant CSS copy.",
    metaDescription: "Generate smooth CSS box shadows and linear gradients with live sliders, color pickers, and one-click CSS copy.",
    seoTitle: "CSS Box Shadow & Gradient Generator Online Free",
    seoKeywords: ["css box shadow generator", "css gradient generator"],
    applicationCategory: "DeveloperApplication", icon: "Layers",
  }),
  t({
    id: "svg-to-jsx", slug: "svg-optimizer-to-jsx", category: "dev", suite: "dev-web",
    name: "SVG Optimizer & JSX", h1: "SVG Optimizer & React JSX Converter",
    shortDesc: "Minify SVG & React code", longDesc: "Strip SVG comments and metadata, view bytes saved, and convert attributes into clean React TSX/JSX.",
    metaDescription: "Optimize raw SVG markup and convert SVG icons into React JSX components with camelCase attributes in your browser.",
    seoTitle: "SVG Optimizer & SVG to JSX Converter Online Free",
    seoKeywords: ["svg to jsx converter", "svg optimizer online", "svg to react component"],
    applicationCategory: "DeveloperApplication", icon: "Shapes",
  }),
  t({
    id: "color-contrast-checker", slug: "color-converter-contrast-checker", category: "dev", suite: "dev-web",
    name: "Color & Contrast Check", h1: "Color Converter (HEX/RGB/HSL/OKLCH) & Contrast",
    shortDesc: "WCAG AA/AAA checker", longDesc: "Convert HEX colors into RGB, HSL, and OKLCH while verifying WCAG 2.1 contrast ratios for accessibility.",
    metaDescription: "Convert HEX to RGB, HSL, and OKLCH and check WCAG 2.1 AA/AAA color contrast ratios live in your browser.",
    seoTitle: "HEX RGB HSL OKLCH Color Converter & WCAG Contrast Checker",
    seoKeywords: ["color contrast checker wcag", "hex to oklch converter", "hex to rgb hsl"],
    applicationCategory: "DeveloperApplication", icon: "Contrast",
  }),
  t({
    id: "meta-og-generator", slug: "meta-tags-og-generator", category: "dev", suite: "dev-web",
    name: "Meta & OG Tag Gen", h1: "Meta Tags & Open Graph Preview Generator",
    shortDesc: "SERP preview & HTML", longDesc: "Preview how your title and description appear in search results and copy ready-to-paste Open Graph & Twitter tags.",
    metaDescription: "Generate SEO meta tags, Open Graph (OG) tags, and Twitter Card markup with a live Google search snippet preview.",
    seoTitle: "Meta Tags & Open Graph Generator Free — Live Preview",
    seoKeywords: ["meta tags generator", "open graph tag generator", "og preview generator"],
    applicationCategory: "DeveloperApplication", icon: "Globe",
  }),
  t({
    id: "html-entity-encoder", slug: "html-entity-encoder-decoder", category: "dev", suite: "dev-web",
    name: "HTML Entity Tool", h1: "HTML Entity Encoder & Decoder Online",
    shortDesc: "Escape & unescape HTML", longDesc: "Safely escape HTML characters like <, >, &, and quotes into entities or decode HTML entities back to text.",
    metaDescription: "Encode and decode HTML entities (&lt;, &gt;, &amp;, &quot;) safely inside your browser.",
    seoTitle: "HTML Entity Encoder & Decoder Online Free",
    seoKeywords: ["html entity encoder", "html escape unescape online"],
    applicationCategory: "DeveloperApplication", icon: "Code2",
  }),
  t({
    id: "cron-explainer", slug: "cron-expression-generator", category: "dev", suite: "dev-ops",
    name: "Cron Explainer", h1: "Cron Expression Generator & Explainer",
    shortDesc: "Presets & plain English", longDesc: "Pick common cron presets or inspect any 5-field cron schedule translated into clear human-readable text.",
    metaDescription: "Build and explain 5-field cron expressions in plain English with quick presets for daily, weekday, and interval jobs.",
    seoTitle: "Cron Expression Generator & Explainer Online Free",
    seoKeywords: ["cron expression generator", "cron explainer online"],
    applicationCategory: "DeveloperApplication", icon: "CalendarClock",
  }),
  t({
    id: "sql-formatter", slug: "sql-formatter", category: "dev", suite: "dev-ops",
    name: "SQL Formatter", h1: "SQL Formatter & Beautifier (MySQL / Postgres)",
    shortDesc: "Format & minify SQL", longDesc: "Turn messy single-line SQL queries into clean uppercase, indented SELECT/JOIN/WHERE blocks or minify them.",
    metaDescription: "Format, beautify, and minify SQL queries for MySQL and PostgreSQL right inside your browser.",
    seoTitle: "SQL Formatter & Beautifier Online Free",
    seoKeywords: ["sql formatter online", "sql beautifier free", "mysql postgres formatter"],
    applicationCategory: "DeveloperApplication", icon: "Database",
  }),
  t({
    id: "regex-tester", slug: "regex-tester", category: "dev", suite: "dev-ops",
    name: "Regex Tester", h1: "Regular Expression (Regex) Tester Online",
    shortDesc: "Live match check & flags", longDesc: "Test JavaScript regular expressions with flags (g, i, m, s, u) and view matched substrings instantly.",
    metaDescription: "Test and debug JavaScript regular expressions live with flags and instant match lists directly in your browser.",
    seoTitle: "Regex Tester Online Free — Live Pattern Debugger",
    seoKeywords: ["regex tester online", "regular expression debugger"],
    applicationCategory: "DeveloperApplication", icon: "Regex",
  }),
  t({
    id: "chmod-calculator", slug: "chmod-permissions-calculator", category: "dev", suite: "dev-ops",
    name: "Chmod Calculator", h1: "Linux Chmod Permissions Calculator",
    shortDesc: "755, 644 & rwx matrix", longDesc: "Toggle Owner, Group, and Others read/write/execute bits to get octal permissions, symbolic strings, and chmod commands.",
    metaDescription: "Interactive Linux chmod calculator converting checkboxes to octal (755, 644), symbolic (rwxr-xr-x), and ready chmod commands.",
    seoTitle: "Chmod Permissions Calculator — Linux 755 & 644 Free",
    seoKeywords: ["chmod calculator", "linux file permissions 755 644"],
    applicationCategory: "DeveloperApplication", icon: "Lock",
  }),
  t({
    id: "docker-gitignore-gen", slug: "dockerfile-gitignore-generator", category: "dev", suite: "dev-ops",
    name: "Dockerfile & .gitignore", h1: "Dockerfile & .gitignore Template Generator",
    shortDesc: "Next.js, Python, Go, Rust", longDesc: "Pick your stack (Next.js, Python, Go, Rust, Vite) to generate clean production Dockerfile and .gitignore templates.",
    metaDescription: "Generate clean Dockerfile and .gitignore templates for Next.js, Python/FastAPI, Go, Rust, and Vite apps instantly.",
    seoTitle: "Dockerfile & .gitignore Generator Online Free",
    seoKeywords: ["dockerfile generator", "gitignore generator", "nextjs dockerfile template"],
    applicationCategory: "DeveloperApplication", icon: "Container",
  }),
  t({
    id: "unix-timestamp", slug: "unix-timestamp-converter", category: "dev", suite: "dev-ops",
    name: "Unix Timestamp", h1: "Unix Timestamp to Date & Time Converter",
    shortDesc: "Epoch ↔ ISO / Local time", longDesc: "Watch the live current Unix epoch and convert seconds or milliseconds into ISO 8601 UTC and local time.",
    metaDescription: "Convert Unix timestamps (seconds or milliseconds) to UTC ISO 8601 and local dates with a live current epoch clock.",
    seoTitle: "Unix Timestamp Converter — Epoch to Date Free",
    seoKeywords: ["unix timestamp converter", "epoch time to date"],
    applicationCategory: "DeveloperApplication", icon: "Clock",
  }),
  t({
    id: "hash-generator", slug: "hash-generator", category: "dev", suite: "dev-ops",
    name: "Hash Generator", h1: "Hash Generator (MD5, SHA-1, SHA-256, SHA-512)",
    shortDesc: "Browser Web Crypto hashes", longDesc: "Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 digests simultaneously inside your browser.",
    metaDescription: "Generate MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes locally in your browser using Web Crypto with zero server upload.",
    seoTitle: "Hash Generator Online Free — MD5, SHA-1, SHA-256 & SHA-512",
    seoKeywords: ["sha256 hash generator", "md5 hash online", "sha512 generator"],
    applicationCategory: "DeveloperApplication", icon: "Fingerprint",
  }),
  t({
    id: "bcrypt-tool", slug: "bcrypt-hash-generator-verifier", category: "dev", suite: "dev-ops",
    name: "Bcrypt Hash & Verify", h1: "Bcrypt Password Hash Generator & Verifier",
    shortDesc: "Generate & check bcrypt", longDesc: "Create salted bcrypt hashes (cost rounds 6–12) and verify passwords against hashes locally with bcryptjs.",
    metaDescription: "Generate and verify salted bcrypt password hashes (6 to 12 cost rounds) completely client-side inside your browser.",
    seoTitle: "Bcrypt Hash Generator & Verifier Online Free",
    seoKeywords: ["bcrypt generator online", "bcrypt hash verifier"],
    applicationCategory: "DeveloperApplication", icon: "KeyRound",
  }),
  t({
    id: "ulid-nanoid-api-key", slug: "ulid-nanoid-api-key-generator", category: "dev", suite: "dev-ops",
    name: "ULID / NanoID / API Key", h1: "ULID, NanoID & Secure API Key Generator",
    shortDesc: "Bulk random IDs & keys", longDesc: "Generate sortable ULIDs, URL-safe NanoIDs, and prefixed hex API keys using Web Crypto inside your browser.",
    metaDescription: "Bulk generate Crockford Base32 ULIDs, NanoIDs, and prefixed random API keys using browser Web Crypto.",
    seoTitle: "ULID, NanoID & API Key Generator Online Free",
    seoKeywords: ["ulid generator", "nanoid generator", "random api key generator"],
    applicationCategory: "DeveloperApplication", icon: "KeyRound",
  }),
  t({
    id: "ssl-decoder", slug: "ssl-certificate-decoder", category: "dev", suite: "dev-ops",
    name: "SSL Cert Decoder", h1: "SSL / X.509 PEM Certificate Decoder",
    shortDesc: "Inspect public PEM certs", longDesc: "Paste a public PEM certificate to inspect Common Name, Organization, approximate validity dates, and hostnames locally.",
    metaDescription: "Decode public X.509 PEM SSL certificate metadata locally in your browser without uploading keys or certs.",
    seoTitle: "SSL Certificate Decoder Online Free — PEM Inspector",
    seoKeywords: ["ssl certificate decoder", "pem certificate viewer online"],
    applicationCategory: "DeveloperApplication", icon: "ShieldCheck",
  }),
];

export function getCategoryById(id: CategoryId): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
}
export function getCategoryHref(id: CategoryId): string {
  return `/tools/${id}`;
}
export function getToolByParams(category: string, slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.category === category && t.slug === slug);
}
export function getToolById(id: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === id);
}
export function getToolHref(tool: ToolDefinition): string {
  return `/tools/${tool.category}/${tool.slug}`;
}
export function getLiveTools(): ToolDefinition[] {
  return TOOLS;
}
export function getLiveToolsByCategory(id: CategoryId): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === id);
}
export function isCategoryIndexable(id: CategoryId): boolean {
  return getLiveToolsByCategory(id).length > 0;
}
export function getRelatedTools(tool: ToolDefinition, limit = 4): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, limit);
}

export const FAQS = [
  { q: "Are all tools free with no login?", a: "Yes. Every tool on iLove Free Tool is free with no account and no watermark." },
  { q: "Do my PDFs or text get uploaded?", a: "No. All 122 tools process your files and inputs directly inside your browser — nothing is uploaded to a server." },
  { q: "Can I use it on mobile?", a: "Yes. Every page is mobile-first and works cleanly on phones, tablets, and desktops." },
  { q: "Can I change currency and language?", a: "Yes. Click the flag button at the top to switch countries, currencies, and languages." },
];
