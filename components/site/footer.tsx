import { TurtleMark } from "@/components/site/turtle-mark";
import { site } from "@/content/site";

export function Footer() {
  const signUp = site.registrationUrl ?? site.links.discord;
  const more = [
    { href: site.links.instagram, label: "Instagram" },
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.devpost, label: "Devpost" },
    { href: site.links.discord, label: "Discord" },
  ];

  return (
    <footer>
      <div data-nav="dark" className="bg-night py-28 text-center text-paper md:py-36">
        <div className="frame flex flex-col items-center">
          <TurtleMark colored className="size-16" />
          <p className="display-lg mt-8">See you there.</p>
          <a href={signUp} className="pill pill-leaf mt-10">
            {site.registrationUrl ? "Register" : "Join the Discord"}
          </a>
        </div>
      </div>
      <div data-nav="dark" className="border-t border-paper/10 bg-night py-10 text-[13px] text-paper/55">
        <div className="frame flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-[70ch] leading-relaxed">{site.organizer}</p>
          <ul className="flex shrink-0 gap-5">
            {more.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-paper hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
