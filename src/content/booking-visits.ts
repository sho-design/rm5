import { painReferrals } from "./pain-referrals";
import type { DivisionKey } from "./types";
import { draft } from "./review";
import { bookingCopy, bookingCoverage } from "./booking";
import { deepDives, rehabCoverage } from "./deep";
import { divisionOrder, divisions, painBlurbApproved } from "./divisions";
import { ironSteps } from "./iron";
import { kidsCopy } from "./kids";
import { infusionCopy } from "./infusion-site";
import { womensHealthDay } from "./womens-day";
import { bloodOptions, menFaq } from "./subpages";
import { routes } from "@/lib/routes";

/** Facts are written with or without a closing full stop; add one only when missing ("No claim yet is fine.." on the confirmation). */
const endStop = (t: string) => (/[.?!]$/.test(t.trim()) ? t : `${t}.`);

/**
 * Visit types per service on /book (step 1, "What is the visit for?"),
 * with the coverage line and the "Bring" list each one shows on the
 * confirmation. Built on the server from approved copy wherever it exists
 * and passed to the booking flow as plain data, so the client bundle does
 * not carry the content modules. Keys match bookFor(division, visit) in
 * lib/routes. New wording uses draft() and is listed in docs/content-review.md.
 */

export type BookingClaim = "mva" | "wsib";

export interface BookingVisit {
  /** Minutes the visit takes, when longer than one 20-minute slot; later start times are not offered. */
  mins?: number;
  key: string;
  label: string;
  /** Overrides the service's coverage line. */
  coverage?: string;
  bring: string[];
  /** Short note under the choice, with an optional link. */
  hint?: { text: string; link?: string; href?: string };
  /** Car accident or workplace claim: shows claim fields. */
  claim?: BookingClaim;
  /** Rehab session: ask whether insurance or self-pay. */
  payment?: boolean;
  /** Fasting bloodwork: show the fasting line for morning slots. */
  fasting?: boolean;
  /** A visit that often includes fasting bloodwork (checkups): show the fasting line as conditional. */
  fastingMaybe?: boolean;
  /** Rehab: the self-pay coverage line for this visit (its own price instead of the "from" price). */
  selfPay?: string;
  /** Only bookable on set days: "womensday" = the last Sunday of the month. */
  days?: "womensday";
  /** Can be booked for today. Clinic rule: same-day visits are only lab testing, aesthetics and IV wellness. */
  sameDay?: boolean;
  /** For people already seen here: starts on "Existing patient". */
  existing?: boolean;
  /** Can be in clinic, by phone or by video (FAQ: follow-ups, results and renewals with existing patients). */
  modes?: boolean;
  /** Hide the service note (the Pain Centre referral note does not apply to follow-ups). */
  noServiceNote?: boolean;
}

export interface BookingService {
  key: DivisionKey;
  label: string;
  coverage: string;
  /** Note shown for every visit of this service (Pain Centre referral). */
  note?: { text: string; action?: string; switchTo?: { service: DivisionKey; visit: string } };
  visits: BookingVisit[];
}

/** Coverage and bring lines for rehab sessions, by payment choice (0 insurance, 1 self-pay). */
export interface BookingPayment {
  label: string;
  coverage: string;
  bring: string[];
}

export interface BookingConfig {
  services: BookingService[];
  payments: BookingPayment[];
  /** Added to the bring list for new patients. */
  firstVisit: string;
  /** Fasting line for a bloodwork visit before 10am, and the hint for later slots. */
  fasting: { early: string; late: string };
}

/** A substring of approved copy. Throws at build time if the source no longer contains it. */
function approved(source: string, part: string): string {
  if (!source.includes(part)) throw new Error(`booking-visits.ts: "${part}" is no longer in its approved source`);
  return part;
}

/** An approved FAQ answer from a division deep dive, picked by its exact question. */
function faqA(k: DivisionKey, q: string): string {
  const hit = deepDives[k].faq.find((f) => f.q === q);
  if (!hit) throw new Error(`booking-visits.ts: FAQ "${q}" is no longer in ${k}`);
  return hit.a;
}

const fact = (facts: { k: string; v: string }[], k: string) => {
  const hit = facts.find((f) => f.k === k);
  if (!hit) throw new Error(`booking-visits.ts: fact "${k}" is missing`);
  return hit.v;
};

const label = (k: DivisionKey) => divisions[k].label;
const menuLabel = (k: DivisionKey, l: string) => {
  const all = [...divisions[k].book, ...divisions[k].explore];
  if (!all.some((x) => x.label === l)) throw new Error(`booking-visits.ts: menu label "${l}" is no longer in ${k}`);
  return l;
};

const bring = bookingCopy.confirmed.bringValue;
const familyBring = approved(bring, "Ontario health card, medication list, any recent results.");
const healthCard = draft("Your Ontario health card.");
// Shingles is only publicly funded 65 to 70: never promise "OHIP-insured" on a vaccine booking.
const vaccineCoverage = draft("Publicly funded vaccines are free with your Ontario health card. If one is not funded for you, we tell you the cost before it is given.");

const [insured, mva, wsib, selfPay] = rehabCoverage;
const rehabWear = faqA("rehab", "What should I wear?");
const resultsFact = (k: DivisionKey, title: string) => {
  const r = deepDives[k].results.find((x) => x.title === title);
  if (!r) throw new Error(`booking-visits.ts: result "${title}" is no longer in ${k}`);
  return r.facts;
};
const mvaCoverage = fact(resultsFact("rehab", "Motor vehicle accident"), "Coverage");
const wsibCoverage = fact(resultsFact("rehab", "WSIB return to work"), "Coverage");
const painCoverage = fact(resultsFact("pain", deepDives.pain.results[0].title), "Coverage");
const uninsured = "Uninsured fee, receipt provided";
// Consults are complimentary (aesthetics deep dive "Fee: Complimentary"); the review said "Uninsured fee" (round 30).
const consultCoverage = draft("Complimentary consult. Treatment prices are given in writing before you decide.");
const formsTitle = deepDives.family.results.find((r) => r.cta === "Book a form visit")?.title ?? "";
const selfPayFacts = rehabCoverage.find((o) => o.label === "Paying myself")?.facts ?? [];
/** Self-pay lines from the rehab coverage checker: "$135, no HST" assessments, "$100, no HST" treatments. */
const noHst = (v: string) => v.replace(/, no HST$/, "");
const physioChiroSelfPay = draft(`Self-pay: ${noHst(fact(selfPayFacts, "Physio or chiro assessment"))} for an assessment, ${noHst(fact(selfPayFacts, "Physio or chiro treatment"))} per treatment, no HST`);
const massageSelfPay = draft(`Self-pay: massage ${fact(selfPayFacts, "Massage therapy").toLowerCase()}`);
const painBlurb = painBlurbApproved;

const services: Record<DivisionKey, Omit<BookingService, "key" | "label">> = {
  family: {
    coverage: bookingCoverage[label("family")],
    visits: [
      { key: "concern", label: draft("A health concern"), bring: [familyBring] },
      // New patients wanting to meet their doctor booked "A health concern" ("I am not sick, I just want a new doctor").
      { key: "newpatient", label: draft("First visit as a new patient"), bring: [familyBring], hint: { text: draft("Registering too? This visit counts as your first visit, so there is nothing else to book.") } },
      // Children's page "Book a well-baby visit" (newborn checks and the routine schedule).
      // The newborn card advice shows with the visit (it was only under "No health card", which parents never opened).
      {
        key: "wellbaby",
        label: draft("Well-baby or newborn check"),
        bring: [draft("Bring the yellow immunization card, and the health card if it has arrived.")],
        hint: { text: draft("Newborn whose health card has not arrived yet? Keep Ontario health card and leave the digits blank. Add your baby's age in the note.") },
      },
      // Chronic care page "Book a review": the condition review, not a new concern.
      { key: "chronic", label: draft("Chronic care review"), bring: [familyBring] },
      { key: "checkup", label: menuLabel("family", "Annual physical"), bring: [familyBring], fastingMaybe: true },
      // Phone and video visits are for existing patients (FAQ "Do you offer phone or video visits?").
      { key: "results", label: draft("Results or follow-up"), bring: [familyBring], existing: true, modes: true },
      { key: "bloodwork", sameDay: true, label: draft("Bloodwork or ECG"), bring: [draft("Your Ontario health card, and your requisition if your specialist wrote one.")], fasting: true },
      // One visit can cover several vaccines: "Vaccines, including flu" for more than one, "Flu shot only" for just the flu shot.
      { key: "flu", label: draft("Flu shot only"), bring: [approved(kidsCopy.imm.whereNote, "Bring the yellow immunization card and health card.")], hint: { text: draft("One booking per person. Booking for your family? Book each person at the same time or back to back, and we see you together.") } },
      // A newcomer with no yellow card read "Bring the yellow immunization card" as a requirement.
      { key: "vaccine", label: draft("Vaccines, including flu and catch-up"), coverage: vaccineCoverage, bring: [draft("Any vaccine records you have, from Ontario or another country. No records? Come anyway, and we plan from there."), draft("Your health card, if you have one.")] },
      { key: "pregnancy", label: draft("Pregnancy care"), bring: [familyBring] },
      // Clinic fact: Pap tests are done by our nurses, who are women (a tester who needs a woman found only "A health concern").
      { key: "pap", label: draft("Pap test with a nurse"), bring: [draft("Your health card, and the date of your last Pap test if you know it.")], hint: { text: draft("Pap tests are done by our nurses, who are women.") } },
      { key: "womensday", label: womensHealthDay.visitLabel, bring: [womensHealthDay.bring], days: "womensday" },
      { key: "forms", label: draft("A form or note"), coverage: uninsured, bring: [endStop(fact(resultsFact("family", formsTitle), "Bring")), healthCard] },
      {
        key: "renewal",
        label: draft("Prescription renewal"),
        bring: [familyBring],
        hint: { text: draft("Existing patients can request a renewal online, with no visit."), link: approved(deepDives.family.results.map((r) => r.cta).join(" "), "Request a renewal"), href: `${routes.rx}#request` },
      },
    ],
  },
  pain: {
    coverage: bookingCoverage[label("pain")],
    note: {
      text: painReferrals.open ? `${approved(painBlurb, "With a physician referral and a valid Ontario health card, the assessment and OHIP-listed injections cost you nothing.")} ${approved(painBlurb, "No family doctor? Our family medicine team can assess you and refer you within the same clinic.")}` : `${painReferrals.notice} ${painReferrals.sub}`,
      action: approved(divisions.pain.cta ?? "", "Book a family medicine assessment"),
      switchTo: { service: "family", visit: "concern" },
    },
    // Round 34: while new referrals are paused, the first-visit option is gone and existing patients see the notice.
    visits: [
      // A patient booked this before any referral existed (the page says we call you once it arrives).
      ...(painReferrals.open ? [{
        key: "referral",
        label: draft("First visit with a referral"),
        coverage: painCoverage,
        bring: [faqA("pain", "What should I bring?")],
        // One message, matching the first-visit page: a referred patient waits for our call (round 27, Gloria).
        hint: { text: painReferrals.open ? draft("Already referred? There is no need to book. Your doctor sends the referral and we call you, usually within two to four weeks of it arriving. Not heard from us after four weeks? Call 905-709-3222 and we check that it arrived. No referral yet? Book a family medicine assessment first.") : `${painReferrals.notice} ${painReferrals.sub}` },
      }] : []),
      { key: "followup", label: menuLabel("pain", "Follow-up visit"), coverage: painCoverage, bring: [faqA("pain", "What should I bring?")], existing: true, noServiceNote: painReferrals.open },
      { key: "procedure", label: menuLabel("pain", "Procedure visit"), coverage: painCoverage, bring: [faqA("pain", "What should I bring?")], existing: true, noServiceNote: painReferrals.open },
    ],
  },
  infusion: {
    coverage: bookingCoverage[label("infusion")],
    visits: [
      { key: "consult", label: draft("A consult"), bring: [healthCard] },
      {
        key: "iron",
        label: menuLabel("infusion", "Iron assessment"),
        coverage: draft("Assessment and bloodwork OHIP-insured"),
        bring: [healthCard, approved(ironSteps[0].d, "If you already have recent results, bring them and skip the wait.")],
      },
      { key: "drip",
        // A drip is about an hour, so the last start leaves an hour before closing (round 34: 3:40pm was offered on a 4pm day).
        mins: 60, sameDay: true, label: draft("An IV drip"), coverage: uninsured, bring: [faqA("infusion", "How do I prepare?")], hint: { text: infusionCopy.drip.unwell } },
      { key: "shot", sameDay: true, label: draft("A shot from the Injection Bar"), coverage: uninsured, bring: [draft("Wear a top with sleeves that roll up.")], hint: { text: infusionCopy.drip.shotsUnwell } },
    ],
  },
  aesthetics: {
    coverage: bookingCoverage[label("aesthetics")],
    visits: [
      { key: "consult", sameDay: true, label: draft("A consult"), coverage: consultCoverage, bring: [draft("A list of your medications."), draft("Any past treatments and when you had them.")] },
      { key: "injectables", sameDay: true, label: menuLabel("aesthetics", "Injectables appointment"), coverage: uninsured, bring: [draft("A list of your medications."), draft("Any past treatments and when you had them.")] },
      { key: "skin", sameDay: true, label: menuLabel("aesthetics", "Skin consult"), coverage: consultCoverage, bring: [draft("A list of your medications."), draft("Any past treatments and when you had them.")] },
      { key: "laser", sameDay: true, label: menuLabel("aesthetics", "Laser consult"), coverage: consultCoverage, bring: [draft("A list of your medications."), draft("Any past treatments and when you had them.")] },
    ],
  },
  rehab: {
    coverage: bookingCoverage[label("rehab")],
    visits: [
      { key: "assessment", mins: 45, label: menuLabel("rehab", "Initial assessment"), bring: [rehabWear], payment: true, selfPay: physioChiroSelfPay, hint: { text: draft("Your first visit with physio or chiro. Choose this if you are new to rehab here.") } },
      { key: "physio", label: menuLabel("rehab", "Physiotherapy"), bring: [rehabWear], payment: true, selfPay: physioChiroSelfPay },
      { key: "chiro", label: menuLabel("rehab", "Chiropractic"), bring: [rehabWear], payment: true, selfPay: physioChiroSelfPay },
      // The rehab "what to wear" answer is about knee, hip and shoulder treatment, not massage.
      // Sessions are 25 or 55 minutes (clinic, 9 November). Times allow for 55 so a long session never runs past closing (round 27, Emma).
      { key: "massage", mins: 55, label: menuLabel("rehab", "Massage therapy"), bring: [draft("Comfortable clothing.")], payment: true, selfPay: massageSelfPay, hint: { text: draft("Sessions are 25 or 55 minutes. Say which in the note.") } },
      { key: "kines", label: menuLabel("rehab", "Kinesiology"), bring: [rehabWear], payment: true },
      {
        key: "mva",
        label: mva.label,
        coverage: mvaCoverage,
        claim: "mva",
        // Same for car accident claims.
        hint: { text: draft("New claim or already in treatment, both start here. Say physio or chiro in the note, and how many sessions you still need.") },
        bring: [endStop(fact(mva.facts, "Bring")), draft("Your adjuster's name and phone number, if you have them."), draft("The date of the accident."), rehabWear],
      },
      {
        key: "wsib",
        label: wsib.label,
        coverage: wsibCoverage,
        claim: "wsib",
        // An existing WSIB patient could not tell intake from follow-up, or say physio or chiro.
        hint: { text: draft("New claim or already in treatment, both start here. Say physio or chiro in the note, and how many sessions you still need.") },
        bring: [endStop(fact(wsib.facts, "Bring")), draft("Your employer's name and contact."), healthCard, rehabWear],
      },
    ],
  },
};

export function bookingConfig(): BookingConfig {
  return {
    services: divisionOrder.map((k) => ({ key: k, label: label(k), ...services[k] })),
    payments: [
      { label: insured.label, coverage: draft("Private or work insurance, we bill most plans directly"), bring: [endStop(fact(insured.facts, "Bring"))] },
      { label: selfPay.label, coverage: draft("Self-pay, prices plus HST, receipt provided"), bring: [] },
    ],
    firstVisit: approved(bring, "Arrive 10 minutes early for your first visit."),
    fasting: {
      early: bloodOptions[0].p,
      late: approved(menFaq.find((f) => f.q === "Can bloodwork be done the same day?")?.a ?? "", "Fasting tests are best before 10am."),
    },
  };
}
