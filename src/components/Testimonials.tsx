"use client";

import React from "react";
import { Quote, HeartHandshake, ArrowUpRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Block */}
        <h2 className="text-2xl md:text-3xl font-heading bg-comic-pink text-white px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform -rotate-1 inline-block select-none mb-10">
          Testimonials & Recommendations
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Action Card */}
          <div className="md:col-span-5 border-3 border-black bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-6 relative overflow-hidden">
            {/* Themed solid accent bar */}
            <div className="absolute top-0 left-0 w-2 h-full bg-comic-pink select-none" />

            <div className="space-y-3 pl-2">
              <div className="flex items-center gap-2.5 select-none">
                <span className="h-9 w-9 rounded-lg bg-comic-yellow text-black border-2 border-black flex items-center justify-center shadow-[1.5px_1.5px_0px_#000]">
                  <Quote className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-heading font-extrabold text-foreground">Leave a Note</h3>
                  <p className="text-[10px] font-mono text-muted-foreground">GitHub-backed storage</p>
                </div>
              </div>

              <p className="text-xs text-muted-foreground font-body leading-relaxed">
                If you have worked with me on a project or studied with me at university, please submit a testimonial. Feedback is stored publicly in the repository issues.
              </p>
            </div>

            <div className="space-y-3 pl-2 select-none">
              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues/new?template=testimonial.yml"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-comic-pink text-white border-2 border-black text-xs font-heading font-extrabold rounded-lg shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none"
              >
                Add Recommendation
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="https://github.com/ProfessorAuggie/MyPortfolio/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-white dark:bg-zinc-950 text-foreground border-2 border-black text-xs font-heading font-extrabold rounded-lg shadow-[3px_3px_0px_#000] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#000] active:translate-y-[2px] active:shadow-[1px_1px_0px_#000] transition-all cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none"
              >
                View Submissions
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pl-2 text-[9px] font-body text-muted-foreground border-t-2 border-black border-dashed pt-4 select-none">
              <div className="bg-gray-50 dark:bg-zinc-900 border-2 border-black p-2 rounded-lg leading-relaxed shadow-[2px_2px_0px_#000]">
                <span className="font-heading font-bold text-foreground block mb-0.5 text-[10px]">Moderate & Edit</span>
                Items are screened before they are featured.
              </div>
              <div className="bg-gray-50 dark:bg-zinc-900 border-2 border-black p-2 rounded-lg leading-relaxed shadow-[2px_2px_0px_#000]">
                <span className="font-heading font-bold text-foreground block mb-0.5 text-[10px]">Verified</span>
                Authenticated with your GitHub account.
              </div>
            </div>
          </div>

          {/* Testimonials Display Grid */}
          <div className="md:col-span-7 border-3 border-black bg-white dark:bg-zinc-800 p-6 rounded-xl shadow-[4px_4px_0px_#000] flex flex-col justify-between space-y-6">
            <h3 className="text-xs uppercase font-heading tracking-wider font-extrabold text-foreground select-none">
              Featured Notes
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-zinc-900/50 border-3 border-black shadow-[4px_4px_0px_#000] space-y-3 flex flex-col justify-between">
                <p className="text-xs text-foreground font-body leading-relaxed italic">
                  &quot;Add a short quote here once you have a recommendation you want to feature on the site.&quot;
                </p>
                <span className="text-[10px] font-heading font-extrabold text-comic-pink block">
                  — Featured when approved
                </span>
              </div>

              <div className="p-4 rounded-xl bg-gray-50 dark:bg-zinc-900/50 border-3 border-black shadow-[4px_4px_0px_#000] space-y-3 flex flex-col justify-between">
                <p className="text-xs text-foreground font-body leading-relaxed italic">
                  &quot;Public GitHub issues make testimonials easy to review, moderate, and publish later to the portfolio.&quot;
                </p>
                <span className="text-[10px] font-heading font-extrabold text-comic-pink block">
                  — GitHub-backed storage
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-comic-blue/15 dark:bg-comic-blue/20 border-3 border-black text-xs text-foreground space-y-1.5 leading-relaxed shadow-[4px_4px_0px_#000]">
              <div className="font-heading font-bold text-foreground flex items-center gap-1.5 select-none">
                <HeartHandshake className="h-5 w-5 text-comic-pink" />
                Community Feedback Loop
              </div>
              <p className="text-[11px] font-body">
                By integrating GitHub issues, visitors submit verified statements directly from their accounts. This ensures integrity and streamlines recommendation updates.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
