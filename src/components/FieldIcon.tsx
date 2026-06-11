export type FieldIconName = "ai" | "quantum" | "systems" | "oss";

/**
 * Minimal line icons for the Exploring index, drawn with single strokes so
 * DrawSVG can trace them in on scroll. All strokes inherit currentColor.
 */
export default function FieldIcon({
  name,
  className = "",
}: {
  name: FieldIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {name === "ai" && (
        <>
          <circle className="fi-draw" cx="7" cy="16" r="2.6" />
          <circle className="fi-draw" cx="22" cy="7" r="2.6" />
          <circle className="fi-draw" cx="24" cy="24" r="2.6" />
          <path className="fi-draw" d="M9.3 14.6 L19.8 8.3" />
          <path className="fi-draw" d="M9.5 17.2 L21.6 22.9" />
          <path className="fi-draw" d="M22.6 9.6 L23.6 21.4" />
        </>
      )}
      {name === "quantum" && (
        <>
          <circle className="fi-draw" cx="16" cy="16" r="10" />
          <ellipse className="fi-draw" cx="16" cy="16" rx="10" ry="3.6" />
          <circle cx="16" cy="6" r="1.6" fill="currentColor" stroke="none" />
        </>
      )}
      {name === "systems" && (
        <>
          <path className="fi-draw" d="M16 4 L28 10 L16 16 L4 10 Z" />
          <path className="fi-draw" d="M4 16 L16 22 L28 16" />
          <path className="fi-draw" d="M4 22 L16 28 L28 22" />
        </>
      )}
      {name === "oss" && (
        <>
          <circle className="fi-draw" cx="9" cy="7" r="3" />
          <circle className="fi-draw" cx="9" cy="25" r="3" />
          <circle className="fi-draw" cx="24" cy="11" r="3" />
          <path className="fi-draw" d="M9 10 L9 22" />
          <path className="fi-draw" d="M24 14 q0 7 -12 9" />
        </>
      )}
    </svg>
  );
}
