import type { Product } from "@/data/types";

/** "Used in" / "Options" / "Fabric options" chips (brief §5.0). */
export function ProductSpecs({ product, compact = false }: { product: Product; compact?: boolean }) {
  const label = "font-heading text-xs font-semibold tracking-[0.14em] text-leaf-600 uppercase";
  return (
    <dl className={compact ? "space-y-4" : "space-y-6"}>
      {product.usedIn && (
        <div>
          <dt className={label}>Used in</dt>
          <dd className="mt-1.5 leading-relaxed text-charcoal">{product.usedIn}</dd>
        </div>
      )}
      {product.options && product.options.length > 0 && (
        <div>
          <dt className={label}>Options</dt>
          <dd className="mt-2">
            <ul className="space-y-1.5">
              {product.options.map((o) => (
                <li key={o} className="flex gap-2.5 leading-relaxed text-charcoal">
                  <span aria-hidden="true" className="mt-[0.6rem] h-0.5 w-3 shrink-0 rounded-full bg-leaf" />
                  {o}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      )}
      {product.materials && (
        <div>
          <dt className={label}>{product.materials.label}</dt>
          <dd className="mt-2.5">
            <ul className="flex flex-wrap gap-2">
              {product.materials.items.map((m) => (
                <li key={m} className="rounded-full border border-brand/15 bg-tint px-3.5 py-1.5 text-sm font-medium text-brand">
                  {m}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      )}
    </dl>
  );
}
