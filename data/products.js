/**
 * data/products.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Product catalog data for Wise Heritage.
 *
 * Exports:
 *  - products   — Full array of dental equipment product objects
 *  - categories — Ordered list of all product category strings (includes 'All')
 *
 * Product shape:
 *  {
 *    id          : number    — Unique integer used in route params (/products/[id])
 *    name        : string    — Display name shown in headings and cards
 *    category    : string    — Must match one of the strings in `categories`
 *    brand       : string    — Manufacturer or brand label
 *    price       : string    — Starting price string, e.g. "From RM 18,000"
 *    description : string    — Short summary used in catalog cards and product hero
 *    features    : string[]  — Bullet-point benefits shown in the product detail
 *    specs       : object    — Key-value specification table entries
 *    image       : string    — Unicode glyph used as a placeholder icon
 *    badge       : string|null  — Optional badge label shown on cards
 *    badgeColor  : string|null  — Badge colour hint ('blue' | 'sky' | null)
 *  }
 *
 * Usage:
 *   import { products, categories } from '~/data/products.js'
 * ─────────────────────────────────────────────────────────────────────────────
 */
// Product dataset for Wise Heritage
export const products = [

  {
    id: 1,
    name: 'AIRFLOW Prophylaxis Master',
    category: 'Prophylaxis Systems',
    brand: 'EMS',
    price: 'From RM 18,000',
    description:
      'Flagship EMS guided biofilm therapy platform with integrated AIRFLOW, PERIOFLOW, and PIEZON workflows for modern hygiene rooms.',
    features: ['Guided biofilm workflow', 'Integrated powder chambers', 'Perio and supra applications', 'Touch interface presets', 'Ergonomic hose management'],
    specs: { Workflow: 'AIRFLOW / PERIOFLOW / PIEZON', Interface: 'Touch display', Irrigation: 'Integrated', Mobility: 'Cart-based', Warranty: '2 Years' },
    image: '✦',
    badge: 'EMS Flagship',
    badgeColor: 'blue',
  },
  {
    id: 2,
    name: 'DentaStar Treatment Unit',
    category: 'Dental Units',
    brand: 'KaVo',
    price: 'From RM 32,000',
    description:
      'Integrated treatment unit configured for high-throughput restorative and general dentistry workflows with clean operator ergonomics.',
    features: ['5 instrument holders', 'Touch display controls', 'Purified water line', 'Anti-retraction system', 'Assistant-side delivery'],
    specs: { Water: '2-4 bar', Air: '2.5 bar', Instruments: '5 slots', Display: '7-inch touchscreen', Warranty: '2 Years' },
    image: '◼',
    badge: 'Clinic Core',
    badgeColor: 'sky',
  },
  {
    id: 3,
    name: 'PanoXray 3D CBCT',
    category: 'X-Ray & Imaging',
    brand: 'Planmeca',
    price: 'From RM 75,000',
    description:
      'High-resolution CBCT platform for implant planning, orthodontic analysis, and advanced diagnostic imaging.',
    features: ['3D volume imaging', 'Low-dose acquisition', 'Panoramic plus ceph', 'DICOM compatible', 'Cloud-ready export'],
    specs: { Resolution: '75-600 um', 'Scan Time': '5-26 s', FOV: '5x5 to 23x16 cm', Output: 'DICOM', Warranty: '2 Years' },
    image: '◎',
    badge: 'Imaging',
    badgeColor: 'blue',
  },
  {
    id: 4,
    name: 'AutoClave Pro 22L',
    category: 'Sterilization',
    brand: 'W&H',
    price: 'From RM 8,500',
    description:
      'Class B vacuum autoclave for wrapped, hollow, and porous instruments with full documentation support.',
    features: ['Class B pre-vacuum', '22L chamber', 'USB documentation', 'Auto refill support', 'Validated cycles'],
    specs: { Chamber: '22 L', Temperature: '121C / 134C', 'Cycle Time': '28 min', Power: '2400W', Warranty: '2 Years' },
    image: '▣',
    badge: 'Best Seller',
    badgeColor: 'blue',
  },
  {
    id: 5,
    name: 'TorqueMax Air Turbine',
    category: 'Handpieces',
    brand: 'NSK',
    price: 'From RM 1,200',
    description:
      'High-speed air turbine with ceramic bearings, illumination, and autoclavable design for smooth daily use.',
    features: ['LED illumination', 'Ceramic bearings', 'Push-button chuck', 'Anti-retraction valve', 'Autoclavable to 135C'],
    specs: { Speed: '300,000-400,000 rpm', Chuck: 'Push button', Coupling: 'Midwest 4-hole', Sterilisation: '135C', Warranty: '1 Year' },
    image: '⟐',
    badge: null,
    badgeColor: null,
  },
  {
    id: 6,
    name: 'PiezoCare Ultrasonic Scaler',
    category: 'Scalers & Polishers',
    brand: 'EMS',
    price: 'From RM 4,500',
    description:
      'Piezoelectric scaling unit with fine power control and anti-heating performance for precise supra and subgingival therapy.',
    features: ['LED handpiece', '10 power levels', 'Anti-heating system', '6 scaler tips', 'Integrated irrigation'],
    specs: { Frequency: '28-32 kHz', Levels: '10', Flow: '10-70 ml/min', Power: '60W', Warranty: '2 Years' },
    image: '◈',
    badge: 'EMS',
    badgeColor: 'sky',
  },
  {
    id: 7,
    name: 'IntraOral Camera HD',
    category: 'Imaging & Cameras',
    brand: 'Carestream',
    price: 'From RM 3,200',
    description:
      'Full-HD intraoral camera for patient communication, case documentation, and chairside education.',
    features: ['1080p output', '4x optical zoom', 'Auto white balance', 'USB-C', 'Anti-mist lens'],
    specs: { Resolution: '1920x1080', FrameRate: '60 fps', Connectivity: 'USB-C', Magnification: '4x', Warranty: '1 Year' },
    image: '◉',
    badge: 'New',
    badgeColor: 'sky',
  },
  {
    id: 8,
    name: 'DentaLight LED Curing',
    category: 'Curing Lights',
    brand: 'Dentsply',
    price: 'From RM 1,800',
    description:
      'Cordless curing light with dual wavelength output for restorative materials across daily procedures.',
    features: ['Dual wavelength', 'High intensity', '10-second mode', 'Cordless battery', 'Digital display'],
    specs: { Wavelength: '420-480 nm', Intensity: '2000 mW/cm2', Battery: 'Li-Ion', Charge: '2 hours', Warranty: '1 Year' },
    image: '✺',
    badge: null,
    badgeColor: null,
  },
  {
    id: 9,
    name: 'NitrousComfort Sedation Unit',
    category: 'Sedation Systems',
    brand: 'Porter',
    price: 'From RM 12,000',
    description:
      'Conscious sedation delivery system with fail-safe controls and portable operation for anxious-patient workflows.',
    features: ['Fail-safe gas ratio', 'Scavenging system', 'Auto shutoff', 'Color-coded flowmeters', 'Portable frame'],
    specs: { Oxygen: '30-100%', Nitrous: '0-70%', Flow: '0-15 L/min', Cylinders: 'E, G, H', Warranty: '2 Years' },
    image: '◌',
    badge: null,
    badgeColor: null,
  },
  {
    id: 10,
    name: 'ClinicAir Compressor 50L',
    category: 'Compressors',
    brand: 'Jun-Air',
    price: 'From RM 5,500',
    description:
      'Oil-free compressor delivering quiet, dry, clinic-grade air output for daily treatment rooms.',
    features: ['Oil-free motor', '39 dB quiet operation', 'Dry air output', 'Auto pressure control', 'Easy service access'],
    specs: { Tank: '50 L', Flow: '90 L/min', Pressure: '8 bar', Noise: '39 dB(A)', Warranty: '3 Years' },
    image: '△',
    badge: 'Best Seller',
    badgeColor: 'blue',
  },
  {
    id: 11,
    name: 'ProVacuum Suction Unit',
    category: 'Suction Systems',
    brand: 'Cattani',
    price: 'From RM 7,800',
    description:
      'Dry-vacuum suction unit with amalgam separation support for reliable single-room or central surgery extraction.',
    features: ['ISO-aligned separation', 'Low maintenance', 'Silent operation', 'Easy disposal', 'Compact footprint'],
    specs: { Vacuum: '-0.7 bar', Flow: '300 L/min', Motor: '0.55 kW', Efficiency: '99.7%', Warranty: '2 Years' },
    image: '◇',
    badge: null,
    badgeColor: null,
  },
  {
    id: 12,
    name: 'OrthoScan Digital X-Ray',
    category: 'X-Ray & Imaging',
    brand: 'Vatech',
    price: 'From RM 22,000',
    description:
      'Digital panoramic X-ray system with ceph capability and low-dose protocols for busy diagnostics rooms.',
    features: ['Flat panel sensor', 'Panoramic plus ceph', 'Auto-positioning laser', 'DICOM III', 'Cloud-ready'],
    specs: { kV: '60-90 kV', mA: '2-12 mA', 'Image Time': '14.1 s', 'Pixel Size': '100 um', Warranty: '2 Years' },
    image: '⬡',
    badge: null,
    badgeColor: null,
  },
]

export const categories = [
  'All',
  'Prophylaxis Systems',
  'Dental Units',
  'X-Ray & Imaging',
  'Sterilization',
  'Handpieces',
  'Scalers & Polishers',
  'Imaging & Cameras',
  'Curing Lights',
  'Sedation Systems',
  'Compressors',
  'Suction Systems',
]
