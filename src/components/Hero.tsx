import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return <section id="home" className="flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-8 max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-20 border-b border-border/40">
    <div>
      <p className="font-mono uppercase tracking-widest text-xs font-bold text-pencil">Backend software engineer</p>
      <h1 className="my-5 text-[clamp(2.5rem,12vw,4.5rem)] md:text-6xl lg:text-7xl font-bold tracking-[-.055em] leading-none">Vaibhav<br/>Kushwaha<span className="text-primary">.</span></h1>
      <p className="max-w-md text-lg leading-relaxed text-pencil">I build backend systems with Java and Spring Boot. My projects explore how to distribute cached data, process live events and make algorithms easier to understand.</p>
      <div className="flex gap-3 flex-wrap mt-7 text-sm font-semibold">
        <a href="#projects" className="flex items-center gap-2 px-4 py-3 rounded-lg bg-foreground text-background">View projects <ArrowDown size={16}/></a>
        <a href="/resume" className="flex items-center gap-2 px-4 py-3 rounded-lg border border-border">Résumé <ArrowUpRight size={16}/></a>
        <a href="#contact" className="py-3 px-2 underline underline-offset-4">Contact</a>
      </div>
    </div>
    <figure className="relative rotate-3 bg-white p-2 md:p-3 shadow-xl w-32 md:w-72 shrink-0">
      <span aria-hidden className="absolute -top-3 left-1/3 w-1/3 h-6 -rotate-6 bg-amber-100/80"/>
      <Image src="/assets/images/Vaibhav-640.webp" alt="Vaibhav Kushwaha" width={640} height={640} preload unoptimized/>
      <figcaption className="hidden md:block text-center font-hand text-slate-800 font-bold text-xl pt-3">@ProfessorAuggie</figcaption>
    </figure>
  </section>;
}
