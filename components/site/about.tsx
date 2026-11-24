import type { CSSProperties } from "react";
import { site } from "@/content/site";

export function About() {
  const { record } = site;

  return (
    <section id="about" className="flood-blue">
      <div className="sheet py-16 lg:py-24">
        <h2
          className="display max-w-[16ch] text-[clamp(2.75rem,7.5vw,6.5rem)]"
          style={{ "--wdth": 68 } as CSSProperties}
        >
          One day from idea to working demo
        </h2>

        <ul className="mt-12 grid gap-x-10 gap-y-8 border-t-2 pt-8 md:grid-cols-3">
          {site.about.map((point) => (
            <li key={point.title}>
              <h3 className="heading text-2xl">{point.title}</h3>
              <p className="mt-3 max-w-[38ch]">{point.body}</p>
            </li>
          ))}
        </ul>

        {/* Results from past editions, set as one sentence rather than
            a grid of stats. */}
        <p
          className="display mt-16 max-w-[24ch] text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[0.95] normal-case"
          style={{ "--wdth": 62 } as CSSProperties}
        >
          {record.editions} {record.hackers} hackers, {record.projects} projects
          built, {record.prizes} in prizes.
        </p>
      </div>
    </section>
  );
}
