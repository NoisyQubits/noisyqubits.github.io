/**
 * Editorial eyebrow: small-caps Figtree label with a cobalt signal dot.
 */
export default function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
      <span className="h-1 w-1 rounded-full bg-cobalt" />
      <span data-scramble>{children}</span>
    </span>
  );
}
