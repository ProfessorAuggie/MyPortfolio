"use client";
import { Sun, Moon, Briefcase } from "lucide-react";

interface NavbarProps {
  theme: "dark" | "light";
  toggleTheme: () => void;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
}

const links = [
  ["projects","Projects"], ["experience","Experience"], ["skills","Skills"],
  ["about","About"], ["coding-profiles","Profiles"], ["contact","Contact"]
];

export default function Navbar({theme, toggleTheme, recruiterMode, toggleRecruiterMode}: NavbarProps) {
  return <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border/30">
    <div className="max-w-5xl mx-auto px-3 sm:px-5 flex flex-wrap items-center justify-between gap-x-4 pt-2 lg:py-3 text-sm">
      <a href="#home" className="font-bold text-xl tracking-tight">VK<span className="text-primary">.</span></a>
      <nav aria-label="Portfolio" className="order-last lg:order-none flex w-full lg:w-auto justify-between lg:gap-5 text-xs lg:text-sm font-medium">
        {links.map(([id,label]) => <a key={id} className="py-3 hover:underline underline-offset-4" href={'#'+id}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-2">
        <button onClick={toggleRecruiterMode} aria-pressed={recruiterMode} className="flex items-center gap-2 rounded-full border border-border/50 py-2 px-3 aria-pressed:bg-foreground aria-pressed:text-background"><Briefcase size={15}/>Recruiter mode</button>
        <button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'} className="p-2">{theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}</button>
      </div>
    </div>
  </header>;
}
