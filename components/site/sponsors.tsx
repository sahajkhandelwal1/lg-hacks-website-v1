import type { CSSProperties } from "react";
import { site } from "@/content/site";

export function Sponsors() {
  const { sponsors, sponsorship, placeholderSlots } = site;

  return (
    <section id="sponsors" className="sheet">
      <div className="grid gap-x-10 gap-y-10 border-t-2 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2
            className="display text-[clamp(2.75rem,6vw,5rem)]"
            style={{ "--wdth": 68 } as CSSProperties}
          >
            Sponsors
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg">
            Sponsors pay for the food, the prizes and the venue. That is what
            keeps LG Hacks free for every hacker.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={`mailto:${sponsorship.email}?subject=${encodeURIComponent(
                `Sponsoring ${site.name}`,
              )}`}
              className="button-ink"
            >
              Email us about sponsoring
            </a>
            {sponsorship.prospectusUrl && (
              <a href={sponsorship.prospectusUrl} className="link-ink font-medium">
                Read the sponsorship prospectus (PDF)
              </a>
            )}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-4 self-start sm:grid-cols-3 lg:col-span-7">
          {sponsors.length > 0
            ? sponsors.map((sponsor) => {
                const logo = (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={sponsor.logo}
                    alt={sponsor.name}
                    loading="lazy"
                    className="max-h-16 w-auto max-w-full object-contain"
                  />
                );
                return (
                  <li
                    key={sponsor.name}
                    className="grid aspect-[3/2] place-items-center border-2 p-5"
                  >
                    {sponsor.link ? <a href={sponsor.link}>{logo}</a> : logo}
                  </li>
                );
              })
            : Array.from({ length: placeholderSlots.sponsors }, (_, i) => (
                <li key={i} className="slot aspect-[3/2]">
                  <span className="heading text-lg">Your logo here</span>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
