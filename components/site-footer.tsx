import Link from "next/link";
import { EarlyAccessLink } from "@/components/early-access";

const linkClass =
  "underline decoration-transparent underline-offset-[7px] hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 px-5 py-14 sm:px-8">
      <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-2xl leading-none tracking-[-0.03em]">
            BLACKPRINT
          </p>
          <p className="mt-4 text-sm font-light text-neutral-400">
            The job, as a list of items.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3 text-sm sm:items-end">
          <Link href="/vendors" className={linkClass}>
            For vendors
          </Link>
          <Link href="/agents" className={linkClass}>
            Agents
          </Link>
          <EarlyAccessLink />
        </nav>
      </div>
    </footer>
  );
}
