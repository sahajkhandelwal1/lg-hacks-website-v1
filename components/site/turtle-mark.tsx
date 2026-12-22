import type { SVGProps } from "react";

/**
 * The LG Hacks turtle between code braces, redrawn as a vector mark.
 * One-colour by default (it inherits the text colour). `colored` uses the
 * logo's own colours: white braces, cyan legs, a lime shell. Use that one on
 * a dark background, as in the original logo.
 */
export function TurtleMark({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  const braces = colored ? "#ffffff" : "currentColor";
  const legs = colored ? "var(--color-sky)" : "currentColor";
  const shell = colored ? "var(--color-leaf)" : "currentColor";

  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          stroke={braces}
          strokeWidth="3.5"
          d="M14 10c-4.5 0-5.5 2-5.5 6.5v8.5c0 3.5-1.5 5.8-4.5 7 3 1.2 4.5 3.5 4.5 7v8.5c0 4.5 1 6.5 5.5 6.5"
        />
        <path
          stroke={braces}
          strokeWidth="3.5"
          d="M50 10c4.5 0 5.5 2 5.5 6.5v8.5c0 3.5 1.5 5.8 4.5 7-3 1.2-4.5 3.5-4.5 7v8.5c0 4.5-1 6.5-5.5 6.5"
        />
        <path
          stroke={legs}
          strokeWidth="4.5"
          d="M32 16.5v-3M22 25.5l-4.5-2.6M42 25.5l4.5-2.6M23 41l-3.6 3.6M41 41l3.6 3.6"
        />
      </g>
      <path fill={shell} d="M32 19.5l11.3 6.5v13L32 45.5 20.7 39V26z" />
      {colored && (
        // The darker half of the shell's facets, as in the logo.
        <path
          fill="var(--color-leaf-deep)"
          d="M32 19.5l11.3 6.5L32 32.5zM32 32.5l11.3 6.5L32 45.5zM32 32.5L20.7 39V26z"
        />
      )}
    </svg>
  );
}
