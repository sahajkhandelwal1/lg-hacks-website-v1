import type { CSSProperties } from "react";
import { Stamp } from "@/components/print/stamp";
import { site } from "@/content/site";

const TILTS = [-2, 1.5, -1, 2];

export function Prizes() {
  return (
    <section id="prizes" className="flood-orange">
      <div className="sheet py-16 lg:py-24">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h2
            className="display text-[clamp(2.75rem,6vw,5rem)] lg:col-span-4"
            style={{ "--wdth": 68 } as CSSProperties}
          >
            Prizes
          </h2>
          <p className="max-w-[46ch] text-lg font-medium lg:col-span-8 lg:pt-3">
            The prize list for 3.0 isn&rsquo;t final. Past winners took home
            gift cards, software subscriptions and their own domains.
          </p>
        </div>

        <ul className="mt-12 grid border-t-2 sm:grid-cols-2 lg:grid-cols-4">
          {site.prizes.map((prize, i) => (
            <li
              key={prize.place}
              className="border-b-2 py-6 sm:pr-6 lg:border-b-0 lg:border-l-2 lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="heading text-3xl">{prize.place}</h3>
              {prize.rewards.length > 0 ? (
                <ul className="mt-4 space-y-1.5">
                  {prize.rewards.map((reward) => (
                    <li key={reward}>{reward}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4">
                  <Stamp tilt={TILTS[i % TILTS.length]} className="text-lg" />
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
