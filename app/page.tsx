import Image from "next/image";
import Link from "next/link";
import { EarlyAccessLink } from "@/components/early-access";
import { Label, headlineClass } from "@/components/label";
import { DrawRule, Glide, Reveal, SlideIn } from "@/components/motion";
import { RoleStrip } from "@/components/role-strip";
import { Portrait } from "@/components/portrait";
import { SiteFooter } from "@/components/site-footer";
import { Wordmark } from "@/components/wordmark";

const textLink =
  "inline-block text-white underline decoration-white/40 underline-offset-[7px] hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

function HeroCopy() {
  return (
    <div className="max-w-sm">
      <p className="text-lg font-light leading-snug text-white sm:text-2xl">
        The job, as a list of items.
      </p>
      <div className="mt-8 flex flex-col items-start gap-4 text-base sm:text-lg">
        <EarlyAccessLink tone="signal" />
        <Link href="/vendors" className={textLink}>
          For vendors
        </Link>
        <Link href="/agents" className={textLink}>
          Agents
        </Link>
      </div>
    </div>
  );
}

const roles = [
  { name: "Builder", line: "Sees install order by status." },
  { name: "Architect", line: "Writes spec keynotes." },
  { name: "Homeowner", line: "Selects and purchases." },
];

const phases = ["Dark", "Rough", "Finish"];

export default function HomePage() {
  return (
    <>
      <main id="content">
        <section className="bg-black">
          <div className="hero-mark px-3 pt-3 sm:px-5 sm:pt-5">
            <Wordmark />
          </div>
          <div className="relative mt-2 flex flex-col sm:mt-0 sm:block sm:h-[82vh]">
            <div className="hero-drift relative order-2 mt-10 h-[68vh] min-h-[420px] sm:absolute sm:inset-0 sm:mt-0 sm:h-full">
              <Portrait
                src="/hero-builder.png"
                alt="A builder, lit from one side."
                priority
                className="object-[62%_40%] sm:object-[80%_center]"
              />
            </div>
            <div className="relative z-10 order-1 px-5 pt-10 sm:absolute sm:inset-0 sm:flex sm:items-center sm:px-10 sm:pt-0 lg:px-16">
              <Reveal delay={0.28} y={16}>
                <HeroCopy />
              </Reveal>
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 md:py-40">
          <Reveal>
            <Label>The list</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>Items, not tasks.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              Every item has a spec, a vendor, constraints, and a status. It
              lives in a Room inside, or a Space outside. Orders stack items in
              install sequence.
            </p>
          </Reveal>
          <ul className="mt-16 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {phases.map((phase, index) => (
              <li key={phase} className="text-2xl font-light sm:text-3xl">
                <DrawRule delay={index * 0.1} />
                <Reveal delay={0.08 + index * 0.1} className="pt-4">
                  {phase}
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section className="px-5 py-8 sm:px-8 md:py-16">
          <Reveal>
            <Label>One list</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>Shared by role.</h2>
          </Reveal>
          <ul className="mt-16 grid gap-12 md:grid-cols-3">
            {roles.map((role, index) => (
              <li key={role.name}>
                <DrawRule delay={index * 0.12} />
                <Reveal delay={0.1 + index * 0.12} className="pt-6">
                  <h3 className="text-2xl font-light">{role.name}</h3>
                  <p className="mt-4 max-w-[16rem] text-base font-light leading-relaxed text-neutral-400">
                    {role.line}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <RoleStrip />

        <section className="px-5 py-24 sm:px-8 md:py-40">
          <Reveal>
            <Label>The plan</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>Rooms and spaces.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              Interior rooms and exterior spaces, on one plan. Kitchen is marked.
            </p>
          </Reveal>
          <div className="-mx-5 mt-14 sm:mx-0 sm:max-w-6xl">
            <SlideIn className="md:hidden">
              <Image
                src="/plan-rooms-phone.png"
                alt="4631 Paradise room list in the homeowner view, with Kitchen selected."
                width={780}
                height={1688}
                className="h-auto w-full"
                sizes="100vw"
              />
            </SlideIn>
            <Glide className="hidden md:block">
              <Image
                src="/plan-homeowner.png"
                alt="4631 Paradise in the homeowner view, with Kitchen selected."
                width={2880}
                height={1800}
                className="h-auto w-full"
                sizes="(min-width: 1152px) 1152px, 100vw"
              />
            </Glide>
          </div>
        </section>

        <section id="vendors" className="px-5 py-8 sm:px-8 md:py-16">
          <Reveal>
            <Label>Vendors</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>On the same items.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              Online vendors connect to the network. Plumbing fixtures, light
              fixtures, cabinet hardware, and similar.
            </p>
          </Reveal>
          <p className="mt-10">
            <Link href="/vendors" className={textLink}>
              For vendors
            </Link>
          </p>
        </section>

        <section id="builders" className="px-5 py-8 sm:px-8 md:py-16">
          <Reveal>
            <Label>Builders</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>In install order.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              Work from one list of items in install order. Room-ready releases.
              Orders and deliveries are tracked per item.
            </p>
          </Reveal>
          <p className="mt-10">
            <Link href="/builders" className={textLink}>
              For builders
            </Link>
          </p>
        </section>

        <section id="architects" className="px-5 py-8 sm:px-8 md:py-16">
          <Reveal>
            <Label>Architects</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>On each item.</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
              Specs live on items in each room and space. Keynotes. Changes are
              tracked to the item.
            </p>
          </Reveal>
          <p className="mt-10">
            <Link href="/architects" className={textLink}>
              For architects
            </Link>
          </p>
        </section>

        <section id="agents" className="px-5 pt-24 sm:px-8 md:pt-40">
          <Reveal>
            <Label>Agents</Label>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={`mt-6 ${headlineClass}`}>
              One list. People and agents work from the same items.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
          <div className="mt-8 max-w-xl space-y-6 text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
            <p>
              Blackprint works as a plug-in inside AI assistants, so people
              and agents order from the same items. Nothing goes out without a
              person&apos;s yes.
            </p>
            <p>
              Free trade apps for subcontractors plug in as trade views.
            </p>
          </div>
          </Reveal>
          <p className="mt-10">
            <Link href="/agents" className={textLink}>
              Agents
            </Link>
          </p>
        </section>

        <div className="hero-drift relative mt-16 h-[68vh] min-h-[380px] sm:mt-24">
          <Portrait
            src="/hero-architect.png"
            alt="An architect, lit from one side."
            className="object-[70%_40%] sm:object-[82%_center]"
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
