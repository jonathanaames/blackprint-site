import type { Metadata } from "next";
import { EarlyAccessLink } from "@/components/early-access";
import { Label, headlineClass } from "@/components/label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Online vendors connect to the Blackprint network for construction items.",
};

export default function VendorsPage() {
  return (
    <>
      <SiteHeader current="vendors" />
      <main id="content" className="page-in px-5 py-20 sm:px-8 md:py-32 md:pb-48">
        <Label>Vendors</Label>
        <h1 className={`mt-6 ${headlineClass}`}>For vendors.</h1>
        <div className="mt-8 max-w-xl space-y-6 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
          <p>
            Online vendors connect to the network for construction items.
            Plumbing fixtures, light fixtures, cabinet hardware, and similar.
          </p>
          <p>
            Set up a vendor app and theme it from the vendor&apos;s website. It
            learns from each job. Each item keeps its spec, vendor,
            constraints, and status.
          </p>
        </div>
        <p className="mt-12 text-lg">
          <EarlyAccessLink tone="signal" />
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
