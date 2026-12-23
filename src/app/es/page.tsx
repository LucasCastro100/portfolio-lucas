import type { Metadata } from "next";
import { alternates } from "@/i18n/config";
import { Home } from "@/views/home";

export const metadata: Metadata = { alternates: alternates("es") };

export default function Page() {
  return <Home lang="es" />;
}
