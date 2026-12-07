import type { Metadata } from 'next';
import Link from 'next/link';
import ComparisonTable from '@/components/ComparisonTable';
import GuideFooter from '@/components/GuideFooter';
import HomeClient from '@/components/HomeClient';
import { type FirmRow, type PackageRow } from '@/components/PackageListings';
import { mergeWithVerifiedPackages } from '@/data/woodates';
import { createPublicServerClient } from '@/lib/supabase/server';

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.btopackage.sg/',
  },
};

function getFirm(value: PackageRow['id_firm']): FirmRow | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

export default async function Home() {
  const supabase = createPublicServerClient({
    supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  const { data } = await supabase
    .from('package')
    .select(`
      id, slug, flat_type, price_nett, image_url, is_featured, featured_position,
      kitchen_top_cabinet_ft, kitchen_bottom_cabinet_ft,
      master_wardrobe_ft, common_wardrobe_room2_ft, common_wardrobe_room3_ft,
      flooring_type, countertop_material, countertop_backsplash,
      shower_screens_included, electrical_included, plumbing_included,
      false_ceiling_included, doors_included, paint_brand,
      cleaning_and_haulage_included, render_3d, warranty_months,
      id_firm (
        id, name, slug, google_rating, google_review_count,
        hdb_license_number, hdb_license_verified, casetrust_accredited,
        known_for, whatsapp_number, whatsapp_message, project_images
      )
    `)
    .eq('status', 'active')
    .eq('package_type', 'bto')
    .eq('is_featured', true)
    .is('deleted_at', null)
    .order('featured_position', { ascending: true, nullsFirst: false });

  const dbPackages = (data ?? []) as PackageRow[];
  const packages = mergeWithVerifiedPackages(dbPackages);
  const seenPackageUrls = new Set<string>();
  const verifiedPackageEntries = packages
    .reduce<Array<{ firm: FirmRow; pkg: PackageRow }>>((entries, pkg) => {
      const firm = getFirm(pkg.id_firm);
      const slug = pkg.slug?.trim();
      if (!firm?.id || !firm.hdb_license_verified || !slug) return entries;
      const key = `${pkg.flat_type}/${slug}`;
      if (seenPackageUrls.has(key)) return entries;
      seenPackageUrls.add(key);
      entries.push({ firm, pkg });
      return entries;
    }, [])
    .slice(0, 12);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Btopackage.sg',
            url: 'https://www.btopackage.sg',
            description:
              'Compare verified BTO renovation packages from HDB-licensed interior design firms in Singapore. See carpentry footage, flooring type, and inclusions before you WhatsApp.',
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Verified BTO Renovation Packages Singapore',
            itemListElement: verifiedPackageEntries.reduce<Array<{
              '@type': 'ListItem';
              position: number;
              name: string;
              url: string;
            }>>((items, { firm, pkg }) => {
              const pkgSlug = pkg.slug?.trim();
              const firmName = firm.name?.trim();

              if (!pkgSlug || !firmName) return items;

              items.push({
                '@type': 'ListItem',
                position: items.length + 1,
                name: `${firmName} (${pkg.flat_type} BTO)`,
                url: `https://www.btopackage.sg/packages/${pkg.flat_type}/${pkgSlug}`,
              });

              return items;
            }, []),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': 'https://www.btopackage.sg/#org',
            name: 'Btopackage.sg',
            url: 'https://www.btopackage.sg',
            description:
              'Independent directory of verified BTO renovation packages from HDB-licensed interior design firms in Singapore.',
            areaServed: 'SG',
          }),
        }}
      />
      <section className="w-full bg-[#1B4332] px-3 py-9 md:px-4 md:py-12">
        <div className="mx-auto w-full max-w-3xl">
          <h1
            className="text-4xl font-extrabold text-white md:text-5xl"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Verified BTO Renovation Packages in Singapore.
          </h1>

          <p className="mt-3 max-w-[560px] text-base" style={{ color: 'rgba(255,255,255,0.82)' }}>
            Compare transparent 3-Room, 4-Room &amp; 5-Room BTO packages from HDB-licensed interior design firms with solid Google ratings. Check exact inclusions, exclusions, and warranties before you WhatsApp.
          </p>
        </div>
      </section>

      <HomeClient packages={packages} />

      <ComparisonTable />

      <section className="bg-[#F9F7F4] px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h2
            className="text-2xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            How much does a BTO renovation cost in Singapore (2026)?
          </h2>
          <p className="mt-4 text-sm text-[#374151]">
            Based on Qanvast (Feb 2026, 341 BTO projects) and MoneySmart&apos;s 2026 HDB Renovation Cost Guide, here is what a full custom BTO renovation typically costs excluding loose furniture and appliances — alongside Woodates&apos; fixed nett packages:
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E0D8] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1B4332] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Flat Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold">2026 Market Average</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Woodates Verified Nett Package</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E0D8]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/3-room" className="text-[#1B4332] underline underline-offset-2">
                      3-Room BTO
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[#374151]">$36,100 – $52,500</td>
                  <td className="px-4 py-3 font-semibold text-[#1B4332]">
                    <Link href="/packages/3-room/woodates-3-room-signature" className="underline underline-offset-2">
                      $23,888 nett
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/4-room" className="text-[#1B4332] underline underline-offset-2">
                      4-Room BTO
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[#374151]">$50,000 – $61,800</td>
                  <td className="px-4 py-3 font-semibold text-[#1B4332]">
                    <Link href="/packages/4-room/woodates-4-room-signature" className="underline underline-offset-2">
                      $32,888 nett (Flagship)
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#1A1A1A]">
                    <Link href="/packages/5-room" className="text-[#1B4332] underline underline-offset-2">
                      5-Room BTO
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[#374151]">$60,600 – $82,400</td>
                  <td className="px-4 py-3 font-semibold text-[#1B4332]">
                    <Link href="/packages/5-room/woodates-5-room-signature" className="underline underline-offset-2">
                      $35,888 nett
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h2
            className="text-xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            How to find your BTO package
          </h2>

          <div className="mt-6 space-y-6 rounded-xl border border-[#E5E0D8] bg-white p-6">
            <div className="flex gap-3">
              <p className="w-6 shrink-0 text-xs font-bold tracking-widest text-[#9CA3AF]">01</p>
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A]">Pick your flat type</h3>
                <p className="text-sm text-[#6B7280]">
                  3-room, 4-room, or 5-room? Filter to see packages for your layout.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <p className="w-6 shrink-0 text-xs font-bold tracking-widest text-[#9CA3AF]">02</p>
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A]">
                  Compare what&apos;s included — not just the price
                </h3>
                <p className="text-sm text-[#6B7280]">
                  Don&apos;t just look at the promo price. See exactly what&apos;s included and
                  what&apos;s left out. 
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <p className="w-6 shrink-0 text-xs font-bold tracking-widest text-[#9CA3AF]">03</p>
              <div>
                <h3 className="text-sm font-semibold text-[#1A1A1A]">WhatsApp the ID directly</h3>
                <p className="text-sm text-[#6B7280]">
                  Found a package that fits your budget? Click to WhatsApp the firm straight. We
                  never collect or share your details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F7F4] px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h2
            className="text-xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Why you need to compare properly
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374151]">
            <p>
              Two IDs can both quote $30,000 for your BTO, but what you get can be very
              different. A lot of times, very cheap promo prices do not even include flooring or a
              solid countertop. If you are not careful, the hidden costs will pile up fast.
            </p>
            <p>
              Cross-check your quote against our BTO Price Guide to make sure you are paying a
              fair market rate before you sign anything.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/price-guide"
              className="inline-block rounded-full border border-[#1B4332] px-5 py-2 text-sm font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
            >
              Check the Price Guide →
            </Link>
            <Link
              href="/real-bto-costs"
              className="inline-block rounded-full bg-[#1B4332] px-5 py-2 text-sm font-medium !text-white transition-colors hover:bg-[#2D6A4F]"
            >
              See Real $35K–$81K BTO Contracts →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h2
            className="text-xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            How we verify the firms on this platform
          </h2>

          <div className="mt-6">
            {[
              {
                title: 'HDB Renovation Licence verified',
                body: "Every firm holds a valid HDB Renovation Contractor licence. We check their licence number against HDB's records before the listing goes live and we check for any existing penalties from HDB.",
              },
              {
                title: 'In-house team',
                body: 'When work is subcontracted, things get messy if something goes wrong. We prioritise firms that use their own full-time workers instead of subcontracting.',
              },
              {
                title: 'Transparent workmanship warranty & milestone schedule',
                body: 'Every verified partner listing states exact workmanship warranty duration, optional top-up exclusions, and milestone payment stages upfront so homeowners know what is covered before signing.',
              },
              {
                title: 'Solid Google rating',
                body: "Singaporeans are not shy about leaving a bad review if the work is bad. We show each firm's Google rating directly on their listing.",
              },
            ].map((item) => (
              <div key={item.title} className="mb-3 rounded-xl border border-[#E5E0D8] bg-white p-5">
                <div className="flex gap-3">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#16A34A]">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none">
                      <path
                        d="M3.8 8.4 6.6 11l5.6-5.5"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1A1A1A]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">{item.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#9CA3AF]">
            Not every firm meets all criteria. Each listing shows exactly which signals are
            verified so you can decide what matters most to you.
          </p>
        </div>
      </section>

      <section className="bg-[#F9F7F4] px-4 py-10">
        <div className="mx-auto w-full max-w-3xl">
          <h2
            className="text-xl font-bold text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-bricolage-grotesque)' }}
          >
            Singapore BTO Renovation Planning Guides (2026–2027)
          </h2>
          <p className="mt-2 text-sm text-[#4B5563]">
            Data-backed guides covering every major decision from key collection to handover:
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                href: '/ocs-guide',
                title: 'HDB OCS-In vs OCS-Out Cost Guide',
                desc: 'Compare HDB OCS ($5K–$13K+) vs open-market flooring, screeding & door rates.',
              },
              {
                href: '/bto-defect-check',
                title: '30-Item BTO Defect Check Checklist',
                desc: 'DIY room-by-room key-collection checklist + free CSV before HDB BSC submission.',
              },
              {
                href: '/electrical-cost',
                title: 'BTO Electrical Cost & Point Planner',
                desc: '3R/4R/5R electrical budgets ($2.2K–$6.2K+) and 16 verified 2026–27 per-point rates.',
              },
              {
                href: '/bto-renovation-timeline',
                title: 'BTO Renovation Timeline & Permit Rules',
                desc: '8–12 week schedule, HDB noisy-work hours, 3-month permit rules & 5-stage milestones.',
              },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="rounded-xl border border-[#E5E0D8] bg-white p-4 transition-shadow hover:border-[#1B4332] hover:shadow-sm"
              >
                <p className="text-sm font-bold text-[#1B4332]">{guide.title} →</p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GuideFooter />
    </main>
  );
}
