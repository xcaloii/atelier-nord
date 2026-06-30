import { Button } from "./Button";
import { ArrowRight, ArrowUpRight, Star } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-[1180px] text-center">
        <span className="reveal in inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 text-[0.82rem] font-medium text-muted shadow-[var(--shadow-soft)]">
          <Star className="h-3.5 w-3.5 text-accent-ink" />
          Next-gen experience studio
        </span>

        <h1 className="mx-auto mt-7 max-w-[16ch] font-display text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Brands that feel
          <span className="italic font-normal text-muted"> inevitable.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] text-muted">
          Atelier Nord crafts timeless identities and digital experiences — through
          strategy, design, and an obsession with the details most studios skip.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="#work" variant="dark" size="lg" icon={<ArrowRight className="h-[1.05rem] w-[1.05rem]" />}>
            View projects
          </Button>
          <Button href="#contact" variant="ghost" size="lg" icon={<ArrowUpRight className="h-[1.05rem] w-[1.05rem]" />}>
            Book a call
          </Button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 text-[0.85rem] text-faint">
          <div className="flex -space-x-2">
            {["N", "L", "A", "R"].map((c) => (
              <span key={c} className="grid h-8 w-8 place-items-center rounded-full border-2 border-paper bg-line-strong font-display text-[0.7rem] font-semibold text-ink-soft">
                {c}
              </span>
            ))}
          </div>
          <span>Trusted by <b className="text-ink">120+ founders</b> building what's next</span>
        </div>
      </div>
    </section>
  );
}
