import { Fragment } from 'react';
import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import {
  BTO_COMPARISON_ROWS,
  BENCHMARK_VERIFIED_DATE,
  type BenchmarkComparisonRow,
} from '@/data/benchmarks';
import { WOODATES_ENTITY } from '@/data/woodates';
import type { FlatType } from '@/lib/types';

type ComparisonTableProps = {
  flatType?: FlatType;
  heading?: string;
  subheading?: string;
  partnerDisclosure?: string | null;
  narrowContainer?: boolean;
};

type CellStatus = {
  kind: 'excluded' | 'varies' | 'included';
  badge?: string;
  rest: string;
};

const FLAT_GROUPS: Array<{ flatType: FlatType; label: string; anchorId: string }> = [
  { flatType: '3-room', label: '3-Room BTO', anchorId: 'compare-3-room' },
  { flatType: '4-room', label: '4-Room BTO', anchorId: 'compare-4-room' },
  { flatType: '5-room', label: '5-Room BTO', anchorId: 'compare-5-room' },
];

const DEFAULT_PARTNER_DISCLOSURE =
  'Disclosure: Btopackage.sg is free for homeowners. We may earn a partner referral fee if you confirm a renovation project with a Verified Partner, at no extra cost to you.';

function parseCellStatus(text: string): CellStatus {
  const excludedMatch = text.match(/^(Not in Standard|Not included|Excluded)(.*)$/i);
  if (excludedMatch) {
    return {
      kind: 'excluded',
      badge: excludedMatch[1],
      rest: excludedMatch[2],
    };
  }

  const variesMatch = text.match(/^(Not stated|Varies)(.*)$/i);
  if (variesMatch) {
    return {
      kind: 'varies',
      badge: variesMatch[1],
      rest: variesMatch[2],
    };
  }

  return {
    kind: 'included',
    rest: text,
  };
}

function countIncludedTrades(row: BenchmarkComparisonRow): number {
  const tradeFields = [
    row.flooringOcs,
    row.kitchen,
    row.wardrobes,
    row.doors,
    row.showerScreens,
    row.electrical,
    row.painting,
  ];
  return tradeFields.filter((field) => parseCellStatus(field).kind === 'included').length;
}

function ScopeCell({
  text,
  colLabel,
  isTrade = true,
}: {
  text: string;
  colLabel: string;
  isTrade?: boolean;
}) {
  const status = parseCellStatus(text);

  return (
    <td data-col={colLabel} className="px-3 py-3.5 align-top leading-relaxed">
      {status.kind === 'excluded' && (
        <div>
          <span className="inline-block rounded-md border border-[#FECACA] bg-[#FEF2F2] px-1.5 py-0.5 text-[11px] font-semibold text-[#991B1B]">
            {status.badge}
          </span>
          {status.rest ? <span className="text-[#374151]">{status.rest}</span> : null}
        </div>
      )}
      {status.kind === 'varies' && (
        <div>
          <span className="inline-block rounded-md border border-[#FDE68A] bg-[#FEF3C7] px-1.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
            {status.badge}
          </span>
          {status.rest ? <span className="text-[#374151]">{status.rest}</span> : null}
        </div>
      )}
      {status.kind === 'included' && (
        <div className="flex items-start gap-1.5">
          {isTrade && (
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
              fill="none"
            >
              <path
                d="M3.5 8.5 6.5 11.5 12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span className="text-[#1F2937]">{status.rest}</span>
        </div>
      )}
    </td>
  );
}

export default function ComparisonTable({
  flatType,
  heading,
  subheading,
  partnerDisclosure = DEFAULT_PARTNER_DISCLOSURE,
  narrowContainer = false,
}: ComparisonTableProps) {
  const showGrouped = !flatType;
  const groups = flatType
    ? FLAT_GROUPS.filter((g) => g.flatType === flatType)
    : FLAT_GROUPS;

  const displayFlatLabel = flatType
    ? `${flatType.split('-')[0]}-Room`
    : '3-Room, 4-Room & 5-Room';

  const defaultHeading = flatType
    ? `${displayFlatLabel} BTO Package Comparison (2026 Singapore)`
    : '2026 Singapore BTO Renovation Package Comparison (3-Room, 4-Room & 5-Room)';

  const defaultSubheading =
    'Apples-to-apples scope comparison across verified partner packages, publicly published 2026 Singapore BTO packages, and full-home market averages. Swipe horizontally on mobile — provider, price, and trade count stay pinned on the left.';

  const wideStickyEnabled = !narrowContainer;

  return (
    <section className="bg-white px-4 py-10">
      <div className={`mx-auto w-full ${narrowContainer ? 'max-w-full' : 'max-w-7xl'}`}>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="text-2xl font-bold text-[#1A1A1A]"
              style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
            >
              {heading ?? defaultHeading}
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-[#4B5563]">
              {subheading ?? defaultSubheading}
            </p>
          </div>
          <p className="shrink-0 text-xs font-medium text-[#4B5563]">
            Data verified: {BENCHMARK_VERIFIED_DATE}
          </p>
        </div>

        {showGrouped && (
          <nav
            aria-label="Jump to flat size comparison"
            className="mb-4 flex flex-wrap items-center gap-2"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
              Jump to:
            </span>
            {FLAT_GROUPS.map((group) => (
              <a
                key={group.anchorId}
                href={`#${group.anchorId}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#D1D5DB] bg-[#F9F7F4] px-4 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#F0F7F4]"
              >
                {group.label}
              </a>
            ))}
          </nav>
        )}

        <div
          className={`rounded-xl border border-[#E5E0D8] bg-white shadow-sm ${
            wideStickyEnabled ? 'overflow-x-auto xl:overflow-x-visible' : 'overflow-x-auto'
          }`}
        >
          <table
            className={`comparison-table ${
              wideStickyEnabled ? 'comparison-table--wide xl:min-w-full' : ''
            } min-w-[1040px] w-full border-collapse text-left text-xs text-[#374151]`}
          >
            <thead
              className={`bg-[#1B4332] text-white ${
                wideStickyEnabled ? 'xl:sticky xl:top-[54px] xl:z-20' : ''
              }`}
            >
              <tr>
                <th
                  scope="col"
                  className="sticky left-0 z-30 w-[184px] min-w-[184px] border-r border-white/15 bg-[#1B4332] px-3 py-3 font-semibold sm:w-[220px] sm:min-w-[220px]"
                >
                  Provider &amp; Price
                </th>
                <th scope="col" className="px-3 py-3 font-semibold">Flooring / OCS</th>
                <th scope="col" className="px-3 py-3 font-semibold">Kitchen</th>
                <th scope="col" className="px-3 py-3 font-semibold">Wardrobes</th>
                <th scope="col" className="px-3 py-3 font-semibold">Doors</th>
                <th scope="col" className="px-3 py-3 font-semibold">Shower Screens</th>
                <th scope="col" className="px-3 py-3 font-semibold">Electrical</th>
                <th scope="col" className="px-3 py-3 font-semibold">Painting</th>
                <th scope="col" className="px-3 py-3 font-semibold">Warranty</th>
                <th scope="col" className="px-3 py-3 font-semibold">Verification / Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {groups.map((group) => {
                const groupRows = BTO_COMPARISON_ROWS.filter(
                  (row) => row.flatType === group.flatType,
                );

                return (
                  <Fragment key={group.flatType}>
                    {showGrouped && (
                      <tr
                        id={group.anchorId}
                        className="scroll-mt-[110px] bg-[#F3EFE9]"
                      >
                        <th
                          colSpan={10}
                          scope="colgroup"
                          className="sticky left-0 z-10 bg-[#F3EFE9] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1B4332]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span>{group.label} Packages</span>
                            <Link
                              href={`/packages/${group.flatType}`}
                              className="inline-flex min-h-[24px] items-center text-[11px] font-semibold normal-case tracking-normal text-[#1B4332] underline underline-offset-2"
                            >
                              Open {group.label} guide →
                            </Link>
                          </div>
                        </th>
                      </tr>
                    )}

                    {groupRows.map((row) => {
                      const isMarketRow = row.id.startsWith('market-');
                      const includedCount = countIncludedTrades(row);
                      const rowBg = row.isVerifiedPartner
                        ? 'bg-[#F0F7F4]'
                        : isMarketRow
                          ? 'bg-[#F9FAFB]'
                          : 'bg-white';

                      return (
                        <tr key={row.id} className={rowBg}>
                          <th
                            scope="row"
                            className={`sticky left-0 z-10 w-[184px] min-w-[184px] border-r border-[#E5E0D8] px-3 py-3.5 align-top font-normal shadow-[2px_0_6px_-2px_rgba(0,0,0,0.08)] sm:w-[220px] sm:min-w-[220px] ${rowBg} ${
                              row.isVerifiedPartner ? 'border-l-4 border-l-[#1B4332]' : ''
                            }`}
                          >
                            <span className="sr-only">{row.flatLabel} — </span>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {row.isVerifiedPartner && (
                                <span className="inline-block rounded-full bg-[#1B4332] px-2 py-0.5 text-[10px] font-semibold text-white">
                                  Verified Partner
                                </span>
                              )}
                              {isMarketRow && (
                                <span className="inline-block rounded-full bg-[#E5E7EB] px-2 py-0.5 text-[10px] font-semibold text-[#374151]">
                                  Market benchmark
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-sm font-bold text-[#1A1A1A]">
                              {row.packageHref ? (
                                <Link
                                  href={row.packageHref}
                                  className="inline-flex min-h-[24px] items-center text-[#1B4332] underline underline-offset-2 hover:text-[#2D6A4F]"
                                >
                                  {row.providerName}
                                </Link>
                              ) : (
                                row.providerName
                              )}
                            </p>

                            <p className="text-xs text-[#4B5563]">{row.packageName}</p>

                            <p className="mt-2 text-base font-extrabold tabular-nums text-[#1B4332]">
                              {row.headlinePrice}
                            </p>

                            {row.priceNote && (
                              <p className="mt-0.5 text-xs leading-snug text-[#4B5563]">
                                {row.priceNote}
                              </p>
                            )}

                            {!isMarketRow && (
                              <div className="mt-2.5">
                                <p className="text-[11px] font-semibold tabular-nums text-[#374151]">
                                  {includedCount} of 7 trades included
                                </p>
                                <div
                                  aria-hidden="true"
                                  className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E0D8]"
                                >
                                  <div
                                    className="h-full rounded-full bg-[#15803D]"
                                    style={{ width: `${Math.round((includedCount / 7) * 100)}%` }}
                                  />
                                </div>
                              </div>
                            )}

                            {row.isVerifiedPartner && row.woodatesPrice && row.woodatesSlug && (
                              <div className="mt-3">
                                <WhatsAppButton
                                  phoneNumber={WOODATES_ENTITY.whatsappNumber}
                                  packageName={`${row.flatLabel} Package`}
                                  packageSlug={row.woodatesSlug}
                                  firmName={WOODATES_ENTITY.brandName}
                                  price={row.woodatesPrice}
                                  flatType={row.flatType}
                                  showDisclaimer={false}
                                  className="min-h-[44px] w-full justify-center px-3 py-2 text-xs font-semibold"
                                />
                              </div>
                            )}
                          </th>

                          <ScopeCell text={row.flooringOcs} colLabel="Flooring / OCS" />
                          <ScopeCell text={row.kitchen} colLabel="Kitchen" />
                          <ScopeCell text={row.wardrobes} colLabel="Wardrobes" />
                          <ScopeCell text={row.doors} colLabel="Doors" />
                          <ScopeCell text={row.showerScreens} colLabel="Shower Screens" />
                          <ScopeCell text={row.electrical} colLabel="Electrical" />
                          <ScopeCell text={row.painting} colLabel="Painting" />
                          <ScopeCell text={row.warranty} colLabel="Warranty" isTrade={false} />

                          <td data-col="Verification / Source" className="px-3 py-3.5 align-top leading-relaxed">
                            <p className="font-semibold text-[#1A1A1A]">{row.verificationStatus}</p>
                            <p className="mt-1 text-xs text-[#4B5563]">
                              {row.sourceUrl ? (
                                <a
                                  href={row.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[24px] items-center text-[#1B4332] underline underline-offset-2 hover:text-[#2D6A4F]"
                                >
                                  {row.sourceLabel}
                                </a>
                              ) : (
                                row.sourceLabel
                              )}
                            </p>
                            <p className="text-xs text-[#4B5563]">Verified {row.verifiedDate}</p>
                          </td>
                        </tr>
                      );
                    })}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
          Note: Public competitor packages are summarised strictly from their published 2026 Singapore webpages for scope transparency (flooring, wardrobes, doors, shower screens, and electrical points account for most headline price differences). Always confirm final written scope directly with your chosen firm.
        </p>

        {partnerDisclosure && (
          <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
            {partnerDisclosure}
          </p>
        )}
      </div>
    </section>
  );
}
