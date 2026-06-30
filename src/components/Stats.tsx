import { Reveal } from "./Reveal";
import type { Stat } from "../types";

const STATS: Stat[] = [
  { value: "120+", label: "Projects shipped" },
  { value: "5.0", label: "Average client rating" },
  { value: "30+", label: "Countries served" },
  { value: "8Y", label: "Years of practice" },
];

export function Stats() {
  return (
    <section className="px-5 sm:px-8">
      <div className="mx-auto max-w-[1180px] border-y border-line py-10 sm:py-12">
        <dl className="grid grid-cols-2 gap-y-10 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal as="div" key={s.label} delay={i * 80} className="text-center sm:border-l sm:border-line sm:first:border-l-0">
              <dd className="font-mono text-[clamp(2.4rem,5vw,3.4rem)] font-semibold leading-none tracking-tight tabular-nums text-ink">
                {s.value}
              </dd>
              <dt className="mt-3 text-[0.9rem] text-muted">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
