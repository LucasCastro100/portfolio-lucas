export const langs = ["pt", "en", "es"] as const;
export type Lang = (typeof langs)[number];

export const siteUrl = "https://portfolio-lucas-oliveira-eight.vercel.app";

/** Código usado no <html lang>, no Google (hreflang) e nas redes sociais. */
export const locales: Record<Lang, { html: string; og: string; name: string }> = {
  pt: { html: "pt-BR", og: "pt_BR", name: "Português" },
  en: { html: "en", og: "en_US", name: "English" },
  es: { html: "es", og: "es_ES", name: "Español" },
};

const homes: Record<Lang, string> = { pt: "/", en: "/en", es: "/es" };
const projectFolders: Record<Lang, string> = {
  pt: "/projetos",
  en: "/en/projects",
  es: "/es/proyectos",
};

/** Endereço da página inicial ou, com `slug`, da página de um projeto. */
export function pathTo(lang: Lang, slug?: string) {
  return slug ? `${projectFolders[lang]}/${slug}` : homes[lang];
}

/** Endereço oficial da página e das versões dela nos outros idiomas. */
export function alternates(lang: Lang, slug?: string) {
  return {
    canonical: pathTo(lang, slug),
    languages: {
      ...Object.fromEntries(langs.map((l) => [locales[l].html, pathTo(l, slug)])),
      "x-default": pathTo("pt", slug),
    },
  };
}
