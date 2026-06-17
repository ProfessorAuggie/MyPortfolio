"use client";

import React, { useState } from "react";
import { Mail, Check, Copy, ExternalLink } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";

// Custom Icon SVG imports to match original details
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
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
      strokeWidth="2.5"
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
    <section id="contact" className="py-16 pb-24 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Block */}
        <h2 className="text-2xl md:text-3xl font-heading bg-comic-blue text-black px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform -rotate-1 inline-block select-none mb-10">
          Let&apos;s Build Something
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Direct Email Card */}
          <div className="md:col-span-5 border-3 border-black bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Themed Accent line */}
            <div className="absolute top-0 left-0 w-2 h-full bg-comic-blue select-none" />

            <div className="space-y-3 pl-2">
              <span className="text-[10px] font-heading font-extrabold text-comic-pink uppercase tracking-wider select-none">
                Direct Communication
              </span>
              <h3 className="text-lg font-heading font-extrabold text-foreground select-none">Get In Touch</h3>
              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                Whether you have a vacancy, want to talk system design, Web3 protocols, or competitive coding, feel free to write.
              </p>
            </div>

            <div className="space-y-3 pl-2 select-none">
              <a
                href="mailto:professorauggie@gmail.com"
                className="w-full text-center py-2.5 bg-comic-blue text-black border-2 border-black text-xs font-heading font-extrabold rounded-lg shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
              >
                <Mail className="h-4 w-4" />
                Send Direct Email
              </a>

              <button
                onClick={handleCopy}
                className="w-full text-center py-2.5 bg-white dark:bg-zinc-950 text-foreground border-2 border-black text-xs font-heading font-extrabold rounded-lg shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-2 focus:outline-none"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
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
          <div className="md:col-span-7 border-3 border-black bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-[4px_4px_0px_#000] space-y-4">
            <h3 className="text-xs uppercase font-heading tracking-wider font-extrabold text-foreground select-none">
              Social Networks
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {SOCIAL_LINKS.slice(0, 8).map((link, idx) => (
                <a
                  key={idx}
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border-2 border-black bg-gray-50 dark:bg-zinc-900/50 flex items-center justify-between group shadow-[2px_2px_0px_#000] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_#000] transition-all focus:outline-none"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="h-7 w-7 rounded-md border-2 border-black bg-comic-yellow text-black flex items-center justify-center transition-colors shrink-0 shadow-[1px_1px_0px_#000] select-none">
                      {link.icon === "Linkedin" ? (
                        <LinkedinIcon className="h-4 w-4 fill-current" />
                      ) : link.icon === "Github" ? (
                        <GithubIcon className="h-4 w-4" />
                      ) : (
                        <span className="text-[10px] font-heading font-bold">#</span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-heading font-extrabold text-foreground block truncate">
                        {link.name}
                      </span>
                      <span className="text-[9px] font-mono text-muted-foreground block truncate">
                        @{link.handle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0 select-none" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
