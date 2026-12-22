import { Accordion } from "radix-ui";
import { Plus } from "lucide-react";
import { site } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="py-28 md:py-40">
      <div className="frame">
        <h2 className="display-lg text-center">Questions</h2>
        <Accordion.Root type="single" collapsible className="mx-auto mt-16 max-w-3xl md:mt-20">
          {site.faq.map((item) => (
            <Accordion.Item key={item.q} value={item.q} className="border-t border-border last:border-b">
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(1.125rem,1.8vw,1.375rem)] font-semibold tracking-[-0.02em]">
                  {item.q}
                  <Plus className="size-5 shrink-0 text-graphite transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:text-ink group-data-[state=open]:rotate-45" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="max-w-[56ch] pb-6 text-lg text-graphite">{item.a}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        <p className="mt-10 text-center text-graphite">
          Something else?{" "}
          <a href={site.links.discord} className="textlink">
            Ask in the Discord
          </a>
        </p>
      </div>
    </section>
  );
}
