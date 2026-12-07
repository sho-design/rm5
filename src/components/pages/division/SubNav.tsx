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
      className="rm-subnav-tile flex min-h-[44px] flex-col items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] border-transparent bg-[color:var(--sn-tint)] px-1 py-2.5 text-center text-[12px] font-semibold leading-[1.2] text-primary transition-colors duration-[250ms] hover:border-[color:var(--sn-accent)] md:min-w-[118px] md:gap-3 md:rounded-tile md:px-4 md:py-5 md:text-[14px]"
    >
      <span style={{ color: "var(--sn-accent)" }}>
        <Icon name={item.icon} stroke={1.25} animate={on} className="h-7 w-7 md:h-11 md:w-11" />
      </span>
      {item.label}
    </SmartLink>
  );
}

/**
 * Division sub-navigation (Dec 2026): tinted tiles in the service line's own colours, the pale tint behind and the
 * deep accent on the line pictogram, which plays its animation on hover or focus. The border turns the accent on
 * hover. Four across in compact tiles on phones (round 34: three rows of large tiles filled the first screen), one row on
 * desktop. Edges in high contrast and dark themes, and a darker rehab icon, live in globals.css. Without a division it falls back to the neutral card colours.
 */
export function SubNav({ items, label, division }: { items: readonly SubNavItem[]; label: string; division?: string }) {
  const vars = {
    "--sn-tint": division ? `var(--div-${division})` : "var(--surface-card)",
    "--sn-accent": division ? `var(--div-${division}-accent)` : "var(--text-primary)",
  } as CSSProperties;
  return (
    <nav aria-label={`${label} sections`} style={vars} data-division={division} className="rm-subnav grid grid-cols-4 gap-1.5 border-b border-border pb-4 md:flex md:flex-wrap md:gap-2.5 md:pb-7">
      {items.map((it) => (
        <Tile key={it.label} item={it} />
      ))}
    </nav>
  );
}
