import { getDict, type Lang } from "@/i18n";
import { BotIcon, LayoutIcon, ServerIcon } from "./icons";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

const icons = [LayoutIcon, ServerIcon, BotIcon];

export function Services({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <Section id={t.ids.services}>
      <SectionHeading
        title={t.services.title}
        description={t.services.description}
      />

      <div className="grid gap-5 md:grid-cols-3">
        {t.services.items.map((service, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={service.title} delay={index * 0.05}>
              <div className="card h-full p-6 transition-colors hover:border-accent/40">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
