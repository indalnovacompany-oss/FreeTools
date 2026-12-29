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
  "cgpa-calculator": {
    whatItDoes: "CGPA to % converts grades using CBSE (×9.5), VTU ((−0.75)×10), Anna University (×10), 4.0, and 5.0 scale presets.",
    howToUse: ["Select your formula preset.", "Enter your CGPA.", "Click Copy to copy the percentage."],
    formatsAndLimits: ["Always double-check your university marksheet for official conversion rules."],
    privacy: "Runs locally in your browser; grades are never stored.",
    faqs: [
      { q: "Why are multiple presets shown?", a: "Different Indian and international universities publish different conversion multipliers." },
    ],
  },
};
