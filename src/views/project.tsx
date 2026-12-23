import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { getDict, type Lang } from "@/i18n";
import { alternates, locales, pathTo } from "@/i18n/config";
import { getProjects } from "@/i18n/projects";
import { fill } from "@/lib/fill";
import { LanguageSwitcher } from "@/components/language-switcher";
import {
  ArrowIcon,
  ExternalIcon,
  GithubIcon,
  LockIcon,
  SparkIcon,
} from "@/components/icons";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCover } from "@/components/project-cover";
import { SplitTitle } from "@/components/ui/split-title";

export function projectParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const project = getProjects(lang).find((item) => item.slug === slug);

  if (!project) return { title: getDict(lang).project.notFound };

  return {
    title: project.name,
    description: project.tagline,
    alternates: alternates(lang, slug),
    openGraph: {
      title: `${project.name} · Lucas Oliveira`,
      description: project.tagline,
      locale: locales[lang].og,
    },
  };
}

/** Conferido na página, antes de começar a desenhar, para responder 404 de verdade. */
export function requireProject(slug: string) {
  if (!projects.some((project) => project.slug === slug)) notFound();
  return slug;
}

export function ProjectView({ lang, slug }: { lang: Lang; slug: string }) {
  const t = getDict(lang);
  const all = getProjects(lang);
  const project = all.find((item) => item.slug === slug);

  if (!project) notFound();

  const listed = all.filter((item) => !item.study);
  const position = listed.findIndex((item) => item.slug === project.slug);
  const next = position >= 0 ? listed[(position + 1) % listed.length] : listed[0];

  const domain = project.site
    ? new URL(project.site).hostname.replace(/^www\./, "")
    : null;

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-5xl px-5 pt-10 pb-24 sm:pt-14">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={`${pathTo(lang)}#${t.ids.projects}`}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowIcon className="size-4 rotate-180" />
            {t.project.back}
          </Link>
          <LanguageSwitcher lang={lang} slug={project.slug} />
        </div>

        <Reveal>
          <header className="mt-10 border-b border-line pb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
              <span>
                {t.projects.categories[project.category]}
                {project.period ? `, ${project.period}` : null}
              </span>
              {project.private ? (
                <span className="inline-flex items-center gap-1.5">
                  <LockIcon className="size-3.5" />
                  {t.projects.privateCode}
                </span>
              ) : null}
            </div>

            <SplitTitle
              text={project.name}
              className="font-display mt-4 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95]"
            />
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neon sm:text-xl">
              {project.tagline}
            </p>
          </header>
        </Reveal>

        <Reveal delay={0.05}>
          <section aria-label={t.project.preview} className="mt-10">
            {project.site && !project.noEmbed ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-2xl shadow-black/40">
                <div className="flex items-center gap-3 border-b border-line bg-background/70 px-4 py-3">
                  <span className="flex gap-1.5" aria-hidden>
                    <span className="size-2.5 rounded-full bg-red-400/70" />
                    <span className="size-2.5 rounded-full bg-amber-400/70" />
                    <span className="size-2.5 rounded-full bg-neon-3/70" />
                  </span>
                  <span className="truncate rounded-md border border-line px-3 py-1 font-mono text-xs text-muted">
                    {domain}
                  </span>
                  <a
                    href={project.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent hover:text-foreground"
                  >
                    {t.projects.openSite}
                    <ExternalIcon className="size-3.5" />
                  </a>
                </div>
                <iframe
                  src={project.site}
                  title={fill(t.project.previewOf, { name: project.name })}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  className="h-[320px] w-full bg-white sm:h-[520px]"
                />
                <p className="border-t border-line px-4 py-2 text-xs text-muted/70">
                  {t.project.previewHelp}
                </p>
              </div>
            ) : (
              <div className="relative">
                <ProjectCover project={project} t={t.cover} priority className="shadow-2xl shadow-black/50" />
                {project.site ? (
                  <a
                    href={project.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-neon px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-foreground"
                  >
                    <ExternalIcon className="size-4" />
                    {t.projects.openSite}
                  </a>
                ) : null}
              </div>
            )}
          </section>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <section>
              <h2 className="font-display text-2xl">
                {t.project.overview}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {project.description}
              </p>

              {project.systems?.length ? (
                <>
                  <h3 className="mt-10 text-sm font-semibold text-neon">
                    {t.project.does}
                  </h3>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {project.systems.map((system) => (
                      <li
                        key={system.name}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-card px-3 py-2.5 text-sm text-muted"
                      >
                        <span aria-hidden>{system.icon}</span>
                        {system.name}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="space-y-8">
              <div>
                <h2 className="text-sm font-semibold text-neon">
                  {t.project.stack}
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-neon">
                  {t.project.links}
                </h2>
                <div className="mt-4 flex flex-wrap gap-4">
                  {project.site ? (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
                    >
                      <ExternalIcon className="size-4" />
                      {t.project.site}
                    </a>
                  ) : null}
                  {project.links?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-foreground"
                    >
                      {link.url.includes("github.com") ? (
                        <GithubIcon className="size-4" />
                      ) : (
                        <ExternalIcon className="size-4" />
                      )}
                      {link.label}
                    </a>
                  ))}
                  {!project.site && !project.links?.length ? (
                    <p className="flex items-center gap-2 text-sm text-muted">
                      <SparkIcon className="size-4 text-accent" />
                      {t.project.privateRepo}
                    </p>
                  ) : null}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>

        {next && next.slug !== project.slug ? (
          <Link
            href={pathTo(lang, next.slug)}
            className="group mt-24 block border-t border-line pt-10"
          >
            <span className="text-sm text-muted">{t.project.next}</span>
            <span className="font-display mt-2 flex items-center gap-4 text-[clamp(2rem,5vw,3.5rem)] leading-none transition-colors group-hover:text-neon">
              {next.name}
              <ArrowIcon className="size-8 transition-transform duration-300 group-hover:translate-x-2" />
            </span>
          </Link>
        ) : null}
      </div>
    </main>
  );
}
