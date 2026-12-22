import { CopyEmail } from "@/components/site/copy-email";
import { site } from "@/content/site";

export function Sponsors() {
  const { sponsors, sponsorship } = site;
  const subject = encodeURIComponent(`Sponsoring ${site.name}`);

  return (
    <section id="sponsors" className="bg-paper py-24 md:py-32">
      <div className="frame text-center">
        <h2 className="text-[17px] font-medium text-graphite">Made possible by</h2>
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-20 gap-y-10">
          {sponsors.map((s) => {
            const logo = s.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={s.logo} alt={s.name} className="h-10 w-auto md:h-14" />
            ) : (
              <span className="text-3xl font-semibold">{s.name}</span>
            );
            return (
              <li key={s.name}>
                {s.link ? (
                  <a href={s.link} className="block opacity-90 transition-opacity hover:opacity-100">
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
