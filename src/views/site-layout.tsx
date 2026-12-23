import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "@/data/profile";
import { getDict, type Lang } from "@/i18n";
import { locales, siteUrl } from "@/i18n/config";
import { GridBackground } from "@/components/ui/grid-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import "lenis/dist/lenis.css";
import "@/app/globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export function siteMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  const title = `${profile.name} | ${t.role}`;
  const description = t.about.paragraphs[0];

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s · ${profile.shortName}` },
    description,
    keywords: [
      profile.shortName,
      ...t.keywords,
      "DevOps",
      "Next.js",
      "Node.js",
      "Laravel",
      "Python",
      "TypeScript",
      "Docker",
      "n8n",
    ],
    // Previews da Vercel (branches e PRs) não devem ser indexados pelo Google.
    // VERCEL_ENV é definido pela Vercel; fora dela (ex.: Docker) fica indefinido.
    robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
    authors: [{ name: profile.name, url: profile.github }],
    creator: profile.name,
    openGraph: {
      type: "website",
      locale: locales[lang].og,
      title,
      description,
      siteName: profile.shortName,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = {
  themeColor: "#07090e",
};

export function SiteLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={locales[lang].html}
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <GridBackground />
        <ScrollProgress />
        <SmoothScroll />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
