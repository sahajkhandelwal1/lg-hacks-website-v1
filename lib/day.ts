import { site, type Photo } from "@/content/site";

/** The scrubber runs from 7:00 AM to 8:00 PM, in minutes after midnight. */
export const DAY_START = 7 * 60;
export const DAY_END = 20 * 60;

/** Which past-event photo stands in for each part of the day. */
const PHOTO_FOR: Record<string, string> = {
  "Check-in": "long-table",
  "Opening ceremony": "hall",
  "Hacking begins": "heads-down",
  "Workshop or game": "three-laptops",
  Lunch: "headphones",
  "Keynote speaker": "final-words",
  "Hacking ends, judging starts": "standing",
  "Prizes and closing ceremony": "pairing",
};

export type Moment = {
  /** Minutes after midnight. For a TBA item this is an estimate. */
  at: number;
  title: string;
  /** False when the schedule has no time for it yet. */
  timed: boolean;
  photo: Photo;
};

function toMinutes(label: string) {
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) throw new Error(`Unreadable schedule time: ${label}`);
  const [, h, m, half] = match;
  const hour = (Number(h) % 12) + (half.toUpperCase() === "PM" ? 12 : 0);
  return hour * 60 + Number(m);
}

const photoBySlug = new Map(site.photos.map((p) => [p.slug, p]));

function buildMoments(): Moment[] {
  const known = site.schedule.map((item) =>
    item.time ? toMinutes(item.time) : null,
  );

  return site.schedule.map((item, i) => {
    let at = known[i];
    if (at === null) {
      // Place an untimed item halfway between its timed neighbours.
      const before = known.slice(0, i).findLast((t) => t !== null) ?? DAY_START;
      const after = known.slice(i + 1).find((t) => t !== null) ?? DAY_END;
      at = Math.round((before + after) / 2 / 5) * 5;
    }
    const photo =
      photoBySlug.get(PHOTO_FOR[item.title] ?? "") ?? site.photos[0];
    return { at, title: item.title, timed: item.time !== null, photo };
  });
}

export const moments = buildMoments();

/** The build window: from the first hacking item to the item after the last. */
const firstHack = site.schedule.findIndex((s) => s.hacking);
const lastHack = site.schedule.findLastIndex((s) => s.hacking);
export const BUILD_START = moments[firstHack].at;
export const BUILD_END = moments[lastHack + 1]?.at ?? DAY_END;

/** The moment in effect at a given minute: the last one that has started. */
export function momentAt(minute: number) {
  let index = 0;
  moments.forEach((m, i) => {
    if (m.at <= minute) index = i;
  });
  return index;
}

export function clock(minute: number) {
  const h24 = Math.floor(minute / 60);
  const m = minute % 60;
  return { hour: h24 % 12 || 12, minute: m, half: h24 < 12 ? "AM" : "PM" };
}

export function clockLabel(minute: number) {
  const { hour, minute: m, half } = clock(minute);
  return `${hour}:${String(m).padStart(2, "0")} ${half}`;
}

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}

/** One line on where the build stands at a given minute. */
export function buildStatus(minute: number) {
  if (minute < BUILD_START)
    return `Hacking starts in ${duration(BUILD_START - minute)}`;
  if (minute < BUILD_END)
    return `${duration(BUILD_END - minute)} of building left`;
  if (minute < moments[moments.length - 1].at)
    return "Laptops closed. Teams demo to the judges.";
  return "Winners announced. That's a wrap.";
}

export const buildHours = (BUILD_END - BUILD_START) / 60;
