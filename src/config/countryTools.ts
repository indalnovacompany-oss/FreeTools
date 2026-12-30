export type CountrySlug =
  | "us"
  | "germany"
  | "spain"
  | "turkey"
  | "canada"
  | "australia"
  | "brazil"
  | "japan"
  | "south-korea";

export type CountryToolMode =
  | "formula"
  | "checklist"
  | "cpf"
  | "sat-superscore"
  | "yks-net"
  | "countdown";

export interface CountryMeta {
  slug: CountrySlug;
  code: string; // ISO flag code for CountryFlag
  name: string;
  currency: string;
  tagline: string;
  description: string;
}

export interface CountryToolInput {
  key: string;
  label: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
}

export interface CountryToolItem {
  id: string;
  country: CountrySlug;
  slug: string;
  name: string;
  shortDesc: string;
  description: string;
  mode: CountryToolMode;
  inputs?: CountryToolInput[];
  checklist?: string[];
  disclaimer: string;
  targetDate?: string; // for countdown mode
}

export const COUNTRIES: CountryMeta[] = [
  { slug: "us", code: "US", name: "United States", currency: "$", tagline: "FAFSA, SAT, AP, Tuition & Credits", description: "Free browser estimators for US high school and college students." },
  { slug: "germany", code: "DE", name: "Germany", currency: "€", tagline: "BAföG, NC, Abitur, ECTS & Scholarship", description: "Free planning tools for German school and university applicants." },
  { slug: "spain", code: "ES", name: "Spain", currency: "€", tagline: "Selectividad, Nota de Corte, Beca MEC", description: "Free student calculators and checklists for Spain's university system." },
  { slug: "turkey", code: "TR", name: "Turkey", currency: "₺", tagline: "YKS Net, OBP, KYK & Countdown", description: "Free YKS exam calculators, planners, and scholarship checklists." },
  { slug: "canada", code: "CA", name: "Canada", currency: "CA$", tagline: "OSAP, GPA, OUAC, RESP & Loans", description: "Free calculators for Canadian college and university students." },
  { slug: "australia", code: "AU", name: "Australia", currency: "A$", tagline: "ATAR, HSC, HECS-HELP, VET & CSP", description: "Free student fee, repayment, and ranking estimators for Australia." },
  { slug: "brazil", code: "BR", name: "Brazil", currency: "R$", tagline: "ENEM, SISU, FIES, ProUni & CPF", description: "Free Brazilian education calculators and real CPF check-digit validator." },
  { slug: "japan", code: "JP", name: "Japan", currency: "¥", tagline: "EJU, JLPT, Fees & Commuter Pass", description: "Free tools for Japanese university applicants and language learners." },
  { slug: "south-korea", code: "KR", name: "South Korea", currency: "₩", tagline: "CSAT, Naesin, TOPIK, KOSAF & Tuition", description: "Free Korean exam, grade, scholarship, and tuition estimators." },
];

const EST = "Unofficial estimate for planning only. Always confirm official rules, thresholds, and aid figures with the relevant government or university authority.";

export const COUNTRY_TOOLS: CountryToolItem[] = [
  // ── UNITED STATES (5) ─────────────────────────────────────────────────────
  {
    id: "us-fafsa-aid", country: "us", slug: "fafsa-aid-estimator", name: "FAFSA Aid Estimator",
    shortDesc: "Approx. federal Pell & SAI", description: "Rough planning estimate of Student Aid Index (SAI) and potential Pell Grant band from family income and household size.",
    mode: "formula",
    inputs: [
      { key: "income", label: "Annual Family Income ($)", defaultValue: 55000, min: 0, max: 300000, step: 1000 },
      { key: "household", label: "Household Size", defaultValue: 4, min: 1, max: 10 },
      { key: "coa", label: "Estimated Cost of Attendance ($)", defaultValue: 24000, min: 2000, max: 95000, step: 500 },
    ],
    disclaimer: EST,
  },
  {
    id: "us-sat-superscore", country: "us", slug: "sat-superscore-calculator", name: "SAT Superscore Calculator",
    shortDesc: "Best EBRW + Math across tries", description: "Combine your highest Evidence-Based Reading & Writing and highest Math score across up to 3 SAT attempts.",
    mode: "sat-superscore",
    disclaimer: "Some colleges accept SAT superscores while others require a single sitting. Verify each university's admissions policy.",
  },
  {
    id: "us-ap-gpa", country: "us", slug: "ap-gpa-credit-estimator", name: "AP GPA & Credit Estimator",
    shortDesc: "Weighted GPA & credit estimate", description: "Estimate weighted GPA boost and potential college credits from your AP exam score (1–5) and number of AP courses.",
    mode: "formula",
    inputs: [
      { key: "unweighted", label: "Unweighted GPA (0–4.0)", defaultValue: 3.6, min: 0, max: 4, step: 0.05 },
      { key: "apCount", label: "AP Courses Passed (score ≥ 3)", defaultValue: 4, min: 0, max: 20 },
      { key: "creditsPer", label: "Avg Credits per AP Exam", defaultValue: 3, min: 1, max: 6 },
    ],
    disclaimer: "AP credit policies vary widely by college and score threshold (often 3, 4, or 5).",
  },
  {
    id: "us-tuition", country: "us", slug: "state-tuition-calculator", name: "US State Tuition Calculator",
    shortDesc: "In-state vs out-of-state cost", description: "Compare 4-year total college cost between in-state and out-of-state tuition including housing and books.",
    mode: "formula",
    inputs: [
      { key: "inState", label: "In-State Tuition / Year ($)", defaultValue: 11200, min: 0, max: 70000, step: 200 },
      { key: "outState", label: "Out-of-State Tuition / Year ($)", defaultValue: 29500, min: 0, max: 85000, step: 200 },
      { key: "living", label: "Living & Books / Year ($)", defaultValue: 13500, min: 0, max: 40000, step: 200 },
    ],
    disclaimer: EST,
  },
  {
    id: "us-diploma-credits", country: "us", slug: "high-school-credit-checker", name: "High School Credit Checker",
    shortDesc: "Track graduation credits", description: "Check how many core credits you have completed toward a typical US high school graduation requirement.",
    mode: "formula",
    inputs: [
      { key: "completed", label: "Credits Completed", defaultValue: 17.5, min: 0, max: 40, step: 0.5 },
      { key: "required", label: "State Required Credits", defaultValue: 22, min: 12, max: 32, step: 0.5 },
      { key: "semestersLeft", label: "Semesters Remaining", defaultValue: 2, min: 1, max: 8 },
    ],
    disclaimer: "Credit minimums differ by US state and school district (commonly 18–26 credits).",
  },

  // ── GERMANY (5) ───────────────────────────────────────────────────────────
  {
    id: "de-bafoeg", country: "germany", slug: "bafoeg-calculator", name: "BAföG Calculator",
    shortDesc: "Monthly student support est.", description: "Quick planning estimate of monthly BAföG funding considering living status and parent income.",
    mode: "formula",
    inputs: [
      { key: "maxRate", label: "Base Rate (€/month, e.g. 992)", defaultValue: 992, min: 300, max: 1200, step: 10 },
      { key: "parentIncome", label: "Net Monthly Parent Income (€)", defaultValue: 3200, min: 0, max: 12000, step: 100 },
      { key: "allowance", label: "Tax-Free Allowance (€)", defaultValue: 2415, min: 0, max: 6000, step: 50 },
    ],
    disclaimer: EST,
  },
  {
    id: "de-nc", country: "germany", slug: "nc-grade-checker", name: "German NC Calculator",
    shortDesc: "Compare your grade vs NC", description: "Compare your German Abitur / equivalent grade (1.0 best – 4.0 pass) against a target Numerus Clausus (NC) cutoff.",
    mode: "formula",
    inputs: [
      { key: "yourGrade", label: "Your Grade (1.0 – 4.0)", defaultValue: 1.9, min: 1.0, max: 4.0, step: 0.1 },
      { key: "ncCutoff", label: "Course NC Cutoff (1.0 – 4.0)", defaultValue: 1.8, min: 1.0, max: 4.0, step: 0.1 },
      { key: "waitingSem", label: "Waiting Semesters (bonus check)", defaultValue: 1, min: 0, max: 12 },
    ],
    disclaimer: "NC cutoffs change every semester by applicant pool. Check Hochschulstart and your target university.",
  },
  {
    id: "de-abitur", country: "germany", slug: "abitur-grade-calculator", name: "Abitur Grade Calculator",
    shortDesc: "Points (300–900) to 1.0–4.0", description: "Convert total German Abitur points (max 900) into the standard 1.0–4.0 final Abiturnote.",
    mode: "formula",
    inputs: [
      { key: "points", label: "Total Abitur Points (300–900)", defaultValue: 685, min: 300, max: 900, step: 1 },
    ],
    disclaimer: "Uses the standard German KMK table approximation (17/3 − points/180, clamped to 1.0–4.0).",
  },
  {
    id: "de-ects", country: "germany", slug: "ects-credit-checker", name: "ECTS Credit Progress Checker",
    shortDesc: "Track Bachelor / Master ECTS", description: "Track remaining ECTS credits, completion percentage, and average load per remaining semester.",
    mode: "formula",
    inputs: [
      { key: "earned", label: "ECTS Earned", defaultValue: 120, min: 0, max: 300 },
      { key: "required", label: "Total ECTS Required (180/120)", defaultValue: 180, min: 60, max: 300 },
      { key: "semLeft", label: "Semesters Remaining", defaultValue: 2, min: 1, max: 8 },
    ],
    disclaimer: "Confirm thesis and elective rules directly in your Prüfungsordnung.",
  },
  {
    id: "de-deutschlandstipendium", country: "germany", slug: "deutschlandstipendium-checker", name: "Deutschlandstipendium Checker",
    shortDesc: "Scholarship checklist", description: "Self-check key eligibility criteria for Germany's €300/month Deutschlandstipendium merit scholarship.",
    mode: "checklist",
    checklist: [
      "Enrolled or admitted to a participating German university (Bachelor or Master)",
      "Strong academic grades (typically top tier of your cohort / Abitur / ECTS)",
      "Active volunteering, leadership, club work, or social engagement",
      "Able to provide motivation letter, CV, and transcripts on deadline",
      "Not simultaneously receiving an excluded double merit stipend",
    ],
    disclaimer: EST,
  },

  // ── SPAIN (5) ─────────────────────────────────────────────────────────────
  {
    id: "es-pau", country: "spain", slug: "pau-selectividad-calculator", name: "PAU / Selectividad Calculator",
    shortDesc: "Calculate final score / 14", description: "Compute your Spanish university admission score out of 14 from Bachillerato, general phase, and weighted specific subjects.",
    mode: "formula",
    inputs: [
      { key: "bach", label: "Bachillerato GPA (5–10)", defaultValue: 8.2, min: 5, max: 10, step: 0.05 },
      { key: "genPhase", label: "Fase General Score (4–10)", defaultValue: 7.8, min: 4, max: 10, step: 0.05 },
      { key: "spec1", label: "Specific Subject 1 (0–10)", defaultValue: 8.5, min: 0, max: 10, step: 0.05 },
      { key: "spec2", label: "Specific Subject 2 (0–10)", defaultValue: 7.5, min: 0, max: 10, step: 0.05 },
      { key: "w1", label: "Weight 1 (0.1 or 0.2)", defaultValue: 0.2, min: 0.1, max: 0.2, step: 0.1 },
      { key: "w2", label: "Weight 2 (0.1 or 0.2)", defaultValue: 0.2, min: 0.1, max: 0.2, step: 0.1 },
    ],
    disclaimer: "Formula: 0.6×Bachillerato + 0.4×FaseGeneral + w1×S1 + w2×S2 (max 14). Check your autonomous community weights.",
  },
  {
    id: "es-nota", country: "spain", slug: "nota-de-corte-checker", name: "Nota de Corte Checker",
    shortDesc: "Compare score vs cutoff", description: "Compare your PAU score (out of 14) against a degree program's previous-year Nota de Corte.",
    mode: "formula",
    inputs: [
      { key: "yourScore", label: "Your PAU Score (0–14)", defaultValue: 11.4, min: 0, max: 14, step: 0.01 },
      { key: "cutoff", label: "Last Year Nota de Corte (0–14)", defaultValue: 11.1, min: 0, max: 14, step: 0.01 },
    ],
    disclaimer: "Cutoff scores fluctuate each admission cycle based on demand and seats.",
  },
  {
    id: "es-beca-mec", country: "spain", slug: "beca-mec-eligibility-checker", name: "Beca MEC Eligibility Checker",
    shortDesc: "Scholarship checklist", description: "Quick self-check of common requirements for Spain's Beca MEC university grant.",
    mode: "checklist",
    checklist: [
      "Spanish citizen or eligible EU/legal resident",
      "Enrolled in an official recognized degree or vocational program",
      "Meeting minimum credits enrolled (full-time or eligible partial)",
      "Family income within Ministry threshold bands (umbral 1, 2, or 3)",
      "No prior degree of the same or higher official level",
    ],
    disclaimer: EST,
  },
  {
    id: "es-preenrol", country: "spain", slug: "pre-enrolment-score-calculator", name: "Pre-enrolment Score Calculator",
    shortDesc: "Safety/target buffer check", description: "Compare your score margin against your 1st, 2nd, and 3rd preference degree cutoffs.",
    mode: "formula",
    inputs: [
      { key: "score", label: "Your Score (0–14)", defaultValue: 10.8, min: 0, max: 14, step: 0.05 },
      { key: "pref1", label: "1st Choice Cutoff", defaultValue: 12.1, min: 5, max: 14, step: 0.05 },
      { key: "pref2", label: "2nd Choice Cutoff", defaultValue: 10.9, min: 5, max: 14, step: 0.05 },
      { key: "pref3", label: "3rd Choice Cutoff", defaultValue: 9.6, min: 5, max: 14, step: 0.05 },
    ],
    disclaimer: EST,
  },
  {
    id: "es-matricula", country: "spain", slug: "matricula-fee-calculator", name: "Matrícula Fee Calculator",
    shortDesc: "Estimate enrolment tuition", description: "Estimate annual Spanish public university matrícula cost from credits enrolled and €/credit price.",
    mode: "formula",
    inputs: [
      { key: "credits", label: "Credits Enrolled (ECTS)", defaultValue: 60, min: 6, max: 90 },
      { key: "perCredit", label: "Price per Credit (€)", defaultValue: 16.5, min: 8, max: 80, step: 0.5 },
      { key: "adminFee", label: "Admin / Insurance Fees (€)", defaultValue: 55, min: 0, max: 300 },
    ],
    disclaimer: "Public credit fees differ by autonomous community and enrollment attempt (1ª, 2ª, 3ª matrícula).",
  },

  // ── TURKEY (5) ────────────────────────────────────────────────────────────
  {
    id: "tr-yks-net", country: "turkey", slug: "yks-tyt-ayt-net-calculator", name: "YKS TYT-AYT Net Calculator",
    shortDesc: "Correct − Wrong ÷ 4", description: "Calculate exact YKS net scores for TYT & AYT sections using the official 4-wrong-cancels-1-right rule.",
    mode: "yks-net",
    disclaimer: "Uses Net = Correct − (Wrong ÷ 4). Official ÖSYM weighted placement score also depends on yearly standard deviations and OBP.",
  },
  {
    id: "tr-yks-match", country: "turkey", slug: "yks-preference-matcher", name: "YKS Preference Matcher",
    shortDesc: "Target rank band checker", description: "Check whether your estimated YKS rank sits comfortably above, near, or below a target program's rank.",
    mode: "formula",
    inputs: [
      { key: "yourRank", label: "Your Estimated Rank", defaultValue: 48000, min: 1, max: 3000000, step: 500 },
      { key: "targetRank", label: "Program Last-Year Rank", defaultValue: 52000, min: 1, max: 3000000, step: 500 },
    ],
    disclaimer: "Always verify official YÖK Atlas placement rankings during tercih season.",
  },
  {
    id: "tr-obp", country: "turkey", slug: "obp-score-calculator", name: "OBP Score Calculator",
    shortDesc: "Diploma score → placement add", description: "Convert high-school diploma grade (50–100) into OBP (250–500) and added YKS placement points (+30 to +60).",
    mode: "formula",
    inputs: [
      { key: "diploma", label: "High School Diploma Grade (50–100)", defaultValue: 86, min: 50, max: 100, step: 0.5 },
    ],
    disclaimer: "Standard formula: OBP = Diploma × 5; Placement Addition = OBP × 0.12 (0.06 if previously placed).",
  },
  {
    id: "tr-kyk", country: "turkey", slug: "kyk-scholarship-checker", name: "KYK Scholarship Checker",
    shortDesc: "GSB/KYK burs checklist", description: "Self-check core eligibility requirements for Turkey's KYK student burs or learning loan.",
    mode: "checklist",
    checklist: [
      "Turkish citizen enrolled in an associate, bachelor's, or graduate program",
      "First-time applicant within the standard program duration",
      "Meeting academic continuation criteria (if re-evaluating)",
      "Prepared e-Devlet income and household documents",
      "No simultaneous incompatible public scholarship",
    ],
    disclaimer: EST,
  },
  {
    id: "tr-yks-countdown", country: "turkey", slug: "yks-countdown-planner", name: "YKS Countdown & Study Planner",
    shortDesc: "Live countdown & daily goal", description: "Live days countdown to the next June YKS exam window with a simple daily study-target planner.",
    mode: "countdown",
    targetDate: "2027-06-19",
    disclaimer: "Date shown is an estimated mid-June YKS target — confirm official dates on ÖSYM's calendar.",
  },

  // ── CANADA (5) ────────────────────────────────────────────────────────────
  {
    id: "ca-osap", country: "canada", slug: "osap-funding-estimator", name: "OSAP Funding Estimator",
    shortDesc: "Ontario aid estimate", description: "Rough planning estimate of Ontario student funding gap from tuition, living costs, and household income.",
    mode: "formula",
    inputs: [
      { key: "tuition", label: "Annual Tuition & Fees (CA$)", defaultValue: 7500, min: 0, max: 60000, step: 250 },
      { key: "living", label: "Living Costs / Year (CA$)", defaultValue: 11000, min: 0, max: 35000, step: 250 },
      { key: "income", label: "Parent / Family Income (CA$)", defaultValue: 65000, min: 0, max: 250000, step: 1000 },
    ],
    disclaimer: EST,
  },
  {
    id: "ca-gpa", country: "canada", slug: "canadian-gpa-converter", name: "Canadian GPA to % Converter",
    shortDesc: "4.0 / 4.33 scale to %", description: "Convert Canadian 4.0 or 4.33 GPA values into rough percentage equivalents.",
    mode: "formula",
    inputs: [
      { key: "gpa", label: "Your GPA", defaultValue: 3.5, min: 0, max: 4.33, step: 0.01 },
      { key: "scale", label: "Scale (4.0 or 4.33)", defaultValue: 4.0, min: 4.0, max: 4.33, step: 0.33 },
    ],
    disclaimer: "Canadian universities publish distinct letter-to-percent tables (e.g. UofT, UBC, McGill). Verify officially.",
  },
  {
    id: "ca-ouac", country: "canada", slug: "ouac-admission-average", name: "OUAC Admission Average",
    shortDesc: "Top 6 Grade 12 average", description: "Calculate your Ontario top-6 Grade 12 U/M course average for OUAC university applications.",
    mode: "formula",
    inputs: [
      { key: "c1", label: "Course 1 (%)", defaultValue: 88, min: 0, max: 100 },
      { key: "c2", label: "Course 2 (%)", defaultValue: 85, min: 0, max: 100 },
      { key: "c3", label: "Course 3 (%)", defaultValue: 91, min: 0, max: 100 },
      { key: "c4", label: "Course 4 (%)", defaultValue: 84, min: 0, max: 100 },
      { key: "c5", label: "Course 5 (%)", defaultValue: 89, min: 0, max: 100 },
      { key: "c6", label: "Course 6 (%)", defaultValue: 87, min: 0, max: 100 },
    ],
    disclaimer: "Confirm required prerequisite courses for your exact Ontario program.",
  },
  {
    id: "ca-resp", country: "canada", slug: "resp-savings-calculator", name: "RESP Savings Calculator",
    shortDesc: "20% CESG grant + growth", description: "Project Registered Education Savings Plan (RESP) balance including the 20% CESG federal grant (up to CA$500/yr).",
    mode: "formula",
    inputs: [
      { key: "annualContrib", label: "Annual Contribution (CA$)", defaultValue: 2500, min: 100, max: 10000, step: 100 },
      { key: "years", label: "Years Until University", defaultValue: 12, min: 1, max: 18 },
      { key: "returnPct", label: "Expected Annual Return (%)", defaultValue: 5.5, min: 1, max: 10, step: 0.25 },
    ],
    disclaimer: "Lifetime CESG limit is CA$7,200 per beneficiary. Verify current Canada.ca rules.",
  },
  {
    id: "ca-loan", country: "canada", slug: "student-loan-repayment-calculator", name: "Student Loan Repayment",
    shortDesc: "Monthly Canadian repayment", description: "Estimate monthly payment and total interest on a Canadian student loan.",
    mode: "formula",
    inputs: [
      { key: "balance", label: "Loan Balance (CA$)", defaultValue: 24000, min: 1000, max: 120000, step: 500 },
      { key: "rate", label: "Annual Interest Rate (%)", defaultValue: 3.5, min: 0, max: 12, step: 0.25 },
      { key: "years", label: "Repayment Years", defaultValue: 10, min: 1, max: 15 },
    ],
    disclaimer: "Federal Canada Student Loans are currently 0% interest; provincial portions may still carry interest.",
  },

  // ── AUSTRALIA (5) ─────────────────────────────────────────────────────────
  {
    id: "au-atar", country: "australia", slug: "atar-calculator", name: "ATAR Calculator",
    shortDesc: "Estimate rank (0–99.95)", description: "Rough ATAR band estimate from your average scaled HSC/VCE subject score.",
    mode: "formula",
    inputs: [
      { key: "avgScaled", label: "Average Scaled Score (0–100)", defaultValue: 78, min: 20, max: 100, step: 0.5 },
    ],
    disclaimer: "Actual ATAR depends on annual state-wide cohort scaling by UAC/VTAC/QTAC/TISC/SATAC.",
  },
  {
    id: "au-hsc", country: "australia", slug: "hsc-scaling-calculator", name: "HSC Scaling Calculator",
    shortDesc: "Estimate scaled mark", description: "See how a subject's scaling factor adjusts your raw HSC exam mark for ATAR aggregate planning.",
    mode: "formula",
    inputs: [
      { key: "examMark", label: "HSC Assessment/Exam Mark", defaultValue: 82, min: 0, max: 100 },
      { key: "scalingFactor", label: "Approx. Scaling Factor (0.7–1.2)", defaultValue: 1.04, min: 0.7, max: 1.2, step: 0.02 },
    ],
    disclaimer: "Indicative only — UAC recalculates scaling every year.",
  },
  {
    id: "au-hecs", country: "australia", slug: "hecs-help-repayment-calculator", name: "HECS-HELP Repayment Calculator",
    shortDesc: "Annual repayment by income", description: "Estimate compulsory annual HECS-HELP repayment from your taxable income and remaining balance.",
    mode: "formula",
    inputs: [
      { key: "income", label: "Annual Repayment Income (A$)", defaultValue: 78000, min: 0, max: 250000, step: 1000 },
      { key: "debt", label: "Current HECS-HELP Balance (A$)", defaultValue: 32000, min: 0, max: 150000, step: 500 },
    ],
    disclaimer: "Uses simplified progressive threshold bands; verify current ATO rates each financial year.",
  },
  {
    id: "au-vet", country: "australia", slug: "vet-student-loan-checker", name: "VET Student Loan Checker",
    shortDesc: "Vocational loan checklist", description: "Quick self-check of core criteria for an Australian VET Student Loan.",
    mode: "checklist",
    checklist: [
      "Australian citizen, eligible NZ Special Category Visa, or permanent humanitarian visa",
      "Enrolled in an approved Diploma or higher VET course with an approved provider",
      "Have a valid Unique Student Identifier (USI) and Tax File Number (TFN)",
      "Below your lifetime HELP borrowing limit",
      "Academic suitability assessed (Year 12 certificate or approved test)",
    ],
    disclaimer: EST,
  },
  {
    id: "au-csp", country: "australia", slug: "csp-fee-calculator", name: "Australian CSP Fee Calculator",
    shortDesc: "Student contribution est.", description: "Estimate annual Commonwealth Supported Place (CSP) student contribution across funding bands.",
    mode: "formula",
    inputs: [
      { key: "eftsl", label: "Annual Load (EFTSL, 1.0 = full-time)", defaultValue: 1.0, min: 0.125, max: 1.5, step: 0.125 },
      { key: "bandRate", label: "Annual Band Rate (A$ — e.g. 4627 / 9314 / 16992)", defaultValue: 9314, min: 4000, max: 20000, step: 100 },
    ],
    disclaimer: "Student contribution bands adjust annually via StudyAssist.gov.au.",
  },

  // ── BRAZIL (5) ────────────────────────────────────────────────────────────
  {
    id: "br-enem", country: "brazil", slug: "enem-score-calculator", name: "ENEM Score Calculator",
    shortDesc: "Weighted 5-area average", description: "Compute your weighted ENEM final average from all 4 objective exams plus Redação (Essay).",
    mode: "formula",
    inputs: [
      { key: "lc", label: "Linguagens (0–1000)", defaultValue: 640, min: 0, max: 1000 },
      { key: "ch", label: "Ciências Humanas (0–1000)", defaultValue: 670, min: 0, max: 1000 },
      { key: "cn", label: "Ciências da Natureza (0–1000)", defaultValue: 620, min: 0, max: 1000 },
      { key: "mt", label: "Matemática (0–1000)", defaultValue: 730, min: 0, max: 1000 },
      { key: "red", label: "Redação (0–1000)", defaultValue: 820, min: 0, max: 1000 },
    ],
    disclaimer: "Simple arithmetic average shown. Universities apply distinct weights per course on SISU.",
  },
  {
    id: "br-sisu", country: "brazil", slug: "sisu-admission-simulator", name: "SISU Admission Simulator",
    shortDesc: "Score vs Nota de Corte", description: "Compare your ENEM weighted average directly against a target SISU course cutoff score.",
    mode: "formula",
    inputs: [
      { key: "yourScore", label: "Your ENEM Average", defaultValue: 712, min: 0, max: 1000 },
      { key: "cutoff", label: "Target Course Cutoff", defaultValue: 700, min: 0, max: 1000 },
    ],
    disclaimer: EST,
  },
  {
    id: "br-fies", country: "brazil", slug: "fies-financing-calculator", name: "FIES Financing Calculator",
    shortDesc: "Estimate student financing", description: "Estimate monthly post-graduation FIES payments based on financed total, rate, and term.",
    mode: "formula",
    inputs: [
      { key: "total", label: "Total Financed (R$)", defaultValue: 60000, min: 5000, max: 400000, step: 1000 },
      { key: "rate", label: "Annual Rate (%)", defaultValue: 0, min: 0, max: 12, step: 0.5 },
      { key: "years", label: "Repayment Years", defaultValue: 14, min: 1, max: 20 },
    ],
    disclaimer: EST,
  },
  {
    id: "br-prouni", country: "brazil", slug: "prouni-eligibility-checker", name: "ProUni Eligibility Checker",
    shortDesc: "50% / 100% scholarship check", description: "Self-check key requirements for Brazil's ProUni full (100%) or partial (50%) private university scholarships.",
    mode: "checklist",
    checklist: [
      "Took the latest ENEM with ≥ 450 average and Redação > 0",
      "No previously completed higher education degree",
      "Meets per-capita family income cap (≤ 1.5 min wages for 100%, ≤ 3 for 50%)",
      "High school pathway matches ProUni criteria (public school or full scholarship)",
    ],
    disclaimer: EST,
  },
  {
    id: "br-cpf", country: "brazil", slug: "cpf-validator", name: "Brazilian CPF Validator",
    shortDesc: "Check format & check digits", description: "Validate any 11-digit Brazilian CPF number instantly using the official modulo-11 check-digit algorithm.",
    mode: "cpf",
    disclaimer: "Validates mathematical format & check digits only — does NOT verify identity or Receita Federal registration.",
  },

  // ── JAPAN (5) ─────────────────────────────────────────────────────────────
  {
    id: "jp-eju", country: "japan", slug: "eju-score-calculator", name: "EJU Score Calculator",
    shortDesc: "Total EJU (out of 850)", description: "Sum your EJU Japanese (450 max with writing), Science/Japan & World (200 max), and Math (200 max).",
    mode: "formula",
    inputs: [
      { key: "jp", label: "Japanese (Reading+Listening, 0–400)", defaultValue: 310, min: 0, max: 400 },
      { key: "writing", label: "Writing (0–50)", defaultValue: 40, min: 0, max: 50 },
      { key: "sci", label: "Science / Japan & World (0–200)", defaultValue: 155, min: 0, max: 200 },
      { key: "math", label: "Mathematics (0–200)", defaultValue: 160, min: 0, max: 200 },
    ],
    disclaimer: "Universities evaluate each section separately rather than total sum only.",
  },
  {
    id: "jp-jlpt", country: "japan", slug: "jlpt-study-level-checker", name: "JLPT Study Level Checker",
    shortDesc: "N5 to N1 readiness tracker", description: "Self-check study readiness milestones toward JLPT N5–N1 kanji, vocabulary, grammar, and listening targets.",
    mode: "checklist",
    checklist: [
      "Mastered Hiragana & Katakana comfortably at reading speed",
      "Completed target kanji & vocabulary deck for your chosen level",
      "Finished core grammar patterns and reading comprehension drills",
      "Practiced timed listening audio sections (Chokai)",
      "Completed at least 2 full timed mock exams above pass mark",
    ],
    disclaimer: EST,
  },
  {
    id: "jp-fee", country: "japan", slug: "japan-university-fee-calculator", name: "Japan University Fee Calculator",
    shortDesc: "Year-1 admission + tuition", description: "Estimate total first-year cost including admission fee (nyugakukin), annual tuition, and facility fees.",
    mode: "formula",
    inputs: [
      { key: "admission", label: "Admission Fee (¥)", defaultValue: 282000, min: 0, max: 500000, step: 1000 },
      { key: "tuition", label: "Annual Tuition (¥)", defaultValue: 535800, min: 0, max: 2500000, step: 5000 },
      { key: "facility", label: "Facility / Lab Fees (¥)", defaultValue: 120000, min: 0, max: 600000, step: 5000 },
    ],
    disclaimer: "Default figures reflect standard Japanese national university baselines; private universities vary widely.",
  },
  {
    id: "jp-scholarship", country: "japan", slug: "japan-scholarship-checker", name: "Japan Scholarship Checker",
    shortDesc: "MEXT / JASSO checklist", description: "Quick self-check for common eligibility documents for Japanese university scholarships.",
    mode: "checklist",
    checklist: [
      "Accepted or applying to an accredited Japanese university program",
      "Strong academic transcript (GPA typically ≥ 2.3/3.0 on JASSO scale)",
      "Valid student visa pathway (College Student residence status)",
      "Japanese (JLPT) or English (IELTS/TOEFL) proof matching program",
      "Prepared study plan and recommendation letters before deadline",
    ],
    disclaimer: EST,
  },
  {
    id: "jp-commuter", country: "japan", slug: "student-commuter-pass-calculator", name: "Student Commuter Pass Calculator",
    shortDesc: "Save vs single train tickets", description: "Compare monthly student commuter pass (tsugaku teikiken) savings against paying single round-trip fares.",
    mode: "formula",
    inputs: [
      { key: "singleFare", label: "One-Way Ticket Fare (¥)", defaultValue: 260, min: 100, max: 2000, step: 10 },
      { key: "daysPerMonth", label: "School Days / Month", defaultValue: 20, min: 1, max: 30 },
      { key: "passCost", label: "1-Month Student Pass (¥)", defaultValue: 5800, min: 500, max: 40000, step: 100 },
    ],
    disclaimer: "Check exact station-to-station student pass pricing with JR, Tokyo Metro, or your local railway.",
  },

  // ── SOUTH KOREA (5) ───────────────────────────────────────────────────────
  {
    id: "kr-csat", country: "south-korea", slug: "csat-suneung-score-calculator", name: "CSAT (Suneung) Score Calculator",
    shortDesc: "Average percentile & grade", description: "Calculate your average percentile and average grade (1–9) across Korean, Math, and Inquiry sections.",
    mode: "formula",
    inputs: [
      { key: "kor", label: "Korean Percentile (0–100)", defaultValue: 88, min: 0, max: 100 },
      { key: "math", label: "Math Percentile (0–100)", defaultValue: 91, min: 0, max: 100 },
      { key: "inq1", label: "Inquiry 1 Percentile (0–100)", defaultValue: 85, min: 0, max: 100 },
      { key: "inq2", label: "Inquiry 2 Percentile (0–100)", defaultValue: 84, min: 0, max: 100 },
    ],
    disclaimer: "Universities compute distinct weighted conversions from official KICE standard scores and percentiles.",
  },
  {
    id: "kr-naesin", country: "south-korea", slug: "naesin-grade-calculator", name: "Naesin (내신) Grade Calculator",
    shortDesc: "Weighted school grade (1–9)", description: "Compute your credit-weighted Naesin grade average (1.0 best – 9.0 lowest) from sample subject groups.",
    mode: "formula",
    inputs: [
      { key: "g1", label: "Core Group 1 Grade (1–9)", defaultValue: 2.0, min: 1, max: 9, step: 0.1 },
      { key: "g2", label: "Core Group 2 Grade (1–9)", defaultValue: 1.8, min: 1, max: 9, step: 0.1 },
      { key: "g3", label: "Core Group 3 Grade (1–9)", defaultValue: 2.3, min: 1, max: 9, step: 0.1 },
      { key: "g4", label: "Core Group 4 Grade (1–9)", defaultValue: 2.1, min: 1, max: 9, step: 0.1 },
    ],
    disclaimer: "Actual Susi evaluations weight by exact unit credits (단위수) per semester.",
  },
  {
    id: "kr-topik", country: "south-korea", slug: "topik-level-checker", name: "TOPIK Level Checker",
    shortDesc: "Score → Level 1 to 6", description: "Convert your TOPIK I (max 200) or TOPIK II (max 300) exam score to the official proficiency level.",
    mode: "formula",
    inputs: [
      { key: "examType", label: "Exam (1 = TOPIK I, 2 = TOPIK II)", defaultValue: 2, min: 1, max: 2 },
      { key: "score", label: "Total Score (I: 0–200, II: 0–300)", defaultValue: 196, min: 0, max: 300 },
    ],
    disclaimer: "TOPIK I: L1 ≥ 80, L2 ≥ 140. TOPIK II: L3 ≥ 120, L4 ≥ 150, L5 ≥ 190, L6 ≥ 230.",
  },
  {
    id: "kr-kosaf", country: "south-korea", slug: "kosaf-scholarship-checker", name: "KOSAF Scholarship Checker",
    shortDesc: "National scholarship check", description: "Self-check core eligibility requirements for Korea's National Scholarship (국가장학금).",
    mode: "checklist",
    checklist: [
      "Korean national enrolled at an eligible domestic university",
      "Household income bracket verified within Type I eligibility (0–9th bracket)",
      "Completed ≥ 12 credits in the previous semester (continuing students)",
      "GPA met minimum B0 (80/100) threshold or eligible waiver",
      "Submitted application before the semester KOSAF deadline",
    ],
    disclaimer: EST,
  },
  {
    id: "kr-tuition", country: "south-korea", slug: "korean-tuition-calculator", name: "Korean University Tuition",
    shortDesc: "Annual fee − scholarship", description: "Estimate net annual South Korean university tuition after subtracting scholarships and adding living costs.",
    mode: "formula",
    inputs: [
      { key: "perSem", label: "Tuition per Semester (₩)", defaultValue: 3800000, min: 500000, max: 10000000, step: 100000 },
      { key: "scholarship", label: "Scholarship / Year (₩)", defaultValue: 2000000, min: 0, max: 15000000, step: 100000 },
      { key: "living", label: "Dorm / Living / Year (₩)", defaultValue: 6000000, min: 0, max: 20000000, step: 200000 },
    ],
    disclaimer: EST,
  },
];

export function getCountryBySlug(slug: string): CountryMeta | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}
export function getToolsByCountry(slug: CountrySlug): CountryToolItem[] {
  return COUNTRY_TOOLS.filter((t) => t.country === slug);
}
export function getCountryToolByParams(country: string, slug: string): CountryToolItem | undefined {
  return COUNTRY_TOOLS.find((t) => t.country === country && t.slug === slug);
}
export function getCountryToolHref(tool: CountryToolItem): string {
  return `/country/${tool.country}/${tool.slug}`;
}
