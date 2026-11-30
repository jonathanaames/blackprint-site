import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Architects",
  description: "Specs live on items in each room and space.",
};

export default function ArchitectsPage() {
  return <SiteShell initial="product" initialRole="architect" />;
}
