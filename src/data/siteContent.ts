export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullSummary: string;
  cadence: string;
  turnaround: string;
  checklist: string[];
  image?: string;
  imageAlt?: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  metricLabel: string;
  metricValue: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  property: string;
  serviceTag: string;
  quote: string;
  outcome: string;
}

export interface CareerRole {
  id: string;
  title: string;
  license: string;
  schedule: string;
  location: string;
}

export const COMPANY_INFO = {
  name: 'EverBreeze Comfort',
  shortName: 'EBC',
  domain: 'everbreezecomfort.ca',
  email: 'info@everbreezecomfort.ca',
  phone: '+1 (416) 550-6615',
  phoneHref: 'tel:+14165506615',
  address: '1200 Markham Road, Suite 210, Toronto, ON M1H 3C3',
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '11:00 AM – 6:00 PM' },
    { day: 'Emergency Dispatch', time: '24 Hours / 7 Days' },
  ],
  serviceAreas: [
    'Toronto',
    'North York',
    'Scarborough',
    'Etobicoke',
    'Markham',
    'Richmond Hill',
    'Vaughan',
    'Mississauga',
    'Ajax',
    'Pickering',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'fan-coil-maintenance',
    number: '01',
    title: 'Fan-Coil Repair & Maintenance',
    shortDesc:
      'In-suite condominium fan-coil servicing, seasonal changeover, coil cleaning, and component troubleshooting.',
    fullSummary:
      'High-rise fan-coil units run continuously across Toronto seasons. Our technicians execute comprehensive in-suite servicing—deep cleaning blower wheels and finned coils, lubricating motors, testing actuators and thermostats, and verifying hydronic flow—to lower suite energy draw and prevent mid-season breakdowns.',
    cadence: 'Semi-Annual (Spring & Fall)',
    turnaround: 'Same-day emergency / 45 min per suite',
    image: '/src/assets/images/service_fancoil_hvac_1796626390107.jpg',
    imageAlt: 'EverBreeze Comfort HVAC technician inspecting a condominium fan-coil unit and copper hydronic lines',
    checklist: [
      'Deep coil and blower assembly vacuuming & antimicrobial wash',
      'MERV-rated filter replacement and airflow static check',
      'Blower motor amp-draw testing and bearing lubrication',
      'Actuator valve, relay, and wall thermostat calibration',
      'Supply/return riser isolation check and temperature delta verification',
    ],
  },
  {
    id: 'drain-pan-restoration',
    number: '02',
    title: 'Fan-Coil Drain Pan Restoration',
    shortDesc:
      'Specialized rust treatment and heavy-duty epoxy coating to stop condensate leaks without costly full unit replacement.',
    fullSummary:
      'Corroded condensate pans are the leading cause of multi-floor water damage in GTA condominiums. Unless a pan has completely structural-failed, EverBreeze Comfort chemically strips scale and oxidation, treats active corrosion, and applies a waterproof industrial elastomeric liner to extend pan life by years at a fraction of replacement cost.',
    cadence: 'Inspection every 12 months',
    turnaround: '2–3 hours per suite with fast cure',
    checklist: [
      'Mechanical descaling and rust neutralization inside existing steel pan',
      'Pinhole sealing and structural seam reinforcement',
      'Two-coat waterproof antimicrobial epoxy/elastomeric barrier',
      'Condensate drain line pressurized flush and P-trap clearing',
      'Water-test flood verification before suite sign-off',
    ],
  },
  {
    id: 'plumbing-services',
    number: '03',
    title: 'Plumbing Repair & Installation',
    shortDesc:
      'Complete suite and common-area plumbing repairs, fixture replacements, water heaters, softeners, and drain clearing.',
    fullSummary:
      'From emergency riser leaks and shut-off valve replacements to kitchen sinks, bathroom faucets, showers, laundry centers, water heaters, and drain lines, our licensed plumbers resolve both urgent failures and scheduled suite upgrades cleanly and to Ontario Building Code standards.',
    cadence: 'On-Demand & Scheduled Preventative',
    turnaround: 'Under 2 hrs for active leaks',
    checklist: [
      'Faucets, kitchen & bath sinks, tubs, showers, and toilet rebuilds',
      'Condo laundry center hookups, braided supply hoses, and standpipes',
      'Water heater, booster pump, and water softener servicing',
      'Drainpipe snaking, hydro-jetting, and stack backup clearing',
      'Main shut-off valve upgrades and Kitec piping assessments',
    ],
  },
  {
    id: 'electrical-services',
    number: '04',
    title: 'Electrical Repair & Upgrades',
    shortDesc:
      'In-suite and building electrical troubleshooting, contactors, relays, fuses, radiator controls, and lighting upgrades.',
    fullSummary:
      'We handle mechanical control wiring and general residential/commercial electrical maintenance with precision—replacing worn fan-coil contactors and relays, upgrading common-element LED lighting, correcting breaker trips, and maintaining baseboard or hydronic control circuits.',
    cadence: 'Annual Safety Audit & On-Call',
    turnaround: 'Same-day diagnostic resolution',
    checklist: [
      'Fan-coil transformer, fuse, contactor, and relay replacement',
      'Suite breaker panel diagnostics, GFCI/AFCI outlet upgrades',
      'Corridor, garage, and stairwell high-efficiency LED retrofits',
      'Thermostat low-voltage wiring and radiator actuator controls',
      'Emergency lighting and exit sign battery testing',
    ],
  },
  {
    id: 'vent-duct-cleaning',
    number: '05',
    title: 'Dryer Vent & Air Shaft Cleaning',
    shortDesc:
      'Annual rotary cleaning for dryer ducts, bathroom exhausts, and make-up air shafts to eliminate lint fire hazards.',
    fullSummary:
      'Blocked dryer ducts and dusty make-up air shafts restrict building pressurization, strain appliances, and create severe fire risk. Our crews clear lint traps, vertical risers, rooftop termination hoods, and suite exhaust runs using negative-air containment and rotary brush systems.',
    cadence: 'Annual Building-Wide Program',
    turnaround: '15–25 suites completed daily',
    image: '/src/assets/images/service_duct_ventilation_1796626390327.jpg',
    imageAlt: 'Clean modern residential condominium corridor with brushed stainless steel ventilation diffuser',
    checklist: [
      'High-torque rotary brush cleaning of suite dryer exhaust runs',
      'Booster fan housing disassembly and lint accumulation removal',
      'Bathroom and kitchen exhaust grille degreasing and airflow check',
      'Make-up air corridor shaft vacuuming and damper inspection',
      'Digital before-and-after airflow documentation for condo boards',
    ],
  },
  {
    id: 'building-maintenance',
    number: '06',
    title: 'General Building Maintenance',
    shortDesc:
      'Experienced on-call superintendents and tailored preventative programs partnering directly with property managers.',
    fullSummary:
      'Eliminate the friction of coordinating half a dozen independent contractors. EverBreeze Comfort provides dependable relief superintendents, scheduled preventative walkthroughs, hardware repairs, door closer adjustments, and seasonal mechanical room monitoring under one unified contract.',
    cadence: 'Daily, Weekly, or Relief Coverage',
    turnaround: 'Dedicated manager single point of contact',
    checklist: [
      'On-call and vacation-relief certified building superintendents',
      'Weekly mechanical room log checks and leak patrol inspections',
      'Common-area door closers, locks, caulking, and drywall touch-ups',
      'Amenity room, lobby, and parking garage upkeep',
      'Consolidated monthly digital work-order and photo reporting',
    ],
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Upfront & Transparent Pricing',
    description:
      'Every repair or building maintenance contract begins with a clear, written scope and itemized rate. Zero hidden surcharges, surprise call-out fees, or unauthorized add-ons.',
    metricLabel: 'Billing Transparency',
    metricValue: '100% Written Quotes',
  },
  {
    number: '02',
    title: 'Combined Multi-Trade Services',
    description:
      'Consolidate HVAC fan-coil servicing, drain pan restoration, plumbing, electrical, duct cleaning, and general superintendent coverage under one accountable vendor.',
    metricLabel: 'Unified Coverage',
    metricValue: '6 Core Trades',
  },
  {
    number: '03',
    title: 'Vetted Technicians & Strict Ethics',
    description:
      'Our specialists are licensed, background-checked, and evaluated through weekly personalized site inspections and performance scoring to protect residents and property assets.',
    metricLabel: 'Quality Assurance',
    metricValue: 'Weekly Site Audits',
  },
  {
    number: '04',
    title: '24/7 Emergency Response',
    description:
      'Round-the-clock on-call dispatch across the GTA for active suite floods, no-heat emergencies, and electrical faults—complete with follow-ups and detailed incident reports.',
    metricLabel: 'Dispatch Availability',
    metricValue: '24/7 Year-Round',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Gloria Lee',
    role: 'Condominium Property Manager',
    property: '280-Suite Tower, North York',
    serviceTag: 'Fan-Coil & Drain Pan Program',
    quote:
      'Switching our semi-annual fan-coil maintenance and rusted drain pan restorations to EverBreeze Comfort cut emergency water leak calls in half within the first year. Their crews arrive on schedule and leave every suite spotless.',
    outcome: '52% fewer condensate leak incidents over 12 months',
  },
  {
    id: 't2',
    name: 'Adam John',
    role: 'Condo Board President',
    property: 'Harbourfront Residences, Toronto',
    serviceTag: 'Multi-Trade Maintenance Contract',
    quote:
      'Before working with EverBreeze, we had four separate contractors blaming each other whenever a heating or plumbing issue crossed trades. Having one accountable team with clear pricing made board budgeting straightforward.',
    outcome: 'Consolidated 4 vendor contracts into 1 agreement',
  },
  {
    id: 't3',
    name: 'Nick Patel',
    role: 'Senior Building Superintendent',
    property: 'Markham Centre Condominiums',
    serviceTag: 'Dryer Vent & Air Shaft Cleaning',
    quote:
      'Their duct and dryer vent crew completed 190 units in eight days with zero resident complaints. Every blocked booster fan was photographed and logged so our fire compliance binder was ready immediately.',
    outcome: '190 suites cleared in 8 days with photo logs',
  },
  {
    id: 't4',
    name: 'Ravi Menon',
    role: 'Unit Owner',
    property: 'CityPlace, Downtown Toronto',
    serviceTag: '24/7 Emergency HVAC & Thermostat',
    quote:
      'Our fan-coil stopped blowing warm air at 10 PM in January. Dispatch answered right away, the technician diagnosed a faulty actuator and relay within thirty minutes, and the invoice matched the upfront quote to the dollar.',
    outcome: 'Heat restored same night with upfront flat-rate repair',
  },
  {
    id: 't5',
    name: 'Andrea Holeman',
    role: 'Operations Director',
    property: 'GTA Multi-Residential Portfolio',
    serviceTag: 'Plumbing & Electrical Support',
    quote:
      'What separates EverBreeze Comfort is their weekly site inspection discipline. Whether it is a late-night drain backup or suite electrical troubleshooting, their reporting back to management is consistently thorough.',
    outcome: 'Adopted across 6 GTA residential properties',
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'hvac-tech',
    title: 'Condominium Fan-Coil & HVAC Technician (313A / 313D / G2)',
    license: 'Valid Ontario Refrigeration & Gas Certification',
    schedule: 'Full-Time · Rotating On-Call',
    location: 'Greater Toronto Area',
  },
  {
    id: 'plumber',
    title: 'Licensed Service Plumber (306A)',
    license: 'Ontario Certificate of Qualification (306A)',
    schedule: 'Full-Time · Day & Emergency Rotation',
    location: 'Toronto & Markham',
  },
  {
    id: 'superintendent',
    title: 'Relief & Mobile Building Superintendent',
    license: '3+ Years High-Rise Condo Operations',
    schedule: 'Full-Time / Flexible Relief',
    location: 'GTA East & Central',
  },
];
