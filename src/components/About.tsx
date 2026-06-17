"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { BIO, EDUCATION } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold font-sans tracking-tight mb-8 flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          About & Education
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Bio Column */}
          <div className="md:col-span-7 space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground">
            {BIO.map((para, index) => {
              if (index === 0) {
                return (
                  <p
                    key={index}
                    className="about-text text-foreground font-sans text-justify"
                    dangerouslySetInnerHTML={{
                      __html: `<span className="float-left text-5xl font-bold font-sans pr-2 pt-1 text-primary line-height-1 leading-none">H</span>${para.substring(
                        2
                      )}`,
                    }}
                  />
                );
              }
              return (
                <p key={index} className="about-text font-sans">
                  {para}
                </p>
              );
            })}
          </div>

          {/* Education Timeline Column */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Academic History
            </h3>

            <div className="relative border-l border-border pl-6 space-y-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[30px] top-1.5 h-4 w-4 rounded-full border-2 border-background flex items-center justify-center transition-all ${
                      edu.isActive ? "bg-primary shadow-[0_0_10px_rgba(99,102,241,0.5)]" : "bg-muted-foreground/35"
                    }`}
                  />

                  <div className="glass-panel p-4 rounded-xl space-y-2.5 transition-all hover:border-primary/20">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="text-xs font-mono font-medium text-primary flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.date}
                      </span>
                      {edu.isActive && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                          Active
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-foreground leading-tight">{edu.degree}</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-muted-foreground/80" />
                      {edu.institution}
                    </p>

                    {edu.details && (
                      <div className="mt-2 pt-2 border-t border-border/40 grid grid-cols-2 gap-2 text-[10px]">
                        {edu.details.map((det, dIdx) => (
                          <div key={dIdx} className="bg-black/10 dark:bg-white/5 p-1.5 rounded">
                            <span className="font-semibold block text-foreground">{det.label}</span>
                            <span className="text-muted-foreground text-[9px]">{det.date}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
