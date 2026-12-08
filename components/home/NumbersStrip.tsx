import { numbers } from "@/data/home";
import { WovenPattern } from "@/components/ui/WovenPattern";

/** Numbers strip (brief §1.8). */
export function NumbersStrip() {
  return (
    <section aria-label="Riddhi Fabrics in numbers" className="relative isolate overflow-hidden bg-forest text-offwhite">
      <WovenPattern tone="dark" cols={4} rows={3} className="absolute top-1/2 -left-24 -z-10 w-[26rem] -translate-y-1/2" />
      <div className="container-site py-14 sm:py-16">
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <div
              key={n.label}
              className={`flex flex-col-reverse px-4 text-center sm:px-6 ${i % 2 === 1 ? "border-l border-white/15" : ""} ${
                i === 2 ? "lg:border-l lg:border-white/15" : ""
              }`}
            >
              {/* label first in the DOM (dt → dd), shown below the number */}
              <dt className="mt-3 flex items-center justify-center gap-2 text-sm text-offwhite/75 sm:text-base">
                <span className="h-px w-5 bg-leaf" aria-hidden="true" />
                {n.label}
              </dt>
              <dd className="font-heading text-[2rem] font-bold whitespace-nowrap text-white sm:text-5xl">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
