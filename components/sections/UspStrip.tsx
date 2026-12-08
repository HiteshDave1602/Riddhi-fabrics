import { usps } from "@/data/home";
import { Icon } from "@/components/ui/Icon";

/**
 * The 4 USPs (brief §1.2). Used directly under the Home hero (overlapping it)
 * and on every key product page (§5.0).
 */
export function UspStrip({ overlap = false, headingLevel = "h3" }: { overlap?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <div className={overlap ? "relative z-10 container-site -mt-16 sm:-mt-20" : ""}>
      {/* gap-px over a line-coloured background draws the dividers */}
      <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line shadow-card sm:grid-cols-2 lg:grid-cols-4">
        {usps.map((u) => (
          <li key={u.title} className="flex gap-4 bg-white p-6 sm:p-7">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-leaf/12 text-brand">
              <Icon name={u.icon} className="size-6" />
            </span>
            <div>
              <H className="text-[1.02rem] leading-snug font-semibold text-charcoal">{u.title}</H>
              <p className="mt-1.5 text-sm leading-relaxed text-grey">{u.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
