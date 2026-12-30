export interface CountryToolFaq {
  q: string;
  a: string;
}

export interface CountryToolSeoEntry {
  overview: string;
  howToUse: string[];
  tips: string;
  faqs: CountryToolFaq[];
}

/**
 * Unique, country-specific editorial guides and FAQs for all 45 country tools.
 * No fabricated statutory rates or official endorsement claims — planning estimates only.
 */
export const COUNTRY_TOOL_SEO_CONTENT: Record<string, CountryToolSeoEntry> = {
  // ── UNITED STATES (5) ─────────────────────────────────────────────────────
  "us-fafsa-aid": {
    overview:
      "The FAFSA Aid Estimator gives US college applicants and families an early planning snapshot of potential federal aid need based on annual income, household size, and estimated Cost of Attendance (COA). It uses simplified directional bands rather than the full Department of Education Student Aid Index (SAI) formula.",
    howToUse: [
      "Enter your household's approximate annual pre-tax income.",
      "Set your household size, including dependents claimed for tax purposes.",
      "Enter your target college's estimated annual Cost of Attendance (tuition, housing, meals, and books).",
    ],
    tips: "Always complete the official FAFSA form at studentaid.gov as soon as it opens for your cycle, because some state grants and campus aid pools are distributed on a first-come, first-served basis.",
    faqs: [
      { q: "Does this replace the official Federal Student Aid Estimator?", a: "No. This is a quick browser estimate for early budgeting; use the official estimator on studentaid.gov for your real Student Aid Index." },
      { q: "What counts in Cost of Attendance (COA)?", a: "COA typically combines tuition and mandatory fees, housing and food, books and supplies, transportation, and modest personal expenses." },
      { q: "Are my income numbers saved or sent anywhere?", a: "No. All numbers stay strictly inside your browser tab and clear when you close the page." },
    ],
  },
  "us-sat-superscore": {
    overview:
      "Many US colleges accept an SAT superscore, which combines your highest Reading & Writing section score with your highest Math section score across multiple test sittings. This calculator finds your best section pair and total superscore up to 1600 instantly.",
    howToUse: [
      "Enter your Evidence-Based Reading & Writing (200–800) and Math (200–800) scores from Attempt 1.",
      "Add your section scores from Attempt 2 (and Attempt 3 if applicable).",
      "Read your combined superscore and see how many points it improves over your highest single sitting.",
    ],
    tips: "Check each university's admissions policy before submitting: some schools automatically superscore all reported SAT dates, while a few require your single highest sitting instead.",
    faqs: [
      { q: "Can an SAT superscore exceed 1600?", a: "No. Both Reading & Writing and Math are capped at 800, so the maximum possible superscore is 1600." },
      { q: "Do I have to report all SAT dates when superscoring?", a: "Policies vary by college; some allow Score Choice while others request your full testing history." },
      { q: "Is superscoring different from averaging attempts?", a: "Yes. Superscoring takes only your highest score in each section rather than averaging your attempts." },
    ],
  },
  "us-ap-gpa": {
    overview:
      "Advanced Placement (AP) courses can boost weighted high school GPA and potentially earn college credits or course placement. This estimator helps students preview how their AP exam scores and class load translate into approximate weighted GPA value and potential credit savings.",
    howToUse: [
      "Enter your unweighted base GPA or course average.",
      "Set the number of AP courses you completed and typical qualifying exam scores.",
      "Review your estimated weighted GPA range and approximate college credit potential.",
    ],
    tips: "Colleges set their own AP credit policies: selective institutions may require a score of 4 or 5 for credit, whereas many public state universities grant credit starting at a score of 3.",
    faqs: [
      { q: "Do colleges recalculate high school GPAs?", a: "Yes. Many universities remove non-academic courses or apply their own weighting rules for AP and honors classes." },
      { q: "Does every AP score of 3 guarantee college credit?", a: "No. Credit eligibility depends on the specific university and major; verify your school's AP credit chart." },
      { q: "Is this AP estimate saved to an account?", a: "No. It runs purely in your browser with no sign-up or tracking." },
    ],
  },
  "us-tuition": {
    overview:
      "Public universities in the United States charge different tuition rates for in-state residents versus out-of-state students, which can dramatically affect four-year costs. Use this calculator to compare total tuition and living costs across a degree timeline.",
    howToUse: [
      "Enter approximate annual in-state and out-of-state tuition figures from the college's website.",
      "Add estimated yearly housing, meal, and fee expenses.",
      "Adjust the program length (typically 4 years) to compare the total out-of-pocket gap.",
    ],
    tips: "Look into regional reciprocity programs (such as WUE, Academic Common Market, or Midwest Student Exchange) — some out-of-state students qualify for reduced tuition bands.",
    faqs: [
      { q: "How much can residency affect four-year costs?", a: "At many public flagships, out-of-state tuition is two to three times higher than in-state tuition before scholarships." },
      { q: "Do private US universities charge out-of-state tuition?", a: "No. Private colleges generally charge the same sticker tuition regardless of which state you live in." },
      { q: "Should I subtract merit aid when comparing?", a: "Yes. Always compare net price (sticker cost minus confirmed grants and scholarships), not just listed tuition." },
    ],
  },
  "us-diploma-credits": {
    overview:
      "Most US high schools require a set number of credits in English, math, science, social studies, and electives to graduate. This checker helps students and parents quickly compare completed credits against typical graduation milestones.",
    howToUse: [
      "Enter the total credits required for graduation by your school district.",
      "Add the credits you have already earned and the credits currently in progress.",
      "Check how many remaining credits you need to schedule before senior year finishes.",
    ],
    tips: "College-bound students should also check state university admission requirements (like world language years or lab sciences), which are sometimes stricter than minimum high school diploma rules.",
    faqs: [
      { q: "Are graduation credit totals the same in every US state?", a: "No. Requirements are set by state departments of education and local school districts, commonly ranging between 20 and 26 credits." },
      { q: "Does a semester course count as 0.5 or 1 credit?", a: "In most standard high schools, a half-year semester class equals 0.5 credit and a full-year class equals 1.0 credit." },
      { q: "Should I confirm my plan with a school counselor?", a: "Yes. Always verify required subject areas and senior-year pacing with your guidance counselor." },
    ],
  },

  // ── GERMANY (5) ───────────────────────────────────────────────────────────
  "de-bafoeg": {
    overview:
      "BAföG is Germany's primary federal student financial support program combining a grant and an interest-free loan share. This calculator provides an approximate monthly planning figure based on your living situation and family income inputs.",
    howToUse: [
      "Enter your monthly living/cost baseline or parental income estimate.",
      "Adjust applicable allowances and part-time earnings inputs.",
      "View an approximate monthly BAföG planning amount.",
    ],
    tips: "Submit your official application via BAföG Digital or your local Studierendenwerk early — processing can take several weeks at the start of a winter semester.",
    faqs: [
      { q: "Is this an official BAföG decision?", a: "No. Only your local Amt für Ausbildungsförderung / Studierendenwerk calculates legally binding entitlements." },
      { q: "Does BAföG have to be repaid in full?", a: "Standard student BAföG is typically half grant and half interest-free loan, subject to statutory repayment caps." },
      { q: "Can international students ever qualify?", a: "Some EU citizens and non-EU residents with specific long-term residence permits may qualify; check official BAföG rules." },
    ],
  },
  "de-nc": {
    overview:
      "German universities restrict admission to popular degree programs using a Numerus Clausus (NC), measured on the 1.0 (best) to 4.0 (pass) grading scale. This tool helps you compare your Abitur or converted grade against a target program's historical NC cutoff.",
    howToUse: [
      "Enter your Abitur grade (or converted German-scale grade between 1.0 and 4.0).",
      "Enter the target program's previous semester NC cutoff.",
      "See immediately whether your grade sits comfortably below, near, or above the cutoff.",
    ],
    tips: "Remember that lower numbers mean better grades in Germany (1.3 is stronger than 1.8). Cutoffs fluctuate every semester depending on applicant demand and available seats.",
    faqs: [
      { q: "Does a lower NC number mean a harder program?", a: "Yes. An NC of 1.2 is much more selective than an NC of 2.6 because 1.0 is the highest possible grade." },
      { q: "What if a program is marked 'NC-frei'?", a: "NC-frei (zulassungsfrei) means there is no grade cutoff — applicants who meet the formal entry requirements are admitted." },
      { q: "Are past NC cutoffs guaranteed for next year?", a: "No. NC values shift every admission cycle based on the pool of applicants." },
    ],
  },
  "de-abitur": {
    overview:
      "The German Abitur final grade is determined from up to 900 total points combining Qualification Phase (Block I) courses and final exams (Block II). This calculator converts your total Abitur points into the corresponding 1.0–4.0 final grade scale.",
    howToUse: [
      "Enter your estimated Block I course points (up to 600).",
      "Enter your estimated Block II final exam points (up to 300).",
      "Check your combined point total and estimated final Abitur grade.",
    ],
    tips: "Double-check your Bundesland's minimum passing thresholds for Block I, Block II, and individual exam subjects, as minor rules differ between German states.",
    faqs: [
      { q: "How many points are needed for a 1.0 Abitur?", a: "Under the standard KMK 900-point table, 823 to 900 points correspond to a 1.0 grade." },
      { q: "What is the minimum point total to pass?", a: "Passing typically requires at least 300 points overall alongside minimum thresholds in Block I and Block II." },
      { q: "Is this valid across every Bundesland?", a: "The 900-point scale is standardized nationwide, though individual state exam weighting rules still apply." },
    ],
  },
  "de-ects": {
    overview:
      "German bachelor's and master's degrees track study workload using ECTS credits (typically 180 ECTS for a 3-year bachelor's or 120 ECTS for a 2-year master's). Track how many credits you have completed and how many remain per semester.",
    howToUse: [
      "Enter the total ECTS required for your degree program (e.g., 180 or 120).",
      "Enter your completed ECTS credits and current semester count.",
      "Review your completion percentage and remaining credits needed.",
    ],
    tips: "One standard full-time semester is structured around 30 ECTS credits (roughly 900 study hours). Check your Prüfungsordnung for mandatory thesis credit prerequisites.",
    faqs: [
      { q: "How many ECTS are normally in a German bachelor's degree?", a: "Most 6-semester bachelor's degrees require 180 ECTS; some 7-semester programs require 210 ECTS." },
      { q: "Can ECTS credits transfer between universities?", a: "Yes, within Europe credits can often be recognized if course learning outcomes match, pending exam-office approval." },
      { q: "What is the typical workload for 1 ECTS?", a: "One ECTS credit generally represents 25 to 30 hours of combined lectures, seminars, and self-study." },
    ],
  },
  "de-deutschlandstipendium": {
    overview:
      "The Deutschlandstipendium rewards high-achieving and socially engaged students at participating German universities with monthly support regardless of family income. Use this checklist to review common selection criteria before preparing your application.",
    howToUse: [
      "Review each eligibility and application readiness item below.",
      "Check off achievements such as strong academic performance, volunteering, or personal milestones.",
      "Spot missing documents or activities to strengthen before your university's deadline.",
    ],
    tips: "Selection is run directly by each university, not centrally. Tailor your motivation letter to highlight consistent academic growth alongside real civic engagement, caregiving, or work experience.",
    faqs: [
      { q: "Is the Deutschlandstipendium dependent on parental income?", a: "No. It is merit-based and also considers social engagement and personal circumstances rather than income alone." },
      { q: "Can I apply as an international student?", a: "Yes. Enrolled students of any nationality at participating German universities can usually apply." },
      { q: "Does this checklist guarantee a scholarship?", a: "No. Universities make all final selections based on their committees and available sponsor seats." },
    ],
  },

  // ── SPAIN (5) ─────────────────────────────────────────────────────────────
  "es-pau": {
    overview:
      "Spain's university entrance exam (PAU / Selectividad / EvAU / EBAU) combines your Bachillerato GPA, mandatory general phase exams (up to 10 points), and optional specific phase subjects (up to +4 points) for a maximum admission score of 14.0.",
    howToUse: [
      "Enter your Bachillerato average (0–10) and general phase exam average (0–10).",
      "Add your two highest weighted specific-phase subject scores and weights (0.1 or 0.2).",
      "View your combined admission score out of 14.0.",
    ],
    tips: "Verify the exact weighting table (tabla de ponderaciones) published by your target autonomous community, because a subject worth 0.2 in one degree may be worth 0.1 in another.",
    faqs: [
      { q: "Why is the maximum Spanish admission score 14?", a: "The compulsory phase is capped at 10 (60% Bachillerato + 40% general exams), and two specific exams weighted at 0.2 can add up to 4 points." },
      { q: "Are specific-phase scores valid across Spain?", a: "Yes, though each university applies its own subject weighting coefficients to your exam grades." },
      { q: "How long do specific-phase scores stay valid?", a: "Typically they remain valid for the next two academic years, though you should confirm current regional rules." },
    ],
  },
  "es-nota": {
    overview:
      "Nota de Corte represents the admission score of the last student admitted to a Spanish public university degree in the previous cycle. Compare your calculated PAU score against a target cutoff to gauge reach, match, and safety choices.",
    howToUse: [
      "Enter your estimated university admission score (out of 14.0).",
      "Enter the target degree's previous Nota de Corte cutoff.",
      "Review the exact margin above or below the cutoff.",
    ],
    tips: "Always include degrees with cutoffs well below your score in your pre-enrolment list, since popular health and engineering cutoffs can shift upward each year.",
    faqs: [
      { q: "What does a negative gap mean?", a: "It means your current score is below last year's final admitted grade; you can still apply and watch subsequent adjudication lists." },
      { q: "Do cutoffs change between June and September calls?", a: "Yes. Cutoffs typically drop slightly in later allocation rounds as admitted students confirm or decline offers." },
      { q: "Where do official Notas de Corte appear?", a: "Each regional university district (Distrito Único) publishes official annual cutoff tables." },
    ],
  },
  "es-beca-mec": {
    overview:
      "The Beca MEC is Spain's national education grant program administered by the Ministry of Education. Use this readiness checklist to review common academic enrolment, income threshold, and residency prerequisites before filing.",
    howToUse: [
      "Walk through each common eligibility item on the checklist.",
      "Tick off every requirement you already meet for the upcoming academic year.",
      "Identify items to verify inside the official Ministry portal before applying.",
    ],
    tips: "Beca MEC applications often open months before university enrolment closes — you can normally submit using a provisional degree choice and update it later once admitted.",
    faqs: [
      { q: "Does this checklist calculate exact euro aid amounts?", a: "No. It checks general application readiness; actual grant tiers depend on official income/asset thresholds and academic progress." },
      { q: "Where do I officially apply for Beca MEC?", a: "Submit only through the official Sede Electrónica of Spain's Ministry of Education." },
      { q: "Are my checklist ticks saved on a server?", a: "No. Everything remains strictly inside your browser tab." },
    ],
  },
  "es-preenrol": {
    overview:
      "When applying to Spanish public universities through preinscripción, prioritizing your degree preferences accurately helps maximize placement odds. This calculator lets you test alternative subject weightings and preference scores.",
    howToUse: [
      "Enter your base score out of 10.",
      "Add bonus scores from your degree-specific weighting subjects.",
      "Compare your resulting admission score across preferred majors.",
    ],
    tips: "Rank degrees strictly in the order you truly want to study them — once admitted to a higher-ranked choice, lower-ranked options are automatically dropped.",
    faqs: [
      { q: "Should I put safer degrees above my dream degree?", a: "No. Always list your genuine top preference as #1; you won't be penalized if it fills up before reaching your score." },
      { q: "Can I apply in more than one autonomous community?", a: "Yes. Spain allows applying to multiple regional university districts, each with its own calendar." },
      { q: "Are specific weightings identical across universities?", a: "No. Always verify each university's weighting table for your exact degree." },
    ],
  },
  "es-matricula": {
    overview:
      "Public university tuition (matrícula) in Spain depends on the number of enrolled credits (usually 60 ECTS per full year), price per credit set by each region, and administrative fees. Estimate your yearly enrolment cost before registration.",
    howToUse: [
      "Enter your planned number of ECTS credits for the year.",
      "Enter the approximate euro price per credit for your region and degree.",
      "Include administrative fees to estimate your total yearly matrícula bill.",
    ],
    tips: "Note that repeated credits (segunda, tercera matrícula) are usually billed at a significantly higher per-credit rate than first-time enrolments.",
    faqs: [
      { q: "Why do matrícula prices vary across Spain?", a: "Each autonomous community sets public per-credit fee brackets within national guidelines." },
      { q: "Can matrícula be paid in installments?", a: "Most Spanish public universities offer multi-installment payment plans during registration." },
      { q: "Are scholarship applicants exempted upfront?", a: "Eligible Beca MEC applicants can often defer tuition payment until the ministry resolves their grant status." },
    ],
  },

  // ── TURKEY (5) ────────────────────────────────────────────────────────────
  "tr-yks-net": {
    overview:
      "On Turkey's YKS (TYT and AYT) university entrance exams, every 4 wrong answers cancel 1 right answer (Net = Correct − Wrong ÷ 4). Enter your correct and incorrect counts to calculate your net score quickly after every practice exam.",
    howToUse: [
      "Enter your TYT correct and wrong answer counts.",
      "Enter your AYT correct and wrong answer counts (leave 0 if calculating TYT only).",
      "Read your exact TYT Net, AYT Net, and combined Net score instantly.",
    ],
    tips: "Avoid blind guessing unless you can eliminate at least two options, because random guesses erode net points under the 4-wrong-cancels-1-right penalty.",
    faqs: [
      { q: "How is YKS Net calculated?", a: "Each section uses the formula Net = Correct − (Wrong ÷ 4). Blank answers carry zero penalty." },
      { q: "Does a higher net guarantee the exact same ranking every year?", a: "No. ÖSYM standardizes scores against exam difficulty and cohort performance, so rankings vary by year." },
      { q: "Can I use this for single-subject practice tests?", a: "Yes. Simply enter that subject's correct and wrong counts in the TYT row." },
    ],
  },
  "tr-yks-match": {
    overview:
      "After receiving your YKS score and ranking, comparing your target program's historical placement threshold helps organize safe, realistic, and ambitious tercih preferences before submitting to ÖSYM.",
    howToUse: [
      "Enter your estimated YKS placement score.",
      "Compare against a target department's recent minimum score.",
      "Review whether the choice is comfortably within reach, borderline, or a reach.",
    ],
    tips: "Prioritize sıralama (national rank) over raw exam score when finalizing your official tercih list, since rankings stay more comparable across exam years.",
    faqs: [
      { q: "Should preferences be based on score or rank?", a: "Rank (başarı sırası) is generally a much more reliable indicator than raw points across different exam years." },
      { q: "Is this connected to ÖSYM's official guide?", a: "No. Always verify exact quotas and codes inside the official YKS Tercih Kılavuzu published by ÖSYM." },
      { q: "How many preferences can students list?", a: "Students can normally select up to 24 programs, ordered strictly by true preference." },
    ],
  },
  "tr-obp": {
    overview:
      "OBP (Ortaöğretim Başarı Puanı) reflects your high school diploma grade in Turkey's YKS placement calculation. This tool converts your diploma score (0–100) into OBP and estimates the approximate placement contribution added to your exam score.",
    howToUse: [
      "Enter your cumulative high school diploma grade (0–100).",
      "Review your calculated OBP (diploma grade × 5).",
      "Check the standard YKS placement contribution (OBP × 0.12).",
    ],
    tips: "If you were placed into a university program during the previous exam cycle, ÖSYM halves the OBP coefficient for the following year — verify your exact status before planning.",
    faqs: [
      { q: "What is the maximum OBP value?", a: "A diploma grade of 100 yields an OBP of 500, adding 60 points (500 × 0.12) in the standard placement calculation." },
      { q: "What is the minimum diploma grade used?", a: "Diplomas below 50 are generally treated at the base floor for OBP calculations." },
      { q: "Is this valid for all exam tracks?", a: "Yes, standard OBP contribution applies across TYT, SAY, EA, SÖZ, and DİL placement scores." },
    ],
  },
  "tr-kyk": {
    overview:
      "KYK scholarships and student loans in Turkey are evaluated by GSB based on citizenship, enrolment level, academic status, and household factors. Use this checklist to review common readiness items before the e-Devlet application window.",
    howToUse: [
      "Go through each common KYK eligibility requirement.",
      "Check off items that match your enrolment and documentation status.",
      "Note any missing paperwork to prepare ahead of the e-Devlet deadline.",
    ],
    tips: "Both burs (non-repayable scholarship) and kredi (repayable loan) use the same initial application on e-Devlet; review your assigned result carefully before signing the commitment form.",
    faqs: [
      { q: "Does this checklist guarantee a burs instead of a loan?", a: "No. Only GSB decides scholarship vs. loan eligibility after evaluating your official e-Devlet records." },
      { q: "Where do students apply for KYK?", a: "Official applications are submitted only through e-Devlet during the announced window." },
      { q: "Do my inputs leave my browser?", a: "No. This checklist runs entirely locally with zero data collection." },
    ],
  },
  "tr-yks-countdown": {
    overview:
      "Track days remaining until the next YKS exam window so you can break syllabus topics, TYT/AYT practice mocks, and review weeks into realistic study milestones.",
    howToUse: [
      "View the live countdown timer ticking toward the upcoming June YKS target window.",
      "Adjust the reference target date if ÖSYM announces a different official exam day.",
      "Pair the countdown with the Pomodoro & Study Timer to track daily focus blocks.",
    ],
    tips: "Work backward from exam day: keep the final 4–6 weeks mainly for timed full-length past papers and error review rather than starting heavy new topics.",
    faqs: [
      { q: "Is the countdown date officially confirmed by ÖSYM?", a: "No. It uses a typical June target window — always confirm the exact exam date on osym.gov.tr." },
      { q: "Can I track other exams with this page?", a: "You can also open our main Pomodoro & Countdown Timer for custom dates and study sessions." },
      { q: "Does the timer work on mobile phones?", a: "Yes. It runs cleanly on phones, tablets, and desktops." },
    ],
  },

  // ── CANADA (5) ────────────────────────────────────────────────────────────
  "ca-osap": {
    overview:
      "Ontario students use OSAP (Ontario Student Assistance Program) to combine grants and loans for college or university tuition and living expenses. This simplified estimator provides an early budgeting idea based on tuition, living costs, and income inputs.",
    howToUse: [
      "Enter your estimated annual tuition and mandatory fees.",
      "Add expected living costs and approximate family or student income.",
      "Check the rough estimated funding gap to help plan scholarships and savings.",
    ],
    tips: "Apply well before September even if you plan to accept only the grant portion — OSAP lets you opt out of the repayable loan share while still keeping eligible grants.",
    faqs: [
      { q: "Is this the official OSAP Aid Estimator?", a: "No. For accurate provincial and federal calculations, use the official estimator on ontario.ca/osap." },
      { q: "Does OSAP cover both college and university?", a: "Yes, approved public colleges, universities, and certain career colleges in Ontario and beyond qualify." },
      { q: "Are my financial inputs stored?", a: "No. Everything runs strictly in your browser with zero server storage." },
    ],
  },
  "ca-gpa": {
    overview:
      "Canadian universities use multiple grading scales (4.0, 4.3, 4.33, or percentage transcripts). This converter helps students quickly estimate equivalent percentages from a Canadian GPA input for job forms, scholarships, and transfer planning.",
    howToUse: [
      "Enter your cumulative GPA.",
      "Enter your school's maximum scale (such as 4.0 or 4.33).",
      "Read the approximate percentage equivalent immediately.",
    ],
    tips: "Because Canadian schools like U of T, UBC, McGill, and York use slightly different conversion bands, always check the receiving university's official conversion chart when submitting applications.",
    faqs: [
      { q: "Is a 4.0 always equal to 100% in Canada?", a: "No. At most Canadian institutions, a 4.0/A+ corresponds to 85–90%+ rather than a literal 100%." },
      { q: "Can I compare this with a 10-point CGPA?", a: "Use our global CGPA to Percentage calculator if you also need to convert between 10-point and 4.0 scales." },
      { q: "Do employers accept estimated conversions?", a: "Many forms ask for your official transcript scale directly — provide the exact GPA shown on your transcript." },
    ],
  },
  "ca-ouac": {
    overview:
      "Ontario university admissions through OUAC generally evaluate your top six Grade 12 U/M course marks (including program prerequisites). This quick estimator averages your course marks to help track target admission cutoffs.",
    howToUse: [
      "Enter your expected or final percentage average across your Grade 12 courses.",
      "Compare against recent published admission ranges for your target programs.",
      "Review how much margin you need to maintain conditional offers.",
    ],
    tips: "Remember that conditional offers require keeping both your overall average and minimum grades in specific prerequisites (like Advanced Functions, Calculus, or English).",
    faqs: [
      { q: "How many courses are counted in an OUAC average?", a: "Most Ontario undergraduate programs compute the average from your top six Grade 12 U or M courses, including required prerequisites." },
      { q: "Does a high average guarantee admission to competitive programs?", a: "Some programs (engineering, health sciences, business) also evaluate supplementary applications and essays." },
      { q: "Where do official OUAC deadlines appear?", a: "Check ouac.on.ca for current application windows and response dates." },
    ],
  },
  "ca-resp": {
    overview:
      "A Registered Education Savings Plan (RESP) lets Canadian families grow education savings tax-deferred, often boosted by the Canada Education Savings Grant (CESG). Project how monthly contributions and compounding can grow by the time college starts.",
    howToUse: [
      "Enter your starting RESP balance and planned monthly contribution.",
      "Set your expected annual return rate and years until post-secondary study.",
      "Check your projected maturity total to plan long-term savings.",
    ],
    tips: "Always confirm annual CESG matching caps and lifetime contribution limits with your bank or official Government of Canada guidance to avoid over-contribution penalties.",
    faqs: [
      { q: "Does this projection guarantee investment returns?", a: "No. Market returns vary annually; test conservative return rates like 4%–6% for cautious planning." },
      { q: "Are CESG grant rules automatically included?", a: "This tool models compound growth on your inputs as a simple estimate — check official Canada.ca rules for grant tiers." },
      { q: "Is this free to use without sign-up?", a: "Yes. No email, login, or advisor form is required." },
    ],
  },
  "ca-loan": {
    overview:
      "Estimate monthly repayments on a Canadian student loan based on loan balance, interest rate, and repayment term so you can plan post-graduation budgets before payments begin.",
    howToUse: [
      "Enter your total student loan balance after graduation.",
      "Set the applicable interest rate (remember Canada Student Loans' federal portion has distinct rules from provincial portions).",
      "Adjust the repayment years to compare monthly payment size versus total interest.",
    ],
    tips: "Explore Canada's Repayment Assistance Plan (RAP) if your post-graduation income is temporarily low, as it can lower monthly payments based on earnings.",
    faqs: [
      { q: "Do federal and provincial student loans carry the same interest?", a: "Not necessarily. Federal Canada Student Loan rules differ from several provincial loan portions — verify your NSLSC statement." },
      { q: "Does paying extra principal reduce total interest?", a: "Yes. Extra payments directly lower the balance that accrues interest each month." },
      { q: "Can I model other loans too?", a: "Yes — our global EMI Calculator offers full visual principal/interest splits for any loan." },
    ],
  },

  // ── AUSTRALIA (5) ─────────────────────────────────────────────────────────
  "au-atar": {
    overview:
      "Australia's ATAR (Australian Tertiary Admission Rank) ranks senior secondary students on a percentile scale from 0 to 99.95 relative to their age cohort. Use this estimator to preview an approximate rank direction from your subject average inputs.",
    howToUse: [
      "Enter your scaled subject score estimate.",
      "Adjust inputs to explore how improving your top subjects shifts your target band.",
      "Compare the direction against your preferred university's published selection rank.",
    ],
    tips: "Remember that official ATAR calculation relies on complex statewide scaling each year — treat online estimators as directional planning tools, not official predictions.",
    faqs: [
      { q: "Is ATAR a percentage score?", a: "No. ATAR is a percentile rank showing how you performed relative to your age cohort — an ATAR of 80 means ahead of 80% of that cohort." },
      { q: "Are adjustment factors included?", a: "No. Many universities apply separate adjustment points (subject, regional, or equity) on top of ATAR to form your Selection Rank." },
      { q: "Who publishes official ATARs?", a: "State admission centers such as UAC, VTAC, QTAC, SATAC, and TISC issue official results." },
    ],
  },
  "au-hsc": {
    overview:
      "In NSW, HSC subjects undergo statistical scaling before ATAR aggregation so scores across different difficulty levels can be compared fairly. This calculator helps explore how raw internal/exam marks relate to scaled planning estimates.",
    howToUse: [
      "Enter your raw subject mark estimate.",
      "Adjust weighting or scaling assumptions to test different scenarios.",
      "Use the result to balance your study effort across all counted units.",
    ],
    tips: "Pick subjects you enjoy and can score strongly in rather than chasing scaling alone — a high result in a moderately scaled subject routinely beats a weak result in a high-scaled subject.",
    faqs: [
      { q: "Does scaling depend on your school alone?", a: "Scaling depends on the performance of the entire statewide cohort taking each course that year." },
      { q: "How many units count toward ATAR?", a: "Typically your best 10 units of Board Developed Courses, including at least 2 units of English." },
      { q: "Are these official UAC scaling curves?", a: "No. Official scaling distributions are released annually only after exams conclude." },
    ],
  },
  "au-hecs": {
    overview:
      "Australia's HECS-HELP student loan system ties repayments to your annual taxable income through progressive repayment tiers. This estimator gives an approximate yearly repayment direction from your salary and debt balance.",
    howToUse: [
      "Enter your estimated annual repayment income.",
      "Add your current HECS-HELP balance for context.",
      "Preview an approximate annual repayment estimate to assist budgeting.",
    ],
    tips: "Check current ATO repayment rate tables before making voluntary repayments, and keep annual indexation timing in mind when deciding whether to pay extra.",
    faqs: [
      { q: "Do I make HECS-HELP repayments if my income is below the threshold?", a: "No. Compulsory repayments begin only once your income exceeds the ATO's minimum threshold for that financial year." },
      { q: "Does HECS-HELP charge standard bank interest?", a: "No traditional interest is charged, though balances are subject to annual indexation rules set by legislation." },
      { q: "Where can I check my exact balance?", a: "View your official balance anytime via myGov linked to the ATO." },
    ],
  },
  "au-vet": {
    overview:
      "VET Student Loans assist eligible students studying approved diploma and advanced diploma courses in Australia. Use this checklist to verify common enrolment, citizenship, and provider criteria before applying.",
    howToUse: [
      "Review each eligibility item covering residency, course approval, and academic readiness.",
      "Tick off items you meet ahead of the census date.",
      "Follow up with your approved course provider for official enrolment paperwork.",
    ],
    tips: "Always track your course census date carefully — withdrawing after that date typically locks the tuition amount into your HELP debt balance.",
    faqs: [
      { q: "Are all vocational courses covered by VET Student Loans?", a: "No. Only approved courses at approved VET Student Loan providers are eligible." },
      { q: "Is this checklist an official approval?", a: "No. Your provider and the Department of Employment and Workplace Relations confirm final eligibility." },
      { q: "Is any personal data uploaded?", a: "No. This page runs locally inside your browser." },
    ],
  },
  "au-csp": {
    overview:
      "Domestic undergraduates in Commonwealth Supported Places (CSP) pay only the student contribution amount rather than full international tuition. Estimate your annual study load cost across typical subject credit weights.",
    howToUse: [
      "Enter your expected annual EFTSL study load (1.0 is typical full-time).",
      "Enter your discipline band's approximate annual student contribution rate.",
      "Check your estimated yearly out-of-pocket or HECS-HELP deferred fee.",
    ],
    tips: "Student contribution rates differ by funding cluster (e.g., nursing/teaching versus law/commerce). Verify exact unit fees inside your university's handbook before enrolling.",
    faqs: [
      { q: "Can CSP fees be deferred using HECS-HELP?", a: "Eligible domestic students can generally defer their student contribution through HECS-HELP." },
      { q: "Are international students eligible for CSP?", a: "No. Commonwealth Supported Places are reserved for eligible domestic students." },
      { q: "Are student amenities fees (SSAF) included?", a: "No — check your university's website separately for the Student Services and Amenities Fee." },
    ],
  },

  // ── BRAZIL (5) ────────────────────────────────────────────────────────────
  "br-enem": {
    overview:
      "Brazil's ENEM exam scores five areas — Languages, Humanities, Natural Sciences, Math, and the Redação essay (each roughly up to 1000). Calculate your simple or target average score quickly before checking SISU, ProUni, or FIES options.",
    howToUse: [
      "Enter your five ENEM scores: Linguagens, Humanas, Natureza, Matemática, and Redação.",
      "Review your combined overall average score immediately.",
      "Use the result in the SISU Admission Simulator to test target cutoff scores.",
    ],
    tips: "Keep in mind that many federal universities apply custom weights (pesos) per area rather than a simple equal average — check your target university's Termo de Adesão on SISU.",
    faqs: [
      { q: "Does a zero on the Redação disqualify candidates?", a: "Yes. Scoring zero on the essay typically disqualifies an applicant from SISU, ProUni, and FIES." },
      { q: "Are all 5 ENEM areas weighted equally everywhere?", a: "No. Simple averages are common for initial checks, while individual courses assign specific weights per area." },
      { q: "Does this calculator store my exam grades?", a: "No. All math runs locally inside your browser." },
    ],
  },
  "br-sisu": {
    overview:
      "SISU matches ENEM scores against public federal and state university cutoffs (notas de corte) across Brazil. Compare your ENEM average with last year's target cutoff to estimate your admission margin.",
    howToUse: [
      "Enter your weighted or simple ENEM average.",
      "Enter the target course's previous nota de corte.",
      "Check how many points above or below the cutoff you sit.",
    ],
    tips: "Monitor partial daily cutoffs closely during the official SISU window and check whether your preferred course participates in the waitlist (lista de espera).",
    faqs: [
      { q: "Do SISU cutoffs move during the application week?", a: "Yes. Official partial cutoffs update daily as candidates switch choices before the window closes." },
      { q: "Can I use quota categories (Lei de Cotas)?", a: "Quota modalities carry distinct cutoffs — always compare against the exact modality you qualify for." },
      { q: "Is this an official MEC simulator?", a: "No. It is a fast planning comparison using values you enter." },
    ],
  },
  "br-fies": {
    overview:
      "FIES helps eligible Brazilian students finance private higher-education tuition after taking the ENEM. Estimate approximate monthly tuition payments and total financing scale to plan long-term affordability.",
    howToUse: [
      "Enter your monthly tuition amount and planned number of semesters or months.",
      "Adjust approximate interest/co-payment assumptions.",
      "Review an estimated total financing overview before signing any contract.",
    ],
    tips: "Always review official contract terms, co-payment schedules, and grace periods directly with Caixa Econômica Federal or the participating financial agent before committing.",
    faqs: [
      { q: "Who sets official FIES eligibility rules?", a: "Brazil's Ministry of Education (MEC) publishes annual income, ENEM score, and course eligibility rules." },
      { q: "Can I combine FIES with a partial ProUni scholarship?", a: "In specific eligible cases, students with partial ProUni grants may check FIES compatibility rules for the remainder." },
      { q: "Are my inputs uploaded?", a: "No. Everything calculates strictly in your browser." },
    ],
  },
  "br-prouni": {
    overview:
      "ProUni awards full and partial scholarships at private Brazilian universities based on ENEM results and household income brackets. Use this checklist to review key eligibility criteria before applying.",
    howToUse: [
      "Check each common requirement including ENEM score minimum, essay status, and school background.",
      "Confirm whether your per-capita family income aligns with current MEC bands.",
      "Gather income and residency documents early so verification runs smoothly.",
    ],
    tips: "Even if you meet the initial portal rules, your scholarship is only finalized after the university verifies all supporting family income and schooling documents.",
    faqs: [
      { q: "Can someone who already holds a degree apply for ProUni?", a: "Generally no, with narrow exceptions under MEC rules such as certain public-school teachers." },
      { q: "Is this connected to the government ProUni portal?", a: "No. Apply only via the official Portal Único de Acesso ao Ensino Superior." },
      { q: "Is any personal data stored?", a: "No. Your checklist stays strictly inside your browser." },
    ],
  },
  "br-cpf": {
    overview:
      "A Brazilian CPF (Cadastro de Pessoas Físicas) uses 11 digits where the final 2 digits are mathematical modulo-11 check digits. This validator verifies whether any typed CPF has valid formatting and passes the official check-digit math — 100% locally in your browser.",
    howToUse: [
      "Type or paste an 11-digit CPF (with or without dots and hyphen).",
      "See immediately whether repeated digits, length, and both modulo-11 check digits are valid.",
      "Use it to verify test data, catch typos in forms, or inspect formatting before submission.",
    ],
    tips: "Mathematical validity only confirms that the check digits are internally consistent — it does not check whether a CPF is actively registered, suspended, or belongs to a real person at Receita Federal.",
    faqs: [
      { q: "Are CPFs I paste sent to any server?", a: "Never. The modulo-11 check-digit validation executes strictly inside your browser memory with zero network calls." },
      { q: "Why does 111.111.111-11 show as invalid?", a: "Although repeated digits pass the naive math formula, all-identical sequences are explicitly rejected under Brazilian CPF rules." },
      { q: "Does valid mean registered at Receita Federal?", a: "No. Only Receita Federal's official system confirms active registration status." },
    ],
  },

  // ── JAPAN (5) ─────────────────────────────────────────────────────────────
  "jp-eju": {
    overview:
      "The EJU (Examination for Japanese University Admission for International Students) tests Japanese as a Foreign Language, Science or Japan & the World, and Mathematics. Sum your section scores quickly to compare against target university benchmarks.",
    howToUse: [
      "Enter your Japanese section score (excluding or including writing as required by your school).",
      "Add your Science or Japan & the World score plus Mathematics score.",
      "Review your combined total to compare with past target admissions ranges.",
    ],
    tips: "Always confirm which exact EJU subjects your target Japanese university requires — engineering faculties typically want Math Course 2 + Science, while humanities often want Japan & the World + Math Course 1.",
    faqs: [
      { q: "Do all Japanese universities require the same EJU subjects?", a: "No. Required subjects and minimum thresholds vary by university and faculty." },
      { q: "How many times a year is EJU held?", a: "JASSO normally administers EJU twice per year, in June and November." },
      { q: "Can I use EJU scores for multiple applications?", a: "Yes. Check each university's rules on which recent EJU sittings are accepted." },
    ],
  },
  "jp-jlpt": {
    overview:
      "The JLPT (Japanese-Language Proficiency Test) spans five levels from beginner N5 up to advanced N1. Track your study progress, kanji/vocabulary coverage, and readiness milestones as you prepare for your next test level.",
    howToUse: [
      "Review the study readiness checklist for your target JLPT level.",
      "Check off completed milestones across vocabulary, kanji, grammar, reading, and listening.",
      "Focus remaining study weeks on unchecked weak sections.",
    ],
    tips: "Passing the JLPT requires clearing both the overall pass mark and minimum sectional thresholds — avoid neglecting listening practice while memorizing kanji.",
    faqs: [
      { q: "Which JLPT level is easiest to start with?", a: "N5 is the beginner level; N1 is the most advanced level covering complex native texts and fast speech." },
      { q: "When are JLPT exams held?", a: "In Japan and many countries they run twice annually (July and December); some overseas locations offer December only." },
      { q: "Does this replace official mock tests?", a: "No. Always take timed official practice workbooks to gauge true exam pacing." },
    ],
  },
  "jp-fee": {
    overview:
      "First-year university costs in Japan commonly combine a one-time admission fee (nyugakukin), annual tuition (jugyoryo), and facility charges. Estimate your total first-year budget in yen before applying.",
    howToUse: [
      "Enter the one-time admission fee (nyugakukin).",
      "Add annual tuition and facility or lab fees.",
      "Review your combined first-year total and check subsequent-year recurring costs.",
    ],
    tips: "Remember that national universities typically charge lower standardized tuition than private universities, and many schools offer partial tuition reduction programs for international students.",
    faqs: [
      { q: "Is the admission fee paid every year?", a: "No. Nyugakukin is normally a one-time enrolment fee paid only in your first year." },
      { q: "Are living costs included here?", a: "No — budget rent, food, National Health Insurance, and transport separately." },
      { q: "Can fees be paid per semester?", a: "Most Japanese universities split annual tuition into two semester installments." },
    ],
  },
  "jp-scholarship": {
    overview:
      "International and domestic students in Japan can explore scholarships from MEXT, JASSO, local foundations, and universities. Use this checklist to prepare common eligibility items and documents before application season.",
    howToUse: [
      "Go through each common scholarship criterion and document item.",
      "Check off transcripts, language certificates, recommendation letters, and study plans you already have.",
      "Organize missing pieces well before embassy or university deadlines.",
    ],
    tips: "Many Japanese scholarships are university-recommended after enrolment — maintain strong GPA and attendance during your first semester to stay eligible.",
    faqs: [
      { q: "What is the main government scholarship for international students?", a: "The MEXT (Monbukagakusho) scholarship is Japan's flagship government award for undergraduate, research, and specialized students." },
      { q: "Does this guarantee scholarship selection?", a: "No. Final decisions depend on academic reviews, interviews, and available quotas." },
      { q: "Is this free and private?", a: "Yes. Nothing you click is sent to a server." },
    ],
  },
  "jp-commuter": {
    overview:
      "Full-time students in Japan can purchase discounted railway commuter passes (tsugaku teikiken) for travel between home and school. Estimate your pass savings compared to buying regular daily single-ride tickets.",
    howToUse: [
      "Enter your regular one-way train fare and weekly commuting days.",
      "Adjust pass duration (1, 3, or 6 months) and approximate student discount.",
      "Compare estimated pass cost against paying regular daily fares.",
    ],
    tips: "Always bring your valid student ID and official school commuting certificate (tsugaku shomeisho) when buying a student commuter pass for the first time at a station counter.",
    faqs: [
      { q: "Are 6-month passes cheaper per month than 1-month passes?", a: "Usually yes — longer 3-month and 6-month student passes typically carry steeper effective discounts." },
      { q: "Are fares exact for JR, Metro, or private lines?", a: "No. Enter your route's actual fare from your rail operator for a closer estimate." },
      { q: "Can part-time students always buy tsugaku teikiken?", a: "Eligibility depends on the institution holding accredited student commuter approval from the railway." },
    ],
  },

  // ── SOUTH KOREA (5) ───────────────────────────────────────────────────────
  "kr-csat": {
    overview:
      "South Korea's CSAT (Suneung / 수능) evaluates Korean, Mathematics, English, Korean History, and inquiry subjects for university admissions. Combine your section scores quickly to track progress across mock tests (모의고사).",
    howToUse: [
      "Enter your Korean, Math, English/History, and Inquiry section scores or percentiles.",
      "Check your combined estimate instantly.",
      "Compare your trend across practice exams to spot subjects with the highest gain potential.",
    ],
    tips: "Because Korean universities combine standard scores (표준점수), percentiles (백분위), and grades (등급) differently, always confirm your target school's exact admission weighting formula.",
    faqs: [
      { q: "Is English on Suneung graded on an absolute scale?", a: "Yes. English and Korean History use absolute grading bands (등급) rather than relative curve percentiles." },
      { q: "Does this match exact university conversion scores?", a: "No. Each Korean university publishes its own conversion weights annually." },
      { q: "Are my test scores saved anywhere?", a: "No. All calculations stay strictly inside your browser." },
    ],
  },
  "kr-naesin": {
    overview:
      "Naesin (내신) captures your high school internal grades on Korea's 1 (highest) to 9 (lowest) grade band system for early admissions (수시). Compute a quick weighted average across semesters and subjects.",
    howToUse: [
      "Enter your grade averages and credit weights.",
      "Review your combined Naesin average (closer to 1.0 is stronger).",
      "Track how upcoming semester grades can shift your cumulative average.",
    ],
    tips: "Remember that under Korea's Naesin scale lower numbers are better — a 1.6 average sits ahead of a 2.3 average. Check your target university's policy on whether Grade 1, 2, and 3 carry equal or ascending weights.",
    faqs: [
      { q: "Which Naesin number is the highest?", a: "Grade 1 (1등급) is the highest possible band in Korea's 9-level relative grading system." },
      { q: "Do all universities include every subject?", a: "No. Many departments count only core subjects (Korean, English, Math, Social/Science) relevant to the major." },
      { q: "Is this valid for both Susi and Jeongsi?", a: "Naesin primarily drives Susi (수시) early admissions; Jeongsi focuses heavily on Suneung scores." },
    ],
  },
  "kr-topik": {
    overview:
      "TOPIK (Test of Proficiency in Korean) spans Level 1 to Level 6 across beginner TOPIK I and intermediate-advanced TOPIK II. Track your score milestones and readiness checklist ahead of exam day.",
    howToUse: [
      "Review the readiness checklist for listening, reading, and writing (TOPIK II).",
      "Check off study areas you have already practiced under timed conditions.",
      "Focus remaining prep on weak bands needed to reach your target TOPIK level.",
    ],
    tips: "Many Korean university degree programs ask for TOPIK Level 3 or 4 for admission and Level 4+ before graduation — confirm exact language requirements directly with your department.",
    faqs: [
      { q: "What is the difference between TOPIK I and TOPIK II?", a: "TOPIK I covers Levels 1–2 (reading and listening). TOPIK II covers Levels 3–6 and adds a writing section." },
      { q: "How long are TOPIK certificates valid?", a: "Official TOPIK scores are valid for 2 years from the announcement date." },
      { q: "Can international students take TOPIK outside Korea?", a: "Yes. NIIED administers TOPIK in dozens of countries throughout the year." },
    ],
  },
  "kr-kosaf": {
    overview:
      "The Korea Student Aid Foundation (KOSAF / 한국장학재단) administers national income-based grants and student loans for eligible domestic university students. Use this checklist to review common GPA, credit, and documentation criteria before applying.",
    howToUse: [
      "Go through each common KOSAF eligibility requirement.",
      "Tick off enrolment, income verification, and minimum credit/GPA status items.",
      "Submit your official application well ahead of the semester deadline on kosaf.go.kr.",
    ],
    tips: "Freshmen and transfer students often have distinct first-semester GPA rules compared to continuing students — check official KOSAF announcements for your exact cohort.",
    faqs: [
      { q: "Does this replace official income-bracket assessment?", a: "No. KOSAF verifies official household income brackets directly through Korean government records." },
      { q: "Where should I apply officially?", a: "Only via the official Korea Student Aid Foundation portal (kosaf.go.kr) or mobile app." },
      { q: "Are personal details collected on this page?", a: "No. Your checklist stays strictly inside your browser." },
    ],
  },
  "kr-tuition": {
    overview:
      "Estimate annual Korean university tuition across two semesters plus optional living or housing expenses so students and families can budget before enrolment.",
    howToUse: [
      "Enter the estimated tuition per semester (KRW).",
      "Add optional dormitory, meal, or book expenses per semester.",
      "Review your combined annual budget across both semesters.",
    ],
    tips: "National Korean universities generally charge significantly lower tuition than private universities, and many international students qualify for partial first-semester TOPIK-based tuition waivers.",
    faqs: [
      { q: "How many semesters are in a standard Korean academic year?", a: "Most Korean universities run two main semesters per year (Spring starting March and Fall starting September)." },
      { q: "Does tuition differ by major?", a: "Yes. Engineering, arts, and medicine typically charge higher tuition than humanities and social sciences." },
      { q: "Are scholarships factored into this estimate?", a: "No — subtract any confirmed tuition waiver separately for your net cost." },
    ],
  },
};
