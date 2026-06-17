"use client";

import React from "react";
import { Calendar, MapPin, Award } from "lucide-react";
import { BIO, EDUCATION } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Header Banner */}
        <h2 className="text-2xl md:text-3xl font-heading mb-10 inline-block bg-comic-yellow text-black px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform -rotate-1 select-none">
          About & Education
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Bio & Polaroid Column */}
          <div className="md:col-span-7 space-y-6">
            
            {/* Polaroid Frame of Photo */}
            <div className="flex justify-center md:justify-start mb-4 select-none">
              <div className="bg-white text-black border-3 border-black p-3 pb-5 rounded-sm shadow-[5px_5px_0px_#000] transform rotate-2 max-w-[190px] text-center">
                <div className="border-3 border-black overflow-hidden w-[160px] h-[160px] bg-muted mb-2">
                  <picture>
                    <source type="image/webp" srcSet="assets/images/Vaibhav-320.webp 320w, assets/images/Vaibhav-640.webp 640w, assets/images/Vaibhav-1280.webp 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                    <source type="image/jpeg" srcSet="assets/images/Vaibhav-320.jpg 320w, assets/images/Vaibhav-640.jpg 640w, assets/images/Vaibhav-1280.jpg 1280w" sizes="(max-width: 640px) 320px, (max-width: 1024px) 640px, 1280px" />
                    <img src="assets/images/Vaibhav.jpeg" alt="Vaibhav Kushwaha" className="w-full h-full object-cover" />
                  </picture>
                </div>
                <div className="font-heading text-[10px] uppercase tracking-wider font-bold">Vaibhav.cpp</div>
              </div>
            </div>

            {/* Paragraphs */}
            <div className="space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground font-body">
              {BIO.map((para, index) => {
                if (index === 0) {
                  return (
                    <p
                      key={index}
                      className="text-foreground text-justify font-body"
                      dangerouslySetInnerHTML={{
                        __html: `<span class="float-left text-5xl font-heading pr-2 pt-1 text-comic-pink leading-none select-none">H</span>${para.substring(
                          2
                        )}`,
                      }}
                    />
                  );
                }
                return (
                  <p key={index} className="text-foreground font-body">
                    {para}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Education Timeline Column */}
          <div className="md:col-span-5 space-y-6">
            <h3 className="text-xs uppercase font-heading tracking-wider text-muted-foreground font-bold flex items-center gap-2 select-none">
              <Award className="h-4 w-4 text-comic-pink" />
              Academic History
            </h3>

            {/* Timline Tracker */}
            <div className="relative border-l-4 border-black pl-6 space-y-8 ml-3">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="relative">
                  {/* Custom brutalist node */}
                  <span
                    className={`absolute -left-[35px] top-1.5 h-5 w-5 rounded-full border-3 border-black flex items-center justify-center transition-all select-none ${
                      edu.isActive ? "bg-comic-yellow shadow-[2px_2px_0px_#000]" : "bg-white"
                    }`}
                  />

                  <div className="border-3 border-black bg-white dark:bg-zinc-800 p-4 rounded-xl shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] transition-all hover:-translate-y-0.5 space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-1">
                      <span className="text-[10px] font-heading font-extrabold text-comic-pink flex items-center gap-1 select-none">
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.date}
                      </span>
                      {edu.isActive && (
                        <span className="px-2 py-0.5 border-2 border-black text-[9px] font-heading font-extrabold bg-comic-green text-black select-none">
                          Active
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-heading font-bold text-foreground leading-tight">{edu.degree}</h4>
                    
                    <p className="text-xs font-body text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                      {edu.institution}
                    </p>

                    {edu.details && (
                      <div className="mt-2 pt-2 border-t-2 border-black border-dashed grid grid-cols-2 gap-2 text-[10px] select-none">
                        {edu.details.map((det, dIdx) => (
                          <div key={dIdx} className="bg-comic-blue/10 dark:bg-comic-blue/20 border-2 border-black p-1.5 rounded-lg text-foreground font-body">
                            <span className="font-bold block">{det.label}</span>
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
