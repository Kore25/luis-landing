"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Dictionary } from "../[lang]/dictionaries";

type Props = { dict: Dictionary["skills"]; heading: ReactNode };

// Top bar color per card, in group order. Cycles through the palette.
const cardColors = ["bg-blue", "bg-plum", "bg-mauve", "bg-coral", "bg-peach", "bg-blue"];
const GAP = 16;

export function SkillsCarousel({ dict, heading }: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const cardWidth = () => {
    const first = railRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.getBoundingClientRect().width + GAP : 1;
  };

  const sync = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setIndex(Math.round(rail.scrollLeft / cardWidth()));
    setAtStart(rail.scrollLeft < 4);
    setAtEnd(rail.scrollLeft > max - 4);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    sync();
    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sync]);

  const step = (dir: 1 | -1) => railRef.current?.scrollBy({ left: dir * cardWidth(), behavior: "smooth" });
  const goTo = (i: number) => railRef.current?.scrollTo({ left: i * cardWidth(), behavior: "smooth" });

  const arrow =
    "grid size-10 place-items-center rounded-full border border-rule bg-white text-lg text-blue transition-colors hover:bg-blush disabled:cursor-default disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral";

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        {heading}
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => step(-1)} disabled={atStart} aria-label={dict.prev}>
            ‹
          </button>
          <button type="button" className={arrow} onClick={() => step(1)} disabled={atEnd} aria-label={dict.next}>
            ›
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        tabIndex={0}
        aria-label={dict.title}
        className="grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-4 overflow-x-auto pb-1.5 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-coral sm:auto-cols-[minmax(260px,31%)] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {dict.groups.map((g, i) => (
          <article
            key={g.title}
            className="relative grid snap-start content-start gap-3 overflow-hidden rounded-2xl border border-rule bg-white p-5"
          >
            <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[5px] ${cardColors[i % cardColors.length]}`} />
            <div className="pt-1">
              <h3 className="font-display text-lg font-semibold text-blue">{g.title}</h3>
              <p className="text-[13px] text-dim">
                {g.items.length} {dict.toolsLabel}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s} className="rounded-full bg-blush px-2.5 py-0.5 text-[13px] text-ink-soft">
                  {s}
                </li>
              ))}
            </ul>
            <p className="border-t border-rule pt-2.5 text-[13px] text-dim">
              <b className="font-semibold text-plum">{dict.usedAt}</b> {g.usedAt}
            </p>
          </article>
        ))}
      </div>

      <div className="flex justify-center gap-1.5">
        {dict.groups.map((g, i) => (
          <button
            key={g.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${dict.goTo} ${g.title}`}
            aria-current={i === index ? "true" : undefined}
            className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral ${
              i === index ? "w-6 bg-coral" : "w-2 bg-rule hover:bg-rule-warm"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
