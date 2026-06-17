"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink, Trophy, ShieldCheck, Flame, Star, Award, BookOpen, GitFork } from "lucide-react";
import { CODING_PROFILES } from "@/data/portfolio";
import Image from "next/image";

interface CodingProfilesProps {
  theme: "dark" | "light";
  recruiterMode: boolean;
}

// Custom SVG Logo Components for Platforms
function LeetCodeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M16.102 17.93l-2.69 2.607c-.466.451-1.211.451-1.677 0l-4.584-4.437a1.144 1.144 0 0 1 0-1.625l4.584-4.438a1.2 1.2 0 0 1 1.677 0l2.69 2.608a1.144 1.144 0 0 1 0 1.625l-2.69 2.607a1.2 1.2 0 0 1-1.677 0l-1.013-1.026.002-.002zM22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10zM10.515 6.486l-4.583 4.438a1.144 1.144 0 0 0 0 1.625l4.583 4.437a1.2 1.2 0 0 0 1.677 0l2.69-2.607a1.144 1.144 0 0 0 0-1.625l-2.69-2.608a1.2 1.2 0 0 0-1.677 0z" />
    </svg>
  );
}

function GfgLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5v-11l6 5.5-6 5.5z" />
    </svg>
  );
}

function CodeChefLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M21.71 20.29l-3-3a9 9 0 10-1.42 1.42l3 3a1 1 0 001.42 0 1 1 0 000-1.42zM11 18a7 7 0 117-7 7 7 0 01-7 7z" />
    </svg>
  );
}

function CodeforcesLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M4.5 9.5h3v11h-3zm6-5.5h3v16.5h-3zm6 9h3v7.5h-3z" />
    </svg>
  );
}

function HackerRankLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.3 14H7.7c-.39 0-.7-.31-.7-.7V8.7c0-.39.31-.7.7-.7h8.6c.39 0 .7.31.7.7v6.6c0 .39-.31.7-.7.7z" />
    </svg>
  );
}

function HackerEarthLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16h-2v-6H7v-2h4V7h2v3h4v2h-4v6z" />
    </svg>
  );
}

function Code360Logo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 6C13.6569 6 15 7.34315 15 9C15 10.6569 13.6569 12 12 12C10.3431 12 9 10.6569 9 9C9 7.34315 10.3431 6 12 6Z" />
    </svg>
  );
}

function CodolioLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm1 14.5a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-4a.5.5 0 01.5-.5h1a.5.5 0 01.5.5zm-.5-6a1 1 0 111-1 1 1 0 01-1 1z" />
    </svg>
  );
}

function GithubLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const getPlatformLogo = (logoName: string) => {
  switch (logoName.toLowerCase()) {
    case "leetcode":
      return LeetCodeLogo;
    case "gfg":
      return GfgLogo;
    case "codechef":
      return CodeChefLogo;
    case "codeforces":
      return CodeforcesLogo;
    case "hackerrank":
      return HackerRankLogo;
    case "hackerearth":
      return HackerEarthLogo;
    case "code360":
      return Code360Logo;
    case "codolio":
      return CodolioLogo;
    case "github":
      return GithubLogo;
    default:
      return GithubLogo;
  }
};

export default function CodingProfiles({ theme, recruiterMode }: CodingProfilesProps) {
  const [statsTheme, setStatsTheme] = useState("tokyonight");

  useEffect(() => {
    setStatsTheme(theme === "dark" ? "tokyonight" : "default");
  }, [theme]);

  return (
    <section id="coding-profiles" className="py-16 border-b border-border/40">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold font-sans tracking-tight flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            Coding Stats & Profiles
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-1">
            Visual highlights of competitive programming & open source contributions
          </p>
        </div>

        {/* Dynamic Stats Highlights (Rings and Badges) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 recruiter-hidden">
          {/* LeetCode Visual Ring Card */}
          <div className="glass-panel p-5 rounded-xl border border-border flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-wider">
                LeetCode Progress
              </span>
              <h4 className="text-lg font-extrabold text-foreground">1000+ Solved</h4>
              <p className="text-[10px] text-muted-foreground">Top 4.5% global ranking</p>
            </div>
            <div className="relative h-14 w-14 flex items-center justify-center">
              {/* Simple visual percentage spinner */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  className="text-secondary"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="transparent"
                  strokeDasharray="150"
                  strokeDashoffset="35"
                  className="text-amber-500"
                />
              </svg>
              <div className="absolute text-[9px] font-mono font-bold text-foreground">76%</div>
            </div>
          </div>

          {/* GFG Achievements Card */}
          <div className="glass-panel p-5 rounded-xl border border-border flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-wider">
                GeeksforGeeks
              </span>
              <h4 className="text-lg font-extrabold text-foreground">50+ Articles</h4>
              <p className="text-[10px] text-muted-foreground">100K+ monthly reader reach</p>
            </div>
            <BookOpen className="h-10 w-10 text-emerald-500/25 shrink-0" />
          </div>

          {/* CodeChef Rating Card */}
          <div className="glass-panel p-5 rounded-xl border border-border flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold text-amber-700 uppercase tracking-wider">
                CodeChef Rating
              </span>
              <h4 className="text-lg font-extrabold text-foreground">3 Star Stand</h4>
              <p className="text-[10px] text-muted-foreground">Division 2 Competitor</p>
            </div>
            <div className="flex gap-0.5 text-amber-600">
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
            </div>
          </div>
        </div>

        {/* GitHub Trophies Widget (Fades out in Recruiter mode) */}
        <div className="glass-panel p-5 rounded-xl border border-border/80 mb-8 space-y-4 recruiter-hidden">
          <div className="flex items-center justify-between border-b border-border/40 pb-3">
            <h4 className="text-xs uppercase font-mono tracking-wider font-bold text-foreground flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-primary" />
              GitHub Activity & Badges
            </h4>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
              <GitFork className="h-3.5 w-3.5" />
              Realtime stats
            </div>
          </div>

          <div className="relative w-full h-[100px] md:h-[120px] bg-black/10 dark:bg-white/5 rounded-lg overflow-hidden flex items-center justify-center">
            {/* Trophies Embed - Synchronized with theme */}
            <Image
              unoptimized
              src={`https://github-profile-trophy.vercel.app/?username=ProfessorAuggie&theme=${
                theme === "dark" ? "tokyonight" : "flat"
              }&margin-w=10&margin-h=10`}
              alt="GitHub Profile Trophies"
              fill
              className="object-contain py-2 px-1"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative w-full h-[150px] bg-black/10 dark:bg-white/5 rounded-lg overflow-hidden">
              <Image
                unoptimized
                src={`https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=${statsTheme}`}
                alt="GitHub Stats Card"
                fill
                className="object-contain p-2"
              />
            </div>
            <div className="relative w-full h-[150px] bg-black/10 dark:bg-white/5 rounded-lg overflow-hidden">
              <Image
                unoptimized
                src={`https://github-readme-streak-stats.herokuapp.com/?user=ProfessorAuggie&theme=${statsTheme}`}
                alt="GitHub Streak Card"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CODING_PROFILES.map((profile) => {
            const Logo = getPlatformLogo(profile.icon);

            return (
              <div
                key={profile.id}
                style={{ borderColor: profile.color + "25" }}
                className="glass-panel p-4 rounded-xl border flex flex-col justify-between h-[130px] group transition-all duration-300 hover:scale-[1.01] hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: profile.color + "15",
                        color: profile.color,
                        borderColor: profile.color + "30",
                      }}
                      className="h-8.5 w-8.5 rounded-lg flex items-center justify-center border transition-colors group-hover:bg-opacity-25"
                    >
                      <Logo />
                    </span>
                    <div>
                      <h3 className="text-xs font-bold text-foreground">{profile.name}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground block max-w-[120px] truncate">
                        @{profile.username}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{ backgroundColor: profile.color }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-1.5 border border-border hover:bg-secondary text-foreground text-[10px] font-bold rounded-md flex items-center justify-center gap-1 cursor-pointer transition-all active:scale-98 focus:outline-none"
                >
                  Visit Profile
                  <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-foreground" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
