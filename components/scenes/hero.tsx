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

const versionedName = site.name.match(/^(.*) (\d+(?:\.\d+)+)$/);
const photo = site.photos.find((p) => p.slug === "hall") ?? site.photos[0];
const heroCaption = "Hackers gather in the hall at a past LG Hacks.";

function Intro() {
  const signUp = site.registrationUrl ?? site.links.discord;
  return (
    <div className="hero-intro frame flex flex-col items-center text-center">
      {/* Like a product page: the headline is simply the name. */}
      <h1 aria-label={site.name} className="text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.95] font-semibold tracking-[-0.055em]">
        {versionedName ? (
          <>{versionedName[1]} <em>{versionedName[2]}</em></>
        ) : site.name}
      </h1>
      <p className="hero-deck sub mt-6 max-w-[34ch] text-paper/70">
        A free, one-day hackathon for Bay Area high schoolers.{" "}
        {site.date && site.location
          ? `${site.date}, ${site.location}.`
          : "Date and place coming soon."}
      </p>
      <div className="hero-actions mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <a href={signUp} className="hero-signup pill pill-light">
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
  const startBottom = useMotionValue(5);
  useEffect(() => {
    const el = introRef.current;
    if (!el) return;
    const measure = () => {
      const bottom = el.offsetTop + el.offsetHeight + 40;
      const viewportHeight = window.innerHeight;
      const topPercent = Math.min(72, (bottom / viewportHeight) * 100);
      startTop.set(topPercent);
      // Keep the opening frame close to the photo's proportions on tall screens.
      const openingWidth = window.innerWidth * 0.86;
      const openingHeight = openingWidth * (photo.height / photo.width) + 32;
      startBottom.set(Math.max(5, 100 - topPercent - (openingHeight / viewportHeight) * 100));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [motionOk, startBottom, startTop]);
  const top = useTransform(
    [p, startTop],
    ([v, s]: number[]) => s * (1 - Math.min(v / 0.7, 1)),
  );
  const side = useScrub(p, [0, 0.7], [7, 0]);
  const bottom = useTransform(
    [p, startBottom],
    ([progress, inset]: number[]) => inset * (1 - Math.min(progress / 0.7, 1)),
  );
  const radius = useScrub(p, [0, 0.7], [2, 0]);
  const captionOpacity = useScrub(p, [0, 0.35], [1, 0]);
  const shadeOpacity = useScrub(p, [0.35, 0.7], [0, 1]);
  const topInset = useMotionTemplate`${top}%`;
  const sideInset = useMotionTemplate`${side}%`;
  const bottomInset = useMotionTemplate`${bottom}%`;
  const imageScale = useScrub(p, [0, 0.7], [1.02, 1]);

  // The words step back as the photo takes over.
  const introOpacity = useScrub(p, [0, 0.3], [1, 0]);
  const introY = useScrub(p, [0, 0.3], [0, -60]);
  const introScale = useScrub(p, [0, 0.3], [1, 0.94]);

  if (!motionOk) {
    return (
      <section id="top" ref={ref} className="bg-night pt-28 pb-24 text-paper md:pt-36">
        <Intro />
        <div className="frame mt-14">
          <div className="hero-static-photo relative aspect-[16/9] overflow-hidden rounded-[28px] bg-paper/5">
            <Image
              src={`/photos/${photo.slug}-1600.webp`}
              alt={photo.alt}
              fill
              sizes="(min-width: 1088px) 1040px, 100vw"
              className="object-cover"
              preload
            />
          </div>
          <p className="field-caption mt-2">{heroCaption}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} className="relative h-[220vh] bg-night text-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          className="absolute inset-0 overflow-hidden bg-night"
          style={{ top: topInset, right: sideInset, bottom: bottomInset, left: sideInset, borderRadius: radius }}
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
          <motion.div
            className="hero-photo-shade absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent"
            style={{ opacity: shadeOpacity }}
          />
          <motion.p className="field-caption field-hero-caption" style={{ opacity: captionOpacity }}>
            {heroCaption}
          </motion.p>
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
