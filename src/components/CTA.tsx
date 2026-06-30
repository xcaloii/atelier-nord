import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { ArrowRight, Star } from "./icons";

export function CTA() {
  return (
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="mx-auto max-w-[1180px]">
        <div className="relative overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-card px-6 py-20 text-center shadow-[var(--shadow-lift)] sm:px-10">
          <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
          <div className="relative">
            <Star className="mx-auto h-7 w-7 text-accent-ink [animation:spin_14s_linear_infinite]" />
            <h2 className="mx-auto mt-7 max-w-[14ch] font-display text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
              Let's create something
              <span className="italic font-normal text-muted"> timeless.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[46ch] text-[1.05rem] text-muted">
              Tell us what you're building. We'll bring the strategy, the craft, and
              the obsessive attention to detail.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="mailto:hello@ateliernord.studio" variant="dark" size="lg" icon={<ArrowRight className="h-[1.05rem] w-[1.05rem]" />}>
                Start a project
              </Button>
              <Button href="mailto:hello@ateliernord.studio" variant="ghost" size="lg">
                hello@ateliernord.studio
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
