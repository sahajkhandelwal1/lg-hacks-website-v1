import { site } from "@/content/site";
import { BUILD_END, BUILD_START, buildHours, clockLabel } from "@/lib/day";

const hours = buildHours.toString().replace(".5", "½");

/** The facts, laid out like a spec sheet: label on the left, answer on the right. */
const rows: { label: string; value: string; note?: string }[] = [
  {
    label: "When",
    value: site.date ?? "To be announced",
    note: site.date ? undefined : "The Discord hears first.",
  },
  { label: "Where", value: site.location ?? "To be announced", note: site.location ? undefined : "Somewhere in the Bay Area." },
  { label: "Who", value: "High school students", note: "Graduates can't enter. No coding experience needed." },
  { label: "Cost", value: "Free", note: "Breakfast, lunch and snacks included." },
  {
    label: "Building",
    value: `${hours} hours`,
    note: `${clockLabel(BUILD_START)} to ${clockLabel(BUILD_END)}`,
  },
  { label: "Teams", value: "Up to four", note: "Or hack solo. There's a team mixer if you need one." },
  {
    label: "Prizes",
    value: site.prizes.map((p) => p.place).join(", ").replace(/, ([^,]*)$/, " and $1"),
    note: site.prizes.some((p) => p.rewards.length) ? undefined : "Rewards to be announced.",
  },
  { label: "Bring", value: "A laptop, its charger and a student ID" },
];

export function Details() {
  return (
    <section id="details" className="py-28 md:py-40">
      <div className="frame">
        <h2 className="display-lg text-center">The details</h2>
        <dl className="mx-auto mt-16 max-w-3xl md:mt-20">
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid gap-1 border-t border-border py-6 md:grid-cols-[10rem_1fr] md:gap-8"
            >
              <dt className="text-[15px] text-graphite md:pt-1">{r.label}</dt>
              <dd>
                <p className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold tracking-[-0.02em]">
                  {r.value}
                </p>
                {r.note && <p className="mt-1 text-graphite">{r.note}</p>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
