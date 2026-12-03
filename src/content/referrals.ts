import { draft } from "./review";
import { painReferrals } from "./pain-referrals";
/** Services listed on the For physicians (referrals) page. */
export interface RefService {
  title: string;
  lead: string;
  tint: string;
  p: string;
  items: string[];
  include: string;
  coverage: string;
  /** Shown on the card when this service is not taking new referrals. */
  paused?: string;
}

export interface RefStep {
  n: string;
  t: string;
  d: string;
}

export const refServices: RefService[] = [
  {
    title: "Pain Centre",
    lead: "Dr. Johnny Nguyen",
    tint: "#FDE8E4",
    // Round 33: name the guidance (clinic fact: Clarius wireless ultrasound, no fluoroscopy or X-ray).
    p: draft("Interventional pain management for chronic and post-injury pain, guided by wireless handheld ultrasound. No fluoroscopy or X-ray."),
    items: [
      "Epidural, facet and medial branch blocks",
      draft("Ultrasound-guided joint injections (knee, hip, shoulder)"),
      "Peripheral nerve blocks and headache procedures",
      "Radiofrequency ablation candidacy assessment",
    ],
    include: "Pain history and duration, relevant imaging reports, current medications, anticoagulant status.",
    coverage: "OHIP-insured consult and procedures. WSIB and MVA accepted.",
    paused: painReferrals.open ? undefined : painReferrals.short,
  },
  {
    title: "Iron infusion",
    lead: "Physician reviewed",
    tint: "#E6F4EA",
    p: "IV iron for iron deficiency when oral iron is not tolerated, not absorbed or too slow.",
    items: [
      "Iron sucrose and ferric derisomaltose",
      "Pre-infusion physician review of labs",
      "Nurse-administered with 30 minute observation",
      "Repeat bloodwork at 4 to 8 weeks, copied to you",
    ],
    include: "Ferritin, hemoglobin, CBC and transferrin saturation within 3 months. Oral iron trial history and any prior infusion reactions.",
    coverage: "Physician assessment is OHIP-insured. Ask about drug and administration fees, which may be covered by private plans.",
  },
  {
    title: "Rehab & Recovery",
    lead: "Multidisciplinary",
    tint: "#FFF3C4",
    p: "Physiotherapy, chiropractic, massage and kinesiology, coordinated with our physicians.",
    items: [
      "Post-injury and post-surgical rehab",
      "Motor vehicle accident (MVA) claims",
      "WSIB return-to-work programs",
      "Chronic low back and neck pain programs",
    ],
    include: "Diagnosis, surgical or imaging reports, restrictions, and claim numbers for MVA or WSIB.",
    coverage: "Not OHIP-insured. Private insurance, MVA and WSIB billing accepted.",
  },
];

export const refSteps: RefStep[] = [
  { n: "1", t: "Send the referral", d: "Fax, secure email, Ocean or OTN. Include the items listed for that service." },
  { n: "2", t: "We confirm receipt", d: "You receive a fax acknowledgement within 2 business days." },
  { n: "3", t: "We book your patient", d: `Our team contacts the patient directly in English or Vietnamese and sends you the appointment date.${painReferrals.open ? " " + draft("New Pain Centre assessments are usually within two to four weeks of the referral.") : ""}` },
  { n: "4", t: "You receive the report", d: "A consult note after the first visit and a procedure or progress note after each treatment." },
];

/** Page-level copy for /for-physicians (prototype isReferrals section). */
export const referralsPage = {
  eyebrow: "For referring physicians and nurse practitioners",
  title: "Refer a patient.",
  // There is no upload: referrals come by fax, Ocean or the online form.
  lead: draft("Fax a referral or send it online, and we will contact your patient directly to book. You receive a consult note after the first visit and a procedure note after each treatment."),
  contactLabels: { fax: "Referral fax", line: "Referral line", email: "Secure email", also: "Also accepted" },
  alsoAccepted: "Ocean eReferral, OTN",
  servicesTitle: "What we accept referrals for.",
  servicesNote: "Thornhill today. Maple opening soon.",
  includeLabel: "Please include",
  coverageLabel: "Coverage:",
  stepsTitle: "How a referral moves.",
  download: {
    title: "Download the referral form.",
    /** Shown until the clinic supplies its PDF form. */
    titleNoForm: draft("Send a referral."),
    sub: draft("Send it online here, one patient and one service at a time, or fax your own referral letter with any relevant results."),
    pdf: "Referral form (PDF)",
    // There is no file upload; the button opens the online referral form.
    upload: draft("Send a referral online"),
  },
  physiciansLabel: "Physicians",
  physicians: [
    { name: "Dr. Johnny Nguyen", d: "Medical Director. Family Medicine and interventional pain." },
    { name: "Dr. Joseph Truong", d: "Family Medicine." },
  ],
  goodToKnowLabel: "Good to know",
  goodToKnow: [
    "Reports are faxed to the referring provider within 5 business days of each visit.",
    draft("Urgent referrals: tick Urgent online or write URGENT on a faxed form, and call the referral line."),
    "Care available in English and Vietnamese.",
  ],
  /** Online referral form (handoff README, "Refer a patient": physician, patient DOB, reason). */
  form: {
    eyebrow: "Online referral",
    title: "Refer a patient online.",
    sub: "For the details we need, see the service cards above. Send imaging and lab results by fax or secure email. Nothing you enter here is stored on this website.",
    fields: {
      physician: "Referring physician or nurse practitioner",
      clinic: "Clinic or practice",
      fax: "Your fax number",
      dob: "Patient date of birth",
      service: "Service",
      reason: "Reason for referral",
    },
    servicePlaceholder: "Choose a service",
    reasonHint: "Diagnosis or question, relevant history and current medications. No patient name here, please. We will call you for identifying details.",
    submit: "Send referral",
    sending: "Sending",
    success: {
      title: "Referral received.",
      body: "We will fax an acknowledgement within 2 business days and contact you for your patient's details before we book.",
      // Physicians asked how faxed imaging is matched to an online referral (no patient name is collected online).
      match: draft("Faxing imaging or notes for this patient? Write \"online referral\" and the patient's date of birth on the cover page so we can match them."),
    },
    error: {
      title: "We could not send that.",
      body: "Please fax the referral to 905-761-7306 or call 905-709-3222 and we will take it by phone.",
    },
  },
  band: {
    title: "Questions about a referral?",
    sub: "Our referral coordinator answers during clinic hours.",
    cta: "Call 905-709-3222",
  },
} as const;
