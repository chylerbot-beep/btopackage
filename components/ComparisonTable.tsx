import Link from 'next/link';
import WhatsAppButton from '@/components/WhatsAppButton';
import { BTO_COMPARISON_ROWS, BENCHMARK_VERIFIED_DATE } from '@/data/benchmarks';
import { WOODATES_ENTITY } from '@/data/woodates';
import type { FlatType } from '@/lib/types';

type ComparisonTableProps = {
  flatType?: FlatType;
  heading?: string;
  subheading?: string;
};

export default function ComparisonTable({
  flatType,
  heading,
  subheading,
}: ComparisonTableProps) {
  const rows = flatType
    ? BTO_COMPARISON_ROWS.filter((row) => row.flatType === flatType)
    : BTO_COMPARISON_ROWS;

  const defaultHeading = flatType
    ? `${flatType.replace('-', '-').replace(/^(\d)-r/, '$1-R')} BTO Package Comparison (2026 Singapore)`
    : '2026 Singapore BTO Renovation Package Comparison (3-Room, 4-Room & 5-Room)';

  const defaultSubheading =
    'Apples-to-apples scope comparison across verified partner packages, publicly published 2026 Singapore BTO packages, and full-home market averages. Scroll horizontally on mobile to inspect every trade inclusion.';

  return (
    <section className="bg-white px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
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
          <p className="shrink-0 text-xs text-[#6B7280]">
            Data verified: {BENCHMARK_VERIFIED_DATE}
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
          <table className="min-w-[1120px] w-full border-collapse text-left text-xs text-[#374151]">
            <thead className="bg-[#1B4332] text-white">
              <tr>
                <th scope="col" className="px-3 py-3 font-semibold">Flat Size</th>
                <th scope="col" className="px-3 py-3 font-semibold">Headline Price</th>
                <th scope="col" className="px-3 py-3 font-semibold">Flooring / OCS</th>
                <th scope="col" className="px-3 py-3 font-semibold">Kitchen</th>
                <th scope="col" className="px-3 py-3 font-semibold">Wardrobes</th>
                <th scope="col" className="px-3 py-3 font-semibold">Doors</th>
                <th scope="col" className="px-3 py-3 font-semibold">Shower Screens</th>
                <th scope="col" className="px-3 py-3 font-semibold">Electrical</th>
                <th scope="col" className="px-3 py-3 font-semibold">Painting</th>
                <th scope="col" className="px-3 py-3 font-semibold">Warranty</th>
                <th scope="col" className="px-3 py-3 font-semibold">Verification Status / Source Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className={row.isVerifiedPartner ? 'bg-[#F0F7F4]' : 'bg-white'}
                >
                  <td className="px-3 py-3 align-top">
                    <p className="font-semibold text-[#1A1A1A]">{row.flatLabel}</p>
                    <p className="mt-1 font-bold text-[#1B4332]">
                      {row.packageHref ? (
                        <Link href={row.packageHref} className="underline underline-offset-2 hover:text-[#2D6A4F]">
                          {row.providerName}
                        </Link>
                      ) : (
                        row.providerName
                      )}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B7280]">{row.packageName}</p>
                    {row.isVerifiedPartner && (
                      <span className="mt-1.5 inline-block rounded-full bg-[#1B4332] px-2 py-0.5 text-[10px] font-semibold text-white">
                        Verified Partner
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 align-top">
                    <p className="font-bold text-[#1B4332]">{row.headlinePrice}</p>
                    {row.priceNote && (
                      <p className="mt-1 text-[11px] text-[#6B7280]">{row.priceNote}</p>
                    )}
                    {row.isVerifiedPartner && row.woodatesPrice && row.woodatesSlug && (
                      <div className="mt-2">
                        <WhatsAppButton
                          phoneNumber={WOODATES_ENTITY.whatsappNumber}
                          packageName={`${row.flatLabel} Package`}
                          packageSlug={row.woodatesSlug}
                          firmName={WOODATES_ENTITY.brandName}
                          price={row.woodatesPrice}
                          flatType={row.flatType}
                          showDisclaimer={false}
                          className="min-h-[34px] justify-center px-2.5 py-1.5 text-[11px]"
                        />
                      </div>
                    )}
                  </td>
                  <td className="px-3 py-3 align-top">{row.flooringOcs}</td>
                  <td className="px-3 py-3 align-top">{row.kitchen}</td>
                  <td className="px-3 py-3 align-top">{row.wardrobes}</td>
                  <td className="px-3 py-3 align-top">{row.doors}</td>
                  <td className="px-3 py-3 align-top">{row.showerScreens}</td>
                  <td className="px-3 py-3 align-top">{row.electrical}</td>
                  <td className="px-3 py-3 align-top">{row.painting}</td>
                  <td className="px-3 py-3 align-top font-medium text-[#1A1A1A]">{row.warranty}</td>
                  <td className="px-3 py-3 align-top">
                    <p className="font-medium text-[#1A1A1A]">{row.verificationStatus}</p>
                    <p className="mt-1 text-[11px] text-[#6B7280]">
                      {row.sourceUrl ? (
                        <a
                          href={row.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1B4332] underline underline-offset-2"
                        >
                          {row.sourceLabel}
                        </a>
                      ) : (
                        row.sourceLabel
                      )}{' '}
                      · Verified {row.verifiedDate}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-[#6B7280]">
          Note: Public competitor packages are summarised strictly from their published 2026 Singapore webpages for scope transparency (flooring, wardrobes, doors, shower screens, and electrical points account for most headline price differences). Always confirm final written scope directly with your chosen firm.
        </p>
      </div>
    </section>
  );
}
