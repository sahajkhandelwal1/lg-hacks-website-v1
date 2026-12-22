"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { SlidingNumber } from "@/components/ui/sliding-number";
import { useMotionOk } from "@/hooks/use-motion-ok";
import {
  BUILD_END,
  BUILD_START,
  buildStatus,
  clock,
  clockLabel,
  momentAt,
  moments,
} from "@/lib/day";
import { site } from "@/content/site";

// The scroll covers check-in to the closing ceremony.
const FIRST = moments[0].at;
const LAST = moments[moments.length - 1].at;
const pct = (m: number) => ((m - FIRST) / (LAST - FIRST)) * 100;

const draftNote = site.scheduleIsDraft
  ? "Draft schedule. Times may change."
  : null;

function StaticDay({ ref }: { ref: React.Ref<HTMLElement> }) {
  return (
    <section id="day" ref={ref} className="bg-paper py-28 md:py-36">
      <div className="frame">
        <h2 className="display-lg text-center">The day</h2>
        <ol className="mx-auto mt-14 max-w-2xl">
          {moments.map((m) => (
            <li
              key={m.title}
              className="flex items-baseline justify-between gap-6 border-b border-border py-4 text-lg"
            >
              <span className="font-medium">{m.title}</span>
              <span className="tnum shrink-0 text-graphite">
                {m.timed ? clockLabel(m.at) : "Time TBA"}
              </span>
            </li>
          ))}
        </ol>
        {draftNote && (
          <p className="mt-6 text-center text-[15px] text-graphite">{draftNote}</p>
        )}
      </div>
    </section>
  );
}

export function DayScene() {
  const motionOk = useMotionOk();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Hold a short beat at each end so the first and last moments get a full screen.
  const minuteMV = useTransform(scrollYProgress, [0.04, 0.96], [FIRST, LAST], {
    clamp: true,
  });
  const [minute, setMinute] = useState(FIRST);
  useMotionValueEvent(minuteMV, "change", (v) => {
    const rounded = Math.round(v / 5) * 5;
    setMinute((prev) => (prev === rounded ? prev : rounded));
  });
  const playhead = useTransform(minuteMV, (m) => `${pct(m)}%`);

  // The static layout still takes the ref, so the scroll tracker has a target.
  if (!motionOk) return <StaticDay ref={ref} />;

  const index = momentAt(minute);
  const current = moments[index];
  const { hour, minute: mm, half } = clock(minute);

  return (
    <section id="day" ref={ref} className="relative h-[340vh] bg-paper">
      {/* The readable version of the schedule */}
      <ol className="sr-only">
        {moments.map((m) => (
          <li key={m.title}>
            {m.timed ? clockLabel(m.at) : "Time to be announced"}: {m.title}
          </li>
        ))}
      </ol>

      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-6 pt-12">
        <h2 className="text-[15px] font-medium text-graphite">The day</h2>

        {/* Sized by the screen's height too, so the whole scene fits in one view. */}
        <div
          className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[24px] bg-cloud max-md:aspect-[4/3]"
          style={{ width: "min(56rem, 100%, calc((100svh - 26rem) * 1.6))" }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={current.photo.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={`/photos/${current.photo.slug}-1600.webp`}
                alt=""
                fill
                sizes="(min-width: 960px) 896px, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex flex-col items-center text-center" aria-hidden="true">
          <div className="flex items-baseline gap-2 text-[clamp(3rem,7vw,5.5rem)] leading-none font-semibold tracking-[-0.05em]">
            <span className="flex">
              <SlidingNumber value={hour} />
              <span className="px-[0.03em]">:</span>
              <SlidingNumber value={mm} padStart />
            </span>
            <span className="text-[0.36em] font-medium tracking-[-0.01em]">{half}</span>
          </div>
          <p className="mt-3 text-[clamp(1.25rem,2.2vw,1.625rem)] font-semibold tracking-[-0.02em]">
            {current.title}
            {!current.timed && (
              <span className="font-normal text-graphite"> (time TBA)</span>
            )}
          </p>
          <p className="tnum mt-1 text-graphite">{buildStatus(minute)}</p>
        </div>

        {/* The whole day as one line, the build window in the logo's cyan */}
        <div className="relative mt-8 h-6 w-full max-w-[min(40rem,100%)]" aria-hidden="true">
          <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-ink/12" />
          <div
            className="day-build-window absolute top-1/2 h-[8px] -translate-y-1/2 rounded-full bg-sky-deep"
            style={{
              left: `${pct(BUILD_START)}%`,
              width: `${pct(BUILD_END) - pct(BUILD_START)}%`,
            }}
          />
          {moments.map((m) => (
            <span
              key={m.title}
              className="absolute top-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/45"
              style={{ left: `${pct(m.at)}%` }}
            />
          ))}
          <motion.span
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-paper shadow-[0_2px_8px_rgba(21,23,27,0.25)]"
            style={{ left: playhead }}
          />
        </div>
        {draftNote && (
          <p className="mt-4 text-[13px] text-graphite">{draftNote}</p>
        )}
      </div>
    </section>
  );
}
