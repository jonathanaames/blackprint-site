export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[0.68rem] font-medium uppercase tracking-[0.32em] text-neutral-500">
      {children}
    </p>
  );
}

export const headlineClass =
  "max-w-3xl text-[1.75rem] font-light leading-[1.15] tracking-tight text-white sm:text-4xl md:text-[3.15rem]";
