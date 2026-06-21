"use client";

import React, { useState, useEffect } from "react";
import { Download, CheckCircle2, Copy, X, Zap, FileText } from "lucide-react";
import { ROLES, SKILLS, STATS } from "@/data/portfolio";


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

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [quirkIndex, setQuirkIndex] = useState(0);
  const [quirkVisible, setQuirkVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const [rescueOpen, setRescueOpen] = useState(false);
  const [revealFace, setRevealFace] = useState(false);
  const [activeTab, setActiveTab] = useState<"skills" | "resume">("skills");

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
          A CSE Grad who survived {STATS.dsaTotal.toLocaleString()}+ Data Structures &amp; Algorithms problems, and all I got
          was this lousy impostor syndrome. Fluent in Java, C++, and frantic 3 AM StackOverflow
          searches.
        </p>

        {/* CTA row */}
        <div className="flex flex-wrap gap-4 items-center justify-center lg:justify-start font-hand">
          {/* Primary — Rescue Me */}
          <button
            onClick={() => setRescueOpen(true)}
            className="sketch-box px-8 py-3 bg-highlight-yellow dark:bg-highlight-yellow text-ink dark:text-ink hover:bg-yellow-400 dark:hover:bg-yellow-300 text-base font-bold rounded-none shadow-md hover:scale-102 transition-all flex items-center gap-1.5 cursor-pointer relative group"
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
            <div className="text-xl font-bold font-hand text-ink">{STATS.dsaTotal.toLocaleString()}+</div>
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
            className="relative w-full max-w-4xl max-h-[92vh] overflow-hidden bg-[var(--card)] border-2 border-ink sketch-box rounded-none flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Modal Header ── */}
            <div className="flex justify-between items-center px-6 py-4 border-b-2 border-ink shrink-0 bg-[var(--card)]">
              <h3 className="text-base md:text-lg font-hand font-bold text-ink dark:text-foreground">
                Work with Vaibhav 🚀
              </h3>
              <button
                onClick={() => setRescueOpen(false)}
                className="p-1.5 rounded-full border-2 border-ink hover:bg-highlight-pink/30 text-ink dark:text-foreground transition-all cursor-pointer focus:outline-none"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* ── Tabs ── */}
            <div className="flex items-center gap-3 px-6 pt-4 pb-0 shrink-0 bg-[var(--card)]">
              <button
                onClick={() => setActiveTab("skills")}
                className={`flex items-center gap-1.5 px-5 py-2 font-hand font-bold text-sm border-2 border-ink transition-all cursor-pointer focus:outline-none ${
                  activeTab === "skills"
                    ? "bg-highlight-yellow text-ink shadow-[2px_2px_0px_rgba(0,0,0,0.5)]"
                    : "bg-transparent text-ink/60 dark:text-foreground/60 hover:bg-highlight-yellow/30"
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                My Arsenal
              </button>
              <button
                onClick={() => setActiveTab("resume")}
                className={`flex items-center gap-1.5 px-5 py-2 font-hand font-bold text-sm border-2 border-ink transition-all cursor-pointer focus:outline-none ${
                  activeTab === "resume"
                    ? "bg-[var(--card)] text-ink dark:text-foreground shadow-[2px_2px_0px_rgba(0,0,0,0.5)]"
                    : "bg-transparent text-ink/60 dark:text-foreground/60 hover:bg-white/20"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Resume PDF 📄
              </button>
            </div>

            {/* ── Divider ── */}
            <div className="h-[2px] bg-ink mx-6 mt-3 shrink-0" />

            {/* ── Tab Content ── */}
            <div className="flex-1 overflow-y-auto bg-paper dark:bg-slate-900">

              {/* ╌╌ SKILLS TAB ╌╌ */}
              {activeTab === "skills" && (
                <div className="p-6 flex flex-col gap-5">
                  <p className="text-center font-hand text-sm text-pencil dark:text-slate-300 max-w-xl mx-auto">
                    Here&apos;s a snapshot of my technical arsenal! Feel free to switch to the
                    Resume tab to see my full PDF.
                  </p>

                  {/* Skill category cards — 3 per row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {([
                      {
                        title: "Languages",
                        icon: "💻",
                        bg: "bg-[#fdfd96] dark:bg-yellow-900/60",
                        border: "border-ink",
                        items: ["Java", "C++", "C#", "Python", "JavaScript", "TypeScript", "SQL", "Solidity"],
                      },
                      {
                        title: "Frameworks & Libs",
                        icon: "⚡",
                        bg: "bg-[#80d8ff] dark:bg-cyan-900/60",
                        border: "border-ink",
                        items: ["Spring Boot", "Spring JPA", "Node.js", "Express.js", "React.js", "Next.js", "FastAPI"],
                      },
                      {
                        title: "Databases",
                        icon: "🗄️",
                        bg: "bg-[#b5ead7] dark:bg-emerald-900/60",
                        border: "border-ink",
                        items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
                      },
                      {
                        title: "Tools & Platforms",
                        icon: "🔧",
                        bg: "bg-[#ffb7b2] dark:bg-rose-900/60",
                        border: "border-ink",
                        items: ["Git", "Docker", "AWS", "Linux", "IntelliJ IDEA", "Postman", "Vercel"],
                      },
                      {
                        title: "Expertise",
                        icon: "🧠",
                        bg: "bg-[#c9b1ff] dark:bg-violet-900/60",
                        border: "border-ink",
                        items: ["System Design", "DSA & Algorithms", "OOP Design Patterns", "RESTful APIs", "Distributed Systems", "Blockchain (Web3)"],
                      },
                      {
                        title: "Bonus Powers",
                        icon: "🚀",
                        bg: "bg-[#ff80ab] dark:bg-pink-900/60",
                        border: "border-ink",
                        items: [`${STATS.dsaTotal.toLocaleString()}+ DSA Solved`, "100K+ Readers (GFG)", "4000+ Community", "Technical Writing", "Competitive Prog."],
                      },
                    ] as const).map((cat, i) => (
                      <div
                        key={i}
                        className={`${cat.bg} border-2 ${cat.border} sketch-box p-4 relative flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-200`}
                      >
                        {/* Corner icon */}
                        <span className="absolute top-3 right-3 text-base opacity-70">{cat.icon}</span>

                        <h4 className="font-hand font-bold text-ink text-sm leading-tight pr-6">
                          {cat.title}
                        </h4>

                        {/* Pill chips */}
                        <div className="flex flex-wrap gap-1.5">
                          {cat.items.map((skill, j) => (
                            <span
                              key={j}
                              className="bg-white/80 dark:bg-black/30 border border-ink/30 text-ink dark:text-ink text-[10.5px] font-hand font-semibold px-2.5 py-0.5 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom note */}
                  <p className="text-center font-hand text-[11px] text-pencil dark:text-slate-400 italic mt-1">
                    Note: Stored in memory. Please hire soon to prevent memory leaks. 🧠
                  </p>
                </div>
              )}

              {/* ╌╌ RESUME TAB ╌╌ */}
              {activeTab === "resume" && (
                <div className="flex flex-col h-full min-h-[400px]">
                  <div className="flex-1 relative" style={{ minHeight: 400 }}>
                    <iframe
                      src="https://drive.google.com/file/d/1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC/preview"
                      className="absolute inset-0 w-full h-full border-none"
                      allow="autoplay"
                      title="Resume Preview"
                      style={{ minHeight: 400 }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* ── Footer CTA ── */}
            <div className="shrink-0 px-6 py-4 border-t-2 border-ink bg-[var(--card)] flex flex-col sm:flex-row items-center gap-3">
              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-highlight-yellow border-2 border-ink font-hand font-bold text-ink text-sm uppercase tracking-widest sketch-box shadow-[3px_3px_0px_rgba(0,0,0,0.6)] hover:shadow-[5px_5px_0px_rgba(0,0,0,0.6)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                View Full Resume →
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 py-3 px-6 bg-[var(--card)] border-2 border-ink font-hand font-bold text-ink dark:text-foreground text-sm uppercase tracking-widest sketch-box shadow-[3px_3px_0px_rgba(0,0,0,0.6)] hover:shadow-[5px_5px_0px_rgba(0,0,0,0.6)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
