import type { CSSProperties } from "react";
import { Halftone } from "@/components/print/halftone";
import { Stamp } from "@/components/print/stamp";
import { site } from "@/content/site";

export function Hero() {
  const photo =
    site.photos.find((p) => p.slug === site.heroPhoto) ?? site.photos[0];
  const cta = site.registrationUrl
    ? { href: site.registrationUrl, label: "Sign up" }
    : { href: site.links.discord, label: "Join the Discord" };

  return (
    <section
      id="top"
      className="sheet grid gap-x-10 gap-y-10 pt-4 pb-16 lg:grid-cols-12 lg:pt-8 lg:pb-24"
    >
      <div className="lg:col-span-7">
        {/* Two lines set at opposite widths so both fill the column,
            the way wood type is locked up on a poster. */}
        <h1 aria-label={site.name} className="hero-lockup">
          <span
            aria-hidden="true"
            className="display"
            style={{ "--wdth": 140, fontSize: "var(--line-1)" } as CSSProperties}
          >
            LG Hacks
          </span>
          <span
            aria-hidden="true"
            className="display mt-[0.05em] tracking-[0.005em]"
            style={{ "--wdth": 56, fontSize: "var(--line-2)" } as CSSProperties}
          >
            Three point oh
          </span>
        </h1>

        <p className="mt-8 max-w-[34rem] text-xl leading-snug font-medium">
          A free, one-day hackathon for high school students in the Bay Area.
          Show up with an idea or without one, and go home with something that
          works.
        </p>

        <dl className="mt-8 grid max-w-[34rem] grid-cols-[5.5rem_1fr] border-t-2 text-lg">
          <dt className="border-b-2 py-2.5 font-bold">When</dt>
          <dd className="border-b-2 py-2.5">{site.date ?? <Stamp />}</dd>
          <dt className="border-b-2 py-2.5 font-bold">Where</dt>
          <dd className="border-b-2 py-2.5">
            {site.location ?? <Stamp tilt={1.5} />}
          </dd>
          <dt className="border-b-2 py-2.5 font-bold">Cost</dt>
          <dd className="border-b-2 py-2.5">Free, meals included</dd>
        </dl>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a href={cta.href} className="button-ink">
            {cta.label}
          </a>
          <a href={site.links.devpost} className="link-ink font-medium">
            See what got built last time
          </a>
        </div>
        {!site.registrationUrl && (
          <p className="mt-5 max-w-[34rem] text-base">
            Sign-ups aren&rsquo;t open yet. Join the Discord to hear when they are.
          </p>
        )}
      </div>

      <div className="relative lg:col-span-5">
        <Halftone
          photo={photo}
          size={1600}
          dot={7}
          priority
          className="aspect-[4/5] w-[calc(100%-1.75rem)] lg:h-full lg:min-h-[34rem] lg:aspect-auto"
        />
        {/* The orange plate, printed out of register over the photo. */}
        <div
          aria-hidden="true"
          className="plate-orange pointer-events-none absolute top-7 right-0 bottom-[-1.75rem] left-7 bg-orange mix-blend-multiply"
        />
      </div>
    </section>
  );
}
