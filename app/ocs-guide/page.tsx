import type { Metadata } from 'next';
import Link from 'next/link';
import GuideFooter from '@/components/GuideFooter';
import WhatsAppButton from '@/components/WhatsAppButton';
import { WOODATES_ENTITY } from '@/data/woodates';

export const revalidate = 3600;

const VERIFIED_DATE = '2026-12-08';

export const metadata: Metadata = {
  title: 'HDB OCS-In vs OCS-Out Cost Guide (2026–27) | Btopackage.sg',
  description:
    'Should you opt in to HDB Optional Component Scheme (OCS)? Compare 2026–2027 HDB OCS prices vs open-market flooring, screeding, and door rates for 3R, 4R & 5R BTOs.',
  alternates: {
    canonical: 'https://www.btopackage.sg/ocs-guide',
  },
  openGraph: {
    title: 'HDB OCS-In vs OCS-Out Cost Guide (2026–2027)',
    description:
      'Compare HDB OCS flooring, internal doors, and sanitary fittings costs against 2026–2027 Singapore open-market renovation unit rates.',
    url: 'https://www.btopackage.sg/ocs-guide',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'article',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'HDB OCS-In vs OCS-Out Cost Comparison for Singapore BTO Flats (2026–2027)',
  description:
    'Itemised cost comparison between HDB Optional Component Scheme (OCS) and open-market Singapore renovation rates for 3-Room, 4-Room, and 5-Room BTO flats.',
  datePublished: VERIFIED_DATE,
  dateModified: VERIFIED_DATE,
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/ocs-guide',
};

const OCS_VS_MARKET_ROWS = [
  {
    flatSize: '3-Room BTO (~65 sqm / ~550 sqft floorable)',
    hdbOcsEst: '$5,000 – $7,500',
    marketVinylAndDoors: '$8,100 – $12,300',
    marketTileMixAndDoors: '$9,600 – $14,800',
    keyTakeaway: 'HDB OCS is cheaper upfront and CPF-payable; opt out only if you plan custom large-format tiles or seamless vinyl throughout.',
  },
  {
    flatSize: '4-Room BTO (~90 sqm / ~750 sqft floorable)',
    hdbOcsEst: '$7,000 – $10,500',
    marketVinylAndDoors: '$10,200 – $15,600',
    marketTileMixAndDoors: '$12,200 – $18,900',
    keyTakeaway: 'Opting in saves ~$3K–$5K in cash outlay if you keep HDB tiles/doors; opting out avoids paying twice if you intend to replace doors or overlay vinyl.',
  },
  {
    flatSize: '5-Room BTO (~110 sqm / ~900 sqft floorable)',
    hdbOcsEst: '$9,000 – $13,000+',
    marketVinylAndDoors: '$11,800 – $18,000',
    marketTileMixAndDoors: '$14,300 – $22,000',
    keyTakeaway: 'Largest cash savings if you like HDB finishes; however, upgrading 5-Room bedrooms + living room to uniform vinyl/tiles is cleaner on bare OCS-Out slabs.',
  },
] as const;

const COMPONENT_BREAKDOWN = [
  {
    component: 'Living / dining floor finishes',
    ocsProvision: 'Polished porcelain / homogeneous tiles with matching skirting',
    openMarketRate: 'Screeding $4–$6/sqft + homogeneous tiles $7–$12/sqft (or vinyl LVT $5–$8/sqft + self-levelling $2–$3/sqft)',
    decisionRule: 'Opt IN if standard 600×600mm tiles work for you. Opt OUT if you want seamless whole-house vinyl, terrazzo, or large-format 800×800mm+ tiles.',
  },
  {
    component: 'Bedroom flooring (2–3 bedrooms)',
    ocsProvision: 'High-resilience vinyl strips with skirting',
    openMarketRate: 'Screeding $4–$6/sqft + 5mm LVT vinyl $5–$8/sqft (~$3,400–$5,300 for 380 sqft)',
    decisionRule: 'Opt IN if you accept HDB’s wood-tone shade. Opt OUT if you want custom herringbone, darker walnut, or zero transition strips across bedrooms and living.',
  },
  {
    component: 'Internal doors (4–5 doors)',
    ocsProvision: '2–3 laminated timber bedroom doors + 2 folding/swing bathroom doors',
    openMarketRate: 'Laminated bedroom doors $340–$500/door + toilet bifold/aluminium doors $450–$650/door (~$2,100–$2,800 total)',
    decisionRule: 'If you want fluted glass, slim-profile aluminium, or matching laminate bedroom doors, paying for HDB OCS doors only to discard them wastes ~$1,500–$2,500.',
  },
  {
    component: 'Bathroom sanitary fittings',
    ocsProvision: 'Wall-mounted wash basin with tap mixer, shower set/mixer, and WC suites',
    openMarketRate: 'Fittings $800–$2,000 + labour install ($150–$300 per bathroom/WC; LP/PUB separate)',
    decisionRule: 'HDB sanitary fittings are practical for tight budgets, though most custom BTO renovations swap at least the basin vanity and rainshower.',
  },
] as const;

const WHEN_TO_OPT_IN = [
  'You want to preserve cash on hand — HDB OCS is folded into your flat purchase price and payable via CPF Ordinary Account (OA) or HDB housing loan.',
  'You are happy with standard polished porcelain living-room tiles, neutral vinyl bedroom strips, and basic internal doors.',
  'You plan a shorter, lower-dust renovation focused mainly on kitchen carpentry, wardrobes, lighting, and painting (saving 2–3 weeks of wet screeding/curing time).',
  'Your flat is a PPVC or short-wait BTO block where finishes are pre-installed and cannot be opted out of.',
] as const;

const WHEN_TO_OPT_OUT = [
  'You plan to lay seamless whole-house vinyl LVT or custom large-format tiles (e.g. 750×1500mm or foyer pattern tiles) without hacking brand-new HDB tiles.',
  'You want uniform custom laminate bedroom doors, concealed bomb shelter panelling, and slim-profile frosted aluminium bathroom doors.',
  'You have a $35,000–$80,000+ custom renovation budget — paying HDB $7K–$13K for OCS finishes and then overlaying or replacing them costs more overall.',
  'You want your interior designer or contractor to level the entire concrete slab once before flooring and cabinetry alignment.',
] as const;

export default function OcsGuidePage() {
  return (
    <main className="min-h-screen bg-[#F9F7F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Hero */}
      <section className="w-full bg-[#1B4332] px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
            Singapore HDB BTO Buying &amp; Renovation Guide · 2026 &amp; 2027
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            HDB OCS-In vs OCS-Out: Exact 2026–2027 BTO Cost Comparison
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            <strong>Short answer:</strong> Opting <strong>IN</strong> to HDB’s Optional Component
            Scheme (OCS) typically costs <strong>$5,000–$7,500</strong> (3-Room),{' '}
            <strong>$7,000–$10,500</strong> (4-Room), or <strong>$9,000–$13,000+</strong> (5-Room)
            payable via CPF/housing loan — roughly <strong>$3,000–$6,000 cheaper in cash</strong>{' '}
            than hiring a private contractor for screeding, flooring, and 4–5 doors. Opt{' '}
            <strong>OUT</strong> only if you already plan to replace flooring or doors during your
            renovation so you do not pay twice.
          </p>
          <p className="mt-2 text-xs text-white/70">
            Updated {VERIFIED_DATE} · Cross-checked against verified 2026–2027 Singapore renovation
            unit rates. Check your BTO launch sales brochure Annex for exact unit-level OCS pricing.
          </p>
        </div>
      </section>

      {/* Section 1: Side-by-side Cost Table */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          1. HDB OCS Price vs Open-Market Renovation Cost (3-Room, 4-Room &amp; 5-Room)
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Open-market estimates below combine verified 2026–2027 Singapore rates for cement
          screeding ($4–$6/sqft), flooring (vinyl LVT $5–$8/sqft or homogeneous tiles $7–$12/sqft),
          internal bedroom &amp; toilet doors ($2,100–$2,800), and basic sanitary fitting installs.
          See full unit rates in our{' '}
          <Link href="/price-guide" className="font-semibold underline underline-offset-2">
            2026 &amp; 2027 BTO Price Guide
          </Link>
          .
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[820px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              2026 and 2027 HDB OCS estimated pricing versus Singapore open-market flooring and door
              renovation costs by BTO flat size
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">BTO Flat Size</th>
                <th scope="col" className="px-4 py-3 font-semibold">Est. HDB OCS (CPF / Loan)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Open Market: Vinyl + Doors (Cash)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Open Market: Tiles/Vinyl + Doors (Cash)</th>
                <th scope="col" className="px-4 py-3 font-semibold">Break-Even Verdict</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
              {OCS_VS_MARKET_ROWS.map((row) => (
                <tr key={row.flatSize}>
                  <td className="px-4 py-3 align-top font-semibold text-[#1A1A1A]">{row.flatSize}</td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-bold text-[#1B4332]">
                    {row.hdbOcsEst}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-semibold text-[#1A1A1A]">
                    {row.marketVinylAndDoors}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-semibold text-[#1A1A1A]">
                    {row.marketTileMixAndDoors}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{row.keyTakeaway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Component-by-component Breakdown */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            2. What HDB OCS Includes vs Open-Market Replacement Rates
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Note that HDB bathrooms, kitchens, and household shelters come with floor tiles as a
            standard provision regardless of OCS. Remember that{' '}
            <strong>your OCS selection at your flat booking appointment is final</strong> and cannot
            be changed later.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="min-w-[780px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
              <caption className="sr-only">
                Item-by-item comparison of HDB OCS provisions against open-market Singapore renovation
                rates
              </caption>
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Component</th>
                  <th scope="col" className="px-4 py-3 font-semibold">What HDB OCS Provides</th>
                  <th scope="col" className="px-4 py-3 font-semibold">2026–2027 Private Rate</th>
                  <th scope="col" className="px-4 py-3 font-semibold">How to Decide</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8]">
                {COMPONENT_BREAKDOWN.map((item) => (
                  <tr key={item.component}>
                    <td className="px-4 py-3 align-top font-semibold text-[#1A1A1A]">{item.component}</td>
                    <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{item.ocsProvision}</td>
                    <td className="px-4 py-3 align-top text-xs font-medium text-[#1B4332]">
                      {item.openMarketRate}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{item.decisionRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Opt In vs Opt Out Decision Matrix */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          3. Should You Opt In or Opt Out? Quick Checklist
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-[#1B4332]">Choose OCS-In When...</h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4B5563]">
              {WHEN_TO_OPT_IN.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#15803D]">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm">
            <h3 className="text-base font-bold text-[#1A1A1A]">Choose OCS-Out When...</h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4B5563]">
              {WHEN_TO_OPT_OUT.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#1B4332]">→</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hidden trap box */}
        <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-[#FFFBEB] p-5 text-xs leading-relaxed text-[#374151]">
          <p className="font-bold text-[#1A1A1A]">
            Important HDB 3-Year Bathroom Rule (Applies to Both OCS-In &amp; OCS-Out)
          </p>
          <p className="mt-1">
            Regardless of your OCS choice, HDB prohibits hacking or removing original bathroom floor
            and wall finishes for the first <strong>3 years</strong> from key collection to protect
            the waterproofing membrane. If you want new bathroom tiles on a new BTO, budget for{' '}
            <strong>tile overlay</strong> (~$3,650 per bathroom for floor + wall overlay) rather
            than hacking. Inspect real overlay totals in our{' '}
            <Link href="/real-bto-costs" className="font-semibold underline underline-offset-2">
              Real BTO Contract Breakdowns ($35K–$81K)
            </Link>
            .
          </p>
        </div>

        {/* Next step links + CTA */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1B4332] p-6 text-white sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
              Verified Partner · HDB {WOODATES_ENTITY.hdbLicenceNumber} · {WOODATES_ENTITY.bcaRegistration}
            </p>
            <h2
              className="mt-1 text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              Opted out of OCS? Compare full move-in BTO packages incl. flooring &amp; carpentry.
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Full nett packages from $23,888 (3-Room), $32,888 (4-Room), and $35,888 (5-Room) with
              screeding, vinyl LVT, E0 carpentry, and shower screens included.
            </p>
          </div>
          <WhatsAppButton
            phoneNumber={WOODATES_ENTITY.whatsappNumber}
            packageName="OCS-Out Full BTO Package Quote"
            packageSlug="ocs-guide"
            firmName={WOODATES_ENTITY.brandName}
            price={32888}
            flatType="4-room"
            showDisclaimer={false}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/packages/4-room"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            Compare 4-Room BTO Packages →
          </Link>
          <Link
            href="/bto-defect-check"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            30-Item BTO Defect Check Guide →
          </Link>
          <Link
            href="/electrical-cost"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            BTO Electrical Cost Planner →
          </Link>
        </div>

        <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-white p-4 text-xs leading-relaxed text-[#4B5563]">
          <p className="font-semibold text-[#1A1A1A]">Citing This Guide (CC BY 4.0)</p>
          <p className="mt-1">
            Free to reference under{' '}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1B4332] underline underline-offset-2"
            >
              CC BY 4.0
            </a>{' '}
            with attribution link:{' '}
            <code className="rounded bg-[#F9F7F4] px-1.5 py-0.5 text-[11px] text-[#1A1A1A]">
              Source: Btopackage.sg, &quot;HDB OCS-In vs OCS-Out Cost Guide (2026–2027)&quot;, https://www.btopackage.sg/ocs-guide
            </code>
          </p>
        </div>
      </section>

      <GuideFooter />
    </main>
  );
}
