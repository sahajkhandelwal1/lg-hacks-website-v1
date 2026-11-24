import { About } from "@/components/site/about";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Nav } from "@/components/site/nav";
import { People } from "@/components/site/people";
import { PhotoStrip } from "@/components/site/photo-strip";
import { Prizes } from "@/components/site/prizes";
import { Schedule } from "@/components/site/schedule";
import { Sponsors } from "@/components/site/sponsors";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PhotoStrip photos={site.photos} />
        <About />
        <Schedule />
        <Prizes />
        <People />
        <Sponsors />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
