import { profile } from "../data/profile";
import type { Dictionary, Locale } from "../[lang]/dictionaries";
import { Expandable } from "./Expandable";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { Container, Stripe, buttonBase } from "./ui";

type Props = { dict: Dictionary; lang: Locale };

/** Closing section on the sunset gradient: experience timeline, then the call to action and contact links. */
export function Footer({ dict, lang }: Props) {
  const { experience, contact, ui } = dict;

  const links = [
    { label: contact.email, text: profile.email, href: `mailto:${profile.email}` },
    profile.linkedin && { label: "LinkedIn", text: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: profile.linkedin },
    profile.github && { label: "GitHub", text: profile.github.replace(/^https?:\/\/(www\.)?/, ""), href: profile.github },
  ].filter((l): l is { label: string; text: string; href: string } => Boolean(l));

  return (
    <footer className="sunset text-white">
      <Container className="grid gap-7 pt-12 pb-8 sm:pt-14 sm:pb-10">
        <div id="experience" className="scroll-mt-4">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-peach">{experience.kicker}</p>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">{experience.title}</h2>
        </div>
        {/* Phones: vertical timeline with the 3 latest roles, the rest behind "… See earlier roles".
            sm and up: horizontal road, 3 per row on tablets and 6 on desktop. */}
        <Expandable more={ui.earlierRoles} less={ui.showLess} showAllFrom="sm" className="grid justify-items-start gap-2" buttonClassName="text-peach">
          <ol className="grid w-full sm:grid-cols-3 sm:gap-y-6 lg:grid-cols-6 lg:gap-y-0">
            {experience.items.map((item, i) => {
              const current = i === 0;
              const extra = i >= 3 ? "hidden group-data-[open=true]/exp:block sm:block" : "";
              return (
                <li
                  key={item.company}
                  className={`relative border-l-2 pb-5 pl-5 text-[13px] sm:border-t-2 sm:border-l-0 sm:pt-3.5 sm:pr-3 sm:pb-0 sm:pl-0 ${
                    current ? "border-peach" : "border-white/25"
                  } ${extra}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0.5 -left-[7px] size-3 rounded-full sm:-top-[7px] sm:left-0 ${
                      current ? "bg-peach shadow-[0_0_0_4px_rgba(248,177,149,0.25)]" : "bg-white/70"
                    }`}
                  />
                  <span className="text-xs font-semibold text-peach tabular-nums">{item.period}</span>
                  <b className="mt-0.5 block font-display text-[15px] font-semibold">{item.company}</b>
                  <span className="block text-white/75">{item.role}</span>
                  <span className="block text-white/60">{item.note}</span>
                </li>
              );
            })}
          </ol>
        </Expandable>
      </Container>

      <Container>
        <div id="contact" className="grid items-center gap-6 border-t border-white/15 py-10 sm:gap-8 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-[28px] leading-tight font-bold sm:text-4xl">
              {contact.titleBefore}
              <em className="not-italic text-peach">{contact.titleEm}</em>
              {contact.titleAfter}
            </h2>
            <p className="mt-2.5 text-white/80">{contact.body}</p>
          </div>
          <div className="grid gap-2.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-peach"
              >
                <span className="text-xs font-semibold text-peach">{l.label}</span>
                <span className="font-mono text-[13px] break-all">{l.text}</span>
              </a>
            ))}
            <a href={profile.cvUrl} download={profile.cvFileName} className={`${buttonBase} justify-center bg-coral text-ink hover:bg-peach`}>
              {contact.cv}
            </a>
          </div>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col items-center gap-4 border-t border-white/15 py-6 text-center sm:flex-row sm:flex-wrap sm:justify-between sm:py-5 sm:text-left">
          <Logo size="sm" />
          <p className="text-xs text-white/70">
            © {new Date().getFullYear()} {profile.name} · {dict.footer}
          </p>
          <LanguageSwitch lang={lang} label={dict.languageLabel} />
        </div>
      </Container>
      <Stripe />
    </footer>
  );
}
