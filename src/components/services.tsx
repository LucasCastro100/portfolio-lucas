import type { ComponentType } from "react";
import { BotIcon, LayoutIcon, ServerIcon } from "./icons";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

type Service = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
  items: string[];
};

const services: Service[] = [
  {
    icon: LayoutIcon,
    title: "Sites e sistemas",
    description:
      "Sob medida para o que você precisa, do site simples ao sistema de gestão.",
    items: [
      "Next.js, Node.js e Laravel",
      "Login seguro e pagamento online",
      "Painéis, relatórios e integrações",
    ],
  },
  {
    icon: ServerIcon,
    title: "Publicação e servidores",
    description: "Coloco no ar e mantenho funcionando.",
    items: [
      "Docker",
      "Testes e publicação automáticos com GitHub Actions",
      "Linux, Nginx, Traefik e Portainer",
    ],
  },
  {
    icon: BotIcon,
    title: "Automações",
    description: "O que você faz à mão todo dia, o computador passa a fazer.",
    items: [
      "Robôs com Python, Selenium e Playwright",
      "Sistemas conectados com n8n",
      "Dados e relatórios sempre atualizados",
    ],
  },
];

export function Services() {
  return (
    <Section id="servicos">
      <SectionHeading
        title="O que eu faço"
        description="Crio o sistema, coloco no ar e automatizo o que dá trabalho."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon;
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
