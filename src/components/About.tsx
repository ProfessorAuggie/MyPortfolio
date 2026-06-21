"use client";

import React from "react";
import { GraduationCap, Calendar, MapPin, Award, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BIO, EDUCATION, CREDENTIALS } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-16 border-b border-border/40 font-hand">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <span className="highlight hl-pink">Who Am I? (Best Guess)</span>
        </h2>
        <p className="text-pencil dark:text-slate-400 text-xs mb-8 font-hand">
          The unabridged origin story — no buzzwords harmed, one fern sacrificed.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Bio Column */}
          <div className="md:col-span-7 space-y-4 text-sm md:text-base leading-relaxed text-ink dark:text-slate-300 sketch-box p-6 bg-[var(--card)] relative">
            {/* Lined paper margin effect */}
            <div className="absolute top-0 bottom-0 left-4 w-[1px] bg-red-pen/20 border-r border-red-pen/10 mr-4 h-full pointer-events-none" />
            
            <div className="pl-6 space-y-4">
              {BIO.map((para, index) => {
                if (index === 0) {
                  return (
                    <p
                      key={index}
                      className="about-text text-justify font-hand"
                      dangerouslySetInnerHTML={{
                        __html: `<span class="float-left text-5xl font-bold pr-2 pt-1 text-red-pen leading-none font-hand">Hi</span>${para.substring(
                          2
                        )}`,
                      }}
                    />
                  );
                }
                return (
                  <p key={index} className="about-text font-hand text-justify">
                    {para}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Education Timeline Column */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-xs uppercase tracking-wider text-pencil dark:text-slate-400 font-bold flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              Certificates of Survival
            </h3>

            <div className="relative border-l-2 border-dashed border-border pl-6 space-y-8">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Node - Looks like a pushpin/thumb-tack */}
                  <span
                    className={`absolute -left-[32px] top-1.5 h-4.5 w-4.5 rounded-full border-2 border-border flex items-center justify-center transition-all ${
                      edu.isActive ? "bg-red-pen shadow-md animate-wobble" : "bg-pencil/40"
                    }`}
                  >
                    {edu.isActive && <span className="h-1.5 w-1.5 rounded-full bg-white opacity-60" />}
                  </span>

                  <div className="sketch-box p-4 bg-[var(--card)] space-y-2.5 transition-all hover:scale-102 hover:rotate-1">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="text-xs font-hand font-bold text-red-pen flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.date}
                      </span>
                      {edu.isActive && (
                        <span className="px-2 py-0.5 rounded bg-highlight-green text-ink text-[9px] font-hand font-bold border border-ink">
                          Active
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-ink dark:text-foreground leading-tight">{edu.degree}</h4>
                    <p className="text-xs text-pencil dark:text-slate-400 flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-red-pen" />
                      {edu.institution}
                    </p>

                    {edu.details && (
                      <div className="mt-2 pt-2 border-t border-dashed border-border/60 grid grid-cols-2 gap-2 text-[10px]">
                        {edu.details.map((det, dIdx) => (
                          <div key={dIdx} className="bg-black/5 dark:bg-white/5 border border-border/30 p-1.5 rounded transform rotate-1">
                            <span className="font-bold block text-ink dark:text-slate-200">{det.label}</span>
                            <span className="text-pencil dark:text-slate-400 text-[9px]">{det.date}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Verified Credentials Section */}
            <div className="pt-6 border-t border-dashed border-border/40 space-y-4">
              <h3 className="text-xs uppercase tracking-wider text-pencil dark:text-slate-400 font-bold flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Verified Credentials & Badges
              </h3>
              
              <div className="space-y-3">
                {CREDENTIALS.map((cred, idx) => (
                  <div key={idx} className="sketch-box p-3 bg-[var(--card)] hover:scale-102 hover:rotate-1 transition-all flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${
                          cred.type === "recommendation" ? "bg-highlight-pink animate-pulse" :
                          cred.type === "appreciation" ? "bg-highlight-yellow" :
                          "bg-highlight-blue"
                        }`} />
                        <h4 className="text-xs font-bold text-ink dark:text-foreground leading-tight">{cred.title}</h4>
                      </div>
                      <p className="text-[10px] text-pencil dark:text-slate-400 leading-normal">{cred.issuer} • {cred.date}</p>
                    </div>
                    {cred.link && (
                      <a
                        href={cred.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded border border-border hover:bg-highlight-pink/30 text-pencil hover:text-ink cursor-pointer focus:outline-none transition-all flex items-center gap-0.5 text-[9px] font-mono font-bold shrink-0 bg-secondary/20"
                      >
                        View
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
