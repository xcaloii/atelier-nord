import { useEffect, useState } from "react";
import { Logo, Menu, Close, ArrowUpRight } from "./icons";
import { Button } from "./Button";

const LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-line bg-paper/75 backdrop-blur-xl"
          : "border-b border-transparent",
      ].join(" ")}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[1.18rem] font-semibold tracking-tight">
          <Logo className="h-6 w-6 text-ink" />
          Atelier<span className="text-faint">Nord</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-muted transition-colors duration-200 hover:bg-ink/[0.04] hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button href="#contact" size="md" className="hidden sm:inline-flex" icon={<ArrowUpRight className="h-4 w-4" />}>
            Book a call
          </Button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-ink/[0.04] md:hidden"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={[
          "overflow-hidden border-line bg-paper transition-[max-height,opacity] duration-300 md:hidden",
          open ? "max-h-80 border-b opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <ul className="flex flex-col gap-1 px-5 pb-6 pt-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-lg font-medium text-ink transition-colors hover:bg-ink/[0.04]"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <Button href="#contact" size="lg" className="w-full" icon={<ArrowUpRight className="h-4 w-4" />} onClick={() => setOpen(false)}>
              Book a call
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
