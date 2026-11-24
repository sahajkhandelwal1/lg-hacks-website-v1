import type { CSSProperties } from "react";
import { Stamp } from "@/components/print/stamp";
import { site } from "@/content/site";

export function Schedule() {
  return (
    <section
      id="schedule"
      className="sheet grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24"
    >
      <div className="lg:col-span-4">
        <h2
          className="display text-[clamp(2.75rem,6vw,5rem)]"
          style={{ "--wdth": 68 } as CSSProperties}
        >
          Schedule
        </h2>
        {site.scheduleIsDraft && (
          <p className="mt-5 max-w-[30ch]">
            <Stamp className="mr-2 text-base">Draft</Stamp>
            Times will shift once the date and venue are set.
          </p>
        )}
        <p className="mt-6 flex items-center gap-3 text-base">
          <span aria-hidden="true" className="block h-5 w-3 bg-orange" />
          Time for building
        </p>
      </div>

      <ol className="border-t-2 lg:col-span-8">
        {site.schedule.map((item) => (
          <li
            key={item.title}
            className="grid grid-cols-[0.75rem_6.5rem_1fr] items-stretch gap-x-4 border-b-2 sm:grid-cols-[0.75rem_9rem_1fr] sm:gap-x-6"
          >
            {/* The orange bar marks the hours when teams are hacking.
                It overlaps the row rule so the bar reads as one piece. */}
            <span
              aria-hidden="true"
              className={item.hacking ? "-mb-0.5 bg-orange" : undefined}
            />
            <span
              className="heading py-4 text-2xl sm:text-3xl"
              style={{ "--wdth": 70 } as CSSProperties}
            >
              {item.time ?? <Stamp className="text-base">TBA</Stamp>}
            </span>
            <span className="py-4 text-lg font-medium sm:text-xl">
              {item.title}
              {item.hacking && <span className="sr-only"> (building time)</span>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
