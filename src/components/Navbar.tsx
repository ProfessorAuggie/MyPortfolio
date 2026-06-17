"use client";

import React from "react";
import { Sun, Moon, Briefcase, User, Layers, FolderGit2, LineChart, Mail, Sparkles } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
}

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
      <div className="glass-panel rounded-full px-4 py-2.5 flex items-center justify-between shadow-lg backdrop-blur-md">
        {/* Logo / Branding */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-semibold tracking-tight hover:opacity-80 transition-opacity cursor-pointer focus:outline-none"
        >
          <span className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-mono">
            C++
          </span>
          <span className="font-sans text-sm hidden sm:inline-block">Vaibhav.cpp</span>
        </button>

        {/* Navigation items */}
        <div className="flex items-center gap-0.5 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="p-1.5 sm:px-3 sm:py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer flex items-center gap-1 focus:outline-none"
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
            className={`p-1.5 sm:p-2 rounded-full cursor-pointer flex items-center gap-1 transition-all text-xs font-mono font-bold focus:outline-none relative overflow-hidden group border ${
              recruiterMode
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                : "border-border hover:bg-secondary text-muted-foreground hover:text-foreground"
            }`}
            title="Toggle Recruiter Mode (Tighter, simple, print-friendly review layout)"
          >
            <Sparkles className={`h-4 w-4 ${recruiterMode ? "animate-pulse" : "group-hover:rotate-12 transition-transform"}`} />
            <span className="hidden lg:inline">Recruiter Mode</span>
            <span className="hidden sm:inline lg:hidden">{recruiterMode ? "ON" : "OFF"}</span>
          </button>

          {/* Divider */}
          <div className="h-5 w-[1px] bg-border recruiter-hidden mx-0.5" />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 sm:p-2 rounded-full border border-border hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer focus:outline-none recruiter-hidden"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
