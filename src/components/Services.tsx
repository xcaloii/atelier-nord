import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./icons";
import type { Service } from "../types";

const SERVICES: Service[] = [
  {
    index: "01",
    title: "Brand Identity",
    description: "Positioning, naming, logo systems and visual languages that hold up everywhere from a favicon to a billboard.",
    tags: ["Strategy", "Logo systems", "Guidelines"],
  },
  {
    index: "02",
    title: "Web Design & Build",
    description: "Editorial, conversion-minded sites designed and engineered in-house — fast, responsive, and a joy to use.",
    tags: ["UX", "Design", "Development"],
  },
  {
    index: "03",
    title: "Creative Direction",
    description: "Art direction, motion and campaign systems that give a brand a consistent voice across every surface.",
    tags: ["Art direction", "Motion", "Campaigns"],
  },
];

export function Services() {
  return (
    <section id="services" className="bg-ink px-5 py-24 text-paper sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="font-mono text-[0.8rem] uppercase tracking-[0.16em] text-accent">
          [ What we do ]
        </Reveal>
        <Reveal as="h2" delay={60} className="mt-5 max-w-[20ch] font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.025em] text-paper">
          Three disciplines, one obsessive standard.
        </Reveal>

        <ul className="mt-14 border-t border-white/12">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.index} delay={i * 70} className="border-b border-white/12">
              <a href="#contact" className="group grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 py-9 md:grid-cols-[6rem_1fr_auto] md:items-center md:gap-8">
                <span className="font-mono text-[0.95rem] text-faint">{s.index}</span>
                <div className="md:flex md:items-center md:gap-10">
                  <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-tight text-paper transition-transform duration-300 ease-out md:group-hover:translate-x-2">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[0.98rem] text-white/55 md:mt-0">{s.description}</p>
                </div>
                <div className="col-span-2 flex flex-wrap items-center gap-2 md:col-span-1 md:justify-end">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[0.78rem] text-white/70">
                      {t}
                    </span>
                  ))}
                  <span className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-white/20 text-paper transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink group-hover:border-accent">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
