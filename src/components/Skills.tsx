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

const categoryThemes: Record<string, string> = {
  languages: "bg-comic-blue text-black",
  "frameworks & libraries": "bg-comic-pink text-white",
  databases: "bg-comic-green text-black",
  "tools & platforms": "bg-comic-yellow text-black",
  expertise: "bg-comic-purple text-white",
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header and Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-heading bg-comic-pink text-white px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform rotate-1 inline-block select-none">
              Technical Arsenal
            </h2>
            <p className="text-muted-foreground text-xs font-mono mt-3 select-none">
              Click a category to focus its core competencies
            </p>
          </div>
          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="px-4 py-1.5 border-2 border-black bg-comic-yellow hover:bg-yellow-300 font-heading text-xs font-bold text-black rounded-lg shadow-[2px_2px_0px_#000] active:translate-y-[2px] active:shadow-[0px_0px_0px_#000] transition-all cursor-pointer focus:outline-none"
            >
              Reset view [show all]
            </button>
          )}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((cat, idx) => {
            const Icon = getIcon(cat.icon);
            const isActive = activeCategory === cat.title;
            const isDimmed = activeCategory !== null && !isActive;
            const activeClass = categoryThemes[cat.title.toLowerCase()] || "bg-comic-yellow text-black";

            return (
              <div
                key={idx}
                onClick={() => setActiveCategory(isActive ? null : cat.title)}
                className={`p-5 rounded-2xl border-3 border-black shadow-[4px_4px_0px_#000] transition-all duration-300 cursor-pointer relative overflow-hidden group select-none wiggle-on-hover ${
                  isActive
                    ? `${activeClass} -translate-y-1 shadow-[8px_8px_0px_#000]`
                    : isDimmed
                    ? "opacity-45 bg-white dark:bg-zinc-800 scale-95 hover:opacity-65 text-foreground"
                    : "bg-white dark:bg-zinc-800 hover:shadow-[6px_6px_0px_#000] text-foreground"
                }`}
              >
                {/* Visual Card Accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[3px] transition-all ${
                    isActive ? "bg-black" : "bg-transparent group-hover:bg-black/20"
                  }`}
                />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-9 w-9 rounded-xl border-2 border-black flex items-center justify-center transition-all shadow-[2px_2px_0px_#000] ${
                        isActive
                          ? "bg-white text-black"
                          : "bg-gray-100 dark:bg-zinc-700 text-muted-foreground group-hover:bg-comic-yellow group-hover:text-black"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-sm font-heading font-extrabold tracking-tight">{cat.title}</h3>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      isActive ? "rotate-90 text-black" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-2.5 py-1 border-2 border-black rounded-lg text-[10px] md:text-xs font-heading font-extrabold shadow-[2px_2px_0px_#000] transition-all ${
                        isActive
                          ? "bg-white text-black hover:bg-gray-100"
                          : "bg-gray-50 dark:bg-zinc-700 border-black text-muted-foreground group-hover:text-foreground hover:bg-comic-yellow hover:text-black"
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
