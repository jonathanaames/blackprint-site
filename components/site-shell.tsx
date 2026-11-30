"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EarlyAccessLink } from "@/components/early-access";

export type SiteTab = "overview" | "sequence" | "roles" | "network";

const tabs: { id: SiteTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "sequence", label: "Sequence" },
  { id: "roles", label: "Roles" },
  { id: "network", label: "Network" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const markClass =
  "inline-block shrink-0 font-sans text-[0.7rem] font-light leading-none tracking-[1em] text-[#c6c6c6] mr-[-1em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function SiteShell({ initial = "overview" }: { initial?: SiteTab }) {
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
      <header className="sticky top-0 z-20 border-b border-white/15 bg-black">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 md:h-14 md:py-0">
          <Link href="/" className={markClass} aria-label="Blackprint">
            BLACKPRINT
          </Link>
          <EarlyAccessLink className="shrink-0 text-sm" />
        </div>
        <nav
          aria-label="Sections"
          className="flex gap-1 overflow-x-auto px-3 pb-0 sm:px-5"
        >
          {tabs.map((item) => {
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => setTab(item.id)}
                className={`shrink-0 border-b px-3 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  on
                    ? "border-[#E8A317] text-[#E8A317]"
                    : "border-transparent text-neutral-500 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main id="content" className="min-h-0 flex-1 overflow-y-auto md:overflow-hidden">
        <motion.div
          key={tab}
          className="h-full min-h-0"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.65, ease }}
        >
          {tab === "overview" ? <Overview /> : null}
          {tab === "sequence" ? <Sequence /> : null}
          {tab === "roles" ? <Roles /> : null}
          {tab === "network" ? <Network /> : null}
        </motion.div>
      </main>
    </div>
  );
}

function Rule() {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="block h-px origin-left bg-white/20"
      initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: reduce ? 0 : 0.85, ease }}
    />
  );
}

function Overview() {
  return (
    <div className="grid h-full min-h-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col justify-center px-5 py-8 sm:px-8 md:py-6">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
          The list
        </p>
        <h1 className="mt-4 max-w-md text-3xl font-light leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          The job, as a list of items.
        </h1>
        <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
          Blackprint tracks items, not tasks. Every item has a spec, a vendor,
          constraints, and a status. It lives in a Room inside, or a Space
          outside.
        </p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <EarlyAccessLink tone="signal" />
          <Link
            href="/vendors"
            className="text-white underline decoration-white/40 underline-offset-[7px] hover:decoration-white"
          >
            For vendors
          </Link>
        </div>
      </div>
      <div className="relative min-h-[42vh] md:min-h-0">
        <Image
          src="/hero-builder.png"
          alt="A builder, lit from one side."
          fill
          priority
          className="object-cover object-[68%_center]"
          sizes="(min-width: 768px) 55vw, 100vw"
        />
      </div>
    </div>
  );
}

function Sequence() {
  const phases = [
    { name: "Dark", line: "Before the walls close." },
    { name: "Rough", line: "The systems go in." },
    { name: "Finish", line: "The last items, in order." },
  ];
  return (
    <div className="grid h-full min-h-0 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="flex flex-col justify-center px-5 py-8 sm:px-8 md:py-6">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
          Sequence
        </p>
        <h2 className="mt-4 max-w-md text-3xl font-light leading-tight tracking-tight sm:text-4xl">
          Items, not tasks.
        </h2>
        <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
          Orders stack items in install sequence. A Room is inside. A Space is
          outside.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3 md:max-w-lg">
          {phases.map((phase) => (
            <li key={phase.name}>
              <Rule />
              <p className="pt-3 text-lg font-light">{phase.name}</p>
              <p className="mt-1 text-xs font-light leading-relaxed text-neutral-400">
                {phase.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative min-h-[36vh] border-t border-white/15 md:min-h-0 md:border-t-0 md:border-l">
        <Image
          src="/plan-homeowner.png"
          alt="4631 Paradise in the homeowner view, with Kitchen selected."
          fill
          className="object-cover object-left-top"
          sizes="(min-width: 768px) 58vw, 100vw"
        />
      </div>
    </div>
  );
}

const roles = [
  {
    name: "Builder",
    line: "Sees install order by status. A release is ready when the room's items are ready.",
    src: "/plan-builder.png",
    alt: "4631 Paradise in the builder view.",
  },
  {
    name: "Architect",
    line: "Writes spec keynotes. Changes stay on the item.",
    src: "/plan-architect.png",
    alt: "4631 Paradise in the architect view.",
  },
  {
    name: "Homeowner",
    line: "Selects and purchases.",
    src: "/plan-homeowner.png",
    alt: "4631 Paradise in the homeowner view, with Kitchen selected.",
  },
] as const;

function Roles() {
  return (
    <div className="grid h-full min-h-0 gap-0 md:grid-cols-3">
      {roles.map((role) => (
        <article
          key={role.name}
          className="flex min-h-0 flex-col border-b border-white/15 px-5 py-6 last:border-b-0 sm:px-6 md:border-b-0 md:border-r md:py-5 md:last:border-r-0"
        >
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
            Role
          </p>
          <h2 className="mt-2 text-2xl font-light tracking-tight sm:text-3xl">
            {role.name}
          </h2>
          <p className="mt-2 text-sm font-light text-neutral-300">{role.line}</p>
          <div className="relative mt-4 min-h-[28vh] flex-1 overflow-hidden border border-white/15">
            <Image
              src={role.src}
              alt={role.alt}
              fill
              className="object-cover object-left-top"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </div>
        </article>
      ))}
    </div>
  );
}

function Network() {
  return (
    <div className="grid h-full min-h-0 content-center gap-8 px-5 py-8 sm:px-8 md:grid-cols-3 md:gap-6 md:py-6">
      <article>
        <Rule />
        <h2 className="mt-4 text-2xl font-light tracking-tight">For vendors.</h2>
        <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300">
          Online vendors connect to the same items. Plumbing fixtures, light
          fixtures, cabinet hardware, and similar. Theme the vendor app from
          the vendor&apos;s website. It learns from each job. Each item keeps
          its spec, vendor, constraints, and status.
        </p>
        <p className="mt-4 text-sm">
          <Link
            href="/vendors"
            className="underline decoration-white/40 underline-offset-[7px] hover:decoration-white"
          >
            For vendors
          </Link>
        </p>
      </article>
      <article>
        <Rule />
        <h2 className="mt-4 text-2xl font-light tracking-tight">For builders.</h2>
        <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300">
          Work from one list of items in install order. Room-ready releases.
          Orders and deliveries are tracked per item. A release is ready for
          the room when the items in it are ready.
        </p>
        <p className="mt-4 text-sm">
          <Link
            href="/builders"
            className="underline decoration-white/40 underline-offset-[7px] hover:decoration-white"
          >
            For builders
          </Link>
        </p>
      </article>
      <article>
        <Rule />
        <h2 className="mt-4 text-2xl font-light tracking-tight">Agents.</h2>
        <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300">
          One list. People and agents work from the same items. Blackprint
          works as a plug-in inside AI assistants. An agent reads the item
          list and answers in each role&apos;s view. It can draft orders, flag
          ship date changes, and follow homeowner decisions. Nothing goes out
          without a person&apos;s yes. Free trade apps plug in as trade views.
        </p>
        <p className="mt-4 text-sm">
          <Link
            href="/agents"
            className="underline decoration-white/40 underline-offset-[7px] hover:decoration-white"
          >
            Agents
          </Link>
        </p>
      </article>
    </div>
  );
}
