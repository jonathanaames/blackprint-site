"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

const panels = [
  {
    kicker: "Builder",
    title: "Builder",
    line: "Sees install order by status.",
    src: "/plan-builder.png",
    alt: "4631 Paradise in the builder view.",
    width: 2880,
    height: 1800,
  },
  {
    kicker: "Architect",
    title: "Architect",
    line: "Writes spec keynotes.",
    src: "/plan-architect.png",
    alt: "4631 Paradise in the architect view.",
    width: 2880,
    height: 1800,
  },
  {
    kicker: "Homeowner",
    title: "Homeowner",
    line: "Selects and purchases.",
    src: "/plan-homeowner.png",
    alt: "4631 Paradise in the homeowner view, with Kitchen selected.",
    width: 2880,
    height: 1800,
  },
  {
    kicker: "Phase",
    title: "Dark",
    line: "Before the walls close.",
  },
  {
    kicker: "Phase",
    title: "Rough",
    line: "The systems go in.",
  },
  {
    kicker: "Phase",
    title: "Finish",
    line: "The last items, in order.",
  },
] as const;

function Panel({
  panel,
}: {
  panel: (typeof panels)[number];
}) {
  return (
    <article className="role-panel flex h-full shrink-0 flex-col border-l border-white/15 px-6 py-8 first:border-l-0 sm:px-10">
      <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
        {panel.kicker}
      </p>
      <h3 className="mt-4 text-3xl font-light tracking-tight sm:text-5xl">{panel.title}</h3>
      <p className="mt-4 max-w-sm text-base font-light leading-relaxed text-neutral-300 sm:text-lg">
        {panel.line}
      </p>
      {"src" in panel ? (
        <div className="mt-8 min-h-0 flex-1 overflow-hidden border border-white/15">
          <Image
            src={panel.src}
            alt={panel.alt}
            width={panel.width}
            height={panel.height}
            className="h-full w-full object-cover object-left-top"
            sizes="80vw"
          />
        </div>
      ) : (
        <div className="mt-10 h-px w-16 bg-white/40" />
      )}
    </article>
  );
}

export function RoleStrip() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [swipe, setSwipe] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const frame = track?.parentElement;
      if (!track || !frame) return;
      setDistance(Math.max(0, track.scrollWidth - frame.clientWidth));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="role-pin"
      style={reduce ? undefined : { height: `calc(100svh + ${distance}px)` }}
      aria-label="Roles"
    >
      <div className="role-sticky sticky top-0 flex h-svh flex-col overflow-hidden">
        <motion.div
          ref={trackRef}
          className="role-track hidden min-h-0 flex-1 md:flex"
          style={reduce ? undefined : { x }}
        >
          {panels.map((panel) => (
            <Panel key={panel.title} panel={panel} />
          ))}
        </motion.div>

        <div
          ref={swipeRef}
          className="role-swipe flex snap-x snap-mandatory overflow-x-auto md:hidden"
          onScroll={(event) => {
            const el = event.currentTarget;
            const max = el.scrollWidth - el.clientWidth;
            setSwipe(max > 0 ? el.scrollLeft / max : 0);
          }}
        >
          {panels.map((panel) => (
            <div key={panel.title} className="h-[78svh] w-[86vw] shrink-0 snap-start">
              <Panel panel={panel} />
            </div>
          ))}
        </div>

        <div className="role-progress relative h-px bg-white/15" aria-hidden="true">
          <motion.span
            className="absolute inset-y-0 left-0 hidden w-full origin-left bg-white/80 md:block"
            style={{ scaleX: reduce ? 1 : scaleX }}
          />
          <span
            className="absolute inset-y-0 left-0 bg-white/80 md:hidden"
            style={{ width: `${Math.round(swipe * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
