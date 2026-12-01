"use client";

import { useEffect, useRef, useState } from "react";

type Props = { items: { href: string; label: string }[]; label: string; closeLabel: string };

/** "⋯" button that opens the section menu on phones and tablets. Hidden from md up, where the inline nav shows. */
export function MobileMenu({ items, label, closeLabel }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? closeLabel : label}
        onClick={() => setOpen((o) => !o)}
        className={`flex size-9 items-center justify-center gap-[3px] rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-peach ${
          open ? "bg-peach" : "bg-white/15 hover:bg-white/25"
        }`}
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className={`size-1 rounded-full ${open ? "bg-ink" : "bg-white"}`} />
        ))}
      </button>
      {open && (
        <nav aria-label={label} className="absolute top-11 right-0 z-20">
          <ul className="grid min-w-52 gap-0.5 rounded-2xl bg-white p-2 text-ink shadow-[0_20px_40px_-16px_rgba(30,47,64,0.55)]">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-[15px] font-medium hover:bg-blush focus-visible:bg-blush focus-visible:outline-none"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
