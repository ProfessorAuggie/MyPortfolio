import { ArrowUpRight, CodeXml } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export default function Projects({ recruiterMode }: { recruiterMode: boolean }) {
  return <section id="projects" className="py-12 border-b border-border/40">
    <div className="max-w-4xl mx-auto px-4 md:px-6">
      <h2 className="text-3xl font-bold tracking-tight mb-7"><span className="highlight hl-blue">Selected projects</span></h2>
      <div className="grid md:grid-cols-2 gap-5 items-start">
        {PROJECTS.map(({title, points, tags, sourceLink, demoLink, caseStudy}, index) =>
          <article key={title} className="min-w-0 break-words bg-card border border-border/50 rounded-xl p-5 md:p-6 shadow-sm">
            <div className="flex justify-between items-center text-pencil font-mono text-sm"><span>0{index+1} / 0{PROJECTS.length}</span><CodeXml size={20}/></div>
            <h3 className="mt-4 mb-3 text-xl font-bold tracking-tight">{title}</h3>
            <p className="text-pencil leading-relaxed">{points[0]}</p>
            <ul className="flex flex-wrap gap-2 my-5">{tags.map(tag => <li key={tag.name} className="bg-secondary px-2 py-1 text-xs rounded">{tag.name}</li>)}</ul>
            <div className="flex gap-5 text-sm font-semibold mb-4">
              {sourceLink && <a href={sourceLink} className="inline-flex items-center gap-1 hover:underline">Source code <ArrowUpRight size={15}/></a>}
              {demoLink && <a href={demoLink} className="inline-flex items-center gap-1 hover:underline">Live demo <ArrowUpRight size={15}/></a>}
            </div>
            <details className="border-t border-border/30 pt-3 text-sm leading-relaxed" open={recruiterMode}>
              <summary className="cursor-pointer font-semibold">Case study</summary>
              {Object.entries(caseStudy).map(([key,value]) => <div key={key} className="mt-3">
                <h4 className="font-bold capitalize">{key === "keyFeatures" ? "Key features" : key}</h4>
                {Array.isArray(value) ? <ul className="list-disc pl-5">{value.map(item => <li key={item}>{item}</li>)}</ul> : <p>{value}</p>}
              </div>)}
            </details>
          </article>)}
      </div>
    </div>
  </section>;
}
