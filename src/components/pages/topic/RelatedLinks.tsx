import { Display, Section, SmartLink } from "@/components/ui";

/** A titled list of links to related pages: two columns of rows, each with a short line under the name. */
export function RelatedLinks({ title, items }: { title: string; items: { t: string; d: string; page: string }[] }) {
  return (
    <Section className="flex flex-col gap-5">
      <Display size="2xs">{title}</Display>
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {items.map((r) => (
          <SmartLink key={r.t} to={r.page} className="flex items-center justify-between gap-4 rounded-row border border-border bg-card px-5 py-4 transition-colors hover:border-sky">
            <span className="flex flex-col gap-0.5">
              <span className="text-[16px] font-semibold">{r.t}</span>
              <span className="text-[13px] text-muted">{r.d}</span>
            </span>
            <span aria-hidden className="text-[18px] text-link">
              ›
            </span>
          </SmartLink>
        ))}
      </div>
    </Section>
  );
}
