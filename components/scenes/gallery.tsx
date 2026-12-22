"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { useScrub } from "@/hooks/use-scrub";
import { site } from "@/content/site";

// Four big photos that don't appear anywhere else on the page.
const picks = ["red-hoodie", "can-tower", "two-laptops", "window-table"];
const photos = picks
  .map((slug) => site.photos.find((p) => p.slug === slug))
  .filter((p) => p !== undefined);

const captions: Record<string, string> = {
  "red-hoodie": "Build time at LG Hacks.",
  "can-tower": "A team makes a tower out of the day’s soda cans.",
  "two-laptops": "Two hackers work side by side.",
  "window-table": "A team makes a window table its workspace.",
};

function Strip() {
  return (
    <ul className="flex gap-4 md:gap-6">
      {photos.map((p) => (
        <li
          key={p.slug}
          className="relative h-[min(64svh,38rem)] shrink-0 overflow-hidden rounded-[22px] bg-paper/5 max-md:h-[52svh]"
          style={{ aspectRatio: `${p.width} / ${p.height}` }}
        >
          <figure className="contents">
            <Image
              src={`/photos/${p.slug}-1600.webp`}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 60vw, 90vw"
              className="object-cover"
            />
            <figcaption className="field-caption field-gallery-caption">
              {captions[p.slug]}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

const heading = <h2 className="display-md">The room, mid-build.</h2>;
const pad = "px-6 md:px-[max(1.5rem,calc((100vw-65rem)/2))]";

export function GalleryScene() {
  const motionOk = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // How far the strip travels: its width minus the screen's.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () =>
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [motionOk]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useScrub(scrollYProgress, [0.08, 0.92], [0, -distance]);

  if (!motionOk) {
    return (
      <section ref={ref} className="scene-gallery bg-night py-24 text-paper md:py-32">
        <div className="frame">{heading}</div>
        <div className={`mt-10 overflow-x-auto pb-4 ${pad}`}>
          <Strip />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="scene-gallery relative bg-night text-paper"
      // As tall as the strip is wide, so scrolling down moves it 1:1.
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="frame">{heading}</div>
        <motion.div ref={track} className={`mt-10 w-max ${pad}`} style={{ x }}>
          <Strip />
        </motion.div>
      </div>
    </section>
  );
}
