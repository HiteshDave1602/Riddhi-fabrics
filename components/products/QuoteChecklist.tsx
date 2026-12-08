import { quoteChecklist } from "@/data/products";
import { Icon } from "@/components/ui/Icon";

/**
 * "What to send for a quote" box (brief §5.0):
 * "To quote quickly, send us: [size item] · equipment make (if known) · material currently used ·
 *  process temperature and pH · quantity · a photo of your current bag or cloth."
 */
export function QuoteChecklist({ quoteItem }: { quoteItem: string }) {
  const items = quoteChecklist(quoteItem);
  return (
    <aside aria-labelledby="quote-checklist-title" className="rounded-[var(--radius-card)] border border-leaf/40 bg-offwhite p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-leaf text-white">
          <Icon name="check" className="size-5" strokeWidth={2.5} />
        </span>
        <h2 id="quote-checklist-title" className="text-xl font-semibold">
          What to send for a quote
        </h2>
      </div>
      <p className="mt-5 text-charcoal">To quote quickly, send us:</p>
      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={it} className="flex gap-2.5 leading-relaxed text-grey">
            <span aria-hidden="true" className="mt-[0.6rem] h-0.5 w-3 shrink-0 rounded-full bg-leaf" />
            {i === 0 ? <strong className="font-semibold text-charcoal">{it}</strong> : it}
          </li>
        ))}
      </ul>
    </aside>
  );
}
