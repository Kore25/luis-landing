"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { profile, slug } from "../data/profile";
import type { Dictionary } from "../[lang]/dictionaries";
import { Container } from "./ui";

type Props = {
  dict: Dictionary["proof"];
  /** Companies with a case study in Selected work; their pill links to that card. */
  caseCompanies: string[];
  /** Companies on the experience timeline; the other pills link to their entry there. */
  timelineCompanies: string[];
};

/** Where a company pill should take you: its case study, else its timeline entry, else the timeline. */
function companyHref(name: string, caseCompanies: string[], timelineCompanies: string[]) {
  if (caseCompanies.includes(name)) return `#work-${slug(name)}`;
  if (timelineCompanies.includes(name)) return `#exp-${slug(name)}`;
  return "#experience";
}

// ---------- hooks ----------

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** True once the element has scrolled into view. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Counts from 0 to `to` once `run` turns true. Renders the final value before that. */
function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      const p = Math.min((now - start) / 1400, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

// ---------- section ----------

export function Proof({ dict, caseCompanies, timelineCompanies }: Props) {
  const [ref, seen] = useSeen<HTMLElement>();
  const reduced = usePrefersReducedMotion();
  const run = seen && !reduced;
  const { years, industries, integrations, coverage } = dict;

  return (
    <section ref={ref} className={`bg-blush ${run ? "proof-run" : ""}`}>
      <Container className="grid gap-7 py-12 sm:gap-9 sm:py-20">
        <div className="grid gap-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-plum">{dict.label}</p>
          <h2 className="font-display text-3xl font-bold text-blue sm:text-4xl">{dict.title}</h2>
        </div>

        <ul className="flex flex-wrap gap-2 sm:gap-3 lg:gap-2">
          {profile.companies.map((c, i) => (
            <li key={c} style={{ "--i": i } as CSSProperties} className="proof-pop">
              <a
                href={companyHref(c, caseCompanies, timelineCompanies)}
                className="flex items-center gap-2 rounded-full border border-rule-warm bg-white py-1.5 pr-4 pl-1.5 font-display text-[15px] font-semibold text-blue transition hover:-translate-y-0.5 hover:bg-blue hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue sm:gap-2.5 sm:py-2 sm:pr-5 sm:pl-2 sm:text-lg lg:gap-2 lg:py-1.5 lg:pr-3.5 lg:pl-1.5 lg:text-base"
              >
                {/* White tile keeps logos with their own background readable on the blue hover state. */}
                <span className="grid size-7 flex-none place-items-center overflow-hidden rounded-full bg-white ring-1 ring-rule-warm sm:size-8 lg:size-7">
                  <Image src={`/logos/${slug(c)}.png`} alt="" width={32} height={32} className="size-5 object-contain sm:size-6 lg:size-5" />
                </span>
                {c}
              </a>
            </li>
          ))}
        </ul>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          <StatCard value={<><CountUp to={years.value} run={run} />{years.suffix}</>} label={years.label}>
            <YearsBars from={years.from} to={years.to} />
          </StatCard>
          <StatCard value={<CountUp to={industries.value} run={run} />} label={industries.label}>
            <IndustryDots items={industries.items} run={run} />
          </StatCard>
          <StatCard value={<CountUp to={integrations.value} run={run} />} label={integrations.label}>
            <ul className="flex flex-wrap gap-1">
              {integrations.items.map((name, i) => (
                <li
                  key={name}
                  style={{ "--i": i + 3 } as CSSProperties}
                  className="proof-pop rounded-lg bg-blue px-2 py-0.5 text-[11px] font-semibold text-white sm:px-2.5 sm:py-1 sm:text-xs"
                >
                  {name}
                </li>
              ))}
            </ul>
          </StatCard>
          <StatCard value={<><CountUp to={coverage.value} run={run} />{coverage.suffix}</>} label={coverage.label}>
            <CoverageRing note={coverage.note} />
          </StatCard>
        </div>
      </Container>
    </section>
  );
}

// ---------- pieces ----------

/** Phones: a row with the number left and the picture right. sm and up: a tall card. */
function StatCard({ value, label, children }: { value: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] items-center gap-4 rounded-3xl border border-rule-warm bg-white p-5 transition hover:-translate-y-1 hover:shadow-[0_18px_36px_-22px_rgba(53,92,125,0.6)] sm:min-h-64 sm:grid-cols-1 sm:content-between sm:items-stretch sm:gap-6 sm:p-6">
      <div className="flex flex-col-reverse justify-end gap-1.5">
        <p className="text-sm text-ink-soft sm:text-[15px]">{label}</p>
        <p className="font-display text-5xl leading-none font-bold text-blue tabular-nums lg:text-6xl">{value}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function YearsBars({ from, to }: { from: string; to: string }) {
  const count = Number(to) - Number(from) + 1;
  return (
    <div aria-hidden="true">
      <div className="flex h-10 items-end gap-[3px] sm:h-14">
        {Array.from({ length: count }, (_, i) => (
          <i
            key={i}
            style={{ "--i": i, height: `${30 + (i / (count - 1)) * 70}%` } as CSSProperties}
            className="proof-grow flex-1 rounded-sm bg-linear-to-t from-peach to-coral"
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-dim tabular-nums">
        <span>{from}</span>
        <span>{to}</span>
      </div>
    </div>
  );
}

/** Dots light up one by one while the industry name cycles. At rest: all dots lit, first name shown. */
function IndustryDots({ items, run }: { items: string[]; run: boolean }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setTick((t) => t + 1), 1100);
    return () => clearInterval(id);
  }, [run]);

  const lit = run ? Math.min(tick + 1, items.length) : items.length;
  const name = items[tick % items.length];

  return (
    <div>
      <div className="flex gap-1.5 sm:gap-2" aria-hidden="true">
        {items.map((item, i) => (
          <i
            key={item}
            className={`size-3.5 rounded-full transition duration-300 sm:size-4 ${i < lit ? "scale-110 bg-mauve" : "bg-rule-warm"}`}
          />
        ))}
      </div>
      <p className="sr-only">{items.join(", ")}</p>
      <div className="mt-2 h-5 overflow-hidden text-[13px] font-semibold text-plum" aria-hidden="true">
        <span key={tick} className="proof-swap block truncate">
          {name}
        </span>
      </div>
    </div>
  );
}

function CoverageRing({ note }: { note: string }) {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 46 46" className="size-14 flex-none -rotate-90 sm:size-16" aria-hidden="true">
        <circle cx="23" cy="23" r="18" fill="none" strokeWidth="6" className="stroke-rule-warm" />
        <circle
          cx="23"
          cy="23"
          r="18"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="113.1"
          className="proof-ring stroke-coral"
        />
      </svg>
      <span className="text-xs leading-snug text-dim">{note}</span>
    </div>
  );
}
