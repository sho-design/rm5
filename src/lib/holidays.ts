import { openingHours } from "@/content/site";

/*
 * Statutory holidays, when the clinic is closed (Dec 2026: the bar said "open now" on Boxing Day). Worked out by rule,
 * so nothing needs updating each year. Good Friday is left out because the clinic is closed every Friday. When a
 * holiday falls on a day the clinic is already closed, or on a weekend, no other day is closed in its place; add a
 * one-off closure to `extraClosures` if the clinic decides otherwise.
 */

/** One-off closures by date, "YYYY-MM-DD": reason. */
export const extraClosures: Record<string, string> = {
  // Holiday break, Dec 26, 2026 to Jan 1, 2027, as on the clinic's Google listing.
  "2026-12-27": "holiday break",
  "2026-12-28": "holiday break",
  "2026-12-29": "holiday break",
  "2026-12-30": "holiday break",
  "2026-12-31": "holiday break",
};

const pad = (n: number) => String(n).padStart(2, "0");
const nthMonday = (y: number, m: number, n: number) => 1 + ((8 - new Date(Date.UTC(y, m, 1)).getUTCDay()) % 7) + (n - 1) * 7;
/** The Monday before May 25. */
const victoriaDay = (y: number) => 24 - ((new Date(Date.UTC(y, 4, 24)).getUTCDay() + 6) % 7);

/** The holiday on a calendar date (month 0 to 11), or null. */
export function holidayOn(y: number, m: number, d: number): string | null {
  const extra = extraClosures[`${y}-${pad(m + 1)}-${pad(d)}`];
  if (extra) return extra;
  if (m === 0 && d === 1) return "New Year’s Day";
  if (m === 1 && d === nthMonday(y, 1, 3)) return "Family Day";
  if (m === 4 && d === victoriaDay(y)) return "Victoria Day";
  if (m === 6 && d === 1) return "Canada Day";
  if (m === 8 && d === nthMonday(y, 8, 1)) return "Labour Day";
  if (m === 9 && d === nthMonday(y, 9, 2)) return "Thanksgiving";
  if (m === 11 && d === 25) return "Christmas Day";
  if (m === 11 && d === 26) return "Boxing Day";
  return null;
}

/** For a wall-clock Date (local fields read Toronto time), as `torontoNow()` returns. */
export const holidayLocal = (d: Date) => holidayOn(d.getFullYear(), d.getMonth(), d.getDate());

/** Opening hours on a wall-clock date, or null when closed that weekday or for a holiday. */
export const hoursOn = (d: Date): [number, number] | null => (holidayLocal(d) ? null : openingHours[d.getDay()]);

/** Whether the clinic is closed on a UTC-midnight date, as the planners use. */
export const closedUTC = (d: Date): boolean =>
  !openingHours[d.getUTCDay()] || !!holidayOn(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());

/** The nearest open day to a UTC-midnight date, stepping forward (1) or back (-1). The same date when it is open. */
export function nearestOpenUTC(d: Date, step: 1 | -1): Date {
  let out = d;
  while (closedUTC(out)) out = new Date(out.getTime() + step * 86400000);
  return out;
}

export interface Closure {
  name: string;
  date: Date;
  /** Last day closed; the same as `date` for a single day. */
  end: Date;
}

/** The next holiday closures from a wall-clock date, today included. Days in a row are one closure. */
export function upcomingClosures(from: Date, count: number): Closure[] {
  const out: Closure[] = [];
  for (let i = 0; i < 400; i++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const name = holidayLocal(date);
    if (!name) continue;
    const prev = out[out.length - 1];
    if (prev && Math.round((date.getTime() - prev.end.getTime()) / 86400000) === 1) {
      prev.end = date;
      prev.name = "holidays";
    } else if (out.length === count) break;
    else out.push({ name, date, end: date });
  }
  return out;
}
