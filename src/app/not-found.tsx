import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
        Signal lost
      </p>
      <h1 className="mt-6 font-serif text-[clamp(3rem,10vw,7rem)] font-medium leading-none tracking-[-0.02em] text-ink">
        4<span className="italic text-cobalt">0</span>4
      </h1>
      <p className="mt-6 max-w-sm font-sans text-ink-muted">
        This coordinate isn&apos;t on the map. The page drifted out of range.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-cobalt hover:text-white"
      >
        Back to signal
      </Link>
    </main>
  );
}
