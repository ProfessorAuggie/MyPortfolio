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
    // Initial theme check
    const savedTheme = typeof window !== "undefined" ? localStorage.getItem("theme") as "dark" | "light" : "dark";
    const initialTheme = savedTheme || "dark";

    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }

    // Defer state updates asynchronously to satisfy strict react-hooks/set-state-in-effect lint rule
    const timer = setTimeout(() => {
      setMounted(true);
      setTheme(initialTheme);
    }, 0);

    return () => clearTimeout(timer);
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

  useEffect(() => {
    if (recruiterMode) return;

    const handleClick = (e: MouseEvent) => {
      // Don't trigger on buttons, inputs, textareas, links
      const target = e.target as HTMLElement;
      if (
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("a")
      ) {
        return;
      }

      const x = e.clientX;
      const y = e.clientY + window.scrollY;

      const emojis = ["💥", "POW!", "ZAP!", "✨", "BUG!", "👾", "🚀"];
      const text = emojis[Math.floor(Math.random() * emojis.length)];

      const elem = document.createElement("div");
      elem.innerText = text;
      elem.style.position = "absolute";
      elem.style.left = `${x}px`;
      elem.style.top = `${y}px`;
      elem.style.transform = "translate(-50%, -50%)";
      elem.style.fontFamily = "var(--font-heading)";
      elem.style.fontSize = Math.random() > 0.5 ? "24px" : "36px";
      elem.style.color = ["#FF3864", "#FFDE00", "#00C3FF", "#00E676"][Math.floor(Math.random() * 4)];
      elem.style.textShadow = "2px 2px 0px black";
      elem.style.pointerEvents = "none";
      elem.style.zIndex = "9999";
      elem.style.transition = "all 0.5s ease-out";

      document.body.appendChild(elem);

      // Animate out
      requestAnimationFrame(() => {
        elem.style.transform = `translate(-50%, -100px) rotate(${Math.random() * 40 - 20}deg) scale(1.4)`;
        elem.style.opacity = "0";
      });

      setTimeout(() => {
        elem.remove();
      }, 500);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [recruiterMode]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body relative antialiased transition-colors duration-300">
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
