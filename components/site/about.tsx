import type { CSSProperties } from "react";
import { Halftone } from "@/components/print/halftone";
import { site } from "@/content/site";

export function About() {
  const { record } = site;
  const roomPhoto = site.photos.find((p) => p.slug === site.roomPhoto);

  return (
    <section id="about" className="flood-blue">
      <div className="sheet py-16 lg:py-24">
        <h2
          className="display text-[clamp(2.75rem,9.4vw,8.25rem)] text-balance"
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
            a grid of stats, next to a wide shot of the room. */}
        <div className="mt-16 grid items-end gap-x-10 gap-y-10 lg:grid-cols-12">
          <p
            className="display text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[0.95] normal-case lg:col-span-7"
            style={{ "--wdth": 62 } as CSSProperties}
          >
            {record.editions} {record.hackers} hackers, {record.projects}{" "}
            projects built, {record.prizes} in prizes.
          </p>
          {roomPhoto && (
            <Halftone
              photo={roomPhoto}
              dot={5}
              plate="orange"
              className="aspect-[3/2] lg:col-span-5"
            />
          )}
        </div>
      </div>
    </section>
  );
}
