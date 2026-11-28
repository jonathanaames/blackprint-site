import type { Metadata } from "next";
import { EarlyAccessLink } from "@/components/early-access";
import { Label, headlineClass } from "@/components/label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Builders",
  description:
    "Builders work from one list of items in install order.",
};

export default function BuildersPage() {
  return (
    <>
      <SiteHeader current="builders" />
      <main id="content" className="page-in px-5 py-20 sm:px-8 md:py-32 md:pb-48">
        <Label>Builders</Label>
        <h1 className={`mt-6 ${headlineClass}`}>For builders.</h1>
        <div className="mt-8 max-w-xl space-y-6 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
          <p>
            Work from one list of items in install order. Room-ready releases.
            Orders and deliveries are tracked per item.
          </p>
          <p>
            Each item keeps its spec, vendor, constraints, and status. A
            release is ready for the room when the items in it are ready.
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
