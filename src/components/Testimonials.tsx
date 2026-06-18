"use client";

import React from "react";
import { MessageSquare, Quote, HeartHandshake, ArrowUpRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-8 flex items-center gap-2 font-hand">
          <MessageSquare className="h-6 w-6 text-primary" />
          <span className="highlight hl-yellow">Things People Said (On Record)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch font-hand">
          {/* Action Card */}
          <div className="md:col-span-5 sketch-box p-6 bg-[var(--card)] flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Red Pen edge */}
            <div className="absolute top-0 left-0 w-[4px] h-full bg-red-pen" />

            <div className="space-y-3 pl-2">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded border border-border bg-highlight-yellow/10 text-primary flex items-center justify-center shrink-0">
                  <Quote className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-ink dark:text-foreground">Drop a Note (I Won&apos;t Cry)</h3>
                  <p className="text-[10px] font-mono text-pencil dark:text-slate-400">GitHub-backed, peer-reviewed praise</p>
                </div>
              </div>

              <p className="text-xs text-pencil dark:text-slate-300 leading-relaxed">
                If you have worked with me on a project or studied with me at university, please submit a testimonial. Feedback is stored publicly in the repository issues.
              </p>
            </div>

            <div className="space-y-2.5 pl-2">
              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues/new?template=testimonial.yml"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-highlight-yellow text-ink border-2 border-border text-xs font-bold rounded-none shadow-sm hover:bg-yellow-400 hover:scale-102 transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
              >
                Add Recommendation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 border-2 border-border hover:bg-highlight-blue/30 text-ink text-xs font-bold rounded-none transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
              >
                View Submissions
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[9px] pt-4 border-t border-dashed border-border/40 pl-2">
              <div className="bg-black/5 dark:bg-white/5 p-2 rounded border border-border/20 leading-relaxed text-pencil dark:text-slate-400">
                <span className="font-bold text-ink dark:text-slate-200 block mb-0.5">Moderate & Edit</span>
                Items are screened before they are featured.
              </div>
              <div className="bg-black/5 dark:bg-white/5 p-2 rounded border border-border/20 leading-relaxed text-pencil dark:text-slate-400">
                <span className="font-bold text-ink dark:text-slate-200 block mb-0.5">Verified</span>
                Authenticated with your GitHub account.
              </div>
            </div>
          </div>

          {/* Testimonials Display Grid */}
          <div className="md:col-span-7 sketch-box p-6 bg-[var(--card)] flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="tape"></div>
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-ink dark:text-foreground">
              Pinned Praise
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="post-it bg-[#fdfd96] p-4 text-center transform -rotate-2 hover:rotate-0 hover:scale-102 transition-all cursor-pointer flex flex-col justify-between space-y-3 border border-border/10 text-ink">
                <p className="text-xs text-pencil leading-relaxed italic">
                  &quot;Add a short quote here once you have a recommendation you want to feature on the site.&quot;
                </p>
                <span className="text-[10px] font-hand text-red-pen font-bold block">
                  — Featured when approved
                </span>
              </div>

              <div className="post-it bg-[#ffb7b2] p-4 text-center transform rotate-2 hover:rotate-0 hover:scale-102 transition-all cursor-pointer flex flex-col justify-between space-y-3 border border-border/10 text-ink">
                <p className="text-xs text-pencil leading-relaxed italic">
                  &quot;Public GitHub issues make testimonials easy to review, moderate, and publish later to the portfolio.&quot;
                </p>
                <span className="text-[10px] font-hand text-red-pen font-bold block">
                  — GitHub-backed storage
                </span>
              </div>
            </div>

            <div className="p-4 rounded border-2 border-dashed border-border text-xs text-pencil dark:text-slate-300 space-y-1.5 leading-relaxed bg-black/5 dark:bg-white/5">
              <div className="font-bold text-ink dark:text-foreground flex items-center gap-1">
                <HeartHandshake className="h-5 w-5 text-red-pen" />
                Community Feedback Loop
              </div>
              <p className="text-[11px]">
                By integrating GitHub issues, visitors submit verified statements directly from their accounts. This ensures integrity and streamlines recommendation updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
