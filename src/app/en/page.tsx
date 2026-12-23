import type { Metadata } from "next";
import { alternates } from "@/i18n/config";
import { Home } from "@/views/home";

export const metadata: Metadata = { alternates: alternates("en") };

export default function Page() {
  return <Home lang="en" />;
}
