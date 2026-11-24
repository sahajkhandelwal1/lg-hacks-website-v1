import { cn } from "@/lib/utils";

// Geometry shared by the mark: a hexagon shell cut into six facets,
// with a head and four legs poking out like a five-point star.
const CENTER = 32;
const SHELL_RADIUS = 17;
const LIMB_REACH = 26;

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
  /** Colour of the limbs and dark shell facets. */
  ink?: string;
  /** Colour of the light shell facets. */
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
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {SHELL_ANGLES.map((angle, i) => (
        <polygon
          key={angle}
          points={`${CENTER},${CENTER} ${point(angle, SHELL_RADIUS)} ${point(
            SHELL_ANGLES[(i + 1) % 6],
            SHELL_RADIUS,
          )}`}
          fill={i % 2 === 0 ? accent : ink}
          stroke={accent}
          strokeWidth="0.75"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
