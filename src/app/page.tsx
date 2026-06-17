"use client";

import React, { useState, useEffect } from "react";
import Background3D from "@/components/Background3D";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CurrentlyBuilding from "@/components/CurrentlyBuilding";
import Projects from "@/components/Projects";
import CodingProfiles from "@/components/CodingProfiles";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Initial theme set
    const savedTheme = localStorage.getItem("theme") as "dark" | "light";
    const initialTheme = savedTheme || "dark"; // Default dark-first
    setTheme(initialTheme);

    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  };

  const toggleRecruiterMode = () => {
    setRecruiterMode((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add("recruiter-mode");
      } else {
        document.body.classList.remove("recruiter-mode");
      }
      return next;
    });
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans relative antialiased transition-colors duration-300">
      {/* 3D Canvas Background */}
      <Background3D recruiterMode={recruiterMode} theme={theme} />

      {/* Grid Overlay */}
      <div className="fixed inset-0 -z-30 tech-grid opacity-[0.8] pointer-events-none recruiter-hidden" />

      {/* Floating Header Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        recruiterMode={recruiterMode}
        toggleRecruiterMode={toggleRecruiterMode}
      />

      {/* Main Sections Wrapper */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 relative z-10 pt-16">
        <Hero recruiterMode={recruiterMode} />
        <About />
        <Skills />
        <Experience />
        <CurrentlyBuilding />
        <Projects recruiterMode={recruiterMode} />
        <CodingProfiles theme={theme} recruiterMode={recruiterMode} />
        <Testimonials />
        <Contact />
      </main>

      {/* Simple Footer */}
      <footer className="w-full border-t border-border/40 py-6 text-center text-[10px] font-mono text-muted-foreground relative z-10">
        © {new Date().getFullYear()} Vaibhav Kushwaha. Handcrafted with Next.js 15 & Tailwind CSS.
      </footer>
    </div>
  );
}
