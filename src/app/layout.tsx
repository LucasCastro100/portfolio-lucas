import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profile } from "@/data/profile";
import { GridBackground } from "@/components/ui/grid-background";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s · ${profile.shortName}`,
  },
  description: `${profile.headline}. Next.js, Node.js, Laravel e Python, DevOps (Docker, CI/CD) e automação (n8n, Selenium). Portfólio de projetos, stacks e contato.`,
  keywords: [
    "Lucas Oliveira",
    "Desenvolvedor Full-Stack",
    "DevOps",
    "Automação",
    "Next.js",
    "Node.js",
    "Laravel",
    "Python",
    "TypeScript",
    "Docker",
    "n8n",
    "Portfólio",
  ],
  // Previews da Vercel (branches e PRs) não devem ser indexados pelo Google.
  // VERCEL_ENV é definido pela Vercel; fora dela (ex.: Docker) fica indefinido.
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title,
    description: profile.tagline,
    siteName: profile.shortName,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#07090e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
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
