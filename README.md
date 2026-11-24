# LG Hacks 3.0 website

The site for LG Hacks, a free one-day hackathon for high school students.
It is designed to look like a two-ink Risograph flyer: blue and orange ink on
paper, with photos from past events printed as halftone dots.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes a fully static site to out/
```

The build is a static export, so `out/` can be hosted anywhere that serves
files (GitHub Pages, Vercel, Netlify).

## Fill in the details

Everything the site says lives in **`content/site.ts`**. Nothing about 3.0 is
final yet, so most fields are empty, and every empty field shows an orange
"To be announced" stamp on the page.

| To set | Edit in `content/site.ts` |
| --- | --- |
| Date, location | `date`, `location` |
| Sign-up button | `registrationUrl` (until then the button goes to Discord) |
| Schedule | `schedule`; set `scheduleIsDraft` to `false` when it is final |
| Prizes | add items to each prize's `rewards` |
| Judges, organizers | `judges`, `team` (photos go in `public/people/`) |
| Sponsors | `sponsors` (logos go in `public/sponsors/`) |
| Sponsorship PDF | put it in `public/` and set `sponsorship.prospectusUrl` |
| FAQ, links, footer text | `faq`, `links`, `organizer` |

### Things to check before launch

- **Discord invite.** The old site used two different invites. This one uses
  the invite from the old hero button (`links.discord`).
- **Totals.** "200+ hackers, 60 projects, $7K+ in prizes" comes from the old
  site and is shown as the total so far (`record`).
- **Sponsor contact.** `sponsorship.email` was taken from the old sponsorship
  prospectus.
- **Footer text.** `organizer` restates the fiscal-sponsor line from the old
  site without the "2.0".

## Photos

Event photos live in `public/photos/` in two sizes each. To add one:

1. Add a line to the `PHOTOS` list in `scripts/optimize-images.mjs`.
2. Run `node scripts/optimize-images.mjs <folder-with-the-originals>`.
3. Add an entry (with a real description for `alt`) to `photos` in
   `content/site.ts`.

`heroPhoto` and `roomPhoto` in the same file pick which photos appear in the
hero and the About panel.

## Design

- **Inks.** Paper `#F1F3EE`, blue `#3255A4`, orange `#FF6C2F`, and the dark
  brown the two make when overprinted. All four are variables at the top of
  `app/globals.css`; change one and the whole site follows.
- **Orange is never used for text on paper.** The contrast is too low to
  read. Orange is for flat shapes, and type on orange is always the dark
  overprint colour.
- **Type.** Anybody (headlines, a variable font used from very condensed to
  very expanded) and Schibsted Grotesk (text).
- **Halftone.** Done in CSS, not by editing the images: a dot screen over a
  smooth one-colour copy of the photo. To make the dots stronger or gentler,
  change `--screen` on `.halftone` in `app/globals.css`.
- **Motion.** One animation on load (the orange plate slides into register)
  and the photo strip. Both stop for people who ask their device for reduced
  motion.

`public/logo.png` is the original LG Hacks logo. The site draws its own
two-ink version of the turtle in `components/print/turtle-mark.tsx`.

## Credits

- [shadcn/ui](https://ui.shadcn.com) and [Radix](https://www.radix-ui.com)
  for the accordion, dialog and sheet, restyled.
- [Magic UI](https://magicui.design) for the marquee the photo strip is
  based on.
- [Phosphor Icons](https://phosphoricons.com).
- Fonts: [Anybody](https://fonts.google.com/specimen/Anybody) and
  [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk).
