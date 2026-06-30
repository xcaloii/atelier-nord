import type { SVGProps, ReactElement } from "react";

type Icon = (props: SVGProps<SVGSVGElement>) => ReactElement;

const base = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const ArrowUpRight: Icon = (props) => (
  <svg {...base(props)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);

export const ArrowRight: Icon = (props) => (
  <svg {...base(props)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const Menu: Icon = (props) => (
  <svg {...base(props)}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);

export const Close: Icon = (props) => (
  <svg {...base(props)}><path d="M18 6 6 18M6 6l12 12" /></svg>
);

export const Star: Icon = (props) => (
  <svg {...base(props)} strokeWidth={1.4}>
    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
  </svg>
);

export const Instagram: Icon = (props) => (
  <svg {...base(props)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);

export const Behance: Icon = (props) => (
  <svg {...base(props)}><path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.5 2.5 0 0 1 0 5H3zM15 9h5M14.5 14.5h6a3 3 0 0 0-6 0 3 3 0 0 0 5 2.2" /></svg>
);

export const LinkedIn: Icon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4V24h-4V8Zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4 0 4.75 2.65 4.75 6.1V24h-4v-7.1c0-1.7 0-3.9-2.37-3.9-2.38 0-2.75 1.85-2.75 3.77V24h-4V8Z" /></svg>
);

/** Brand mark — an eight-point "north star" asterisk. */
export const Logo: Icon = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1c.5 3.4 1.2 5.4 2.5 6.7C15.8 9 17.8 9.7 21.2 10.2c.4.06.4 1.5 0 1.6-3.4.5-5.4 1.2-6.7 2.5-1.3 1.3-2 3.3-2.5 6.7-.06.4-1.5.4-1.6 0-.5-3.4-1.2-5.4-2.5-6.7C6.2 13 4.2 12.3.8 11.8c-.4-.06-.4-1.5 0-1.6 3.4-.5 5.4-1.2 6.7-2.5C8.8 6.4 9.5 4.4 10 1c.06-.4 1.5-.4 1.6 0Z" />
  </svg>
);
