'use client';

import { useState } from 'react';
import Link from 'next/link';
import ComparisonTable from '@/components/ComparisonTable';
import { priceCategories, sources, type PriceCategory } from '@/data/price-guide';

function fmt(n: number): string {
  if (n >= 1000) return '$' + n.toLocaleString('en-SG');
  if (!Number.isInteger(n)) return '$' + n.toFixed(2);
  return '$' + n;
}

function AccordionSection({ category }: { category: PriceCategory }) {
  const [open, setOpen] = useState(true);

  return (
    <section id={`rate-${category.id}`} className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white">
      <h2 className="m-0">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-[#F9F7F4] transition-colors"
        >
          <span
            className="text-base font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            {category.title}
          </span>
          <span
            className="text-xl leading-none text-[#1B4332] transition-transform duration-200"
            style={{ display: 'inline-block', transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h2>

      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '2000px' : '0px' }}
        aria-hidden={!open}
      >
        <div className="px-5 pb-4">
          {category.unitNote && (
            <p className="border-b border-[#F3EFE8] py-2 text-xs text-[#4B5563]">
              {category.unitNote}
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Singapore {category.title} BTO renovation market rates for 2026 and 2027
              </caption>
              <thead>
                <tr className="border-b border-[#E5E0D8] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                  <th scope="col" className="py-2 pr-3">Scope Item</th>
                  <th scope="col" className="py-2 px-2 text-right">2026–2027 Rate</th>
                  <th scope="col" className="py-2 pl-2 text-right">Unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE8]">
                {category.items.map((item) => (
                  <tr key={item.label}>
                    <td className="py-3 pr-3 align-top text-[#1A1A1A]">
                      <p className="font-medium">{item.label}</p>
                      {item.note && (
                        <p className="mt-0.5 text-xs text-[#6B7280]">{item.note}</p>
                      )}
                    </td>
                    <td
                      className="whitespace-nowrap py-3 px-2 text-right align-top font-bold text-[#1B4332]"
                      style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
                    >
                      {fmt(item.low)} – {fmt(item.high)}
                    </td>
                    <td className="whitespace-nowrap py-3 pl-2 text-right align-top text-xs text-[#6B7280]">
                      {item.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex flex-wrap gap-3 border-t border-[#F3EFE8] pt-3 text-xs">
            <span className="text-[#6B7280]">Compare bundled packages:</span>
            <Link href="/packages/3-room" className="font-semibold text-[#1B4332] hover:underline">
              3-Room BTO →
            </Link>
            <Link href="/packages/4-room" className="font-semibold text-[#1B4332] hover:underline">
              4-Room BTO →
            </Link>
            <Link href="/packages/5-room" className="font-semibold text-[#1B4332] hover:underline">
              5-Room BTO →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

type FaqItem = { q: string; a: string };

const faqs: FaqItem[] = [
  {
    q: 'How much does a BTO renovation cost in Singapore in 2026 & 2027?',
    a: "Based on Qanvast's 2026 BTO data (341 projects) and MoneySmart's HDB Renovation Cost Guide, typical full custom BTO renovation budgets are: 3-Room $36,100–$52,500 · 4-Room $50,000–$61,800 · 5-Room $60,600–$82,400. Fixed nett packages from direct-factory HDB contractors start lower ($23,888 for 3-Room, $32,888 for 4-Room, $35,888 for 5-Room) depending on carpentry footage and optional add-ons.",
  },
  {
    q: 'What does "per foot run" mean in renovation quotes?',
    a: "Per foot run (pfr) refers to the length of a carpentry item measured in feet - not its area. A 10ft kitchen bottom cabinet at $150/pfr costs $1,500, regardless of its depth or height. It's the standard unit carpenters in Singapore use to quote cabinets, wardrobes, and countertops. Most quotes show measurements in millimetres - divide by 304.8 to convert to feet.",
  },
  {
    q: 'What is a reasonable carpentry rate in Singapore?',
    a: 'Kitchen cabinets are typically $150 to $200 per foot run for both top and bottom. Wardrobes range from $250 to $360 per foot run for casement doors and $300 to $380 for sliding doors. These rates cover solid plywood construction, laminate finish, soft-closing hinges, and drawer runners as standard inclusions.',
  },
  {
    q: 'How much does vinyl flooring cost for a BTO flat?',
    a: 'Vinyl LVT costs $5 to $8 per sqft for supply and installation. For a 4-room BTO with around 800 to 900 sqft of living and bedroom space, budget $4,000 to $7,200. Cement screeding ($4 to $6/sqft) and self-leveling compound ($2 to $3/sqft) are usually required first and quoted as separate line items.',
  },
  {
    q: 'How much should I budget for bathroom tiling in a new BTO?',
    a: "For a fresh BTO, bathroom tiling is a hack-and-relay job - there are no existing tiles to work around. Budget $3,100 to $4,700 per bathroom, which includes labour, materials, waterproofing, and tiles up to $3.50/sqft. Most 4-room and 5-room BTO flats have two bathrooms, so total tiling typically runs $6,200 to $9,400.",
  },
];

function FaqAccordion({ faq }: { faq: FaqItem }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white">
      <h3 className="m-0">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-3 px-5 py-4 text-left hover:bg-[#F9F7F4] transition-colors"
        >
          <span className="flex-1 text-sm font-semibold leading-snug text-[#1A1A1A]">
            {faq.q}
          </span>
          <span
            className="mt-0.5 shrink-0 text-xl leading-none text-[#1B4332] transition-transform duration-200"
            style={{ display: 'inline-block', transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h3>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '500px' : '0px' }}
        aria-hidden={!open}
      >
        <p className="px-5 pb-4 text-sm leading-relaxed text-[#4B5563]">{faq.a}</p>
      </div>
    </div>
  );
}

export default function PriceGuideClient() {
  return (
    <main className="min-h-screen bg-[#F9F7F4]">
      {/* Header */}
      <div className="mx-auto w-full max-w-2xl px-4 pb-4 pt-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#1B4332]">
          BTO Price Guide
        </p>
        <h1
          className="mb-2 text-3xl font-bold leading-tight text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          BTO Reno market rates in Singapore for 2026 &amp; 2027
        </h1>
        <p className="mb-2 text-sm leading-relaxed text-[#4B5563]">
          Current Singapore market rates for common BTO renovation works across 2026 and upcoming 2027 key collections. Prices combine publicly published contractor price lists and verified Singapore homeowner quotes.
        </p>
        <p className="mb-2 text-sm leading-relaxed text-[#4B5563]">
          Use these unit rates to benchmark itemised ID quotations and avoid overpaying on carpentry, flooring, tiling, or painting.
        </p>
        <p className="text-xs text-[#4B5563]">
          All prices exclude GST unless otherwise stated. · Last updated December 2026.
        </p>
      </div>

      {/* Answer-first total BTO budget summary table */}
      <div className="mx-auto w-full max-w-2xl px-4 pb-4">
        <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white">
          <div className="border-b border-[#E5E0D8] bg-[#F0F7F4] px-5 py-3">
            <h2
              className="text-sm font-bold text-[#1B4332]"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              At-a-Glance: Total BTO Renovation Budget in Singapore (2026 &amp; 2027)
            </h2>
          </div>
          <div className="overflow-x-auto px-5 py-3">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                Total Singapore BTO renovation budget by flat size for 2026 and 2027
              </caption>
              <thead>
                <tr className="border-b border-[#E5E0D8] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                  <th scope="col" className="py-2 pr-3">Flat Size</th>
                  <th scope="col" className="py-2 px-2">Full Custom Market Avg</th>
                  <th scope="col" className="py-2 pl-2">Verified Nett Package</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EFE8] tabular-nums">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/3-room" className="text-[#1B4332] underline underline-offset-2">
                      3-Room BTO
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-[#374151]">$36,100 – $52,500</td>
                  <td className="py-2.5 pl-2 font-semibold text-[#1B4332]">
                    <Link href="/packages/3-room/woodates-3-room-signature" className="underline underline-offset-2">
                      $23,888 nett
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/4-room" className="text-[#1B4332] underline underline-offset-2">
                      4-Room BTO
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-[#374151]">$50,000 – $61,800</td>
                  <td className="py-2.5 pl-2 font-semibold text-[#1B4332]">
                    <Link href="/packages/4-room/woodates-4-room-signature" className="underline underline-offset-2">
                      $32,888 nett (Flagship)
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/5-room" className="text-[#1B4332] underline underline-offset-2">
                      5-Room BTO
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-[#374151]">$60,600 – $82,400</td>
                  <td className="py-2.5 pl-2 font-semibold text-[#1B4332]">
                    <Link href="/packages/5-room/woodates-5-room-signature" className="underline underline-offset-2">
                      $35,888 nett
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto w-full max-w-2xl px-4 pb-4">
        <div className="flex flex-col gap-3 rounded-2xl bg-[#1B4332] px-5 py-5">
          <div>
            <p
              className="text-sm font-bold text-white"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              Compare BTO renovation packages.
            </p>
            <p className="mt-0.5 text-xs text-white/65">
              See what&apos;s included - and what&apos;s not - before you WhatsApp.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Link
              href="/packages/3-room"
              className="rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#1B4332] hover:bg-[#F9F7F4] transition-colors"
            >
              3-Room ($23,888) →
            </Link>
            <Link
              href="/packages/4-room"
              className="rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#1B4332] hover:bg-[#F9F7F4] transition-colors"
            >
              4-Room ($32,888) →
            </Link>
            <Link
              href="/packages/5-room"
              className="rounded-xl bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#1B4332] hover:bg-[#F9F7F4] transition-colors"
            >
              5-Room ($35,888) →
            </Link>
          </div>
        </div>
      </div>

      {/* Price accordions */}
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-4 pb-3">
        {priceCategories.map((cat) => (
          <AccordionSection key={cat.id} category={cat} />
        ))}
      </div>

      {/* Real contract breakdowns banner */}
      <div className="mx-auto w-full max-w-2xl px-4 pb-6">
        <div className="rounded-2xl border border-[#E5E0D8] bg-white px-5 py-4">
          <p className="text-sm leading-relaxed text-[#4B5563]">
            <span className="font-semibold text-[#1A1A1A]">Want to see real total bills?</span>{' '}
            Inspect three anonymised late-2026 Singapore BTO contracts ($35,365 to $81,385) with
            full trade-by-trade breakdowns and real VO gotchas in our{' '}
            <Link href="/real-bto-costs" className="font-semibold text-[#1B4332] underline underline-offset-2">
              Real BTO Cost Breakdowns ($35K–$81K) →
            </Link>
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
            Note: Aircon supply/installation is typically handled by aircon specialists rather than
            interior designers, and major structural hacking requires HDB approval and PE
            endorsement where applicable.
          </p>
        </div>
      </div>

      {/* Full-width apples-to-apples benchmark comparison */}
      <ComparisonTable heading="2026 & 2027 Singapore BTO Renovation Package Comparison (3-Room, 4-Room & 5-Room)" />

      {/* FAQ */}
      <section className="mx-auto w-full max-w-2xl px-4 pb-6">
        <h2
          className="mb-3 px-1 text-lg font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FaqAccordion key={faq.q} faq={faq} />
          ))}
        </div>
      </section>

      {/* Sources */}
      <div className="mx-auto w-full max-w-2xl px-4 pb-12">
        <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]">
          Sources
        </p>
        <ul className="flex flex-col gap-1.5">
          {sources.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#1B4332] underline underline-offset-2 hover:text-[#F59E0B] transition-colors"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-[#4B5563]">
          Prices are indicative and subject to market changes.
        </p>

        <div className="mt-5 rounded-xl border border-[#E5E0D8] bg-white p-4 text-xs leading-relaxed text-[#4B5563]">
          <p className="font-semibold text-[#1A1A1A]">Methodology &amp; Citing This Dataset (CC BY 4.0)</p>
          <p className="mt-1">
            Rates are cross-checked against real itemised late-2026 Singapore HDB BTO contracts
            ($35K–$81K) and published 2026 Singapore contractor price lists (reviewed quarterly ahead
            of HDB key collection cycles; prices exclude GST unless stated).
          </p>
          <p className="mt-2">
            Free to reuse under{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1B4332] underline underline-offset-2"
            >
              CC BY 4.0
            </a>{' '}
            with attribution link. Suggested citation:{' '}
            <code className="rounded bg-[#F3EFE9] px-1.5 py-0.5 text-[11px] text-[#1A1A1A]">
              Source: Btopackage.sg, &quot;BTO Reno Market Rates in Singapore (2026 &amp; 2027)&quot;, https://www.btopackage.sg/price-guide
            </code>
          </p>
          <p className="mt-2">
            <a
              href="/data/sg-bto-rates-2026-2027.csv"
              download
              className="inline-flex min-h-[24px] items-center font-semibold text-[#1B4332] underline underline-offset-2"
            >
              Download open CSV dataset (56 verified SG BTO unit rates) →
            </a>
          </p>
        </div>
      </div>

      <footer className="bg-[#1B4332] px-4 py-10 text-sm">
        <div className="mx-auto w-full max-w-3xl">
          <p
            className="mb-5 text-base font-bold text-white"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            BTOPACKAGE.SG
          </p>
          <nav className="mb-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/about" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              About
            </Link>
            <Link href="/price-guide" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Price Guide
            </Link>
            <Link href="/directory" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Directory
            </Link>
            <Link href="/packages/3-room" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              3-Room Packages
            </Link>
            <Link href="/packages/4-room" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              4-Room Packages
            </Link>
            <Link href="/packages/5-room" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              5-Room Packages
            </Link>
            <Link href="/privacy" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Terms
            </Link>
          </nav>
          <div className="flex flex-col gap-3 border-t border-[rgba(255,255,255,0.15)] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[rgba(255,255,255,0.5)]">
              © 2026 Btopackage.sg · Independent Singapore BTO renovation directory
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
