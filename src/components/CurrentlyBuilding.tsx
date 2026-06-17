"use client";

import React from "react";
import { Server, Network, Trophy, Edit3 } from "lucide-react";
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
    <section id="building" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Block */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-heading bg-comic-green text-black px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform -rotate-1 inline-block select-none mb-2">
            Currently Building & Learning
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-2 select-none">
            Focus areas and technical skills I am actively sharpening
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CURRENTLY_BUILDING.map((item, idx) => {
            const Icon = getBuildingIcon(item.icon);

            let iconBg = "bg-comic-blue text-black";
            if (item.title.toLowerCase().includes("system")) iconBg = "bg-comic-purple text-white";
            if (item.title.toLowerCase().includes("competitive") || item.title.toLowerCase().includes("prog")) iconBg = "bg-comic-pink text-white";
            if (item.title.toLowerCase().includes("writing")) iconBg = "bg-comic-green text-black";

            return (
              <div
                key={idx}
                className="border-3 border-black bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] hover:-translate-y-0.5 transition-all flex flex-col justify-between h-[155px]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-foreground select-none">
                    <span className={`h-8 w-8 rounded-lg border-2 border-black flex items-center justify-center shadow-[1.5px_1.5px_0px_#000] ${iconBg}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <h3 className="text-xs font-heading font-bold tracking-tight">{item.title}</h3>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-body leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2 select-none">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 border-2 border-black rounded-md bg-gray-50 dark:bg-zinc-700 text-[9px] font-heading font-extrabold text-foreground/80 shadow-[1.5px_1.5px_0px_#000]"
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
