import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./icons";
import type { CaseStudy } from "../types";

const WORK: CaseStudy[] = [
  { name: "Novus", category: "Brand Identity", year: "2025", gradient: "from-[#1c1c1c] via-[#3a3732] to-[#6f6b66]" },
  { name: "Lumen", category: "Web Experience", year: "2025", gradient: "from-[#2d3a16] via-[#6c8a2e] to-[#c7f25a]" },
  { name: "Aurea", category: "Art Direction", year: "2024", gradient: "from-[#3a2a1a] via-[#8a6a3e] to-[#e6c89a]" },
  { name: "Reisfel", category: "Identity + Web", year: "2024", gradient: "from-[#1a2a3a] via-[#2e5a6c] to-[#9fc7d6]" },
];

function Card({ project, index }: { project: CaseStudy; index: number }) {
  return (
    <Reveal as="article" delay={(index % 2) * 90}>
      <a href="#work" className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-line">
          <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out group-hover:scale-[1.04]`} />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,.18),transparent_60%)]" />
          <span className="absolute left-4 top-4 rounded-full bg-paper/85 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-ink backdrop-blur">
            {project.category}
          </span>
          <div className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-paper text-ink opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between">
          <h3 className="font-display text-[1.3rem] font-semibold tracking-tight">{project.name}</h3>
          <span className="font-mono text-[0.82rem] text-faint">{project.year}</span>
        </div>
      </a>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal as="p" className="font-mono text-[0.8rem] uppercase tracking-[0.16em] text-accent-ink">
              [ Selected work ]
            </Reveal>
            <Reveal as="h2" delay={60} className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.025em]">
              Work we're proud to put our name on.
            </Reveal>
          </div>
          <Reveal>
            <a href="#work" className="group inline-flex items-center gap-2 font-medium text-ink">
              All projects
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {WORK.map((p, i) => (
            <Card key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
