import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Photo } from "@/content/site";

type HalftoneProps = {
  photo: Photo;
  /** Which pre-sized file to load. 800 for small uses, 1600 for large. */
  size?: 800 | 1600;
  /** Screen cell size in px. Bigger numbers give coarser dots. */
  dot?: number;
  /** Print the dots on an orange plate instead of bare paper. */
  plate?: "paper" | "orange";
  /** Show the original colour photo on hover and keyboard focus. */
  reveal?: boolean;
  /** Load eagerly (for the photo at the top of the page). */
  priority?: boolean;
  className?: string;
};

/**
 * A photo printed in blue ink with a halftone dot texture. The effect
 * is CSS only (see `.halftone` in app/globals.css), so it stays sharp
 * at any size.
 */
export function Halftone({
  photo,
  size = 800,
  dot = 7,
  plate = "paper",
  reveal = false,
  priority = false,
  className,
}: HalftoneProps) {
  const src = `/photos/${photo.slug}-${size}.webp`;
  const loading = priority ? "eager" : "lazy";

  return (
    <div
      className={cn("halftone", className)}
      data-plate={plate}
      style={{ "--dot": `${dot}px` } as CSSProperties}
    >
      {/* Smooth copy underneath, so the picture stays readable. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="halftone-tone"
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        decoding="async"
      />
      <div className="halftone-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={photo.alt} loading={loading} decoding="async" />
      </div>
      {reveal && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="halftone-original"
          src={src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
