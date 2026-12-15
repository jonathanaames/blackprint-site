import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Trades",
  description: "GOODS on site, delivered. Tap Installed with a photo.",
};

export default function ArchitectsPage() {
  return <SiteShell initial="product" initialRole="trades" />;
}
