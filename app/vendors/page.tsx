import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Online vendors connect to the Blackprint network for construction items.",
};

export default function VendorsPage() {
  return <SiteShell initial="network" />;
}
