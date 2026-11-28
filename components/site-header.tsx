import Link from "next/link";
import { EarlyAccessLink } from "@/components/early-access";

type SiteHeaderProps = {
  current?: "vendors" | "agents";
};

const linkClass =
  "underline decoration-transparent underline-offset-[7px] transition-colors hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function SiteHeader({ current }: SiteHeaderProps) {
  return (
    <header className="flex flex-col gap-6 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-8">
      <Link
        href="/"
        className="font-display text-[1.7rem] leading-none tracking-[-0.03em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-4xl"
      >
        BLACKPRINT
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <Link
          href="/vendors"
          aria-current={current === "vendors" ? "page" : undefined}
          className={`${linkClass} ${current === "vendors" ? "decoration-current" : ""}`}
        >
          Vendors
        </Link>
        <Link
          href="/agents"
          aria-current={current === "agents" ? "page" : undefined}
          className={`${linkClass} ${current === "agents" ? "decoration-current" : ""}`}
        >
          Agents
        </Link>
        <EarlyAccessLink />
      </nav>
    </header>
  );
}
