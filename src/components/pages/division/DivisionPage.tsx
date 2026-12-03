import type { Metadata } from "next";
import { CtaBand, Display, SmartLink } from "@/components/ui";
import { divisionPageCopy, divisions, infusionPage, infusionSub } from "@/content/divisions";
import { deepDives } from "@/content/deep";
import { site } from "@/content/site";
import type { DivisionKey, NavKey } from "@/content/types";
import { AboutTeaching } from "./AboutTeaching";
import { DeepDive } from "./DeepDive";
import { storyValues } from "@/content/about";
import { StoryValues } from "@/components/pages/story/StoryValues";
import { Hero } from "./Hero";
import { InfusionHero } from "./InfusionExtras";
import { AesFinder } from "@/components/pages/aesthetics/AesFinder";
import { DeepDiveChooser } from "./DeepDiveChooser";
import { ConcernPath } from "@/components/pages/infusion/extra/concern/ConcernPath";
import { Offer } from "./Offer";
import { SubNav } from "./SubNav";
import { PainNotice } from "./PainNotice";
import { painReferrals } from "@/content/pain-referrals";

/** Title and description for a division page from its H1 and lead. */
export function divisionMetadata(k: NavKey): Metadata {
  const d = divisions[k];
  const description = k === "infusion" ? infusionPage.hero.p : d.blurb;
  return { title: d.label, description };
}

/**
 * One template for the five division pages and the About landing page:
 * H1 + icon sub-nav, photo hero, "What we offer" bento, then the division's
 * deep dive (or, for About, the teaching clinic block and its closing band).
 * Infusion renders its own hero and grid (the drip builder follows the concern chooser in the deep dive), with links to the
 * drips, shots, concern and pricing pages under /infusion-therapy.
 */
export function DivisionPage({ k }: { k: NavKey }) {
  const d = divisions[k];
  const isInfusion = k === "infusion";
  const isAbout = k === "about";
  // While new Pain Centre referrals are paused, the hero does not invite them; the notice below says why.
  const painHelper = k === "pain" && painReferrals.open ? `Referrals by fax ${site.fax} or Ocean eReferral. Questions: ${site.phone}.` : undefined;

  return (
    <>
      {/* The division name is the page label (h1). Nov 2026 set it at 32px so it did not compete with the photo
          headline; Dec 2026 (clinic request) it is the 48px section size, still below the 56px photo headline. */}
      <header className="flex flex-col gap-4 px-4 pt-6 md:gap-7 md:px-content md:pt-12">
        <SmartLink to="home" className="text-[13px] font-medium text-muted md:hidden">
          ‹ {divisionPageCopy.home}
        </SmartLink>
        {isInfusion ? (
          <div className="flex items-end justify-between gap-8">
            <Display as="h1" size="sm">
              {d.label}
            </Display>
            <span className="hidden pb-1 text-[14px] text-muted md:block">{infusionPage.tagline}</span>
          </div>
        ) : (
          <Display as="h1" size="sm">
            {d.label}
          </Display>
        )}
        <SubNav items={isInfusion ? infusionSub : (d.sub ?? [])} label={d.label} division={isAbout ? undefined : k} />
      </header>

      {isInfusion ? (
        <>
          <InfusionHero />
          {/* Patient first: how you feel comes before any list of services. The By concern page merged in here
              (Nov 2026): each concern draws its route through the clinic and ends in one next step. */}
          <ConcernPath />
        </>
      ) : (
        <>
          {/* Above the photo so it is on the first screen (Dec 2026). */}
          {k === "pain" ? <PainNotice /> : null}
          <Hero
            img={d.img}
            alt={d.label}
            eyebrow={d.eyebrow}
            headline={d.headline}
            blurb={d.blurb}
            cta={d.cta}
            ctaTo={d.ctaPage ?? "book"}
            cta2={d.cta2}
            cta2To={d.cta2Page}
            helper={painHelper}
          />
          {/* Patient first: their concern or situation, then what we offer for it. */}
          {/* Aesthetics (Dec 2026): the area and concern picker answers on this page, without a click to the menu. */}
          {k === "aesthetics" ? <AesFinder /> : !isAbout ? <DeepDiveChooser k={k as DivisionKey} dive={deepDives[k as DivisionKey]} /> : null}
          <Offer services={d.services ?? []} division={k} />
        </>
      )}

      {isAbout ? (
        <>
          {/* What the clinic will not compromise on (the story page's values, Nov 2026). The story timeline and its
              history were removed: they were not clinic facts. */}
          <div id="story" className="scroll-mt-24">
            <StoryValues values={storyValues} />
          </div>
          <AboutTeaching />
          <CtaBand title={d.footCta ?? ""} cta="Contact us" ctaTo="contact" />
        </>
      ) : (
        <DeepDive k={k as DivisionKey} division={d} dive={deepDives[k as DivisionKey]} />
      )}
    </>
  );
}
