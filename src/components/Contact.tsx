"use client";

import React, { useState } from "react";
import { Mail, Check, Copy, ExternalLink, Send } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const GAS_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzseeH7s2aH-M-KKBV1nnVddqG8jJnnDSXctjWq5gjYmNN24cnEqBde9-4-DaN_N8NV0g/exec";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "", website: "" });
  // status: idle | loading | success | error
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleCopy = () => {
    navigator.clipboard.writeText("professorauggie@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      // GAS blocks preflight (OPTIONS) requests caused by Content-Type: application/json.
      // Using mode: "no-cors" + text/plain avoids the preflight check.
      // The body is still valid JSON — GAS parses it fine server-side.
      // An opaque (no-cors) response cannot be inspected, so no-exception = success.
      await fetch(GAS_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          website: formData.website, // honeypot — should be empty
        }),
      });

      setStatus("success");
      setFormData({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "", website: "" });
    setStatus("idle");
  };

  return (
    <section id="contact" className="py-16 pb-24 border-b border-border/40 font-hand relative">
      {/* Push Pin decoration at the top of contact section */}
      <div className="absolute top-4 left-1/2 -ml-3 w-6 h-6 rounded-full bg-red-pen shadow-md z-20 recruiter-hidden animate-wobble">
        <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-60"></div>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <Mail className="h-6 w-6 text-primary" />
          <span className="highlight hl-yellow">Ping Me!</span>
        </h2>
        <p className="text-pencil dark:text-slate-400 text-xs mb-8 font-hand">
          I&apos;ll reply as soon as I figure out why line 42 is throwing an error.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">

          {/* Left: Quirky Contact Form */}
          <div className="md:col-span-7 sketch-box p-6 bg-[var(--card)] relative">
            <div className="tape recruiter-hidden"></div>

            {/* Success overlay */}
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="text-5xl font-hand font-bold text-highlight-green animate-bounce">200</div>
                <h3 className="text-2xl font-bold text-ink dark:text-foreground">Request OK!</h3>
                <p className="text-sm text-pencil dark:text-slate-400">
                  ✅ Message sent successfully! I&apos;ll reply after coffee ☕
                </p>
                <button
                  onClick={handleReset}
                  className="sketch-box px-6 py-2 text-sm font-bold hover:bg-highlight-yellow/30 text-ink transition-all cursor-pointer mt-2"
                >
                  Send another payload
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot — hidden from real users, catches bots */}
                <input
                  type="text"
                  name="website"
                  id="website"
                  style={{ display: "none" }}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  tabIndex={-1}
                />

                {/* Name field */}
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-ink dark:text-foreground">
                    What does your compiler call you?
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Name / Gamer Tag / Stack Overflow username…"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-b-2 border-pencil dark:border-slate-600 focus:border-red-pen outline-none px-2 py-1.5 text-sm font-hand placeholder-pencil/40 dark:placeholder-slate-500 transition-colors text-ink dark:text-foreground"
                  />
                </div>

                {/* Email field */}
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-ink dark:text-foreground">
                    Where do I send the (non-spam) reply?
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Email Address (or a very professional-looking one)"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-b-2 border-pencil dark:border-slate-600 focus:border-red-pen outline-none px-2 py-1.5 text-sm font-hand placeholder-pencil/40 dark:placeholder-slate-500 transition-colors text-ink dark:text-foreground"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-sm font-bold mb-1.5 text-ink dark:text-foreground">
                    What&apos;s the tea? ☕
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Offer me a job, talk system design, point out a typo, or just say hi…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-2 border-pencil dark:border-slate-600 focus:border-red-pen rounded-none outline-none p-3 text-sm font-hand placeholder-pencil/40 dark:placeholder-slate-500 resize-none transition-colors text-ink dark:text-foreground"
                  />
                </div>

                {/* Error feedback */}
                {status === "error" && (
                  <p className="text-xs text-red-pen font-hand font-bold">
                    ❌ Failed to send message. Check your connection and try again.
                  </p>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] text-pencil dark:text-slate-500 italic">
                    * No spam, no trackers. Just genuine human communication.
                  </span>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="sketch-box px-6 py-2.5 bg-highlight-yellow text-ink font-bold text-sm hover:bg-yellow-400 hover:scale-102 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                  >
                    {status === "loading" ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Execute Submit()
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct email + Social links */}
          <div className="md:col-span-5 flex flex-col gap-5">

            {/* Direct Email Card */}
            <div className="sketch-box p-5 bg-[var(--card)] flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold text-red-pen uppercase tracking-wider">
                  {"// Direct Communication"}
                </span>
                <h3 className="text-sm font-bold text-ink dark:text-foreground">
                  Get In Touch
                </h3>
                <p className="text-xs text-pencil dark:text-slate-400 leading-relaxed">
                  Whether you have a vacancy, want to talk system design, Web3 protocols, or competitive coding — feel free to write.
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href="mailto:professorauggie@gmail.com"
                  className="w-full text-center py-2.5 bg-highlight-yellow text-ink border-2 border-border text-xs font-bold rounded-none hover:bg-yellow-400 hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                >
                  <Mail className="h-4 w-4" />
                  Send Direct Email
                </a>

                <button
                  onClick={handleCopy}
                  className="w-full text-center py-2.5 border-2 border-border hover:bg-highlight-blue/30 text-ink text-xs font-bold rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-red-pen" />
                      Copied Address! ✓
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-pencil" />
                      Copy Email Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Network List */}
            <div className="sketch-box p-5 bg-[var(--card)] space-y-3 relative flex-1">
              <div className="tape recruiter-hidden"></div>
              <h3 className="text-[10px] uppercase font-mono tracking-wider font-bold text-ink dark:text-foreground pt-1">
                {"// Find Me Online"}
              </h3>

              <div className="flex flex-col gap-2.5">
                {SOCIAL_LINKS.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-none border-2 border-border bg-black/5 dark:bg-white/5 flex items-center justify-between group hover:border-red-pen hover:bg-highlight-pink/15 hover:scale-102 transition-all focus:outline-none"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="h-7 w-7 rounded border border-border bg-secondary flex items-center justify-center text-pencil group-hover:text-red-pen transition-colors shrink-0">
                        {link.icon === "Linkedin" ? (
                          <LinkedinIcon className="h-4 w-4 fill-current" />
                        ) : link.icon === "Github" ? (
                          <GithubIcon className="h-4 w-4" />
                        ) : (
                          <span className="text-[10px] font-mono font-bold">#</span>
                        )}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-ink dark:text-foreground block truncate leading-none">
                          {link.name}
                        </span>
                        <span className="text-[9px] font-mono text-pencil dark:text-slate-400 block truncate mt-1 leading-none">
                          @{link.handle}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="h-3 w-3 text-pencil group-hover:text-red-pen transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
