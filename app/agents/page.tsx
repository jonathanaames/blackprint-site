import type { Metadata } from "next";
import { EarlyAccessLink } from "@/components/early-access";
import { Label, headlineClass } from "@/components/label";
import { Portrait } from "@/components/portrait";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Agents",
  description: "One list. People and agents work from the same items.",
};

export default function AgentsPage() {
  return (
    <>
      <SiteHeader current="agents" />
      <main id="content" className="page-in">
        <div className="px-5 py-20 sm:px-8 md:py-32">
          <Label>Agents</Label>
          <h1 className={`mt-6 ${headlineClass}`}>
            One list. People and agents work from the same items.
          </h1>
          <div className="mt-8 max-w-xl space-y-6 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
            <p>
              Blackprint works as a plug-in inside AI assistants. People and
              agents order from the same items.
            </p>
            <p>
              An agent reads the item list and answers in the app, in each
              role&apos;s view. It can draft orders, flag ship date changes, and
              follow homeowner decisions. Nothing goes out without a
              person&apos;s yes.
            </p>
            <p>Free trade apps for subcontractors plug in as trade views.</p>
          </div>
          <p className="mt-12 text-lg">
            <EarlyAccessLink tone="signal" />
          </p>
        </div>
        <div className="relative h-[64vh] min-h-[360px]">
          <Portrait
            src="/hero-architect.png"
            alt="An architect, lit from one side."
            className="object-[72%_40%] sm:object-[82%_center]"
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
