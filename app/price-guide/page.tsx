import type { Metadata } from 'next';
import PriceGuideClient from './PriceGuideClient';

export const metadata: Metadata = {
  title: 'BTO Reno Market Rates in Singapore (2026 & 2027) | Btopackage.sg',
  description:
    'Check 2026 & 2027 BTO renovation market rates in Singapore. Compare carpentry, flooring, tiling, painting, and fixed BTO packages before you negotiate with ID firms.',
  alternates: {
    canonical: 'https://www.btopackage.sg/price-guide',
  },
  openGraph: {
    title: 'BTO Reno Market Rates in Singapore (2026 & 2027) | Btopackage.sg',
    description:
      'What is a reasonable price to pay for a BTO renovation in Singapore in 2026 & 2027? Market rates for carpentry, flooring, tiling, painting, and full packages.',
    url: 'https://www.btopackage.sg/price-guide',
    siteName: 'Btopackage.sg',
    locale: 'en_SG',
    type: 'website',
  },
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'BTO Reno market rates in Singapore for 2026 & 2027',
  description:
    'Market rates for carpentry, flooring, bathroom tiling, painting and BTO renovation packages in Singapore for 2026 & 2027.',
  datePublished: '2026-03-01',
  dateModified: '2026-12-07',
  author: { '@type': 'Person', name: 'Brandon', url: 'https://www.btopackage.sg/about' },
  publisher: { '@type': 'Organization', name: 'Btopackage.sg', url: 'https://www.btopackage.sg' },
  mainEntityOfPage: 'https://www.btopackage.sg/price-guide',
};

const datasetSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'Singapore HDB BTO Renovation Market Rates (2026 & 2027)',
  description:
    'Verified unit rates for Singapore HDB BTO carpentry, countertops, flooring, bathroom tiling, painting, electrical points, hacking, and custom carpentry upgrades.',
  url: 'https://www.btopackage.sg/price-guide',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  dateModified: '2026-12-07',
  spatialCoverage: 'Singapore',
  creator: {
    '@type': 'Organization',
    name: 'Btopackage.sg',
    url: 'https://www.btopackage.sg',
  },
  distribution: [
    {
      '@type': 'DataDownload',
      encodingFormat: 'text/csv',
      contentUrl: 'https://www.btopackage.sg/data/sg-bto-rates-2026-2027.csv',
    },
  ],
};

export default function PriceGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <PriceGuideClient />
    </>
  );
}
