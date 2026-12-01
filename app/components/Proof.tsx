import { profile } from "../data/profile";
import type { Dictionary } from "../[lang]/dictionaries";
import { Container } from "./ui";

export function Proof({ dict }: { dict: Dictionary["proof"] }) {
  return (
    <section className="bg-blush">
      <Container className="grid gap-4 py-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-plum">{dict.label}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-base font-semibold text-blue sm:gap-x-8 sm:gap-y-3 sm:text-lg">
          {profile.companies.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5 border-t border-rule-warm pt-4 sm:grid-cols-4">
          {dict.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="text-sm text-ink-soft">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-blue tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
