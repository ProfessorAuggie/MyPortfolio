"use client";

import React, { useState, useEffect } from "react";
import { Briefcase, Users, Calendar, MapPin, ArrowRight, X, User2, Image as ImageIcon } from "lucide-react";
import { INTERNSHIPS, LEADERSHIP, TEAM_MEMBERS } from "@/data/portfolio";
import Image from "next/image";

export default function Experience() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section id="experience" className="py-16 border-b border-border/40 font-hand">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Internships Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-hand tracking-tight flex items-center gap-2 mb-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <span className="highlight hl-pink">Companies That Trusted Me 😬</span>
            </h2>

            <div className="relative border-l border-border pl-5 space-y-6">
              {INTERNSHIPS.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Circle Indicator */}
                  <span
                    className={`absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background flex items-center justify-center transition-all ${
                      item.isActive
                        ? "bg-primary shadow-[0_0_8px_rgba(99,102,241,0.4)]"
                        : "bg-muted-foreground/35"
                    }`}
                  />

                  <div className="glass-panel p-5 rounded-xl space-y-3 hover:border-primary/15 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                      <div>
                        <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                        <p className="text-xs font-mono font-medium text-primary mt-0.5">
                          {item.company}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono font-medium text-muted-foreground flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-full">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </span>
                    </div>

                    <div className="text-xs text-muted-foreground/80 flex items-center gap-1.5">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </div>

                    <ul className="list-disc list-outside pl-4 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-black/10 dark:bg-white/5 border border-border/40 text-[9px] font-mono font-semibold text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-hand tracking-tight flex items-center gap-2 mb-2">
              <Users className="h-5 w-5 text-primary" />
              <span className="highlight hl-green">Humans I Didn&apos;t Disappoint</span>
            </h2>

            <div className="relative border-l border-border pl-5 space-y-6">
              {LEADERSHIP.map((item, idx) => (
                <div key={idx} className="relative">
                  {/* Circle Indicator */}
                  <span
                    className={`absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background flex items-center justify-center transition-all ${
                      item.isActive
                        ? "bg-primary shadow-[0_0_8px_rgba(99,102,241,0.4)]"
                        : "bg-muted-foreground/35"
                    }`}
                  />

                  <div className="glass-panel p-5 rounded-xl space-y-3 hover:border-primary/15 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                      <div>
                        <h3 className="text-sm font-bold text-foreground">
                          {item.roles ? item.company : item.title}
                        </h3>
                        <p className="text-xs font-mono font-medium text-primary mt-0.5">
                          {item.roles ? item.title : item.company}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono font-medium text-muted-foreground flex items-center gap-1 bg-secondary px-2 py-0.5 rounded-full">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </span>
                    </div>

                    {item.roles ? (
                      <div className="relative border-l border-dashed border-border/40 pl-4 ml-1.5 space-y-5 mt-2">
                        {item.roles.map((role, rIdx) => (
                          <div key={rIdx} className="relative">
                            {/* Nested dot indicator */}
                            <span className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-primary" />
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center justify-between gap-1.5">
                                <h4 className="text-xs font-bold text-foreground">{role.title}</h4>
                                <span className="text-[9px] font-mono font-medium text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-full">
                                  {role.date}
                                </span>
                              </div>
                              {role.description && (
                                <p className="text-[11px] text-foreground/80 leading-relaxed italic">
                                  {role.description}
                                </p>
                              )}
                              <ul className="list-disc list-outside pl-3.5 text-[11px] text-muted-foreground space-y-1 leading-relaxed">
                                {role.points.map((pt, pIdx) => (
                                  <li key={pIdx}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <>
                        {item.description && (
                          <p className="text-xs text-foreground/80 leading-relaxed italic">
                            {item.description}
                          </p>
                        )}

                        <ul className="list-disc list-outside pl-4 text-xs text-muted-foreground space-y-1.5 leading-relaxed">
                          {item.points.map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                      </>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-black/10 dark:bg-white/5 border border-border/40 text-[9px] font-mono font-semibold text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {item.button && (
                        <button
                          onClick={() => setModalOpen(true)}
                          className="px-3 py-1 bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary text-[10px] font-semibold rounded-md flex items-center gap-1 cursor-pointer transition-all active:scale-95 focus:outline-none"
                        >
                          {item.button.text}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* C Square Club Details Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto sketch-box border border-border bg-[var(--card)] rounded-2xl p-6 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div>
              <div className="inline-block text-[10px] font-mono font-bold text-primary px-2.5 py-0.5 rounded-full border border-primary/20 bg-primary/5 mb-2">
                Executive Leadership
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                C Square Club Timeline & Impact
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Chandigarh University, Mohali • Strategic Operations
              </p>
            </div>

            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              As Secretary (and Former President), I managed operations for a student community
              scaling to 4,000+ members. Below are the key milestones and events organized during
              my tenure.
            </p>

            {/* Banners Grid */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-foreground flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4 text-primary" />
                Featured Initiatives
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Event 1 */}
                <div className="bg-black/20 dark:bg-white/5 border border-border/40 rounded-xl overflow-hidden flex flex-col">
                  <div className="relative h-36 w-full bg-zinc-950">
                    <Image
                      src="/assets/images/coding_geeks.png"
                      alt="Coding Geeks Event Banner"
                      fill
                      className="object-cover opacity-80"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-pink-500 font-bold">
                        Squid Game themed
                      </span>
                      <h5 className="text-xs font-bold text-foreground">Coding Geeks Hack</h5>
                      <p className="text-[10px] text-muted-foreground leading-normal mt-1">
                        Algorithmic competition modeled after survival rounds. Handled 1,000+ live
                        registrations.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Event 2 */}
                <div className="bg-black/20 dark:bg-white/5 border border-border/40 rounded-xl overflow-hidden flex flex-col">
                  <div className="relative h-36 w-full bg-zinc-950">
                    <Image
                      src="/assets/images/cunifz_conference.png"
                      alt="CUNIFz Conference Banner"
                      fill
                      className="object-cover opacity-80"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-purple-400 font-bold">
                        Web3 & AI Tech Event
                      </span>
                      <h5 className="text-xs font-bold text-foreground">CUNIFz Tech Conference</h5>
                      <p className="text-[10px] text-muted-foreground leading-normal mt-1">
                        High-profile conference detailing smart contracts, distributed ledgers,
                        and Generative AI deployment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Club Leadership Team */}
            <div className="space-y-3 pt-2 border-t border-border/40">
              <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-foreground flex items-center gap-1.5">
                <User2 className="h-4 w-4 text-primary" />
                Club Leadership Officers
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TEAM_MEMBERS.map((member, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-2.5 rounded-lg border border-border/50 bg-secondary/50 text-center"
                  >
                    <span className="text-[10px] font-semibold text-foreground block">
                      {member.name}
                    </span>
                    <span className="text-[9px] font-mono text-muted-foreground mt-0.5 block">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
