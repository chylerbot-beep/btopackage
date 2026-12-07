import type { Metadata } from 'next';
import Link from 'next/link';
import GuideFooter from '@/components/GuideFooter';
import WhatsAppButton from '@/components/WhatsAppButton';
import { WOODATES_ENTITY } from '@/data/woodates';

export const revalidate = 3600;

const VERIFIED_DATE = '2026-12-08';

export const metadata: Metadata = {
  title: 'HDB BTO Renovation Timeline & Permit Rules | Btopackage.sg',
  description:
    'Week-by-week Singapore HDB BTO renovation timeline (8–12 weeks), official HDB noisy-work hours, 3-month permit rules, VO waves, and 5-stage payment milestones.',
  alternates: {
    canonical: 'https://www.btopackage.sg/bto-renovation-timeline',
  },
  openGraph: {
    title: 'Singapore HDB BTO Renovation Timeline & Permit Rules (2026–2027)',
    description:
      'Step-by-step 8–12 week BTO renovation schedule from key collection and defect check to HDB permit, wet works, carpentry, and handover.',
    url: 'https://www.btopackage.sg/bto-renovation-timeline',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'article',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Singapore HDB BTO Renovation Timeline, Permit Rules & Working Hours (2026–2027)',
  description:
    'Complete week-by-week HDB BTO renovation schedule from key collection and BSC defect rectification to HDB permit approval, wet works, carpentry fabrication, and handover.',
  datePublished: VERIFIED_DATE,
  dateModified: VERIFIED_DATE,
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/bto-renovation-timeline',
};

const TIMELINE_STAGES = [
  {
    window: '2–3 Months Before Keys',
    phase: 'Design, Shortlisting & Budget Lock',
    duration: '4–8 weeks',
    works:
      'Compare HDB-licensed IDs/contractors, confirm OCS-In vs OCS-Out scope, lock 2D layout & 3D renders, and sign main renovation contract (typically 10–15% deposit).',
    keyDependency: 'Use exact HDB floor plan dimensions; verify HDB DRC licence before paying deposit.',
  },
  {
    window: 'Weeks 1 – 3 (Post-Keys)',
    phase: 'Key Collection, Defect Check & HDB BSC',
    duration: '2–4 weeks',
    works:
      'Open SP Group utilities, inspect flat using a 30-item defect checklist, submit defect list to HDB Building Service Centre (BSC), and verify rectification before works begin.',
    keyDependency: 'Do not hack, overlay tiles, or build cabinetry before BSC closes critical defects.',
  },
  {
    window: 'Week 3 – 4',
    phase: 'HDB Renovation Permit & Neighbour Notice',
    duration: '1–2 weeks',
    works:
      'Your HDB-registered contractor submits the HDB renovation permit (and PE endorsement if hacking an overhead service yard lintel/beam), serves 3–5 day written notice to neighbours, and lays floor protection.',
    keyDependency: 'New BTO permits allow 3 months to complete approved works (vs 1 month for resale).',
  },
  {
    window: 'Weeks 4 – 6',
    phase: 'Hacking, Screeding, Bathroom Overlays & Masonry',
    duration: '2–3 weeks',
    works:
      'Non-load-bearing yard wall hacking (Mon–Fri noisy hours only, max 3 consecutive days), cement screeding + curing, bathroom floor/wall tile overlays, shower kerbs, and kitchen mortar base.',
    keyDependency: 'VO1 (wet/site variation order) usually happens here after bare-site verification.',
  },
  {
    window: 'Weeks 6 – 7',
    phase: 'First-Fix Electrical, Aircon Trunking & False Ceiling',
    duration: '1–2 weeks',
    works:
      'Aircon piping & trunking run, first-fix electrical wiring/chasing, plumbing piping adjustments, false ceiling / L-boxes, and first coat of wall sealer/paint.',
    keyDependency: 'Walk through exact socket & lighting heights on-site before closing ceilings.',
  },
  {
    window: 'Weeks 7 – 9',
    phase: 'Final Carpentry Measurement & Factory Fabrication',
    duration: '2–3 weeks',
    works:
      'Carpentry team takes final millimetre site measurements after tiling/plastering cures; cabinets and wardrobes are fabricated off-site while laminate/hardware specs are confirmed.',
    keyDependency: 'VO2 (post-measurement carpentry additions like extra drawers/internal power points) locks here.',
  },
  {
    window: 'Weeks 9 – 11',
    phase: 'Flooring, Carpentry Install, Sintered Stone & Glass Doors',
    duration: '2–3 weeks',
    works:
      'Vinyl LVT installation, full kitchen/wardrobe/TV carpentry installation, quartz or sintered stone templating & installation (7–10 days after base cabinets), glass kitchen doors, shower screens, and bedroom/toilet doors.',
    keyDependency: 'Have exact hob, hood, sink, tap, oven, and fridge cutout specs on site before templating.',
  },
  {
    window: 'Weeks 11 – 12',
    phase: 'Second-Fix Electrical/Plumbing, Final Paint, Wash & Handover',
    duration: '1–2 weeks',
    works:
      'Install all light fixtures, ceiling fans, switches, sanitary wares (WC, basins, taps, heater), final paint touch-ups, chemical/post-reno cleaning, defect touch-up walk-through, and final 5–10% milestone payment.',
    keyDependency: 'Keep 5–10% retention until all carpentry alignments, silicone seals, and lighting work cleanly.',
  },
] as const;

const HDB_RULES_ROWS = [
  {
    rule: 'General renovation works (painting, carpentry, vinyl, electrical)',
    allowed: 'Monday to Saturday, 9:00 AM – 6:00 PM',
    prohibited: 'Sundays and Public Holidays',
  },
  {
    rule: 'Noisy works (hacking, heavy drilling, tile cutting, demolition)',
    allowed: 'Monday to Friday only, 9:00 AM – 5:00 PM (max 3 consecutive days; max 2 approved power tools)',
    prohibited: 'Saturdays, Sundays, Public Holidays & eves of major Public Holidays (NYD, CNY, Deepavali, Hari Raya Puasa, Christmas)',
  },
  {
    rule: 'HDB Renovation Permit completion window',
    allowed: '3 months from permit date for new BTO blocks (1 month for existing/resale blocks; 2 weeks for window-only works)',
    prohibited: 'Starting hacking or restricted works without HDB DRC permit approval',
  },
  {
    rule: 'New BTO bathroom finishes rule',
    allowed: 'Tile overlay over existing bathroom tiles (no hacking of original waterproofing)',
    prohibited: 'Hacking or removing original BTO bathroom floor/wall finishes for the first 3 years from key collection',
  },
  {
    rule: 'Neighbour written notice',
    allowed: 'Serve notice to immediate neighbours (adjacent, above, below) at least 3–5 days before starting works',
    prohibited: 'Unannounced noisy works or debris left in common corridors/lifts',
  },
] as const;

const STANDARD_MILESTONES = [
  { stage: '1. Signing & 3D Design', percent: '10% – 15%', trigger: 'Deposit upon contract confirmation and 3D design kick-off' },
  { stage: '2. Material Selection / Start-Work', percent: '30% – 35%', trigger: 'Upon material/laminate confirmation and start of wet/site works' },
  { stage: '3. Masonry & Tiling Complete', percent: '20% – 25%', trigger: 'Upon completion of screeding, tiling, and bathroom overlays' },
  { stage: '4. Carpentry Delivery & Install', percent: '20% – 25%', trigger: 'Upon delivery and installation of fabricated cabinetry and wardrobes' },
  { stage: '5. Final Handover', percent: '5% – 10%', trigger: 'Final retention paid only after joint defect rectification and key handover' },
] as const;

export default function BtoRenovationTimelinePage() {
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
            Singapore HDB BTO Project Planning · 2026 &amp; 2027
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Singapore HDB BTO Renovation Timeline &amp; Permit Rules (2026–2027)
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            <strong>Short answer:</strong> A typical Singapore HDB BTO renovation takes{' '}
            <strong>8 to 12 weeks</strong> from key collection to handover — including{' '}
            <strong>2–4 weeks</strong> for HDB BSC defect rectification plus{' '}
            <strong>6–8 weeks</strong> of active site works (shorter for OCS-In carpentry-only
            builds, longer for full bathroom overlays and custom glass/island kitchens).
          </p>
          <p className="mt-2 text-xs text-white/70">
            Updated {VERIFIED_DATE} · Reflects current HDB renovation working hours, 3-month BTO
            permit duration, and 3-year BTO bathroom waterproofing rules.
          </p>
        </div>
      </section>

      {/* Section 1: Week-by-Week Schedule */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          1. Week-by-Week Singapore BTO Renovation Schedule (8–12 Weeks)
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[820px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              Week-by-week Singapore HDB BTO renovation schedule from pre-key planning to handover
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="w-40 px-4 py-3 font-semibold">Timeline Window</th>
                <th scope="col" className="w-52 px-4 py-3 font-semibold">Stage &amp; Duration</th>
                <th scope="col" className="px-4 py-3 font-semibold">Key Works Completed</th>
                <th scope="col" className="px-4 py-3 font-semibold">Critical Check / VO Gate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {TIMELINE_STAGES.map((stage) => (
                <tr key={stage.phase}>
                  <td className="whitespace-nowrap px-4 py-3 align-top font-bold text-[#1B4332]">
                    {stage.window}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <p className="font-semibold text-[#1A1A1A]">{stage.phase}</p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{stage.duration}</p>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{stage.works}</td>
                  <td className="px-4 py-3 align-top text-xs font-medium text-[#1A1A1A]">
                    {stage.keyDependency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Official HDB Renovation Rules Table */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            2. HDB Renovation Working Hours, Permits &amp; BTO Restrictions
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Always engage a contractor listed in the official HDB Directory of Renovation
            Contractors (DRC) — see our{' '}
            <Link href="/directory" className="font-semibold underline underline-offset-2">
              HDB-Licensed Firm Directory &amp; DRC Lookup Guide
            </Link>
            .
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="min-w-[740px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
              <caption className="sr-only">
                Official HDB renovation working hours, noisy work limits, permit duration, and
                bathroom rules for Singapore BTO flats
              </caption>
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="w-60 px-4 py-3 font-semibold">HDB Rule Category</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Allowed / Requirement</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Prohibited / Watch-Out</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8]">
                {HDB_RULES_ROWS.map((row) => (
                  <tr key={row.rule}>
                    <td className="px-4 py-3 align-top font-semibold text-[#1A1A1A]">{row.rule}</td>
                    <td className="px-4 py-3 align-top text-xs text-[#15803D]">{row.allowed}</td>
                    <td className="px-4 py-3 align-top text-xs text-[#4B5563]">{row.prohibited}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Standard 5-Stage Payment Milestones + CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          3. Standard Progressive Payment Milestones for Singapore BTO Renovations
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Never pay 50% upfront before site works begin. Match each payment tranche to verifiable
          physical site progress:
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
            <caption className="sr-only">
              Standard 5-stage progressive payment milestones for Singapore HDB BTO renovations
            </caption>
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Milestone Stage</th>
                <th scope="col" className="px-4 py-3 font-semibold">Typical Share</th>
                <th scope="col" className="px-4 py-3 font-semibold">Verification Trigger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
              {STANDARD_MILESTONES.map((m) => (
                <tr key={m.stage}>
                  <td className="px-4 py-3 font-semibold text-[#1A1A1A]">{m.stage}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-[#1B4332]">
                    {m.percent}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4B5563]">{m.trigger}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1B4332] p-6 text-white sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
              Verified Partner · HDB {WOODATES_ENTITY.hdbLicenceNumber} · {WOODATES_ENTITY.generalBuilderLicence}
            </p>
            <h2
              className="mt-1 text-xl font-bold text-white"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              Collecting your BTO keys in the next 3–6 months? Lock your timeline early.
            </h2>
            <p className="mt-1 text-sm text-white/80">
              WhatsApp {WOODATES_ENTITY.brandName} with your floor plan and estimated key collection
              month for a fixed milestone schedule and line-by-line quote.
            </p>
          </div>
          <WhatsAppButton
            phoneNumber={WOODATES_ENTITY.whatsappNumber}
            packageName="BTO Timeline & Quote Planning"
            packageSlug="bto-renovation-timeline"
            firmName={WOODATES_ENTITY.brandName}
            price={32888}
            flatType="4-room"
            showDisclaimer={false}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/bto-defect-check"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            30-Item BTO Defect Checklist →
          </Link>
          <Link
            href="/ocs-guide"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            OCS-In vs OCS-Out Cost Guide →
          </Link>
          <Link
            href="/electrical-cost"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            Electrical Cost Planner →
          </Link>
          <Link
            href="/real-bto-costs"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            Real BTO Contracts ($35K–$81K) →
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
              Source: Btopackage.sg, &quot;Singapore HDB BTO Renovation Timeline &amp; Permit Rules (2026–2027)&quot;, https://www.btopackage.sg/bto-renovation-timeline
            </code>
          </p>
        </div>
      </section>

      <GuideFooter />
    </main>
  );
}
