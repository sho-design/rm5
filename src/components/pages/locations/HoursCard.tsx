"use client";

import { useEffect, useState } from "react";
import { Dot } from "@/components/ui";
import { cn } from "@/lib/cn";
import { locationsCopy } from "@/content/about";
import { holidayLocal, upcomingClosures } from "@/lib/holidays";
import { closureDates, openStatus, shortRange, torontoNow } from "@/lib/hours";

/** The next holiday closure when it is within two weeks: "Dec 26 to Jan 1". */
function closureSoon(now: Date): string | null {
  const [c] = upcomingClosures(now, 1);
  return c && c.date.getTime() - now.getTime() < 14 * 86400000 ? closureDates(c) : null;
}

/**
 * Hours table. For the open clinic it also shows a live open-now dot and
 * status line, computed on the client so static pages never go stale.
 */
export function HoursCard({ hours, live }: { hours: [string, string][]; live: boolean }) {
  const [status, setStatus] = useState<{ text: string; open: boolean; today: number; holiday: string | null; soon: string | null } | null>(null);

  useEffect(() => {
    if (!live) {
      setStatus(null);
      return;
    }
    const tick = () => {
      const now = torontoNow();
      setStatus({ ...openStatus(now), today: (now.getDay() + 6) % 7, holiday: holidayLocal(now), soon: closureSoon(now) });
    };
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, [live]);

  return (
    <div id={live ? "hours" : undefined} className="flex scroll-mt-24 flex-col gap-2.5 rounded-card border border-border bg-card px-5 py-5 md:px-7 md:py-6">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-[13px] font-semibold text-muted">{locationsCopy.hours}</span>
        {status ? (
          <span className="flex items-center gap-2 text-[13px] font-semibold" aria-live="polite">
            <Dot color={status.open ? "var(--status-open)" : "var(--border-strong)"} />
            {status.text}
          </span>
        ) : null}
      </div>
      {status?.soon ? (
        <p className="rounded-[12px] bg-[color:var(--status-warning-bg)] px-3.5 py-2.5 text-[14px] font-semibold text-sun-ink">
          {locationsCopy.holidayClosed(status.soon)}
        </p>
      ) : null}
      {hours.map(([d, t], i) => {
        const today = status?.today === i;
        return (
          <div key={d} className={cn("flex justify-between gap-4 text-[14px]", today && "font-semibold")}>
            <span className="font-medium">
              {d}
              {/* Bold alone did not mark today for a low-vision tester (round 25, Rosa). */}
              {today ? <span className="ml-2 rounded-chip bg-sun px-2 py-0.5 text-[13px] font-semibold text-ink">{locationsCopy.today}</span> : null}
            </span>
            <span className={cn("whitespace-nowrap text-right", today && t !== "Closed" && !status?.holiday ? "text-primary" : "text-muted")}>{today && status?.holiday ? "Closed" : shortRange(t)}</span>
          </div>
        );
      })}
    </div>
  );
}
