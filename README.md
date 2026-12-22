# LG Hacks, version 2: "Build day"

A second, separate design for the LG Hacks 3.0 site. Version 1 (a two-ink
Riso flyer) lives in `../lg-hacks-website-v1`; this one shares its content
but nothing else.

```bash
npm install
npm run dev -- -p 3001   # v1 usually has port 3000
```

## The idea

Apple-style product page: full-screen scenes, very little text outside the
details and the FAQ, and scroll does the storytelling. Each scene is a tall
section with a sticky screen inside it; how far you've scrolled through the
section drives what happens on that screen.

1. **Hero.** Like a product page, the headline is just the name, "LG Hacks
   3.0", with one factual line and one button. The photo starts as a card
   under them and opens to full screen as you scroll.
2. **Statement.** One sentence that lights up word by word.
3. **Numbers.** 200+, 60, $7K+ from the first two, one at a time.
4. **Sponsors.**
5. **Gallery.** Four photos travel sideways while you scroll down.
6. **The day.** Scroll runs the clock from check-in to the closing ceremony;
   the photo, the time and "build time left" follow. The build window is the
   cyan stretch on the line.
7. **The details**, **questions**, and a last call to join.

The whole page is about seventeen screens: long enough for each scene to land,
short enough not to tire a mouse wheel.

- **Colour:** dark and white scenes alternate, the way Apple's Pro pages do.
  Dark scenes (hero, statement, numbers, gallery, closing) are near-black
  graphite `#15171B`. Light scenes are plain white, with text in `#1B1E23`
  and quiet text in grey `#646A73`. From the logo: cyan `#7BD3DD` for the
  build window and links on dark, lime `#85CE40` for the final button.
- **Type:** Onest, one family, tight tracking at display sizes.
- **Reduced motion:** every scene has a static layout (`hooks/use-motion-ok.ts`).
  The nav turns dark over dark scenes (`data-nav="dark"`).

## Editing content

Everything the site says is in `content/site.ts`, in the same shape as v1's,
so the two can be kept in sync by copying that file. Fill in `date`,
`location` or `registrationUrl` and the hero and buttons update. Times in
`schedule` drive the day scene; an item with `time: null` is placed halfway
between its neighbours and shown as "time to be announced". Which photo goes
with which part of the day is set in `lib/day.ts`.

## Components and where they came from

| Component | Source | Licence | Used for |
| --- | --- | --- | --- |
| Drawer, Sonner | [shadcn/ui](https://ui.shadcn.com) (Vaul, Sonner) | MIT | Mobile menu, "Email address copied" toast |
| Text Reveal | [Magic UI](https://magicui.design/docs/components/text-reveal) | MIT | The statement scene (screen readers get the sentence once; static with reduced motion) |
| Sliding Number | [motion-primitives](https://motion-primitives.com) | MIT | The rolling clock in the day scene |
| Accordion | [Radix UI](https://www.radix-ui.com) | MIT | Questions |

The scroll scenes (hero, numbers, day, gallery) are written for this site with
Motion's `useScroll`.
