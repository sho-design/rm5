import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  Eyebrow,
  Section,
  SmartLink,
  TextLink,
} from "@/components/ui";
import { regimens } from "@/content/programs";
import {
  skinFilters,
  skinGroups,
  skinProducts,
  skincareCopy as c,
  type SkinGroup,
  type SkinProduct,
  type SkinShape,
  type SkinType,
} from "@/content/skincare";
import { SkinFilter } from "./SkinFilter";
import { site } from "@/content/site";

const groups = Object.keys(skinGroups) as SkinGroup[];

/** Checked at build time: a photo shows once a file named after the product id is in public/images/skincare. */
function photoFor(id: string): string | null {
  const rel = `/images/skincare/${id}.webp`;
  return existsSync(path.join(process.cwd(), "public", rel)) ? rel : null;
}

/** A plain outline of the container, standing in until the product photo arrives. */
function Silhouette({ shape }: { shape: SkinShape }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg
      viewBox="0 0 80 120"
      className="h-[44px] w-auto text-lilac-text/60"
      aria-hidden
    >
      {shape === "dropper" ? (
        <>
          <rect x="22" y="44" width="36" height="66" rx="6" {...common} />
          <rect x="30" y="30" width="20" height="14" rx="2" {...common} />
          <path d="M33 30 V16 a7 7 0 0 1 14 0 V30" {...common} />
        </>
      ) : shape === "tube" ? (
        <>
          <path d="M20 16 H60 L54 96 H26 Z" {...common} />
          <rect x="28" y="96" width="24" height="14" rx="3" {...common} />
        </>
      ) : shape === "jar" ? (
        <>
          <rect x="12" y="58" width="56" height="44" rx="8" {...common} />
          <rect x="16" y="44" width="48" height="14" rx="4" {...common} />
        </>
      ) : shape === "pump" ? (
        <>
          <rect x="22" y="46" width="36" height="64" rx="7" {...common} />
          <path d="M34 46 V32 H46 V46 M40 32 V22 H56" {...common} />
        </>
      ) : (
        <>
          <rect x="22" y="40" width="36" height="70" rx="8" {...common} />
          <rect x="30" y="22" width="20" height="18" rx="3" {...common} />
        </>
      )}
    </svg>
  );
}

/** One compact row. The outline stands in for a photo without announcing a missing one. */
function Product({ p }: { p: SkinProduct }) {
  const img = photoFor(p.id);
  const inRegimens = regimens.filter((r) => r.items.includes(p.id));
  return (
    <li
      id={p.id}
      data-skin-types={p.skin.join(" ")}
      className="flex scroll-mt-28 items-start gap-3.5 rounded-[16px] border border-border bg-card p-3.5"
    >
      <span className="relative grid h-[60px] w-[52px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-lilac-tint">
        {img ? (
          <Image src={img} alt={c.photoAlt(p.name)} fill sizes="52px" className="object-contain p-1" />
        ) : (
          <Silhouette shape={p.shape} />
        )}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h3 className="text-[16px] font-semibold leading-[1.3]">{p.name}</h3>
        <p className="pretty text-[14px] leading-[1.45] text-secondary">{p.d ?? c.noDesc}</p>
        {inRegimens.length ? (
          <span className="text-[13px] text-muted">
            {c.inRegimen}:{" "}
            {inRegimens.map((r, i) => (
              <span key={r.k}>
                {i ? ", " : ""}
                <Link href={`#regimen-${r.k}`} className="font-semibold text-link hover:underline">
                  {r.t}
                </Link>
              </span>
            ))}
          </span>
        ) : null}
      </div>
    </li>
  );
}

const suits = (p: SkinProduct, k: string) => k === "any" || p.skin.includes("all") || p.skin.includes(k as SkinType);

/** Everything we carry, by type and grouped by the job it does, folded by step (Dec 2026: the photo cards ran 15 phone screens),
 * with how to buy. No brands or prices. */
export function SkincareList() {
  // Products shown under each skin type filter: those tagged with it, plus those that suit all skin.
  const countIn = (list: SkinProduct[]) => Object.fromEntries(skinFilters.map((f) => [f.k, list.filter((p) => suits(p, f.k)).length]));
  return (
    <>
      <Section id="products" className="scroll-mt-24">
        <SkinFilter counts={countIn(skinProducts)}>
          {groups.map((g, gi) => {
            const list = skinProducts.filter((p) => p.group === g);
            const n = countIn(list);
            return (
              <details key={g} id={`group-${g}`} open={gi === 0} className="group scroll-mt-28 border-b border-border">
                <summary className="flex min-h-[72px] cursor-pointer list-none items-center gap-4 py-3 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="font-display text-[22px] font-medium leading-[1.15] md:text-[26px]">{skinGroups[g].t}</span>
                    <span className="pretty text-[14px] leading-[1.45] text-secondary">{skinGroups[g].d}</span>
                  </span>
                  {/* One count per skin type; CSS shows the one for the chosen type. */}
                  {skinFilters.map((f) => (
                    <span key={f.k} data-count-for={f.k} className="shrink-0 text-[14px] font-semibold tabular-nums text-muted">
                      {n[f.k]}
                      <span className="sr-only"> {c.countUnit}</span>
                    </span>
                  ))}
                  <span aria-hidden className="w-4 text-center text-[20px] group-open:hidden">+</span>
                  <span aria-hidden className="hidden w-4 text-center text-[20px] group-open:inline">−</span>
                </summary>
                <ul className="grid grid-cols-1 gap-2.5 pb-6 md:grid-cols-2 xl:grid-cols-3">
                  {list.map((p) => (
                    <Product key={p.id} p={p} />
                  ))}
                </ul>
              </details>
            );
          })}
        </SkinFilter>
      </Section>
      <Section>
        <div className="flex flex-col gap-3 rounded-card bg-inverse p-6 text-on-inverse md:p-8">
          <Eyebrow tone="sun">{c.buyTitle}</Eyebrow>
          <p className="pretty max-w-[640px] text-[17px] leading-[1.55]">
            {c.buy}
          </p>
          <a
            href={site.phoneHref}
            className="w-fit text-[17px] font-semibold text-sun"
          >
            {site.phone}
          </a>
          <SmartLink to={"#regimens"} className="w-fit">
            <TextLink className="text-[15px] text-white">
              {c.regimensLink}
            </TextLink>
          </SmartLink>
          <p className="pretty max-w-[640px] pt-2 text-[13px] leading-[1.5] text-white/65">
            {c.note}
          </p>
        </div>
      </Section>
    </>
  );
}
