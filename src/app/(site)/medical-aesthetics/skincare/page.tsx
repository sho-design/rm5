import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { RelatedLinks } from "@/components/pages/topic/RelatedLinks";
import { aesSiblings } from "@/content/topics";
import { CtaBand, PageHeader } from "@/components/ui";
import { SkincareList } from "@/components/pages/aesthetics/SkincareList";
import { SkinRegimens } from "@/components/pages/aesthetics/AesPrograms";
import { MorningShield } from "@/components/pages/aesthetics/skinceuticals/MorningShield";
import { RoutineBuilder } from "@/components/pages/aesthetics/skinceuticals/RoutineBuilder";
import {
  ApplyAndCompare,
  CleanseCorrectProtect,
} from "@/components/pages/aesthetics/skinceuticals/SkinGuide";
import { divisions } from "@/content/divisions";
import { skincareCopy as c } from "@/content/skincare";
import { bookFor } from "@/lib/routes";

const baseMetadata: Metadata = {
  title: "Skincare we carry",
  description: `${c.title} ${c.lead}`,
};

export async function generateMetadata() {
  return pageMetadata("aesSkincare", baseMetadata);
}

/**
 * Skincare at the clinic, brand agnostic (Dec 2026): no brand names, product names or prices. For someone new to
 * skincare (Nov 2026): the three jobs of a routine, why an antioxidant serum goes under sunscreen (animated), a
 * routine builder from our regimens, how to apply and the vitamin C serums compared. Then every kind of product we
 * carry and our sales disclosure. Nothing is sold online.
 */
export default function SkincarePage() {
  const div = divisions.aesthetics;
  return (
    <>
      <PageHeader eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <CleanseCorrectProtect />
      <MorningShield />
      <RoutineBuilder />
      {/* The regimen cards (Nov 2026: moved here from Skin health plans, so home routines live on one page). */}
      <SkinRegimens seeAll={false} fold />
      <ApplyAndCompare />
      <SkincareList />
      <RelatedLinks {...aesSiblings("aesSkincare")} />
      <CtaBand
        title={div.footCta ?? ""}
        sub={c.bandSub}
        cta={c.bookConsult}
        ctaTo={bookFor("aesthetics", "consult")}
      />
    </>
  );
}
