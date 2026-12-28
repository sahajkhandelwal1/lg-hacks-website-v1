import Image from "next/image";
import { site } from "@/content/site";

import { Earbuds, Network, Ribbon } from "./award-art";

const buildPhoto = site.photos.find(({ slug }) => slug === "three-laptops");

export function Prizes() {
  const hasAnnouncedRewards = site.prizes.some(({ rewards }) => rewards.length > 0);

  return (
    <section id="prizes" aria-labelledby="prizes-title" className="py-24 md:py-36">
      <div className="frame">
        <h2 id="prizes-title" className="display-lg">
          Prizes
        </h2>
        {!hasAnnouncedRewards && (
          <p className="mt-4 text-graphite">Project rewards will be announced closer to the event.</p>
        )}
        <ul className="prize-podium mt-10 grid gap-2 md:mt-14 md:grid-cols-3 md:items-end md:gap-3">
          {site.prizes.map(({ place, rewards }, index) => (
            <li key={place} className="flex flex-col justify-end px-6 py-7 md:px-7">
              <Ribbon rank={index + 1} />
              <h3>{place}</h3>
              {hasAnnouncedRewards && (
                <p className="mt-2 text-[15px]">
                  {rewards.length > 0 ? rewards.join(" · ") : "Reward to be announced."}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AiMlTrack() {
  return (
    <section id="ai-ml-track" aria-labelledby="ai-ml-title" className="py-24 md:py-36">
      <div className="frame grid gap-9 md:grid-cols-[0.85fr_1.15fr] md:items-center md:gap-12">
        <div>
          <Network />
          <h2 id="ai-ml-title" className="display-lg">{site.aiMlTrack.title}</h2>
          <p className="mt-5 max-w-[42ch] text-lg">{site.aiMlTrack.description}</p>
          <p className="mt-4 text-[15px] text-graphite">{site.aiMlTrack.announcement}</p>
        </div>
        {buildPhoto && (
          <figure className="track-photo">
            <div className="relative aspect-[4/3]">
              <Image
                src={`/photos/${buildPhoto.slug}-1600.webp`}
                alt={buildPhoto.alt}
                fill
                sizes="(min-width: 1088px) 570px, (min-width: 768px) 53vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="field-caption px-3 py-2">Build time at a past LG Hacks.</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

export function AirPodsRaffle() {
  return (
    <section id="raffle" aria-labelledby="raffle-title" data-nav="dark" className="py-24 md:py-36">
      <div className="frame">
        <div className="raffle-ticket mx-auto grid max-w-4xl sm:grid-cols-[1fr_auto]">
          <div className="raffle-body px-8 py-10 sm:px-12 sm:py-14">
            <h2 id="raffle-title" className="display-lg">{site.raffle.title}</h2>
            <p className="mt-4 max-w-[38ch] text-lg">{site.raffle.description}</p>
          </div>
          <div className="raffle-stub flex items-center justify-center gap-4 px-5 py-6 text-center font-semibold sm:w-48 sm:flex-col">
            <Earbuds />
            <div>{site.name}<div className="ticket-bars" aria-hidden="true" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
