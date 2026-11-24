import type { CSSProperties } from "react";
import { Stamp } from "@/components/print/stamp";
import { site, type Person } from "@/content/site";

const TILTS = [-3, 2, -1.5, 3];

function PersonCard({ person }: { person: Person }) {
  const body = (
    <>
      {person.photo ? (
        <div
          className="halftone aspect-[4/5]"
          style={{ "--dot": "5px" } as CSSProperties}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="halftone-tone"
            src={person.photo}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div className="halftone-screen">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={person.photo} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      ) : (
        <div className="slot aspect-[4/5]" />
      )}
      <h3 className="heading mt-3 text-xl">{person.name}</h3>
      <p className="text-base">{person.role}</p>
    </>
  );

  return person.link ? (
    <a href={person.link} className="link-nav block">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
}

function PeopleGroup({
  id,
  title,
  intro,
  people,
  emptySlots,
  emptyLabel,
}: {
  id: string;
  title: string;
  intro: string;
  people: Person[];
  emptySlots: number;
  emptyLabel: string;
}) {
  return (
    <div id={id}>
      <h2
        className="display text-[clamp(2.5rem,5vw,4rem)]"
        style={{ "--wdth": 68 } as CSSProperties}
      >
        {title}
      </h2>
      <p className="mt-4 max-w-[44ch]">{intro}</p>

      {people.length > 0 ? (
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {people.map((person) => (
            <li key={person.name}>
              <PersonCard person={person} />
            </li>
          ))}
        </ul>
      ) : (
        // Empty frames stay four across, even on a phone, so a section
        // with nothing to show yet doesn't take over the screen.
        <ul className="mt-8 grid grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: emptySlots }, (_, i) => (
            <li key={i} className="slot aspect-[4/5]">
              <Stamp tilt={TILTS[i % TILTS.length]}>TBA</Stamp>
              <span className="sr-only">{emptyLabel}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function People() {
  return (
    <section className="sheet grid gap-x-16 gap-y-16 py-16 lg:grid-cols-2 lg:py-24">
      <PeopleGroup
        id="judges"
        title="Judges"
        intro="Past panels have been working software engineers. The 3.0 judges are still being confirmed."
        people={site.judges}
        emptySlots={site.placeholderSlots.judges}
        emptyLabel="Judge"
      />
      <PeopleGroup
        id="team"
        title="Team"
        intro="LG Hacks is planned and run by high school students. The 3.0 organizers will be listed here."
        people={site.team}
        emptySlots={site.placeholderSlots.team}
        emptyLabel="Organizer"
      />
    </section>
  );
}
