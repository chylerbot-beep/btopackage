export type RealBtoContractStudy = {
  id: string;
  title: string;
  estate: string;
  flatType: '4-room' | '5-room';
  flatLabel: string;
  period: string;
  scopeTier: string;
  totalSgd: number;
  summary: string;
  categories: Array<{
    trade: string;
    amountSgd: number;
    details: string;
  }>;
  keySpecs: string[];
};

export type RealAddonBenchmark = {
  item: string;
  category: string;
  priceRangeSgd: string;
  unit: string;
  notes: string;
};

export type ElectricalUnitRate = {
  item: string;
  priceRangeSgd: string;
  unit: string;
  notes?: string;
};

export const REAL_BTO_DATA_VERIFIED_DATE = '2026-12-07';

export const REAL_BTO_CONTRACTS: RealBtoContractStudy[] = [
  {
    id: 'sg-5rm-lean-custom-oct-2026',
    title: '5-Room BTO — Focused E0 Carpentry & Kitchen Build ($35,365)',
    estate: 'Singapore HDB BTO',
    flatType: '5-room',
    flatLabel: '5-Room BTO',
    period: 'Oct 2026',
    scopeTier: 'Carpentry-focused (existing flooring retained)',
    totalSgd: 35365,
    summary:
      'A disciplined 5-Room BTO contract prioritising full E0 kitchen carpentry, 12mm sintered stone top and backsplash, tall oven/storage cabinetry, living room feature cabinetry, and bathroom shower kerbs without hacking or full flooring replacement.',
    categories: [
      {
        trade: 'Preliminaries, Protection, Disposal & Cleaning',
        amountSgd: 1000,
        details: 'Floor protection ($300), 3× debris disposal/haulage ($400), general cleaning ($300); HDB permit, PM, 24-month warranty, 3D renders, 2D drawings & daily OneDrive updates inclusive',
      },
      {
        trade: 'Masonry & Plumbing Installations',
        amountSgd: 1050,
        details: 'Master & common bathroom shower kerbs ($500); install kitchen sink/tap ($150), storage heater ($200), 2× bidets ($100), bathroom accessories ($100)',
      },
      {
        trade: 'Aircon Trunking L-Box & LED Track',
        amountSgd: 600,
        details: 'Corridor aircon trunking L-box with concealed LED track',
      },
      {
        trade: 'Custom E0 Carpentry & 12mm Sintered Stone',
        amountSgd: 32715,
        details: '18.8ft kitchen bottom + 12.7ft top cabinets, Melmer/Lian Hin sintered stone countertop & backsplash, tall built-in oven/storage unit, backlit mirror foyer cabinet, suspended TV console, bedroom carpentry (AVIO soft-close hardware)',
      },
    ],
    keySpecs: [
      'E0 low-formaldehyde plywood + laminates up to $58/pc',
      'Melmer / Lian Hin 12mm sintered stone countertop & backsplash',
      '24-month workmanship warranty + daily OneDrive site photos',
      'Painting ($1,900) and electrical points billed transparently by actual count',
    ],
  },
  {
    id: 'tengah-4rm-full-custom-nov-2026',
    title: 'Tengah 4-Room BTO — Full Custom Carpentry, Bathroom Overlays & Glass Doors ($60,560)',
    estate: 'Tengah',
    flatType: '4-room',
    flatLabel: '4-Room BTO',
    period: 'Nov 2026',
    scopeTier: 'Full custom build (2 bathroom overlays + curved carpentry + glass doors)',
    totalSgd: 60560,
    summary:
      'A comprehensive Tengah 4-Room BTO renovation featuring full floor-and-wall tile overlays with twin recessed niches in both bathrooms, curved carpentry, bomb shelter concealment, wet kitchen plus dry pantry with sintered stone, and slim-profile synchronised glass doors.',
    categories: [
      {
        trade: 'Preliminaries, Hacking & Partition / Ceiling Works',
        amountSgd: 3200,
        details: 'Protection ($400), 3× disposal/haulage ($400), major-stage cleaning ($400), curved master beam box-up ($500), double-sided rounded LED partition wall ($850), aircon box-up ($650)',
      },
      {
        trade: 'Full Bathroom Tile Overlays, Niches & Kitchen Masonry',
        amountSgd: 11100,
        details: '2× bathroom non-slip floor overlays ($2,100), 2× ceramic wall tile overlays ($5,200), 2× half-height twin-niche walls + tiling ($2,000), 16ft kitchen mortar base ($800), hacking & door touch-ups ($1,000)',
      },
      {
        trade: 'Extensive Custom E0 Carpentry (Blum Hinges) & Sintered Stone',
        amountSgd: 37810,
        details: 'Bomb shelter tic-tac feature wall ($1,500), curved TV feature wall & console ($3,375), DB box cabinet ($875), full altar cabinet ($2,475), wet kitchen + dry pantry + Melmer/Lian Hin sintered stone tops & backsplashes, Bedroom 2 sliding wardrobe ($2,400), Master L-shaped wardrobe with concave curved & aluminium glass doors ($4,200) + standing dresser ($700)',
      },
      {
        trade: 'Slim-Profile Aluminium Glass Doors & Shower Screens',
        amountSgd: 5750,
        details: '3-panel synchronised wet kitchen glass sliding door ($2,850), 2× frosted aluminium bathroom swing doors ($2,300), 2× U-channel half-height shower screens ($600)',
      },
      {
        trade: 'Whole-House Nippon Paint (Odourless All-in-One Upgrade)',
        amountSgd: 2700,
        details: '3 wall colours ($1,600), Matex white ceiling ($350), oil sealer ($350), Odourless All-in-One top-up ($400) — net of $935 contract rounding adjustment',
      },
    ],
    keySpecs: [
      'Blum soft-closing hinges, silent drawer runners & ABS edging',
      'Full 2-bathroom floor + wall tile overlays with recessed niches',
      'Melmer / Lian Hin 12mm sintered stone tops & backsplashes',
      '24-month workmanship warranty + HDB HB-01-5551C & General Builder Class 2',
    ],
  },
  {
    id: 'jurong-5rm-luxury-full-dec-2026',
    title: 'Jurong 5-Room BTO — Full-House Luxury Carpentry, Flooring & 6-Panel Glass Kitchen ($81,385)',
    estate: 'Jurong',
    flatType: '5-room',
    flatLabel: '5-Room BTO',
    period: 'Dec 2026',
    scopeTier: 'Full-house luxury custom (flooring + island kitchen + maximum storage)',
    totalSgd: 81385,
    summary:
      'A high-specification Jurong 5-Room BTO renovation combining whole-house cement screeding, 5mm LVT vinyl plus foyer pattern tiles, service yard wall hacking, a 20ft L-shaped kitchen with island and dry pantry, 6-panel synchronised glass kitchen doors, U-shaped master wardrobe, and storage platform bed.',
    categories: [
      {
        trade: 'Preliminaries & Service Yard Demolition',
        amountSgd: 1950,
        details: 'Floor protection ($400), 2× debris disposal ($300), handover cleaning ($300), service yard non-load-bearing wall/door/window hacking ($450) + floor/ceiling make-good ($500)',
      },
      {
        trade: 'Screeding, Foyer Pattern Tiles, Masonry & Plumbing',
        amountSgd: 7490,
        details: '830 sqft cement screeding ($4,140), 65 sqft foyer pattern tiles ($950), master bath half-height niche wall ($750) + shower kerb ($200), full sanitary & kitchen plumbing installs ($1,450)',
      },
      {
        trade: 'Whole-House 5mm LVT Vinyl Flooring (840 sqft incl. wastage)',
        amountSgd: 5040,
        details: '3 bedrooms 380 sqft ($2,280) + living room 460 sqft ($2,760) with PVC skirting',
      },
      {
        trade: 'Full-House E0 Carpentry & Melmer/Aurastone/Lian Hin Sintered Stone',
        amountSgd: 55905,
        details: '20ft L-shaped kitchen top/bottom ($6,600) + sintered stone top & backsplash ($6,000), kitchen island + sintered stone top ($1,600), dry pantry + yard cabinets, bomb shelter shoe cabinet ($2,640), DB box cabinet ($1,650), altar ($2,500), living L-shaped + display storage, 16ft Master U-shaped wardrobe ($5,445), 10ft Bedroom 2 L-shaped wardrobe ($3,300), Bedroom 3 wardrobe + storage platform bed ($1,450)',
      },
      {
        trade: '6-Panel Synchronised Glass Kitchen Door, Shower Screens & Doors',
        amountSgd: 8700,
        details: '6-panel slim-profile synchronised glass kitchen sliding door ($4,800), master half-height ($300) + common swivel ($1,200) shower screens, 3 solid laminated bedroom doors ($1,500), 2 frosted aluminium toilet doors ($900)',
      },
      {
        trade: 'Whole-House Nippon All-in-One Painting',
        amountSgd: 2300,
        details: '3 wall colours ($1,500), Matex white ceiling ($400), water-base sealer ($400)',
      },
    ],
    keySpecs: [
      'E0 low-formaldehyde plywood + AVIO soft-closing hardware',
      '20ft kitchen + island + pantry + full foyer/living/3-bedroom custom carpentry',
      '6-panel synchronised slim-profile glass kitchen partition',
      '24-month workmanship warranty + General Builder Class 2 & HDB HB-01-5551C',
    ],
  },
];

export const REAL_ADDON_BENCHMARKS: RealAddonBenchmark[] = [
  {
    item: 'Service yard non-load-bearing wall + door/window hacking',
    category: 'Demolition',
    priceRangeSgd: '$450 – $650',
    unit: 'lump sum',
    notes: 'Making good affected floor/ceiling adds ~$500; overhead yard beam/lintel adds ~$250 + PE endorsement ~$550 if required.',
  },
  {
    item: 'Full-height shoe cabinet concealing HDB bomb shelter',
    category: 'Carpentry Upgrade',
    priceRangeSgd: '$1,500 – $2,640',
    unit: 'per unit (5–8 ft)',
    notes: 'Tic-tac feature wall flush panel (~$1,500) to full 2,450mm storage shoe cabinet (~$2,640).',
  },
  {
    item: 'Full-height DB box concealment cabinet',
    category: 'Carpentry Upgrade',
    priceRangeSgd: '$875 – $1,650',
    unit: 'per unit (2.5–5 ft)',
    notes: 'Sized by width (750mm–1,500mm) and optional niche or flush mirror door.',
  },
  {
    item: 'Curved TV feature wall with console (laminate + paint)',
    category: 'Carpentry Upgrade',
    priceRangeSgd: '$3,375',
    unit: '7.5 ft (2,270mm)',
    notes: 'Custom full-height curved carpentry; flat standalone TV console starts from ~$1,300.',
  },
  {
    item: 'Rounded carpentry corner top-up',
    category: 'Carpentry Upgrade',
    priceRangeSgd: '$150 – $300',
    unit: 'per corner',
    notes: 'Half-height no storage $150; full-height no storage $200; full-height curved storage door $300.',
  },
  {
    item: 'Extra soft-closing drawer / install off-the-shelf vanity',
    category: 'Carpentry Upgrade',
    priceRangeSgd: '$80',
    unit: 'per pc',
    notes: '3 drawers are typically complimentary per 10ft of kitchen bottom cabinet.',
  },
  {
    item: 'Slim-profile synchronised aluminium glass kitchen sliding door',
    category: 'Glass & Doors',
    priceRangeSgd: '$2,850 – $4,800',
    unit: 'per set',
    notes: '3-panel (~900–2,000mm opening) ~$2,850; 6-panel wide opening (3,275mm) ~$4,800.',
  },
  {
    item: 'Bathroom floor & wall tile overlay (per toilet)',
    category: 'Masonry / Wet Works',
    priceRangeSgd: '$3,650',
    unit: 'per bathroom',
    notes: 'Non-slip floor overlay (~$1,050) + ceramic wall overlay (~$2,600); excludes new sanitary fittings.',
  },
  {
    item: 'Bathroom half-height wall with recessed shower niche',
    category: 'Masonry / Wet Works',
    priceRangeSgd: '$750 – $1,000',
    unit: 'per bathroom',
    notes: 'Single niche (~$750) or twin niche construction ($550) + tiling ($450).',
  },
  {
    item: 'Aircon trunking box-up / L-box with LED track',
    category: 'Ceiling & Partition',
    priceRangeSgd: '$600 – $650',
    unit: 'lump sum',
    notes: 'Corridor and master bedroom trunking concealment.',
  },
  {
    item: 'Preliminaries (floor protection, disposal/haulage, cleaning)',
    category: 'General Works',
    priceRangeSgd: '$1,000 – $1,200',
    unit: 'per project',
    notes: 'Protection ($300–$400) + 2–3× debris disposal ($300–$400) + general cleaning ($300–$400).',
  },
];

export const ELECTRICAL_UNIT_RATES: ElectricalUnitRate[] = [
  { item: 'Supply new lighting point', priceRangeSgd: '$45 – $55', unit: 'per point' },
  { item: 'Install standard light fixture', priceRangeSgd: '$15 – $20', unit: 'per fixture' },
  { item: 'Install trimless downlight or pendant light', priceRangeSgd: '$50', unit: 'per fixture' },
  { item: 'Install track light (per 1m)', priceRangeSgd: '$30', unit: 'per metre' },
  { item: 'Supply new LED & driver point', priceRangeSgd: '$50', unit: 'per point' },
  { item: 'Install LED strip light — carpentry (up to 5m)', priceRangeSgd: '$60', unit: 'per run' },
  { item: 'Install LED strip light — false ceiling (up to 5m)', priceRangeSgd: '$100', unit: 'per run' },
  { item: 'Looping of LED point', priceRangeSgd: '$20', unit: 'per point' },
  { item: 'Supply new ceiling fan point', priceRangeSgd: '$55', unit: 'per point' },
  { item: 'Install ceiling fan', priceRangeSgd: '$55 – $75', unit: 'per fan' },
  { item: 'Supply & install 13A single power point', priceRangeSgd: '$80 – $90', unit: 'per point' },
  { item: 'Supply & install 13A double power point', priceRangeSgd: '$85', unit: 'per point' },
  { item: 'Upgrade single socket to double socket', priceRangeSgd: '$50', unit: 'per point' },
  { item: 'Supply & install 20A hob / hood / oven point', priceRangeSgd: '$120', unit: 'per point' },
  { item: 'Supply & install CAT6E LAN data point', priceRangeSgd: '$150', unit: 'per point' },
  { item: 'Conceal electrical point in wall', priceRangeSgd: '$40', unit: 'per point' },
];

export const BTO_FIELD_GOTCHAS: Array<{ title: string; detail: string }> = [
  {
    title: 'Service yard beam/lintel hacking triggers PE endorsement',
    detail:
      'Hacking a non-load-bearing service yard low wall is typically $450–$650 (plus ~$500 make-good), but removing the overhead yard lintel adds ~$250 plus Professional Engineer (PE) endorsement (~$550), which is excluded from standard demolition rates.',
  },
  {
    title: 'Licensed Plumber (LP) & PUB submission fees are separate',
    detail:
      'Standard BTO plumbing installation rates ($150 kitchen sink/tap, $200 storage heater, $200 bathroom taps/showers, $300 for 2 WCs) cover labour only — sanitary fittings and PUB Licensed Plumber submissions are excluded.',
  },
  {
    title: 'Variation Orders (VOs) typically arrive in 2–3 waves',
    detail:
      'Real Singapore BTO projects commonly split changes into VO1 (wet/site wave: tiling, plumbing, extra electrical, ceiling, epoxy grouting), VO2 (post-measurement carpentry: extra drawers, cordless vacuum cabinet power points, AA tracks), and VO3 (late handover additions).',
  },
  {
    title: 'Kitchen walkway clearance vs. fridge depth',
    detail:
      'Standard 600mm-deep cabinets paired with a 750mm-deep fridge create ~150mm protrusion; plan at least 900mm–1,000mm clear walkway before adding opposite-side tall units or islands.',
  },
  {
    title: 'DB box door clearance near entryway carpentry',
    detail:
      'Full-height foyer shoe cabinets built too close to the HDB DB box can block the electrical panel door — boxing the DB box cleanly into a dedicated cabinet ($875–$1,650) or flush mirror door prevents clearance clashes.',
  },
];
