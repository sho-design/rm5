import type { Division, DivisionKey, NavKey } from "./types";
import { images } from "./images";
import { bookFor } from "@/lib/routes";
import { draft } from "./review";
import { painAssessPage, painReferrals } from "./pain-referrals";

/** Tint cycle used across the prototype for cards in a row. */
export const tints = ["#EEF5FC", "#FFF3C4", "#E6F4EA", "#FDE8E4", "#EEE9FA"] as const;

/** Division tint + accent (from tokens/colors.css, light theme). */
export const divisionTint: Record<NavKey, string> = {
  family: "var(--div-family)",
  pain: "var(--div-pain)",
  infusion: "var(--div-infusion)",
  aesthetics: "var(--div-aesthetics)",
  rehab: "var(--div-rehab)",
  about: "var(--rm-paper-2)",
};
export const divisionAccent: Record<NavKey, string> = {
  family: "var(--div-family-accent)",
  pain: "var(--div-pain-accent)",
  infusion: "var(--div-infusion-accent)",
  aesthetics: "var(--div-aesthetics-accent)",
  rehab: "var(--div-rehab-accent)",
  about: "var(--rm-sky)",
};
/** Dot colours used for division labels on notes and calendars. */
export const divisionDot: Record<string, string> = {
  "Family Medicine": "#2F7FD1",
  "Pain Centre": "#E07A5F",
  "Infusion Therapy": "#3D9B78",
  "Medical Aesthetics": "#8E5FB5",
  "Rehab & Recovery": "#B8860B",
};

export const divisionKeyByLabel: Record<string, DivisionKey> = {
  "Family Medicine": "family",
  "Pain Centre": "pain",
  "Infusion Therapy": "infusion",
  "Medical Aesthetics": "aesthetics",
  "Rehab & Recovery": "rehab",
  "Rehab and Recovery": "rehab",
};

/** Approved Pain Centre blurb (clinic copy). */
export const painBlurbApproved =
  "Nerve blocks, trigger point and joint injections performed by a physician, with family medicine and rehab in the same building. With a physician referral and a valid Ontario health card, the assessment and OHIP-listed injections cost you nothing. No family doctor? Our family medicine team can assess you and refer you within the same clinic.";

export const divisions: Record<NavKey, Division> = {
  family: {
    key: "family",
    label: "Family Medicine",
    tag: "Your doctor, for the long run.",
    img: images.division.family,
    tint: tints[0],
    accent: "#2F7FD1",
    eyebrow: "Accepting new patients",
    headline: "A family doctor who knows your name.",
    blurb:
      "Comprehensive, personalized care for every stage of life: paediatric care, routine check-ups, chronic disease management and preventive wellness education. Family medicine visits are covered by OHIP.",
    cta: "Join our roster",
    ctaPage: "register",
    footCta: "Looking for a family doctor in Thornhill?",
    explore: [
      { label: "All Family Medicine", page: "family" },
      { label: "New patients", page: "register" },
      { label: "Chronic care", page: "chronic" },
      { label: "Children & youth", page: "kids" },
      { label: "Women’s health", page: "women" },
      { label: draft("Pregnancy care"), page: "pregnancy" },
      { label: draft("Vaccines"), page: "vaccines" },
      { label: "Men’s health", page: "men" },
      { label: "Bloodwork on site", page: "blood" },
      { label: "Preventive checkups", page: "family#your-year" },
    ],
    book: [
      { label: "Book a visit", page: bookFor("family") },
      // Clinic rule (November 2026): no same-day family visits, so these no longer say "same-day".
      { label: draft("Sick visit"), page: bookFor("family", "concern") },
      { label: "Annual physical", page: bookFor("family", "checkup") },
      { label: draft("Request a prescription renewal"), page: "/family-medicine/prescription-renewals#request" },
      { label: "Join the roster", page: "register" },
    ],
    more: [
      { label: "Our physicians", page: "/about/team?service=Family%20Medicine" },
      { label: "Referrals", page: "referrals" },
      { label: "Prescription renewals", page: "rx" },
      { label: "Lab results", page: "blood#results" },
      { label: "Hours & location", page: "contact#clinics" },
      { label: draft("Gift cards"), page: "aesGift" },
    ],
    sub: [
      { label: "New patients", icon: "newpatient", page: "register" },
      { label: "Checkups", icon: "checkup", page: "family#your-year" },
      { label: "Chronic care", icon: "chronic", page: "chronic" },
      { label: "Kids", icon: "kids", page: "kids" },
      { label: "Women’s health", icon: "women", page: "women" },
      { label: "Men’s health", icon: "men", page: "men" },
      { label: "Bloodwork on site", icon: "blood", page: "blood" },
      { label: draft("Sick visit"), icon: "sameday", page: bookFor("family", "concern") },
    ],
    services: [
      { title: "New patients", desc: "Register with our Thornhill location to be contacted for an appointment.", page: "register", image: images.services.family[0] },
      { title: "Chronic disease & acute illness", desc: "Support for long-term conditions and immediate concerns.", page: "chronic", image: images.services.family[1] },
      { title: "Children & youth", desc: "Paediatric care, growth checks, immunizations and school forms.", page: "kids", image: images.services.family[2] },
      { title: "Women’s health", desc: "Pap tests, contraception, prenatal and menopause care.", page: "women", image: images.services.family[3] },
      { title: "Men’s health", desc: "Prostate and heart health screening, testosterone assessment and lifestyle care.", page: "men", image: images.services.family[4] },
      { title: "Bloodwork on site", desc: "Lab requisitions drawn in clinic by our lab technician, so you do not need a separate trip.", page: "blood", image: images.services.family[5] },
      { title: "Preventive care & wellness education", desc: "Proactive care to keep your family healthy.", page: "family#your-year", image: images.services.family[6] },
    ],
  },
  pain: {
    key: "pain",
    label: "Pain Centre",
    tag: draft("Interventional pain care, guided by ultrasound."),
    img: images.division.pain,
    tint: tints[3],
    accent: "#C4573A",
    eyebrow: "Physician-led. OHIP-covered with a referral.",
    headline: "Pain Centre in Thornhill, with evening and weekend hours.",
    // While new referrals are paused the last sentence changes (content/pain-referrals.ts); painBlurbApproved keeps the approved text.
    blurb: painReferrals.open ? painBlurbApproved : painBlurbApproved.replace("No family doctor? Our family medicine team can assess you and refer you within the same clinic.", painReferrals.blurbEnd),
    cta: "Book a family medicine assessment",
    // The reason travels to the booking, so the review and confirmation say this is the route to a Pain Centre referral.
    ctaPage: painAssessPage,
    // Hidden while the Pain Centre is not taking new referrals (content/pain-referrals.ts).
    // While referrals are paused, the second button serves existing patients instead.
    cta2: painReferrals.open ? "Send a referral" : painReferrals.existingCta,
    cta2Page: painReferrals.open ? "/for-physicians#refer" : bookFor("pain", "followup"),
    footCta: painReferrals.open ? "Start with a referral or an assessment." : painReferrals.footCta,
    explore: [
      { label: "All Pain Centre", page: "pain" },
      { label: "Back & neck", page: "painBack" },
      { label: "Joint pain", page: "painJoints" },
      { label: "Nerve blocks", page: "painNerve" },
      { label: "Trigger point injections", page: "painTrigger" },
      { label: "No family doctor?", page: bookFor("family", "concern") },
      { label: "Refer a patient", page: "referrals" },
    ],
    book: [
      { label: "Book a family medicine assessment", page: painAssessPage },
      ...(painReferrals.open ? [{ label: "Referral from your doctor", page: "pain#first-visit" }] : []),
      { label: "Follow-up visit", page: bookFor("pain", "followup") },
      { label: "Procedure visit", page: bookFor("pain", "procedure") },
    ],
    more: [
      { label: "What we treat", page: "/pain-centre#chooser" },
      { label: "Dr. Johnny Nguyen", page: "team" },
      { label: "What happens at a first visit", page: "pain#first-visit" },
      { label: "OHIP coverage", page: "pain#ohip" },
      { label: "Hours and location", page: "contact#clinics" },
    ],
    sub: [
      { label: "Back & neck", icon: "spine", page: "painBack" },
      { label: "Joints", icon: "joint", page: "painJoints" },
      { label: "Nerve blocks", icon: "nerve", page: "painNerve" },
      { label: "Trigger points", icon: "trigger", page: "painTrigger" },
      { label: "Headache", icon: "head", page: "/health-notes/headache-when-to-see" },
      { label: "Referrals", icon: "referral", page: "referrals" },
    ],
    services: [
      { title: "Pain assessment", desc: "History, examination, a review of your imaging and a written plan. OHIP with a referral.", page: "pain#first-visit", image: images.services.pain[0] },
      { title: "Nerve blocks", desc: "Local anaesthetic, sometimes with an anti-inflammatory, placed around the nerve carrying the pain signal.", page: "painNerve", image: images.services.pain[1] },
      { title: "Trigger point injections", desc: "Injection into a tight, tender band of muscle. Usually under 20 minutes.", page: "painTrigger", image: images.services.pain[2] },
      { title: "Joint injections", desc: "Knee, hip, shoulder and other painful joints, with wireless ultrasound guidance where it improves accuracy.", page: "painJoints", image: images.services.pain[3] },
    ],
  },
  infusion: {
    key: "infusion",
    label: "Infusion Therapy",
    tag: "Drips, shots and iron therapy.",
    img: images.division.infusion,
    tint: tints[2],
    accent: "#3D9B78",
    explore: [
      { label: "All Infusion Therapy", page: "infusion" },
      { label: "Drips", page: "drips" },
      { label: "The Injection Bar", page: "shots" },
      { label: "Iron therapy", page: "iron" },
      { label: "Metabolic program", page: "metabolic" },
    ],
    book: [
      { label: "Book a consult", page: bookFor("infusion", "consult") },
      { label: "Iron assessment", page: bookFor("infusion", "iron") },
      { label: "Build your own drip", page: "drips#build" },
      { label: "Memberships", page: "/infusion-therapy/pricing#memberships" },
    ],
    more: [
      { label: "How it works", page: "infusionHow" },
      { label: "Ingredient library", page: "honest#ingredients" },
      { label: "The honest menu", page: "honest" },
      { label: "Pricing", page: "infusionPricing" },
      { label: "Our nurses", page: "team?service=Infusion%20Therapy" },
      { label: draft("Gift cards"), page: "aesGift" },
    ],
  },
  aesthetics: {
    key: "aesthetics",
    label: "Medical Aesthetics",
    tag: draft("Physician-directed, conservatively planned."),
    img: images.division.aesthetics,
    tint: tints[4],
    accent: "#8E5FB5",
    eyebrow: "Assessed by an authorized prescriber",
    headline: "Look like yourself, on a good day.",
    blurb:
      "Non-surgical aesthetic treatments in a calm setting, personalized to your skin and planned following medical assessment by an authorized prescriber. Individual results vary.",
    cta: "Book a consult",
    ctaPage: bookFor("aesthetics", "consult"),
    // Dec 2026: visitors who already know the treatment go straight to the menu.
    cta2: draft("See the treatment menu"),
    cta2Page: "aesMenu",
    footCta: "Curious where to start?",
    explore: [
      { label: "All Medical Aesthetics", page: "aesthetics" },
      { label: draft("Treatment menu"), page: "aesMenu" },
      { label: "Injectables", page: "aesInjectables" },
      { label: "Skin treatments", page: "aesSkin" },
      { label: "Laser", page: "aesLaser" },
      { label: "Skin health plans", page: "aesPlans" },
      { label: draft("Skincare we carry"), page: "aesSkincare" },
      { label: "Men’s aesthetics", page: "aesMen" },
    ],
    book: [
      { label: "Book online (Ocean)", page: bookFor("aesthetics") },
      { label: "Injectables appointment", page: bookFor("aesthetics", "injectables") },
      { label: "Skin consult", page: bookFor("aesthetics", "skin") },
      { label: "Laser consult", page: bookFor("aesthetics", "laser") },
    ],
    more: [
      { label: "Our clinicians", page: "/about/team?service=Medical%20Aesthetics" },
      { label: "Before & after", page: "standards#photos" },
      { label: "Safety standards", page: "standards" },
      { label: "Pricing", page: "aesMenu#pricing" },
      { label: "Gift cards", page: "aesGift" },
    ],
    sub: [
      { label: draft("Menu"), icon: "plan", page: "aesMenu" },
      { label: "Injectables", icon: "injector", page: "aesInjectables" },
      { label: "Skin", icon: "skin", page: "aesSkin" },
      { label: "Laser", icon: "laser", page: "aesLaser" },
      { label: "Plans", icon: "cycle", page: "aesPlans" },
      { label: draft("Skincare"), icon: "bag", page: "aesSkincare" },
      { label: "Men", icon: "men", page: "aesMen" },
      { label: "Gift cards", icon: "gift", page: "aesGift" },
    ],
    services: [
      { title: "Injectables", desc: "Neuromodulators and fillers, conservatively planned. Ultrasound is available to map vessels in higher-risk areas when the injector judges it useful.", page: "aesInjectables", image: images.services.aesthetics[0] },
      // Nov 2026: the skin page now runs four steps, facials to regenerative; the card (and the page lead) says so.
      { title: "Skin treatments", desc: draft("Medical facials, peels, microneedling and regenerative treatments."), page: "aesSkin", image: images.services.aesthetics[1] },
      { title: "Laser", desc: draft("Hair removal, redness, pigment and texture."), page: "aesLaser", image: images.services.aesthetics[2] },
      { title: "Skin health plans", desc: "A year of care, mapped with your clinician.", page: "aesPlans", image: images.services.aesthetics[3] },
      // Nov 2026: Skincare and Men's had their own pages but no card here.
      { title: draft("Skincare we carry"), desc: draft("Medical-grade skincare at the clinic, with a home routine built around your skin."), page: "aesSkincare", image: images.services.aesthetics[4] },
      { title: "Men’s aesthetics", desc: draft("The same treatments, planned for men’s skin and features."), page: "aesMen", image: images.aesMen },
    ],
  },
  rehab: {
    key: "rehab",
    label: "Rehab & Recovery",
    tag: "Physio, chiro and massage, together.",
    img: images.division.rehab,
    tint: tints[1],
    accent: "#B8860B",
    eyebrow: "Multidisciplinary rehab",
    headline: "Recovery, with a team behind you.",
    blurb: "Physiotherapy, chiropractic, massage and kinesiology, coordinated with your physician under one roof.",
    cta: "Book a session",
    ctaPage: bookFor("rehab"),
    footCta: "Ready to start recovering?",
    explore: [
      { label: "All Rehab & Recovery", page: "rehab" },
      { label: "Physiotherapy", page: "rehabPhysio" },
      { label: "Chiropractic", page: "rehabChiro" },
      { label: "Massage therapy", page: "rehabMassage" },
      { label: "Kinesiology", page: "rehabKines" },
      // One page for car accidents and WSIB work injuries (Nov 2026).
      { label: draft("Car accident or workplace injury"), page: "rehabMva" },
    ],
    book: [
      { label: "Book a session", page: bookFor("rehab") },
      { label: "Initial assessment", page: bookFor("rehab", "assessment") },
      { label: "MVA claim intake", page: bookFor("rehab", "mva") },
      { label: "WSIB intake", page: bookFor("rehab", "wsib") },
    ],
    more: [
      { label: "Insurance & direct billing", page: "rehabBilling" },
      { label: draft("Before and after your visit"), page: "rehabBring" },
      { label: "Hours & location", page: "contact#clinics" },
      { label: draft("Gift cards"), page: "aesGift" },
    ],
    sub: [
      { label: "Physio", icon: "physio", page: "rehabPhysio" },
      { label: "Chiro", icon: "chiro", page: "rehabChiro" },
      { label: "Massage", icon: "massage", page: "rehabMassage" },
      { label: "Kinesiology", icon: "kines", page: "rehabKines" },
      { label: draft("MVA and WSIB"), icon: "mva", page: "rehabMva" },
    ],
    services: [
      { title: "Physiotherapy", desc: "Assessment and individualized treatment plans.", page: "rehabPhysio", image: images.services.rehab[0] },
      { title: "Chiropractic", desc: "Spine and joint care that fits your goals.", page: "rehabChiro", image: images.services.rehab[1] },
      { title: "Massage therapy", desc: "Registered massage for recovery and tension.", page: "rehabMassage", image: images.services.rehab[2] },
      { title: "Kinesiology", desc: "Movement coaching and exercise programs.", page: "rehabKines", image: images.services.rehab[3] },
    ],
  },
  about: {
    key: "about",
    label: "About",
    tag: "Our clinics, our team, our story.",
    img: images.division.about,
    tint: "#F5F8FB",
    accent: "#2F7FD1",
    eyebrow: "Refined by Medicine",
    headline: "A clinic built around people, not products.",
    blurb:
      "Led by Medical Director Dr. Johnny Nguyen and Dr. Joseph Truong, Restoration Medical brings family medicine, pain care, infusion therapy, aesthetics and rehab together under one physician-led standard of care, with safety, accessibility and trust at the core of everything we do.",
    cta: "Meet the team",
    ctaPage: "team",
    footCta: "Questions? We are happy to help.",
    explore: [
      { label: "About Restoration Medical", page: "about" },
      { label: "Our team", page: "team" },
      { label: "Our clinics", page: "contact#clinics" },
      { label: "Health notes", page: "notes" },
      { label: "FAQ", page: "faq" },
      { label: draft("What we stand for"), page: "about#story" },
      { label: "Standards of care", page: "standards" },
      { label: "Careers", page: "careers" },
    ],
    book: [
      { label: "Contact us", page: "contact" },
      { label: "Thornhill clinic", page: "/about/contact#thornhill" },
      { label: "Maple clinic (coming soon)", page: "/about/contact#maple" },
      { label: "Hours & directions", page: "contact#clinics" },
    ],
    more: [
      { label: "Patient forms", page: "forms" },
      // Insurance, billing and fees are one page (Nov 2026).
      { label: draft("Insurance, billing and fees"), page: "billing" },
      { label: "Privacy", page: "privacy" },
      { label: "Accessibility", page: "accessibility" },
    ],
    sub: [
      { label: "Team", icon: "team", page: "team" },
      { label: "Clinics", icon: "clinic", page: "contact#clinics" },
      { label: "FAQ", icon: "faq", page: "faq" },
      { label: draft("What we stand for"), icon: "story", page: "about#story" },
      { label: "Standards", icon: "standards", page: "standards" },
      { label: "Careers", icon: "careers", page: "careers" },
    ],
    services: [
      { title: "Our team", desc: "Physicians, nurses, therapists and clinicians, in one place.", page: "team", image: images.services.about[0] },
      { title: "Our clinics", desc: "Thornhill today, Maple opening soon.", page: "contact#clinics", image: images.services.about[1] },
      { title: draft("What we stand for"), desc: draft("What we will not compromise on, in every division."), page: "about#story", image: images.services.about[2] },
      { title: "Standards of care", desc: "Who does what, and how we keep it safe.", page: "standards", image: images.services.about[3] },
    ],
  },
};

export const divisionOrder: DivisionKey[] = ["family", "pain", "infusion", "aesthetics", "rehab"];
export const navOrder: NavKey[] = [...divisionOrder, "about"];

/** The five service lines, in nav order, with their display tint. */
export const divisionList = divisionOrder.map((k) => divisions[k]);

/** Infusion sub-nav (icon row) used on the Infusion Therapy page. */
export const infusionSub = [
  { label: "Drips", icon: "drip", page: "drips" },
  { label: "Shots", icon: "shot", page: "shots" },
  { label: "Iron", icon: "iron", page: "iron" },
  { label: "Concerns", icon: "concern", page: "infusion#concern-route" },
  { label: "How it works", icon: "how", page: "infusionHow" },
  { label: "Pricing", icon: "price", page: "infusionPricing" },
] as const;

/** Mega menu and phone menu column headings. About has no bookings, so its middle column reads "Get in touch". */
export const menuHeadings = {
  book: (d: Division) => (d.key === "about" ? draft("Get in touch") : `Book ${d.label}`),
  more: (d: Division) => `More from ${d.label}`,
  /** Phone menu: a written way to reach the clinic, next to the Call button. */
  contact: "Contact us",
};

/** Copy shared by the division page shell (prototype division template). */
export const divisionPageCopy = {
  home: "Home",
  offerTitle: "What we offer.",
  compareAll: "Compare all",
  book: "Book",
  learnMore: "Learn more",
} as const;

/** Infusion Therapy page: header tagline, hero and the "under one roof" grid (prototype isInfusion branch). */
export const infusionPage = {
  tagline: "at Restoration Medical",
  hero: {
    pill: "Physician-led, nurse-administered",
    h2: "Come as you are.",
    h2em: draft("We take it from there."),
    p: "From everyday energy to clinically indicated iron infusions, our therapies meet your body where it is. Reviewed by our physician, given by our nurses.",
    cta: "Book a consult",
    cta2: "Explore drips & shots",
    cta3: "Iron therapy",
    note: "Thornhill, with Maple coming soon",
    alt: "Guest relaxing during an infusion",
  },
  grid: {
    title: "Wellness and clinical, under one roof.",
    note: "Two paths, one standard of care. Wellness is elective; iron therapy may be clinically indicated.",
    wellness: {
      k: "Wellness infusions & shots",
      // No immunity claims (RM-HB-COMMS).
      t: draft("Energy, skin, recovery, healthy aging."),
      d: "Personalized to you, given in a calm clinical setting. Elective, and designed around how you want to feel.",
      cta: "Browse drips & shots",
    },
    iron: { k: "Clinical infusion", tag: "Lab-reviewed", t: "Iron therapy", d: "For low ferritin and iron deficiency. When supplements have not been enough.", cta: "Book an assessment" },
    how: { k: "How it works", t: "Three simple steps", d: "Consult & screen, personalize, relax." },
    concerns: { k: "Browse by how you feel", t: "Start with how you feel.", cta: "Browse by concern" },
  },
} as const;

/** Concern chips on the Infusion page (prototype `concerns`). */
export const infusionConcerns = [
  "Low energy & fatigue",
  "Seasonal wellness",
  "Skin, hair & nails",
  "Recovery & performance",
  "Longevity & healthy aging",
  "Weight & metabolism",
  "Iron deficiency",
  "Hydration & travel",
] as const;

/** About page: teaching clinic block (prototype isAboutDiv). */
export const aboutTeaching = {
  eyebrow: "A teaching clinic",
  title: "Learners in the building. Supervision in the room.",
  p: "Restoration Medical hosts medical, nursing and laboratory learners on placement. A learner may take part in your visit, always under the direct supervision of a licensed clinician. We tell you when a learner is involved, and you can ask for the clinician only at any time. Your care and your chart are unchanged.",
  cards: [
    { k: "Physician learners", v: "Preceptor: Dr. Johnny Nguyen, Medical Director" },
    { k: "Laboratory learners", v: "Preceptor: Lab Manager" },
  ],
  link: "Read our supervision standard",
  partnersLabel: "Placement partners",
  partners: [
    { name: "Toronto Metropolitan University", logo: images.logos.tmu, maxHeight: 72 },
    { name: "Anderson College of Health, Business and Technology", logo: images.logos.anderson, maxHeight: 40 },
  ],
  partnersNote: "Toronto Metropolitan University and Anderson College. Students are placed through their program, not hired by the clinic.",
} as const;
