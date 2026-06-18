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
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Background3D from "@/components/Background3D";

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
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
    });
  }, []);

  // Ink splatter click listener
  useEffect(() => {
    if (recruiterMode) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Ignore if clicking on interactive elements
      if (
        ["A", "BUTTON", "INPUT", "TEXTAREA", "LABEL"].includes(target.tagName) ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("label")
      ) {
        return;
      }

      const splatter = document.createElement("div");
      const colors = ["#ffeb3b", "#ff80ab", "#80d8ff", "#b2ff59", "#d32f2f"];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 30 + 15;
      const rot = Math.random() * 360;

      splatter.style.position = "absolute";
      splatter.style.left = `${e.clientX + window.scrollX - size / 2}px`;
      splatter.style.top = `${e.clientY + window.scrollY - size / 2}px`;
      splatter.style.width = `${size}px`;
      splatter.style.height = `${size}px`;
      splatter.style.pointerEvents = "none";
      splatter.style.zIndex = "999";
      splatter.style.transform = `rotate(${rot}deg)`;
      splatter.style.transition = "all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)";
      splatter.style.opacity = "0.85";

      splatter.innerHTML = `
        <svg viewBox="0 0 100 100" style="width: 100%; height: 100%;">
          <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" fill="${color}" opacity="0.6"/>
          <path d="M50 20 L55 45 L80 50 L55 55 L50 80 L45 55 L20 50 L45 45 Z" fill="${color}"/>
        </svg>
      `;

      document.body.appendChild(splatter);

      requestAnimationFrame(() => {
        splatter.style.transform = `rotate(${rot + 45}deg) scale(1.4)`;
        splatter.style.opacity = "0";
      });

      setTimeout(() => {
        splatter.remove();
      }, 500);
    };

    document.addEventListener("click", handleGlobalClick);
    return () => {
      document.removeEventListener("click", handleGlobalClick);
    };
  }, [recruiterMode]);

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
    <div className={`flex flex-col min-h-screen bg-background text-foreground relative antialiased transition-colors duration-300 ${recruiterMode ? 'font-sans' : 'font-hand'}`}>
      <Background3D theme={theme} recruiterMode={recruiterMode} />
      {/* Floating Header Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        recruiterMode={recruiterMode}
        toggleRecruiterMode={toggleRecruiterMode}
      />

      {/* Main Sections Wrapper */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-6 relative z-10 pt-16">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <CurrentlyBuilding recruiterMode={recruiterMode} />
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
