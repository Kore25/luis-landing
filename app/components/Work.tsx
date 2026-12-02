import type { Dictionary } from "../[lang]/dictionaries";
import { slug } from "../data/profile";
import { Expandable } from "./Expandable";
import { Container, SectionHead } from "./ui";

// On phones, the challenge, the build details and the team line hide behind "… See details".
const collapsible = "hidden group-data-[open=true]/exp:block md:block";

export function Work({ dict, ui }: { dict: Dictionary["work"]; ui: Dictionary["ui"] }) {
  const { labels } = dict;

  return (
    <section id="work" className="scroll-mt-4">
      <Container className="grid gap-6 py-12 sm:py-14">
        <SectionHead kicker={dict.kicker} title={dict.title} intro={dict.intro} />
        <div className="grid gap-4">
          {dict.cases.map((c) => (
            <article
              key={c.company}
              id={`work-${slug(c.company)}`}
              className="grid scroll-mt-6 gap-3 rounded-2xl border border-rule bg-white p-5 transition-shadow duration-500 target:border-coral target:shadow-[0_0_0_3px_rgba(246,114,128,0.25)] sm:p-6 lg:grid-cols-[190px_1fr] lg:gap-6"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:block">
                <h3 className="font-display text-lg font-semibold text-blue">{c.company}</h3>
                <p className="text-sm text-dim">{c.period}</p>
                <span className="inline-block rounded-full border border-[#f3d3c6] bg-blush px-2.5 py-0.5 text-xs font-semibold text-plum lg:mt-2">
                  {c.industry}
                </span>
              </div>
              <Expandable more={ui.seeDetails} less={ui.showLess} className="grid min-w-0 justify-items-start" buttonClassName="mt-3 text-plum">
                <h4 className="mb-3 font-display text-lg leading-snug font-semibold">{c.title}</h4>
                <div className="grid w-full gap-4 text-sm md:grid-cols-3">
                  <Block className={collapsible} label={labels.problem} text={c.problem} />
                  <Block className={collapsible} label={labels.shipped} text={c.shipped} />
                  <div className="border-l-[3px] border-coral pl-3">
                    <Block label={labels.impact} text={c.impact} strong />
                  </div>
                </div>
                <p className={`mt-3.5 text-[13px] text-dim ${collapsible}`}>
                  <b className="font-semibold text-ink-soft">{labels.with}</b> {c.with} ·{" "}
                  <b className="font-semibold text-ink-soft">Stack:</b> {c.stack}
                </p>
              </Expandable>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Block({ label, text, strong = false, className = "" }: { label: string; text: string; strong?: boolean; className?: string }) {
  return (
    <div className={className}>
      <h5 className="mb-1 text-[11px] font-semibold uppercase tracking-[0.09em] text-plum">{label}</h5>
      <p className={strong ? "font-medium text-ink" : "text-ink-soft"}>{text}</p>
    </div>
  );
}
