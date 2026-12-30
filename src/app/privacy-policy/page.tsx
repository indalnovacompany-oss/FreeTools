import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";

const TITLE = "Privacy Policy";
const DESC = `Read how ${SITE_CONFIG.name} handles your files, browser storage, analytics, and third-party advertising cookies including Google AdSense.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: absoluteUrl("/privacy-policy") },
  openGraph: { title: `${TITLE} | ${SITE_CONFIG.name}`, description: DESC, url: absoluteUrl("/privacy-policy") },
};

export default function PrivacyPolicyPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Privacy Policy", item: absoluteUrl("/privacy-policy") },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 space-y-6">
      <JsonLd data={breadcrumb} />

      <header className="space-y-2 border-b border-[var(--line)] pb-6">
        <div className="font-mono text-xs text-[var(--ink-3)]">Last updated: December 30, 2026</div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">Privacy Policy</h1>
        <p className="text-sm text-[var(--ink-2)] leading-relaxed">
          Your privacy matters. This policy explains clearly what happens to your files, preferences, and data when you use{" "}
          <strong>{SITE_CONFIG.name}</strong> ({SITE_CONFIG.domain}).
        </p>
      </header>

      <div className="space-y-6 text-sm text-[var(--ink-2)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">1. How Your Files &amp; Inputs Are Processed</h2>
          <p>
            All 45 tools currently available on {SITE_CONFIG.name} run <strong>directly inside your web browser</strong> using client-side JavaScript (including libraries such as <code>pdf-lib</code>, <code>qrcode</code>, and <code>jsbarcode</code>).
          </p>
          <p>
            Because processing happens locally on your own device, your PDF documents, text snippets, numbers, QR payloads, passwords, and JSON inputs are <strong>not uploaded to or stored on our servers</strong>. Closing or refreshing your browser tab clears your temporary inputs from memory.
          </p>
          <p>
            If we introduce server-based tools in the future, we will clearly label them on the tool page and update this Privacy Policy to specify retention and automatic deletion windows.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">2. No Account or Personal Profile Required</h2>
          <p>
            You do not need to create an account, sign in, or share your name, phone number, or email address to use any tool on this site. If you voluntarily contact us via our{" "}
            <Link href="/contact" className="text-[var(--primary)] underline">Contact page</Link> or email, we use your contact details solely to reply to your inquiry.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">3. Local Storage &amp; Essential Site Preferences</h2>
          <p>
            To make the site comfortable to use, we store three small non-personal preferences in your browser&apos;s <code>localStorage</code>:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Theme preference</strong> (Light or Dark mode).</li>
            <li><strong>Language and country setting</strong> (used to format local currency in calculators).</li>
            <li><strong>Recently used tools</strong> (up to 4 tool IDs so you can return to them faster).</li>
          </ul>
          <p>This data stays inside your browser and can be cleared anytime through your browser settings.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">4. Third-Party Cookies &amp; Google AdSense</h2>
          <p>
            To keep {SITE_CONFIG.name} free to use, we may display advertisements served by third-party advertising networks, including <strong>Google AdSense</strong>.
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on your prior visits to this website or other websites on the internet.</li>
            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads tailored to your interests.</li>
            <li>
              You may opt out of personalized advertising anytime by visiting{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline">
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[var(--primary)] underline">
                www.aboutads.info
              </a>.
            </li>
            <li>You can also disable or clear cookies directly in your browser settings. Note that blocking advertising cookies does not stop our browser tools from working.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">5. Server Logs &amp; Hosting Infrastructure</h2>
          <p>
            Our website is hosted on modern cloud CDN infrastructure (Vercel). Like most websites, hosting servers may automatically record basic technical request information such as IP address, browser type, referring page, and timestamp for security, reliability, and abuse prevention.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">6. Children&apos;s Privacy</h2>
          <p>
            {SITE_CONFIG.name} does not knowingly collect personal information from children under 13. If you believe a child has submitted personal data to us via email, please contact us so we can promptly delete it.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--ink)]">7. Changes to This Policy &amp; Contact</h2>
          <p>
            We may update this Privacy Policy as we add new tools or features. Any updates will be reflected with a new &ldquo;Last updated&rdquo; date above. For privacy-related questions, email us at{" "}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-[var(--primary)] underline">
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            or visit our <Link href="/contact" className="text-[var(--primary)] underline">Contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
