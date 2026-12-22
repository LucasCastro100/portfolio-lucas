import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { getCover, type CoverVariant, type Project } from "@/data/projects";

/**
 * Capa de projeto gerada em código: uma janela de app estilizada, desenhada
 * com a cor própria do projeto. Se o projeto tiver `image`, mostra a print.
 */
export function ProjectCover({
  project,
  className,
  priority,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  const cover = getCover(project);
  const style = {
    "--c": `oklch(0.8 0.13 ${cover.hue})`,
    "--c-soft": `oklch(0.8 0.13 ${cover.hue} / 0.16)`,
  } as CSSProperties;

  return (
    <div
      style={style}
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface",
        className,
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`Tela do projeto ${project.name}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <div aria-hidden className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 100% 0%, var(--c-soft), transparent 60%)",
            }}
          />
          <div className="absolute inset-x-[7%] top-[10%] bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-foreground/15 bg-background/80 shadow-2xl shadow-black/40">
            <div className="flex h-7 items-center gap-1.5 border-b border-foreground/10 px-3">
              <span className="size-2 rounded-full bg-foreground/20" />
              <span className="size-2 rounded-full bg-foreground/20" />
              <span className="size-2 rounded-full bg-foreground/20" />
              <span className="ml-3 h-3 w-1/3 rounded-full bg-foreground/8" />
            </div>
            <div className="absolute inset-x-0 top-7 bottom-0 p-[5%]">
              <Variant variant={cover.variant} project={project} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Variant({ variant, project }: { variant: CoverVariant; project: Project }) {
  switch (variant) {
    case "modules":
      return <Modules project={project} />;
    case "dashboard":
      return <Dashboard />;
    case "terminal":
      return <Terminal project={project} />;
    case "calendar":
      return <Calendar />;
    default:
      return <Browser project={project} />;
  }
}

const bar = "rounded-full bg-foreground/10";

function Modules({ project }: { project: Project }) {
  const items = project.systems?.slice(0, 12) ?? Array.from({ length: 12 }, () => null);
  return (
    <div className="grid h-full grid-cols-4 gap-[4%]">
      {items.map((system, i) => (
        <div
          key={system?.name ?? i}
          className={cn(
            "flex flex-col justify-between rounded-lg border p-[8%]",
            i === 0 ? "border-[var(--c)] bg-[var(--c-soft)]" : "border-foreground/10",
          )}
        >
          <span className="text-[clamp(10px,1.6vw,18px)] leading-none">{system?.icon}</span>
          <span className={cn(bar, "h-1.5 w-3/4")} />
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  const bars = [38, 62, 45, 80, 56, 92, 70, 64, 88, 52];
  return (
    <div className="grid h-full grid-cols-[22%_1fr] gap-[4%]">
      <div className="space-y-2 border-r border-foreground/10 pr-[12%]">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={cn(bar, "block h-2", i === 1 ? "bg-[var(--c)]" : "")} />
        ))}
      </div>
      <div className="flex flex-col gap-[5%]">
        <div className="grid grid-cols-3 gap-[4%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-foreground/10 p-[8%]">
              <span className={cn(bar, "block h-1.5 w-1/2")} />
              <span className="mt-2 block h-3 w-3/4 rounded bg-foreground/20" />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[3%] rounded-lg border border-foreground/10 p-[4%]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${h}%`,
                background: i === 5 ? "var(--c)" : "color-mix(in oklab, var(--c) 30%, transparent)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Terminal({ project }: { project: Project }) {
  const lines = project.stack.slice(0, 5);
  return (
    <div className="h-full font-mono text-[clamp(8px,1.1vw,12px)] leading-relaxed text-foreground/60">
      <p>
        <span className="text-[var(--c)]">$</span> run {project.slug}
      </p>
      {lines.map((tech) => (
        <p key={tech}>
          <span className="text-[var(--c)]">✓</span> {tech.toLowerCase()}
        </p>
      ))}
      <p className="mt-1">
        <span className="text-[var(--c)]">$</span>{" "}
        <span className="inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-[var(--c)]" />
      </p>
    </div>
  );
}

function Calendar() {
  const events = new Set([3, 8, 9, 15, 19, 24, 26]);
  return (
    <div className="grid h-full grid-cols-7 grid-rows-4 gap-[3%]">
      {Array.from({ length: 28 }, (_, i) => (
        <div key={i} className="rounded-md border border-foreground/10 p-[10%]">
          {events.has(i) ? (
            <span
              className="block h-1.5 rounded-full"
              style={{ background: i === 9 ? "var(--c)" : "var(--c-soft)" }}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Browser({ project }: { project: Project }) {
  return (
    <div className="flex h-full flex-col gap-[6%]">
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-1/5 rounded-full bg-[var(--c)]" />
        <span className="flex gap-2">
          <span className={cn(bar, "h-1.5 w-8")} />
          <span className={cn(bar, "h-1.5 w-8")} />
          <span className={cn(bar, "h-1.5 w-8")} />
        </span>
      </div>
      <div className="max-w-[70%]">
        <p className="font-display text-[clamp(12px,2.2vw,26px)] leading-[1.05] text-foreground/85">
          {project.name}
        </p>
        <span className={cn(bar, "mt-3 block h-1.5 w-4/5")} />
        <span className={cn(bar, "mt-1.5 block h-1.5 w-3/5")} />
      </div>
      <div className="mt-auto grid grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[4/3] rounded-lg border border-foreground/10 bg-[var(--c-soft)]" />
        ))}
      </div>
    </div>
  );
}
