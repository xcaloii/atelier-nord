import { Logo, Instagram, Behance, LinkedIn, ArrowUpRight } from "./icons";

const NAV = [
  { label: "Studio", href: "#studio" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL = [
  { label: "Instagram", href: "#", Icon: Instagram },
  { label: "Behance", href: "#", Icon: Behance },
  { label: "LinkedIn", href: "#", Icon: LinkedIn },
];

export function Footer() {
  return (
    <footer className="px-5 pb-10 pt-20 sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-12 border-t border-line pt-14 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5 font-display text-[1.2rem] font-semibold tracking-tight">
              <Logo className="h-6 w-6 text-ink" />
              Atelier<span className="text-faint">Nord</span>
            </a>
            <p className="mt-5 max-w-[34ch] text-[0.95rem] text-muted">
              A next-gen experience studio crafting timeless brands — from strategy
              and identity to the last micro-interaction.
            </p>
            <a
              href="mailto:hello@ateliernord.studio"
              className="group mt-6 inline-flex items-center gap-2 font-display text-[1.1rem] font-medium tracking-tight text-ink"
            >
              hello@ateliernord.studio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-faint">Menu</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.98rem] text-muted transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-faint">Social</h2>
            <div className="mt-4 flex gap-2.5">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper"
                >
                  <Icon className="h-[1.05rem] w-[1.05rem]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[0.84rem] text-faint sm:flex-row">
          <span>© {new Date().getFullYear()} Atelier Nord. All rights reserved.</span>
          <span>Crafted with intention.</span>
        </div>
      </div>
    </footer>
  );
}
