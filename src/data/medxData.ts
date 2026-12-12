export interface HardwareModel {
  id: string;
  code: string;
  name: string;
  category: string;
  diagonal: string;
  formFactor: string;
  deployment: string;
  image: string;
  altImage?: string;
  /** Relative scale factor (width %) inside the studio frame to preserve physical proportion */
  relativeWidthPercent: number;
  /** Vertical positioning hint inside studio frame */
  studioAlignment: 'floor' | 'wall';
  summary: string;
  architectureNote: string;
  specs: {
    label: string;
    value: string;
  }[];
  environments: string[];
}

export interface ModalitySpec {
  id: string;
  index: string;
  name: string;
  band: string;
  role: string;
  description: string;
  hardwareComponent: string;
}

export interface ComparisonRow {
  dimension: string;
  mri: string;
  handheld: string;
  medx: string;
}

export interface ApplicationDomain {
  index: string;
  title: string;
  summary: string;
  environments: string;
  recommendedModelIds: string[];
}

export const HARDWARE_MODELS: HardwareModel[] = [
  {
    id: 'medx-12',
    code: 'MX-12',
    name: 'MED-X 12',
    category: 'Portable hardware',
    diagonal: '12-inch mobile slab & dock',
    formFactor: 'Dismountable rugged tablet + vehicle/bench dock',
    deployment: 'Field, backpack, EMS & military triage',
    image: '/assets/medx/medx-12-hero.jpg',
    altImage: '/assets/medx/medx-12-dark.jpg',
    relativeWidthPercent: 60,
    studioAlignment: 'floor',
    summary:
      'Precision-machined 12-inch multimodal diagnostic slab paired with an anodized aluminum docking cradle and quick-swap magnetic probe interface.',
    architectureNote:
      'Engineered to transition seamlessly from vehicle-mounted MIL-STD-1275E power to dismounted hot-swap LiFePO4 battery operation with zero reboot downtime.',
    specs: [
      { label: 'Display', value: '12" high-luminance clinical glass' },
      { label: 'Compute Core', value: '60 TOPS Hub NPU + FPGA + 8 TOPS Probe ASIC' },
      { label: 'Modalities', value: 'Ultrasound · Doppler · Photoacoustic · Raman' },
      { label: 'Battery Runtime', value: '3.5+ hrs dual hot-swap LiFePO4 (65 Wh)' },
      { label: 'Vehicle Power', value: '9–36V MIL-STD-1275E surge-protected dock' },
      { label: 'Probe Heads', value: 'Quick-swap magnetic (MOD-V / A / S / MSK)' },
    ],
    environments: ['Ambulances & CASEVAC', 'Rotary aircraft', 'Rural bedside care', 'Tactical field triage'],
  },
  {
    id: 'medx-20',
    code: 'MX-20',
    name: 'MED-X 20',
    category: 'Compact clinical hardware',
    diagonal: '20-inch flat wall unit',
    formFactor: 'Flush-mount aluminum chassis with recessed wireless probe bay',
    deployment: 'Compact exam rooms, dental & urgent care',
    image: '/assets/medx/medx-20.jpg',
    relativeWidthPercent: 72,
    studioAlignment: 'wall',
    summary:
      'Zero-footprint wall-mounted clinical display crafted from a single bead-blasted aluminum enclosure with an integrated inductive wireless probe bay.',
    architectureNote:
      'Replaces wheeled imaging carts in space-constrained operatories while running the identical four-modality sensing pipeline and embedded silicon stack.',
    specs: [
      { label: 'Display', value: '20" edge-to-edge optical clinical panel' },
      { label: 'Mounting', value: 'Flush wall plate, zero floor footprint' },
      { label: 'Probe Dock', value: 'Recessed flush wireless inductive bay' },
      { label: 'Modalities', value: 'Ultrasound · Doppler · Photoacoustic · Raman' },
      { label: 'Compute Core', value: '60 TOPS Hub NPU + deterministic HW-MCP bus' },
      { label: 'Integration', value: 'DICOM / PACS / local air-gapped sync' },
    ],
    environments: ['Compact exam rooms', 'Dental & maxillofacial', 'Urgent care bays', 'Dermatology suites'],
  },
  {
    id: 'medx-27',
    code: 'MX-27',
    name: 'MED-X 27',
    category: 'Specialty clinical hardware',
    diagonal: '27-inch flat wall unit',
    formFactor: 'Wide-format wall display with flush wireless probe dock',
    deployment: 'Prenatal, OB-GYN & outpatient specialty clinics',
    image: '/assets/medx/medx-27.jpg',
    relativeWidthPercent: 83,
    studioAlignment: 'wall',
    summary:
      'Expanded 27-inch specialty clinical architecture calibrated for simultaneous high-resolution B-mode anatomy, Doppler hemodynamics, and spectral tissue overlays.',
    architectureNote:
      'Designed for multi-parametric outpatient workflows where clinician and patient review live structural and molecular readouts from a single wall plane.',
    specs: [
      { label: 'Display', value: '27" color-calibrated clinical glass panel' },
      { label: 'Multi-View', value: 'Simultaneous 4-quadrant modality fusion' },
      { label: 'Probe Dock', value: 'Integrated flush wireless probe cradle' },
      { label: 'Optical Safety', value: 'Hardware lockstep laser safety gate' },
      { label: 'Noise Floor', value: '>75 dB PSRR isolated linear acoustic rails' },
      { label: 'Turnaround', value: '<5 min multi-parametric clinical triage' },
    ],
    environments: ['Prenatal & OB-GYN', 'Vascular clinics', 'Outpatient imaging', 'Sports medicine & MSK'],
  },
  {
    id: 'medx-65',
    code: 'MX-65',
    name: 'MED-X 65',
    category: 'Enterprise visualization',
    diagonal: '65-inch flat wall system',
    formFactor: 'Architectural surgical wall system with flush probe bay',
    deployment: 'Hospital trauma bays, surgical suites & PACS hubs',
    image: '/assets/medx/medx-65.jpg',
    relativeWidthPercent: 96,
    studioAlignment: 'wall',
    summary:
      'Monumental 65-inch enterprise visualization wall built for collaborative trauma resuscitation, intraoperative guidance, and synchronized hospital telemetry.',
    architectureNote:
      'Shares the exact modular probe family and deterministic inference core as MED-X 12, scaling bedside acquisition to room-wide surgical visibility.',
    specs: [
      { label: 'Display', value: '65" architectural surgical visualization wall' },
      { label: 'Enterprise Sync', value: 'Native EHR, MHR & DICOM / PACS bridge' },
      { label: 'Probe Dock', value: 'Flush central wireless probe bay' },
      { label: 'Enclosure', value: 'Seamless wipe-down CNC anodized aluminum' },
      { label: 'Modalities', value: 'Full 4-modality structural + molecular suite' },
      { label: 'Inference', value: 'Zero-copy edge reconstruction, zero cloud lag' },
    ],
    environments: ['Level-1 trauma bays', 'Operating theaters', 'Interventional suites', 'Enterprise hospital hubs'],
  },
];

export const SENSING_MODALITIES: ModalitySpec[] = [
  {
    id: 'ultrasound',
    index: '01',
    name: 'Ultrasound',
    band: '5–12 MHz Array',
    role: 'Structural Anatomy',
    description:
      'High-frequency acoustic beamforming delivers crisp grayscale tissue boundaries and real-time anatomical depth mapping.',
    hardwareComponent: '5–12 MHz Ultrasound Transducer Array',
  },
  {
    id: 'doppler',
    index: '02',
    name: 'Doppler',
    band: 'Color & Spectral Flow',
    role: 'Vascular Hemodynamics',
    description:
      'Co-registered pulsed-wave and color Doppler captures arterial velocity, perfusion dynamics, and microvascular flow in real time.',
    hardwareComponent: 'Sub-Watt Probe Neural ASIC (8 TOPS)',
  },
  {
    id: 'photoacoustic',
    index: '03',
    name: 'Photoacoustic',
    band: 'Bilateral 10 ns Laser',
    role: 'Oxygenation & Depth Contrast',
    description:
      'Dual nanosecond pulsed optical fibers excite deep tissue chromophores, converting optical absorption into acoustic resolution.',
    hardwareComponent: 'Bilateral 10 ns Laser Fibers + Lockstep Safety Gate',
  },
  {
    id: 'spectrometer',
    index: '04',
    name: 'Nano-Spectrometer',
    band: 'Probe-Scale Raman',
    role: 'Molecular Chemistry',
    description:
      'The integrated Blaise Nano-Spectrometer brings laboratory-grade vibrational tissue chemistry directly inside the handheld probe.',
    hardwareComponent: 'Blaise Nano-Spectrometer Core',
  },
];

export const PROBLEM_PILLARS = [
  {
    index: '01',
    title: 'Four Carts',
    detail: 'Separate rooms and capital equipment required to pair anatomical imaging with optical diagnostics.',
  },
  {
    index: '02',
    title: 'Shielded Rooms',
    detail: 'Multi-ton fixed infrastructure locks advanced tissue characterization inside centralized bunkers.',
  },
  {
    index: '03',
    title: 'Multi-Day Wait',
    detail: 'Sequential lab handoffs and external biopsy turnaround delay urgent clinical triage.',
  },
  {
    index: '04',
    title: 'Blind Field Ops',
    detail: 'First responders and mobile clinicians operate without molecular tissue insight outside hospitals.',
  },
];

export const BATTLECARD_ROWS: ComparisonRow[] = [
  {
    dimension: 'Sensing',
    mri: 'Static anatomy',
    handheld: 'B-Mode & basic Doppler',
    medx: 'Ultrasound + Doppler + Photoacoustic + Nano-Spectrometer',
  },
  {
    dimension: 'Form Factor',
    mri: 'Shielded room',
    handheld: 'Single-view wand',
    medx: '12" backpack slab + 20" / 27" / 65" flat wall systems',
  },
  {
    dimension: 'Turnaround',
    mri: 'Days to result',
    handheld: 'Structural only',
    medx: '<5 min multi-parametric triage',
  },
  {
    dimension: 'Economics',
    mri: '$1M+ CapEx',
    handheld: 'Low CapEx, limited depth',
    medx: '$25K core architecture, near-zero per-scan cost',
  },
];

export const POWER_SPECIFICATIONS = [
  {
    index: '01',
    title: 'Dual Hot-Swap LiFePO4 (65 Wh)',
    metric: '3.5+ HRS',
    description:
      'Continuous dismounted scanning with live battery cycling and zero thermal throttling or session interruption.',
  },
  {
    index: '02',
    title: '9–36V MIL-STD-1275E Dock',
    metric: '9–36V DC',
    description:
      'Engineered for direct vehicle integration across ambulances, fire apparatus, and rotary-wing medical aircraft with transient surge protection.',
  },
  {
    index: '03',
    title: '>75 dB PSRR Linear Rails',
    metric: '>75 dB',
    description:
      'Dedicated analog power isolation separates switching regulator noise from picovolt acoustic and optical receiver chains.',
  },
];

export const APPLICATION_DOMAINS: ApplicationDomain[] = [
  {
    index: '01',
    title: 'First Responders & Military',
    summary: 'Rapid structural and molecular trauma triage in austere, air-gapped environments without cloud dependency.',
    environments: 'Helicopters, ambulances, fire trucks, air-gapped CASEVAC',
    recommendedModelIds: ['medx-12'],
  },
  {
    index: '02',
    title: 'Specialty & Commercial Clinics',
    summary: 'Wall-mounted, zero-cart multimodal imaging that elevates point-of-care specialty examinations.',
    environments: 'Dental, prenatal / OB-GYN, dermatology, urgent care',
    recommendedModelIds: ['medx-20', 'medx-27'],
  },
  {
    index: '03',
    title: 'Enterprise Hospitals',
    summary: 'Architectural room-scale visualization synced natively into hospital radiology and surgical workflows.',
    environments: 'Trauma bays & surgical suites with native EHR / MHR / PACS sync',
    recommendedModelIds: ['medx-65'],
  },
  {
    index: '04',
    title: 'Distributed Mobile Care',
    summary: 'Laboratory-grade tissue characterization packed into a single dismountable aluminum slab.',
    environments: 'Traveling clinicians and rural bedside diagnostics',
    recommendedModelIds: ['medx-12'],
  },
];
