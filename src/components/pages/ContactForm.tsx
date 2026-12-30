"use client";

import { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, MessageSquare } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Question");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <span className="w-12 h-12 mx-auto rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)] inline-flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </span>
            <h2 className="text-xl font-bold text-[var(--ink)]">Message received!</h2>
            <p className="text-sm text-[var(--ink-2)] max-w-md mx-auto leading-relaxed">
              Thanks, <strong>{name}</strong>. Your message about <strong>{subject}</strong> has been noted.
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
              <MessageSquare className="w-4 h-4" />
            </span>
            <h3 className="text-sm font-semibold text-[var(--ink)]">Response times</h3>
          </div>
          <p className="text-sm text-[var(--ink-2)] leading-relaxed">
            We typically reply to bug reports, feature suggestions, and legal/privacy questions within{" "}
            <strong>2–3 business days</strong>. Please never include passwords, bank details, or private PDF files in your message.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-subtle)] p-5 space-y-2 text-sm text-[var(--ink-2)] leading-relaxed">
          <h3 className="font-semibold text-[var(--ink)]">Helpful links</h3>
          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            <Link href="/privacy-policy" className="px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] transition">
              Terms
            </Link>
            <Link href="/disclaimer" className="px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-[var(--primary)] transition">
              Disclaimer
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
