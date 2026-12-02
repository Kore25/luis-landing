"use client";

import { useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  more: string;
  less: string;
  /** Screen size from which everything is always shown and the button disappears. */
  showAllFrom?: "sm" | "md";
  className?: string;
  buttonClassName?: string;
};

const hideButton = { sm: "sm:hidden", md: "md:hidden" } as const;

/**
 * Shortens content on small screens behind a "… Read more" button.
 * Children decide what to hide with `group-data-[open=true]/exp:` variants, e.g.
 * `hidden group-data-[open=true]/exp:block md:block` or `line-clamp-3 group-data-[open=true]/exp:line-clamp-none`.
 */
export function Expandable({ children, more, less, showAllFrom = "md", className = "", buttonClassName = "" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div data-open={open} className={`group/exp ${className}`}>
      {children}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`${hideButton[showAllFrom]} text-sm font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 ${buttonClassName}`}
      >
        {open ? less : more}
      </button>
    </div>
  );
}
