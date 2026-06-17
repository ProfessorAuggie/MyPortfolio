"use client";

import React, { useState } from "react";
import { Laptop, Database, Activity, Workflow, ExternalLink, Cpu, Layers, Palette, Code, GitBranch, Search, Eye, LineChart, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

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

const projectThemes = [
  { bg: "bg-comic-blue", emoji: "💻", pattern: "radial-gradient(circle at 10px 10px, black 2px, transparent 0)", size: "20px 20px" },
  { bg: "bg-comic-pink", emoji: "🗄️", pattern: "repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)", size: "auto" },
  { bg: "bg-comic-green", emoji: "⚡", pattern: "radial-gradient(circle at 12px 12px, black 1.5px, transparent 0)", size: "24px 24px" },
  { bg: "bg-comic-yellow", emoji: "📊", pattern: "repeating-linear-gradient(-45deg, #000 0, #000 2px, transparent 2px, transparent 10px)", size: "auto" },
];

export default function Projects({ recruiterMode }: { recruiterMode: boolean }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<number | null>(null);

  return (
    <section id="projects" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Title */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-heading bg-comic-purple text-white px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform rotate-1 inline-block select-none mb-2">
            Completed Quests (Projects)
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-2 select-none">
            Hover or tap cards to slide open architectural Case Studies (Problem / Solution / Outcome)
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((proj, idx) => {
            const ProjIcon = getProjectIcon(proj.icon);
            const isOverlayOpen = (hoveredIdx === idx || activeCaseStudy === idx) && !recruiterMode;
            const theme = projectThemes[idx % projectThemes.length];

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
                className={`border-3 border-black bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1 transition-all duration-300 flex flex-col relative group cursor-pointer ${
                  recruiterMode ? "h-auto" : "h-[480px]"
                }`}
              >
                {/* Visual Banner Block (Hidden in recruiter mode) */}
                {!recruiterMode && (
                  <div className={`h-36 ${theme.bg} border-b-4 border-black flex items-center justify-center p-4 relative overflow-hidden select-none`}>
                    <div
                      className="absolute inset-0 opacity-15"
                      style={{ backgroundImage: theme.pattern, backgroundSize: theme.size }}
                    />
                    <span className="text-6xl z-10 block transform group-hover:scale-115 transition duration-300">
                      {theme.emoji}
                    </span>
                  </div>
                )}

                {/* Standard Project Card Layout */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="h-9 w-9 rounded-lg bg-comic-yellow text-black border-2 border-black flex items-center justify-center shadow-[1.5px_1.5px_0px_#000] select-none">
                          <ProjIcon className="h-5 w-5" />
                        </span>
                        <h3 className="text-sm font-heading font-bold text-foreground tracking-tight">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 select-none">
                        {proj.sourceLink && (
                          <a
                            href={proj.sourceLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg border-2 border-black bg-white dark:bg-zinc-900 hover:bg-gray-100 text-black dark:text-white shadow-[2px_2px_0px_#000] active:translate-y-[1.5px] active:shadow-[0.5px_0.5px_0px_#000] transition-all cursor-pointer focus:outline-none"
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
                            className="p-1.5 rounded-lg border-2 border-black bg-white dark:bg-zinc-900 hover:bg-gray-100 text-black dark:text-white shadow-[2px_2px_0px_#000] active:translate-y-[1.5px] active:shadow-[0.5px_0.5px_0px_#000] transition-all cursor-pointer focus:outline-none"
                            title="Live Deployment"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ul className="list-disc list-outside pl-4 text-xs text-foreground font-body space-y-1.5 leading-relaxed">
                      {proj.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags Row */}
                  <div className="flex flex-wrap gap-1.5 select-none">
                    {proj.tags.map((tag, tIdx) => {
                      const TagIcon = getTagIcon(tag.icon);
                      return (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 border-2 border-black rounded bg-gray-50 dark:bg-zinc-700 text-[9px] font-heading font-extrabold text-foreground/85 flex items-center gap-1 shadow-[1.5px_1.5px_0px_#000]"
                        >
                          <TagIcon className="h-3 w-3 text-muted-foreground" />
                          {tag.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Recruiter Mode: Case Study Shown Inline Below */}
                {recruiterMode && (
                  <div className="p-4 border-t-2 border-black bg-gray-50 dark:bg-zinc-900/50 text-[10px] font-body space-y-2 leading-relaxed select-none">
                    <div>
                      <strong className="text-foreground font-heading">PROBLEM:</strong> {proj.caseStudy.problem}
                    </div>
                    <div>
                      <strong className="text-comic-pink font-heading">SOLUTION:</strong> {proj.caseStudy.solution}
                    </div>
                    <div>
                      <strong className="text-emerald-600 font-heading">OUTCOME:</strong>{" "}
                      {proj.caseStudy.outcome}
                    </div>
                  </div>
                )}

                {/* Hover/Tap Overlay Case Study Panel */}
                <div
                  className={`absolute inset-0 bg-white dark:bg-zinc-900 border-t-4 border-black p-5 flex flex-col justify-between transition-all duration-300 pointer-events-none z-10 ${
                    isOverlayOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-full"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-xs font-heading font-extrabold text-comic-pink select-none">
                      <ShieldCheck className="h-4 w-4" />
                      CASE STUDY SPECIFICATIONS
                    </div>

                    <div className="space-y-3 overflow-y-auto max-h-[220px] text-xs font-body">
                      <div>
                        <div className="font-heading text-[10px] text-gray-500 uppercase tracking-wide">
                          The Problem
                        </div>
                        <p className="text-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.problem}
                        </p>
                      </div>

                      <div>
                        <div className="font-heading text-[10px] text-comic-pink uppercase tracking-wide">
                          The Architecture Solution
                        </div>
                        <p className="text-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.solution}
                        </p>
                      </div>

                      <div>
                        <div className="font-heading text-[10px] text-comic-blue uppercase tracking-wide">
                          Engineering Outcomes
                        </div>
                        <p className="text-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-3 border-t-2 border-black border-dashed select-none">
                    {proj.caseStudy.keyFeatures.slice(0, 4).map((feat, fIdx) => (
                      <div key={fIdx} className="text-muted-foreground flex items-center gap-1">
                        <span className="h-1.5 w-1.5 bg-comic-pink rounded-full shrink-0" />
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
