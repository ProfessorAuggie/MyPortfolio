"use client";

import React from "react";
import { Sun, Moon, Briefcase, User, Layers, FolderGit2, LineChart, Mail, Sparkles } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
}

const tabColors: Record<string, string> = {
  about: "hover:bg-comic-blue hover:text-black hover:border-black",
  skills: "hover:bg-comic-pink hover:text-white hover:border-black",
  experience: "hover:bg-comic-green hover:text-black hover:border-black",
  projects: "hover:bg-comic-yellow hover:text-black hover:border-black",
  "coding-profiles": "hover:bg-comic-purple hover:text-white hover:border-black",
  contact: "hover:bg-comic-pink hover:text-white hover:border-black"
};

export default function Navbar({
  theme,
  toggleTheme,
  recruiterMode,
  toggleRecruiterMode,
}: NavbarProps) {
  const navItems = [
    { label: "About", id: "about", icon: User },
    { label: "Skills", id: "skills", icon: Layers },
    { label: "Experience", id: "experience", icon: Briefcase },
    { label: "Projects", id: "projects", icon: FolderGit2 },
    { label: "Stats", id: "coding-profiles", icon: LineChart },
    { label: "Contact", id: "contact", icon: Mail },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // offset to account for floating navbar
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl transition-all duration-300">
      <div className="glass-panel rounded-2xl md:rounded-full px-4 py-2.5 flex flex-col md:flex-row gap-3 md:gap-0 items-center justify-between shadow-[6px_6px_0px_#000] border-3 border-black bg-white dark:bg-zinc-900 transition-colors">
        {/* Logo / Branding */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-heading font-extrabold text-sm border-2 border-black bg-comic-yellow px-3.5 py-1.5 rounded-xl transform -rotate-2 hover:rotate-0 hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#000] shadow-[3px_3px_0_0_#000] transition-all duration-200 text-black cursor-pointer focus:outline-none"
        >
          <span className="font-heading text-base">{ "{ Vaibhav.cpp }" }</span>
        </button>

        {/* Navigation items */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className={`p-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs font-bold font-heading border-2 border-transparent text-muted-foreground hover:text-foreground transition-all cursor-pointer flex items-center gap-1 focus:outline-none ${tabColors[item.id] || "hover:bg-white hover:border-black"}`}
                title={item.label}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Recruiter Mode Toggle */}
          <button
            onClick={toggleRecruiterMode}
            className={`p-1.5 sm:px-3 sm:py-1.5 rounded-full border-2 border-black shadow-[3px_3px_0_0_#000] cursor-pointer flex items-center gap-1 transition-all text-xs font-heading font-bold focus:outline-none relative overflow-hidden group hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#000] ${
              recruiterMode
                ? "bg-comic-green text-black"
                : "bg-white dark:bg-zinc-800 text-muted-foreground hover:text-foreground"
            }`}
            title="Toggle Recruiter Mode (Tighter, simple, print-friendly review layout)"
          >
            <Sparkles className={`h-4 w-4 ${recruiterMode ? "animate-pulse" : "group-hover:rotate-12 transition-transform"}`} />
            <span className="hidden lg:inline">Recruiter Mode</span>
            <span className="hidden sm:inline lg:hidden">{recruiterMode ? "ON" : "OFF"}</span>
          </button>

          {/* Divider */}
          <div className="h-5 w-[2px] bg-black dark:bg-white recruiter-hidden mx-0.5" />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 sm:p-2 rounded-full border-2 border-black bg-white dark:bg-zinc-800 shadow-[3px_3px_0_0_#000] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000] active:translate-y-[2px] active:shadow-[1px_1px_0_0_#000] text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none recruiter-hidden"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
