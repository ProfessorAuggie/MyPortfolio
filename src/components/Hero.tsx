"use client";

import React, { useState, useEffect } from "react";
import { Download, CheckCircle2, Copy, X } from "lucide-react";
import { ROLES } from "@/data/portfolio";

const QUIRKY_LINES = [
  "<sudo make me a sandwich />",
  "<git blame someone_else />",
  "<undefined is not a function />",
  "<it works on my machine />",
  "<404: sleep not found />",
  "<rm -rf node_modules && pray />",
  "<have you tried turning it off? />",
  "<console.log('why???') />",
];

interface HeroProps {
  recruiterMode: boolean;
}

export default function Hero({ recruiterMode }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [quirkIndex, setQuirkIndex] = useState(0);
  const [quirkVisible, setQuirkVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const [rescueOpen, setRescueOpen] = useState(false);
  const [revealFace, setRevealFace] = useState(false);

  // Rotate roles every 3.5 s
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRescueOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Rotate quirky tagline every 5 s with a fade
  useEffect(() => {
    const interval = setInterval(() => {
      setQuirkVisible(false);
      setTimeout(() => {
        setQuirkIndex((prev) => (prev + 1) % QUIRKY_LINES.length);
        setQuirkVisible(true);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("professorauggie@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative flex flex-col lg:flex-row items-center justify-center min-h-[75vh] py-16 border-b border-border/40 overflow-hidden gap-12 px-4 md:px-6"
    >
      {/* ── Background doodles ── */}
      <svg
        className="absolute top-10 left-0 w-56 h-56 opacity-10 pointer-events-none dark:opacity-5"
        viewBox="0 0 100 100"
      >
        <circle cx="50" cy="50" r="40" fill="none" stroke="#8B4513" strokeWidth="2"
          strokeDasharray="5 2 4 3 6 1" transform="rotate(30 50 50)" />
        <circle cx="48" cy="52" r="38" fill="none" stroke="#8B4513" strokeWidth="1" opacity="0.5" />
      </svg>
      <svg
        className="absolute top-6 right-6 w-20 h-20 opacity-10 pointer-events-none dark:opacity-5 animate-wobble"
        viewBox="0 0 60 60" fill="none" stroke="#d32f2f" strokeWidth="1.5" strokeLinecap="round"
      >
        <path d="M10 30 Q 20 10 30 30 T 50 30" />
        <path d="M15 40 Q 25 25 35 40 T 55 40" opacity="0.5" />
      </svg>

      {/* ── Left: Text Content ── */}
      <div className="flex-1 z-10 text-center lg:text-left space-y-5 max-w-xl lg:max-w-none">

        {/* Rotating quirky tagline */}
        <div
          className="inline-block transform -rotate-2 recruiter-hidden"
          style={{ transition: "opacity 0.3s ease", opacity: quirkVisible ? 1 : 0 }}
        >
          <span className="text-xl md:text-2xl text-pencil dark:text-slate-300 font-hand font-bold">
            {QUIRKY_LINES[quirkIndex]}
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-hand font-bold text-ink dark:text-foreground leading-tight">
          Hi, I&apos;m <span className="highlight hl-yellow">Vaibhav.</span><br />
          I turn <span className="highlight hl-pink">caffeine</span> into<br />
          unexpected features.
        </h1>

        {/* Rotating role tag */}
        <div className="h-8 flex items-center justify-center lg:justify-start">
          <span className="text-lg md:text-xl font-hand text-red-pen font-bold">
            &lt;{ROLES[roleIndex]}/&gt;
          </span>
        </div>

        {/* Bio paragraph */}
        <p className="text-base md:text-lg text-pencil dark:text-slate-300 max-w-lg leading-relaxed mx-auto lg:mx-0 font-hand">
          A CSE Grad who survived 1000+ Data Structures &amp; Algorithms problems, and all I got
          was this lousy impostor syndrome. Fluent in Java, C++, and frantic 3 AM StackOverflow
          searches.
        </p>

        {/* CTA row */}
        <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start font-hand">
          {/* Primary — Rescue Me */}
          <button
            onClick={() => setRescueOpen(true)}
            className="sketch-box px-8 py-3 bg-highlight-yellow text-ink hover:bg-yellow-400 text-base font-bold rounded-none shadow-md hover:scale-102 transition-all flex items-center gap-1.5 cursor-pointer relative group"
          >
            <span className="relative z-10">Rescue Me (Hire Me)</span>
            <svg
              className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              preserveAspectRatio="none" viewBox="0 0 100 100"
            >
              <path d="M 5 50 Q 25 10 50 50 T 95 50" fill="none" stroke="#ffeb3b" strokeWidth="15" opacity="0.5" />
            </svg>
          </button>

          {/* Wobbly arrow */}
          <svg
            className="w-12 h-12 text-red-pen animate-wobble hidden sm:block shrink-0"
            fill="none" stroke="currentColor" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>

          {/* Secondary actions */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-block transform rotate-1 px-3 py-1 rounded border-2 border-dashed border-red-pen bg-highlight-yellow/10 text-red-pen text-xs font-hand font-bold animate-wobble recruiter-hidden">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse mr-1.5" />
              Open for 2026 Opportunities
            </div>
            <button
              onClick={handleCopyEmail}
              className="sketch-box px-5 py-2 hover:bg-highlight-pink/30 text-ink text-xs font-bold rounded-none transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <><CheckCircle2 className="h-4 w-4 text-red-pen" />Copied Email!</>
              ) : (
                <><Copy className="h-4 w-4 text-pencil" />Copy Email</>
              )}
            </button>
          </div>
        </div>

        {/* Post-it stats */}
        <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2 recruiter-hidden">
          <div className="post-it bg-[#fdfd96] p-3.5 text-center w-24 transform -rotate-2">
            <div className="text-xl font-bold font-hand text-ink">1000+</div>
            <div className="text-[10px] uppercase font-hand text-pencil leading-tight">Problems<br />Yelped At</div>
          </div>
          <div className="post-it bg-[#ffb7b2] p-3.5 text-center w-24 transform rotate-3">
            <div className="text-xl font-bold font-hand text-ink">4000+</div>
            <div className="text-[10px] uppercase font-hand text-pencil leading-tight">Humans<br />Survived</div>
          </div>
          <div className="post-it bg-[#b5ead7] p-3.5 text-center w-24 transform -rotate-1">
            <div className="text-xl font-bold font-hand text-ink">50+</div>
            <div className="text-[10px] uppercase font-hand text-pencil leading-tight">Brains<br />Corrupted</div>
          </div>
        </div>
      </div>

      {/* ── Right: Sketch Avatar ── */}
      <div className="flex-1 flex justify-center z-10">
        <div
          onClick={() => setRevealFace(!revealFace)}
          className="sketch-box p-4 bg-white dark:bg-slate-900 transform rotate-3 max-w-[300px] w-full relative cursor-pointer group select-none transition-all duration-300 hover:rotate-0 hover:scale-105"
        >
          <div className="tape" />

          <div className="border border-ink dark:border-slate-600 overflow-hidden bg-white dark:bg-slate-900 relative aspect-square w-full flex items-center justify-center">
            {revealFace ? (
              <picture>
                <source
                  type="image/webp"
                  srcSet="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px"
                />
                <source
                  type="image/jpeg"
                  srcSet="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px"
                />
                <img
                  src="assets/images/Vaibhav.jpeg"
                  alt="Vaibhav Kushwaha"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </picture>
            ) : (
              <svg viewBox="0 0 200 200" className="w-full h-auto stroke-ink dark:stroke-slate-200">
                {/* Head */}
                <path d="M 50 100 C 40 40, 160 40, 150 100 C 160 160, 40 160, 50 100 Z" fill="none" strokeWidth="3" />
                {/* Glasses */}
                <circle cx="80" cy="90" r="15" fill="none" strokeWidth="3" />
                <circle cx="120" cy="90" r="15" fill="none" strokeWidth="3" />
                <line x1="95" y1="90" x2="105" y2="90" strokeWidth="3" />
                {/* Bags under eyes */}
                <path d="M 70 110 Q 80 115 90 110" fill="none" strokeWidth="1" />
                <path d="M 110 110 Q 120 115 130 110" fill="none" strokeWidth="1" />
                {/* Eyes — staring into the void */}
                <circle cx="80" cy="90" r="3" className="fill-ink dark:fill-slate-200" />
                <circle cx="120" cy="90" r="3" className="fill-ink dark:fill-slate-200" />
                {/* Mouth — squiggly */}
                <path d="M 85 125 Q 100 135 115 125" fill="none" strokeWidth="3" />
                {/* Hair — messy */}
                <path d="M 40 80 Q 70 20 100 40 T 160 80 Q 130 30 100 50 T 40 80" fill="none" strokeWidth="3" />
                {/* Body / Hoodie */}
                <path d="M 60 150 C 40 180, 20 200, 20 200 L 180 200 C 180 200, 160 180, 140 150 Z" fill="none" strokeWidth="3" />
                <text x="68" y="185" fontFamily="'Kalam', cursive" fontSize="13" className="fill-ink dark:fill-slate-200" transform="rotate(-10 68 185)">&lt;panic/&gt;</text>
              </svg>
            )}
          </div>

          <p className="text-center mt-4 text-pencil dark:text-slate-400 text-sm font-hand">
            {revealFace ? "OMG it's me! (Click to sketch)" : "Me, compiling my code (Circa 2026)"}
          </p>
        </div>
      </div>

      {/* ── Rescue Mission Modal ── */}
      {rescueOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setRescueOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl h-[90vh] md:h-[85vh] overflow-hidden bg-[var(--card)] border-2 border-border sketch-box rounded-2xl flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-border bg-black/5 dark:bg-white/5 shrink-0">
              <h3 className="text-sm md:text-base font-bold font-hand text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-pen animate-wobble" />
                <span>Rescue Mission Dashboard (Credentials &amp; Skills)</span>
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none flex items-center gap-1 text-xs font-hand font-bold"
                  title="Download Resume PDF"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>
                <button
                  onClick={() => setRescueOpen(false)}
                  className="p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none"
                  title="Close Modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-6 bg-paper dark:bg-slate-900 font-hand">

              {/* Skills checklist */}
              <div className="flex-1 sketch-box p-6 bg-white dark:bg-slate-950 flex flex-col justify-between relative">
                <div className="absolute top-0 right-4 transform translate-y-[-10px] w-20 h-6 bg-highlight-yellow/50 shadow-sm rotate-2 pointer-events-none" />
                <div>
                  <h4 className="text-lg font-bold text-ink dark:text-slate-100 mb-4 underline decoration-wavy decoration-red-pen">
                    Skills Required for the Rescue
                  </h4>
                  <ul className="space-y-3.5 text-xs md:text-sm">
                    {[
                      { ok: true,  title: "Java & Spring Boot",                   note: "(Write once, debug everywhere. Bulletproof backend bridges.)" },
                      { ok: true,  title: "C++ & OOP",                            note: "(I manage my own memory. Garbage collector? I am the garbage collector.)" },
                      { ok: true,  title: "1000+ DSA Problems Solved",            note: "(Can optimize runtime to O(1) in high-pressure scenarios.)" },
                      { ok: true,  title: "Git & Teamwork",                       note: "(`git push --force` enthusiast, though I promise to use branch protection.)" },
                      { ok: true,  title: "Docker & System Design",               note: "(\"It works on my machine\" made portable. Ready to containerize everything.)" },
                      { ok: true,  title: "Frantic 3 AM StackOverflow Searches",  note: "(Fluent in copy-pasting obscure answers that fix production bugs.)" },
                      { ok: false, title: "VIM Exiting Mastery",                  note: "(Still pulling the plug on my laptop to exit a git merge commit edit.)" },
                    ].map((item, i) => (
                      <li key={i} className={`flex items-start gap-2 ${!item.ok ? "text-pencil dark:text-slate-500 line-through" : ""}`}>
                        <span className={`font-bold text-base shrink-0 ${item.ok ? "text-red-pen" : "text-pencil dark:text-slate-500"}`}>
                          {item.ok ? "✓" : "✗"}
                        </span>
                        <div>
                          <strong>{item.title}</strong>
                          <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">{item.note}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-dashed border-border/80 text-[10px] text-pencil dark:text-slate-400 italic">
                  Note: Stored in memory. Please hire soon to prevent memory leaks.
                </div>
              </div>

              {/* Resume Live Preview */}
              <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 border-2 border-border sketch-box overflow-hidden h-[45vh] md:h-auto">
                <div className="flex-1 w-full bg-black/10 relative">
                  <iframe
                    src="https://drive.google.com/file/d/1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC/preview"
                    className="absolute inset-0 w-full h-full border-none"
                    allow="autoplay"
                    title="Resume Preview"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
