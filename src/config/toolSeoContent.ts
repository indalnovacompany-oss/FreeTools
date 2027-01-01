export interface ToolSeoSection {
  whatItDoes: string;
  howToUse: string[];
  formatsAndLimits: string[];
  privacy: string;
  faqs: { q: string; a: string }[];
}

export const TOOL_SEO_CONTENT: Record<string, ToolSeoSection> = {
  "merge-pdf": {
    whatItDoes:
      "Merge PDF combines two or more PDF files into a single document directly inside your browser using pdf-lib. Reorder files up or down before merging and download the final combined PDF with zero watermarks.",
    howToUse: [
      "Click the upload area and select at least 2 PDF files (or drag and drop them).",
      "Use the up and down arrow buttons to arrange the final page order.",
      "Click Process & Download PDF to save merged.pdf.",
    ],
    formatsAndLimits: [
      "Input: standard unencrypted PDF files.",
      "Output: single combined PDF preserving original page sizes.",
      "Limit: no server upload cap; very large files depend on your device memory.",
    ],
    privacy: "Your PDFs are merged locally in your browser via JavaScript. Nothing leaves your device.",
    faqs: [
      { q: "Are my PDF files uploaded anywhere?", a: "No. Merging happens entirely inside your browser tab using pdf-lib." },
      { q: "Can I merge password-protected PDFs?", a: "No. Remove encryption first using a tool where you know the password." },
      { q: "Does it add a watermark?", a: "No. The output PDF contains only your original pages." },
    ],
  },
  "split-pdf": {
    whatItDoes:
      "Split PDF extracts selected pages or ranges (for example, 1-3, 5) from any PDF into a brand-new downloadable PDF right in your browser.",
    howToUse: [
      "Upload one PDF file.",
      "Enter the pages or ranges you want to keep, separated by commas (e.g. 1-3, 5).",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: [
      "Supports single page numbers and hyphen ranges (e.g. 1-4, 7, 9-10).",
      "Pages outside the document length are safely ignored.",
    ],
    privacy: "Extraction runs 100% locally in your browser. Files are never uploaded.",
    faqs: [
      { q: "Can I extract non-consecutive pages?", a: "Yes. Use commas, such as 1, 3, 5-7." },
      { q: "Is the original file modified?", a: "No. You download a new copy containing only the selected pages." },
    ],
  },
  "rotate-pdf": {
    whatItDoes:
      "Rotate PDF permanently turns sideways or upside-down PDF pages by 90°, 180°, or 270° and saves the corrected file directly in your browser.",
    howToUse: [
      "Upload your PDF file.",
      "Pick a rotation angle (90°, 180°, or 270°).",
      "Leave the page field blank to rotate all pages, or specify pages like 2, 4-5.",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: ["Works with unencrypted PDF documents of any standard page orientation."],
    privacy: "Rotation executes locally in your browser with no server upload.",
    faqs: [
      { q: "Is the rotation permanent?", a: "Yes. The rotation angle is saved into the PDF page metadata so it opens correctly in any viewer." },
    ],
  },
  "delete-pdf-pages": {
    whatItDoes: "Delete PDF Pages removes unwanted pages or ranges from a PDF and downloads a trimmed copy immediately.",
    howToUse: [
      "Select your PDF file.",
      "Enter the page numbers or ranges to remove (for example, 2, 4-6).",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: ["At least one page must remain in the output PDF."],
    privacy: "Runs completely inside your browser tab; your document is never sent online.",
    faqs: [
      { q: "Can I delete multiple ranges at once?", a: "Yes. Enter comma-separated numbers and ranges like 1, 5-8." },
    ],
  },
  "pdf-page-numbers": {
    whatItDoes: "Add Page Numbers stamps crisp '1 / N' page numbers at the bottom-left, center, or right of every page in your PDF.",
    howToUse: [
      "Upload your PDF.",
      "Choose Bottom left, center, or right.",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: ["Uses standard Helvetica font at 10pt for crisp compatibility across PDF viewers."],
    privacy: "Processed locally in your browser using pdf-lib. Zero uploads.",
    faqs: [
      { q: "Does it overwrite existing footers?", a: "Numbers sit 20pt from the bottom edge. Test on documents with tight margins before sharing." },
    ],
  },
  "pdf-watermark": {
    whatItDoes: "Add Watermark stamps a diagonal text overlay (like CONFIDENTIAL or DRAFT) across every page of your PDF with adjustable opacity.",
    howToUse: [
      "Upload your PDF.",
      "Enter your watermark text and adjust opacity (8%–60%).",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: ["Works best with short ASCII labels such as DRAFT, COPY, or CONFIDENTIAL."],
    privacy: "Your file stays on your device from start to finish.",
    faqs: [
      { q: "Can I control transparency?", a: "Yes. Drag the opacity slider to make the stamp subtle or prominent." },
    ],
  },
  "pdf-metadata": {
    whatItDoes: "Edit PDF Metadata loads a PDF's hidden Title, Author, Subject, and Keywords fields so you can update them cleanly and save a new copy.",
    howToUse: [
      "Upload your PDF to auto-fill its existing metadata.",
      "Edit Title, Author, Subject, or comma-separated Keywords.",
      "Click Process & Download PDF.",
    ],
    formatsAndLimits: ["Updates standard PDF Document Information Dictionary properties."],
    privacy: "All metadata reading and writing happens in your browser memory.",
    faqs: [
      { q: "Why edit PDF metadata?", a: "Clean Title and Author fields look more professional in browser tabs, email previews, and search results." },
    ],
  },
  "text-to-pdf": {
    whatItDoes: "Text to PDF converts typed or pasted text into a clean printable document using your browser's built-in Save as PDF dialog.",
    howToUse: [
      "Choose Sans, Serif, or Mono font.",
      "Enter a title and paste or write your text.",
      "Click Save / Print PDF and choose Save as PDF.",
    ],
    formatsAndLimits: ["No server upload cap; any character supported by your device fonts renders properly."],
    privacy: "Text stays strictly in your browser tab.",
    faqs: [
      { q: "How do I hide the page URL and date?", a: "Open More settings in the print dialog and uncheck Headers and footers." },
    ],
  },
  "emi-calculator": {
    whatItDoes: "EMI Calculator estimates your monthly loan payment, total interest, and total repayment using the standard reducing-balance formula with automatic currency switching.",
    howToUse: [
      "Adjust Loan Amount, Interest Rate (% p.a.), and Tenure (years).",
      "Switch your country flag in the header to view INR, USD, GBP, EUR, AED, BRL, or JPY.",
    ],
    formatsAndLimits: ["Pure principal + interest estimate; excludes bank processing fees, GST, or insurance."],
    privacy: "Calculated instantly in your browser. Zero data is transmitted.",
    faqs: [
      { q: "Is this financial advice?", a: "No. Confirm exact schedules with your bank before signing any loan agreement." },
    ],
  },
  "qr-generator": {
    whatItDoes: "QR Code Generator produces real scannable PNG QR codes at Error Correction Level H for websites, UPI payment IDs, or Wi-Fi names — with optional centered logo overlay.",
    howToUse: [
      "Pick URL, UPI, or Wi-Fi.",
      "Enter your link, UPI ID, or Wi-Fi name.",
      "Optionally select a dark color and upload a centered logo.",
      "Click Download Scannable PNG.",
    ],
    formatsAndLimits: ["Static 260×260 PNG QR codes with ~30% error correction tolerance."],
    privacy: "QR data and uploaded logos stay 100% on your device.",
    faqs: [
      { q: "Do these QR codes expire?", a: "No. They encode your data directly with no redirect tracking." },
    ],
  },
  "barcode-generator": {
    whatItDoes: "Barcode Generator creates crisp scannable Code-128, CODE39, and EAN-13 barcodes on an HTML5 canvas with instant PNG download.",
    howToUse: [
      "Select CODE128, CODE39, or EAN-13.",
      "Enter a valid SKU, text, or 12–13 numeric digits (for EAN-13).",
      "Click Download PNG Barcode.",
    ],
    formatsAndLimits: ["EAN-13 requires 12 or 13 digits; CODE128 supports full alphanumeric strings."],
    privacy: "Generated locally using JsBarcode with no external API calls.",
    faqs: [
      { q: "Will retail scanners read these PNGs?", a: "Yes, when printed clearly at sufficient size with a white margin around the bars." },
    ],
  },
  "image-to-pdf": {
    whatItDoes: "Converts one or multiple JPG, PNG, WebP, GIF, or BMP images into a single clean PDF document directly inside your browser. Reorder images, pick A4, US Letter, or Fit-to-Image pages, choose orientation and margins, and download immediately.",
    howToUse: [
      "Drop or select one or more JPG, PNG, or WebP images.",
      "Use the up/down arrows to arrange page order and remove any extra photos.",
      "Choose Page Size (A4, Letter, or Fit to Image), Orientation, Margins, and output filename.",
      "Click Download PDF to save your multi-page PDF locally.",
    ],
    formatsAndLimits: [
      "Supports JPG/JPEG, PNG, WebP, GIF, and BMP images.",
      "100% browser memory processing — no server upload cap or watermarks.",
    ],
    privacy: "Your photos are converted strictly inside your browser tab using pdf-lib and HTML5 Canvas. Nothing is ever uploaded to a server.",
    faqs: [
      { q: "Are my photos uploaded to any server?", a: "Never. Every image is embedded into the PDF locally inside your browser." },
      { q: "Can I combine multiple JPG and PNG images into one PDF?", a: "Yes — select as many photos as needed, mix JPG/PNG/WebP freely, and reorder them before downloading." },
      { q: "Will images get stretched or distorted?", a: "No. Images always scale proportionally to fit cleanly inside the chosen page size and margins." },
      { q: "Is there a watermark added?", a: "No. Every downloaded PDF is completely clean and watermark-free." },
    ],
  },

  "dng-to-jpg": {
    whatItDoes: "Converts DNG (Digital Negative) RAW photos into JPG, PNG, or WebP right inside your browser by extracting the highest-resolution embedded JPEG preview inside the TIFF/DNG structure and re-encoding it with your chosen resolution, quality, and file-size controls.",
    howToUse: [
      "Drop or select a .dng file from iPhone ProRAW, Android RAW, DSLR, or Lightroom.",
      "Choose JPG, PNG, or WebP output format.",
      "Adjust Quality (%) to control file size and pick a Max Width resolution if you want to resize.",
      "Review the live preview and size comparison, then click Download.",
    ],
    formatsAndLimits: [
      "Works on DNG files that contain an embedded JPEG preview (standard in iPhone, Pixel, Samsung, and Lightroom DNG exports).",
      "Raw-only DNG files without an embedded preview require desktop RAW demosaicing software such as Darktable, RawTherapee, or Lightroom.",
    ],
    privacy: "Your DNG photo is parsed and converted strictly inside browser memory — zero files are uploaded to any server.",
    faqs: [
      { q: "Are my RAW DNG photos uploaded anywhere?", a: "Never. Extraction, resizing, and conversion run 100% inside your browser tab." },
      { q: "Can I shrink a large DNG preview into a smaller JPG?", a: "Yes. Lower the Quality slider (e.g. 75–85%) or set Max Width to 1920px or 1280px to cut file size sharply." },
      { q: "Why didn't my DNG convert?", a: "If a DNG file has no embedded JPEG preview (pure Bayer sensor data only), a full desktop RAW developer is needed to demosaic it." },
    ],
  },
  "heic-to-jpg": {
    whatItDoes: "Converts Apple iPhone HEIC and HEIF photos into universally compatible JPG, PNG, or WebP images locally in your browser using heic2any — complete with resolution resizing, quality sliders, and live file size comparisons.",
    howToUse: [
      "Drop or choose any .heic or .heif photo from your iPhone or iPad.",
      "Select JPG (best compatibility), PNG (lossless), or WebP (smallest web size).",
      "Adjust Quality and Max Width resolution as needed.",
      "Click Download to save your converted photo instantly.",
    ],
    formatsAndLimits: [
      "Supports HEIC and HEIF single-image files.",
      "Decoding runs in browser memory, so very large photos may take 1–3 seconds on older phones.",
    ],
    privacy: "HEIC decoding runs completely offline on your device with zero server uploads.",
    faqs: [
      { q: "Is HEIC to JPG completely free with no watermark?", a: "Yes. No account, no daily limit, and no watermark." },
      { q: "Does converting HEIC to JPG keep image quality?", a: "At 88%–95% quality, JPG output looks virtually identical while opening on every Windows PC, Android phone, and web portal." },
      { q: "Are my personal iPhone photos sent to a server?", a: "No. Everything runs locally inside your browser tab." },
    ],
  },
  "image-converter": {
    whatItDoes: "All-in-one browser image converter supporting JPG, PNG, WebP, GIF, BMP, HEIC/HEIF, and DNG previews with live controls for output format (JPG/PNG/WebP), quality, max width resolution, transparency background color, and before/after file size.",
    howToUse: [
      "Drop any supported image (JPG, PNG, WebP, GIF, BMP, HEIC, or DNG).",
      "Pick output format: JPG, PNG, or WebP.",
      "Tune Quality (%) to compress file size or select a Max Width resolution preset.",
      "Preview the result and click Download.",
    ],
    formatsAndLimits: [
      "Animated GIFs convert their first frame to a static JPG, PNG, or WebP image.",
      "Transparent PNG/WebP areas fill with your chosen background color when exported to JPG.",
    ],
    privacy: "100% browser-side processing — images never leave your device.",
    faqs: [
      { q: "Which format gives the smallest file size for websites?", a: "WebP at 75%–85% quality usually delivers the smallest file size with crisp detail." },
      { q: "Can I resize photos for exam or job portal forms?", a: "Yes. Use Max Width (1280px or 800px) combined with the Quality slider and watch the live KB/MB readout." },
      { q: "Are my images uploaded or stored?", a: "Never — everything processes locally inside your browser." },
    ],
  },

  "cgpa-calculator": {
    whatItDoes: "CGPA to % converts grades using CBSE (×9.5), VTU ((−0.75)×10), Anna University (×10), 4.0, and 5.0 scale presets.",
    howToUse: ["Select your formula preset.", "Enter your CGPA.", "Click Copy to copy the percentage."],
    formatsAndLimits: ["Always double-check your university marksheet for official conversion rules."],
    privacy: "Runs locally in your browser; grades are never stored.",
    faqs: [
      { q: "Why are multiple presets shown?", a: "Different Indian and international universities publish different conversion multipliers." },
    ],
  },

  // ── 6. DEV & AI TOOLS (26) ─────────────────────────────────────────────────
  "llm-token-cost": {
    whatItDoes: "Estimates prompt token count and API cost using editable input/output pricing per 1 million tokens for OpenAI, Anthropic Claude, and Google Gemini workflows.",
    howToUse: ["Paste your prompt, article, or source file.", "Enter your chosen model's current input and output $ per 1M tokens.", "Adjust expected output tokens to see approximate total cost."],
    formatsAndLimits: ["Uses a fast heuristic tokenizer (~4 chars/token weighted for code punctuation). Exact counts vary slightly by model tokenizer."],
    privacy: "Your prompt never leaves your browser — zero API calls are made.",
    faqs: [
      { q: "Is this token count 100% identical to OpenAI tiktoken?", a: "It is a close directional estimate for quick budgeting. Always verify final billing on your provider dashboard." },
      { q: "Why are prices editable?", a: "LLM providers update pricing frequently, so editable fields keep estimates accurate without stale hardcoded rates." },
      { q: "Are prompts uploaded to any AI model?", a: "No. Everything runs strictly in client-side JavaScript." },
    ],
  },
  "curl-to-code": {
    whatItDoes: "Parses raw cURL commands (method, URL, headers, Basic Auth, and JSON/raw bodies) and outputs ready-to-paste JavaScript Fetch, Axios, Python requests, Go net/http, or PHP cURL snippets.",
    howToUse: ["Paste a single-line or backslash-continued cURL command.", "Choose JS Fetch, Axios, Python, Go, or PHP.", "Click Copy to paste directly into your project."],
    formatsAndLimits: ["Supports -X/--request, -H/--header, -d/--data/--data-raw, and -u/--user flags."],
    privacy: "Parsing happens locally — replace live API tokens before sharing generated snippets.",
    faqs: [
      { q: "Does it handle multiline cURL copied from DevTools?", a: "Yes. Backslash line continuations are cleaned automatically." },
      { q: "Which languages are supported?", a: "JavaScript Fetch, Axios, Python requests, Go net/http, and PHP cURL." },
      { q: "Are my Authorization headers sent anywhere?", a: "Never. Zero network requests are made." },
    ],
  },
  "json-to-ts-zod": {
    whatItDoes: "Converts any valid JSON payload into clean nested TypeScript interfaces or runtime Zod validation schemas with automatic email, URL, integer, and array inference.",
    howToUse: ["Paste a sample JSON response.", "Toggle between TypeScript and Zod Schema.", "Set your Root type name and copy the generated output."],
    formatsAndLimits: ["Empty arrays infer as unknown[]; nested objects generate named child interfaces."],
    privacy: "Runs purely in browser memory with zero server uploads.",
    faqs: [
      { q: "Does Zod mode infer email and URL strings?", a: "Yes. Sample email and HTTP URL values automatically emit z.string().email() and z.string().url()." },
      { q: "Can it handle nested objects and arrays?", a: "Yes, nested objects recursively emit separate interfaces or nested z.object() blocks." },
      { q: "Is this useful for Next.js and tRPC?", a: "Yes — copy generated Zod schemas directly into API routes, React Hook Form, or Server Actions." },
    ],
  },
  "json-to-go-pydantic": {
    whatItDoes: "Transforms sample JSON payloads into idiomatic Go structs with json struct tags or Python Pydantic BaseModel classes.",
    howToUse: ["Paste your JSON payload.", "Choose Go Struct or Python Pydantic.", "Customize the root struct/class name and click Copy."],
    formatsAndLimits: ["Numbers without decimals map to int; decimals map to float64 (Go) or float (Python)."],
    privacy: "All parsing happens inside your browser tab.",
    faqs: [
      { q: "Does Go mode handle ID and URL naming conventions?", a: "Yes. Keys ending in id or url convert to Go-idiomatic ID and URL field names." },
      { q: "What Pydantic version does the output target?", a: "Standard Pydantic v2-compatible BaseModel classes using Python type annotations." },
      { q: "Are null JSON fields safe?", a: "Nulls map cleanly to any in Go and Optional[Any] = None in Python." },
    ],
  },
  "tailwind-css-converter": {
    whatItDoes: "Converts common Tailwind utility classes (flex, grid, spacing, typography, radius, shadows, positioning) into plain CSS rules — or maps basic CSS declarations back into Tailwind classes.",
    howToUse: ["Select Tailwind → CSS or CSS → Tailwind.", "Paste your utility class string or CSS rules.", "Click Copy Output."],
    formatsAndLimits: ["Unmapped custom/arbitrary classes are noted in a CSS comment so nothing is silently dropped."],
    privacy: "Instant local lookup with zero external requests.",
    faqs: [
      { q: "Does it handle numeric spacing like p-6 or gap-4?", a: "Yes. Standard 0.25rem spacing multipliers convert accurately in both directions." },
      { q: "What happens to unknown Tailwind plugins or colors?", a: "They are listed clearly inside an /* Unmapped classes */ comment for manual review." },
      { q: "Does it work with Tailwind v3 and v4?", a: "Yes for standard layout, spacing, sizing, typography, and border-radius utilities." },
    ],
  },
  "llm-prompt-formatter": {
    whatItDoes: "Formats role, task, file path, and source code into structured Markdown or Claude-friendly XML prompts complete with an approximate token count.",
    howToUse: ["Fill in Role, Task, File Path, and Language.", "Paste your code snippet.", "Pick Markdown or XML Tags and click Copy Prompt."],
    formatsAndLimits: ["Works for ChatGPT, Claude, Gemini, Cursor, and local LLMs."],
    privacy: "Your source code stays strictly inside your browser tab.",
    faqs: [
      { q: "When should I use XML tags vs Markdown?", a: "XML tags (<role>, <file>) work especially well for separating long code context in Claude prompts; Markdown is universal." },
      { q: "Does it call any LLM API?", a: "No. It simply formats your prompt locally for fast copy-pasting." },
      { q: "Is the token estimate exact?", a: "It is an approximate heuristic to help you stay inside context limits." },
    ],
  },
  "json-diff": {
    whatItDoes: "Compares two JSON payloads structurally (ignoring whitespace and key ordering) and lists every added, removed, and changed JSON path.",
    howToUse: ["Paste original JSON in A and modified JSON in B.", "Review color-coded added, removed, and changed paths immediately."],
    formatsAndLimits: ["Requires valid JSON on both sides; syntax errors are shown clearly."],
    privacy: "Compares locally inside your browser with zero uploads.",
    faqs: [
      { q: "Does key order cause false differences?", a: "No. Diffing compares keys structurally regardless of property order." },
      { q: "Does it support nested arrays and objects?", a: "Yes. Paths display cleanly like $.items[0].price." },
      { q: "Can I compare API responses safely?", a: "Yes — nothing leaves your device." },
    ],
  },
  "jwt-decoder": {
    whatItDoes: "Base64URL-decodes JSON Web Token (JWT) headers and payload claims locally and checks expiration timestamps (exp) against your current clock.",
    howToUse: ["Paste a 3-part dot-separated JWT.", "Inspect decoded Header and Payload JSON.", "Check the expiry timestamp note below the payload."],
    formatsAndLimits: ["Inspection only — does NOT verify cryptographic signatures (requires your secret/public key)."],
    privacy: "Runs completely client-side with zero network requests.",
    faqs: [
      { q: "Does this verify whether a JWT signature is genuine?", a: "No. Decoding only reads the base64url claims; always verify signatures server-side with your signing key." },
      { q: "Why should I avoid pasting live production tokens?", a: "Even on client-side tools, treating active session tokens cautiously is good security hygiene." },
      { q: "Does it support UTF-8 characters inside claims?", a: "Yes, decoded with TextDecoder for clean UTF-8 output." },
    ],
  },
  "xml-yaml-to-json": {
    whatItDoes: "Converts XML to JSON via your browser's native DOMParser, parses simple nested YAML into JSON, or serializes JSON back into clean YAML.",
    howToUse: ["Pick XML → JSON, YAML → JSON, or JSON → YAML.", "Paste your input payload.", "Copy the converted output."],
    formatsAndLimits: ["YAML parser supports common maps, nested blocks, scalars, comments, and simple lists (not advanced YAML anchors/tags)."],
    privacy: "No files or configs are sent to any server.",
    faqs: [
      { q: "Are XML attributes preserved?", a: "Yes. XML attributes appear under an @attributes object." },
      { q: "Does it handle Kubernetes or Docker Compose YAML?", a: "It works well for standard nested maps and string lists; complex anchors should use a full YAML library." },
      { q: "Can I convert JSON back to YAML?", a: "Yes — switch to the JSON → YAML tab." },
    ],
  },
  "csv-to-json-sql": {
    whatItDoes: "Parses RFC-style CSV rows (including quoted fields with commas) into a JSON array or ready-to-run SQL INSERT INTO statements.",
    howToUse: ["Paste CSV text with a header row.", "Choose JSON Array or SQL INSERT (and set your table name).", "Click Copy."],
    formatsAndLimits: ["Numeric fields are left unquoted in SQL; single quotes are escaped automatically ('')."],
    privacy: "Spreadsheet rows stay strictly inside your browser.",
    faqs: [
      { q: "Does it handle commas inside quoted CSV cells?", a: "Yes. Quoted fields and escaped double quotes are parsed properly." },
      { q: "Can I customize the SQL table name?", a: "Yes. Edit the Table name input whenever SQL INSERT mode is active." },
      { q: "Are headers sanitized for SQL?", a: "Yes, non-alphanumeric characters in column names convert to underscores." },
    ],
  },
  "css-flex-grid-gen": {
    whatItDoes: "Visual playground for CSS Flexbox and CSS Grid layouts with live interactive previews and clean copy-ready CSS output.",
    howToUse: ["Pick Flex or Grid mode.", "Adjust justify-content, align-items, columns, and gap.", "Click Copy CSS."],
    formatsAndLimits: ["Outputs standard modern CSS with zero vendor prefixes required."],
    privacy: "Runs purely in your browser.",
    faqs: [
      { q: "When should I use Flexbox vs Grid?", a: "Use Flexbox for 1D rows/columns and alignment; use Grid for 2D rows and columns." },
      { q: "Can I use minmax(0, 1fr) in responsive layouts?", a: "Yes — Grid output uses repeat(N, minmax(0, 1fr)) to prevent overflow." },
      { q: "Is Tailwind also supported?", a: "Paste the generated CSS into our Tailwind ↔ CSS Converter anytime." },
    ],
  },
  "css-shadow-gradient-gen": {
    whatItDoes: "Interactive builder for smooth CSS box-shadow depth effects and two-color linear gradients with live preview sliders and instant CSS copy.",
    howToUse: ["Toggle Box Shadow or Linear Gradient.", "Drag sliders or pick start/end colors.", "Click Copy to grab the exact CSS property."],
    formatsAndLimits: ["Outputs standard CSS3 box-shadow and linear-gradient syntax."],
    privacy: "Client-side only with zero tracking.",
    faqs: [
      { q: "What makes a modern UI shadow look natural?", a: "Low opacity (8%–18%) combined with soft blur (20px–32px) and subtle vertical offset." },
      { q: "Can I preview gradients diagonally?", a: "Yes — drag the Angle slider from 0° to 360°." },
      { q: "Does the shadow match dark themes?", a: "Try slightly higher opacity or darker borders on dark surfaces for crisp depth." },
    ],
  },
  "svg-to-jsx": {
    whatItDoes: "Optimizes raw SVG markup by stripping comments, XML headers, and whitespace, then converts attributes into clean camelCase React JSX/TSX components.",
    howToUse: ["Paste raw SVG code.", "Switch between SVG → React JSX or Optimize SVG.", "Check bytes saved and copy."],
    formatsAndLimits: ["Converts class → className and hyphenated SVG props (stroke-width → strokeWidth)."],
    privacy: "Runs locally with zero uploaded icon assets.",
    faqs: [
      { q: "Does it spread props onto the <svg> element?", a: "Yes — JSX output includes {...props} so you can pass className, width, or aria attributes." },
      { q: "Are XML comments and editor metadata stripped?", a: "Yes, keeping bundle size smaller." },
      { q: "Can I optimize without converting to React?", a: "Yes — pick Optimize SVG mode." },
    ],
  },
  "color-contrast-checker": {
    whatItDoes: "Converts HEX colors into RGB, HSL, and modern OKLCH values while computing live WCAG 2.1 contrast ratios with AA and AAA pass/fail badges.",
    howToUse: ["Pick or type Foreground and Background HEX colors.", "Review the readability preview and WCAG badges.", "Click any RGB, HSL, or OKLCH card to copy."],
    formatsAndLimits: ["Supports 3-digit (#fff) and 6-digit (#263022) HEX inputs."],
    privacy: "Pure client-side math.",
    faqs: [
      { q: "What contrast ratio does WCAG AA require?", a: "At least 4.5:1 for normal body text and 3.0:1 for large text (18pt+ or bold 14pt+)." },
      { q: "Why is OKLCH useful?", a: "OKLCH is perceptually uniform, making consistent Tailwind v4 and CSS design systems easier." },
      { q: "What is WCAG AAA?", a: "Enhanced contrast requiring 7.0:1 for normal text." },
    ],
  },
  "meta-og-generator": {
    whatItDoes: "Live preview builder for SEO meta tags, Open Graph (WhatsApp/LinkedIn/Facebook), and Twitter/X cards with one-click copyable HTML.",
    howToUse: ["Enter your page title, URL, description, and 1200×630 OG image URL.", "Check the live search snippet preview.", "Click Copy HTML."],
    formatsAndLimits: ["Recommended image size: 1200×630 px PNG or JPG under 300 KB for fast WhatsApp previews."],
    privacy: "Everything generates locally in your browser.",
    faqs: [
      { q: "Why don't my links show images on WhatsApp?", a: "Ensure og:image uses a full HTTPS URL, returns 200 OK, and stays under ~300 KB." },
      { q: "Are Twitter Card tags included?", a: "Yes, summary_large_image tags are generated automatically." },
      { q: "What title length works best?", a: "Around 50–60 characters for titles and 140–160 characters for descriptions." },
    ],
  },
  "html-entity-encoder": {
    whatItDoes: "Safely escapes reserved HTML characters (<, >, &, quotes) into HTML entities or decodes encoded entities back into readable plain text.",
    howToUse: ["Paste code or HTML text.", "Click Encode Entities or Decode Entities.", "Copy the output."],
    formatsAndLimits: ["Escapes &, <, >, \", and ' cleanly."],
    privacy: "Runs locally in your browser tab.",
    faqs: [
      { q: "Why escape HTML before displaying user input?", a: "Escaping prevents broken markup and mitigates cross-site scripting (XSS) risks when inserting text into HTML." },
      { q: "Does decoding handle numeric entities like &#39;?", a: "Yes — uses the browser's built-in entity decoder." },
      { q: "Is any text sent to a backend?", a: "No." },
    ],
  },
  "cron-explainer": {
    whatItDoes: "Translates 5-field Linux cron expressions into plain English with quick one-click presets for common schedules.",
    howToUse: ["Pick a preset pill or type a 5-field cron expression.", "Read the human-readable schedule explanation below."],
    formatsAndLimits: ["Uses standard 5-field syntax: minute hour day-of-month month day-of-week."],
    privacy: "Runs purely client-side.",
    faqs: [
      { q: "What does 0 9 * * 1-5 mean?", a: "Run at 09:00 AM every weekday (Monday through Friday)." },
      { q: "What does */15 in the minute field mean?", a: "Every 15 minutes (at :00, :15, :30, and :45)." },
      { q: "Are seconds (6-field cron) supported?", a: "This tool targets standard 5-field Unix/Linux cron." },
    ],
  },
  "sql-formatter": {
    whatItDoes: "Beautifies compact or messy SQL queries into clean uppercase clause blocks (SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY) or minifies them back onto one line.",
    howToUse: ["Paste your MySQL or PostgreSQL query.", "Click Format SQL or Minify.", "Click Copy."],
    formatsAndLimits: ["Handles common SELECT, JOIN, INSERT, UPDATE, DELETE, and CREATE TABLE queries."],
    privacy: "Queries stay strictly inside your browser.",
    faqs: [
      { q: "Does it modify string literals or run the query?", a: "No — it formats text only with zero database connection." },
      { q: "Is it safe for production SQL snippets?", a: "Yes, nothing leaves your device." },
      { q: "Can I minify formatted SQL back to one line?", a: "Yes — click Minify." },
    ],
  },
  "regex-tester": {
    whatItDoes: "Live JavaScript regular expression tester with customizable flags (g, i, m, s, u), instant match extraction, and clear syntax error reporting.",
    howToUse: ["Enter your regex pattern and flags.", "Paste sample text.", "Review every matched substring highlighted below."],
    formatsAndLimits: ["Uses native JavaScript RegExp engine."],
    privacy: "All test strings remain strictly inside your browser.",
    faqs: [
      { q: "What do the flags g and i mean?", a: "g finds all matches (global) instead of stopping at the first; i makes matching case-insensitive." },
      { q: "Why does my pattern throw an error?", a: "Check unescaped brackets, parentheses, or invalid character ranges." },
      { q: "Can I test emails, URLs, and phone numbers?", a: "Yes — paste any sample text and pattern." },
    ],
  },
  "chmod-calculator": {
    whatItDoes: "Interactive Linux file permission calculator converting Owner/Group/Others Read, Write, and Execute checkboxes into octal codes (755, 644), symbolic notation, and chmod commands.",
    howToUse: ["Toggle Read (4), Write (2), and Execute (1) boxes for Owner, Group, and Others.", "Read the octal code and symbolic string.", "Click Copy Command."],
    formatsAndLimits: ["Standard 3-digit Unix permissions (000–777)."],
    privacy: "Runs locally in your browser.",
    faqs: [
      { q: "When should I use chmod 644 vs 755?", a: "644 (rw-r--r--) is standard for regular files; 755 (rwxr-xr-x) is standard for directories and executable scripts." },
      { q: "Why should you avoid chmod 777?", a: "777 grants every user write and execute access, which creates a major security risk on shared or production servers." },
      { q: "What do r, w, and x stand for?", a: "Read (4), Write (2), and Execute (1) — summed together for each permission group." },
    ],
  },
  "docker-gitignore-gen": {
    whatItDoes: "Generates clean starter Dockerfile and .gitignore templates tailored for Next.js, Python/FastAPI, Go, Rust, and Vite apps.",
    howToUse: ["Select your stack tab.", "Copy the multi-stage Dockerfile and matching .gitignore directly into your repo."],
    formatsAndLimits: ["Templates use lightweight Alpine/Slim base images for smaller containers."],
    privacy: "Instant local generation with zero sign-up.",
    faqs: [
      { q: "Why use multi-stage Docker builds?", a: "Multi-stage builds keep build tools out of the final runtime image, shrinking size and attack surface." },
      { q: "Should I commit .env files to Git?", a: "Never — every generated .gitignore excludes .env and local secret files." },
      { q: "Can I customize ports and versions?", a: "Yes — adjust EXPOSE ports or base image tags after copying." },
    ],
  },
  "unix-timestamp": {
    whatItDoes: "Displays a live ticking current Unix epoch clock and converts Unix timestamps (in seconds or milliseconds) into ISO 8601 UTC and local human dates.",
    howToUse: ["Click Use Now to grab the current epoch or paste any timestamp.", "Inspect UTC ISO 8601 and local formatted time below."],
    formatsAndLimits: ["Automatically detects 10-digit seconds versus 13-digit milliseconds."],
    privacy: "Runs purely on your device clock.",
    faqs: [
      { q: "What is Unix epoch time?", a: "The count of seconds (or milliseconds) elapsed since January 1, 1970 00:00:00 UTC." },
      { q: "Does it auto-detect milliseconds?", a: "Yes — timestamps above 100 billion are treated as milliseconds." },
      { q: "Is UTC different from local time?", a: "Yes; Local Time adjusts automatically to your browser's system timezone." },
    ],
  },
  "hash-generator": {
    whatItDoes: "Computes MD5, SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic digests simultaneously inside your browser using native Web Crypto and RFC-1321 MD5.",
    howToUse: ["Type or paste your input text.", "Copy any generated digest (MD5, SHA-1, SHA-256, SHA-384, SHA-512)."],
    formatsAndLimits: ["MD5 and SHA-1 are useful only for legacy checksums — use SHA-256+ for security integrity checks, and Bcrypt/Argon2 for passwords."],
    privacy: "Everything hashes locally in your browser — never uploaded.",
    faqs: [
      { q: "Can I reverse a SHA-256 hash?", a: "No. Cryptographic hashes are one-way digests." },
      { q: "Should I use MD5 to store passwords?", a: "Never — use a slow salted password hash like Bcrypt (available in our Bcrypt tool)." },
      { q: "Does this match OpenSSL / Node crypto?", a: "Yes, standard UTF-8 input produces identical lowercase hex digests." },
    ],
  },
  "bcrypt-tool": {
    whatItDoes: "Generates salted bcrypt password hashes (cost rounds 6 to 12) and verifies plain passwords against existing $2a$/$2b$ hashes using pure-JS bcryptjs locally.",
    howToUse: ["Enter a password and choose cost rounds (10 is common).", "Click Generate Bcrypt Hash.", "Paste any hash below and click Verify to test a match."],
    formatsAndLimits: ["Cost round 12 runs noticeably slower in browsers because bcrypt is intentionally CPU-hard."],
    privacy: "Hashing and verification run strictly on your device with zero uploads.",
    faqs: [
      { q: "Why does generating the same password twice give different hashes?", a: "Bcrypt generates a unique random salt every time, protecting against rainbow-table attacks." },
      { q: "What cost factor is recommended?", a: "10–12 rounds is a common baseline balancing login speed and brute-force resistance." },
      { q: "Are my passwords sent to a server?", a: "Never — bcryptjs runs directly inside your browser tab." },
    ],
  },
  "ulid-nanoid-api-key": {
    whatItDoes: "Bulk generates lexicographically sortable Crockford Base32 ULIDs, compact URL-safe NanoIDs, and prefixed random hex API keys via Web Crypto.",
    howToUse: ["Choose ULID, NanoID, or API Key (with optional prefix like sk_live_).", "Adjust count (1–30), click Generate, and Copy All."],
    formatsAndLimits: ["Uses cryptographically secure crypto.getRandomValues entropy."],
    privacy: "Generated keys never leave your browser.",
    faqs: [
      { q: "Why use ULID instead of UUID?", a: "ULIDs embed a millisecond timestamp prefix so they sort chronologically inside database indexes." },
      { q: "What makes NanoID popular?", a: "NanoID is compact (21 chars), URL-safe, and offers strong collision resistance." },
      { q: "Are generated API keys safe for production apps?", a: "Yes — they use Web Crypto CSPRNG bytes. Store them safely in environment variables." },
    ],
  },
  "ssl-decoder": {
    whatItDoes: "Inspects public X.509 PEM SSL certificates locally in your browser, extracting Common Name, Organization, approximate validity dates, and embedded hostnames.",
    howToUse: ["Paste a public certificate starting with -----BEGIN CERTIFICATE-----.", "Inspect the extracted fields immediately."],
    formatsAndLimits: ["Heuristic PEM metadata viewer — never paste private keys (BEGIN PRIVATE KEY)."],
    privacy: "Decoded strictly inside browser memory with zero network calls.",
    faqs: [
      { q: "Is it safe to paste my public SSL certificate?", a: "Yes, public certificates are already served openly to every visitor — just never paste your private key." },
      { q: "Can it check live remote domains?", a: "Because it runs 100% browser-side with no server proxy, paste the PEM certificate text directly." },
      { q: "Does it validate the certificate trust chain?", a: "It extracts readable metadata only; use openssl verify for full CA chain validation." },
    ],
  },
};
