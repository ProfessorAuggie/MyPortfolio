"use client";

import React, { useState } from "react";
import { Laptop, Database, Activity, Workflow, ExternalLink, Cpu, Layers, Palette, Code, GitBranch, Search, Eye, LineChart, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import Image from "next/image";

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

const getProjectIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case "laptop":
      return Laptop;
    case "database":
      return Database;
    case "activity":
      return Activity;
    case "workflow":
      return Workflow;
    default:
      return Laptop;
  }
};

const getTagIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case "cpu":
      return Cpu;
    case "layers":
      return Layers;
    case "palette":
      return Palette;
    case "code":
      return Code;
    case "gitbranch":
      return GitBranch;
    case "database":
      return Database;
    case "search":
      return Search;
    case "eye":
      return Eye;
    case "linechart":
      return LineChart;
    default:
      return Code;
  }
};

export default function Projects({ recruiterMode }: { recruiterMode: boolean }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<number | null>(null);

  React.useEffect(() => {
    if (activeCaseStudy === null) return;
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && !target.closest(".polaroid")) {
        setActiveCaseStudy(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [activeCaseStudy]);

  return (
    <section id="projects" className="py-16 border-b border-border/40 font-hand">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <FolderGit2Icon className="h-6 w-6 text-primary" />
            <span className="highlight hl-blue">Stuff I Built</span>
          </h2>
          <p className="text-pencil text-base font-hand mt-1 italic">
            (Instead of going to parties)
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((proj, idx) => {
            const ProjIcon = getProjectIcon(proj.icon);
            const isOverlayOpen = (hoveredIdx === idx || activeCaseStudy === idx) && !recruiterMode;
            const rotation = idx % 2 === 0 ? "rotate(-1.5deg)" : "rotate(1.5deg)";

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={(e) => {
                  if (recruiterMode) return;
                  if ((e.target as HTMLElement).closest("a")) return;
                  setActiveCaseStudy(activeCaseStudy === idx ? null : idx);
                }}
                className={`polaroid flex flex-col relative group cursor-pointer border-2 border-border bg-[var(--card)] ${
                  recruiterMode ? "h-auto min-h-[400px]" : "h-[400px]"
                }`}
                style={{ transform: recruiterMode ? "none" : rotation }}
              >
                <div className="tape"></div>

                {/* Standard Project Card Layout */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    {/* Simulated hand-drawn app sketch or screenshot */}
                    <div className="h-28 bg-secondary/40 border border-border/40 flex items-center justify-center relative overflow-hidden group-hover:border-red-pen transition-colors">
                      {proj.image && proj.image.endsWith(".png") ? (
                        <Image
                          src={proj.image}
                          alt={proj.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
                          {proj.image && proj.image.endsWith(".svg") ? (
                            <img
                              src={proj.image}
                              alt=""
                              className="h-16 w-16 z-10 transition-transform duration-300 group-hover:scale-110 object-contain"
                            />
                          ) : (
                            <span className="text-5xl z-10 transition-transform duration-300 group-hover:scale-110">
                              {proj.icon === "Laptop" ? "💻" : proj.icon === "Database" ? "🗄️" : proj.icon === "Activity" ? "📈" : "⚙️"}
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="h-7 w-7 rounded border border-border bg-highlight-yellow/10 text-ink flex items-center justify-center shrink-0 mt-0.5">
                          <ProjIcon className="h-4 w-4" />
                        </span>
                        <h3 className="text-sm font-bold text-ink dark:text-foreground tracking-tight leading-snug break-words">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 z-20 shrink-0">
                        {proj.sourceLink && (
                          <a
                            href={proj.sourceLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded border border-border hover:bg-highlight-pink/30 text-pencil hover:text-ink cursor-pointer focus:outline-none transition-all shrink-0"
                            title="View Github Code"
                          >
                             <GithubIcon className="h-4 w-4" />
                          </a>
                        )}
                        {proj.demoLink && (
                          <a
                            href={proj.demoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded border border-border hover:bg-highlight-blue/30 text-pencil hover:text-ink cursor-pointer focus:outline-none transition-all shrink-0"
                            title="Live Deployment"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ul className="list-none text-[11px] text-pencil dark:text-slate-300 space-y-1 leading-relaxed">
                      {proj.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1">
                          <span className="text-red-pen font-bold shrink-0">✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags Row */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {proj.tags.map((tag, tIdx) => {
                      const TagIcon = getTagIcon(tag.icon);
                      const tagColors = [
                        "bg-highlight-yellow/20 text-ink border-amber-400",
                        "bg-highlight-pink/20 text-ink border-pink-400",
                        "bg-highlight-blue/20 text-ink border-blue-400",
                        "bg-highlight-green/20 text-ink border-green-400",
                      ];
                      const selectedColor = tagColors[tIdx % tagColors.length];

                      return (
                        <span
                          key={tIdx}
                          className={`px-1.5 py-0.5 rounded border text-[9px] font-mono font-medium flex items-center gap-0.5 ${selectedColor}`}
                        >
                          <TagIcon className="h-2.5 w-2.5 shrink-0" />
                          {tag.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Recruiter Mode: Case Study Shown Inline Below */}
                {recruiterMode && (
                  <div className="p-4 border-t border-border bg-secondary/30 text-[10px] space-y-2 leading-relaxed">
                    <div>
                      <strong className="text-foreground">PROBLEM:</strong> {proj.caseStudy.problem}
                    </div>
                    <div>
                      <strong className="text-primary">SOLUTION:</strong> {proj.caseStudy.solution}
                    </div>
                    <div>
                      <strong className="text-emerald-500">OUTCOME:</strong>{" "}
                      {proj.caseStudy.outcome}
                    </div>
                  </div>
                )}

                {/* Hover/Tap Overlay Case Study Panel */}
                <div
                  className={`absolute inset-0 bg-[var(--card)] border-t-2 border-border p-5 flex flex-col justify-between transition-all duration-300 pointer-events-none z-10 font-hand ${
                    isOverlayOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto shadow-inner"
                      : "opacity-0 translate-y-full"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-red-pen">
                      <ShieldCheck className="h-4 w-4" />
                      CASE STUDY SPECIFICATIONS
                    </div>

                    <div className="space-y-2.5 overflow-y-auto max-h-[200px] text-xs">
                      <div>
                        <div className="font-bold text-ink dark:text-slate-200 text-[10px] uppercase tracking-wide">
                          The Problem
                        </div>
                        <p className="text-pencil dark:text-slate-400 mt-0.5 leading-normal">
                          {proj.caseStudy.problem}
                        </p>
                      </div>

                      <div>
                        <div className="font-bold text-red-pen text-[10px] uppercase tracking-wide">
                          The Architecture Solution
                        </div>
                        <p className="text-pencil dark:text-slate-400 mt-0.5 leading-normal">
                          {proj.caseStudy.solution}
                        </p>
                      </div>

                      <div>
                        <div className="font-bold text-ink dark:text-slate-200 text-[10px] uppercase tracking-wide">
                          Engineering Outcomes
                        </div>
                        <p className="text-pencil dark:text-slate-400 mt-0.5 leading-normal">
                          {proj.caseStudy.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-2 border-t border-dashed border-border/50">
                    {proj.caseStudy.keyFeatures.slice(0, 4).map((feat, fIdx) => (
                      <div key={fIdx} className="text-pencil dark:text-slate-400 flex items-center gap-1">
                        <span className="h-1.5 w-1.5 bg-red-pen rounded-full shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Temporary inline custom icon representing FolderGit2 to save file overhead
function FolderGit2Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
      <circle cx="12" cy="13" r="2" />
      <path d="M12 15v3" />
    </svg>
  );
}
