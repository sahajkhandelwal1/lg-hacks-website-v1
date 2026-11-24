import { TurtleMark } from "@/components/print/turtle-mark";
import { MobileMenu } from "@/components/site/mobile-menu";
import { site } from "@/content/site";

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#schedule", label: "Schedule" },
  { href: "#prizes", label: "Prizes" },
  { href: "#sponsors", label: "Sponsors" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sheet flex items-center justify-between gap-6 py-5">
      <a
        href="#top"
        className="heading flex items-center text-2xl"
        aria-label="LG Hacks, back to top"
      >
        <span aria-hidden="true">{"{"}</span>
        <TurtleMark className="mx-0.5 size-9" />
        <span aria-hidden="true">{"}"}</span>
        <span className="ml-2.5">LG Hacks</span>
      </a>

      <nav aria-label="Sections" className="hidden md:block">
        <ul className="flex items-center gap-7 font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link-nav">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        href={site.links.discord}
        className="button-ink hidden md:inline-flex"
        data-size="small"
      >
        Join the Discord
      </a>

      <MobileMenu links={NAV_LINKS} discordUrl={site.links.discord} />
    </header>
  );
}
