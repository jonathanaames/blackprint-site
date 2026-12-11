import Image from "next/image";

type PortraitProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  /** Slight red on the cover builder. Other portraits stay neutral. */
  warm?: boolean;
};

const WARMTH_STOPS = 256;
const WARMTH_CUTOFF = 200;

/** Per-channel curve matched to the approved cover. Highlights stay neutral. */
function warmthTable(scale: number) {
  return Array.from({ length: WARMTH_STOPS }, (_, level) => {
    const channel = level / (WARMTH_STOPS - 1);
    const warmed = level >= WARMTH_CUTOFF ? channel : channel * scale;
    return warmed.toFixed(5);
  }).join(" ");
}

const WARMTH_RED = warmthTable(1.055);
const WARMTH_GREEN = warmthTable(0.865);
const WARMTH_BLUE = warmthTable(0.845);

export function CoverWarmth() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <filter id="cover-warmth" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="table" tableValues={WARMTH_RED} />
          <feFuncG type="table" tableValues={WARMTH_GREEN} />
          <feFuncB type="table" tableValues={WARMTH_BLUE} />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

export function Portrait({
  src,
  alt,
  priority = false,
  className = "object-[70%_center]",
  warm = false,
}: PortraitProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={warm ? { filter: "url(#cover-warmth)" } : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${className}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,rgba(0,0,0,0)_16%,rgba(0,0,0,0)_82%,#000_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(to_right,#000_0%,rgba(0,0,0,0.72)_26%,rgba(0,0,0,0.18)_50%,rgba(0,0,0,0)_68%)] sm:block"
      />
    </div>
  );
}
