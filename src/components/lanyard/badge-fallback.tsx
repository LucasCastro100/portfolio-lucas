import Image from "next/image";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { backStack } from "./badge-art";

/**
 * Versão HTML do crachá: usada no celular, com movimento reduzido, sem WebGL
 * e enquanto a cena 3D carrega. Gira por CSS.
 */
export function BadgeFallback({ flipped, swing }: { flipped: boolean; swing: boolean }) {
  return (
    <div className={cn("flex flex-col items-center", swing && "animate-badge-swing")}>
      <div aria-hidden className="h-24 w-7 border-x-2 border-copper/80 bg-[#12382c]" />
      <div aria-hidden className="-mt-1 h-4 w-10 rounded-sm bg-copper" />
      <div className="mt-1 w-64 [perspective:1200px] sm:w-72">
        <div
          className={cn(
            "relative aspect-[800/1125] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none",
            flipped && "[transform:rotateY(180deg)]",
          )}
        >
          <Face light>
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-[#9a6a1c]">Credencial</span>
              <span className="text-[#4b6358]">dev full stack</span>
            </div>
            <div className="relative mt-3 aspect-[1/0.92] overflow-hidden rounded-xl border-2 border-background">
              <Image
                src="/lucas-oliveira.jpg"
                alt={`Foto de ${profile.name}`}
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
            <p className="mt-2 text-sm font-semibold text-[#9a6a1c]">{profile.role}</p>
          </Face>
          <Face back>
            <p className="font-mono text-[11px] text-copper">No dia a dia</p>
            <ul className="mt-2 space-y-1 text-sm font-semibold">
              {backStack.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11px] text-copper">Onde me achar</p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              <li>github.com/{profile.githubUser}</li>
              <li>linkedin.com/in/lucas-oliveira</li>
              <li>{profile.phone}</li>
            </ul>
            <p className="mt-6 flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-2 text-sm font-semibold">
              <span className="size-2 rounded-full bg-emerald-300 shadow-[0_0_10px] shadow-emerald-300" />
              Disponível para projetos
            </p>
            <p className="mt-auto font-mono text-[11px] text-muted">{profile.location}</p>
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
          light ? "rgba(11,42,33,0.08)" : "rgba(237,235,224,0.08)"
        } 1px, transparent 1.4px)`,
        backgroundSize: "16px 16px",
      }}
    >
      <span aria-hidden className="mx-auto mb-3 block h-2 w-16 rounded-full bg-black/40" />
      {children}
    </div>
  );
}
