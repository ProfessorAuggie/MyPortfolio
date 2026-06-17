"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal, Download, ArrowRight, CheckCircle2, Copy, FileText, X } from "lucide-react";
import { ROLES } from "@/data/portfolio";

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
  const [resumeOpen, setResumeOpen] = useState(false);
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
      className="relative flex flex-col justify-center min-h-[70vh] py-16 border-b-4 border-black border-dashed overflow-hidden"
    >
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left Bio Column */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          
          {/* Recruiter Mode Profile Pic (Simple) */}
          {recruiterMode && (
            <div className="w-24 h-24 md:w-28 md:h-28 mx-auto lg:mx-0 mb-4 rounded-full overflow-hidden bg-muted p-1 border border-border">
              <picture>
                <source type="image/webp" srcSet="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                <source type="image/jpeg" srcSet="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                <img src="assets/images/Vaibhav.jpeg" alt="Vaibhav Kushwaha" className="w-full h-full object-cover rounded-full" />
              </picture>
            </div>
          )}

          {/* Cartoon Speech Bubble (Only in themed mode) */}
          {!recruiterMode && (
            <div className="inline-block relative mb-2 pop-in" style={{ animationDelay: "0.1s" }}>
              <div className="comic-box speech-bubble speech-bubble-inner bg-white dark:bg-[#1E1E20] px-4 py-2 rounded-2xl relative z-10 font-heading text-lg text-comic-pink transform rotate-2 select-none">
                *BEEP BOOP* I speak code! 🤖
              </div>
            </div>
          )}

          {/* Heading */}
          <div className="space-y-3">
            {recruiterMode ? (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-foreground">
                Vaibhav Kushwaha
              </h1>
            ) : (
              <h1
                className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight text-white pop-in select-none"
                style={{
                  textShadow:
                    "4px 4px 0px #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000",
                }}
              >
                I&apos;m <span className="text-comic-yellow">Vaibhav</span><br />
                <span className="text-comic-blue">Software Eng.</span>
              </h1>
            )}

            <div className="h-8 flex items-center justify-center lg:justify-start">
              <span className={`text-base md:text-lg font-mono text-primary font-bold ${!recruiterMode ? "cursor-blink" : ""}`}>
                {ROLES[roleIndex]}
              </span>
            </div>
          </div>

          {/* Themed Badge / Plain Paragraph */}
          {recruiterMode ? (
            <p className="text-muted-foreground text-sm md:text-base max-w-lg leading-relaxed mx-auto lg:mx-0">
              I build resilient, distributed backend applications in Java & C++ and turn caffeine
              into robust, enterprise-grade software. Let&apos;s make something scalable.
            </p>
          ) : (
            <div className="space-y-4">
              <p className="text-xs md:text-sm font-bold bg-white dark:bg-zinc-800 text-foreground inline-block p-2.5 border-3 border-black shadow-[4px_4px_0px_#000] transform -rotate-1 select-none">
                Bug Hunter / C++ Developer / Distributed Systems Builder
              </p>
              <p className="text-muted-foreground font-body text-xs md:text-sm max-w-lg leading-relaxed mx-auto lg:mx-0">
                I build resilient, distributed backend applications in Java & C++ and turn caffeine
                into robust, enterprise-grade software. Let&apos;s make something scalable.
              </p>
            </div>
          )}

          {/* Quick stats grid */}
          {!recruiterMode && (
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0 py-2 select-none">
              <div className="bg-white dark:bg-zinc-800 text-foreground border-3 border-black p-2 rounded-xl shadow-[4px_4px_0px_#000]">
                <div className="text-base md:text-lg font-heading text-comic-pink">1000+</div>
                <div className="text-[9px] font-heading uppercase text-muted-foreground">DSA Solved</div>
              </div>
              <div className="bg-white dark:bg-zinc-800 text-foreground border-3 border-black p-2 rounded-xl shadow-[4px_4px_0px_#000]">
                <div className="text-base md:text-lg font-heading text-comic-blue">4000+</div>
                <div className="text-[9px] font-heading uppercase text-muted-foreground">Community</div>
              </div>
              <div className="bg-white dark:bg-zinc-800 text-foreground border-3 border-black p-2 rounded-xl shadow-[4px_4px_0px_#000]">
                <div className="text-base md:text-lg font-heading text-comic-purple">50+</div>
                <div className="text-[9px] font-heading uppercase text-muted-foreground">Articles</div>
              </div>
            </div>
          )}

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={() => setResumeOpen(true)}
              className={`px-5 py-2.5 rounded-xl font-heading text-xs inline-flex items-center gap-1.5 transition-all cursor-pointer focus:outline-none ${
                recruiterMode
                  ? "bg-primary text-white hover:bg-brand-600 rounded-full"
                  : "bg-comic-pink text-white border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000]"
              }`}
            >
              <FileText className="h-4 w-4" />
              View Resume
            </button>

            <a
              href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 font-heading text-xs inline-flex items-center gap-1.5 transition-all cursor-pointer focus:outline-none ${
                recruiterMode
                  ? "border border-border hover:bg-secondary text-foreground rounded-full"
                  : "bg-white dark:bg-zinc-800 text-foreground border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000]"
              }`}
            >
              <Download className="h-4 w-4 text-muted-foreground" />
              Download Resume
            </a>

            <button
              onClick={() => {
                const contactSec = document.getElementById("contact");
                if (contactSec) {
                  contactSec.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className={`px-5 py-2.5 font-heading text-xs inline-flex items-center gap-1.5 transition-all cursor-pointer focus:outline-none ${
                recruiterMode
                  ? "border border-border hover:bg-secondary text-foreground rounded-full"
                  : "bg-comic-green text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000]"
              }`}
            >
              Let&apos;s Talk Tech
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </button>

            <button
              onClick={handleCopyEmail}
              className={`px-5 py-2.5 font-heading text-xs inline-flex items-center gap-1.5 transition-all cursor-pointer focus:outline-none ${
                recruiterMode
                  ? "border border-border hover:bg-secondary text-foreground rounded-full"
                  : "bg-comic-yellow text-black border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000]"
              }`}
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Copied Email!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-muted-foreground" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Terminal & Monitor Column */}
        <div className="w-full lg:w-[450px] shrink-0 recruiter-hidden flex flex-col items-center">
          
          {/* Float Monitor SVG Avatar (Themed Mode Only) */}
          {!recruiterMode && (
            <div className="flex justify-center animate-float pop-in mb-4" style={{ animationDelay: "0.3s" }}>
              <svg viewBox="0 0 400 400" className="w-full max-w-[220px] drop-shadow-[5px_5px_0_rgba(0,0,0,1)] select-none">
                {/* Monitor Body */}
                <rect x="50" y="80" width="300" height="220" rx="20" fill="#E2E8F0" stroke="#000" strokeWidth="8"/>
                {/* Screen */}
                <rect x="70" y="100" width="260" height="170" rx="10" fill="#1E293B" stroke="#000" strokeWidth="8"/>
                {/* Eyes */}
                <circle cx="140" cy="160" r="15" fill="#00E676"/>
                <circle cx="260" cy="160" r="15" fill="#00E676"/>
                <circle cx="145" cy="155" r="5" fill="#FFF"/>
                <circle cx="265" cy="155" r="5" fill="#FFF"/>
                {/* Mouth */}
                <path d="M 160 210 Q 200 240 240 210" fill="none" stroke="#00E676" strokeWidth="8" strokeLinecap="round"/>
                {/* Blushes */}
                <ellipse cx="110" cy="190" rx="15" ry="8" fill="#FF3864" opacity="0.8"/>
                <ellipse cx="290" cy="190" rx="15" ry="8" fill="#FF3864" opacity="0.8"/>
                {/* Stand */}
                <path d="M 170 300 L 150 360 L 250 360 L 230 300 Z" fill="#94A3B8" stroke="#000" strokeWidth="8"/>
                <rect x="120" y="360" width="160" height="20" rx="10" fill="#E2E8F0" stroke="#000" strokeWidth="8"/>
                {/* Code Symbols */}
                <text x="80" y="130" fontFamily="var(--font-body)" fontSize="16" fill="#4ADE80">&lt; /&gt;</text>
                <text x="290" y="250" fontFamily="var(--font-body)" fontSize="16" fill="#F87171">{`{ }`}</text>
                {/* Floating abstract bits */}
                <circle cx="40" cy="60" r="10" fill="#FFDE00" stroke="#000" strokeWidth="4"/>
                <rect x="340" y="50" width="20" height="20" transform="rotate(45 340 50)" fill="#FF3864" stroke="#000" strokeWidth="4"/>
              </svg>
            </div>
          )}

          {/* Interactive Shell Terminal */}
          <div
            onClick={focusTerminal}
            className="w-full border-3 border-black bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1 transition-all duration-300 flex flex-col h-[280px] cursor-text"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b-3 border-black bg-comic-yellow text-black select-none">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500 border border-black" />
                <div className="w-3 h-3 rounded-full bg-yellow-500 border border-black" />
                <div className="w-3 h-3 rounded-full bg-green-500 border border-black" />
              </div>
              <div className="text-[10px] font-heading font-bold flex items-center gap-1">
                <Terminal className="h-3 w-3" />
                vaibhav-kushwaha.sh
              </div>
              <div className="w-10" />
            </div>

            {/* Terminal Log Console */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1 bg-white dark:bg-zinc-950">
              {terminalHistory.map((line, idx) => (
                <div
                  key={idx}
                  className={`whitespace-pre-wrap leading-relaxed ${
                    line.startsWith("guest@")
                      ? "text-comic-pink font-bold"
                      : line.startsWith("  ")
                      ? "text-gray-500 dark:text-gray-400"
                      : "text-black dark:text-white"
                  }`}
                >
                  {line}
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Terminal Input Line */}
            <div className="px-4 py-2 bg-gray-50 dark:bg-zinc-900 border-t-3 border-black flex items-center gap-2 select-none">
              <span className="text-xs font-mono text-comic-pink font-bold">guest@vaibhav:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-foreground placeholder-muted-foreground/40 focus:ring-0"
                placeholder="Type 'help'..."
                autoComplete="off"
                autoCapitalize="off"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Resume Modal */}
      {resumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative w-full max-w-4xl h-[85vh] overflow-hidden bg-white dark:bg-zinc-900 border-4 border-black rounded-2xl flex flex-col shadow-[8px_8px_0_0_#000]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b-4 border-black bg-comic-yellow text-black shrink-0">
              <h3 className="text-sm font-heading font-extrabold flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Resume Preview
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg border-2 border-black bg-white hover:bg-gray-100 text-black transition-all cursor-pointer focus:outline-none"
                  title="Download Resume"
                >
                  <Download className="h-4 w-4" />
                </a>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="p-1.5 rounded-lg border-2 border-black bg-comic-pink text-white hover:bg-red-600 transition-all cursor-pointer focus:outline-none"
                  title="Close Modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Content - Iframe */}
            <div className="flex-1 w-full bg-black/10 relative">
              <iframe
                src="https://drive.google.com/file/d/1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC/preview"
                className="absolute inset-0 w-full h-full border-none bg-white"
                allow="autoplay"
                title="Resume Preview"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
