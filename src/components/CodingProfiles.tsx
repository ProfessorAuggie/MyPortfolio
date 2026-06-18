"use client";

import React, { useState, useEffect, useRef } from "react";

import {
  Trophy,
  Flame,
  Star,
  ExternalLink,
  Code2,
  Globe,
  Calendar,
  GitCommit,
  Activity,
  Target,
  Award,
  BarChart3,
  TrendingUp,
  Zap,
} from "lucide-react";
import { CODING_PROFILES } from "@/data/portfolio";

// ─── Types ───────────────────────────────────────────────────────────────────

interface CodingProfilesProps {
  theme: "dark" | "light";
  recruiterMode: boolean;
}

interface GithubStats {
  commitCounts: number;
  totalContributions: number;
  totalActiveDays: number;
  stars: number;
  pushRequestsCount: number;
}

// ─── Static stats from Codolio (snapshot, updated June 2026) ─────────────────
const STATS = {
  totalQuestions: 2482,
  totalActiveDays: 1025,
  totalContests: 11,
  totalAwards: 78,
  dsaEasy: 732,
  dsaMedium: 1141,
  dsaHard: 306,
  dsaTotal: 2179,
  leetcodeRating: 1510,
  leetcodeMaxRating: 1663,
  codeStudioRating: 1924,
  cpTotal: 210,
  profileViews: 15,
  // GitHub fallback (live from API)
  commitCounts: 1323,
  totalContributions: 1471,
  githubActiveDays: 304,
};

// ─── Animated counter hook ────────────────────────────────────────────────────
function useCountUp(
  target: number,
  duration: number = 1800,
  trigger: boolean = false
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger || target === 0) return;
    let startTime: number | null = null;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [target, duration, trigger]);

  return count;
}

// ─── SVG Progress Ring ────────────────────────────────────────────────────────
function ProgressRing({
  value,
  max,
  color,
  size = 88,
  stroke = 8,
  animated = false,
}: {
  value: number;
  max: number;
  color: string;
  size?: number;
  stroke?: number;
  animated?: boolean;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = animated ? circ - (value / max) * circ : circ;
  const cx = size / 2;

  return (
    <svg
      width={size}
      height={size}
      style={{ transform: "rotate(-90deg)" }}
      aria-hidden="true"
    >
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        className="text-secondary dark:text-white/10"
      />
      <circle
        cx={cx}
        cy={cx}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{
          transition: "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)",
        }}
      />
    </svg>
  );
}

// ─── Platform SVG logos ───────────────────────────────────────────────────────
function LeetCodeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835s.513 2.853 1.494 3.835l4.349 4.379c.981.982 2.337 1.494 3.835 1.494s2.853-.513 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039zM20.811 13.01H10.666c-.702 0-1.27.604-1.27 1.346s.568 1.346 1.27 1.346h10.145c.701 0 1.27-.604 1.27-1.346s-.569-1.346-1.27-1.346z" />
    </svg>
  );
}

function GithubLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function GFGLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.69 3.69 0 0 1-1.104.695 4.51 4.51 0 0 1-2.94.07l-.27-.09v2.753H14.97V8.248h1.59v1.01l.27-.09a4.51 4.51 0 0 1 2.94.07c.41.158.778.39 1.104.695.23.213.422.465.565.745.16.315.254.662.265 1.015.012.446-.1.885-.305 1.277-.142.28-.333.532-.564.745a3.69 3.69 0 0 1-1.105.695 4.51 4.51 0 0 1-2.94.07l-.27-.09v.97l.27.09a4.51 4.51 0 0 1 2.94.07c.41.158.778.39 1.105.695.23.213.422.465.564.745.205.392.317.831.305 1.277a2.78 2.78 0 0 1-.265 1.015zM2.55 14.315c.143.28.334.532.565.745.326.305.695.537 1.104.695a4.51 4.51 0 0 0 2.94.07l.27-.09v2.753h1.6V8.248h-1.6v1.01l-.27-.09a4.51 4.51 0 0 0-2.94.07 3.69 3.69 0 0 0-1.104.695c-.23.213-.422.465-.565.745-.16.315-.254.662-.265 1.015-.012.446.1.885.305 1.277.142.28.333.532.564.745a3.69 3.69 0 0 0 1.105.695 4.51 4.51 0 0 0 2.94.07l.27-.09v.97l-.27.09a4.51 4.51 0 0 0-2.94.07 3.69 3.69 0 0 0-1.105.695c-.23.213-.422.465-.564.745a2.78 2.78 0 0 0-.305 1.277c.011.353.105.7.265 1.015z" />
    </svg>
  );
}

function CodeChefLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M11.257.004C5.227.255.136 5.16.005 11.19c-.133 6.16 4.745 11.248 10.868 11.384.069.002.136.002.204.002 6.16 0 11.155-4.96 11.155-11.135C22.232 5.28 17.217.257 11.057.004c-.083 0-.167 0-.25.002l.45-.002zM7.28 16.55l-.586-.528-.37.37-.34-.56.37-.37-.47-.424-.361.345-.325-.56.351-.345-.424-.38-.18.207-.56-.34.18-.207-.468-.432-.233.233-.533-.308.233-.233-.419-.38-.265.265-.552-.317.265-.265-.468-.432-.298.298-.532-.308.298-.298-.425-.389-.387.387-.532-.308.387-.387-.493-.453-.234.234-.468-.405.234-.234-.402-.365-.35.351-.56-.34.35-.351-.382-.345-.225.226-.444-.384.225-.226-.38-.345-.29.29-.532-.308.29-.29-.445-.41-.339.339-.508-.29.339-.339-.398-.363 9.708-9.708c-.162.01-.323.026-.483.046L1.657 8.88c-.258.394-.47.82-.633 1.267l8.46-8.46z" />
    </svg>
  );
}

function DefaultLogo() {
  return <Code2 className="h-5 w-5" />;
}

const getPlatformIcon = (icon: string): React.ComponentType => {
  switch (icon.toLowerCase()) {
    case "leetcode": return LeetCodeLogo;
    case "github":   return GithubLogo;
    case "gfg":      return GFGLogo;
    case "codechef": return CodeChefLogo;
    default:         return DefaultLogo;
  }
};

const PLATFORM_EMOJI: Record<string, string> = {
  hackerrank:  "⭐",
  hackerearth: "🌍",
  code360:     "🥷",
  codolio:     "📊",
  codeforces:  "🏆",
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function CodingProfiles({
  theme,
  recruiterMode,
}: CodingProfilesProps) {
  const [githubStats, setGithubStats] = useState<GithubStats | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [ringsAnimated, setRingsAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const isDark = theme === "dark";
  const statsTheme = isDark ? "tokyonight" : "default";

  // IntersectionObserver for counter / ring animation trigger
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Delay ring animation slightly for stagger effect
          setTimeout(() => setRingsAnimated(true), 300);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Fetch live GitHub stats via our server-side proxy
  useEffect(() => {
    fetch("/api/github-stats")
      .then((r) => r.json())
      .then((d: GithubStats) => {
        if (d && d.commitCounts) setGithubStats(d);
      })
      .catch(() => {}); // graceful fallback to static values
  }, []);

  // Animated counters
  const totalQ      = useCountUp(STATS.totalQuestions,   1800, isInView);
  const activeDays  = useCountUp(STATS.totalActiveDays,  1600, isInView);
  const commits     = useCountUp(githubStats?.commitCounts ?? STATS.commitCounts, 1800, isInView);
  const awardsCount = useCountUp(STATS.totalAwards,       1200, isInView);
  const dsaEasy     = useCountUp(STATS.dsaEasy,  1500, isInView);
  const dsaMedium   = useCountUp(STATS.dsaMedium, 1500, isInView);
  const dsaHard     = useCountUp(STATS.dsaHard,  1500, isInView);

  const featuredProfiles = CODING_PROFILES.filter((p) => p.featured);
  const otherProfiles    = CODING_PROFILES.filter((p) => !p.featured);

  return (
    <section
      id="coding-profiles"
      ref={sectionRef}
      className="py-16 border-b border-border/40 font-hand"
    >
      <div className="w-full max-w-4xl mx-auto px-4 md:px-6 space-y-8">
        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary" />
            <span className="highlight hl-yellow">My Digital Report Card</span>
          </h2>
          <p className="text-pencil dark:text-slate-400 text-xs font-hand mt-1">
            Proof I didn&apos;t just talk about DSA — I actually solved 2000+ problems and still
            have impostor syndrome.
          </p>
        </div>

        {/* ── Animated Stats Counter Row ──────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              Icon: Target,
              label: "Questions Solved",
              value: totalQ,
              color: "text-amber-500",
              bg: "bg-amber-500/10",
              border: "border-amber-500/25",
            },
            {
              Icon: Calendar,
              label: "Active Days",
              value: activeDays,
              color: "text-emerald-500",
              bg: "bg-emerald-500/10",
              border: "border-emerald-500/25",
            },
            {
              Icon: GitCommit,
              label: githubStats ? "Git Commits 🟢" : "Git Commits",
              value: commits,
              color: "text-indigo-500",
              bg: "bg-indigo-500/10",
              border: "border-indigo-500/25",
            },
            {
              Icon: Award,
              label: "Awards Won",
              value: awardsCount,
              color: "text-purple-500",
              bg: "bg-purple-500/10",
              border: "border-purple-500/25",
            },
          ].map(({ Icon, label, value, color, bg, border }) => (
            <div
              key={label}
              className={`sketch-box p-4 bg-[var(--card)] flex flex-col gap-2 border ${border} hover:scale-102 transition-all duration-300`}
            >
              <div className={`h-9 w-9 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div className={`text-2xl font-extrabold ${color} tabular-nums leading-none`}>
                {value.toLocaleString()}
                <span className="text-base">+</span>
              </div>
              <div className="text-[10px] font-mono text-pencil dark:text-slate-400 uppercase tracking-wider leading-tight">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* ── DSA Difficulty Breakdown ──────────────────────────────────── */}
        <div className="sketch-box p-5 bg-[var(--card)] recruiter-hidden">
          <div className="flex items-center justify-between border-b border-dashed border-border/40 pb-3 mb-5">
            <h3 className="text-xs font-mono font-bold text-ink dark:text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <BarChart3 className="h-4 w-4 text-primary" />
              DSA Problem Breakdown
            </h3>
            <span className="text-[10px] font-mono text-pencil dark:text-slate-400">
              Total:{" "}
              <span className="text-ink dark:text-foreground font-bold">
                {STATS.dsaTotal.toLocaleString()}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              {
                label: "Easy",
                value: STATS.dsaEasy,
                animated: dsaEasy,
                color: "#22c55e",
                textClass: "text-green-500",
              },
              {
                label: "Medium",
                value: STATS.dsaMedium,
                animated: dsaMedium,
                color: "#f59e0b",
                textClass: "text-amber-500",
              },
              {
                label: "Hard",
                value: STATS.dsaHard,
                animated: dsaHard,
                color: "#ef4444",
                textClass: "text-red-500",
              },
            ].map(({ label, value, animated, color, textClass }) => (
              <div key={label} className="flex flex-col items-center gap-3">
                <div className="relative flex items-center justify-center">
                  <ProgressRing
                    value={ringsAnimated ? value : 0}
                    max={STATS.dsaTotal}
                    color={color}
                    size={88}
                    animated={ringsAnimated}
                  />
                  <div className="absolute flex flex-col items-center">
                    <span className={`text-base font-extrabold ${textClass} tabular-nums leading-none`}>
                      {animated}
                    </span>
                    <span className="text-[8px] font-mono text-pencil dark:text-slate-500 mt-0.5">
                      {((value / STATS.dsaTotal) * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div className="text-center">
                  <span className={`text-xs font-bold ${textClass}`}>{label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mini topic badges */}
          <div className="mt-4 pt-4 border-t border-dashed border-border/40">
            <div className="text-[9px] font-mono text-pencil dark:text-slate-400 uppercase tracking-wider mb-2">
              Top DSA Topics
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                ["Arrays", "779", "#f59e0b"],
                ["Algorithms", "351", "#6366f1"],
                ["HashMap & Set", "278", "#22c55e"],
                ["Dynamic Prog.", "263", "#ec4899"],
                ["Strings", "237", "#14b8a6"],
                ["Sorting", "201", "#f97316"],
                ["Math", "161", "#8b5cf6"],
                ["Greedy", "145", "#06b6d4"],
                ["Matrix", "141", "#84cc16"],
                ["Trees", "132", "#ef4444"],
              ].map(([topic, count, color]) => (
                <span
                  key={topic}
                  className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold border"
                  style={{
                    color,
                    borderColor: color + "40",
                    backgroundColor: color + "12",
                  }}
                >
                  {topic} · {count}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── LeetCode Widget ──────────────────────────────────────────────── */}
        <div className="sketch-box p-5 bg-[var(--card)] space-y-4 recruiter-hidden">
          <div className="flex items-center justify-between border-b border-dashed border-border/40 pb-3">
            <h3 className="text-xs font-mono font-bold text-ink dark:text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-amber-500" />
              LeetCode Statistics
            </h3>
            <a
              href="https://leetcode.com/professorauggie/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono text-amber-500 hover:underline flex items-center gap-1"
            >
              @professorauggie <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Stats + Badge widgets side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black/5 dark:bg-white/5 border border-border/20 rounded-lg p-4 flex items-center justify-center min-h-[190px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://leetcard.jacoblin.cool/professorauggie?theme=${isDark ? "dark" : "light"}`}
                alt="LeetCode Stats Card"
                className="max-w-full h-auto object-contain"
              />
            </div>
            <div className="bg-black/5 dark:bg-white/5 border border-border/20 rounded-lg p-4 flex items-center justify-center min-h-[190px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://leetcode-badge-showcase.vercel.app/api?username=professorauggie&theme=transparent&animated=true&limit=4`}
                alt="LeetCode Badge Showcase"
                className="max-w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Mini rating / rank / contest counters */}
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { val: "1510", sub: "Rating", color: "text-amber-500" },
              { val: "Top 4.5%", sub: "Global Rank", color: "text-ink dark:text-foreground" },
              { val: "6", sub: "Contests", color: "text-emerald-500" },
            ].map(({ val, sub, color }) => (
              <div
                key={sub}
                className="bg-black/5 dark:bg-white/5 rounded-lg p-2 border border-border/20"
              >
                <div className={`text-base font-extrabold ${color} leading-tight`}>{val}</div>
                <div className="text-[9px] font-mono text-pencil dark:text-slate-400 uppercase mt-0.5">
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── GitHub Activity ──────────────────────────────────────────────── */}
        <div className="sketch-box p-5 bg-[var(--card)] space-y-4 recruiter-hidden relative">
          <div className="tape" />
          <div className="flex items-center justify-between border-b border-dashed border-border/40 pb-3">
            <h3 className="text-xs font-mono font-bold text-ink dark:text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-primary" />
              GitHub Activity &amp; Streaks
              {githubStats && (
                <span className="text-[8px] font-mono text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded-full border border-green-500/20 ml-1">
                  ● Live
                </span>
              )}
            </h3>
            <a
              href="https://github.com/ProfessorAuggie"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-mono text-indigo-400 hover:underline flex items-center gap-1"
            >
              @ProfessorAuggie <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Trophy widget */}
          <div className="w-full overflow-x-auto bg-black/5 dark:bg-white/5 border border-border/20 rounded-lg p-4 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://github-profile-trophy-fork-two.vercel.app/?username=ProfessorAuggie&theme=${isDark ? "tokyonight" : "default"}&margin-w=15&margin-h=15`}
              alt="GitHub Profile Trophies"
              className="max-w-full h-auto"
            />
          </div>

          {/* Stats + Streak */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-black/5 dark:bg-white/5 border border-border/20 rounded-lg p-4 flex items-center justify-center min-h-[160px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://github-readme-stats.vercel.app/api?username=ProfessorAuggie&show_icons=true&theme=${statsTheme}&hide_border=true&bg_color=00000000`}
                alt="GitHub Stats Card"
                className="max-w-full h-auto object-contain"
              />
            </div>
            <div className="bg-black/5 dark:bg-white/5 border border-border/20 rounded-lg p-4 flex items-center justify-center min-h-[160px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=ProfessorAuggie&theme=${statsTheme}&hide_border=true&background=transparent`}
                alt="GitHub Streak Stats"
                className="max-w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Live GitHub counters from API */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            {[
              {
                label: "Commits",
                value: (githubStats?.commitCounts ?? STATS.commitCounts).toLocaleString(),
                color: "text-indigo-500",
              },
              {
                label: "Contributions",
                value: (githubStats?.totalContributions ?? STATS.totalContributions).toLocaleString(),
                color: "text-purple-500",
              },
              {
                label: "Active Days",
                value: (githubStats?.totalActiveDays ?? STATS.githubActiveDays).toLocaleString(),
                color: "text-green-500",
              },
              {
                label: "Push Events",
                value: (githubStats?.pushRequestsCount ?? 13).toLocaleString(),
                color: "text-blue-500",
              },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="bg-black/5 dark:bg-white/5 rounded-lg p-2 border border-border/20"
              >
                <div className={`text-base font-extrabold ${color} leading-tight`}>{value}</div>
                <div className="text-[9px] font-mono text-pencil dark:text-slate-400 uppercase mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Rating Badges Row ────────────────────────────────────────── */}
        <div className="sketch-box p-4 bg-[var(--card)] space-y-3 recruiter-hidden">
          <h3 className="text-xs font-mono font-bold text-ink dark:text-foreground uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-yellow-500" />
            Contest Ratings &amp; Badges
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              {
                label: "LeetCode Standing",
                badge: `https://img.shields.io/badge/LeetCode-Top%204.5%25-orange?style=flat-square&logo=leetcode&logoColor=white`,
                alt: "LeetCode Badge",
              },
              {
                label: "CodeChef Rating",
                badge: `https://img.shields.io/badge/CodeChef-3%E2%98%85%20(1650)-brown?style=flat-square&logo=codechef&logoColor=white`,
                alt: "CodeChef Badge",
              },
              {
                label: "GitHub Contributions",
                badge: `https://img.shields.io/badge/GitHub-1323%20Commits-6366f1?style=flat-square&logo=github&logoColor=white`,
                alt: "GitHub Badge",
              },
              {
                label: "CodeStudio",
                badge: `https://img.shields.io/badge/CodeStudio-1924%20(Specialist)-f05a28?style=flat-square&logo=codingninjas&logoColor=white`,
                alt: "CodeStudio Badge",
              },
            ].map(({ label, badge, alt }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 p-3 bg-black/5 dark:bg-white/5 rounded-xl border border-border/50"
              >
                <span className="text-[9px] text-pencil dark:text-slate-400 font-mono font-bold uppercase tracking-wider text-center">
                  {label}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={badge} alt={alt} className="h-5" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Featured Platform Cards ──────────────────────────────────── */}
        <div>
          <h3 className="text-sm font-bold font-hand text-ink dark:text-foreground mb-3 flex items-center gap-2">
            <Star className="h-4 w-4 text-primary" />
            Featured Profiles
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {featuredProfiles.map((profile) => {
              const PlatformLogo = getPlatformIcon(profile.icon);
              return (
                <a
                  key={profile.id}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ borderColor: profile.color + "50" }}
                  className={`sketch-box p-4 bg-[var(--card)] flex flex-col items-center gap-3 text-center group hover:scale-105 hover:-rotate-1 transition-all duration-300 no-underline ${
                    recruiterMode ? "h-auto" : ""
                  }`}
                >
                  <span
                    style={{
                      backgroundColor: profile.color + "15",
                      color: profile.color,
                      borderColor: profile.color + "40",
                    }}
                    className="h-12 w-12 rounded-xl flex items-center justify-center border-2 group-hover:scale-110 transition-transform shrink-0"
                  >
                    <PlatformLogo />
                  </span>
                  <div>
                    <div className="text-xs font-bold text-ink dark:text-foreground">
                      {profile.name}
                    </div>
                    <div className="text-[9px] font-mono text-pencil dark:text-slate-400 mt-0.5">
                      @{profile.username}
                    </div>
                  </div>
                  <div
                    className="w-full py-1 text-[9px] font-bold text-center rounded border flex items-center justify-center gap-1"
                    style={{
                      color: profile.color,
                      borderColor: profile.color + "40",
                      backgroundColor: profile.color + "10",
                    }}
                  >
                    Visit Profile <ExternalLink className="h-2.5 w-2.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* ── Other Profiles ───────────────────────────────────────────── */}
        <div>
          <h3 className="text-sm font-bold font-hand text-ink dark:text-foreground mb-3 flex items-center gap-2">
            <Globe className="h-4 w-4 text-pencil dark:text-slate-400" />
            Also Find Me On
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {otherProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ borderColor: profile.color + "40" }}
                className="sketch-box p-3 bg-[var(--card)] flex flex-col items-center gap-2 text-center group hover:scale-105 transition-all duration-300 no-underline"
              >
                <span
                  style={{
                    color: profile.color,
                    backgroundColor: profile.color + "15",
                  }}
                  className="h-9 w-9 rounded-lg flex items-center justify-center text-lg group-hover:scale-110 transition-transform"
                >
                  {PLATFORM_EMOJI[profile.icon.toLowerCase()] ?? "💻"}
                </span>
                <div>
                  <div className="text-[10px] font-bold text-ink dark:text-foreground leading-tight">
                    {profile.name}
                  </div>
                  <div
                    className="text-[8px] font-mono truncate max-w-[80px]"
                    style={{ color: profile.color }}
                  >
                    @{profile.username}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ── Codolio Full Dashboard CTA ───────────────────────────────── */}
        <div className="sketch-box relative overflow-hidden border-2 border-purple-500/40 bg-gradient-to-br from-purple-500/8 via-[var(--card)] to-indigo-500/8 p-6">
          <div className="tape" />
          {/* Decorative glow blob */}
          <div
            className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full blur-3xl opacity-30"
            style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
          />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
            <div className="space-y-2">
              <span className="inline-block text-[10px] font-mono font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-0.5 rounded-full">
                📊 Codolio · All-in-One Dashboard
              </span>
              <h3 className="text-lg md:text-xl font-extrabold text-ink dark:text-foreground leading-tight">
                View My Complete Coding Dashboard
              </h3>
              <p className="text-xs text-pencil dark:text-slate-400 max-w-sm leading-relaxed">
                All platform stats, DSA topic analysis, contest rating charts, activity
                heatmap and awards — aggregated in one place.
              </p>
              <div className="flex flex-wrap gap-3 mt-1">
                {[
                  { val: "2482", label: "Questions", color: "text-amber-500" },
                  { val: "1025", label: "Active Days", color: "text-emerald-500" },
                  { val: "78", label: "Awards", color: "text-purple-500" },
                  { val: "11", label: "Contests", color: "text-indigo-400" },
                ].map(({ val, label, color }) => (
                  <div key={label} className="text-center">
                    <div className={`text-base font-extrabold ${color}`}>{val}</div>
                    <div className="text-[9px] font-mono text-pencil dark:text-slate-400 uppercase">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="https://codolio.com/profile/ProfessorAuggie"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 sketch-box px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold flex items-center gap-2 transition-all hover:scale-105 no-underline shadow-lg shadow-purple-500/20"
            >
              <Activity className="h-4 w-4" />
              Open Dashboard
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
