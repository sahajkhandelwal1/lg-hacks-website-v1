import type { CSSProperties } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="flood-blue">
      <div className="sheet grid gap-x-10 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <h2
            className="display text-[clamp(2.75rem,6vw,5rem)]"
            style={{ "--wdth": 68 } as CSSProperties}
          >
            Questions
          </h2>
          <p className="mt-5 max-w-[30ch]">
            Not answered here?{" "}
            <a href={site.links.discord} className="link-ink font-medium">
              Ask in the Discord
            </a>
            .
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="border-t-2 lg:col-span-8"
        >
          {site.faq.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
