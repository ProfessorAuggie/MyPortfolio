"use client";

import React from "react";
import { ExternalLink, Flame, Star, BookOpen, GitFork } from "lucide-react";
import { CODING_PROFILES } from "@/data/portfolio";
import Image from "next/image";

// Custom SVG/FontAwesome Logo Components for Platforms
function LeetCodeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835s.513 2.853 1.494 3.835l4.349 4.379c.981.982 2.337 1.494 3.835 1.494s2.853-.513 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z"/>
    </svg>
  );
}

function GfgLogo() {
  return <i className="fas fa-code text-base" aria-hidden="true" />;
}

function CodeChefLogo() {
  return <i className="fas fa-utensils text-base" aria-hidden="true" />;
}

function CodeforcesLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M4.5 9.5h3v11h-3zm6-5.5h3v16.5h-3zm6 9h3v7.5h-3z" />
    </svg>
  );
}

function HackerRankLogo() {
  return <i className="fab fa-hackerrank text-base" aria-hidden="true" />;
}

function HackerEarthLogo() {
  return <i className="fas fa-globe text-base" aria-hidden="true" />;
}

function Code360Logo() {
  return <i className="fas fa-user-ninja text-base" aria-hidden="true" />;
}

function CodolioLogo() {
  return <i className="fas fa-chart-pie text-base" aria-hidden="true" />;
}

function GithubLogo() {
  return <i className="fab fa-github text-xl" aria-hidden="true" />;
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

interface CodingProfilesProps {
  theme: "dark" | "light";
  recruiterMode: boolean;
}

export default function CodingProfiles({ theme, recruiterMode }: CodingProfilesProps) {
  const statsTheme = theme === "dark" ? "tokyonight" : "default";

  return (
    <section id="coding-profiles" className="py-16 border-b-4 border-black border-dashed">
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-heading bg-comic-yellow text-black px-4 py-2 border-3 border-black shadow-[4px_4px_0_0_#000] transform rotate-1 inline-block select-none mb-2">
            Coding Stats & Profiles
          </h2>
          <p className="text-muted-foreground text-xs font-mono mt-2 select-none">
            Visual highlights of competitive programming & open source contributions
          </p>
        </div>

        {/* Dynamic Stats Highlights (Brutalist Cards) */}
        {!recruiterMode && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 select-none">
          {/* LeetCode Visual Ring Card */}
          <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-[4px_4px_0px_#000] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-heading font-extrabold text-amber-500 uppercase tracking-wider">
                LeetCode Progress
              </span>
              <h4 className="text-lg font-heading font-extrabold text-foreground">1000+ Solved</h4>
              <p className="text-[10px] text-muted-foreground font-body">Top 4.5% global ranking</p>
            </div>
            <div className="relative h-14 w-14 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  fill="transparent"
                  className="text-gray-100 dark:text-zinc-700"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  fill="transparent"
                  strokeDasharray="150"
                  strokeDashoffset="35"
                  className="text-amber-500"
                />
              </svg>
              <div className="absolute text-[9px] font-heading font-extrabold text-foreground">76%</div>
            </div>
          </div>

          {/* GFG Achievements Card */}
          <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-[4px_4px_0px_#000] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-heading font-extrabold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider">
                GeeksforGeeks
              </span>
              <h4 className="text-lg font-heading font-extrabold text-foreground">50+ Articles</h4>
              <p className="text-[10px] text-muted-foreground font-body">100K+ monthly reader reach</p>
            </div>
            <BookOpen className="h-10 w-10 text-emerald-500/25 shrink-0" />
          </div>

          {/* CodeChef Rating Card */}
          <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-[4px_4px_0px_#000] flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-heading font-extrabold text-amber-700 dark:text-amber-600 uppercase tracking-wider">
                CodeChef Rating
              </span>
              <h4 className="text-lg font-heading font-extrabold text-foreground">3 Star Stand</h4>
              <p className="text-[10px] text-muted-foreground font-body">Division 2 Competitor</p>
            </div>
            <div className="flex gap-0.5 text-amber-600">
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
              <Star className="h-4.5 w-4.5 fill-current" />
            </div>
          </div>
        </div>
        )}

        {/* GitHub Trophies Widget (Fades out in Recruiter mode) */}
        {!recruiterMode && (
          <div className="border-3 border-black bg-white dark:bg-zinc-800 p-5 rounded-xl shadow-[4px_4px_0px_#000] mb-8 space-y-4 select-none">
          <div className="flex items-center justify-between border-b-2 border-black border-dashed pb-3">
            <h4 className="text-xs uppercase font-heading tracking-wider font-extrabold text-foreground flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-comic-pink" />
              GitHub Activity & Badges
            </h4>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
              <GitFork className="h-3.5 w-3.5" />
              Realtime stats
            </div>
          </div>

          {/* Wrapper for SVG Trophies embed to have dark/light brutalist border */}
          <div className="relative w-full h-[100px] md:h-[120px] bg-white border-2 border-black rounded-lg overflow-hidden flex items-center justify-center">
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
            <div className="relative w-full h-[150px] bg-white border-2 border-black rounded-lg overflow-hidden">
              <Image
                unoptimized
                src={`https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=${statsTheme}`}
                alt="GitHub Stats Card"
                fill
                className="object-contain p-2"
              />
            </div>
            <div className="relative w-full h-[150px] bg-white border-2 border-black rounded-lg overflow-hidden">
              <Image
                unoptimized
                src={`https://github-readme-streak-stats.herokuapp.com/?user=ProfessorAuggie&theme=${statsTheme}`}
                alt="GitHub Streak Card"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>

          {/* Shield Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t-2 border-black border-dashed">
            <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-zinc-700/50 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_#000]">
              <span className="text-[9px] text-muted-foreground font-heading font-extrabold uppercase tracking-wider mb-2">LeetCode Standing</span>
              <img src="https://img.shields.io/badge/LeetCode-Knight-orange?style=flat-square&logo=leetcode&logoColor=white" alt="LeetCode Badge" className="h-5" />
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-zinc-700/50 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_#000]">
              <span className="text-[9px] text-muted-foreground font-heading font-extrabold uppercase tracking-wider mb-2">CodeChef Standing</span>
              <img src="https://img.shields.io/badge/CodeChef-3★%20(1650)-brown?style=flat-square&logo=codechef&logoColor=white" alt="CodeChef Badge" className="h-5" />
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-zinc-700/50 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_#000]">
              <span className="text-[9px] text-muted-foreground font-heading font-extrabold uppercase tracking-wider mb-2">GitHub Contribution</span>
              <img src="https://img.shields.io/badge/GitHub-Contributions-blue?style=flat-square&logo=github&logoColor=white" alt="GitHub Badge" className="h-5" />
            </div>
            <div className="flex flex-col items-center p-3 bg-gray-50 dark:bg-zinc-700/50 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_#000]">
              <span className="text-[9px] text-muted-foreground font-heading font-extrabold uppercase tracking-wider mb-2">Solidity Web3</span>
              <img src="https://img.shields.io/badge/Web3-Solidity-purple?style=flat-square&logo=ethereum&logoColor=white" alt="Solidity Badge" className="h-5" />
            </div>
          </div>
        </div>
        )}

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {CODING_PROFILES.map((profile) => {
            const Logo = getPlatformLogo(profile.icon);

            return (
              <div
                key={profile.id}
                className="border-3 border-black bg-white dark:bg-zinc-800 p-4 rounded-xl flex flex-col justify-between h-[140px] group shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] hover:-translate-y-0.5 transition-all select-none"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: profile.color + "15",
                        color: profile.color,
                        borderColor: profile.color,
                      }}
                      className="h-9 w-9 rounded-lg flex items-center justify-center border-2 transition-colors group-hover:bg-opacity-25 shadow-[1.5px_1.5px_0px_#000]"
                    >
                      <Logo />
                    </span>
                    <div>
                      <h3 className="text-xs font-heading font-extrabold text-foreground">{profile.name}</h3>
                      <span className="text-[10px] font-mono text-muted-foreground block max-w-[120px] truncate">
                        @{profile.username}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{ backgroundColor: profile.color }}
                    className="h-2 w-2 rounded-full border border-black shadow-[1px_1px_0px_#000]"
                  />
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-1.5 border-2 border-black hover:bg-comic-yellow hover:text-black text-foreground text-[10px] font-heading font-extrabold rounded-md flex items-center justify-center gap-1 cursor-pointer transition-all active:translate-y-[1.5px] active:shadow-[0.5px_0.5px_0px_#000] shadow-[2px_2px_0px_#000] focus:outline-none"
                >
                  Visit Profile
                  <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-black" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
