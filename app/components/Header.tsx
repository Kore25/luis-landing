import Image from "next/image";
import Link from "next/link";
import { profile } from "../data/profile";
import type { Dictionary, Locale } from "../[lang]/dictionaries";
import { Expandable } from "./Expandable";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Container, Stripe, buttonBase } from "./ui";

type Props = { dict: Dictionary; lang: Locale };

export function Header({ dict, lang }: Props) {
  const { nav, hero, glance, ui } = dict;
  const navItems = [
    { href: "#work", label: nav.work },
    { href: "#how", label: nav.how },
    { href: "#experience", label: nav.experience },
    { href: "#contact", label: nav.contact },
  ];

  return (
    <header className="sunset text-white">
      <Container className="flex items-center justify-between gap-3 py-4">
        <Link href={`/${lang}`} className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-peach">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-5 text-sm text-white/80">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="hover:text-white" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} label={dict.languageLabel} />
          <MobileMenu items={navItems} label={ui.menu} closeLabel={ui.closeMenu} />
        </div>
      </Container>

      <Container className="grid items-start gap-8 pt-6 pb-10 sm:gap-10 sm:pt-8 sm:pb-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-1 text-[13px] font-semibold sm:rounded-full sm:text-sm">
            <span className="size-2 flex-none rounded-full bg-peach shadow-[0_0_0_3px_rgba(248,177,149,0.3)]" />
            {hero.status}
          </span>
          <h1 className="mt-4 mb-4 font-display text-[34px] leading-[1.1] font-bold tracking-tight sm:text-5xl sm:leading-[1.08]">
            {hero.titleBefore}
            <em className="not-italic text-peach">{hero.titleEm}</em>
            {hero.titleAfter}
          </h1>
          <Expandable more={ui.readMore} less={ui.showLess} className="mb-6 grid justify-items-start gap-1.5" buttonClassName="text-peach">
            <p className="line-clamp-3 max-w-[52ch] text-base text-white/85 group-data-[open=true]/exp:line-clamp-none sm:text-lg md:line-clamp-none">
              {hero.lede}
            </p>
          </Expandable>
          <div className="grid gap-2.5 sm:flex sm:flex-wrap">
            <a href="#work" className={`${buttonBase} justify-center bg-coral text-ink hover:bg-peach`}>
              {hero.ctaWork}
            </a>
            <a href={profile.cvUrl} download={profile.cvFileName} className={`${buttonBase} justify-center border border-white/45 hover:bg-white/10`}>
              {hero.ctaCv}
            </a>
          </div>
        </div>

        <aside
          aria-label={glance.label}
          className="grid w-full max-w-xl gap-3.5 rounded-2xl bg-white p-5 text-ink shadow-[0_20px_40px_-20px_rgba(30,47,64,0.6)] lg:max-w-none"
        >
          <div className="flex items-center gap-3.5">
            {profile.photo ? (
              <Image src={profile.photo} alt={profile.name} width={56} height={56} className="size-14 flex-none rounded-full object-cover ring-2 ring-peach ring-offset-2" />
            ) : (
              <div className="grid size-14 flex-none place-items-center rounded-full bg-linear-to-br from-peach via-coral to-mauve font-display font-bold text-white">
                {profile.initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="font-display leading-snug font-semibold">{profile.name}</p>
              <p className="text-sm text-dim">{profile.currentRole}</p>
            </div>
          </div>
          <dl className="grid gap-2 text-sm">
            {glance.items.map((item) => (
              <div key={item.label} className="grid grid-cols-[96px_1fr] gap-2.5 border-t border-rule pt-2 sm:grid-cols-[108px_1fr]">
                <dt className="text-dim">{item.label}</dt>
                <dd className="font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
      <Stripe />
    </header>
  );
}
