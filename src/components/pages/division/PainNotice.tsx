import { painReferrals } from "@/content/pain-referrals";

/**
 * "Not accepting new referrals" banner for Pain Centre pages, shown while content/pain-referrals.ts has open: false.
 * Sunshine panel with a title, so the message never depends on colour alone.
 */
export function PainNotice({ lang = "en" }: { lang?: "en" | "vi" }) {
  if (painReferrals.open) return null;
  const title = lang === "vi" ? painReferrals.viNotice : painReferrals.notice;
  const sub = lang === "vi" ? painReferrals.viSub : painReferrals.sub;
  return (
    <section className="px-3 pt-4 md:px-gutter md:pt-8">
      <div role="note" className="flex flex-col gap-1.5 rounded-card bg-[color:var(--status-warning-bg)] p-5 text-primary md:p-6" data-theme="light">
        <p className="text-[17px] font-semibold leading-[1.4] md:text-[18px]">{title}</p>
        <p className="pretty max-w-[760px] text-[15px] leading-[1.55] text-secondary">{sub}</p>
      </div>
    </section>
  );
}
