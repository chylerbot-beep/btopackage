import type { Metadata } from 'next';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  BTO_FIELD_GOTCHAS,
  ELECTRICAL_UNIT_RATES,
  REAL_ADDON_BENCHMARKS,
  REAL_BTO_CONTRACTS,
  REAL_BTO_DATA_VERIFIED_DATE,
} from '@/data/real-bto-costs';
import { WOODATES_ENTITY } from '@/data/woodates';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Real Singapore BTO Renovation Cost Breakdowns ($35K–$81K, 2026 & 2027) | Btopackage.sg',
  description:
    'Inspect 3 real anonymised late-2026 Singapore BTO renovation contracts ($35,365 to $81,385), itemised electrical point rates, and real carpentry/hacking/glass add-on costs.',
  alternates: {
    canonical: 'https://www.btopackage.sg/real-bto-costs',
  },
  openGraph: {
    title: 'Real Singapore BTO Renovation Cost Breakdowns ($35K–$81K, 2026 & 2027)',
    description:
      'Real anonymised 4-Room & 5-Room Singapore BTO contract totals ($35,365, $60,560, $81,385), plus verified 2026–2027 electrical point and add-on rates.',
    url: 'https://www.btopackage.sg/real-bto-costs',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'article',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Real Singapore BTO Renovation Cost Breakdowns ($35K–$81K, 2026 & 2027)',
  description:
    'Anonymised trade-by-trade cost breakdowns from real 2026 Singapore 4-Room and 5-Room BTO contracts ($35,365 to $81,385) plus verified electrical and carpentry add-on rates.',
  datePublished: '2026-12-07',
  dateModified: REAL_BTO_DATA_VERIFIED_DATE,
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/real-bto-costs',
};

const datasetSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'Real Singapore BTO Renovation Contract Breakdowns & Electrical/VO Rates (2026 & 2027)',
  description:
    'Anonymised trade-by-trade totals from real late-2026 Singapore 4-Room and 5-Room BTO contracts ($35,365 to $81,385) plus verified electrical point and custom add-on rates.',
  url: 'https://www.btopackage.sg/real-bto-costs',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  dateModified: REAL_BTO_DATA_VERIFIED_DATE,
  spatialCoverage: 'Singapore',
  creator: {
    '@type': 'Organization',
    name: 'Btopackage.sg',
    url: 'https://www.btopackage.sg',
  },
  distribution: [
    {
      '@type': 'DataDownload',
      encodingFormat: 'text/csv',
      contentUrl: 'https://www.btopackage.sg/data/sg-bto-rates-2026-2027.csv',
    },
  ],
};

function fmtSgd(n: number) {
  return '$' + n.toLocaleString('en-SG');
}

export default function RealBtoCostsPage() {
  return (
    <main className="min-h-screen bg-[#F9F7F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />

      {/* Hero */}
      <section className="w-full bg-[#1B4332] px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
            Real 2026–2027 Singapore BTO Contract Data · Zero Fluff
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Real Singapore BTO Renovation Cost Breakdowns ($35K–$81K)
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            Base BTO packages in Singapore start at $23,888–$35,888, yet real finished 4-Room and
            5-Room BTO contracts typically land between $35,000 and $81,000+ once custom carpentry,
            bathroom overlays, glass doors, and electrical points are added. Below are three real,
            fully anonymised late-2026 Singapore HDB BTO contracts plus exact itemised unit rates.
          </p>
          <p className="mt-2 text-xs text-white/70">
            Data verified from real Singapore BTO contracts on {REAL_BTO_DATA_VERIFIED_DATE}. All
            homeowner identifiers removed.
          </p>
        </div>
      </section>

      {/* Section 1: Summary Spectrum Table */}
      <section className="mx-auto w-full max-w-5xl px-4 py-8">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          1. Three Real Late-2026 Singapore BTO Contracts Side by Side
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Compare how scope choices — retaining flooring vs. full 2-bathroom tile overlays vs.
          maximum custom E0 carpentry and 6-panel synchronised glass doors — drive real contract
          totals from $35,365 to $81,385.
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[780px] w-full border-collapse text-left text-sm text-[#374151]">
            <caption className="sr-only">
              Summary of three real anonymised late-2026 Singapore BTO renovation contracts
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Project (Anonymised)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Flat Size</th>
                <th scope="col" className="px-4 py-3 font-semibold">Scope Tier</th>
                <th scope="col" className="px-4 py-3 font-semibold">Primary Cost Drivers</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Contract Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
              {REAL_BTO_CONTRACTS.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-semibold text-[#1A1A1A]">
                    <a
                      href={`#${c.id}`}
                      className="inline-flex min-h-[24px] items-center text-[#1B4332] underline underline-offset-2"
                    >
                      {c.estate} ({c.period})
                    </a>
                  </td>
                  <td className="px-4 py-3">{c.flatLabel}</td>
                  <td className="px-4 py-3">{c.scopeTier}</td>
                  <td className="px-4 py-3 text-xs text-[#4B5563]">{c.keySpecs[0]} · {c.keySpecs[1]}</td>
                  <td className="px-4 py-3 text-right font-extrabold text-[#1B4332]">
                    {fmtSgd(c.totalSgd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Detailed Project Cards */}
      <section className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-8">
        {REAL_BTO_CONTRACTS.map((project) => (
          <article
            key={project.id}
            id={project.id}
            className="scroll-mt-20 overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D8] bg-[#F0F7F4] px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#1B4332]">
                  {project.flatLabel} · {project.estate} · {project.period}
                </p>
                <h3
                  className="mt-0.5 text-lg font-bold text-[#1A1A1A]"
                  style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
                >
                  {project.title}
                </h3>
              </div>
              <p className="text-2xl font-extrabold tabular-nums text-[#1B4332]">
                {fmtSgd(project.totalSgd)}
              </p>
            </div>

            <div className="p-5">
              <p className="text-sm leading-relaxed text-[#374151]">{project.summary}</p>

              <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <caption className="sr-only">
                    Trade-by-trade cost breakdown for {project.title}
                  </caption>
                  <thead className="bg-[#F9F7F4] text-[#4B5563]">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Trade Category</th>
                      <th scope="col" className="px-3 py-2.5 font-semibold">Verified Line-Item Scope</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-semibold">Subtotal (SGD)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
                    {project.categories.map((cat) => (
                      <tr key={cat.trade}>
                        <td className="px-3 py-2.5 align-top font-semibold text-[#1A1A1A]">
                          {cat.trade}
                        </td>
                        <td className="px-3 py-2.5 align-top text-[#4B5563]">{cat.details}</td>
                        <td className="whitespace-nowrap px-3 py-2.5 text-right align-top font-bold text-[#1B4332]">
                          {fmtSgd(cat.amountSgd)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#F0F7F4] font-bold">
                      <td className="px-3 py-2.5 text-[#1A1A1A]" colSpan={2}>
                        Total Contract Sum (Excl. optional per-point electrical)
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-right text-[#1B4332]">
                        {fmtSgd(project.totalSgd)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-2 text-xs text-[#374151]">
                  {project.keySpecs.map((spec) => (
                    <li
                      key={spec}
                      className="rounded-full border border-[#E5E0D8] bg-[#F9F7F4] px-3 py-1"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/packages/${project.flatType}`}
                  className="inline-flex min-h-[24px] items-center text-xs font-semibold text-[#1B4332] underline underline-offset-2"
                >
                  Compare {project.flatLabel} base packages →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Section 3: Real Add-On & VO Benchmark Table */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            2. Real 2026–2027 Singapore BTO Add-On &amp; Variation Order (VO) Prices
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            These real line-item upgrade prices explain why finished BTO projects commonly move from
            a $32,888–$35,888 base package to $45,000–$80,000+.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="min-w-[740px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
              <caption className="sr-only">
                Real 2026 and 2027 Singapore BTO add-on and variation order prices
              </caption>
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Upgrade / VO Item</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">2026–2027 Price</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Unit &amp; Real Contract Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
                {REAL_ADDON_BENCHMARKS.map((row) => (
                  <tr key={row.item}>
                    <td className="px-4 py-3 font-semibold text-[#1A1A1A]">{row.item}</td>
                    <td className="px-4 py-3 text-[#4B5563]">{row.category}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-[#1B4332]">
                      {row.priceRangeSgd}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4B5563]">
                      <span className="font-semibold text-[#1A1A1A]">{row.unit}</span> — {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 4: Electrical Point Rate Card */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          3. Itemised 2026–2027 Singapore BTO Electrical Point Rate Card
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Most Singapore renovation quotes bill electrical works by final site point count. Here are
          the exact verified 2026 unit rates per lighting, power, LED, fan, and data point.
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              Itemised 2026 and 2027 Singapore BTO electrical point rates
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Electrical Scope Item</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">2026–2027 Unit Rate</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Billing Unit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
              {ELECTRICAL_UNIT_RATES.map((rate) => (
                <tr key={rate.item}>
                  <td className="px-4 py-2.5 font-medium text-[#1A1A1A]">{rate.item}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right font-bold text-[#1B4332]">
                    {rate.priceRangeSgd}
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-right text-xs text-[#4B5563]">
                    {rate.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 5: Field Gotchas */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            4. Five Real BTO Quotation Gotchas to Check Before Signing
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {BTO_FIELD_GOTCHAS.map((g) => (
              <div key={g.title} className="rounded-xl border border-[#E5E0D8] bg-[#F9F7F4] p-4">
                <h3 className="text-sm font-bold text-[#1A1A1A]">{g.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{g.detail}</p>
              </div>
            ))}
          </div>

          {/* Pre-Qualified CTA */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1B4332] p-6 text-white sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
                Verified Partner · HDB {WOODATES_ENTITY.hdbLicenceNumber} · General Builder Class 2
              </p>
              <h2
                className="mt-1 text-xl font-bold text-white"
                style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
              >
                Planning a $30K–$80K+ BTO build? Get an itemised line-by-line quote.
              </h2>
              <p className="mt-1 text-sm text-white/80">
                WhatsApp {WOODATES_ENTITY.brandName} directly with your HDB floor plan to get exact
                carpentry dimensions, E0 specs, and a fixed milestone schedule.
              </p>
            </div>
            <WhatsAppButton
              phoneNumber={WOODATES_ENTITY.whatsappNumber}
              packageName="Custom BTO Renovation Quote"
              packageSlug="real-bto-costs"
              firmName={WOODATES_ENTITY.brandName}
              price={32888}
              flatType="4-room"
              showDisclaimer={false}
            />
          </div>

          <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-[#F9F7F4] p-4 text-xs leading-relaxed text-[#4B5563]">
            <p className="font-semibold text-[#1A1A1A]">Methodology &amp; Citing This Dataset (CC BY 4.0)</p>
            <p className="mt-1">
              Compiled from real itemised late-2026 Singapore HDB BTO contracts ($35,365 to $81,385)
              with all homeowner personal identifiers removed. Updated December 2026 and reviewed
              quarterly.
            </p>
            <p className="mt-2">
              Free to reference under{' '}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1B4332] underline underline-offset-2"
              >
                CC BY 4.0
              </a>{' '}
              with attribution link. Suggested citation:{' '}
              <code className="rounded bg-white px-1.5 py-0.5 text-[11px] text-[#1A1A1A]">
                Source: Btopackage.sg, &quot;Real Singapore BTO Renovation Cost Breakdowns (2026 &amp; 2027)&quot;, https://www.btopackage.sg/real-bto-costs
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
      </section>

      <footer className="bg-[#1B4332] px-4 py-10 text-sm">
        <div className="mx-auto w-full max-w-5xl">
          <p
            className="mb-5 text-base font-bold text-white"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            BTOPACKAGE.SG
          </p>
          <nav className="mb-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Home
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
            <Link href="/price-guide" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Price Guide
            </Link>
            <Link href="/real-bto-costs" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Real BTO Costs
            </Link>
            <Link href="/directory" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Directory
            </Link>
            <Link href="/about" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              About
            </Link>
            <Link href="/privacy" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-[rgba(255,255,255,0.7)] hover:text-white">
              Terms
            </Link>
          </nav>
          <div className="border-t border-[rgba(255,255,255,0.15)] pt-5">
            <p className="text-xs text-[rgba(255,255,255,0.5)]">
              © 2026 Btopackage.sg · Independent Singapore BTO renovation directory
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
