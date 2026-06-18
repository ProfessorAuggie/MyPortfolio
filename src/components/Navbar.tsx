"use client";

import React from "react";
import { Sun, Moon, Sparkles } from "lucide-react";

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
  // Each nav item: label shown on the post-it, section id to scroll to, color classes, rotation
  const navItems = [
    { label: "Who am I?",   short: "Me?",     id: "about",           bg: "bg-[#fdfd96]", rotate: "-rotate-2" },
    { label: "My Spells",   short: "Skills",  id: "skills",           bg: "bg-[#ffb7b2]", rotate: "rotate-1"  },
    { label: "Messy Code",  short: "Code",    id: "projects",         bg: "bg-[#b5ead7]", rotate: "-rotate-1" },
    { label: "Work Crimes", short: "Work",    id: "experience",       bg: "bg-[#c9b1ff]", rotate: "rotate-2"  },
    { label: "My Scores",   short: "Scores",  id: "coding-profiles",  bg: "bg-[#80d8ff]", rotate: "-rotate-1" },
    { label: "Ping Me!",    short: "Ping!",   id: "contact",          bg: "bg-[#ff80ab]", rotate: "rotate-1"  },
  ];

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-300"
    >
      <div className="sketch-box px-4 py-2.5 flex items-center justify-between shadow-lg">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 font-semibold tracking-tight hover:opacity-80 transition-opacity cursor-pointer focus:outline-none shrink-0"
        >
          <span className="h-7 w-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-mono font-bold border border-ink shadow-[1px_2px_0px_rgba(0,0,0,0.15)]">
            C++
          </span>
          <span className="font-hand text-sm font-bold hidden sm:inline-block">Vaibhav.cpp</span>
        </button>

        {/* Post-it Nav Items */}
        <div className="flex items-end gap-1 sm:gap-2 overflow-x-auto no-scrollbar px-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`
                ${item.bg} ${item.rotate}
                font-hand font-bold text-ink text-[10px] sm:text-xs
                px-2 sm:px-3.5 py-1.5 sm:py-2
                border border-ink/20
                shadow-[1px_2px_3px_rgba(0,0,0,0.12)]
                hover:scale-110 hover:rotate-0 hover:shadow-[2px_4px_6px_rgba(0,0,0,0.18)]
                transition-all duration-200 cursor-pointer
                whitespace-nowrap
                focus:outline-none
              `}
              title={item.label}
            >
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Toggles */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Recruiter Mode */}
          <button
            onClick={toggleRecruiterMode}
            className={`p-1.5 sm:px-3 sm:py-1 rounded-md cursor-pointer flex items-center gap-1 transition-all text-xs font-hand font-bold focus:outline-none border-2 ${
              recruiterMode
                ? "bg-highlight-green text-ink border-ink rotate-1"
                : "border-ink hover:bg-highlight-pink/30 hover:rotate-1"
            }`}
            title="Toggle Recruiter Mode"
          >
            <Sparkles className={`h-3.5 w-3.5 ${recruiterMode ? "animate-pulse" : ""}`} />
            <span className="hidden lg:inline">Recruiter Mode</span>
            <span className="hidden sm:inline lg:hidden">{recruiterMode ? "ON" : "OFF"}</span>
          </button>

          {/* Divider - hidden on mobile */}
          <div className="h-5 w-[2px] bg-border recruiter-hidden mx-0.5 hidden sm:block" />

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 sm:p-2 rounded-full border-2 border-border hover:bg-highlight-blue/30 text-ink dark:text-foreground transition-all cursor-pointer focus:outline-none recruiter-hidden"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-highlight-yellow" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
