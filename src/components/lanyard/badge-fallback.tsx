import Image from "next/image";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { fill } from "@/lib/fill";
import { backStack, type BadgeText } from "./badge-art";

/**
 * Versão HTML do crachá: usada no celular, com movimento reduzido, sem WebGL
 * e enquanto a cena 3D carrega. Gira por CSS.
 */
export function BadgeFallback({
  flipped,
  swing,
  role,
  location,
  t,
}: BadgeText & { flipped: boolean; swing: boolean }) {
  return (
    <div className={cn("flex flex-col items-center", swing && "animate-badge-swing")}>
      <div aria-hidden className="h-24 w-7 border-x-2 border-neon/80 bg-surface" />
      <div aria-hidden className="-mt-1 h-4 w-10 rounded-sm bg-neon" />
      <div className="mt-1 w-64 [perspective:1200px] sm:w-72">
        <div
          className={cn(
            "relative aspect-[800/1125] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
            flipped && "[transform:rotateY(180deg)]",
          )}
        >
          <Face light>
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-[#0e7490]">{t.credential}</span>
              <span className="text-[#475569]">dev full stack</span>
            </div>
            <div className="relative mt-3 aspect-[1/0.92] overflow-hidden rounded-xl border-2 border-background">
              <Image
                src="/lucas-oliveira.jpg"
                alt={fill(t.photo, { name: profile.name })}
                fill
                sizes="288px"
                className="object-cover object-top"
                priority
              />
            </div>
            <p className="font-display mt-4 text-[2rem] leading-[0.95]">
              Lucas
              <br />
              Oliveira
            </p>
            <p className="mt-2 text-sm font-semibold text-[#0e7490]">{role}</p>
          </Face>
          <Face back>
            <p className="font-mono text-[11px] text-neon">{t.daily}</p>
            <ul className="mt-2 space-y-1 text-sm font-semibold">
              {backStack.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11px] text-neon">{t.findMe}</p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              <li>github.com/{profile.githubUser}</li>
              <li>linkedin.com/in/lucas-oliveira</li>
              <li>{profile.phone}</li>
            </ul>
            <p className="mt-6 flex items-center gap-2 rounded-full border border-neon-3/40 bg-neon-3/10 px-3 py-2 text-sm font-semibold">
              <span className="size-2 rounded-full bg-neon-3 shadow-[0_0_10px] shadow-neon-3" />
              {t.available}
            </p>
            <p className="mt-auto font-mono text-[11px] text-muted">{location}</p>
          </Face>
        </div>
      </div>
    </div>
  );
}

function Face({
  children,
  back,
  light,
}: {
  children: React.ReactNode;
  back?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col rounded-[1.4rem] border p-5 shadow-2xl shadow-black/50 [backface-visibility:hidden]",
        light ? "border-transparent bg-foreground text-background" : "border-foreground/10 bg-background",
        back && "[transform:rotateY(180deg)]",
      )}
      style={{
        backgroundImage: `radial-gradient(circle at center, ${
          light ? "rgba(7,9,14,0.07)" : "rgba(230,237,243,0.06)"
        } 1px, transparent 1.4px)`,
        backgroundSize: "16px 16px",
      }}
    >
      <span aria-hidden className="mx-auto mb-3 block h-2 w-16 rounded-full bg-black/40" />
      {children}
    </div>
  );
}
