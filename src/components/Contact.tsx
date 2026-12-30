import React, { useState } from "react";
import { NAV_LINKS } from "../content";
import Reveal from "./Reveal";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeaqeyaj";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status !== "idle") setStatus("idle");
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email and message.");
      return;
    }
    setStatus("sending");
    setFeedback("");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `Portfolio message from ${form.name}` })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || `Formspree returned ${res.status}`);
      setStatus("sent");
      setFeedback("Thanks — your message is on its way. I usually reply within a day or two.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong. Please email me directly instead.");
    }
  };

  return (
    <section id="contact" className="pt-24 sm:pt-32 lg:pt-40 pb-24">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14">
        <Reveal>
          <p className="mono-label text-accent mb-5">07 / GET IN TOUCH</p>
          <h2 className="display text-[clamp(3rem,8vw,7.4rem)] leading-[0.94] font-medium">
            Let&apos;s make something <span className="italic text-accent">useful.</span>
          </h2>
          <p className="mt-7 max-w-xl text-[16px] sm:text-[18px] leading-relaxed text-muted font-light">
            Hiring for AI, BI or Power Platform work? Have a messy reporting problem, an agent idea, or just want to
            swap notes on responsible AI? I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mt-14 sm:mt-20">
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="mono-label text-muted text-[9px] mb-2">EMAIL</p>
              <a
                href="mailto:yashwanthtadikonda@gmail.com"
                className="display text-[25px] sm:text-[30px] leading-tight border-b border-accent hover:text-accent transition-colors"
              >
                yashwanthtadikonda@gmail.com
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://linkedin.com/in/yashwanthtadikonda" target="_blank" rel="noopener noreferrer" className="mono-label text-[10px] px-4 py-2.5 border border-ink hover:bg-ink hover:text-cream transition-colors">
                LinkedIn ↗
              </a>
              <a href="https://github.com/yashwanth2510" target="_blank" rel="noopener noreferrer" className="mono-label text-[10px] px-4 py-2.5 border border-ink hover:bg-ink hover:text-cream transition-colors">
                GitHub ↗
              </a>
              <a href="https://learn.microsoft.com/en-gb/users/yashwanthtadikonda/credentials/89980377FAF68D21" target="_blank" rel="noopener noreferrer" className="mono-label text-[10px] px-4 py-2.5 border border-ink hover:bg-ink hover:text-cream transition-colors">
                DP-600 credential ↗
              </a>
            </div>
            <p className="text-[13px] text-muted leading-relaxed font-light max-w-sm">
              Based in India · Open to conversations about enterprise AI, analytics and adoption.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7">
            <form onSubmit={submit} className="paper-card p-6 sm:p-8 space-y-5" noValidate>
              <p className="mono-label text-accent text-[9px]">OR SEND A NOTE</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="mono-label text-muted text-[9px] block mb-2">YOUR NAME</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="What should I call you?"
                    className="w-full bg-paper border border-rule px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mono-label text-muted text-[9px] block mb-2">YOUR EMAIL</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@company.com"
                    className="w-full bg-paper border border-rule px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mono-label text-muted text-[9px] block mb-2">MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell me what you're working on..."
                  className="w-full bg-paper border border-rule px-3.5 py-2.5 text-sm focus:border-accent focus:outline-none resize-y"
                />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-6 py-3 bg-ink text-cream text-[13px] font-semibold border border-ink hover:bg-accent hover:border-accent transition-colors disabled:opacity-60"
                >
                  {status === "sending" ? "Sending..." : "Send message ↗"}
                </button>
                <p role="status" aria-live="polite" className={`text-[12.5px] ${status === "error" ? "text-accent" : "text-muted"}`}>
                  {feedback}
                </p>
              </div>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 sm:mt-28 border-t border-rule pt-8 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="display text-2xl italic">Yashwanth Tadikonda<span className="text-accent">.</span></p>
            <p className="mono-label text-muted text-[9px] mt-2">MAKING AI WORK FOR BUSINESS · © 2026</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="mono-label text-muted text-[9px] hover:text-accent transition-colors">
                {link.label.toUpperCase()}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </section>
  );
}
