"use client";

import React from "react";
import { Server, Network, Trophy, Edit3, Heart } from "lucide-react";
import { CURRENTLY_BUILDING } from "@/data/portfolio";

const getBuildingIcon = (iconName: string) => {
  switch (iconName.toLowerCase()) {
    case "server":
      return Server;
    case "network":
      return Network;
    case "trophy":
      return Trophy;
    case "edit3":
      return Edit3;
    default:
      return Server;
  }
};

export default function CurrentlyBuilding({ recruiterMode }: { recruiterMode: boolean }) {
  return (
    <section id="building" className="py-16 border-b border-border/40 font-hand">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary animate-pulse" />
            <span className="highlight hl-yellow">What&apos;s Consuming My Sanity</span>
          </h2>
          <p className="text-pencil text-xs font-hand mt-1">
            Things I obsess over at 3 AM instead of sleeping like a normal person.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CURRENTLY_BUILDING.map((item, idx) => {
            const Icon = getBuildingIcon(item.icon);

            // Resolve border classes for Next.js component to keep them clean
            let markerColor = "border-t-red-pen";
            if (item.borderClass.includes("purple")) markerColor = "border-t-highlight-blue";
            if (item.borderClass.includes("pink")) markerColor = "border-t-highlight-pink";
            if (item.borderClass.includes("emerald")) markerColor = "border-t-highlight-green";

            return (
              <div
                key={idx}
                className={`sketch-box bg-[var(--card)] border-t-4 ${markerColor} p-4 flex flex-col justify-between transition-all hover:scale-102 hover:rotate-1 ${
                  recruiterMode ? "h-auto min-h-[155px]" : "h-[155px]"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-ink dark:text-foreground">
                    <Icon className="h-5 w-5 text-red-pen" />
                    <h3 className="text-xs font-bold tracking-tight">{item.title}</h3>
                  </div>
                  <p className="text-[11px] text-pencil dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-secondary text-[9px] font-mono font-medium text-ink dark:text-slate-200 border border-border/40"
                    >
                      {tag}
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
