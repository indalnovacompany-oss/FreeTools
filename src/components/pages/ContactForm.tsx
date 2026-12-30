"use client";

import { useState } from "react";
import { Send, CheckCircle2, Mail, Copy, Check } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Question");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 15) {
      setError("Please write a short message (at least 15 characters) so we can help you.");
      return;
    }

    // Open user's email client pre-filled with the message so it works reliably with zero server setup
    const mailtoBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
      `[iLove Free Tool] ${subject}`
    )}&body=${encodeURIComponent(mailtoBody)}`;

    setSubmitted(true);
    try {
      window.location.href = mailtoUrl;
    } catch {
      // Fallback confirmation remains visible
    }
  };

  const copySupportEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.supportEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <span className="w-12 h-12 mx-auto rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </span>
            <h2 className="text-xl font-bold text-[var(--ink)]">Ready to send!</h2>
            <p className="text-sm text-[var(--ink-2)] max-w-md mx-auto leading-relaxed">
              Your email app should open with your message pre-filled to{" "}
              <strong>{SITE_CONFIG.supportEmail}</strong>. If it didn&apos;t open automatically, copy our email address on the right and send it directly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
              className="px-4 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-semibold text-[var(--ink)] cursor-pointer"
            >
              Write another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-medium text-[var(--ink-2)] mb-1.5">
                  Full Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block text-xs font-medium text-[var(--ink-2)] mb-1.5">
                  Email Address
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-xs font-medium text-[var(--ink-2)] mb-1.5">
                Topic
              </label>
              <select
                id="c-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              >
                <option value="General Question">General Question</option>
                <option value="Bug Report">Report a Bug</option>
                <option value="Tool Suggestion">Suggest a New Tool</option>
                <option value="Privacy & Legal">Privacy &amp; Legal Inquiry</option>
                <option value="Business & Feedback">Feedback or Partnership</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-xs font-medium text-[var(--ink-2)] mb-1.5">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help, or describe the tool or issue..."
                className="w-full p-3.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] text-sm text-[var(--ink)] outline-none focus:border-[var(--primary)] resize-y"
              />
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>
            )}

            <button
              type="submit"
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        )}
      </div>

      <aside className="lg:col-span-5 space-y-4">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs text-[var(--ink-3)]">Official Email</div>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-sm font-semibold text-[var(--ink)] hover:text-[var(--primary)] transition"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={copySupportEmail}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] text-xs font-medium text-[var(--ink-2)] hover:border-[var(--primary)] transition cursor-pointer"
          >
            {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedEmail ? "Email copied" : "Copy email address"}
          </button>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 space-y-2 text-sm text-[var(--ink-2)] leading-relaxed">
          <h3 className="font-semibold text-[var(--ink)]">Response times</h3>
          <p>
            We typically reply to bug reports, feature suggestions, and legal/privacy questions within{" "}
            <strong>2–3 business days</strong>. Please never include passwords, bank details, or private PDF files in your message.
          </p>
        </div>
      </aside>
    </div>
  );
}
