import { profile } from "@/data/profile";
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "./icons";
import { Lanyard } from "./lanyard/lanyard";
import { Magnetic } from "./ui/magnetic";
import { Reveal } from "./ui/reveal";
import { SplitTitle } from "./ui/split-title";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.2fr_1fr]">
        <div className="pt-14 pb-4 lg:py-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-neon-3/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-neon-3" />
              </span>
              Disponível para novos projetos
            </p>
          </Reveal>

          <SplitTitle
            text={profile.shortName}
            delay={0.1}
            className="font-display mt-6 text-[clamp(3rem,9vw,6.75rem)] leading-[0.92]"
          />

          <Reveal delay={0.45}>
            <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-neon sm:text-base">
              {profile.areas.map((area, i) => (
                <li key={area} className="flex items-center gap-3">
                  {i > 0 ? (
                    <span aria-hidden className="text-muted/50">
                      /
                    </span>
                  ) : null}
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic
                href="#projetos"
                className="gap-2 rounded-full bg-neon px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-foreground"
              >
                Ver projetos
              </Magnetic>
              <Magnetic
                href={profile.resume}
                target="_blank"
                className="gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-neon hover:text-neon"
              >
                <DownloadIcon className="size-4" />
                Baixar currículo
              </Magnetic>
              <div className="flex items-center gap-1 pl-1">
                <IconButton href={profile.github} label="GitHub">
                  <GithubIcon className="size-[18px]" />
                </IconButton>
                <IconButton href={profile.linkedin} label="LinkedIn">
                  <LinkedinIcon className="size-[18px]" />
                </IconButton>
                <IconButton href={`mailto:${profile.email}`} label="E-mail">
                  <MailIcon className="size-[18px]" />
                </IconButton>
                <IconButton href={profile.whatsapp} label="WhatsApp">
                  <WhatsappIcon className="size-[18px]" />
                </IconButton>
              </div>
            </div>
          </Reveal>
        </div>

        <Lanyard className="h-[600px] lg:-mt-16 lg:h-[calc(100svh)] lg:max-h-[820px]" />
      </div>
    </section>
  );
}

function IconButton({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-foreground/5 hover:text-neon"
    >
      {children}
    </a>
  );
}
