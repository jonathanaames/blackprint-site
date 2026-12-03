"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Portrait } from "@/components/portrait";
import { Wordmark } from "@/components/wordmark";
import { CONTACT_EMAIL, EARLY_ACCESS_HREF } from "@/lib/site";

export type SiteTab = "cover" | "overview" | "product" | "network";
export type RoleId = "builder" | "architect" | "homeowner";

const tabs: { id: SiteTab; label: string }[] = [
  { id: "cover", label: "Blackprint" },
  { id: "overview", label: "Overview" },
  { id: "product", label: "Product" },
  { id: "network", label: "Network" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const roles = {
  builder: {
    name: "Builder",
    line: "Sees install order by status.",
    src: "/plan-builder.png",
    alt: "Job 4 in the builder view.",
  },
  architect: {
    name: "Architect",
    line: "Writes spec keynotes.",
    src: "/plan-architect.png",
    alt: "Job 4 in the architect view.",
  },
  homeowner: {
    name: "Homeowner",
    line: "Selects and purchases.",
    src: "/plan-homeowner.png",
    alt: "Job 4 in the homeowner view, with Kitchen selected.",
  },
} as const;

const roleIds = Object.keys(roles) as RoleId[];

export function SiteShell({
  initial = "cover",
  initialRole = "builder",
}: {
  initial?: SiteTab;
  initialRole?: RoleId;
}) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<SiteTab>(initial);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const apply = () => {
      document.documentElement.style.overflow = query.matches ? "hidden" : "";
    };
    apply();
    query.addEventListener("change", apply);
    return () => {
      query.removeEventListener("change", apply);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-black md:h-dvh md:overflow-hidden">
      <header className="sticky top-0 z-30 flex h-12 shrink-0 items-stretch border-b border-white/15 bg-black">
        <nav
          aria-label="Sections"
          className="flex min-w-0 flex-1 items-stretch overflow-x-auto px-2 sm:px-4"
        >
          {tabs.map((item) => {
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => setTab(item.id)}
                className={`shrink-0 border-b px-3 text-sm font-light tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  on
                    ? "border-signal text-signal"
                    : "border-transparent text-neutral-500 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="flex shrink-0 flex-col items-end justify-center gap-1 pr-4 sm:flex-row sm:items-center sm:gap-5 sm:pr-6">
          <a
            href={EARLY_ACCESS_HREF}
            className="order-2 text-[0.68rem] font-light leading-none text-neutral-400 underline decoration-white/30 underline-offset-2 hover:text-white hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:order-1 sm:text-sm sm:leading-normal sm:underline-offset-[7px]"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={EARLY_ACCESS_HREF}
            className="order-1 text-sm font-light leading-none text-signal underline decoration-signal/40 underline-offset-2 hover:decoration-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:order-2 sm:leading-normal sm:underline-offset-[7px]"
          >
            Request Access
          </a>
        </div>
      </header>

      <main id="content" className="min-h-0 flex-1 overflow-y-auto md:overflow-hidden">
        <motion.div
          key={tab}
          className="h-full min-h-0 md:overflow-hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.55, ease }}
        >
          {tab === "cover" ? <Cover /> : null}
          {tab === "overview" ? <Overview /> : null}
          {tab === "product" ? <Product initialRole={initialRole} /> : null}
          {tab === "network" ? <Network /> : null}
        </motion.div>
      </main>
    </div>
  );
}

function Cover() {
  return (
    <section className="flex h-full min-h-[calc(100dvh-3rem)] flex-col bg-black md:max-h-full md:min-h-0 md:overflow-hidden">
      <div className="hero-mark shrink-0 px-3 pt-3 sm:px-5 sm:pt-4">
        <Wordmark />
      </div>
      <div className="relative mt-4 min-h-0 flex-1 sm:mt-2">
        <div className="hero-drift relative h-[62vh] min-h-[320px] sm:absolute sm:inset-0 sm:h-auto sm:min-h-0">
          <Portrait
            src="/hero-builder.png"
            alt="A builder, lit from one side."
            priority
            className="object-[62%_40%] sm:object-[80%_center]"
          />
          <div className="absolute inset-x-0 bottom-5 z-10 grid grid-cols-[1fr_auto_1fr] items-baseline sm:bottom-8">
            <span aria-hidden="true" />
            <p className="text-center text-xl font-light leading-snug text-white sm:text-3xl">
              We track items, not tasks.
            </p>
            <p className="justify-self-end pr-5 text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-300 sm:pr-10">
              Builder
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview() {
  const reduce = useReducedMotion();
  const rolesHelp = [
    {
      label: "Builders",
      highlight: false,
      line: "Field-ready specs, install order, and rough-in clearances before crews mobilize.",
    },
    {
      label: "Architects",
      highlight: false,
      line: "Live specs tied to real lead times, fewer RFIs, and zero silent substitutions.",
    },
    {
      label: "Homeowners",
      highlight: false,
      line: "Real-time visibility into approvals, purchases, and delivery dates on every item.",
    },
    {
      label: "Vendors",
      highlight: true,
      line: "Clean, verified orders with exact job context and fewer returns or backorder surprises.",
    },
  ];
  const figures = [
    { value: "400 to 500", line: "tracked items" },
    { value: "5% to 8%", line: "estimated save" },
    { value: "$150K to $240K", line: "saved" },
    { value: "4 to 8 weeks", line: "of schedule" },
  ];

  return (
    <section className="flex h-full min-h-[calc(100dvh-3rem)] flex-col justify-center px-6 py-8 sm:px-10 md:min-h-0 md:px-12 md:py-0">
      <h1 className="max-w-3xl text-3xl font-light tracking-tight text-white md:text-4xl">
        The job, as a list of items.
      </h1>
      <p className="mt-3 max-w-2xl text-sm font-light leading-snug text-neutral-300 md:text-base">
        One item list across Builders, Architects, Homeowners, and Vendors.
      </p>
      <div className="mt-6 max-w-6xl">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
          Item Intelligence
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
          {rolesHelp.map((item, index) => (
            <li key={item.label}>
              <motion.span
                aria-hidden="true"
                className={`block h-px origin-left ${item.highlight ? "bg-signal" : "bg-white/20"}`}
                initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.85,
                  delay: reduce ? 0 : index * 0.08,
                  ease,
                }}
              />
              <p
                className={`pt-3 text-sm font-light ${item.highlight ? "text-signal" : "text-white"}`}
              >
                {item.label}
              </p>
              <p className="mt-2 text-xs font-light leading-snug text-neutral-400">
                {item.line}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm font-light leading-snug text-neutral-300">
          Every verified item feeds the next trade, next room, and next job.
          Schedules tighten, rework drops, and the entire network gets smarter
          with every build.
        </p>
        <p className="mt-5 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-neutral-500">
          Illustrative $3M build example
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {figures.map((figure, index) => (
            <li key={figure.value}>
              <motion.span
                aria-hidden="true"
                className="block h-px origin-left bg-white/20"
                initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.85,
                  delay: reduce ? 0 : 0.2 + index * 0.08,
                  ease,
                }}
              />
              <p className="pt-2 text-sm font-light text-white">{figure.value}</p>
              <p className="mt-1 text-xs font-light text-neutral-500">{figure.line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Product({ initialRole = "builder" }: { initialRole?: RoleId }) {
  const reduce = useReducedMotion();
  const [roleId, setRoleId] = useState<RoleId>(initialRole);
  const role = roles[roleId];

  return (
    <section className="grid h-full min-h-[calc(100dvh-3rem)] md:min-h-0 md:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)]">
      <div className="flex flex-col justify-center px-6 py-8 sm:px-10 md:py-0">
        <div role="tablist" aria-label="Roles" className="flex flex-col items-start">
          {roleIds.map((id) => {
            const on = roleId === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setRoleId(id)}
                className={`border-b py-2 text-left text-2xl font-light tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-3xl ${
                  on
                    ? "border-signal text-signal"
                    : "border-transparent text-neutral-500 hover:text-white"
                }`}
              >
                {roles[id].name}
              </button>
            );
          })}
        </div>
        <p className="mt-6 max-w-[16rem] text-base font-light leading-snug text-neutral-300 sm:text-lg">
          {role.line}
        </p>
      </div>
      <div className="relative min-h-[46vh] border-t border-white/15 bg-black md:min-h-0 md:border-t-0 md:border-l">
        <motion.div
          key={role.src}
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.45, ease }}
        >
          <Image
            src={role.src}
            alt={role.alt}
            fill
            priority
            className="object-contain object-center p-3 sm:p-6"
            sizes="(min-width: 768px) 72vw, 100vw"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Network() {
  const reduce = useReducedMotion();
  const points = ["Trade apps", "Vendors", "One list"];

  return (
    <section className="flex h-full min-h-[calc(100dvh-3rem)] flex-col justify-center px-6 py-10 sm:px-12 md:min-h-0 md:px-16 md:py-0">
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
        Network
      </p>
      <h1 className="mt-4 max-w-3xl text-3xl font-light tracking-tight text-white sm:text-5xl">
        One item network.
      </h1>
      <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
        Free trade apps and vendors plug into one item network.
      </p>
      <ul className="mt-10 grid max-w-xl grid-cols-3 gap-6">
        {points.map((point, index) => (
          <li key={point}>
            <motion.span
              aria-hidden="true"
              className="block h-px origin-left bg-white/20"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce ? 0 : 0.85,
                delay: reduce ? 0 : index * 0.08,
                ease,
              }}
            />
            <p className="pt-3 text-sm font-light text-white">{point}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
