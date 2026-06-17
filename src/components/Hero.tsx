"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Download, ArrowRight, CheckCircle2, Copy, FileText, X } from "lucide-react";
import { ROLES, QUOTES } from "@/data/portfolio";

interface HeroProps {
  recruiterMode: boolean;
}

export default function Hero({ recruiterMode }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "System initialized. Connection secure.",
    "Welcome to Vaibhav's Terminal Shell v1.0.0",
    "Type 'help' to see all available commands.",
  ]);
  const [copied, setCopied] = useState(false);
  const [rescueOpen, setRescueOpen] = useState(false);
  const [revealFace, setRevealFace] = useState(false);
  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Rotating roles animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Auto scroll terminal to bottom
  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const focusTerminal = () => {
    inputRef.current?.focus();
  };

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const historyEntry = `guest@vaibhav:~$ ${cmd}`;
    let output: string[] = [];

    if (!trimmed) {
      setTerminalHistory((prev) => [...prev, historyEntry]);
      return;
    }

    switch (trimmed) {
      case "help":
        output = [
          "Available Commands:",
          "  help       - Display this assistance list",
          "  about      - Display background bio summary",
          "  skills     - Print technical skills categories",
          "  projects   - Summary of software architecture portfolio",
          "  education  - Display academic qualifications",
          "  contact    - Email address & social links",
          "  clear      - Clear the terminal buffer",
        ];
        break;
      case "about":
        output = [
          "Vaibhav Kushwaha | Software Engineer",
          "Deeply interested in Distributed Systems, API Architecture, AI and Quantum Computing.",
          "Mission: Transform caffeine into high-throughput scalable code.",
        ];
        break;
      case "skills":
        output = [
          "Languages: Java, C++, C#, Python, JavaScript, TypeScript, SQL",
          "Frameworks: Spring Boot, Node.js, Express, React, Next.js",
          "Databases: PostgreSQL, MySQL, MongoDB, Redis",
          "Tools: Git, Docker, AWS, Linux, Kubernetes",
        ];
        break;
      case "projects":
        output = [
          "1. Personal Portfolio Website (Next.js 15, TS, Framer Motion)",
          "2. ScaleCache: Distributed Cache Service (Consistent Hashing, 120k ops/sec)",
          "3. EventStream: Real-time Event Processor (Kafka, Idempotent pipelines)",
          "4. AlgoVisual: Interactive Algorithm Visualizer (D3.js, DP grid rendering)",
        ];
        break;
      case "education":
        output = [
          "Chandigarh University, Mohali (2022 - Present)",
          "  Degree: B.E. Computer Science & Engineering (GPA: Active)",
          "B.P.S. Public School, Etah (2017 - 2020)",
          "  High School (CISCE board)",
        ];
        break;
      case "contact":
        output = [
          "Email: professorauggie@gmail.com (or use the Contact section)",
          "LinkedIn: linkedin.com/in/professorauggie",
          "GitHub: github.com/ProfessorAuggie",
        ];
        break;
      case "clear":
        setTerminalHistory([]);
        setTerminalInput("");
        return;
      default:
        output = [`Command '${cmd}' not recognized. Type 'help' for suggestions.`];
    }

    setTerminalHistory((prev) => [...prev, historyEntry, ...output]);
    setTerminalInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(terminalInput);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("professorauggie@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center min-h-[70vh] py-20 border-b border-border/40 overflow-hidden"
    >
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-10">
        {/* Left Bio Column */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          {/* Profile Avatar as Polaroid */}
          <div className="flex justify-center lg:justify-start">
            <div
              onClick={() => setRevealFace(!revealFace)}
              className="polaroid transform rotate-3 max-w-[170px] md:max-w-[190px] relative group mb-2 cursor-pointer select-none"
            >
              <div className="tape"></div>
              <div className="border border-ink overflow-hidden bg-muted relative aspect-square w-full flex items-center justify-center p-1 bg-white">
                {revealFace ? (
                  <picture>
                    <source type="image/webp" srcSet="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                    <source type="image/jpeg" srcSet="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                    <img src="assets/images/Vaibhav.jpeg" alt="Vaibhav Kushwaha" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </picture>
                ) : (
                  <svg viewBox="0 0 200 200" className="w-full h-auto stroke-ink dark:stroke-slate-200">
                    {/* Head */}
                    <path d="M 50 100 C 40 40, 160 40, 150 100 C 160 160, 40 160, 50 100 Z" fill="none" strokeWidth="3"/>
                    {/* Glasses */}
                    <circle cx="80" cy="90" r="15" fill="none" strokeWidth="3"/>
                    <circle cx="120" cy="90" r="15" fill="none" strokeWidth="3"/>
                    <line x1="95" y1="90" x2="105" y2="90" strokeWidth="3"/>
                    {/* Eyes */}
                    <circle cx="80" cy="90" r="3" className="fill-ink dark:fill-slate-200"/>
                    <circle cx="120" cy="90" r="3" className="fill-ink dark:fill-slate-200"/>
                    {/* Mouth (Squiggly) */}
                    <path d="M 85 120 Q 100 130 115 120" fill="none" strokeWidth="3"/>
                    {/* Hair (Messy) */}
                    <path d="M 40 80 Q 70 20 100 40 T 160 80 Q 130 30 100 50 T 40 80" fill="none" strokeWidth="3"/>
                    {/* Body/Hoodie */}
                    <path d="M 60 150 C 40 180, 20 200, 20 200 L 180 200 C 180 200, 160 180, 140 150 Z" fill="none" strokeWidth="3"/>
                    <text x="75" y="185" fontFamily="'Kalam', cursive" fontSize="14" className="fill-ink dark:fill-slate-200" transform="rotate(-10 75 185)">&lt;code/&gt;</text>
                  </svg>
                )}
              </div>
              <p className="text-center mt-3 text-pencil text-xs font-hand">
                {revealFace ? "OMG it's me! (Click to sketch)" : "Self Portrait (Click to see me!)"}
              </p>
            </div>
          </div>

          <div className="inline-block transform -rotate-1 px-3 py-1 rounded border-2 border-dashed border-red-pen bg-highlight-yellow/10 text-red-pen text-xs font-hand font-bold mb-2 recruiter-hidden animate-wobble">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse mr-1.5" />
            Open for 2026 Opportunities
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-hand font-bold text-ink dark:text-foreground leading-tight">
              Hi, I'm <span className="highlight hl-yellow">Vaibhav.</span><br />
              I turn <span className="highlight hl-pink">caffeine</span> into<br />
              unexpected features.
            </h1>
            <div className="h-8 flex items-center justify-center lg:justify-start">
              <span className="text-lg md:text-xl font-hand text-red-pen font-bold cursor-blink">
                &lt;{ROLES[roleIndex]}/&gt;
              </span>
            </div>
          </div>

          <p className="text-pencil text-sm md:text-base max-w-lg leading-relaxed mx-auto lg:mx-0 font-hand">
            A CSE Grad who survived 1000+ Data Structures & Algorithms problems, and all I got was this lousy impostor syndrome. Fluent in Java, C++, and frantic 3 AM StackOverflow searches.
          </p>

          {/* Quick stats grid as post-it notes */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 py-4 recruiter-hidden">
            <div className="post-it bg-[#fdfd96] p-3.5 text-center w-24 transform -rotate-2">
              <div className="text-xl font-bold font-hand text-ink">1000+</div>
              <div className="text-[10px] uppercase font-hand text-pencil leading-tight">DSA Solved</div>
            </div>
            <div className="post-it bg-[#ffb7b2] p-3.5 text-center w-24 transform rotate-3">
              <div className="text-xl font-bold font-hand text-ink">4000+</div>
              <div className="text-[10px] uppercase font-hand text-pencil leading-tight">Community</div>
            </div>
            <div className="post-it bg-[#b5ead7] p-3.5 text-center w-24 transform -rotate-1">
              <div className="text-xl font-bold font-hand text-ink">50+</div>
              <div className="text-[10px] uppercase font-hand text-pencil leading-tight">Articles</div>
            </div>
          </div>

          {/* Call to Actions as hand-drawn buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 font-hand">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRescueOpen(true)}
                className="sketch-box px-8 py-3 bg-highlight-yellow text-ink hover:bg-yellow-400 text-base font-bold rounded-none shadow-md hover:scale-102 transition-all flex items-center gap-1.5 cursor-pointer relative group"
              >
                <span className="relative z-10">Rescue Me (Hire Me)</span>
                {/* Scribble hover effect */}
                <svg className="absolute inset-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 5 50 Q 25 10 50 50 T 95 50" fill="none" stroke="#ffeb3b" strokeWidth="15" opacity="0.5"/>
                </svg>
              </button>

              {/* Drawn arrow */}
              <svg className="w-12 h-12 text-red-pen animate-wobble hidden sm:block shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
                <path d="M5 12 Q 10 5 19 12" fill="none" stroke-dasharray="2 2" opacity="0.5"/>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => {
                  const contactSec = document.getElementById("contact");
                  if (contactSec) {
                    contactSec.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="sketch-box px-5 py-2 hover:bg-highlight-green/30 text-ink text-xs font-bold rounded-none transition-all flex items-center gap-1.5 cursor-pointer"
              >
                Let's Talk Tech
                <ArrowRight className="h-4 w-4 text-pencil animate-wobble" />
              </button>

              <button
                onClick={handleCopyEmail}
                className="sketch-box px-5 py-2 hover:bg-highlight-pink/30 text-ink text-xs font-bold rounded-none transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-red-pen" />
                    Copied Email!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-pencil" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Terminal Column */}
        <div className="w-full lg:w-[450px] shrink-0 recruiter-hidden font-hand">
          <div
            onClick={focusTerminal}
            className="w-full sketch-box rounded-xl overflow-hidden shadow-2xl flex flex-col h-[285px] cursor-text bg-[var(--card)] relative"
          >
            {/* Spiral Notepad Rings effect at the top of terminal */}
            <div className="absolute top-0 left-0 right-0 flex justify-around px-6 pointer-events-none -translate-y-1 z-20">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-2 h-4 rounded-full bg-slate-400/80 border border-slate-600 dark:bg-slate-700 shadow-[0px_1px_1px_rgba(0,0,0,0.2)]" />
              ))}
            </div>

            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2 border-b border-border/40 bg-black/5 dark:bg-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-pen" />
                <div className="w-3 h-3 rounded-full bg-highlight-yellow" />
                <div className="w-3 h-3 rounded-full bg-highlight-green" />
              </div>
              <div className="text-[11px] font-mono text-pencil flex items-center gap-1">
                <Terminal className="h-3 w-3" />
                vaibhav-kushwaha.sh
              </div>
              <div className="w-10" />
            </div>

            {/* Terminal Log Console */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-ink dark:text-slate-300 space-y-1 bg-paper/50 dark:bg-slate-900/50">
              {terminalHistory.map((line, idx) => (
                <div
                  key={idx}
                  className={`whitespace-pre-wrap leading-relaxed ${
                    line.startsWith("guest@")
                      ? "text-primary font-bold"
                      : line.startsWith("  ")
                      ? "text-pencil dark:text-slate-400"
                      : "text-ink dark:text-slate-200"
                  }`}
                >
                  {line}
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Terminal Input Line */}
            <div className="px-4 py-2 bg-black/5 dark:bg-white/5 border-t border-border/40 flex items-center gap-2">
              <span className="text-xs font-mono text-primary font-bold">guest@vaibhav:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-foreground placeholder-muted-foreground/45 focus:ring-0"
                placeholder="Type 'help'..."
                autoComplete="off"
                autoCapitalize="off"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Rescue Mission (Skills & Resume) Modal */}
      {rescueOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs transition-opacity duration-300">
          <div className="relative w-full max-w-5xl h-[90vh] md:h-[85vh] overflow-hidden bg-[var(--card)] border-2 border-border sketch-box rounded-2xl flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-border bg-black/5 dark:bg-white/5 shrink-0">
              <h3 className="text-sm md:text-base font-bold font-hand text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-red-pen animate-wobble" />
                <span>Rescue Mission Dashboard (Credentials & Skills)</span>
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

            {/* Modal Content - Split layout */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col md:flex-row gap-6 bg-paper dark:bg-slate-900 font-hand">
              {/* Left Column: Skills checklist */}
              <div className="flex-1 sketch-box p-6 bg-white dark:bg-slate-950 flex flex-col justify-between relative">
                <div className="absolute top-0 right-4 transform translate-y-[-10px] w-20 h-6 bg-highlight-yellow/50 shadow-sm rotate-2 pointer-events-none" />
                
                <div>
                  <h4 className="text-lg font-bold text-ink dark:text-slate-100 mb-4 underline decoration-wavy decoration-red-pen">
                    Skills Required for the Rescue
                  </h4>
                  <ul className="space-y-3.5 text-xs md:text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>Java & Spring Boot</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          (Write once, debug everywhere. Best for building bulletproof backend bridges.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>C++ & OOP</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          (I manage my own memory, thanks. Garbage collector? I am the garbage collector.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>1000+ DSA Problems Solved</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          (Can navigate complex mazes and optimize runtime to O(1) in high-pressure scenarios.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>Git & Teamwork</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          (<code>git push --force</code> enthusiast, though I promise to use branch protection.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>Docker & System Design</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          ("It works on my machine" made portable. Ready to containerize everything.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-pen font-bold text-base shrink-0">✓</span>
                      <div>
                        <strong>Frantic 3 AM StackOverflow Searches</strong>
                        <span className="text-pencil dark:text-slate-400 block text-[11px] leading-snug">
                          (Fluent in copy-pasting obscure answers that magically fix production bugs.)
                        </span>
                      </div>
                    </li>
                    <li className="flex items-start gap-2 text-pencil dark:text-slate-500 line-through">
                      <span className="text-pencil dark:text-slate-500 font-bold text-base shrink-0">✗</span>
                      <div>
                        <strong>VIM Exiting Mastery</strong>
                        <span className="text-pencil/70 dark:text-slate-500 block text-[11px] leading-snug">
                          (Still pulling the plug on my laptop to exit a git merge commit edit.)
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-dashed border-border/80 text-[10px] text-pencil dark:text-slate-400 italic">
                  Note: Stored in memory. Please hire soon to prevent memory leaks.
                </div>
              </div>

              {/* Right Column: Resume Live Preview */}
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
