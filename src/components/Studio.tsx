import { Reveal } from "./Reveal";

export function Studio() {
  return (
    <section id="studio" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="font-mono text-[0.8rem] uppercase tracking-[0.16em] text-accent-ink">
          [ The studio ]
        </Reveal>
        <Reveal as="h2" delay={60} className="mt-6 max-w-[20ch] font-display text-[clamp(2rem,4.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em]">
          Great brands aren't built overnight. They're crafted through strategy,
          design, and the <span className="text-muted">details.</span>
        </Reveal>
        <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-16">
          <Reveal as="p" className="text-[1.05rem] text-muted">
            We're a small, senior team that treats every engagement like a flagship.
            No account managers, no hand-offs — you work directly with the people
            doing the work.
          </Reveal>
          <Reveal as="p" delay={80} className="text-[1.05rem] text-muted">
            From positioning and identity to the last micro-interaction, we design
            systems that scale and experiences that stay with people long after the
            first scroll.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
