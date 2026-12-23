"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import type { Dict } from "@/i18n";
import { pathTo, type Lang } from "@/i18n/config";
import { fill } from "@/lib/fill";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { ArrowIcon, ChevronIcon, ExternalIcon, GithubIcon, LockIcon } from "./icons";
import { ProjectCover } from "./project-cover";
import { Reveal } from "./ui/reveal";

type Filter = ProjectCategory | "all";
type Texts = { lang: Lang; t: Dict["projects"]; cover: Dict["cover"] };

export function ProjectList({ id, projects, ...texts }: Texts & { id: string; projects: Project[] }) {
  const { lang, t } = texts;
  const featured = useMemo(() => projects.filter((p) => p.highlight && !p.study), [projects]);
  const others = useMemo(() => projects.filter((p) => !p.highlight && !p.study), [projects]);
  const studies = useMemo(() => projects.filter((p) => p.study), [projects]);

  return (
    <Section id={id}>
      <SectionHeading
        title={t.title}
        description={t.description}
      />

      <div className="space-y-16 sm:space-y-24">
        {featured.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} flip={index % 2 === 1} {...texts} />
        ))}
      </div>

      <OtherProjects items={others} {...texts} />

      {studies.length ? (
        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line pt-6">
            <p className="text-sm text-muted">{t.studies}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {studies.map((study) => (
                <li key={study.slug}>
                  <Link
                    href={pathTo(lang, study.slug)}
                    className="inline-flex items-center rounded-full border border-line px-3 py-1.5 text-xs text-muted transition-colors hover:border-neon/60 hover:text-foreground"
                  >
                    {study.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ) : null}
    </Section>
  );
}

function FeaturedProject({ project, flip, lang, t, cover }: Texts & { project: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);

  return (
    <article ref={ref} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <motion.div
        className={cn("lg:col-span-7", flip && "lg:order-2")}
        initial={reduce ? false : { clipPath: "inset(18% 8% 18% 8% round 24px)", opacity: 0.2 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link
          href={pathTo(lang, project.slug)}
          aria-label={fill(t.view, { name: project.name })}
          className="group block overflow-hidden rounded-2xl"
        >
          <motion.div style={{ y }} className="scale-[1.08]">
            <ProjectCover
              project={project}
              t={cover}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        </Link>
      </motion.div>

      <Reveal className={cn("lg:col-span-5", flip && "lg:order-1")} delay={0.15}>
        <p className="text-sm text-muted">
          {t.categories[project.category]}
          {project.period ? `, ${project.period}` : null}
        </p>
        <h3 className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] leading-[0.95]">
          <Link href={pathTo(lang, project.slug)} className="transition-colors hover:text-neon">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 text-lg font-medium text-neon">{project.tagline}</p>
        <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-muted">{project.description}</p>

        {project.systems?.length ? <SystemsToggle systems={project.systems} t={t} /> : null}

        <p className="mt-5 text-sm leading-relaxed text-foreground/80">{project.stack.join(", ")}</p>

        <ProjectLinks project={project} lang={lang} t={t} className="mt-6" />
      </Reveal>
    </article>
  );
}

function ProjectLinks({
  project,
  lang,
  t,
  className,
}: Omit<Texts, "cover"> & { project: Project; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium", className)}>
      <Link
        href={pathTo(lang, project.slug)}
        className="group inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-neon"
      >
        {t.details}
        <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
      {project.site ? (
        <a
          href={project.site}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-neon"
        >
          <ExternalIcon className="size-4" />
          {t.openSite}
        </a>
      ) : null}
      {project.links?.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-neon"
        >
          {link.url.includes("github.com") ? <GithubIcon className="size-4" /> : <ExternalIcon className="size-4" />}
          {link.label}
        </a>
      ))}
      {project.private ? (
        <span className="inline-flex items-center gap-1.5 text-muted/80">
          <LockIcon className="size-3.5" />
          {t.privateCode}
        </span>
      ) : null}
    </div>
  );
}

function SystemsToggle({ systems, t }: { systems: { icon: string; name: string }[]; t: Texts["t"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-neon"
      >
        {fill(open ? t.hideSystems : t.showSystems, { n: systems.length })}
        <ChevronIcon className={cn("size-4 transition-transform duration-300", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <li className="flex flex-wrap gap-1.5 pt-3">
              {systems.map((system) => (
                <span
                  key={system.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                >
                  <span aria-hidden>{system.icon}</span>
                  {system.name}
                </span>
              ))}
            </li>
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function OtherProjects({ items, lang, t, cover }: Texts & { items: Project[] }) {
  const [active, setActive] = useState<Filter>("all");
  const [hovered, setHovered] = useState<Project | null>(null);
  const reduce = useReducedMotion();

  const filters = useMemo<Filter[]>(
    () => ["all", ...projectCategories.filter((c) => items.some((p) => p.category === c))],
    [items],
  );
  const visible = active === "all" ? items : items.filter((p) => p.category === active);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  return (
    <div className="mt-20 sm:mt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h3 className="font-display text-2xl sm:text-3xl">{t.others}</h3>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.filter}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={filter === active}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm transition-colors",
                filter === active ? "bg-foreground text-background" : "text-muted hover:text-foreground",
              )}
            >
              {filter === "all" ? t.all : t.categories[filter]}
            </button>
          ))}
        </div>
      </div>

      <ul
        className="relative mt-6 border-t border-line"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - rect.left);
          y.set(e.clientY - rect.top);
        }}
        onPointerLeave={() => setHovered(null)}
      >
        {visible.map((project) => (
          <li key={project.slug} className="border-b border-line">
            <Link
              href={pathTo(lang, project.slug)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(project)}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,14rem)_1fr_auto]"
            >
              <span className="font-semibold text-foreground transition-colors group-hover:text-neon">
                {project.name}
              </span>
              <span className="col-span-2 row-start-2 text-sm text-muted sm:col-span-1 sm:row-start-auto">
                {project.tagline}
              </span>
              <span className="row-start-1 text-right text-sm text-muted/80 sm:row-start-auto">
                {t.categories[project.category]}
              </span>
            </Link>
          </li>
        ))}

        {!reduce ? (
          <AnimatePresence>
            {hovered ? (
              <motion.div
                key="preview"
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 z-10 hidden w-80 lg:block"
                style={{ x: sx, y: sy, translateX: "-50%", translateY: "-110%" }}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCover project={hovered} t={cover} className="shadow-2xl shadow-black/60" />
              </motion.div>
            ) : null}
          </AnimatePresence>
        ) : null}
      </ul>
    </div>
  );
}
