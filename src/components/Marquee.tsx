import { Star } from "./icons";

interface MarqueeProps {
  words?: string[];
  reverse?: boolean;
}

/** Infinite horizontal marquee. Duplicates content for a seamless loop. */
export function Marquee({
  words = ["Strategy", "Brand Identity", "Web Design", "Creative Direction", "Motion"],
  reverse = false,
}: MarqueeProps) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-10">
          <span className="font-display text-[clamp(1.6rem,4vw,2.6rem)] font-medium tracking-tight text-ink">
            {w}
          </span>
          <Star className="h-5 w-5 shrink-0 text-accent-ink" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="group flex overflow-hidden border-y border-line py-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      aria-hidden="true"
    >
      <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}>
        {row}
        {row}
      </div>
    </div>
  );
}
