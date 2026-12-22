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
    case "calendar":
      return <Calendar project={project} />;
    case "marketplace":
      return <Marketplace />;
    case "roster":
      return <Roster />;
    case "analytics":
      return <Analytics />;
    case "members":
      return <Members />;
    case "blog":
      return <Blog />;
    case "courses":
      return <Courses />;
    default:
      return <Browser project={project} />;
  }
}

const bar = "rounded-full bg-foreground/10";

function Modules({ project }: { project: Project }) {
  const items = project.systems?.slice(0, 12) ?? Array.from({ length: 12 }, () => null);
  return (
    <div className={cn("grid h-full gap-[4%]", items.length > 6 ? "grid-cols-4" : "grid-cols-3")}>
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

function Calendar({ project }: { project: Project }) {
  const events = new Set([3, 8, 9, 15, 19, 24, 26]);
  return (
    <div className="flex h-full flex-col gap-[4%]">
    <p className={cn(tiny, "text-foreground/60")}>
      <span className="font-semibold text-foreground/85">{project.name}</span>: {project.tagline}
    </p>
    <div className="grid flex-1 grid-cols-7 grid-rows-4 gap-[3%]">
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
        <p className={cn(tiny, "mt-2 text-foreground/50")}>{project.tagline}</p>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[4/3] rounded-lg border border-foreground/10 bg-[var(--c-soft)]" />
        ))}
      </div>
    </div>
  );
}

const tiny = "text-[clamp(7px,0.85vw,11px)] leading-tight";

function Marketplace() {
  const items = [
    { name: "Sony A7 III", tag: "Permuta" },
    { name: "Lente 24-70", tag: "Venda" },
    { name: "Gimbal RS3", tag: "Créditos" },
    { name: "Drone Mini 4", tag: "Permuta" },
    { name: "Kit de luz", tag: "Venda" },
    { name: "Edição de vídeo", tag: "Serviço" },
  ];
  return (
    <div className="flex h-full flex-col gap-[4%]">
      <div className="flex items-center gap-2">
        <span className="h-5 flex-1 rounded-md border border-foreground/10 px-2" />
        <span className="h-5 w-14 rounded-md bg-[var(--c)]" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[3%]">
        {items.map((item, i) => (
          <div key={item.name} className="flex flex-col overflow-hidden rounded-lg border border-foreground/10">
            <div
              className="flex-1"
              style={{
                background: `linear-gradient(${135 + i * 30}deg, var(--c-soft), transparent 70%), color-mix(in oklab, var(--c) ${8 + (i % 3) * 6}%, transparent)`,
              }}
            />
            <div className="flex items-center justify-between gap-1 p-[6%]">
              <span className={cn(tiny, "truncate text-foreground/70")}>{item.name}</span>
              <span className={cn(tiny, "rounded-full bg-[var(--c-soft)] px-1.5 text-[var(--c)]")}>{item.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Roster() {
  const students = ["Ana Beatriz", "Caio Mendes", "Davi Rocha", "Elisa Prado", "Gabriel Luz", "Helena Dias"];
  return (
    <div className="flex h-full flex-col gap-[4%]">
      <div className="flex items-center gap-2">
        {["5º A", "5º B", "6º A"].map((t, i) => (
          <span
            key={t}
            className={cn(
              tiny,
              "rounded-md border px-2 py-0.5",
              i === 0 ? "border-[var(--c)] text-[var(--c)]" : "border-foreground/10 text-foreground/50",
            )}
          >
            {t}
          </span>
        ))}
        <span className={cn(tiny, "ml-auto rounded-md bg-[var(--c)] px-2 py-0.5 text-background")}>Importar .xlsx</span>
      </div>
      <div className="flex-1 overflow-hidden rounded-lg border border-foreground/10">
        <div className={cn(tiny, "grid grid-cols-[1.6fr_1fr_1fr] border-b border-foreground/10 px-3 py-1.5 text-foreground/40")}>
          <span>Aluno</span>
          <span>Horário</span>
          <span>Acesso</span>
        </div>
        {students.map((name, i) => (
          <div
            key={name}
            className={cn(tiny, "grid grid-cols-[1.6fr_1fr_1fr] items-center border-b border-foreground/5 px-3 py-[1.2%]")}
          >
            <span className="flex items-center gap-1.5 text-foreground/70">
              <span className="size-3 rounded-full bg-[var(--c-soft)]" />
              {name}
            </span>
            <span className="text-foreground/45">{i % 2 ? "Ter 14h" : "Seg 08h"}</span>
            <span className={i < 4 ? "text-[var(--c)]" : "text-foreground/35"}>{i < 4 ? "Card PDF ✓" : "Pendente"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  const a = "0,70 15,62 30,66 45,48 60,52 75,34 90,38 105,22 120,26";
  const b = "0,80 15,76 30,70 45,72 60,60 75,64 90,52 105,50 120,40";
  return (
    <div className="grid h-full grid-cols-[1.6fr_1fr] gap-[4%]">
      <div className="flex flex-col gap-[5%] rounded-lg border border-foreground/10 p-[4%]">
        <div className={cn(tiny, "flex items-center gap-3 text-foreground/50")}>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[var(--c)]" /> Meta Ads
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-foreground/40" /> Google Ads
          </span>
        </div>
        <svg viewBox="0 0 120 90" preserveAspectRatio="none" className="h-full w-full">
          <polyline points={b} fill="none" stroke="currentColor" strokeWidth="1.5" className="text-foreground/30" />
          <polyline points={a} fill="none" stroke="var(--c)" strokeWidth="2" />
          <polygon points={`${a} 120,90 0,90`} fill="var(--c-soft)" />
        </svg>
      </div>
      <div className="flex flex-col gap-[6%] rounded-lg border border-foreground/10 p-[6%]">
        <span className={cn(tiny, "text-foreground/50")}>WhatsApp</span>
        <span className={cn(tiny, "self-start rounded-lg rounded-tl-none bg-foreground/10 px-2 py-1 text-foreground/60")}>
          Relatório de março?
        </span>
        <span className={cn(tiny, "self-end rounded-lg rounded-tr-none bg-[var(--c-soft)] px-2 py-1 text-[var(--c)]")}>
          Enviado ✓✓
        </span>
        <span className={cn(tiny, "self-start rounded-lg rounded-tl-none bg-foreground/10 px-2 py-1 text-foreground/60")}>
          Perfeito, obrigado!
        </span>
      </div>
    </div>
  );
}

function Members() {
  const people = [
    { name: "Marcos S.", here: true },
    { name: "Juliana R.", here: true },
    { name: "Pedro A.", here: false },
    { name: "Camila T.", here: true },
    { name: "Rafael M.", here: true },
  ];
  return (
    <div className="grid h-full grid-cols-[1.5fr_1fr] gap-[4%]">
      <div className="flex flex-col rounded-lg border border-foreground/10 p-[4%]">
        <span className={cn(tiny, "mb-2 text-foreground/50")}>Presença de domingo</span>
        {people.map((p) => (
          <div key={p.name} className={cn(tiny, "flex items-center justify-between border-b border-foreground/5 py-[3%]")}>
            <span className="flex items-center gap-1.5 text-foreground/70">
              <span className="size-3 rounded-full bg-[var(--c-soft)]" />
              {p.name}
            </span>
            <span
              className={cn(
                "grid size-3.5 place-items-center rounded-sm border",
                p.here ? "border-[var(--c)] bg-[var(--c)] text-background" : "border-foreground/20",
              )}
            >
              {p.here ? "✓" : null}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-[5%]">
        <div className="flex-1 rounded-lg border border-foreground/10 p-[6%]">
          <span className={cn(tiny, "text-foreground/50")}>Aniversariantes</span>
          <p className={cn(tiny, "mt-1.5 text-foreground/70")}>🎂 Juliana, 14/03</p>
          <p className={cn(tiny, "mt-1 text-foreground/70")}>🎂 Rafael, 21/03</p>
        </div>
        <div className="flex-1 rounded-lg border border-[var(--c)] bg-[var(--c-soft)] p-[6%]">
          <span className={cn(tiny, "text-[var(--c)]")}>Mensagem diária</span>
          <p className={cn(tiny, "mt-1.5 text-foreground/60")}>Agendada para 07:00</p>
        </div>
      </div>
    </div>
  );
}

function Blog() {
  return (
    <div className="flex h-full flex-col gap-[4%]">
      <div className="relative flex-[1.2] overflow-hidden rounded-lg bg-[var(--c-soft)] p-[4%]">
        <span className={cn(tiny, "text-[var(--c)]")}>Saúde em foco</span>
        <p className="font-display mt-1 max-w-[70%] text-[clamp(10px,1.6vw,18px)] leading-tight text-foreground/85">
          Campanha de vacinação começa nesta semana
        </p>
        <span className="absolute right-[4%] bottom-[8%] flex gap-1">
          <span className="h-1 w-4 rounded-full bg-[var(--c)]" />
          <span className="h-1 w-1.5 rounded-full bg-foreground/30" />
          <span className="h-1 w-1.5 rounded-full bg-foreground/30" />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[3%]">
        {["Pediatria", "Exames", "Notícias"].map((label) => (
          <div key={label} className="flex flex-col justify-end rounded-lg border border-foreground/10 p-[6%]">
            <span className={cn(tiny, "text-[var(--c)]")}>{label}</span>
            <span className={cn(bar, "mt-1 block h-1.5 w-4/5")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Courses() {
  const modules = [
    { name: "Fundamentos de PNL", progress: 100 },
    { name: "Rapport e linguagem", progress: 72 },
    { name: "Sistemas representacionais", progress: 40 },
    { name: "Ancoragem", progress: 0 },
  ];
  return (
    <div className="grid h-full grid-cols-[1.5fr_1fr] gap-[4%]">
      <div className="flex flex-col gap-[4%]">
        <div className="relative flex-1 overflow-hidden rounded-lg bg-[var(--c-soft)]">
          <span className="absolute inset-0 m-auto grid size-8 place-items-center rounded-full bg-[var(--c)] text-[10px] text-background">
            ▶
          </span>
          <span className="absolute inset-x-[4%] bottom-[8%] h-1 rounded-full bg-foreground/15">
            <span className="block h-full w-2/5 rounded-full bg-[var(--c)]" />
          </span>
        </div>
        <p className={cn(tiny, "text-foreground/70")}>Aula 3: Rapport na prática</p>
      </div>
      <div className="flex flex-col gap-[5%] rounded-lg border border-foreground/10 p-[6%]">
        <span className={cn(tiny, "text-foreground/50")}>Módulos</span>
        {modules.map((m) => (
          <div key={m.name}>
            <p className={cn(tiny, "truncate text-foreground/70")}>{m.name}</p>
            <span className="mt-1 block h-1 rounded-full bg-foreground/10">
              <span className="block h-full rounded-full bg-[var(--c)]" style={{ width: `${m.progress}%` }} />
            </span>
          </div>
        ))}
        <span className={cn(tiny, "mt-auto rounded-md border border-[var(--c)] px-2 py-1 text-center text-[var(--c)]")}>
          Certificado PDF
        </span>
      </div>
    </div>
  );
}
