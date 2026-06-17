"use client";

import React from "react";
import { MessageSquare, Quote, HeartHandshake, GitPullRequest, ArrowUpRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold font-sans tracking-tight mb-8 flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          Testimonials & Recommendations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Action Card */}
          <div className="md:col-span-5 glass-panel p-6 rounded-xl border border-border flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Gradient edge */}
            <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-primary to-purple-500" />

            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                  <Quote className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Leave a Note</h3>
                  <p className="text-[10px] font-mono text-muted-foreground">GitHub-backed storage</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                If you have worked with me on a project or studied with me at university, please submit a testimonial. Feedback is stored publicly in the repository issues.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues/new?template=testimonial.yml"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-primary text-white text-xs font-semibold rounded-md shadow-md hover:bg-brand-600 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
              >
                Add Recommendation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 border border-border hover:bg-secondary text-foreground text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
              >
                View Submissions
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[9px] pt-4 border-t border-border/40">
              <div className="bg-black/10 dark:bg-white/5 p-2 rounded border border-border/40 leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground block mb-0.5">Moderate & Edit</span>
                Items are screened before they are featured.
              </div>
              <div className="bg-black/10 dark:bg-white/5 p-2 rounded border border-border/40 leading-relaxed text-muted-foreground">
                <span className="font-bold text-foreground block mb-0.5">Verified</span>
                Authenticated with your GitHub account.
              </div>
            </div>
          </div>

          {/* Testimonials Display Grid */}
          <div className="md:col-span-7 glass-panel p-6 rounded-xl border border-border flex flex-col justify-between space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-wider font-bold text-foreground">
              Featured Notes
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-black/15 dark:bg-white/5 border border-border/40 space-y-3 flex flex-col justify-between">
                <p className="text-xs text-muted-foreground leading-relaxed italic">
                  "Add a short quote here once you have a recommendation you want to feature on the site."
                </p>
                <span className="text-[10px] font-mono text-primary font-semibold block">
                  — Featured when approved
                </span>
              </div>

              <div className="p-4 rounded-lg bg-black/15 dark:bg-white/5 border border-border/40 space-y-3 flex flex-col justify-between">
                <p className="text-xs text-muted-foreground leading-relaxed italic">
                  "Public GitHub issues make testimonials easy to review, moderate, and publish later to the portfolio."
                </p>
                <span className="text-[10px] font-mono text-primary font-semibold block">
                  — GitHub-backed storage
                </span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/40 border border-border/50 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
              <div className="font-bold text-foreground flex items-center gap-1">
                <HeartHandshake className="h-4.5 w-4.5 text-primary" />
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
