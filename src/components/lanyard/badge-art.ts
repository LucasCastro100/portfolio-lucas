/**
 * Desenha a arte do crachá (frente/verso) e do cordão em <canvas>, para virar
 * textura no WebGL. Usa as mesmas fontes e cores do site.
 */
import { profile } from "@/data/profile";
import type { Dict } from "@/i18n";

export type BadgeText = { role: string; location: string; t: Dict["badge"] };

export const BADGE_W = 800;
export const BADGE_H = 1125;

const C = {
  mask: "#07090e",
  surface: "#0d121b",
  silk: "#e6edf3",
  dim: "#8b98a9",
  neon: "#22e5ff",
  led: "#a6ff4d",
  pink: "#ff4fd8",
};

export const backStack = ["Next.js · React · TypeScript", "Laravel · Node.js · Python", "Docker · CI/CD · n8n"];

function cssFont(variable: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

export async function loadBadgeAssets() {
  const display = cssFont("--font-archivo", "sans-serif");
  const mono = cssFont("--font-jetbrains", "monospace");
  await Promise.all([
    document.fonts.load(`800 64px ${display}`),
    document.fonts.load(`500 28px ${display}`),
    document.fonts.load(`400 24px ${mono}`),
  ]).catch(() => undefined);

  const photo = await new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "/lucas-oliveira.jpg";
  });

  return { display, mono, photo };
}

type Assets = Awaited<ReturnType<typeof loadBadgeAssets>>;

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function base(ctx: CanvasRenderingContext2D, light = false) {
  ctx.clearRect(0, 0, BADGE_W, BADGE_H);
  roundRect(ctx, 0, 0, BADGE_W, BADGE_H, 56);
  ctx.fillStyle = light ? C.silk : C.mask;
  ctx.fill();
  ctx.save();
  ctx.clip();

  // Pads de placa de circuito
  ctx.fillStyle = light ? "rgba(7,9,14,0.07)" : "rgba(230,237,243,0.06)";
  for (let y = 24; y < BADGE_H; y += 32) {
    for (let x = 24; x < BADGE_W; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Trilhas de cobre decorativas no rodapé
  ctx.strokeStyle = light ? "rgba(14,116,144,0.45)" : "rgba(34,229,255,0.35)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  const traces: [number, number, number][] = [
    [80, 990, 200],
    [120, 1030, 320],
    [160, 1070, 460],
  ];
  for (const [x, y, len] of traces) {
    ctx.beginPath();
    ctx.moveTo(x, BADGE_H);
    ctx.lineTo(x, y + 30);
    ctx.lineTo(x + 30, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + len, y, 9, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Furo do clipe
  roundRect(ctx, BADGE_W / 2 - 90, 44, 180, 30, 15);
  ctx.fillStyle = light ? "rgba(7,9,14,0.3)" : "rgba(0,0,0,0.45)";
  ctx.fill();
  ctx.restore();
}

function text(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  font: string,
  color: string,
  stretch: CanvasFontStretch = "normal",
) {
  ctx.font = font;
  ctx.fontStretch = stretch;
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

export function drawFront(ctx: CanvasRenderingContext2D, a: Assets, { role, t }: BadgeText) {
  base(ctx, true);
  const pad = 72;

  text(ctx, t.credential, pad, 150, `500 26px ${a.mono}`, "#0e7490");
  text(ctx, "dev full stack", BADGE_W - pad - ctx.measureText("dev full stack").width, 150, `500 26px ${a.mono}`, "#475569");

  // Foto
  const size = BADGE_W - pad * 2;
  const top = 190;
  ctx.save();
  roundRect(ctx, pad, top, size, size * 0.92, 28);
  ctx.clip();
  ctx.fillStyle = C.surface;
  ctx.fillRect(pad, top, size, size);
  if (a.photo) {
    const h = size * 0.92;
    ctx.drawImage(a.photo, 0, (1 - 0.92) * a.photo.height * 0.3, a.photo.width, a.photo.height * 0.92, pad, top, size, h);
  }
  ctx.restore();
  roundRect(ctx, pad, top, size, size * 0.92, 28);
  ctx.strokeStyle = C.mask;
  ctx.lineWidth = 3;
  ctx.stroke();

  const nameY = top + size * 0.92 + 100;
  text(ctx, "Lucas", pad, nameY, `800 84px ${a.display}`, C.mask, "expanded");
  text(ctx, "Oliveira", pad, nameY + 84, `800 84px ${a.display}`, C.mask, "expanded");
  text(ctx, role, pad, nameY + 140, `600 32px ${a.display}`, "#0e7490");
}

export function drawBack(ctx: CanvasRenderingContext2D, a: Assets, { t: words }: BadgeText) {
  base(ctx);
  const pad = 64;
  const font = `400 27px ${a.mono}`;
  type Seg = [string, string];
  const k = C.pink, f = C.neon, str = C.led, t = C.silk, d = C.dim;
  const lines: Seg[][] = [
    [["// lucas.config.ts", d]],
    [],
    [["export const ", k], ["lucas", f], [" = {", t]],
    [[`  ${words.code.areas}`, t], [": [", d], ['"full stack"', str], [", ", d], [`"${words.code.data}"`, str], [", ", d], [`"${words.code.ai}"`, str], ["],", d]],
    [["  front", t], [": [", d], ['"Next.js"', str], [", ", d], ['"React"', str], ["],", d]],
    [["  back", t], [": [", d], ['"Laravel"', str], [", ", d], ['"Node"', str], ["],", d]],
    [["  infra", t], [": [", d], ['"Docker"', str], [", ", d], ['"n8n"', str], ["],", d]],
    [["  github", t], [": ", d], [`"${profile.githubUser}"`, str], [",", d]],
    [[`  ${words.code.place}`, t], [": ", d], ['"Uberaba, MG"', str], [",", d]],
    [[`  ${words.code.available}`, t], [": ", d], ["true", k], [",", d]],
    [["};", t]],
  ];
  lines.forEach((line, i) => {
    const y = 190 + i * 46;
    text(ctx, String(i + 1).padStart(2, " "), pad - 20, y, font, "rgba(139,152,169,0.45)");
    let x = pad + 32;
    for (const [value, color] of line) {
      text(ctx, value, x, y, font, color);
      x += ctx.measureText(value).width;
    }
  });

  // Status
  roundRect(ctx, pad, 760, BADGE_W - pad * 2, 104, 52);
  ctx.fillStyle = "rgba(166,255,77,0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(166,255,77,0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(pad + 52, 812, 11, 0, Math.PI * 2);
  ctx.fillStyle = C.led;
  ctx.shadowColor = C.led;
  ctx.shadowBlur = 18;
  ctx.fill();
  ctx.shadowBlur = 0;
  text(ctx, words.available, pad + 86, 823, `600 32px ${a.display}`, C.silk);
  text(ctx, profile.phone, pad, 940, `400 26px ${a.mono}`, C.dim);
}

/** Faixa do cordão: texto repetido em cobre sobre o verde. */
export function drawStrap(ctx: CanvasRenderingContext2D, a: Assets, w: number, h: number) {
  ctx.fillStyle = "#0d121b";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(34,229,255,0.9)";
  ctx.fillRect(0, 0, w, 4);
  ctx.fillRect(0, h - 4, w, 4);
  ctx.font = `700 ${Math.round(h * 0.5)}px ${a.display}`;
  ctx.fontStretch = "expanded";
  ctx.fillStyle = C.neon;
  ctx.textBaseline = "middle";
  ctx.fillText("LUCAS OLIVEIRA  ◆  FULL STACK  ◆  ", 16, h / 2 + 2);
}
