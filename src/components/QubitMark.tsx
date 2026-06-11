/**
 * The NoisyQubits glyph: a noisy line resolving into a clean sine.
 * Matches the favicon wave; stroke uses currentColor so it inherits.
 */
export default function QubitMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2 10 q4 -9 8 0 t8 0 t8 0"
        stroke="var(--cobalt)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="2" cy="10" r="1.4" fill="currentColor" opacity="0.5" />
      <circle cx="30" cy="10" r="1.4" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
