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
      className="h-3.8 w-3.8"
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
      className="h-3.8 w-3.8"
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
    navigator.clipboard.writeText("vaibhavkushwaha.dev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 pb-24 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold font-sans tracking-tight mb-8 flex items-center gap-2">
          <Mail className="h-6 w-6 text-primary" />
          Let's Build Something
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Direct Email Card */}
          <div className="md:col-span-5 glass-panel p-6 rounded-xl border border-border flex flex-col justify-between space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold text-primary uppercase tracking-wider">
                Direct Communication
              </span>
              <h3 className="text-lg font-bold text-foreground">Get In Touch</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Whether you have a vacancy, want to talk system design, Web3 protocols, or competitive coding, feel free to write.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="mailto:vaibhavkushwaha.dev@gmail.com"
                className="w-full text-center py-2.5 bg-primary text-white text-xs font-semibold rounded-md shadow-md hover:bg-brand-600 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              >
                <Mail className="h-4 w-4" />
                Send Direct Email
              </a>

              <button
                onClick={handleCopy}
                className="w-full text-center py-2.5 border border-border hover:bg-secondary text-foreground text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    Copied Address!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-muted-foreground" />
                    Copy Email Address
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Network List */}
          <div className="md:col-span-7 glass-panel p-6 rounded-xl border border-border space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">
              Social Networks
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {SOCIAL_LINKS.slice(0, 8).map((link, idx) => (
                <a
                  key={idx}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border border-border bg-black/5 dark:bg-white/5 flex items-center justify-between group hover:border-primary/20 hover:bg-primary/5 transition-all focus:outline-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-7 w-7 rounded-md bg-secondary flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                      {link.icon === "Linkedin" ? (
                        <LinkedinIcon className="h-3.8 w-3.8 fill-current" />
                      ) : link.icon === "Github" ? (
                        <GithubIcon className="h-3.8 w-3.8" />
                      ) : (
                        <span className="text-[10px] font-mono font-bold">#</span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-semibold text-foreground block truncate">
                        {link.name}
                      </span>
                      <span className="text-[9px] font-mono text-muted-foreground block truncate">
                        @{link.handle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-3 w-3 text-muted-foreground/50 group-hover:text-primary transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
