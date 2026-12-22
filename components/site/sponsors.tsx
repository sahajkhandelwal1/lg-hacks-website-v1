import { CopyEmail } from "@/components/site/copy-email";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Sponsors() {
  const { sponsors, sponsorship } = site;
  const subject = encodeURIComponent(`Sponsoring ${site.name}`);

  return (
    <section id="sponsors" className="bg-paper py-24 md:py-32">
      <div className="frame text-center">
        <h2 className="text-[17px] font-medium text-graphite">Made possible by</h2>
        <ul className="mx-auto mt-11 grid max-w-lg grid-cols-2 items-center gap-x-6 gap-y-5 sm:gap-x-10">
          {sponsors.map((s) => {
            const logo = s.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={s.logo}
                alt={s.name}
                className={cn(
                  "mx-auto w-full object-contain",
                  s.featured ? "h-auto max-w-[24rem]" : "h-24 max-w-[9rem]",
                )}
              />
            ) : (
              <span className="text-3xl font-semibold">{s.name}</span>
            );
            return (
              <li key={s.name} className={cn(s.featured && "col-span-full border-b border-border pb-7")}>
                {s.link ? (
                  <a
                    href={s.link}
                    className={cn("mx-auto block", s.featured ? "max-w-[24rem]" : "max-w-[9rem]")}
                  >
                    {logo}
                  </a>
                ) : (
                  logo
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="text-graphite">Want to sponsor LG Hacks?</span>
          <a href={`mailto:${sponsorship.email}?subject=${subject}`} className="textlink">
            Email us
          </a>
          <CopyEmail email={sponsorship.email} />
        </div>
      </div>
    </section>
  );
}
