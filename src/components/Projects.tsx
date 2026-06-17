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

  return (
    <section id="projects" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-sans tracking-tight flex items-center gap-2">
            <FolderGit2Icon className="h-6 w-6 text-primary" />
            Software Architecture & Projects
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-1">
            Hover or tap cards to slide open architectural Case Studies (Problem / Solution / Outcome)
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((proj, idx) => {
            const ProjIcon = getProjectIcon(proj.icon);
            const isOverlayOpen = (hoveredIdx === idx || activeCaseStudy === idx) && !recruiterMode;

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
                className="glass-panel border border-border/80 rounded-xl overflow-hidden shadow-md flex flex-col h-[400px] relative group transition-all duration-300 hover:border-primary/25 hover:shadow-lg cursor-pointer"
              >
                {/* Standard Project Card Layout */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                          <ProjIcon className="h-5 w-5" />
                        </span>
                        <h3 className="text-sm font-bold text-foreground tracking-tight">
                          {proj.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        {proj.sourceLink && (
                          <a
                            href={proj.sourceLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none transition-all"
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
                            className="p-1.5 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none transition-all"
                            title="Live Deployment"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>

                    <ul className="list-disc list-outside pl-4 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                      {proj.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags & Action Row */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, tIdx) => {
                      const TagIcon = getTagIcon(tag.icon);
                      return (
                        <span
                          key={tIdx}
                          className="px-2 py-1 rounded bg-secondary/80 border border-border text-[9px] font-mono font-medium text-foreground/80 flex items-center gap-1"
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
                  className={`absolute inset-0 bg-zinc-950/95 border-t border-primary/20 p-5 flex flex-col justify-between transition-all duration-300 pointer-events-none z-10 ${
                    isOverlayOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 translate-y-full"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-primary">
                      <ShieldCheck className="h-4 w-4" />
                      CASE STUDY SPECIFICATIONS
                    </div>

                    <div className="space-y-3 overflow-y-auto max-h-[220px] text-xs">
                      <div>
                        <div className="font-bold text-foreground text-[10px] uppercase tracking-wide">
                          The Problem
                        </div>
                        <p className="text-muted-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.problem}
                        </p>
                      </div>

                      <div>
                        <div className="font-bold text-primary text-[10px] uppercase tracking-wide">
                          The Architecture Solution
                        </div>
                        <p className="text-muted-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.solution}
                        </p>
                      </div>

                      <div>
                        <div className="font-bold text-emerald-400 text-[10px] uppercase tracking-wide">
                          Engineering Outcomes
                        </div>
                        <p className="text-muted-foreground mt-0.5 leading-relaxed">
                          {proj.caseStudy.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-3 border-t border-border/50">
                    {proj.caseStudy.keyFeatures.slice(0, 4).map((feat, fIdx) => (
                      <div key={fIdx} className="text-muted-foreground flex items-center gap-1">
                        <span className="h-1.5 w-1.5 bg-primary rounded-full shrink-0" />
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
