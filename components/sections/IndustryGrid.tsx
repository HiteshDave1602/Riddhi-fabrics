import Link from "next/link";
import { industries } from "@/data/industries";
import { Icon } from "@/components/ui/Icon";

/** Industries icon grid (brief §1.6). Each tile links to its section on /industries. */
export function IndustryGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
      {industries.map((ind) => (
        <li key={ind.slug}>
          <Link
            href={`/industries#${ind.slug}`}
            className="group flex h-full flex-col items-start gap-4 rounded-[var(--radius-card)] border border-line bg-white p-5 transition-all duration-200 hover:border-leaf/50 hover:shadow-card sm:p-6"
          >
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand text-white transition-colors group-hover:bg-leaf">
              <Icon name={ind.icon} className="size-6" />
            </span>
            <span className="font-heading text-[0.95rem] leading-snug font-semibold text-charcoal sm:text-base">{ind.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
