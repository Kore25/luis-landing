import { notFound } from "next/navigation";
import { HowIWork, Skills } from "../components/About";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Proof } from "../components/Proof";
import { Work } from "../components/Work";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header dict={dict} lang={lang} />
      <main>
        <Proof
          dict={dict.proof}
          caseCompanies={dict.work.cases.map((c) => c.company)}
          timelineCompanies={dict.experience.items.map((e) => e.company)}
        />
        <Work dict={dict.work} ui={dict.ui} />
        <HowIWork dict={dict.how} />
        <Skills dict={dict.skills} />
      </main>
      <Footer dict={dict} lang={lang} />
    </>
  );
}
