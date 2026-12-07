import type { Metadata } from 'next';
import Link from 'next/link';
import GuideFooter from '@/components/GuideFooter';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ELECTRICAL_UNIT_RATES } from '@/data/real-bto-costs';
import { WOODATES_ENTITY } from '@/data/woodates';

export const revalidate = 3600;

const VERIFIED_DATE = '2026-12-08';

export const metadata: Metadata = {
  title: 'Singapore BTO Electrical Cost Guide (2026–27) | Btopackage.sg',
  description:
    '2026–2027 Singapore BTO electrical cost guide & point planner for 3-Room, 4-Room & 5-Room flats. Verified per-point rates for lighting, 13A/20A sockets, LED strips & LAN.',
  alternates: {
    canonical: 'https://www.btopackage.sg/electrical-cost',
  },
  openGraph: {
    title: 'Singapore BTO Electrical & Lighting Cost Guide (2026–2027)',
    description:
      'Typical 3-Room, 4-Room, and 5-Room BTO electrical budgets ($2.2K–$6.2K+) plus 16 verified 2026–2027 per-point unit rates.',
    url: 'https://www.btopackage.sg/electrical-cost',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'article',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Singapore BTO Electrical & Lighting Cost Guide (2026–2027)',
  description:
    'Itemised 2026–2027 Singapore HDB BTO electrical point unit rates and realistic total electrical budgets for 3-Room, 4-Room, and 5-Room flats.',
  datePublished: VERIFIED_DATE,
  dateModified: VERIFIED_DATE,
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/electrical-cost',
};

const FLAT_ELECTRICAL_BUDGETS = [
  {
    flatSize: '3-Room BTO',
    typicalPoints: '25 – 40 total points',
    lightingAndFans: '10–14 lighting pts + 2–3 fan pts + installs',
    powerAndData: '8–12 × 13A sockets + 1–2 × 20A kitchen pts + 1–2 LAN',
    ledAndConceal: '2–3 LED carpentry runs + minimal wall concealment',
    estimatedTotal: '$2,200 – $3,400',
  },
  {
    flatSize: '4-Room BTO',
    typicalPoints: '40 – 60 total points',
    lightingAndFans: '14–20 lighting pts + 3–4 fan pts + installs',
    powerAndData: '12–18 × 13A sockets + 2 × 20A (hob/oven/heater) + 2–3 LAN',
    ledAndConceal: '3–5 LED runs (kitchen, TV, cove/corridor) + selective concealment',
    estimatedTotal: '$3,200 – $4,800',
  },
  {
    flatSize: '5-Room BTO',
    typicalPoints: '55 – 80+ total points',
    lightingAndFans: '18–26 lighting pts + 4–5 fan pts + installs',
    powerAndData: '16–24 × 13A sockets + 2–3 × 20A kitchen/oven/dryer + 3–4 LAN',
    ledAndConceal: '5–8 LED runs (island, dry pantry, display, wardrobes) + concealment',
    estimatedTotal: '$4,000 – $6,200+',
  },
] as const;

const ROOM_PLANNER_ROWS = [
  {
    room: 'Foyer & Living / Dining',
    recommendedPoints: '4–6 lighting/track pts, 1–2 ceiling fan pts, 3–4 double 13A sockets (TV wall + sofa + robot vacuum), 1–2 CAT6E LAN, 1–2 LED strip runs',
    commonMistake: 'Forgetting a hidden 13A socket inside the foyer shoe cabinet or under the TV console for robot vacuum/mesh router.',
  },
  {
    room: 'Kitchen & Service Yard',
    recommendedPoints: '2–3 lighting pts, 2 × 20A points (induction hob/built-in oven), 4–6 × 13A sockets (fridge, hood, water dispenser, microwave, washer/dryer), 1 under-cabinet LED run',
    commonMistake: 'Sharing high-wattage kitchen appliances (kettle, air fryer, steamer, oven) on a single 13A spur — causes frequent DB trips.',
  },
  {
    room: 'Master Bedroom',
    recommendedPoints: '3–4 lighting pts (including bedside switches/pendants), 1 ceiling fan pt, 4 × 13A double sockets (both bed sides + dresser + TV), 1 CAT6E LAN, optional wardrobe LED',
    commonMistake: 'Placing bedside 13A sockets too low so the bedframe headboard blocks phone chargers.',
  },
  {
    room: 'Common Bedrooms / Study (each)',
    recommendedPoints: '2 lighting pts, 1 ceiling fan pt, 2–3 × 13A double sockets (study desk + bedside), 1 CAT6E LAN data point for WFH stability',
    commonMistake: 'Skipping a dedicated CAT6E LAN point in the study room and relying on weak Wi-Fi through HDB bomb shelter walls.',
  },
  {
    room: 'Master & Common Bathrooms (each)',
    recommendedPoints: '1–2 IP-rated lighting pts, 1 × 20A storage heater point (if applicable), optional mirror cabinet LED + shaver/hairdryer socket outside splash zone',
    commonMistake: 'Omitting mirror-cabinet LED driver access, making future driver replacement require dismantling carpentry.',
  },
] as const;

const ELECTRICAL_TRAPS = [
  {
    title: '1. Why electrical is usually billed separately from base BTO packages',
    detail:
      'Most Singapore renovation quotes either exclude electrical works or include only basic lighting installs, billing all new points strictly by final site walk-through count. Always request the electrician’s full per-point rate card before signing your main contract.',
  },
  {
    title: '2. Wall concealment ($40/pt) vs surface PVC casing adds up fast',
    detail:
      'Chasing HDB concrete walls to conceal wiring adds ~$40 per point (plus touch-up plastering). Concealing 25 points adds ~$1,000 immediately — prioritise concealment on feature walls and keep utility/yard runs neat in trunking or inside carpentry.',
  },
  {
    title: '3. Plan cordless vacuum, router & dishwasher sockets before carpentry fabrication',
    detail:
      'Adding a power point inside a full-height cabinet or bomb-shelter pantry after carpentry is installed triggers messy VO2 rework. Mark appliance sockets directly on your 2D elevation drawings.',
  },
  {
    title: '4. LED strip lighting has three separate billable parts',
    detail:
      'An LED strip run normally involves: (a) supplying the LED & driver point ($50), (b) installing the strip in carpentry ($60) or false ceiling ($100), and (c) looping extra segments ($20/pt) — plus the LED strip/profile hardware itself if not supplied.',
  },
] as const;

export default function ElectricalCostPage() {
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
            Singapore HDB BTO Electrical &amp; Lighting Cost Guide · 2026 &amp; 2027
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Singapore BTO Electrical Cost Guide &amp; Point Planner (2026–2027)
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            <strong>Short answer:</strong> Expect to budget <strong>$2,200–$3,400</strong> for a
            3-Room BTO, <strong>$3,200–$4,800</strong> for a 4-Room BTO, and{' '}
            <strong>$4,000–$6,200+</strong> for a 5-Room BTO in Singapore (roughly 8–12% of a full
            renovation). Below are our 16 verified 2026–2027 per-point unit rates and a room-by-room
            point planner so you can audit any electrical quotation line by line.
          </p>
          <p className="mt-2 text-xs text-white/70">
            Updated {VERIFIED_DATE} · Based on verified 2026–2027 Singapore BTO electrical rate
            cards (supply + labour; light fixtures, fans, and smart switches supplied by homeowner).
          </p>
        </div>
      </section>

      {/* Section 1: Flat-size budget table */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          1. Typical 2026–2027 Singapore BTO Electrical Budgets by Flat Size
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[780px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              Typical 2026 and 2027 Singapore BTO electrical budgets for 3-Room, 4-Room, and 5-Room
              flats
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Flat Size</th>
                <th scope="col" className="px-4 py-3 font-semibold">Typical Point Count</th>
                <th scope="col" className="px-4 py-3 font-semibold">Lighting, Sockets &amp; LED Scope</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Est. Total (SGD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
              {FLAT_ELECTRICAL_BUDGETS.map((row) => (
                <tr key={row.flatSize}>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-bold text-[#1A1A1A]">
                    {row.flatSize}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-medium text-[#374151]">
                    {row.typicalPoints}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-[#4B5563]">
                    {row.lightingAndFans} · {row.powerAndData} · {row.ledAndConceal}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right align-top font-extrabold text-[#1B4332]">
                    {row.estimatedTotal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Verified 16-Item Unit Rate Card */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            2. Verified 2026–2027 Singapore BTO Electrical Unit Rate Card (16 Items)
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Use this benchmark table to sanity-check every line on your electrician’s quote. You can
            also download all 56 renovation &amp; electrical unit rates as an open CSV from our{' '}
            <Link href="/price-guide" className="font-semibold underline underline-offset-2">
              BTO Price Guide
            </Link>
            .
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
              <caption className="sr-only">
                Verified 2026 and 2027 Singapore BTO electrical unit rates per point
              </caption>
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Electrical Scope Item</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">2026–2027 Rate</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Unit</th>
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
        </div>
      </section>

      {/* Section 3: Room-by-Room Point Planner */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          3. Room-by-Room BTO Electrical Point Checklist
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[740px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              Room-by-room Singapore BTO electrical socket, lighting, and LAN planning checklist
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="w-48 px-4 py-3 font-semibold">Room / Zone</th>
                <th scope="col" className="px-4 py-3 font-semibold">Recommended Points to Plan</th>
                <th scope="col" className="px-4 py-3 font-semibold">Common Regret to Avoid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {ROOM_PLANNER_ROWS.map((row) => (
                <tr key={row.room}>
                  <td className="px-4 py-3 align-top font-semibold text-[#1A1A1A]">{row.room}</td>
                  <td className="px-4 py-3 align-top text-xs text-[#374151]">{row.recommendedPoints}</td>
                  <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{row.commonMistake}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: Cost Traps + CTA */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            4. Four Electrical Cost Traps to Check Before Signing Your Quote
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ELECTRICAL_TRAPS.map((trap) => (
              <div key={trap.title} className="rounded-xl border border-[#E5E0D8] bg-[#F9F7F4] p-4">
                <h3 className="text-sm font-bold text-[#1A1A1A]">{trap.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{trap.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1B4332] p-6 text-white sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
                Verified Partner · HDB {WOODATES_ENTITY.hdbLicenceNumber} · In-House Electricians
              </p>
              <h2
                className="mt-1 text-xl font-bold text-white"
                style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
              >
                Want a transparent per-point electrical schedule with your BTO package?
              </h2>
              <p className="mt-1 text-sm text-white/80">
                WhatsApp {WOODATES_ENTITY.brandName} with your HDB floor plan to get full carpentry
                and itemised electrical unit pricing upfront.
              </p>
            </div>
            <WhatsAppButton
              phoneNumber={WOODATES_ENTITY.whatsappNumber}
              packageName="BTO Renovation & Electrical Quote"
              packageSlug="electrical-cost"
              firmName={WOODATES_ENTITY.brandName}
              price={32888}
              flatType="4-room"
              showDisclaimer={false}
            />
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <Link
              href="/real-bto-costs"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 font-semibold text-[#1B4332]"
            >
              Inspect Real BTO Contract Breakdowns →
            </Link>
            <Link
              href="/bto-renovation-timeline"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
            >
              Week-by-Week Renovation Timeline →
            </Link>
            <a
              href="/data/sg-bto-rates-2026-2027.csv"
              download
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
            >
              Download Open CSV (56 Rates) ↓
            </a>
          </div>

          <div className="mt-6 rounded-xl border border-[#E5E0D8] bg-[#F9F7F4] p-4 text-xs leading-relaxed text-[#4B5563]">
            <p className="font-semibold text-[#1A1A1A]">Citing This Rate Card (CC BY 4.0)</p>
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
              <code className="rounded bg-white px-1.5 py-0.5 text-[11px] text-[#1A1A1A]">
                Source: Btopackage.sg, &quot;Singapore BTO Electrical Cost Guide (2026–2027)&quot;, https://www.btopackage.sg/electrical-cost
              </code>
            </p>
          </div>
        </div>
      </section>

      <GuideFooter />
    </main>
  );
}
