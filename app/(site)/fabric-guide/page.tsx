import { BASE_YARN, fabricGuide, fabricGuideSeo, type FabricValue } from "@/data/fabrics";
import { rfqHref } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { Rich } from "@/lib/rich";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { RatingBadge } from "@/components/ui/RatingBadge";
import { WovenPattern } from "@/components/ui/WovenPattern";

export const metadata = pageMetadata(fabricGuideSeo, "/fabric-guide");

/*
 * Responsive tables: a real <table> on md+; below md each row becomes a card and
 * each cell shows its column name from data-label (screen readers still get the table).
 */
const tableCls = "w-full border-collapse text-left max-md:block";
const theadCls = "max-md:sr-only";
const tbodyCls = "max-md:grid max-md:gap-4";
const trCls = "border-b border-line last:border-b-0 max-md:block max-md:rounded-2xl max-md:border max-md:bg-white max-md:p-5 max-md:last:border-b";
const tdCls =
  "px-5 py-4 align-top md:first:pl-6 max-md:flex max-md:items-start max-md:justify-between max-md:gap-4 max-md:px-0 max-md:py-2 max-md:before:shrink-0 max-md:before:text-sm max-md:before:text-grey max-md:before:content-[attr(data-label)]";

/** Cloth constructions have no fixed rating: show the text instead of a dot badge. */
function ResistanceCell({ value }: { value: FabricValue }) {
  if (value === BASE_YARN) return <span className="text-grey italic">{value}</span>;
  return <RatingBadge rating={value} />;
}

/** Fabric Selection Guide (brief §7). */
export default function FabricGuidePage() {
  const { comparison, specialOptions, beyond, problems, ctaBox } = fabricGuide;
  const [cFabric, cAcid, cAlkali, cTemp, cUsed] = comparison.columns;

  return (
    <>
      <PageHeader title={fabricGuide.h1} intro={fabricGuide.intro} crumbs={[{ label: "Fabric Guide" }]} />

      {/* 7.1 Material comparison */}
      <Section tone="white">
        <SectionHeading title={comparison.title} />
        <div className="mt-10 md:overflow-hidden md:rounded-[var(--radius-card)] md:border md:border-line">
          <table className={tableCls}>
            <caption className="sr-only">Filter fabric comparison: acid and alkali resistance, temperature and typical uses</caption>
            <thead className={theadCls}>
              <tr className="bg-forest text-white">
                {comparison.columns.map((c) => (
                  <th key={c} scope="col" className="px-5 py-4 font-heading text-sm font-semibold first:pl-6">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={tbodyCls}>
              {comparison.rows.map((r, i) => (
                <tr key={r.fabric} className={`${trCls} ${i % 2 ? "md:bg-offwhite" : "md:bg-white"}`}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-heading font-semibold text-charcoal md:pl-6 max-md:block max-md:border-b max-md:border-line max-md:px-0 max-md:pt-0 max-md:pb-3 max-md:text-lg"
                    data-label={cFabric}
                  >
                    {r.fabric}
                  </th>
                  <td className={`${tdCls} max-md:text-right`} data-label={cAcid}>
                    <ResistanceCell value={r.acid} />
                  </td>
                  <td className={`${tdCls} max-md:text-right`} data-label={cAlkali}>
                    <ResistanceCell value={r.alkali} />
                  </td>
                  <td
                    className={`${tdCls} max-md:text-right ${
                      r.temp === BASE_YARN ? "text-grey italic" : "font-medium whitespace-nowrap text-charcoal"
                    }`}
                    data-label={cTemp}
                  >
                    {r.temp}
                  </td>
                  <td className={`${tdCls} text-grey max-md:text-right`} data-label={cUsed}>
                    {r.usedFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-grey">{comparison.constructionNote}</p>
        <p className="mt-2 text-sm text-grey italic">{comparison.note}</p>

        {/* Special options */}
        <div className="mt-12 rounded-[var(--radius-card)] bg-tint p-6 sm:p-8">
          <h3 className="text-lg font-semibold">{specialOptions.title}</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {specialOptions.items.map((it) => (
              <li key={it} className="flex gap-3 leading-relaxed text-grey">
                <Icon name="check" className="mt-1 size-4 shrink-0 text-leaf-600" strokeWidth={2.5} />
                <span>
                  <Rich text={it} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 7.2 Beyond the material */}
      <Section tone="offwhite">
        <SectionHeading title={beyond.title} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {beyond.items.map((it) => (
            <li key={it} className="rounded-[var(--radius-card)] border border-line bg-white p-6 leading-relaxed text-grey sm:p-7">
              <Rich text={it} strongClassName="block font-heading text-lg font-semibold text-charcoal mb-2" />
            </li>
          ))}
        </ul>
      </Section>

      {/* 7.3 Common problems we solve */}
      <Section tone="white">
        <SectionHeading title={problems.title} />
        <div className="mt-10 md:overflow-hidden md:rounded-[var(--radius-card)] md:border md:border-line">
          <table className={tableCls}>
            <caption className="sr-only">Common filtration problems and what they usually mean</caption>
            <thead className={theadCls}>
              <tr className="bg-forest text-white">
                {problems.columns.map((c) => (
                  <th key={c} scope="col" className="px-5 py-4 font-heading text-sm font-semibold first:pl-6 md:w-1/2">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={tbodyCls}>
              {problems.rows.map((r, i) => (
                <tr key={r.problem} className={`${trCls} ${i % 2 ? "md:bg-offwhite" : "md:bg-white"}`}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-medium text-charcoal md:pl-6 max-md:block max-md:px-0 max-md:pt-0 max-md:pb-2 max-md:font-heading max-md:font-semibold"
                  >
                    {r.problem}
                  </th>
                  <td className="px-5 py-4 align-top text-grey max-md:block max-md:px-0 max-md:py-0">{r.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA box */}
        <div className="relative isolate mt-12 overflow-hidden rounded-[var(--radius-card)] bg-forest p-7 text-offwhite sm:p-10">
          <WovenPattern tone="dark" cols={4} rows={3} className="absolute top-1/2 -right-16 -z-10 w-80 -translate-y-1/2" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-offwhite/85">
              <Rich text={ctaBox.text} strongClassName="block font-heading text-2xl font-semibold text-white mb-1" />
            </p>
            <Button href={rfqHref("process-consultation")} size="lg" iconRight="arrow-right" className="self-start md:self-auto">
              {ctaBox.button}
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
