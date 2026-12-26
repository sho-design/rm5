import { draft } from "./review";

/*
 * Home skincare the clinic carries, by type (Dec 2026: the page is brand agnostic at the clinic's request, so no brand
 * names, product names, sizes or prices). Names say what each product is, in plain words. Your nurse recommends a
 * product and gives its price at the visit.
 *
 * Descriptions are plain statements of what each product is and who it is usually for, written by us, with no results
 * claims. All are draft until the clinic checks them against what it stocks.
 *
 * Photos: drop a square WebP named after the product id into public/images/skincare/ (for example
 * public/images/skincare/vitc-dry.webp) and the page picks it up on the next build. Use unbranded photos only.
 */

export type SkinGroup = "cleanse" | "prevent" | "correct" | "moisturize" | "protect";
export type SkinShape = "dropper" | "tube" | "jar" | "bottle" | "pump";
/** Skin types a product usually suits; "all" shows under every filter, and an empty list only under All. */
export type SkinType = "all" | "oily" | "dry" | "sensitive" | "acne" | "mature";
export type SkinProduct = { id: string; name: string; group: SkinGroup; shape: SkinShape; skin: SkinType[]; d?: string };

/** The skin type filter on the skincare page, in order; the first shows everything. */
export const skinFilters: { k: "any" | Exclude<SkinType, "all">; t: string }[] = [
  { k: "any", t: draft("All") },
  { k: "oily", t: draft("Oily") },
  { k: "dry", t: draft("Dry") },
  { k: "sensitive", t: draft("Sensitive or red") },
  { k: "acne", t: draft("Acne-prone") },
  { k: "mature", t: draft("Mature") },
];

export const skinGroups: Record<SkinGroup, { t: string; d: string }> = {
  cleanse: { t: draft("Cleanse and tone"), d: draft("Morning and night, before anything else.") },
  prevent: { t: draft("Prevent"), d: draft("Antioxidant serums, usually in the morning under sunscreen.") },
  correct: { t: draft("Correct"), d: draft("Treatments for a specific concern. Your nurse helps you choose and when to use them.") },
  moisturize: { t: draft("Moisturize"), d: draft("Light to rich, chosen for your skin type.") },
  protect: { t: draft("Protect"), d: draft("Broad-spectrum SPF 50 for every day.") },
};

export const skinProducts: SkinProduct[] = [
  // Cleanse and tone
  { id: "gel-cleanser", skin: ["oily"], name: draft("Gel cleanser"), group: "cleanse", shape: "pump", d: draft("A gel cleanser with hydroxy acids for combination and oily skin.") },
  { id: "gentle-cleanser", skin: ["dry", "sensitive", "mature"], name: draft("Gentle cream cleanser"), group: "cleanse", shape: "pump", d: draft("A creamy, soap-free cleanser for dry and sensitive skin.") },
  { id: "clarifying-cleanser", skin: ["oily", "acne"], name: draft("Clarifying gel cleanser"), group: "cleanse", shape: "pump", d: draft("A gel cleanser with LHA, salicylic and glycolic acids for oily and acne-prone skin.") },
  { id: "soothing-cleanser", skin: ["sensitive", "dry"], name: draft("Soothing cream cleanser"), group: "cleanse", shape: "tube", d: draft("A cream cleanser for dry, sensitive or easily irritated skin.") },
  { id: "exfoliating-cleanser", skin: ["all"], name: draft("Exfoliating cleanser"), group: "cleanse", shape: "tube", d: draft("A gentle exfoliating cleanser with fine particles.") },
  { id: "toner", skin: ["all"], name: draft("Alcohol-free toner"), group: "cleanse", shape: "bottle", d: draft("An alcohol-free toner with botanical extracts for most skin types.") },
  { id: "clarifying-toner", skin: ["oily", "acne"], name: draft("Clarifying toner"), group: "cleanse", shape: "bottle", d: draft("A toner with LHA and glycolic acid for oily and acne-prone skin.") },
  // Prevent
  { id: "vitc-dry", skin: ["dry", "mature"], name: draft("Vitamin C serum, normal to dry skin"), group: "prevent", shape: "dropper", d: draft("A vitamin C serum with vitamin E and ferulic acid, for normal to dry skin.") },
  { id: "vitc-oily", skin: ["oily"], name: draft("Vitamin C serum, normal to oily skin"), group: "prevent", shape: "dropper", d: draft("A vitamin C serum with phloretin and ferulic acid, for normal to oily skin.") },
  { id: "vitc-acne", skin: ["oily", "acne"], name: draft("Vitamin C serum, oily and acne-prone skin"), group: "prevent", shape: "dropper", d: draft("A vitamin C serum with silymarin and salicylic acid, for oily and acne-prone skin.") },
  { id: "vitc-gentle", skin: ["sensitive"], name: draft("Gentle vitamin C serum"), group: "prevent", shape: "dropper", d: draft("A 10% vitamin C serum for sensitive skin or a first vitamin C.") },
  { id: "night-antioxidant", skin: ["mature"], name: draft("Night antioxidant serum"), group: "prevent", shape: "dropper", d: draft("An antioxidant serum with resveratrol and baicalin, used at night.") },
  { id: "antioxidant-eye", skin: ["all"], name: draft("Antioxidant eye gel"), group: "prevent", shape: "tube", d: draft("An antioxidant gel for the skin around the eyes.") },
  // Correct
  { id: "tone-serum", skin: ["all"], name: draft("Tone serum"), group: "correct", shape: "dropper", d: draft("A serum with tranexamic acid for uneven skin tone and dark spots.") },
  { id: "ha-serum", skin: ["all"], name: draft("Hyaluronic acid serum"), group: "correct", shape: "dropper", d: draft("A hyaluronic acid serum for hydration.") },
  { id: "retinol-03", skin: ["mature"], name: draft("Retinol cream 0.3%"), group: "correct", shape: "tube", d: draft("A 0.3% retinol cream for people new to retinol. Used at night.") },
  { id: "retinol-05", skin: ["mature"], name: draft("Retinol cream 0.5%"), group: "correct", shape: "tube", d: draft("A 0.5% retinol cream for people who already use retinol.") },
  { id: "retinol-10", skin: ["mature"], name: draft("Retinol cream 1.0%"), group: "correct", shape: "tube", d: draft("A 1.0% retinol cream for experienced retinol users.") },
  { id: "pore-serum", skin: ["acne", "oily"], name: draft("Clarifying pore serum"), group: "correct", shape: "dropper", d: draft("A serum with LHA, salicylic and glycolic acids for acne-prone skin.") },
  { id: "calming-gel", skin: ["sensitive"], name: draft("Calming botanical gel"), group: "correct", shape: "dropper", d: draft("A light botanical gel for redness-prone and sensitive skin.") },
  { id: "azelaic-moisturizer", skin: ["oily", "sensitive"], name: draft("Azelaic acid moisturizer"), group: "correct", shape: "pump", d: draft("A light moisturizer with azelaic acid for oily, redness-prone skin.") },
  { id: "calming-mist", skin: ["sensitive"], name: draft("Calming facial mist"), group: "correct", shape: "bottle", d: draft("A facial mist with botanical extracts for sensitive skin.") },
  { id: "calming-mask", skin: ["sensitive"], name: draft("Cooling calming mask"), group: "correct", shape: "tube", d: draft("A cooling botanical mask for skin that feels irritated or flushed.") },
  { id: "clay-mask", skin: ["oily", "acne"], name: draft("Clay mask"), group: "correct", shape: "tube", d: draft("A clay mask with hydroxy acids for oily skin and congested pores.") },
  { id: "recovery-moisturizer", skin: ["sensitive", "dry"], name: draft("Recovery moisturizer"), group: "correct", shape: "bottle", d: draft("A calming moisturizer for sensitive skin, often used after a procedure.") },
  { id: "smoothing-serum", skin: ["dry"], name: draft("Smoothing serum"), group: "correct", shape: "dropper", d: draft("A hydrating serum for skin that feels rough.") },
  { id: "resurfacing-serum", skin: ["all"], name: draft("Resurfacing serum"), group: "correct", shape: "dropper", d: draft("A resurfacing serum for dull-looking skin.") },
  { id: "niacinamide-moisturizer", skin: ["mature"], name: draft("Niacinamide moisturizer"), group: "correct", shape: "pump", d: draft("A daily moisturizer with niacinamide.") },
  { id: "peptide-serum", skin: ["mature"], name: draft("Peptide serum"), group: "correct", shape: "dropper", d: draft("A peptide serum for lines from facial expressions.") },
  { id: "peptide-cream", skin: ["mature", "dry"], name: draft("Peptide cream"), group: "correct", shape: "jar", d: draft("A peptide cream for lines from facial expressions, for drier skin.") },
  { id: "barrier-cream", skin: ["dry", "mature"], name: draft("Barrier repair cream"), group: "correct", shape: "jar", d: draft("A rich cream with ceramides, cholesterol and fatty acids for dry, mature skin.") },
  { id: "rich-cream", skin: ["mature", "dry"], name: draft("Rich cream for mature skin"), group: "correct", shape: "jar", d: draft("A rich cream for mature skin.") },
  { id: "mature-eye-cream", skin: ["mature"], name: draft("Eye cream for mature skin"), group: "correct", shape: "jar", d: draft("An eye cream for mature skin around the eyes.") },
  { id: "eye-balm", skin: ["dry"], name: draft("Rich eye balm"), group: "correct", shape: "jar", d: draft("A rich eye cream for dry skin around the eyes.") },
  { id: "neck-cream", skin: ["mature"], name: draft("Neck and chest cream"), group: "correct", shape: "jar", d: draft("A cream for the neck and chest.") },
  { id: "lip-treatment", skin: ["all"], name: draft("Antioxidant lip treatment"), group: "correct", shape: "tube", d: draft("An antioxidant treatment for dry lips.") },
  // Moisturize
  { id: "moisturizer-dry", skin: ["dry"], name: draft("Moisturizer, normal to dry skin"), group: "moisturize", shape: "tube", d: draft("A moisturizer for normal to dry skin.") },
  { id: "moisturizer-oily", skin: ["oily"], name: draft("Oil-free moisturizer"), group: "moisturize", shape: "tube", d: draft("A light, oil-free moisturizer for normal to oily skin.") },
  { id: "hydrating-gel", skin: ["all"], name: draft("Hydrating gel"), group: "moisturize", shape: "dropper", d: draft("An oil-free gel with hyaluronic acid and vitamin B5.") },
  { id: "hydrating-mask", skin: ["all"], name: draft("Hydrating gel mask"), group: "moisturize", shape: "tube", d: draft("A hydrating gel mask with vitamin B5.") },
  // Protect
  { id: "sunscreen-tinted", skin: ["all"], name: draft("Tinted mineral sunscreen SPF 50"), group: "protect", shape: "tube", d: draft("A tinted mineral sunscreen for daily use.") },
  { id: "sunscreen-matte", skin: ["oily"], name: draft("Matte mineral sunscreen SPF 50"), group: "protect", shape: "tube", d: draft("An untinted mineral sunscreen with a matte finish.") },
  { id: "sunscreen-sensitive", skin: ["sensitive", "oily", "acne"], name: draft("Light sunscreen SPF 50"), group: "protect", shape: "tube", d: draft("A light sunscreen for sensitive, redness-prone or oily skin.") },
];

export const skinProduct = (id: string): SkinProduct => {
  const p = skinProducts.find((x) => x.id === id);
  if (!p) throw new Error(`skincare.ts: unknown product ${id}`);
  return p;
};

export const skincareCopy = {
  eyebrow: draft("Skincare we carry"),
  title: draft("Skincare, chosen with you."),
  lead: draft(
    "These are the kinds of products we carry at the clinic. Your nurse can help you pick what suits your skin and your treatment plan, and gives you prices at your visit.",
  ),
  buyTitle: draft("How to buy"),
  buy: draft("Ask at any visit, or call us to check what is in stock. Your nurse gives you prices, plus HST. We do not sell online."),
  noDesc: draft("Ask our nurses about this product."),
  inRegimen: draft("In the regimen"),
  regimensLink: draft("See the regimens"),
  listTitle: draft("Everything we carry, by step."),
  countUnit: draft("products"),
  filterLabel: draft("Skin type"),
  filterNote: draft("A starting point. Your nurse helps you choose for your skin."),
  showing: (n: number, type: string) => draft(`${n} products for ${type.toLowerCase()} skin`),
  showingAll: (n: number) => draft(`All ${n} products`),
  note: draft("We sell these products and earn from their sale. Buying them is never a condition of treatment. Stock can vary, so call before you come in for one product."),
  photoAlt: (name: string) => draft(name),
  seeAll: draft("See all the skincare we carry"),
  bookConsult: draft("Book a complimentary consult"),
  bandSub: draft("A consult starts with screening. If a product or treatment is not right for you, we say so and suggest what is."),
};
