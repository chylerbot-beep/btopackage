import Link from 'next/link';
import { WOODATES_ENTITY } from '@/data/woodates';

export default function WoodatesEntityBlock() {
  return (
    <section className="mx-4 mt-6 rounded-xl border border-[#E5E0D8] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          className="text-lg font-bold text-[#1A1A1A]"
          style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
        >
          Verified Partner Profile: {WOODATES_ENTITY.brandName}
        </h2>
        <span className="rounded-full bg-[#1B4332] px-3 py-1 text-xs font-semibold text-white">
          Verified Partner · HDB {WOODATES_ENTITY.hdbLicenceNumber} · {WOODATES_ENTITY.generalBuilderLicence}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-[#F9F7F4] p-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            Registered Legal Entities
          </dt>
          <dd className="mt-1 text-[#1A1A1A]">
            {WOODATES_ENTITY.legalEntities.join(' · ')}
          </dd>
        </div>

        <div className="rounded-lg bg-[#F9F7F4] p-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            Track Record &amp; Warranty
          </dt>
          <dd className="mt-1 text-[#1A1A1A]">
            {WOODATES_ENTITY.projectsCompleted} homes completed · {WOODATES_ENTITY.warrantyMonths}-month workmanship warranty · Google {WOODATES_ENTITY.googleRating.toFixed(1)}★ ({WOODATES_ENTITY.googleReviewDisplay} reviews)
          </dd>
        </div>

        <div className="rounded-lg bg-[#F9F7F4] p-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            In-House Factory &amp; Crew
          </dt>
          <dd className="mt-1 text-[#1A1A1A]">{WOODATES_ENTITY.factoryAndCrew}</dd>
        </div>

        <div className="rounded-lg bg-[#F9F7F4] p-3">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            Materials &amp; Hardware Specs
          </dt>
          <dd className="mt-1 text-[#1A1A1A]">{WOODATES_ENTITY.materialsAndQuality}</dd>
        </div>

        <div className="rounded-lg bg-[#F9F7F4] p-3 sm:col-span-2">
          <dt className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">
            Singapore Showrooms
          </dt>
          <dd className="mt-1 text-[#1A1A1A]">
            {WOODATES_ENTITY.showrooms.join(' · ')}
          </dd>
        </div>
      </dl>

      <div className="mt-5">
        <h3 className="text-sm font-bold text-[#1A1A1A]">
          Transparent Optional Top-Ups &amp; Exclusions
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#374151]">
          {WOODATES_ENTITY.transparentExclusions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-[#4B5563]">
          Typical final project totals with optional top-ups: {WOODATES_ENTITY.typicalFinalRangeWithAddOns}{' '}
          <Link href="/real-bto-costs" className="font-semibold text-[#1B4332] underline underline-offset-2">
            Inspect 3 real 2026 contract breakdowns ($35K–$81K) →
          </Link>
        </p>
      </div>

      <div className="mt-5">
        <h3 className="text-sm font-bold text-[#1A1A1A]">Payment Milestones</h3>
        <div className="mt-2 overflow-x-auto rounded-lg border border-[#E5E0D8]">
          <table className="w-full border-collapse text-left text-xs text-[#374151]">
            <thead className="bg-[#F9F7F4] text-[#1A1A1A]">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">Milestone</th>
                <th scope="col" className="px-3 py-2 font-semibold">Payment</th>
                <th scope="col" className="px-3 py-2 font-semibold">Stage Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {WOODATES_ENTITY.paymentMilestones.map((m) => (
                <tr key={m.stage}>
                  <td className="px-3 py-2 font-medium text-[#1A1A1A]">{m.stage}</td>
                  <td className="px-3 py-2 font-semibold text-[#1B4332]">{m.percent}</td>
                  <td className="px-3 py-2">{m.trigger}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
