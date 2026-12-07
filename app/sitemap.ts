import type { MetadataRoute } from 'next';
import { VERIFIED_WOODATES_PACKAGES } from '@/data/woodates';
import { createPublicServerClient } from '@/lib/supabase/server';

export const revalidate = 300;

const VALID_FLAT_TYPES = ['3-room', '4-room', '5-room'] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = createPublicServerClient({
    supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  const { data: packages } = await supabase
    .from('package')
    .select('slug, flat_type, updated_at')
    .eq('status', 'active')
    .eq('package_type', 'bto')
    .is('deleted_at', null)
    .not('slug', 'is', null);

  const mergedByKey = new Map<string, { slug: string; flat_type: string; updated_at: string | null }>();
  for (const p of VERIFIED_WOODATES_PACKAGES) {
    mergedByKey.set(`${p.flat_type}::${p.slug}`, {
      slug: p.slug,
      flat_type: p.flat_type,
      updated_at: p.updated_at,
    });
  }
  for (const p of packages ?? []) {
    if (!p.slug || !p.flat_type) continue;
    mergedByKey.set(`${p.flat_type}::${p.slug}`, {
      slug: p.slug,
      flat_type: p.flat_type,
      updated_at: p.updated_at ?? null,
    });
  }

  const activePackages = Array.from(mergedByKey.values());
  const activeFlatTypes = new Set(activePackages.map((p) => p.flat_type));

  const categoryUrls: MetadataRoute.Sitemap = VALID_FLAT_TYPES.filter((ft) =>
    activeFlatTypes.has(ft),
  ).map((ft) => ({
    url: `https://www.btopackage.sg/packages/${ft}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const packageUrls: MetadataRoute.Sitemap = activePackages.map((p) => ({
    url: `https://www.btopackage.sg/packages/${p.flat_type}/${p.slug}`,
    lastModified: p.updated_at ? new Date(p.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    { url: 'https://www.btopackage.sg/',                        changeFrequency: 'daily',   priority: 1.0 },
    { url: 'https://www.btopackage.sg/about',                   changeFrequency: 'monthly', priority: 0.6 },
    { url: 'https://www.btopackage.sg/price-guide',             changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/real-bto-costs',          changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/ocs-guide',               changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/bto-defect-check',        changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/electrical-cost',         changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/bto-renovation-timeline', changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://www.btopackage.sg/directory',               changeFrequency: 'weekly',  priority: 0.8 },
    { url: 'https://www.btopackage.sg/privacy',                 changeFrequency: 'yearly',  priority: 0.3 },
    { url: 'https://www.btopackage.sg/terms',                   changeFrequency: 'yearly',  priority: 0.3 },
    ...categoryUrls,
    ...packageUrls,
  ];
}
