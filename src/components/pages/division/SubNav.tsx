"use client";

import type { CSSProperties } from "react";
import { Icon, SmartLink, useHover } from "@/components/ui";
import type { SubNavItem } from "@/content/types";

function Tile({ item }: { item: SubNavItem }) {
  const { on, bind } = useHover();
  return (
    <SmartLink
      to={item.page}
      {...bind}
      className="flex flex-col items-center gap-2 rounded-tile border-[1.5px] border-transparent bg-[color:var(--sn-tint)] px-2 py-3.5 text-center text-[13px] font-semibold text-primary transition-colors duration-[250ms] hover:border-[color:var(--sn-accent)] md:min-w-[118px] md:gap-3 md:px-4 md:py-5 md:text-[14px]"
    >
      <span style={{ color: "var(--sn-accent)" }}>
        <Icon name={item.icon} stroke={1.25} animate={on} className="h-9 w-9 md:h-11 md:w-11" />
      </span>
      {item.label}
    </SmartLink>
  );
}

/**
 * Division sub-navigation (Dec 2026): tinted tiles in the service line's own colours, the pale tint behind and the
 * deep accent on the line pictogram, which plays its animation on hover or focus. The border turns the accent on
 * hover. Three-up grid on phones, one row on desktop. Without a division it falls back to the neutral card colours.
 */
export function SubNav({ items, label, division }: { items: readonly SubNavItem[]; label: string; division?: string }) {
  const vars = {
    "--sn-tint": division ? `var(--div-${division})` : "var(--surface-card)",
    "--sn-accent": division ? `var(--div-${division}-accent)` : "var(--text-primary)",
  } as CSSProperties;
  return (
    <nav aria-label={`${label} sections`} style={vars} className="grid grid-cols-3 gap-2 border-b border-border pb-4 md:flex md:flex-wrap md:gap-2.5 md:pb-7">
      {items.map((it) => (
        <Tile key={it.label} item={it} />
      ))}
    </nav>
  );
}
