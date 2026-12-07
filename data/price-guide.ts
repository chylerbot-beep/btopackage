export type PriceItem = {
  label: string;
  low: number;
  high: number;
  unit: string;
  note?: string;
};

export type PriceCategory = {
  id: string;
  title: string;
  unitNote?: string;
  items: PriceItem[];
};

export const priceCategories: PriceCategory[] = [
  {
    id: 'carpentry',
    title: 'Carpentry',
    items: [
      { label: 'Kitchen top cabinet', low: 150, high: 200, unit: 'per ft run' },
      { label: 'Kitchen bottom cabinet', low: 150, high: 200, unit: 'per ft run' },
      { label: 'Wardrobe - casement / swing door', low: 250, high: 360, unit: 'per ft run' },
      { label: 'Wardrobe - sliding door', low: 300, high: 380, unit: 'per ft run' },
      { label: 'Full height storage cabinet', low: 250, high: 330, unit: 'per ft run' },
      { label: 'TV console (suspended)', low: 150, high: 210, unit: 'per ft run' },
      { label: 'Study table with drawers', low: 150, high: 200, unit: 'per ft run' },
    ],
  },
  {
    id: 'countertops',
    title: 'Kitchen Countertops & Backsplash',
    unitNote: 'Countertops are measured per foot run (length). Backsplash by area (per sqft).',
    items: [
      { label: 'Sintered stone countertop', low: 130, high: 180, unit: 'per ft run' },
      { label: 'Sintered stone backsplash', low: 100, high: 160, unit: 'per ft run' },
      { label: 'Quartz countertop', low: 100, high: 160, unit: 'per ft run' },
      { label: 'Solid surface countertop', low: 80, high: 140, unit: 'per ft run' },
      { label: 'Backsplash - tempered glass', low: 30, high: 45, unit: 'per sqft' },
      { label: 'Backsplash - tiles', low: 35, high: 50, unit: 'per sqft' },
    ],
  },
  {
    id: 'flooring',
    title: 'Flooring',
    items: [
      { label: 'Cement screeding', low: 4, high: 6, unit: 'per sqft' },
      { label: 'Self-leveling compound', low: 2, high: 3, unit: 'per sqft', note: 'Required before vinyl installation' },
      { label: 'Vinyl LVT - supply & install', low: 5, high: 8, unit: 'per sqft' },
      { label: 'Homogenous floor tiles - supply & lay', low: 7, high: 12, unit: 'per sqft', note: 'Includes tiles up to $3.50/sqft. Screed quoted separately.' },
    ],
  },
  {
    id: 'tiling',
    title: 'Bathroom Tiling',
    items: [
      { label: '2 bathrooms - overlay', low: 3000, high: 4200, unit: 'per set', note: 'Includes tiles up to $3.50/sqft' },
      { label: 'Per bathroom - hack & relay', low: 3100, high: 4700, unit: 'per bathroom' },
    ],
  },
  {
    id: 'ceiling',
    title: 'False Ceiling',
    items: [
      { label: 'Plasterboard flat ceiling', low: 4, high: 8, unit: 'per sqft' },
      { label: 'Cove lighting / L-box', low: 13, high: 25, unit: 'per ft run' },
      { label: 'Curtain or aircon pelmet', low: 13, high: 22, unit: 'per ft run' },
    ],
  },
  {
    id: 'glass-doors',
    title: 'Glass & Doors',
    items: [
      { label: 'Shower screen - fixed panel (frameless)', low: 300, high: 450, unit: 'per panel' },
      { label: 'Shower screen - fixed + swing door (frameless)', low: 600, high: 800, unit: 'per set' },
      { label: 'Laminated bedroom door - supply & install', low: 340, high: 500, unit: 'per door' },
      { label: 'Toilet door - bifold single panel', low: 450, high: 550, unit: 'per door' },
      { label: 'Toilet door - bifold louvre', low: 520, high: 650, unit: 'per door' },
    ],
  },
  {
    id: 'painting',
    title: 'Painting',
    items: [
      { label: '3-Room BTO - walls, ceiling & sealer', low: 1600, high: 2200, unit: 'lump sum' },
      { label: '4-Room BTO - walls, ceiling & sealer', low: 1900, high: 2600, unit: 'lump sum' },
      { label: '5-Room BTO - walls, ceiling & sealer', low: 2100, high: 2800, unit: 'lump sum' },
    ],
  },
  {
    id: 'electrical',
    title: 'Electrical Works (Per Point)',
    unitNote: 'Based on verified 2026 Singapore BTO contract rate schedules. Final cost depends on total point count.',
    items: [
      { label: 'Supply new lighting point', low: 45, high: 55, unit: 'per point' },
      { label: 'Install standard light fixture', low: 15, high: 20, unit: 'per fixture' },
      { label: 'Install trimless downlight / pendant light', low: 50, high: 50, unit: 'per fixture' },
      { label: 'Supply new LED & driver point', low: 50, high: 50, unit: 'per point' },
      { label: 'Install LED strip light (carpentry / false ceiling, up to 5m)', low: 60, high: 100, unit: 'per run' },
      { label: 'Supply new ceiling fan point / install fan', low: 55, high: 75, unit: 'per unit' },
      { label: '13A single power point (supply & install)', low: 80, high: 90, unit: 'per point' },
      { label: '13A double power point (supply & install)', low: 85, high: 85, unit: 'per point' },
      { label: '20A hob / hood / oven power point', low: 120, high: 120, unit: 'per point' },
      { label: 'CAT6E LAN data point', low: 150, high: 150, unit: 'per point' },
      { label: 'Conceal electrical point in wall', low: 40, high: 40, unit: 'per point' },
    ],
  },
  {
    id: 'hacking-prelims-plumbing',
    title: 'Hacking, Preliminaries & Plumbing Installation',
    unitNote: 'Plumbing rates cover installation labour only; sanitary fittings and PUB Licensed Plumber fees are separate.',
    items: [
      { label: 'Floor protection works (renovation period)', low: 300, high: 400, unit: 'lump sum' },
      { label: 'Debris disposal & haulage (2–3 trips)', low: 300, high: 400, unit: 'lump sum' },
      { label: 'General post-works cleaning (non-deep clean)', low: 300, high: 400, unit: 'lump sum' },
      { label: 'Hack service yard non-load-bearing wall + door/window', low: 450, high: 650, unit: 'lump sum', note: 'Make-good floor/ceiling ~$500; overhead yard beam/lintel ~$250 + PE endorsement ~$550 if needed.' },
      { label: 'Install kitchen sink & tap (labour)', low: 150, high: 150, unit: 'per set' },
      { label: 'Install storage water heater tank (labour)', low: 200, high: 200, unit: 'per unit' },
      { label: 'Install 2× bathroom basins/taps or shower sets (labour)', low: 200, high: 200, unit: 'per 2 sets' },
      { label: 'Install 2× standard toilet bowls / WCs (labour)', low: 300, high: 300, unit: 'per 2 sets' },
    ],
  },
  {
    id: 'custom-upgrades',
    title: 'Popular Custom Carpentry & Glass Upgrades',
    unitNote: 'Real late-2026 Singapore BTO add-on pricing from verified contracts.',
    items: [
      { label: 'Full-height shoe cabinet concealing HDB bomb shelter (5–8 ft)', low: 1500, high: 2640, unit: 'per unit' },
      { label: 'Full-height DB box concealment cabinet (2.5–5 ft)', low: 875, high: 1650, unit: 'per unit' },
      { label: 'Rounded carpentry corner top-up (half / full / curved storage)', low: 150, high: 300, unit: 'per corner' },
      { label: 'Additional soft-closing drawer', low: 80, high: 80, unit: 'per drawer' },
      { label: 'Slim-profile synchronised glass kitchen sliding door (3–6 panels)', low: 2850, high: 4800, unit: 'per set' },
      { label: 'Bathroom half-height wall with recessed shower niche', low: 750, high: 1000, unit: 'per bathroom' },
    ],
  },
];

export const sources = [
  { label: 'JS Carpentry - Carpentry Price List Singapore', url: 'https://jscarpentry.com.sg/pricelist/' },
  { label: 'WhiteArtz Carpentry - Price List 2026', url: 'https://whiteartz.com/carpentry-price-list-singapore/' },
  { label: 'Cabinets.sg - Carpentry Price List', url: 'https://cabinets.sg/carpentry-price-list-singapore/' },
  { label: 'Nippon Paint Singapore - Professional Painting Services', url: 'https://www.nipponpaint.com.sg/professional-painting-services/' },
  { label: 'MoneySmart - HDB Renovation Cost & Loan Guide Singapore (2026)', url: 'https://www.moneysmart.sg/personal-loan/hdb-renovation-cost-loan-guide-singapore-ms' },
  { label: 'RenoTake - Real Cost of Renovating a 4-Room BTO', url: 'https://renotake.sg/guides/4-room-bto-cost' },
  { label: '99.co - Renovation Cost Breakdown Singapore', url: 'https://www.99.co/singapore/insider/your-must-have-renovation-cost-breakdown/' },
  { label: 'Tiling.sg - Complete Tiling Price List Singapore', url: 'https://tiling.sg' },
];
