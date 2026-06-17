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

export default function CurrentlyBuilding() {
  return (
    <section id="building" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-sans tracking-tight flex items-center gap-2">
            <Heart className="h-6 w-6 text-primary animate-pulse" />
            Currently Building & Learning
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-1">
            Focus areas and technical skills I am actively sharpening
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CURRENTLY_BUILDING.map((item, idx) => {
            const Icon = getBuildingIcon(item.icon);

            // Resolve border classes for Next.js component to keep them clean
            let borderStyle = "border-t-primary";
            if (item.borderClass.includes("purple")) borderStyle = "border-t-purple-500";
            if (item.borderClass.includes("pink")) borderStyle = "border-t-pink-500";
            if (item.borderClass.includes("emerald")) borderStyle = "border-t-emerald-500";

            return (
              <div
                key={idx}
                className={`glass-panel border-t-2 ${borderStyle} p-4 rounded-xl border border-border/80 flex flex-col justify-between h-[150px] transition-all hover:scale-[1.01] hover:shadow-sm`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-foreground">
                    <Icon className="h-4.5 w-4.5 text-primary" />
                    <h3 className="text-xs font-bold font-sans tracking-tight">{item.title}</h3>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded bg-secondary text-[9px] font-mono font-medium text-foreground/80 border border-border"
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
