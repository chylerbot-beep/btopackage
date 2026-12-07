import type { Metadata } from 'next';
import Link from 'next/link';
import { BENCHMARK_VERIFIED_DATE } from '@/data/benchmarks';
import {
  normalizeWoodatesFirm,
  VERIFIED_WOODATES_PACKAGES,
  WOODATES_ENTITY,
} from '@/data/woodates';
import { createPublicServerClient } from '@/lib/supabase/server';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'HDB-Licensed Interior Design Firms Singapore | Btopackage.sg Directory',
  description:
    'Browse verified HDB-licensed interior design firms in Singapore. Compare HDB DRC licences, Google ratings, warranties, and 3-Room, 4-Room & 5-Room BTO packages.',
  alternates: {
    canonical: 'https://www.btopackage.sg/directory',
  },
};

type FirmRow = {
  id: string;
  name: string;
  slug: string;
  google_rating: number | null;
  google_review_count: number | null;
  hdb_license_number: string | null;
  hdb_license_verified: boolean | null;
  casetrust_accredited: boolean | null;
  known_for: string | null;
};

type ActivePackageLinkRow = {
  firm_id: string | null;
  flat_type: string | null;
  slug: string | null;
  price_nett: number | null;
};

const HDB_DRC_URL =
  'https://services2.hdb.gov.sg/webapp/BN31AWERRCMobile/BN31PListingContractor.jsp';

const BENCHMARK_FIRMS = [
  {
    name: 'Woodates Design & Build',
    status: 'Verified Partner',
    credentials: `HDB ${WOODATES_ENTITY.hdbLicenceNumber} · ${WOODATES_ENTITY.generalBuilderLicence}`,
    packages345: '$23,888 (3R) · $32,888 (4R) · $35,888 (5R) nett',
    scopeSummary:
      'Full move-in packages incl. vinyl LVT + screeding, E0 kitchen & bedroom wardrobes, doors, shower screens, basic electrical/plumbing & Nippon painting.',
    warranty: '24 months workmanship (in-house crew & SILC factory)',
    href: '/packages/4-room/woodates-4-room-signature',
    isExternal: false,
    linkLabel: 'View packages →',
  },
  {
    name: 'Earth Interior Design',
    status: 'Public 2026 Benchmark',
    credentials: 'Verify latest licence on HDB DRC',
    packages345: '$18,000–$20,000 (3R) · $19,500–$21,500 (4R) · $20,500–$22,500 (5R)',
    scopeSummary:
      'Standard base covers living tiles, bedroom vinyl, 20 ft kitchen & painting; wardrobes, doors, shower screens & electrical are quoted separately.',
    warranty: 'Not stated on public package page',
    href: 'https://www.earthinterior.sg/costs/bto',
    isExternal: true,
    linkLabel: 'earthinterior.sg ↗',
  },
  {
    name: 'Project Direct',
    status: 'Public 2026 Benchmark',
    credentials: 'HDB HB-06-6530E (listed on website)',
    packages345: '$15,000 (3R) · $15,500 (4R) · $16,000 (5R)',
    scopeSummary:
      'Excludes flooring (suited for OCS-IN flats); includes 20 ft kitchen + 10 ft sintered stone, 11 ft wardrobe, TV console, basic lighting points & painting.',
    warranty: '5 years workmanship',
    href: 'https://projectdirect.sg/bto-move-in-package/',
    isExternal: true,
    linkLabel: 'projectdirect.sg ↗',
  },
] as const;

const HDB_VERIFICATION_STEPS = [
  {
    title: '1. Confirm active HDB DRC registration (HB- licence)',
    detail:
      'Search the contractor’s exact legal company name or HB- licence number on the official HDB Directory of Renovation Contractors (DRC). Any firm carrying out HDB hacking, masonry, or wet works must hold an active listing.',
    linkHref: HDB_DRC_URL,
    linkLabel: 'Open official HDB DRC lookup tool ↗',
  },
  {
    title: '2. Match ACRA UEN and BCA General Builder Class 2 on your contract',
    detail:
      'Verify that the company name and ACRA UEN printed on the quotation, invoice, and deposit receipt match the licensed entity—not an unrelated marketing brand—and check General Builder Class 2 standing for builder works.',
    linkHref: null,
    linkLabel: null,
  },
  {
    title: '3. Audit line-by-line inclusions before comparing headline prices',
    detail:
      'Headline Singapore BTO packages vary by $15,000+ largely because some exclude flooring, bedroom wardrobes, doors, shower screens, or electrical wiring. Cross-check every quote against our 2026–2027 unit price guide and real contract breakdowns.',
    linkHref: null,
    linkLabel: null,
  },
  {
    title: '4. Tie payment milestones to verified physical site progress',
    detail:
      'Avoid front-loaded schedules. Standard progressive milestones split payments across signing/3D design (10–15%), start-work/material selection, tiling completion, carpentry delivery, and a final 5–10% handover retention.',
    linkHref: null,
    linkLabel: null,
  },
] as const;

export default async function DirectoryPage() {
  const supabase = createPublicServerClient({
    supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  const [{ data }, { data: activePackages }] = await Promise.all([
    supabase
      .from('id_firm')
      .select(
        'id, name, slug, google_rating, google_review_count, hdb_license_number, hdb_license_verified, casetrust_accredited, known_for',
      )
      .is('deleted_at', null)
      .eq('is_complete', true)
      .order('name', { ascending: true }),
    supabase
      .from('package')
      .select('firm_id, flat_type, slug, price_nett')
      .eq('status', 'active')
      .eq('package_type', 'bto')
      .is('deleted_at', null)
      .not('slug', 'is', null)
      .order('price_nett', { ascending: true }),
  ]);

  const firms = ((data ?? []) as FirmRow[]).map((f) => normalizeWoodatesFirm(f));
  const firmPackagePath = new Map<string, string>();
  for (const pkg of (activePackages ?? []) as ActivePackageLinkRow[]) {
    if (!pkg.firm_id || !pkg.flat_type || !pkg.slug?.trim()) continue;
    const candidatePath = `/packages/${pkg.flat_type}/${pkg.slug.trim()}`;
    const existing = firmPackagePath.get(pkg.firm_id);
    if (!existing || (pkg.flat_type === '4-room' && !existing.startsWith('/packages/4-room/'))) {
      firmPackagePath.set(pkg.firm_id, candidatePath);
    }
  }

  const directorySchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'HDB-Licensed Interior Design Firms Singapore',
    description:
      'Directory of verified HDB-licensed interior design firms and 2026 Singapore BTO package benchmarks on Btopackage.sg',
    url: 'https://www.btopackage.sg/directory',
    numberOfItems: firms.length,
    itemListElement: firms.map((firm, i) => {
      const pkgPath = firmPackagePath.get(firm.id);
      return {
        '@type': 'ListItem',
        position: i + 1,
        name: firm.name,
        ...(pkgPath ? { url: `https://www.btopackage.sg${pkgPath}` } : {}),
      };
    }),
  };

  return (
    <main className="min-h-screen bg-[#F9F7F4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(directorySchema) }}
      />

      {/* Hero */}
      <section className="w-full bg-[#1B4332] px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
            HDB Directory of Renovation Contractors (DRC) · Singapore
          </p>
          <h1
            className="mt-2 text-3xl font-extrabold text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            HDB-Licensed Interior Design Firms in Singapore
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/85">
            Compare verified HDB-licensed BTO renovation partners alongside live-checked 2026
            Singapore public package benchmarks. Every partner listing shows exact licence numbers,
            warranty terms, and line-by-line inclusions across 3-Room, 4-Room, and 5-Room BTO flats.
          </p>
        </div>
      </section>

      {/* Section 1: Verified Partner Firms */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          1. Verified HDB-Licensed Partner Firms ({firms.length})
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Partners listed below have verified HDB DRC registration and published line-by-line BTO
          package scopes. Contact firms directly via WhatsApp on each package page.
        </p>

        {firms.length === 0 ? (
          <p className="mt-4 text-[#6B7280]">No firms listed yet. Check back soon.</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {firms.map((firm) => {
              const pkgHref = firmPackagePath.get(firm.id);
              const isWoodates =
                firm.name.toLowerCase().includes('woodates') ||
                firm.slug.toLowerCase().includes('woodates');

              return (
                <li
                  key={firm.id}
                  className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className="text-xl font-bold text-[#1A1A1A]"
                          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
                        >
                          {firm.name}
                        </h3>
                        <span className="rounded-full bg-[#1B4332] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                          Verified Partner
                        </span>
                      </div>

                      {firm.known_for && (
                        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                          {firm.known_for}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        {firm.hdb_license_verified && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2.5 py-1 text-xs font-medium text-[#15803D]">
                            ✓ HDB Licensed
                            {firm.hdb_license_number ? ` · ${firm.hdb_license_number}` : ''}
                          </span>
                        )}
                        {isWoodates && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F0FDF4] px-2.5 py-1 text-xs font-medium text-[#15803D]">
                            ✓ {WOODATES_ENTITY.generalBuilderLicence}
                          </span>
                        )}
                        {firm.google_rating != null && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E0D8] bg-[#F9F7F4] px-2.5 py-1 text-xs font-medium text-[#374151]">
                            ★ {firm.google_rating.toFixed(1)} Google
                            {firm.google_review_count != null &&
                              ` (${firm.google_review_count === 40 ? '40+' : firm.google_review_count} reviews)`}
                          </span>
                        )}
                        {isWoodates && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E0D8] bg-[#F9F7F4] px-2.5 py-1 text-xs text-[#374151]">
                            {WOODATES_ENTITY.warrantyMonths}-Month Workmanship Warranty ·{' '}
                            {WOODATES_ENTITY.projectsCompleted} Completed Projects
                          </span>
                        )}
                      </div>

                      {isWoodates && (
                        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#F3EFE9] pt-4 text-xs text-[#4B5563] sm:grid-cols-2">
                          <div>
                            <p className="font-semibold text-[#1A1A1A]">
                              Factory, Crew &amp; Materials
                            </p>
                            <p className="mt-1 leading-relaxed">{WOODATES_ENTITY.factoryAndCrew}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-[#1A1A1A]">
                              Legal Entities &amp; Showrooms
                            </p>
                            <p className="mt-1 leading-relaxed">
                              {WOODATES_ENTITY.legalEntities.join(' · ')}. Showrooms:{' '}
                              {WOODATES_ENTITY.showrooms.join(' | ')}.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Direct package links */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F3EFE9] pt-4">
                    {isWoodates ? (
                      VERIFIED_WOODATES_PACKAGES.map((pkg) => (
                        <Link
                          key={pkg.slug}
                          href={`/packages/${pkg.flat_type}/${pkg.slug}`}
                          className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-[#F0F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:!text-white"
                        >
                          {pkg.flat_type.replace('-room', '-Room')} BTO — $
                          {pkg.price_nett.toLocaleString('en-SG')} nett →
                        </Link>
                      ))
                    ) : pkgHref ? (
                      <Link
                        href={pkgHref}
                        className="inline-flex min-h-[38px] items-center rounded-lg bg-[#1B4332] px-4 py-1.5 text-xs font-semibold !text-white"
                      >
                        View BTO Packages →
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Section 2: 2026 Public Singapore BTO Firm Benchmarks Table */}
      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-5xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            2. 2026 Singapore BTO Package Firms Side-by-Side Overview
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Verified partner listings compared alongside publicly published 2026 Singapore BTO
            package benchmarks (last checked {BENCHMARK_VERIFIED_DATE}). For trade-by-trade scope
            matrices, open the{' '}
            <Link href="/packages/3-room" className="font-semibold underline underline-offset-2">
              3-Room
            </Link>
            ,{' '}
            <Link href="/packages/4-room" className="font-semibold underline underline-offset-2">
              4-Room
            </Link>
            , or{' '}
            <Link href="/packages/5-room" className="font-semibold underline underline-offset-2">
              5-Room
            </Link>{' '}
            package comparisons.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="min-w-[820px] w-full border-collapse text-left text-xs sm:text-sm text-[#374151]">
              <caption className="sr-only">
                Directory comparison of HDB-licensed Singapore BTO interior design package firms in
                2026
              </caption>
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Firm &amp; Listing Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    HDB / Builder Credentials
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Published 3R / 4R / 5R Prices
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Scope Model &amp; Warranty
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">
                    Source
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8] tabular-nums">
                {BENCHMARK_FIRMS.map((firm) => (
                  <tr key={firm.name} className="bg-white">
                    <td className="px-4 py-3 align-top">
                      <p className="font-semibold text-[#1A1A1A]">{firm.name}</p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">{firm.status}</p>
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-[#374151]">
                      {firm.credentials}
                    </td>
                    <td className="px-4 py-3 align-top font-semibold text-[#1B4332]">
                      {firm.packages345}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-[#4B5563]">
                      <p>{firm.scopeSummary}</p>
                      <p className="mt-1 font-medium text-[#1A1A1A]">Warranty: {firm.warranty}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right align-top">
                      {firm.isExternal ? (
                        <a
                          href={firm.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#1B4332] underline underline-offset-2"
                        >
                          {firm.linkLabel}
                        </a>
                      ) : (
                        <Link
                          href={firm.href}
                          className="text-xs font-semibold text-[#1B4332] underline underline-offset-2"
                        >
                          {firm.linkLabel}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: How to Verify an HDB Renovation Contractor */}
      <section className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2
          className="text-2xl font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          3. How to Verify an HDB Renovation Contractor Before Paying a Deposit
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {HDB_VERIFICATION_STEPS.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-[#E5E0D8] bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-bold text-[#1A1A1A]">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">{step.detail}</p>
              {step.linkHref && step.linkLabel && (
                <p className="mt-2.5">
                  <a
                    href={step.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[24px] items-center text-xs font-semibold text-[#1B4332] underline underline-offset-2"
                  >
                    {step.linkLabel}
                  </a>
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-xs">
          <Link
            href="/price-guide"
            className="inline-flex min-h-[38px] items-center rounded-lg bg-[#1B4332] px-4 py-2 font-semibold !text-white"
          >
            Check 2026 &amp; 2027 Market Unit Rates →
          </Link>
          <Link
            href="/real-bto-costs"
            className="inline-flex min-h-[38px] items-center rounded-lg border border-[#1B4332] bg-white px-4 py-2 font-semibold text-[#1B4332]"
          >
            Inspect Real BTO Contract Breakdowns ($35K–$81K) →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1B4332] px-4 py-10 text-sm">
        <div className="mx-auto w-full max-w-5xl">
          <p
            className="mb-5 text-base font-bold text-white"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            BTOPACKAGE.SG
          </p>
          <nav className="mb-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Home
            </Link>
            <Link href="/packages/3-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              3-Room Packages
            </Link>
            <Link href="/packages/4-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              4-Room Packages
            </Link>
            <Link href="/packages/5-room" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              5-Room Packages
            </Link>
            <Link href="/price-guide" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Price Guide
            </Link>
            <Link href="/real-bto-costs" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Real BTO Costs
            </Link>
            <Link href="/directory" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Directory
            </Link>
            <Link href="/about" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              About
            </Link>
            <Link href="/privacy" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
              Privacy
            </Link>
            <Link href="/terms" className="!text-[rgba(255,255,255,0.75)] hover:!text-white">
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
