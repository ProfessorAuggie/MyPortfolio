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
      className="relative flex flex-col justify-center min-h-[70vh] py-20 border-b border-border/40 overflow-hidden"
    >
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 animate-glow-pulse recruiter-hidden" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-400/5 rounded-full blur-3xl -z-10 animate-glow-pulse recruiter-hidden" />

      <div className="w-full max-w-4xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-10">
        {/* Left Bio Column */}
        <div className="flex-1 space-y-6 text-center lg:text-left">
          {/* Profile Avatar */}
          <div className="relative group w-24 h-24 md:w-28 md:h-28 mx-auto lg:mx-0 mb-2">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-purple-500 rounded-full blur opacity-45 group-hover:opacity-75 transition duration-500 animate-pulse-slow recruiter-hidden"></div>
            <div className="relative w-full h-full rounded-full border border-border overflow-hidden bg-muted p-1">
              <picture>
                <source type="image/webp" srcSet="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                <source type="image/jpeg" srcSet="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                <img src="assets/images/Vaibhav.jpeg" alt="Vaibhav Kushwaha" className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105" />
              </picture>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono recruiter-hidden">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Open for 2026 Opportunities
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-foreground">
              Vaibhav Kushwaha
            </h1>
            <div className="h-8 flex items-center justify-center lg:justify-start">
              <span className="text-lg md:text-xl font-mono text-primary font-bold cursor-blink">
                {ROLES[roleIndex]}
              </span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm md:text-base max-w-lg leading-relaxed mx-auto lg:mx-0">
            I build resilient, distributed backend applications in Java & C++ and turn caffeine
            into robust, enterprise-grade software. Let's make something scalable.
          </p>

          {/* Quick stats grid */}
          <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto lg:mx-0 py-2 border-y border-border/50">
            <div className="text-center lg:text-left">
              <div className="text-lg md:text-xl font-bold font-mono text-primary">1000+</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">DSA Solved</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-lg md:text-xl font-bold font-mono text-primary">4000+</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Community</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="text-lg md:text-xl font-bold font-mono text-primary">50+</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Articles</div>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
            <button
              onClick={() => setResumeOpen(true)}
              className="px-5 py-2 bg-primary text-white text-xs font-semibold rounded-full shadow-md hover:bg-brand-600 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </button>

            <a
              href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 border border-border hover:bg-secondary text-foreground text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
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
              className="px-5 py-2 border border-border hover:bg-secondary text-foreground text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
            >
              Let's Talk Tech
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </button>

            <button
              onClick={handleCopyEmail}
              className="px-5 py-2 border border-border hover:bg-secondary text-foreground text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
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

        {/* Right Terminal Column */}
        <div className="w-full lg:w-[450px] shrink-0 recruiter-hidden">
          <div
            onClick={focusTerminal}
            className="w-full glass-panel border border-border/80 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[280px] cursor-text transition-all duration-300 hover:shadow-primary/5 hover:border-border"
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-border/60 bg-black/20">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                <Terminal className="h-3 w-3" />
                vaibhav-kushwaha.sh
              </div>
              <div className="w-10" />
            </div>

            {/* Terminal Log Console */}
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs text-brand-400 space-y-1">
              {terminalHistory.map((line, idx) => (
                <div
                  key={idx}
                  className={`whitespace-pre-wrap leading-relaxed ${
                    line.startsWith("guest@")
                      ? "text-primary font-bold"
                      : line.startsWith("  ")
                      ? "text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  {line}
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Terminal Input Line */}
            <div className="px-4 py-2 bg-black/30 border-t border-border/40 flex items-center gap-2">
              <span className="text-xs font-mono text-primary font-bold">guest@vaibhav:~$</span>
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative w-full max-w-4xl h-[85vh] overflow-hidden glass-panel border border-border/80 rounded-2xl flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-border bg-black/20 shrink-0">
              <h3 className="text-sm font-bold font-mono text-foreground flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" />
                Resume Preview
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://drive.google.com/uc?export=download&id=1lOvxXtlDxYG_eqsnZZmWpS8iCA1HfQcC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none"
                  title="Download Resume"
                >
                  <Download className="h-4 w-4" />
                </a>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none"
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
                className="absolute inset-0 w-full h-full border-none"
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
