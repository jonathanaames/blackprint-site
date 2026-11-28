import { EARLY_ACCESS_HREF } from "@/lib/site";

type EarlyAccessLinkProps = {
  tone?: "signal" | "quiet";
  className?: string;
};

export function EarlyAccessLink({
  tone = "quiet",
  className = "",
}: EarlyAccessLinkProps) {
  const toneClass = tone === "signal" ? "text-signal" : "text-white";

  return (
    // TODO: replace hello@blackprint.example with the real early-access inbox.
    <a
      href={EARLY_ACCESS_HREF}
      className={`inline-block underline decoration-current/40 underline-offset-[7px] transition-colors hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${toneClass} ${className}`}
    >
      Request early access
    </a>
  );
}
