"use client";

import React, { useState } from "react";
import { Code, Layers, Database, Wrench, Brain, ChevronRight } from "lucide-react";
import { SKILLS } from "@/data/portfolio";

const getIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case "code":
      return Code;
    case "layers":
      return Layers;
    case "database":
      return Database;
    case "toolbox":
      return Wrench;
    case "brain":
      return Brain;
    default:
      return Code;
  }
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-16 border-b border-border/40 font-hand">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            {/* Hand-drawn doodle divider */}
            <svg className="w-full h-5 mb-4 opacity-60" preserveAspectRatio="none" viewBox="0 0 400 10">
              <path d="M0 5 Q 100 0 200 5 T 400 5" fill="none" stroke="#d32f2f" strokeWidth="1.5" strokeDasharray="6 4"/>
            </svg>
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Layers className="h-6 w-6 text-primary" />
              <span className="highlight hl-green">Technical skills</span>
            </h2>
            <p className="text-pencil dark:text-slate-400 text-xs font-hand mt-1">
              Click to zoom in — or just assume I&apos;m a 10x developer and move on.
            </p>
          </div>
          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="text-xs font-hand text-red-pen font-bold hover:underline cursor-pointer focus:outline-none"
            >
              Reset view [show all]
            </button>
          )}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((cat, idx) => {
            const Icon = getIcon(cat.icon);
            const isActive = activeCategory === cat.title;
            const isDimmed = activeCategory !== null && !isActive;

            return (
              <div
                key={idx}
                onClick={() => setActiveCategory(isActive ? null : cat.title)}
                className={`sketch-box p-5 bg-[var(--card)] transition-all duration-300 cursor-pointer relative overflow-hidden group select-none ${
                  isActive
                    ? "border-primary bg-highlight-yellow/5 scale-[1.02] rotate-1"
                    : isDimmed
                    ? "opacity-45 scale-98 hover:opacity-60"
                    : "hover:scale-[1.01]"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-9 rounded-lg flex items-center justify-center border-2 border-border transition-all ${
                        isActive
                          ? "bg-highlight-yellow text-ink"
                          : "bg-secondary text-pencil group-hover:text-ink group-hover:bg-highlight-yellow/20"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-sm font-bold tracking-tight text-ink dark:text-foreground">{cat.title}</h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-pencil transition-transform ${
                      isActive ? "rotate-90 text-red-pen" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-2 py-0.5 rounded border text-[10px] md:text-xs font-mono font-medium transition-all ${
                        isActive
                          ? "bg-highlight-yellow/40 border-ink text-ink"
                          : "bg-black/5 dark:bg-white/5 border-border/40 text-pencil group-hover:text-ink hover:bg-highlight-yellow/15"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
