import Image from "next/image";

type PortraitProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export function Portrait({
  src,
  alt,
  priority = false,
  className = "object-[70%_center]",
}: PortraitProps) {
  return (
    <div className="pointer-events-none absolute inset-0">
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
