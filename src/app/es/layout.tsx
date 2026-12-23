import { SiteLayout, siteMetadata } from "@/views/site-layout";

export { viewport } from "@/views/site-layout";
export const metadata = siteMetadata("es");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="es">{children}</SiteLayout>;
}
