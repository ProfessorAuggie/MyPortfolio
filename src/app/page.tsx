"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CurrentlyBuilding from "@/components/CurrentlyBuilding";
import Projects from "@/components/Projects";
import CodingProfiles from "@/components/CodingProfiles";
import Contact from "@/components/Contact";


export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [recruiterMode, setRecruiterMode] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (localStorage.getItem("theme") === "light") {
        document.documentElement.classList.remove("dark");
        setTheme("light");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("recruiter-mode", recruiterMode);
    return () => document.body.classList.remove("recruiter-mode");
  }, [recruiterMode]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    setTheme(next);
    localStorage.setItem("theme", next);
  }

  return (
    <div className="min-h-screen font-sans">
      <a className="sr-only focus:not-sr-only" href="#content">Skip to content</a>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        recruiterMode={recruiterMode}
        toggleRecruiterMode={() => setRecruiterMode(!recruiterMode)}
      />

      {/* Main Sections Wrapper */}
      <main id="content" className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <Hero />
        <Projects recruiterMode={recruiterMode} />
        <Experience />
        <Skills />
        <About />
        <CurrentlyBuilding recruiterMode={recruiterMode} />
        <CodingProfiles theme={theme} recruiterMode={recruiterMode} />
        <Contact />
      </main>

      {/* Simple Footer */}
      <footer className="w-full border-t border-border/40 py-6 text-center text-[10px] font-mono text-muted-foreground relative z-10">
        © {new Date().getFullYear()} Vaibhav Kushwaha.
      </footer>
    </div>
  );
}
