import { profile, slug } from "../data/profile";
import type { Dictionary, Locale } from "../[lang]/dictionaries";
import { Expandable } from "./Expandable";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { Container, Stripe, buttonBase } from "./ui";

type Props = { dict: Dictionary; lang: Locale };
type ContactLink = { label: string; text: string; href: string; icon: "mail" | "linkedin" | "github" };

/** "https://www.linkedin.com/in/name/" → "in/name" */
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?[^/]+\//, "").replace(/\/$/, "");

/** Closing section on the sunset gradient: experience timeline, then the call to action and contact links. */
export function Footer({ dict, lang }: Props) {
  const { experience, contact, ui } = dict;

  const links = [
    { label: contact.email, text: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
    profile.linkedin && { label: "LinkedIn", text: shortUrl(profile.linkedin), href: profile.linkedin, icon: "linkedin" },
    profile.github && { label: "GitHub", text: shortUrl(profile.github), href: profile.github, icon: "github" },
  ].filter((l): l is ContactLink => Boolean(l));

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
                  id={`exp-${slug(item.company)}`}
                  className={`relative scroll-mt-6 rounded-sm border-l-2 transition-colors duration-500 target:bg-white/10 pb-5 pl-5 text-[13px] sm:border-t-2 sm:border-l-0 sm:pt-3.5 sm:pr-3 sm:pb-0 sm:pl-0 ${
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
          <div className="grid min-w-0 gap-2.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex min-w-0 items-center justify-between gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-peach"
              >
                <span className="flex flex-none items-center gap-2 text-xs font-semibold text-peach">
                  <ContactIcon name={l.icon} />
                  {l.label}
                </span>
                <span className="min-w-0 truncate font-mono text-[13px]">{l.text}</span>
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

function ContactIcon({ name }: { name: ContactLink["icon"] }) {
  if (name === "linkedin") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  }
  if (name === "github") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
        <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.57v-2.04c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}
