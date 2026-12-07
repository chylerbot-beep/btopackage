import type { Metadata } from 'next';
import Link from 'next/link';
import GuideFooter from '@/components/GuideFooter';

export const revalidate = 3600;

const VERIFIED_DATE = '2026-12-08';

export const metadata: Metadata = {
  title: 'HDB BTO Defect Check Checklist (30 Items) | Btopackage.sg',
  description:
    'Free 30-item Singapore HDB BTO key-collection defect checklist covering hollow tiles, ponding tests, windows, electrical sockets, and HDB 1-year DLP reporting rules.',
  alternates: {
    canonical: 'https://www.btopackage.sg/bto-defect-check',
  },
  openGraph: {
    title: '30-Item HDB BTO Key Collection Defect Checklist (2026–2027)',
    description:
      'Step-by-step DIY BTO defect inspection checklist for Singapore homeowners before starting renovation, plus free downloadable CSV.',
    url: 'https://www.btopackage.sg/bto-defect-check',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'article',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: '30-Item Singapore HDB BTO Key Collection Defect Checklist (2026–2027)',
  description:
    'Room-by-room HDB BTO defect inspection checklist covering doors, hollow tiles, waterproofing ponding tests, windows, plumbing, electrical sockets, and HDB 1-year DLP rules.',
  datePublished: VERIFIED_DATE,
  dateModified: VERIFIED_DATE,
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/bto-defect-check',
};

const CHECKLIST_GROUPS = [
  {
    zone: '1. Main Entrance & Internal Doors (Items 1–3)',
    items: [
      { no: 1, item: 'Main door & metal gate alignment', check: 'Swing fully open/closed without scraping frame or floor; test locks, peephole, and door closer.', priority: 'High' },
      { no: 2, item: 'Door frame gaps & paintwork', check: 'Inspect timber frames for cracks, dents, uneven hinge gaps, or missing perimeter sealant.', priority: 'Medium' },
      { no: 3, item: 'Bedroom & toilet doors (OCS-In)', check: 'Test hinges, latches, door stoppers, warped panels, and clearance above floor finishes.', priority: 'High' },
    ],
  },
  {
    zone: '2. Living Room & Bedroom Floors (Items 4–7)',
    items: [
      { no: 4, item: 'Hollow floor tiles (OCS-In)', check: 'Tap all four corners and centre of every tile with a metal tapping rod; mark hollow tiles with masking tape.', priority: 'Critical' },
      { no: 5, item: 'Tile lippage & chipped edges', check: 'Check grout joints for raised edges, hairline cracks, chipped corners, or missing grout.', priority: 'High' },
      { no: 6, item: 'Bare concrete slab levelness (OCS-Out)', check: 'Check bare slab for deep structural cracks, spalling, or major slopes before private screeding.', priority: 'High' },
      { no: 7, item: 'Bedroom vinyl strips & skirting (OCS-In)', check: 'Walk over every plank to spot lifting seams, spongy hollow pockets, or skirting gaps.', priority: 'Medium' },
    ],
  },
  {
    zone: '3. Walls, Ceilings & Household Shelter (Items 8–11)',
    items: [
      { no: 8, item: 'Hairline wall cracks & skim coat', check: 'Shine a torchlight obliquely across walls to expose uneven plastering, hollows, or diagonal cracks.', priority: 'High' },
      { no: 9, item: 'Wall plumbness & 90° cabinetry corners', check: 'Check corners where kitchen cabinets and wardrobes sit with a spirit level or L-square.', priority: 'High' },
      { no: 10, item: 'Ceiling damp stains & spalling', check: 'Inspect ceiling corners below upper-floor toilets and service yard for water marks or flaking paint.', priority: 'Critical' },
      { no: 11, item: 'DB box & bomb shelter door', check: 'Confirm DB box door opens freely; test bomb shelter ventilation sleeves, rubber seal, and handle.', priority: 'High' },
    ],
  },
  {
    zone: '4. Windows & Service Yard (Items 12–15)',
    items: [
      { no: 12, item: 'Window casement & sliding alignment', check: 'Open and latch every window; check friction stays, handles, rivets, and weatherstrip gaskets.', priority: 'Critical' },
      { no: 13, item: 'Glass pane scratches & cracks', check: 'Inspect all panes in daylight for deep scratches, edge chips, or broken silicone beads.', priority: 'Medium' },
      { no: 14, item: 'Window waterproofing & exterior sill slope', check: 'Inspect perimeter silicone for gaps and confirm sills drain outward to prevent rainwater seepage.', priority: 'Critical' },
      { no: 15, item: 'Service yard floor gradient & floor trap', check: 'Pour water across the service yard floor to verify smooth drainage to the floor trap.', priority: 'High' },
    ],
  },
  {
    zone: '5. Kitchen (Items 16–19)',
    items: [
      { no: 16, item: 'Kitchen wall & floor hollow tiles', check: 'Tap every kitchen floor and wall tile for hollow pockets, hairline cracks, or loose grout.', priority: 'Critical' },
      { no: 17, item: 'Water inlet, bib tap & stopcock', check: 'Turn on water supply, test pressure, and wipe joints with dry tissue to detect slow drips.', priority: 'Critical' },
      { no: 18, item: 'Gas pipe bracket & cooking zone wall', check: 'Check town gas pipe bracket stability and wall surface around planned hob/hood area.', priority: 'Medium' },
      { no: 19, item: 'Kitchen floor drainage slope', check: 'Pour water near the sink/washing machine point to verify flow toward the floor trap without ponding.', priority: 'High' },
    ],
  },
  {
    zone: '6. Master & Common Bathrooms (Items 20–25)',
    items: [
      { no: 20, item: 'Bathroom floor ponding test', check: 'Pour a bucket of water in both shower and dry zones; check for stagnant puddles after 5 minutes.', priority: 'Critical' },
      { no: 21, item: 'Bathroom hollow floor & wall tiles', check: 'Tap all bathroom tiles thoroughly — HDB prohibits hacking bathroom finishes for 3 years, so HDB BSC must rectify before reno.', priority: 'Critical' },
      { no: 22, item: 'WC flushing & floor-base seal', check: 'Flush each toilet 3×; check cistern refill speed, flush strength, and leaks around the floor seal.', priority: 'Critical' },
      { no: 23, item: 'Basin tap mixer & bottle trap', check: 'Run tap full blast for 2 minutes; wipe flexible hoses and bottle trap with dry tissue.', priority: 'High' },
      { no: 24, item: 'Shower mixer pressure & seepage', check: 'Test shower pressure, hot/cold pipe caps, and inspect adjacent outer walls for dampness.', priority: 'High' },
      { no: 25, item: 'Bathroom top-hung window & louvres', check: 'Test window hinges, handles, and tight latching against rain ingress.', priority: 'Medium' },
    ],
  },
  {
    zone: '7. Electrical, Fibre & Aircon Ledge (Items 26–30)',
    items: [
      { no: 26, item: 'Every 13A power socket & switch', check: 'Test every outlet with a socket tester or phone charger; confirm faceplates sit flush on walls.', priority: 'Critical' },
      { no: 27, item: 'DB box RCCB safety trip test', check: 'Press the RCCB test button inside the DB box to verify the main safety switch trips cleanly.', priority: 'Critical' },
      { no: 28, item: 'Ceiling lighting points & doorbell', check: 'Verify ceiling lighting roses and main door chime match their corresponding wall switches.', priority: 'High' },
      { no: 29, item: 'Fibre TP & room LAN data ports', check: 'Inspect NetLink Trust fibre termination point (FTP) and room RJ45 ports for intact covers/wiring.', priority: 'Medium' },
      { no: 30, item: 'Aircon ledge drainage & key handover', check: 'Inspect aircon ledge railing/drain pipe; log all defects on the HDB Building Service Centre (BSC) form before signing off.', priority: 'High' },
    ],
  },
] as const;

const DIY_KIT = [
  'Metal tapping rod (or coin/umbrella handle) for hollow tile checks',
  'Blue painter’s masking tape + permanent marker (number every defect to match your BSC form)',
  'Bright torchlight (for oblique wall plaster & ceiling stain inspection)',
  'Socket polarity tester or cheap phone charger (test every 13A outlet)',
  '1-metre spirit level or marble (check floor gradient and cabinet wall plumbness)',
  'Bucket / large water bottle + dry kitchen tissues (ponding & plumbing leak tests)',
] as const;

export default function BtoDefectCheckPage() {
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
            HDB BTO Key Collection Guide · 1-Year Defects Liability Period (DLP)
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            30-Item Singapore HDB BTO Defect Check Checklist (2026–2027)
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            Every new HDB BTO flat comes with a <strong>1-year Defects Liability Period (DLP)</strong>{' '}
            from key collection, during which HDB’s Building Service Centre (BSC) rectifies building
            defects free of charge. Always complete your defect inspection and BSC rectification{' '}
            <strong>before</strong> starting renovation works — once your contractor overlays tiles,
            builds carpentry, or alters plumbing, proving original builder defects becomes difficult.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            <a
              href="/data/sg-bto-defect-checklist.csv"
              download
              className="inline-flex min-h-[38px] items-center rounded-lg bg-white px-4 py-2 font-semibold text-[#1B4332] shadow-sm hover:bg-[#F0F7F4]"
            >
              Download 30-Item Checklist (CSV / Excel) ↓
            </a>
            <span className="text-white/75">Updated {VERIFIED_DATE} · DIY-friendly</span>
          </div>
        </div>
      </section>

      {/* Essential DIY Kit + Timing Rule */}
      <section className="mx-auto w-full max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm">
            <h2
              className="text-lg font-bold text-[#1A1A1A]"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              What to Bring on Key Collection Day (DIY Kit)
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#4B5563]">
              {DIY_KIT.map((tool) => (
                <li key={tool} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#15803D]">✓</span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm">
            <h2
              className="text-lg font-bold text-[#1A1A1A]"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              DIY vs Third-Party Inspector: Cost &amp; Timing
            </h2>
            <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#4B5563]">
              <p>
                <strong>DIY inspection ($0):</strong> Takes 2–3 hours using the 30 checks below.
                Focus on <em>Critical</em> items (hollow tiles, bathroom ponding, window leaks,
                plumbing drips, and live electrical sockets).
              </p>
              <p>
                <strong>Independent defect inspector ($350–$650):</strong> Uses thermal cameras and
                moisture meters — most helpful for OCS-In flats with pre-laid tiles and vinyl.
              </p>
              <p>
                <strong>BSC turnaround time:</strong> Allow <strong>2–4 weeks</strong> after
                submitting your defect list to HDB BSC (plus a quick joint re-inspection) before
                your contractor begins wet works or carpentry. See the full schedule in our{' '}
                <Link
                  href="/bto-renovation-timeline"
                  className="font-semibold underline underline-offset-2"
                >
                  Week-by-Week BTO Renovation Timeline
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full 30-Item Table */}
      <section className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          Complete 30-Item Room-by-Room HDB BTO Defect Checklist
        </h2>

        {CHECKLIST_GROUPS.map((group) => (
          <div
            key={group.zone}
            className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-sm"
          >
            <div className="border-b border-[#E5E0D8] bg-[#F0F7F4] px-5 py-3">
              <h3
                className="text-base font-bold text-[#1B4332]"
                style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
              >
                {group.zone}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[680px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
                <caption className="sr-only">{group.zone} defect inspection checks</caption>
                <thead className="bg-[#F9F7F4] text-[#4B5563]">
                  <tr>
                    <th scope="col" className="w-12 px-4 py-2.5 font-semibold">#</th>
                    <th scope="col" className="w-60 px-4 py-2.5 font-semibold">Check Item</th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">What to Inspect &amp; Test</th>
                    <th scope="col" className="w-24 px-4 py-2.5 text-right font-semibold">Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {group.items.map((row) => (
                    <tr key={row.no}>
                      <td className="px-4 py-2.5 align-top font-bold tabular-nums text-[#1B4332]">
                        {row.no}
                      </td>
                      <td className="px-4 py-2.5 align-top font-semibold text-[#1A1A1A]">
                        {row.item}
                      </td>
                      <td className="px-4 py-2.5 align-top text-xs text-[#4B5563]">{row.check}</td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-right align-top">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            row.priority === 'Critical'
                              ? 'bg-[#FEE2E2] text-[#991B1B]'
                              : row.priority === 'High'
                                ? 'bg-[#FEF3C7] text-[#92400E]'
                                : 'bg-[#F3F4F6] text-[#4B5563]'
                          }`}
                        >
                          {row.priority}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Next step cross-links */}
        <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm">
          <h2
            className="text-lg font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Done with your defect check? Compare renovation costs next.
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
            Once HDB BSC clears your rectification list, compare line-by-line HDB-licensed BTO
            packages and verified 2026–2027 Singapore market unit rates before paying any deposit.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs">
            <Link
              href="/packages/4-room"
              className="inline-flex min-h-[38px] items-center rounded-lg bg-[#1B4332] px-4 py-2 font-semibold !text-white"
            >
              Compare 3R / 4R / 5R BTO Packages →
            </Link>
            <Link
              href="/price-guide"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 font-semibold text-[#1B4332]"
            >
              2026 &amp; 2027 BTO Price Guide →
            </Link>
            <Link
              href="/real-bto-costs"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 font-semibold text-[#1B4332]"
            >
              Real BTO Contract Breakdowns ($35K–$81K) →
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E0D8] bg-white p-4 text-xs leading-relaxed text-[#4B5563]">
          <p className="font-semibold text-[#1A1A1A]">Citing This Checklist (CC BY 4.0)</p>
          <p className="mt-1">
            Free to share and reference under{' '}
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
              Source: Btopackage.sg, &quot;30-Item HDB BTO Defect Check Checklist (2026–2027)&quot;, https://www.btopackage.sg/bto-defect-check
            </code>
          </p>
        </div>
      </section>

      <GuideFooter />
    </main>
  );
}
