import type { FirmRow, PackageRow } from '@/components/PackageListings';
import type { FlatType } from '@/lib/types';

export const WOODATES_ENTITY = {
  brandName: 'Woodates Design & Build',
  legalEntities: [
    'Woodates Design and Build Pte. Ltd. (UEN 202452323H · BCA CR06 L1)',
    'Woodates Carpentry Pte. Ltd. (UEN 201822785Z · HDB HB-01-5551C since 2018 · BCA CR06 L1 — executes HDB-licensed works)',
  ],
  hdbLicenceNumber: 'HB-01-5551C',
  bcaRegistration: 'BCA CR06 (L1)',
  hdbLicensedSince: 2018,
  projectsCompleted: '300+',
  warrantyMonths: 24,
  googleRating: 4.9,
  googleReviewCount: 40,
  googleReviewDisplay: '40+',
  whatsappNumber: '6589788101',
  heroImageUrl: 'https://i.imgur.com/r2k0yVP.png',
  factoryAndCrew:
    'In-house carpentry factory (SILC Johor) plus full in-house carpenters, electricians, plumbers, painters, and ceiling crew. Includes daily site photo updates shared via OneDrive.',
  materialsAndQuality:
    'E0 low-formaldehyde plywood and glue, AVIO/Blum soft-closing hinges and drawer runners, ABS edging, laminates up to $58/sheet (any Singapore brand), 3 complimentary drawers per 10ft kitchen bottom cabinet, and choice of quartz or sintered stone kitchen countertop (Melmer/Aurastone/Lian Hin options).',
  showrooms: [
    'Pioneer Centre — 1 Soon Lee St #02-64, Singapore 627605',
    'ARC 380 — 380 Jalan Besar, Singapore 209000',
  ],
  transparentExclusions: [
    'Bedroom and toilet doors (quoted separately)',
    'False ceiling and cove lighting',
    'Feature wall and kitchen backsplash upgrades',
    'Extra carpentry beyond standard package foot run',
    'Glass partitions and bi-fold doors',
    'Bomb shelter cladding',
  ],
  typicalFinalRangeWithAddOns: '$29,000 – $75,000+ depending on optional top-ups and custom carpentry scope.',
  paymentMilestones: [
    { stage: '1. Signing & 3D Design', percent: '10% – 15%', trigger: 'Deposit upon package confirmation and 3D design kick-off' },
    { stage: '2. Material Selection / Start-Work', percent: '35%', trigger: 'Upon material/laminate confirmation and commencement of site works' },
    { stage: '3. Tiling Complete', percent: '20%', trigger: 'Upon completion of masonry, screeding, and flooring/tiling works' },
    { stage: '4. Carpentry Delivered', percent: '25%', trigger: 'Upon delivery of fabricated E0 carpentry from SILC Johor factory' },
    { stage: '5. Handover', percent: '5% – 10%', trigger: 'Final balance upon site inspection and key handover' },
  ],
} as const;

export const WOODATES_FIRM_ROW: FirmRow = {
  id: 'woodates-verified-partner',
  name: WOODATES_ENTITY.brandName,
  slug: 'woodates-design-build',
  google_rating: WOODATES_ENTITY.googleRating,
  google_review_count: WOODATES_ENTITY.googleReviewCount,
  hdb_license_number: WOODATES_ENTITY.hdbLicenceNumber,
  hdb_license_verified: true,
  casetrust_accredited: false,
  known_for:
    'In-house SILC Johor carpentry factory · In-house crew · E0 plywood · 24-month warranty · HDB licensed since 2018',
  whatsapp_number: WOODATES_ENTITY.whatsappNumber,
  whatsapp_message:
    'Hi Woodates, I found your {flatType} BTO package ({price}) on Btopackage.sg and would like to check availability and scope details.',
  project_images: [WOODATES_ENTITY.heroImageUrl],
};

export type VerifiedPackageDetail = {
  id: string;
  slug: string;
  flat_type: FlatType;
  price_nett: number;
  ex_flooring_price?: number;
  price_subtitle?: string;
  image_url: string;
  images: string[];
  is_featured: boolean;
  featured_position: number;
  kitchen_top_cabinet_ft: number | null;
  kitchen_bottom_cabinet_ft: number | null;
  master_wardrobe_ft: number | null;
  master_wardrobe_type: string | null;
  master_wardrobe_full_height: boolean | null;
  common_wardrobe_room2_ft: number | null;
  common_wardrobe_room2_type: string | null;
  common_wardrobe_room2_full_height: boolean | null;
  common_wardrobe_room3_ft: number | null;
  common_wardrobe_room3_type: string | null;
  common_wardrobe_room3_full_height: boolean | null;
  board_grade: string | null;
  flooring_type: string | null;
  flooring_rooms_covered: string | null;
  vinyl_thickness_mm: number | null;
  screeding_included: boolean | null;
  countertop_material: string | null;
  countertop_length_ft: number | null;
  countertop_backsplash: boolean | null;
  shower_screens_included: boolean | null;
  shower_screen_count: number | null;
  electrical_included: boolean | null;
  plumbing_included: boolean | null;
  false_ceiling_included: boolean | null;
  false_ceiling_areas: string | null;
  doors_included: boolean | null;
  door_count: number | null;
  door_type: string | null;
  cleaning_and_haulage_included: boolean | null;
  paint_brand: string | null;
  paint_colours: number | null;
  paint_coverage: string | null;
  render_3d: boolean | null;
  render_revisions: number | null;
  warranty_months: number | null;
  freebies: string | null;
  package_details: string | null;
  promotion_text: string | null;
  promotion_expiry: string | null;
  summary: string;
  description_carpentry: string;
  description_finishes: string;
  description_works: string;
  description_service: string;
  excl_kitchen_top_cabinet: boolean;
  excl_kitchen_bottom_cabinet: boolean;
  excl_master_wardrobe: boolean;
  excl_common_wardrobe_room2: boolean;
  excl_common_wardrobe_room3: boolean;
  excl_electrical_wiring: boolean;
  excl_plumbing: boolean;
  excl_deep_cleaning: boolean;
  excl_hdb_permit_fee: boolean;
  excl_flooring_bedrooms: boolean;
  not_included_notes: string;
  verification_expiry_date: string | null;
  status: string;
  updated_at: string;
  id_firm: {
    id: string;
    name: string;
    slug: string;
    known_for: string;
    pricing_model: string;
    hdb_license_number: string;
    hdb_license_verified: boolean;
    casetrust_accredited: boolean;
    google_rating: number;
    google_review_count: number;
    years_established: number;
    projects_completed: number;
    owns_factory: boolean;
    in_house_team: boolean;
    whatsapp_number: string;
    whatsapp_message: string;
    website_url: string | null;
    logo_url: string | null;
  };
};

const WOODATES_DETAIL_FIRM: VerifiedPackageDetail['id_firm'] = {
  id: WOODATES_FIRM_ROW.id,
  name: WOODATES_ENTITY.brandName,
  slug: 'woodates-design-build',
  known_for: WOODATES_FIRM_ROW.known_for ?? '',
  pricing_model: 'Fixed nett BTO package with transparent optional top-ups',
  hdb_license_number: WOODATES_ENTITY.hdbLicenceNumber,
  hdb_license_verified: true,
  casetrust_accredited: false,
  google_rating: WOODATES_ENTITY.googleRating,
  google_review_count: WOODATES_ENTITY.googleReviewCount,
  years_established: WOODATES_ENTITY.hdbLicensedSince,
  projects_completed: 300,
  owns_factory: true,
  in_house_team: true,
  whatsapp_number: WOODATES_ENTITY.whatsappNumber,
  whatsapp_message: WOODATES_FIRM_ROW.whatsapp_message ?? '',
  website_url: null,
  logo_url: null,
};

export const VERIFIED_WOODATES_PACKAGES: VerifiedPackageDetail[] = [
  {
    id: 'woodates-3-room-signature',
    slug: 'woodates-3-room-signature',
    flat_type: '3-room',
    price_nett: 23888,
    price_subtitle: '$23,888 nett (vs. $36.1k–$52.5k 2026 SG market average)',
    image_url: WOODATES_ENTITY.heroImageUrl,
    images: [WOODATES_ENTITY.heroImageUrl],
    is_featured: true,
    featured_position: 1,
    kitchen_top_cabinet_ft: 10,
    kitchen_bottom_cabinet_ft: 10,
    master_wardrobe_ft: 8,
    master_wardrobe_type: 'casement',
    master_wardrobe_full_height: true,
    common_wardrobe_room2_ft: 6,
    common_wardrobe_room2_type: 'casement',
    common_wardrobe_room2_full_height: true,
    common_wardrobe_room3_ft: null,
    common_wardrobe_room3_type: null,
    common_wardrobe_room3_full_height: null,
    board_grade: 'E0 low-formaldehyde plywood',
    flooring_type: 'vinyl LVT',
    flooring_rooms_covered: 'Living room + 2 bedrooms',
    vinyl_thickness_mm: 5,
    screeding_included: true,
    countertop_material: 'quartz or sintered stone',
    countertop_length_ft: 10,
    countertop_backsplash: false,
    shower_screens_included: true,
    shower_screen_count: 2,
    electrical_included: true,
    plumbing_included: true,
    false_ceiling_included: false,
    false_ceiling_areas: null,
    doors_included: false,
    door_count: null,
    door_type: null,
    cleaning_and_haulage_included: true,
    paint_brand: 'Nippon Paint',
    paint_colours: 4,
    paint_coverage: 'Whole unit',
    render_3d: true,
    render_revisions: 3,
    warranty_months: 24,
    freebies: 'Laminates up to $58/sheet (any SG brand) · 3 complimentary drawers per 10ft kitchen bottom',
    package_details: null,
    promotion_text: null,
    promotion_expiry: null,
    summary:
      'Woodates Design & Build 3-Room BTO package at $23,888 nett — compared against $36,100–$52,500 typical 2026 Singapore full-home budgets. Built in-house at Woodates’ SILC Johor factory using E0 low-formaldehyde plywood with a 24-month workmanship warranty.',
    description_carpentry:
      'Kitchen top and bottom cabinets plus master and common bedroom wardrobes built with E0 low-formaldehyde plywood and laminates up to $58/sheet (any SG brand).',
    description_finishes:
      'Whole-unit vinyl LVT flooring with cement screeding, choice of quartz or sintered stone kitchen countertop, and 2 glass shower screens.',
    description_works:
      'Basic electrical points, basic plumbing installation (sink, tap, basin), full-unit painting, and site cleaning/haulage by in-house crew.',
    description_service:
      '3D design renders, 2D drawings, daily OneDrive site photo updates, 24-month workmanship warranty, and transparent 5-stage milestone payments.',
    excl_kitchen_top_cabinet: false,
    excl_kitchen_bottom_cabinet: false,
    excl_master_wardrobe: false,
    excl_common_wardrobe_room2: false,
    excl_common_wardrobe_room3: false,
    excl_electrical_wiring: false,
    excl_plumbing: false,
    excl_deep_cleaning: false,
    excl_hdb_permit_fee: false,
    excl_flooring_bedrooms: false,
    not_included_notes:
      'Optional top-ups quoted transparently: bedroom & toilet doors, false ceiling + cove lighting, feature wall/backsplash upgrades, extra carpentry beyond standard run, glass partitions/bi-fold doors, and bomb shelter cladding.',
    verification_expiry_date: null,
    status: 'active',
    updated_at: '2026-12-07T00:00:00.000Z',
    id_firm: WOODATES_DETAIL_FIRM,
  },
  {
    id: 'woodates-4-room-signature',
    slug: 'woodates-4-room-signature',
    flat_type: '4-room',
    price_nett: 32888,
    price_subtitle: '$32,888 nett (flagship vs. $50k–$61.8k 2026 SG market average)',
    image_url: WOODATES_ENTITY.heroImageUrl,
    images: [WOODATES_ENTITY.heroImageUrl],
    is_featured: true,
    featured_position: 1,
    kitchen_top_cabinet_ft: 15,
    kitchen_bottom_cabinet_ft: 15,
    master_wardrobe_ft: 11,
    master_wardrobe_type: 'casement',
    master_wardrobe_full_height: true,
    common_wardrobe_room2_ft: 6,
    common_wardrobe_room2_type: 'casement',
    common_wardrobe_room2_full_height: true,
    common_wardrobe_room3_ft: 6,
    common_wardrobe_room3_type: 'casement',
    common_wardrobe_room3_full_height: true,
    board_grade: 'E0 low-formaldehyde plywood',
    flooring_type: 'vinyl LVT',
    flooring_rooms_covered: 'Living room + 3 bedrooms',
    vinyl_thickness_mm: 5,
    screeding_included: true,
    countertop_material: 'quartz or sintered stone',
    countertop_length_ft: 15,
    countertop_backsplash: false,
    shower_screens_included: true,
    shower_screen_count: 2,
    electrical_included: true,
    plumbing_included: true,
    false_ceiling_included: false,
    false_ceiling_areas: null,
    doors_included: false,
    door_count: null,
    door_type: null,
    cleaning_and_haulage_included: true,
    paint_brand: 'Nippon Paint',
    paint_colours: 4,
    paint_coverage: 'Whole unit',
    render_3d: true,
    render_revisions: 3,
    warranty_months: 24,
    freebies: 'Laminates up to $58/sheet (any SG brand) · 3 complimentary drawers per 10ft kitchen bottom',
    package_details: null,
    promotion_text: null,
    promotion_expiry: null,
    summary:
      'Flagship Woodates Design & Build 4-Room BTO package at $32,888 nett — compared against $50,000–$61,800 typical 2026 Singapore full-home budgets. Fabricated in-house with E0 low-formaldehyde plywood and backed by a 24-month workmanship warranty.',
    description_carpentry:
      'Kitchen top and bottom cabinets plus master and common bedroom wardrobes built with E0 low-formaldehyde plywood and laminates up to $58/sheet (any SG brand).',
    description_finishes:
      'Whole-unit vinyl LVT flooring with cement screeding, choice of quartz or sintered stone kitchen countertop, and 2 glass shower screens.',
    description_works:
      'Basic electrical points, basic plumbing installation (sink, tap, basin), full-unit painting, and site cleaning/haulage by in-house crew.',
    description_service:
      '3D design renders, 2D drawings, daily OneDrive site photo updates, 24-month workmanship warranty, and 5-stage milestone payment schedule.',
    excl_kitchen_top_cabinet: false,
    excl_kitchen_bottom_cabinet: false,
    excl_master_wardrobe: false,
    excl_common_wardrobe_room2: false,
    excl_common_wardrobe_room3: false,
    excl_electrical_wiring: false,
    excl_plumbing: false,
    excl_deep_cleaning: false,
    excl_hdb_permit_fee: false,
    excl_flooring_bedrooms: false,
    not_included_notes:
      'Optional top-ups quoted transparently: bedroom & toilet doors, false ceiling + cove lighting, feature wall/backsplash upgrades, extra carpentry beyond standard run, glass partitions/bi-fold doors, and bomb shelter cladding. Typical final totals with add-ons: $29K–$75K+.',
    verification_expiry_date: null,
    status: 'active',
    updated_at: '2026-12-07T00:00:00.000Z',
    id_firm: WOODATES_DETAIL_FIRM,
  },
  {
    id: 'woodates-5-room-signature',
    slug: 'woodates-5-room-signature',
    flat_type: '5-room',
    price_nett: 35888,
    price_subtitle: '$35,888 nett (vs. $60.6k–$82.4k 2026 SG market average)',
    image_url: WOODATES_ENTITY.heroImageUrl,
    images: [WOODATES_ENTITY.heroImageUrl],
    is_featured: true,
    featured_position: 1,
    kitchen_top_cabinet_ft: 15,
    kitchen_bottom_cabinet_ft: 15,
    master_wardrobe_ft: 11,
    master_wardrobe_type: 'casement',
    master_wardrobe_full_height: true,
    common_wardrobe_room2_ft: 6,
    common_wardrobe_room2_type: 'casement',
    common_wardrobe_room2_full_height: true,
    common_wardrobe_room3_ft: 6,
    common_wardrobe_room3_type: 'casement',
    common_wardrobe_room3_full_height: true,
    board_grade: 'E0 low-formaldehyde plywood',
    flooring_type: 'vinyl LVT',
    flooring_rooms_covered: 'Living/dining + 3 bedrooms',
    vinyl_thickness_mm: 5,
    screeding_included: true,
    countertop_material: 'quartz or sintered stone',
    countertop_length_ft: 15,
    countertop_backsplash: false,
    shower_screens_included: true,
    shower_screen_count: 2,
    electrical_included: true,
    plumbing_included: true,
    false_ceiling_included: false,
    false_ceiling_areas: null,
    doors_included: false,
    door_count: null,
    door_type: null,
    cleaning_and_haulage_included: true,
    paint_brand: 'Nippon Paint',
    paint_colours: 4,
    paint_coverage: 'Whole unit',
    render_3d: true,
    render_revisions: 3,
    warranty_months: 24,
    freebies: 'Laminates up to $58/sheet (any SG brand) · 3 complimentary drawers per 10ft kitchen bottom',
    package_details: null,
    promotion_text: null,
    promotion_expiry: null,
    summary:
      'Woodates Design & Build 5-Room BTO package at $35,888 nett — compared against $60,600–$82,400 typical 2026 Singapore full-home budgets. Built in-house at Woodates’ SILC Johor factory using E0 low-formaldehyde plywood with a 24-month workmanship warranty.',
    description_carpentry:
      'Kitchen top and bottom cabinets plus master and common bedroom wardrobes built with E0 low-formaldehyde plywood and laminates up to $58/sheet (any SG brand).',
    description_finishes:
      'Whole-unit vinyl LVT flooring with cement screeding, choice of quartz or sintered stone kitchen countertop, and 2 glass shower screens.',
    description_works:
      'Basic electrical points, basic plumbing installation (sink, tap, basin), full-unit painting, and site cleaning/haulage by in-house crew.',
    description_service:
      '3D design renders, 2D drawings, daily OneDrive site photo updates, 24-month workmanship warranty, and 5-stage milestone payment schedule.',
    excl_kitchen_top_cabinet: false,
    excl_kitchen_bottom_cabinet: false,
    excl_master_wardrobe: false,
    excl_common_wardrobe_room2: false,
    excl_common_wardrobe_room3: false,
    excl_electrical_wiring: false,
    excl_plumbing: false,
    excl_deep_cleaning: false,
    excl_hdb_permit_fee: false,
    excl_flooring_bedrooms: false,
    not_included_notes:
      'Optional top-ups quoted transparently: bedroom & toilet doors, false ceiling + cove lighting, feature wall/backsplash upgrades, extra carpentry beyond standard run, glass partitions/bi-fold doors, and bomb shelter cladding. Typical final totals with add-ons: $29K–$75K+.',
    verification_expiry_date: null,
    status: 'active',
    updated_at: '2026-12-07T00:00:00.000Z',
    id_firm: WOODATES_DETAIL_FIRM,
  },
];

export function toPackageRow(pkg: VerifiedPackageDetail): PackageRow {
  return {
    id: pkg.id,
    slug: pkg.slug,
    flat_type: pkg.flat_type,
    price_nett: pkg.price_nett,
    image_url: pkg.image_url,
    is_featured: pkg.is_featured,
    featured_position: pkg.featured_position,
    kitchen_top_cabinet_ft: pkg.kitchen_top_cabinet_ft,
    kitchen_bottom_cabinet_ft: pkg.kitchen_bottom_cabinet_ft,
    master_wardrobe_ft: pkg.master_wardrobe_ft,
    common_wardrobe_room2_ft: pkg.common_wardrobe_room2_ft,
    common_wardrobe_room3_ft: pkg.common_wardrobe_room3_ft,
    flooring_type: pkg.flooring_type,
    countertop_material: pkg.countertop_material,
    countertop_backsplash: pkg.countertop_backsplash,
    shower_screens_included: pkg.shower_screens_included,
    electrical_included: pkg.electrical_included,
    plumbing_included: pkg.plumbing_included,
    false_ceiling_included: pkg.false_ceiling_included,
    doors_included: pkg.doors_included,
    paint_brand: pkg.paint_brand,
    cleaning_and_haulage_included: pkg.cleaning_and_haulage_included,
    render_3d: pkg.render_3d,
    warranty_months: pkg.warranty_months,
    id_firm: WOODATES_FIRM_ROW,
  };
}

export function normalizeWoodatesFirm<
  T extends {
    name?: string | null;
    slug?: string | null;
    google_rating?: number | null;
    google_review_count?: number | null;
    known_for?: string | null;
  },
>(firm: T): T {
  const isWoodates =
    firm.name?.toLowerCase().includes('woodates') ||
    firm.slug?.toLowerCase().includes('woodates');
  if (!isWoodates) return firm;

  return {
    ...firm,
    google_rating: WOODATES_ENTITY.googleRating,
    google_review_count: Math.max(firm.google_review_count ?? 0, WOODATES_ENTITY.googleReviewCount),
    known_for: firm.known_for
      ? firm.known_for.replace(/5\.0★\s*Google/gi, `${WOODATES_ENTITY.googleRating.toFixed(1)}★ Google`)
      : firm.known_for,
  };
}

export function normalizeWoodatesPackage<
  T extends {
    slug?: string | null;
    countertop_material?: string | null;
    doors_included?: boolean | null;
    door_count?: number | null;
    door_type?: string | null;
    summary?: string | null;
    description_finishes?: string | null;
    description_works?: string | null;
  },
>(pkg: T): T {
  const isWoodates = pkg.slug?.toLowerCase().includes('woodates');
  if (!isWoodates) return pkg;

  return {
    ...pkg,
    countertop_material: 'quartz or sintered stone',
    ...('doors_included' in pkg ? { doors_included: false } : {}),
    ...('door_count' in pkg ? { door_count: null } : {}),
    ...('door_type' in pkg ? { door_type: null } : {}),
    ...(typeof pkg.summary === 'string'
      ? {
          summary: pkg.summary.replace(
            /E0-grade boards and sintered stone\b/gi,
            'E0-grade boards and quartz or sintered stone',
          ),
        }
      : {}),
    ...(typeof pkg.description_finishes === 'string'
      ? {
          description_finishes: pkg.description_finishes.replace(
            /(\d+ft)\s+sintered stone kitchen countertop/gi,
            '$1 quartz or sintered stone kitchen countertop',
          ),
        }
      : {}),
    ...(typeof pkg.description_works === 'string'
      ? {
          description_works: pkg.description_works
            .replace(
              /^\s*\d*\s*(?:custom wood\s+)?(?:laminated\s+)?(?:bedroom\s+(?:and|&)\s+toilet\s+)?doors,\s*/i,
              '',
            )
            .replace(/^([a-z])/, (_, c: string) => c.toUpperCase()),
        }
      : {}),
  } as T;
}

/**
 * Merge Supabase package rows with verified Woodates 3/4/5-Room packages.
 * Any matching (flat_type, slug) row already in Supabase takes precedence.
 */
export function mergeWithVerifiedPackages(
  dbPackages: PackageRow[],
  filterFlatType?: FlatType,
): PackageRow[] {
  const normalizedDbPackages = dbPackages.map((pkg) => {
    const normalizedPkg = normalizeWoodatesPackage(pkg);
    if (!normalizedPkg.id_firm) return normalizedPkg;
    const normalizedFirm = Array.isArray(normalizedPkg.id_firm)
      ? normalizedPkg.id_firm.map((f) => normalizeWoodatesFirm(f))
      : normalizeWoodatesFirm(normalizedPkg.id_firm);
    return { ...normalizedPkg, id_firm: normalizedFirm };
  });

  const existingKeys = new Set(
    normalizedDbPackages
      .filter((p) => p.slug)
      .map((p) => `${p.flat_type}::${p.slug!.trim().toLowerCase()}`),
  );

  const additions = VERIFIED_WOODATES_PACKAGES.filter((p) =>
    filterFlatType ? p.flat_type === filterFlatType : true,
  )
    .filter((p) => !existingKeys.has(`${p.flat_type}::${p.slug}`))
    .map(toPackageRow);

  return [...normalizedDbPackages, ...additions];
}

export function getVerifiedPackageDetail(
  flatType: string,
  slug: string,
): VerifiedPackageDetail | null {
  return (
    VERIFIED_WOODATES_PACKAGES.find(
      (p) => p.flat_type === flatType && p.slug === slug,
    ) ?? null
  );
}
