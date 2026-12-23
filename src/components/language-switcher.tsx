import type { ComponentType, SVGProps } from "react";
import { langs, locales, pathTo, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { cn } from "@/lib/utils";

// Desenhadas em SVG porque o Windows não mostra as bandeiras em emoji.
function Brazil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden {...props}>
      <path fill="#009739" d="M0 0h28v20H0z" />
      <path fill="#fedd00" d="M14 2.4 25.6 10 14 17.6 2.4 10z" />
      <circle cx="14" cy="10" r="4.3" fill="#012169" />
      <path fill="none" stroke="#fff" strokeWidth="1" d="M9.9 9.1c3-.5 6 .3 8 2.4" />
    </svg>
  );
}

function UnitedStates(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden {...props}>
      <path fill="#fff" d="M0 0h28v20H0z" />
      <path
        stroke="#b31942"
        strokeWidth="1.54"
        d="M0 .77h28M0 3.85h28M0 6.92h28M0 10h28M0 13.08h28M0 16.15h28M0 19.23h28"
      />
      <path fill="#0a3161" d="M0 0h12.5v10.77H0z" />
      <path
        stroke="#fff"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="0 2.6"
        d="M1.8 1.9h9.4M3.1 4.2h7M1.8 6.5h9.4M3.1 8.8h7"
      />
    </svg>
  );
}

function Spain(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden {...props}>
      <path fill="#aa151b" d="M0 0h28v20H0z" />
      <path fill="#f1bf00" d="M0 5h28v10H0z" />
      <path fill="#aa151b" d="M6.4 8h4v3.4a2 2 0 0 1-4 0z" />
      <path fill="#f1bf00" d="M7.9 8h1v5.4h-1z" />
      <path stroke="#aa151b" strokeWidth=".9" d="M5.2 8v5M11.6 8v5M6.9 7h3" />
    </svg>
  );
}

const flags: Record<Lang, ComponentType<SVGProps<SVGSVGElement>>> = {
  pt: Brazil,
  en: UnitedStates,
  es: Spain,
};

/** Bandeiras que levam à mesma página nos outros idiomas. */
export function LanguageSwitcher({ lang, slug, className }: { lang: Lang; slug?: string; className?: string }) {
  return (
    <nav aria-label={getDict(lang).language} className={cn("flex items-center", className)}>
      {langs.map((item) => {
        const Flag = flags[item];
        const active = item === lang;
        return (
          <a
            key={item}
            href={pathTo(item, slug)}
            hrefLang={locales[item].html}
            lang={locales[item].html}
            aria-label={locales[item].name}
            aria-current={active ? "true" : undefined}
            title={locales[item].name}
            className="group grid h-9 w-8 place-items-center sm:w-9"
          >
            <Flag
              className={cn(
                "h-[15px] w-[21px] rounded-[3px] transition-opacity",
                active
                  ? "ring-2 ring-neon ring-offset-2 ring-offset-background"
                  : "opacity-60 group-hover:opacity-100",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}
