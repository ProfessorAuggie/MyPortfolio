"use client";

import React, { useState } from "react";
import { Mail, Check, Copy, ExternalLink } from "lucide-react";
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

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("professorauggie@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 pb-24 border-b border-border/40 font-hand relative">
      {/* Push Pin decoration at the top of contact section */}
      <div className="absolute top-4 left-1/2 -ml-3 w-6 h-6 rounded-full bg-red-pen shadow-md z-20 recruiter-hidden animate-wobble">
        <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-60"></div>
      </div>

      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-8 flex items-center gap-2">
          <Mail className="h-6 w-6 text-primary" />
          <span className="highlight hl-yellow">Let's Build Something</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Direct Email Card */}
          <div className="md:col-span-5 sketch-box p-6 bg-[var(--card)] flex flex-col justify-between space-y-6 relative">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-red-pen uppercase tracking-wider">
                Direct Communication
              </span>
              <h3 className="text-lg font-bold text-ink dark:text-foreground">Get In Touch</h3>
              <p className="text-xs text-pencil dark:text-slate-300 leading-relaxed">
                Whether you have a vacancy, want to talk system design, Web3 protocols, or competitive coding, feel free to write.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="mailto:professorauggie@gmail.com"
                className="w-full text-center py-2.5 bg-highlight-yellow text-ink border-2 border-border text-xs font-bold rounded-none shadow-sm hover:bg-yellow-400 hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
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
                    Copied Address!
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
          <div className="md:col-span-7 sketch-box p-6 bg-[var(--card)] space-y-4 relative">
            <div className="tape"></div>
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-ink dark:text-foreground">
              Social Networks
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {SOCIAL_LINKS.slice(0, 8).map((link, idx) => (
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
    </section>
  );
}
