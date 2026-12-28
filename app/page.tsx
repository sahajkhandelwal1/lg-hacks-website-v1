import { DayScene } from "@/components/scenes/day";
import { Details } from "@/components/scenes/details";
import { GalleryScene } from "@/components/scenes/gallery";
import { HeroScene } from "@/components/scenes/hero";
import { NumbersScene } from "@/components/scenes/numbers";
import { AiMlTrack, AirPodsRaffle, Prizes } from "@/components/scenes/prizes";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { Sponsors } from "@/components/site/sponsors";
import { TextReveal } from "@/components/ui/text-reveal";
import "./field-notes.css";

export default function Home() {
  return (
    <div className="field-notes">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <HeroScene />
        <div data-nav="dark" className="scene-statement bg-night text-paper">
          <TextReveal>
            No entry fee. No experience needed. Breakfast and lunch are on us.
            All you bring is a laptop.
          </TextReveal>
        </div>
        <NumbersScene />
        <Sponsors />
        <GalleryScene />
        <Prizes />
        <AiMlTrack />
        <AirPodsRaffle />
        <DayScene />
        <Details />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
