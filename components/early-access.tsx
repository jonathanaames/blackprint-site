import { EARLY_ACCESS_HREF } from "@/lib/site";

type EarlyAccessLinkProps = {
  tone?: "signal" | "quiet";
  className?: string;
};

export function EarlyAccessLink({ className = "" }: EarlyAccessLinkProps) {
  return (
    <a
      href={EARLY_ACCESS_HREF}
      className={`inline-flex items-center justify-center rounded-full bg-signal px-3 py-1.5 text-[13px] font-medium leading-none text-black transition hover:-translate-y-px hover:bg-[#f2b83a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:py-3 sm:text-sm ${className}`}
    >
      Request access
    </a>
  );
}
