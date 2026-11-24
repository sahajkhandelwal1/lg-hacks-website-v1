import { cn } from "@/lib/utils";

// Geometry shared by the mark: a hexagon shell cut into six facets,
// with a head and four legs poking out like a five-point star.
const CENTER = 32;
const SHELL_RADIUS = 19;
const LIMB_REACH = 27;

const point = (angleDeg: number, radius: number) => {
  const a = (angleDeg * Math.PI) / 180;
  // Rounded so server and browser print identical markup.
  const x = Math.round((CENTER + radius * Math.cos(a)) * 100) / 100;
  const y = Math.round((CENTER - radius * Math.sin(a)) * 100) / 100;
  return `${x},${y}`;
};

const LIMB_ANGLES = [90, 18, 162, 234, 306];
const SHELL_ANGLES = [90, 30, -30, -90, -150, 150];

type TurtleMarkProps = {
  className?: string;
  /** Colour of the limbs and the lines on the shell. */
  ink?: string;
  /** Colour of the shell. */
  accent?: string;
};

/**
 * The LG Hacks turtle, redrawn in two inks from the original logo
 * (public/logo.png). Purely decorative; pair it with the site name.
 */
export function TurtleMark({
  className,
  ink = "var(--ink-blue)",
  accent = "var(--ink-orange)",
}: TurtleMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      {LIMB_ANGLES.map((angle) => (
        <polyline
          key={angle}
          points={`${CENTER},${CENTER} ${point(angle, LIMB_REACH)}`}
          stroke={ink}
          // The head (pointing up) is a little thicker than the legs.
          strokeWidth={angle === 90 ? 11 : 8}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {/* Shell: a solid hexagon, with a line to each corner for the facets. */}
      <polygon
        points={SHELL_ANGLES.map((angle) => point(angle, SHELL_RADIUS)).join(" ")}
        fill={accent}
        stroke={ink}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {SHELL_ANGLES.map((angle) => (
        <polyline
          key={angle}
          points={`${CENTER},${CENTER} ${point(angle, SHELL_RADIUS)}`}
          stroke={ink}
          strokeWidth="1.5"
          fill="none"
        />
      ))}
    </svg>
  );
}
