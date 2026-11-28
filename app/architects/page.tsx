import type { Metadata } from "next";
import { EarlyAccessLink } from "@/components/early-access";
import { Label, headlineClass } from "@/components/label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Architects",
  description:
    "Specs live on items in each room and space.",
};

export default function ArchitectsPage() {
  return (
    <>
      <SiteHeader current="architects" />
      <main id="content" className="page-in px-5 py-20 sm:px-8 md:py-32 md:pb-48">
        <Label>Architects</Label>
        <h1 className={`mt-6 ${headlineClass}`}>For architects.</h1>
        <div className="mt-8 max-w-xl space-y-6 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
          <p>
            Specs live on items in each room and space. Keynotes. Changes are
            tracked to the item.
          </p>
          <p>
            The same list is shared with the builder and the homeowner. A
            change stays on the item it belongs to.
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
