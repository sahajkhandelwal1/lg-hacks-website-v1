"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { useScrub } from "@/hooks/use-scrub";
import { site } from "@/content/site";

const photo = site.photos.find((p) => p.slug === "cafeteria") ?? site.photos[0];

function Intro() {
  const signUp = site.registrationUrl ?? site.links.discord;
  return (
    <div className="frame flex flex-col items-center text-center">
      {/* Like a product page: the headline is simply the name. */}
      <h1 className="text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
        {site.name}
      </h1>
      <p className="sub mt-6 max-w-[34ch] text-paper/70">
        A free, one-day hackathon for Bay Area high schoolers.{" "}
        {site.date && site.location
          ? `${site.date}, ${site.location}.`
          : "Date and place coming soon."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <a href={signUp} className="pill pill-light">
          {site.registrationUrl ? "Register" : "Join the Discord"}
        </a>
        <a href="#details" className="textlink text-sky">
          See the details
        </a>
      </div>
    </div>
  );
}

export function HeroScene() {
  const motionOk = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // The photo starts as a card just under the words (measured, so it never
  // collides with them on short screens) and opens to full screen.
  const introRef = useRef<HTMLDivElement>(null);
  const startTop = useMotionValue(58);
  useEffect(() => {
    const el = introRef.current;
    if (!el) return;
    const measure = () => {
      const bottom = el.offsetTop + el.offsetHeight + 40;
      startTop.set(Math.min(72, (bottom / window.innerHeight) * 100));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [motionOk, startTop]);
  const top = useTransform(
    [p, startTop],
    ([v, s]: number[]) => s * (1 - Math.min(v / 0.7, 1)),
  );
  const side = useScrub(p, [0, 0.7], [7, 0]);
  const bottom = useScrub(p, [0, 0.7], [5, 0]);
  const radius = useScrub(p, [0, 0.7], [28, 0]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% ${bottom}% ${side}% round ${radius}px)`;
  const imageScale = useScrub(p, [0, 0.7], [1.12, 1]);

  // The words step back as the photo takes over.
  const introOpacity = useScrub(p, [0, 0.3], [1, 0]);
  const introY = useScrub(p, [0, 0.3], [0, -60]);
  const introScale = useScrub(p, [0, 0.3], [1, 0.94]);

  if (!motionOk) {
    return (
      <section id="top" ref={ref} data-nav="dark" className="bg-night pt-28 pb-24 text-paper md:pt-36">
        <Intro />
        <div className="frame mt-14">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] bg-paper/5">
            <Image
              src={`/photos/${photo.slug}-1600.webp`}
              alt={photo.alt}
              fill
              sizes="(min-width: 1088px) 1040px, 100vw"
              className="object-cover"
              preload
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} data-nav="dark" className="relative h-[220vh] bg-night text-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-night"
          style={{ clipPath, willChange: "clip-path" }}
        >
          <motion.div className="absolute inset-0" style={{ scale: imageScale }}>
            <Image
              src={`/photos/${photo.slug}-1600.webp`}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="object-cover"
              preload
            />
          </motion.div>
          {/* Lets the photo's bottom edge settle into the dark scene below. */}
          <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          ref={introRef}
          className="relative pt-[12vh] md:pt-[11vh]"
          style={{ opacity: introOpacity, y: introY, scale: introScale }}
        >
          <Intro />
        </motion.div>
      </div>
    </section>
  );
}
