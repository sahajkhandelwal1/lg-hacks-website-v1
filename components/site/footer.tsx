import { TurtleMark } from "@/components/print/turtle-mark";
import { site } from "@/content/site";

const LINKS = [
  { href: site.links.discord, label: "Discord" },
  { href: site.links.instagram, label: "Instagram" },
  { href: site.links.linkedin, label: "LinkedIn" },
  { href: site.links.devpost, label: "Past projects on Devpost" },
];

export function Footer() {
  return (
    <footer className="sheet py-12">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
        <p className="heading flex items-center text-3xl">
          <span aria-hidden="true">{"{"}</span>
          <TurtleMark className="mx-0.5 size-11" />
          <span aria-hidden="true">{"}"}</span>
          <span className="ml-3">LG Hacks</span>
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 font-medium">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="link-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 max-w-[70ch] border-t-2 pt-6 text-sm">
        {site.organizer}
      </p>
    </footer>
  );
}
