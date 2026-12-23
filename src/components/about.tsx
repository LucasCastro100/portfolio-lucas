import { getDict, type Lang } from "@/i18n";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

export function About({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const bio = t.about;
  return (
    <Section id={t.ids.about}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading title={bio.title} />
          <Reveal>
            <div className="max-w-prose space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {bio.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{bio.closing}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-5 lg:pt-28" delay={0.1}>
          <div className="overflow-hidden rounded-2xl border border-line bg-surface/80 font-mono text-sm backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="size-2.5 rounded-full bg-neon-2/70" />
              <span className="size-2.5 rounded-full bg-neon-3/70" />
              <span className="size-2.5 rounded-full bg-neon/70" />
              <span className="ml-3 text-xs text-muted">stack.md</span>
            </div>
            <dl className="space-y-4 p-5">
              {bio.stack.map((group) => (
                <div key={group.label}>
                  <dt className="text-neon">{group.label}</dt>
                  <dd className="mt-1 text-foreground/80">{group.value}</dd>
                </div>
              ))}
              <div>
                <dt className="text-neon">{bio.education}</dt>
                <dd className="mt-1 text-foreground/80">
                  {bio.educationValue}
                </dd>
              </div>
              <div>
                <dt className="text-neon">{bio.base}</dt>
                <dd className="mt-1 text-foreground/80">{t.location}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
