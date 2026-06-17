"use client";

import React, { useState } from "react";
import { Calendar, MapPin, ArrowRight, X, User2, Image as ImageIcon } from "lucide-react";
import { INTERNSHIPS, LEADERSHIP, TEAM_MEMBERS } from "@/data/portfolio";
import Image from "next/image";

export default function Experience() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="experience" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Internships Column */}
          <div className="space-y-6">
            <h2 className="text-xl md:text-2xl font-heading bg-comic-blue text-black px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform -rotate-1 inline-block select-none mb-2">
              Professional Experience
            </h2>

            <div className="relative border-l-4 border-black pl-6 space-y-6 ml-3">
              {INTERNSHIPS.map((item, idx) => (
                <div key={idx} className="relative">
                  
                  {/* Brutalist Node */}
                  <span
                    className={`absolute -left-[35px] top-1.5 h-5 w-5 rounded-full border-3 border-black flex items-center justify-center transition-all select-none ${
                      item.isActive
                        ? "bg-comic-pink shadow-[2px_2px_0px_#000]"
                        : "bg-white"
                    }`}
                  />

                  <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl space-y-3 hover:shadow-[6px_6px_0px_#000] hover:-translate-y-0.5 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                      <div>
                        <h3 className="text-sm font-heading font-extrabold text-foreground">{item.title}</h3>
                        <p className="text-xs font-heading font-bold text-comic-pink mt-0.5">
                          {item.company}
                        </p>
                      </div>
                      <span className="text-[9px] font-heading font-extrabold text-black bg-comic-yellow border-2 border-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-[2px_2px_0px_#000] select-none">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </span>
                    </div>

                    <div className="text-xs font-body text-muted-foreground flex items-center gap-1.5 select-none">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      {item.location}
                    </div>

                    <ul className="list-disc list-outside pl-4 text-xs text-foreground font-body space-y-1.5 leading-relaxed">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1 select-none">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 border-2 border-black rounded bg-gray-50 dark:bg-zinc-700 text-[9px] font-heading font-extrabold text-muted-foreground shadow-[1px_1px_0px_#000]"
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
            <h2 className="text-xl md:text-2xl font-heading bg-comic-purple text-white px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform rotate-1 inline-block select-none mb-2">
              Leadership & Community
            </h2>

            <div className="relative border-l-4 border-black pl-6 space-y-6 ml-3">
              {LEADERSHIP.map((item, idx) => (
                <div key={idx} className="relative">
                  
                  {/* Brutalist Node */}
                  <span
                    className={`absolute -left-[35px] top-1.5 h-5 w-5 rounded-full border-3 border-black flex items-center justify-center transition-all select-none ${
                      item.isActive
                        ? "bg-comic-pink shadow-[2px_2px_0px_#000]"
                        : "bg-white"
                    }`}
                  />

                  <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl space-y-3 hover:shadow-[6px_6px_0px_#000] hover:-translate-y-0.5 transition-all">
                    <div className="flex flex-wrap items-start justify-between gap-1.5">
                      <div>
                        <h3 className="text-sm font-heading font-extrabold text-foreground">{item.title}</h3>
                        <p className="text-xs font-heading font-bold text-comic-pink mt-0.5">
                          {item.company}
                        </p>
                      </div>
                      <span className="text-[9px] font-heading font-extrabold text-black bg-comic-yellow border-2 border-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-[2px_2px_0px_#000] select-none">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </span>
                    </div>

                    {item.description && (
                      <p className="text-xs text-foreground font-body leading-relaxed italic border-l-2 border-comic-purple pl-2">
                        {item.description}
                      </p>
                    )}

                    <ul className="list-disc list-outside pl-4 text-xs text-foreground font-body space-y-1.5 leading-relaxed">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1 select-none">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 border-2 border-black rounded bg-gray-50 dark:bg-zinc-700 text-[9px] font-heading font-extrabold text-muted-foreground shadow-[1px_1px_0px_#000]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {item.button && (
                        <button
                          onClick={() => setModalOpen(true)}
                          className="px-3 py-1.5 bg-comic-yellow hover:bg-yellow-300 text-black border-2 border-black text-[10px] font-heading font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-all active:translate-y-[2px] active:shadow-[0px_0px_0px_#000] shadow-[2px_2px_0px_#000] focus:outline-none"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm transition-opacity duration-300">
          <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-zinc-900 border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0_0_#000] space-y-6">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 bg-comic-pink text-white rounded-lg border-2 border-black shadow-[2px_2px_0px_#000] active:translate-y-[1px] transition-all cursor-pointer focus:outline-none"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div>
              <div className="inline-block text-[10px] font-heading font-bold bg-comic-blue border-2 border-black text-black px-2.5 py-0.5 rounded-full shadow-[2px_2px_0px_#000] mb-3 select-none">
                Executive Leadership
              </div>
              <h3 className="text-xl font-heading font-extrabold tracking-tight text-foreground">
                C Square Club Timeline & Impact
              </h3>
              <p className="text-xs text-muted-foreground mt-1 select-none">
                Chandigarh University, Mohali • Strategic Operations
              </p>
            </div>

            <p className="text-xs md:text-sm text-foreground font-body leading-relaxed">
              As Secretary (and Former President), I managed operations for a student community
              scaling to 4,000+ members. Below are the key milestones and events organized during
              my tenure.
            </p>

            {/* Banners Grid */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-heading tracking-wider font-extrabold text-foreground flex items-center gap-1.5 select-none">
                <ImageIcon className="h-4 w-4 text-comic-pink" />
                Featured Initiatives
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
                {/* Event 1 */}
                <div className="bg-white dark:bg-zinc-800 border-3 border-black rounded-xl overflow-hidden flex flex-col shadow-[4px_4px_0px_#000]">
                  <div className="relative h-36 w-full bg-zinc-950 border-b-2 border-black">
                    <Image
                      src="/assets/images/coding_geeks.png"
                      alt="Coding Geeks Event Banner"
                      fill
                      className="object-cover opacity-85"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-heading font-extrabold text-comic-pink">
                        Squid Game themed
                      </span>
                      <h5 className="text-xs font-heading font-bold text-foreground">Coding Geeks Hack</h5>
                      <p className="text-[10px] text-muted-foreground font-body leading-normal mt-1">
                        Algorithmic competition modeled after survival rounds. Handled 1,000+ live
                        registrations.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Event 2 */}
                <div className="bg-white dark:bg-zinc-800 border-3 border-black rounded-xl overflow-hidden flex flex-col shadow-[4px_4px_0px_#000]">
                  <div className="relative h-36 w-full bg-zinc-950 border-b-2 border-black">
                    <Image
                      src="/assets/images/cunifz_conference.png"
                      alt="CUNIFz Conference Banner"
                      fill
                      className="object-cover opacity-85"
                    />
                  </div>
                  <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-heading font-extrabold text-comic-purple">
                        Web3 & AI Tech Event
                      </span>
                      <h5 className="text-xs font-heading font-bold text-foreground">CUNIFz Tech Conference</h5>
                      <p className="text-[10px] text-muted-foreground font-body leading-normal mt-1">
                        High-profile conference detailing smart contracts, distributed ledgers,
                        and Generative AI deployment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Club Leadership Team */}
            <div className="space-y-3 pt-4 border-t-2 border-black border-dashed">
              <h4 className="text-xs uppercase font-heading tracking-wider font-extrabold text-foreground flex items-center gap-1.5 select-none">
                <User2 className="h-4 w-4 text-comic-pink" />
                Club Leadership Officers
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 select-none">
                {TEAM_MEMBERS.map((member, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-2.5 rounded-lg border-2 border-black bg-gray-50 dark:bg-zinc-800 text-center shadow-[2px_2px_0px_#000]"
                  >
                    <span className="text-[10px] font-heading font-extrabold text-foreground block">
                      {member.name}
                    </span>
                    <span className="text-[9px] font-mono font-bold text-muted-foreground mt-0.5 block">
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
