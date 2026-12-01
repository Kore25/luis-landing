import type { Dictionary } from "../[lang]/dictionaries";
import { SkillsCarousel } from "./SkillsCarousel";
import { Container, SectionHead } from "./ui";

export function HowIWork({ dict }: { dict: Dictionary["how"] }) {
  return (
    <section id="how" className="scroll-mt-4 bg-blush">
      <Container className="grid gap-6 py-14">
        <SectionHead kicker={dict.kicker} title={dict.title} />
        <div className="grid gap-3.5 sm:grid-cols-2">
          {dict.items.map((item) => (
            <div key={item.title} className="rounded-xl bg-white px-5 py-4">
              <h3 className="mb-1.5 font-display text-base font-semibold text-blue">{item.title}</h3>
              <p className="text-sm text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Skills({ dict }: { dict: Dictionary["skills"] }) {
  return (
    <section>
      <Container className="grid gap-6 py-14">
        <SkillsCarousel dict={dict} heading={<SectionHead kicker={dict.kicker} title={dict.title} />} />
      </Container>
    </section>
  );
}
