"use client";

import { useRef } from "react";
import { motion, useScroll, type MotionValue } from "motion/react";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { useScrub } from "@/hooks/use-scrub";
import { site } from "@/content/site";

const stats = [
  { value: site.record.hackers, label: "high schoolers took part" },
  { value: site.record.projects, label: "projects built" },
  { value: site.record.prizes, label: "in prizes awarded" },
];

function Stat({
  index,
  progress,
  value,
  label,
}: {
  index: number;
  progress: MotionValue<number>;
  value: string;
  label: string;
}) {
  // Each figure owns an equal slice of the scroll: it rises in, holds, and
  // leaves upward as the next arrives. The first starts in place; the last stays.
  const slice = 1 / stats.length;
  const start = index * slice;
  const end = start + slice;
  const first = index === 0;
  const last = index === stats.length - 1;
  const steps = [start, start + slice * 0.25, end - slice * 0.25, end];

  const opacity = useScrub(progress, steps, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useScrub(progress, steps, [first ? 0 : 70, 0, 0, last ? 0 : -70]);
  const scale = useScrub(progress, [start, start + slice * 0.25], [first ? 1 : 0.94, 1]);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
      style={{ opacity, y, scale }}
    >
      <p className="tnum text-[clamp(6rem,24vw,17rem)] leading-[0.85] font-semibold tracking-[-0.07em]">
        {value}
      </p>
      <p className="mt-6 text-[clamp(1.125rem,2vw,1.5rem)] text-paper/60">{label}</p>
    </motion.div>
  );
}

const heading = (
  <h2 className="text-[15px] font-medium text-paper/55">LG Hacks so far</h2>
);

export function NumbersScene() {
  const motionOk = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  if (!motionOk) {
    return (
      <section ref={ref} data-nav="dark" className="scene-numbers bg-night py-28 text-paper">
        <div className="frame text-center">
          {heading}
          <dl className="mt-12 grid gap-12 md:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-3 text-paper/60">{s.label}</dt>
                <dd className="tnum text-7xl font-semibold tracking-[-0.06em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} data-nav="dark" className="scene-numbers relative h-[230vh] bg-night text-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-x-0 top-[14vh] text-center">{heading}</div>
        {stats.map((s, i) => (
          <Stat key={s.label} index={i} progress={scrollYProgress} {...s} />
        ))}
      </div>
    </section>
  );
}
