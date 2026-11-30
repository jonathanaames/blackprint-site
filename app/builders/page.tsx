import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Builders",
  description: "Builders work from one list of items in install order.",
};

export default function BuildersPage() {
  return <SiteShell initial="product" initialRole="builder" />;
}
