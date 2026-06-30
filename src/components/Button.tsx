import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "dark" | "ghost" | "accent";
type Size = "md" | "lg";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  dark: "bg-ink text-paper border-ink hover:bg-ink-soft",
  ghost: "bg-transparent text-ink border-line-strong hover:border-ink hover:bg-ink/[0.03]",
  accent: "bg-accent text-accent-ink border-accent hover:brightness-95",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-[3.4rem] px-7 text-[1.02rem]",
};

export function Button({
  children,
  variant = "dark",
  size = "md",
  icon,
  className = "",
  ...rest
}: ButtonProps) {
  return (
    <a
      className={[
        "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border font-medium tracking-tight",
        "transition-[transform,background-color,border-color,filter] duration-300 ease-out",
        "hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2",
        variants[variant],
        sizes[size],
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
      {icon && (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon}
        </span>
      )}
    </a>
  );
}
