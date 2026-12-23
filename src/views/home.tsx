import type { Lang } from "@/i18n";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Header lang={lang} />
      <main className="flex-1">
        <Hero lang={lang} />
        <Projects lang={lang} />
        <About lang={lang} />
        <Services lang={lang} />
        <Experience lang={lang} />
        <Skills lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
