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
    <section id="skills" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold font-sans tracking-tight flex items-center gap-2">
              <Layers className="h-6 w-6 text-primary" />
              Technical Arsenal
            </h2>
            <p className="text-muted-foreground text-xs font-mono mt-1">
              Click a category to focus its core competencies
            </p>
          </div>
          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="text-xs font-mono text-primary hover:underline cursor-pointer focus:outline-none"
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
                className={`glass-panel p-5 rounded-xl border transition-all duration-300 cursor-pointer relative overflow-hidden group select-none ${
                  isActive
                    ? "border-primary/60 bg-primary/5 shadow-[0_0_15px_rgba(99,102,241,0.1)] scale-[1.02]"
                    : isDimmed
                    ? "opacity-40 scale-98 hover:opacity-60"
                    : "border-border/80 hover:border-primary/25 hover:scale-[1.01]"
                }`}
              >
                {/* Visual Card Accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-all ${
                    isActive ? "bg-primary" : "bg-transparent group-hover:bg-primary/20"
                  }`}
                />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-9 rounded-lg flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-primary text-white"
                          : "bg-secondary text-muted-foreground group-hover:text-foreground group-hover:bg-primary/10"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-sm font-bold tracking-tight text-foreground">{cat.title}</h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground/60 transition-transform ${
                      isActive ? "rotate-90 text-primary" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-2 py-1 rounded-md text-[10px] md:text-xs font-mono font-medium transition-all ${
                        isActive
                          ? "bg-primary/15 text-primary border border-primary/20"
                          : "bg-black/10 dark:bg-white/5 border border-border/40 text-muted-foreground group-hover:text-foreground hover:bg-primary/5 hover:border-primary/20"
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
