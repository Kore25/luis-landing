import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-5xl px-4 sm:px-10 ${className}`}>{children}</div>;
}

export function SectionHead({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <div className="grid max-w-[60ch] gap-1.5">
      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-plum">{kicker}</p>
      <h2 className="font-display text-2xl leading-tight font-bold text-blue sm:text-3xl">{title}</h2>
      {intro && <p className="text-ink-soft">{intro}</p>}
    </div>
  );
}

/** Five-color band that repeats the palette as a signature detail. */
export function Stripe() {
  return (
    <div aria-hidden="true" className="grid h-1.5 grid-cols-5">
      <i className="bg-peach" />
      <i className="bg-coral" />
      <i className="bg-mauve" />
      <i className="bg-plum" />
      <i className="bg-blue" />
    </div>
  );
}

export const buttonBase =
  "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach";
