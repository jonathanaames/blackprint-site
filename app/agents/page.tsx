import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Agents",
  description: "One list. People and agents work from the same GOOD.",
};

export default function AgentsPage() {
  return <SiteShell initial="network" />;
}
