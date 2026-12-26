import { thornhillHours } from "@/content/site";
import { hoursOn, type Closure } from "@/lib/holidays";
import { nextWomensDays } from "@/content/womens-day";

const torontoParts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" });

/**
 * Current time in the clinic's time zone, as a Date whose local fields
 * (getFullYear, getHours...) read Toronto wall-clock time whatever the
 * visitor's own time zone is. Built from formatToParts, which every browser
 * parses the same way.
 */
export function torontoNow(date = new Date()): Date {
  const p: Record<string, number> = {};
  for (const part of torontoParts.formatToParts(date)) if (part.type !== "literal") p[part.type] = Number(part.value);
  return new Date(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
}

/** Calendar date of a wall-clock Date as YYYY-MM-DD (no UTC conversion, so the day never shifts). */
export function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const short = (s: string) => s.replace(/:00/g, "").replace(/ (am|pm)/g, "$1");
const toMinutes = (s: string) => {
  const m = s.match(/(\d+):(\d+) (am|pm)/);
  if (!m) return 0;
  const hh = (+m[1] % 12) + (m[3] === "pm" ? 12 : 0);
  return hh * 60 + +m[2];
};

/** "9:00 am to 4:00 pm" (as stored) shown in the site style, "9am to 4pm". "Closed" and anything unparsed pass through. */
export function shortRange(range: string): string {
  const parts = range.split(" to ");
  if (parts.length !== 2 || !parts.every((p) => /^\d{1,2}:\d{2}\s*(am|pm)$/i.test(p.trim()))) return range;
  return `${short(parts[0].trim())} to ${short(parts[1].trim())}`;
}

/** "Thornhill open now until 4pm" style status for the utility bar. */
export function openStatus(now = torontoNow()): { text: string; open: boolean } {
  const di = (now.getDay() + 6) % 7; // Monday first
  const cur = now.getHours() * 60 + now.getMinutes();
  const today = thornhillHours[di][1];
  if (hoursOn(now)) {
    const [o, c] = today.split(" to ");
    if (cur >= toMinutes(o) && cur < toMinutes(c)) return { text: `Thornhill open now until ${short(c)}`, open: true };
    if (cur < toMinutes(o)) return { text: `Thornhill closed, opens today at ${short(o)}`, open: false };
  }
  // Holidays count as closed (Boxing Day said "open now", Dec 2026).
  // Four or more days away, the date is given: "opens Saturday" on a Saturday read as today.
  for (let i = 1; i <= 30; i++) {
    const [d, v] = thornhillHours[(di + i) % 7];
    const on = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (hoursOn(on)) return { text: `Thornhill closed, opens ${i === 1 ? "tomorrow" : i > 3 ? `${DOW[on.getDay()]} ${MON[on.getMonth()]} ${on.getDate()}` : d} at ${short(v.split(" to ")[0])}`, open: false };
  }
  return { text: "Thornhill", open: false };
}

export const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Dec 26 to Jan 1", or "Feb 15" for one day. */
export const closureDates = (c: Closure): string => {
  const s = (d: Date) => `${MON[d.getMonth()]} ${d.getDate()}`;
  return c.date.getTime() === c.end.getTime() ? s(c.date) : `${s(c.date)} to ${s(c.end)}`;
};

/** Appointments start every 20 minutes (clinic, Nov 2026). */
export const SLOT_MINUTES = 20;

/** Start times from `from` to `to` (decimal hours), every 20 minutes: 9, 9.333, 9.667, 10 ... */
export const slotTimes = (from: number, to: number): number[] =>
  Array.from({ length: Math.round(((to - from) * 60) / SLOT_MINUTES) }, (_, j) => (from * 60 + j * SLOT_MINUTES) / 60);

/** Format a decimal hour (9, 9.333, 15.667) as "9:00 am" / "9:20 am" / "3:40 pm". */
export function fmtTime(t: number): string {
  const total = Math.round(t * 60);
  const hh = Math.floor(total / 60);
  const mm = String(total % 60).padStart(2, "0");
  // House style: "8am", "8:40pm".
  return `${((hh + 11) % 12) + 1}${mm === "00" ? "" : `:${mm}`}${hh < 12 ? "am" : "pm"}`;
}

export interface BookingDay {
  /** Toronto wall-clock date (local fields read Toronto time). */
  date: Date;
  /** Toronto calendar date, YYYY-MM-DD. */
  iso: string;
  dow: string;
  num: number;
  open: boolean;
  today: boolean;
  /** The next calendar day: "a reminder the day before" means today, which reads oddly. */
  tomorrow: boolean;
  slots: number[];
}

/**
 * The next seven clinic days in Toronto time, with the slots the prototype
 * offers (respects clinic hours; Friday closed). Today is included only
 * while it still has a slot at least an hour away, so a past time is never
 * offered.
 */
/**
 * The next women's health days (last Sunday of the month) as bookable days,
 * with Sunday clinic hours. Today only while a slot an hour away is left.
 */
export function womensDayBookingDays(now = torontoNow(), count = 3): BookingDay[] {
  const nowHours = now.getHours() + now.getMinutes() / 60;
  return nextWomensDays(now, count + 1)
    .map((d, i) => {
      const h = hoursOn(d);
      const today = ymd(d) === ymd(now);
      let slots = h ? slotTimes(h[0], h[1]).filter((_, j) => (j * 5 + i * 3) % 6 !== 2) : [];
      if (today) slots = slots.filter((t) => t >= nowHours + 1);
      const tomorrow = ymd(d) === ymd(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1));
      return { date: d, iso: ymd(d), dow: DOW[d.getDay()], num: d.getDate(), open: !!h, today, tomorrow, slots };
    })
    .filter((d) => d.slots.length)
    .slice(0, count);
}

export function bookingDays(now = torontoNow(), count = 7): BookingDay[] {
  const nowHours = now.getHours() + now.getMinutes() / 60;
  const out: BookingDay[] = [];
  for (let i = 0; out.length < count && i <= count + 30; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const h = hoursOn(d);
    // The strip starts on the first open day, so a holiday break does not fill it with closed days.
    if (!h && !out.length) continue;
    let slots = h
      ? // Every open 20-minute start to closing (round 30: a cap of 12 hid Tuesday evenings and Sunday after 12:40pm).
        slotTimes(h[0], h[1]).filter((_, j) => (j * 7 + i * 3) % 5 !== 1)
      : [];
    if (i === 0) {
      slots = slots.filter((t) => t >= nowHours + 1);
      if (!slots.length) continue;
    }
    out.push({ date: d, iso: ymd(d), dow: DOW[d.getDay()], num: d.getDate(), open: !!h, today: i === 0, tomorrow: i === 1, slots });
  }
  return out;
}

/** "9 giờ sáng", "3 giờ chiều", "6:30 tối": a Vietnamese clock time for the status bar. */
function viTime(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const twelve = hh % 12 === 0 ? 12 : hh % 12;
  const part = hh < 12 ? "sáng" : hh < 18 ? "chiều" : "tối";
  return mm ? `${twelve}:${String(mm).padStart(2, "0")} ${part}` : `${twelve} giờ ${part}`;
}

const VI_DAYS = ["Chủ Nhật", "thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];

/** The open-now status in Vietnamese, for the Vietnamese pages (draft wording, a fluent reviewer to confirm). */
export function viOpenStatus(now = torontoNow()): { text: string; open: boolean } {
  const cur = now.getHours() + now.getMinutes() / 60;
  const today = hoursOn(now);
  if (today && cur >= today[0] && cur < today[1]) return { text: `Đang mở cửa đến ${viTime(today[1])}`, open: true };
  if (today && cur < today[0]) return { text: `Đã đóng cửa, mở lại hôm nay lúc ${viTime(today[0])}`, open: false };
  for (let i = 1; i <= 30; i++) {
    const d = (now.getDay() + i) % 7;
    const on = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const h = hoursOn(on);
    if (h) return { text: `Đã đóng cửa, mở lại ${i === 1 ? "ngày mai" : i > 3 ? `${VI_DAYS[d]}, ngày ${on.getDate()} tháng ${on.getMonth() + 1},` : VI_DAYS[d]} lúc ${viTime(h[0])}`, open: false };
  }
  return { text: "", open: false };
}

/** Today in Toronto as a UTC-midnight date, so date arithmetic is the same for every visitor. Browser only. */
export function torontoDate(): Date {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date())
    .split("-")
    .map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}
