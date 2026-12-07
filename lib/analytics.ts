export type TrafficSourceBucket =
  | 'chatgpt.com'
  | 'perplexity.ai'
  | 'claude.ai'
  | 'copilot.microsoft.com'
  | 'google.'
  | 'bing.com'
  | 'search.brave.com'
  | 'direct'
  | 'other';

export type AttributionData = {
  landing_referrer: string;
  traffic_source_bucket: TrafficSourceBucket;
};

const STORAGE_REFERRER_KEY = 'btopackage_landing_referrer';
const STORAGE_BUCKET_KEY = 'btopackage_traffic_source_bucket';

export function classifyTrafficSource(rawReferrer: string, utmSource?: string | null): TrafficSourceBucket {
  const candidate = (rawReferrer || utmSource || '').trim().toLowerCase();
  if (!candidate) return 'direct';

  let host = candidate;
  try {
    if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
      host = new URL(candidate).hostname.toLowerCase();
    }
  } catch {
    host = candidate;
  }

  if (host.includes('btopackage.sg')) return 'direct';
  if (host.includes('chatgpt.com') || host.includes('chat.openai.com') || host === 'chatgpt') {
    return 'chatgpt.com';
  }
  if (host.includes('perplexity.ai') || host === 'perplexity') return 'perplexity.ai';
  if (host.includes('claude.ai') || host === 'claude') return 'claude.ai';
  if (host.includes('copilot.microsoft.com') || host === 'copilot') return 'copilot.microsoft.com';
  if (host.includes('google.') || host === 'google') return 'google.';
  if (host.includes('bing.com') || host === 'bing') return 'bing.com';
  if (host.includes('search.brave.com') || host === 'brave') return 'search.brave.com';

  return 'other';
}

export function initSessionAttribution(): AttributionData {
  if (typeof window === 'undefined') {
    return { landing_referrer: 'direct', traffic_source_bucket: 'direct' };
  }

  try {
    const existingBucket = window.sessionStorage.getItem(STORAGE_BUCKET_KEY) as TrafficSourceBucket | null;
    const existingRef = window.sessionStorage.getItem(STORAGE_REFERRER_KEY);
    if (existingBucket && existingRef !== null) {
      return {
        landing_referrer: existingRef,
        traffic_source_bucket: existingBucket,
      };
    }
  } catch {
    // sessionStorage unavailable (e.g., restricted privacy mode)
  }

  const rawRef = document.referrer || '';
  let utmSource: string | null = null;
  try {
    utmSource = new URLSearchParams(window.location.search).get('utm_source');
  } catch {
    utmSource = null;
  }

  const bucket = classifyTrafficSource(rawRef, utmSource);
  const landingReferrer = rawRef || (utmSource ? `utm_source:${utmSource}` : 'direct');

  try {
    window.sessionStorage.setItem(STORAGE_REFERRER_KEY, landingReferrer);
    window.sessionStorage.setItem(STORAGE_BUCKET_KEY, bucket);
  } catch {
    // Ignore storage quota / privacy mode errors
  }

  return {
    landing_referrer: landingReferrer,
    traffic_source_bucket: bucket,
  };
}

export function trackWhatsAppClick(params: {
  firmName: string;
  packageName?: string;
  packageSlug?: string;
  price?: number | null;
  flatType?: string;
}) {
  if (typeof window === 'undefined') return;

  const attribution = initSessionAttribution();
  const gtagFn = (
    window as Window & {
      gtag?: (command: 'event', eventName: string, eventParams: Record<string, unknown>) => void;
    }
  ).gtag;

  if (typeof gtagFn === 'function') {
    gtagFn('event', 'whatsapp_click', {
      firm_name: params.firmName,
      ...(params.packageName ? { package_name: params.packageName } : {}),
      ...(params.packageSlug ? { package_slug: params.packageSlug } : {}),
      ...(params.price != null ? { price: params.price } : {}),
      ...(params.flatType ? { flat_type: params.flatType } : {}),
      page_path: window.location.pathname,
      landing_referrer: attribution.landing_referrer,
      traffic_source_bucket: attribution.traffic_source_bucket,
      transport_type: 'beacon',
    });
  }
}
