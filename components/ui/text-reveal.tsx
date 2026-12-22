"use client";

/*
  TextReveal, from Magic UI (MIT). https://magicui.design/docs/components/text-reveal

  Changes for LG Hacks: the sentence is read once by screen readers (the
  word-by-word copies are hidden from them), it uses the site's type and
  colours, the reveal finishes at 80% of the scroll so the full sentence holds
  for a beat, and with reduced motion it's just the sentence.
*/

import { Fragment, useRef, type ReactNode } from "react";
import { motion, MotionValue, useScroll } from "motion/react";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { useScrub } from "@/hooks/use-scrub";
import { cn } from "@/lib/utils";

export function TextReveal({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const words = children.split(" ");
  const textClass =
    "display-lg mx-auto max-w-[18ch] text-center md:max-w-[20ch]";

  if (!motionOk) {
    return (
      <div ref={sectionRef} className={cn("frame py-32 md:py-44", className)}>
        <p className={textClass}>{children}</p>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className={cn("relative h-[200vh]", className)}>
      <div className="sticky top-0 flex h-svh items-center justify-center px-6">
        <p className={textClass}>
          {/* aria-label isn't announced on a <p>, so the sentence is in a visually hidden span. */}
          <span className="sr-only">{children}</span>
          {words.map((word, i) => {
            const start = (i / words.length) * 0.8;
            const end = start + 0.8 / words.length;
            // A real space between words keeps normal line breaking.
            return (
              <Fragment key={i}>
                <Word progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>{" "}
              </Fragment>
            );
          })}
        </p>
      </div>
    </div>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useScrub(progress, range, [0, 1]);
  return (
    <span aria-hidden="true" className="relative inline-block">
      <span className="absolute inset-0 opacity-[0.18]">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}
