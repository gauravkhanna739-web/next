export type PageRoute = 'home' | 'services' | 'faq' | 'blog';

export type ServiceId =
  | 'washing-machine'
  | 'refrigerator'
  | 'air-conditioner'
  | 'microwave-oven';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  typesCovered: string[];
  commonIssues: string[];
  whatWeDo: string[];
  brands: string[];
  typicalVisit: string;
  inspectionNote: string;
  warrantyNote: string;
}

export interface FaqItem {
  id: string;
  category: 'General & Booking' | 'Washing Machine' | 'Refrigerator' | 'AC Repair' | 'Microwave Oven';
  question: string;
  answer: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: 'Washing Machine' | 'Refrigerator' | 'AC Repair' | 'Microwave Oven' | 'Seasonal Care';
  publishedDate: string;
  readTime: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  author: string;
  relatedService: ServiceId;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  quickTip: string;
}

export interface Testimonial {
  id: string;
  name: string;
  locality: string;
  appliance: string;
  quote: string;
  resolution: string;
}

export const BUSINESS = {
  name: 'Next Gen Washing Machine Service Center',
  shortName: 'Next Gen Service',
  phoneDisplay: '6362915596',
  phoneFormatted: '+91 63629 15596',
  phoneHref: 'tel:+916362915596',
  whatsappNumber: '916362915596',
  city: 'Chikkamagaluru',
  state: 'Karnataka',
  pincode: '577101',
  addressLine: 'Doorstep Home Service Across Chikkamagaluru, Karnataka 577101',
  hours: 'Monday – Sunday · 8:00 AM – 8:30 PM',
  serviceAreas: [
    'IG Road',
    'Vijayapura',
    'Basavanahalli',
    'Hiremagalur',
    'Kalyana Nagar',
    'RG Road',
    'Jaynagar',
    'Mugthihalli',
    'Indavara',
    'Rathnagiri Bore',
    'Housing Board',
    'KM Road',
  ],
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage = `Hello ${BUSINESS.name}, I need appliance repair service in Chikkamagaluru.`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message || defaultMessage)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_appliance_technician_1798094600048.jpg',
  alt: 'Technician from Next Gen Washing Machine Service Center testing a front-load washing machine with a digital multimeter',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'washing-machine',
    index: '01',
    shortTitle: 'Washing Machine',
    title: 'Washing Machine Repair Service',
    tagline: 'Front-load, top-load, and semi-automatic diagnostics and component repair at your doorstep.',
    description:
      'From inverter PCB faults and worn drum bearings to drainage blockages and inlet valve failures, we inspect your washer on-site and fix the root cause with reliable replacement parts.',
    image: '/src/assets/images/service_washing_machine_1798094599874.jpg',
    imageAlt: 'Technician inspecting the stainless steel drum and door gasket of a front-load washing machine',
    typesCovered: ['Front-Load Automatic', 'Top-Load Automatic', 'Semi-Automatic Twin Tub', 'Washer-Dryer Combos'],
    commonIssues: [
      'Machine not spinning, draining, or completing the cycle',
      'Loud banging noise or heavy vibration during spin mode',
      'Water leaking from the door gasket, bottom hose, or inlet pipe',
      'Error codes on display (OE, IE, UE, LE, E10, F21)',
      'Power not turning on or unresponsive control board',
    ],
    whatWeDo: [
      'Multi-point electrical, motor, and drain pump testing',
      'Drum bearing, shock absorber, and belt replacement',
      'Descaling of heater coils and hard-water sediment clearing',
      'Control PCB repair, door lock switch, and sensor replacement',
    ],
    brands: ['LG', 'Samsung', 'IFB', 'Bosch', 'Whirlpool', 'Siemens', 'Haier', 'Godrej', 'Panasonic', 'Onida'],
    typicalVisit: 'Same-day visit in Chikkamagaluru',
    inspectionNote: 'Clear written estimate shared before any part is replaced.',
    warrantyNote: 'Service warranty provided on replaced spare parts.',
  },
  {
    id: 'refrigerator',
    index: '02',
    shortTitle: 'Refrigerator',
    title: 'Refrigerator Repair Service',
    tagline: 'Fast, accurate cooling diagnostics for single-door, double-door, and side-by-side fridges.',
    description:
      'When food spoils or ice builds up unexpectedly, quick diagnosis saves both your groceries and compressor. We handle gas refilling, thermostat faults, defrost timers, and inverter board issues right in your kitchen.',
    image: '/src/assets/images/service_refrigerator_1798094599634.jpg',
    imageAlt: 'Technician checking the interior cooling airflow panel of a stainless steel double-door refrigerator',
    typesCovered: ['Single-Door Direct Cool', 'Double-Door Frost-Free', 'Triple-Door & Multi-Door', 'Side-by-Side Inverter'],
    commonIssues: [
      'Refrigerator running continuously but not cooling inside',
      'Freezer works normally while the lower fridge section stays warm',
      'Excessive frost buildup or water leaking onto the kitchen floor',
      'Clicking sounds, tripped MCB, or unusual compressor vibration',
      'Damaged rubber door gasket causing air leaks and sweating',
    ],
    whatWeDo: [
      'Leak detection, vacuuming, and precision refrigerant gas refilling',
      'Compressor relay, overload protector, and capacitor replacement',
      'Defrost heater, bimetal thermostat, and fan motor servicing',
      'Inverter PCB diagnostics and door seal alignment',
    ],
    brands: ['Samsung', 'LG', 'Whirlpool', 'Godrej', 'Haier', 'Bosch', 'Hitachi', 'Panasonic', 'Kelvinator'],
    typicalVisit: 'Priority same-day slots for cooling emergencies',
    inspectionNote: 'Pressure and electrical test completed before recommending gas fill.',
    warrantyNote: 'Guaranteed leak test and spare part warranty on every repair.',
  },
  {
    id: 'air-conditioner',
    index: '03',
    shortTitle: 'AC Repair',
    title: 'AC Repair Service',
    tagline: 'Split and window AC repair, deep foam-jet servicing, gas charging, and clean installation.',
    description:
      'Keep indoor cooling crisp and power bills under control during warm afternoons and humid post-monsoon months. We service both domestic homes and small offices across Chikkamagaluru.',
    image: '/src/assets/images/service_air_conditioner_1798094601708.jpg',
    imageAlt: 'Technician on a step ladder inspecting a wall-mounted split air conditioner indoor unit',
    typesCovered: ['Split Inverter AC', 'Split Non-Inverter AC', 'Window AC', 'Small Office Wall Units'],
    commonIssues: [
      'Air blowing at room temperature with weak or zero cooling',
      'Water dripping from the indoor unit onto walls or furniture',
      'Musty smell, dusty vents, or reduced airflow speed',
      'Outdoor compressor failing to kick in or turning off rapidly',
      'Remote sensor fault, swinging louver jam, or blinking error lights',
    ],
    whatWeDo: [
      'Foam-jet indoor and outdoor coil cleaning with splash-guard cover',
      'Copper pipe leak testing, flaring, and R32 / R410A / R22 gas top-up',
      'Capacitor, blower motor, contactor, and PCB repair',
      'Proper slope correction for drain lines and neat re-installation',
    ],
    brands: ['Voltas', 'Daikin', 'LG', 'Blue Star', 'Hitachi', 'Carrier', 'Lloyd', 'Samsung', 'Panasonic', 'Godrej'],
    typicalVisit: 'Scheduled doorstep visit across town and nearby estates',
    inspectionNote: 'Amperage and coil pressure checked before quoting gas or PCB work.',
    warrantyNote: 'Clear breakdown of cleaning, labor, and part charges.',
  },
  {
    id: 'microwave-oven',
    index: '04',
    shortTitle: 'Microwave Oven',
    title: 'Microwave Oven Repair Service',
    tagline: 'Safe component-level repair for solo, grill, and convection microwave ovens.',
    description:
      'High-voltage microwave components require careful hands and calibrated testing meters. We repair heating failures, sparking cavities, faulty touchpads, and door interlock switches safely.',
    image: '/src/assets/images/service_microwave_oven_1798094601164.jpg',
    imageAlt: 'Technician diagnosing the control panel circuit of a black stainless steel convection microwave oven',
    typesCovered: ['Solo Microwave', 'Grill Microwave', 'Convection Microwave', 'Built-In Kitchen Ovens'],
    commonIssues: [
      'Oven light and turntable work normally, but food stays cold',
      'Sparks or burning smell inside the cooking chamber',
      'Start button or membrane keypad stops responding to presses',
      'Turntable glass plate not rotating during cooking',
      'Door switch latch jammed or appliance shuts off mid-cycle',
    ],
    whatWeDo: [
      'Safe discharge and testing of high-voltage capacitor and diode',
      'Magnetron replacement and waveguide mica sheet renewal',
      'Touchpad membrane, main relay board, and thermal fuse repair',
      'Door interlock micro-switch calibration and turntable motor swap',
    ],
    brands: ['IFB', 'LG', 'Samsung', 'Panasonic', 'Whirlpool', 'Morphy Richards', 'Bajaj', 'Bosch', 'Godrej'],
    typicalVisit: 'Convenient home inspection or quick workshop bench test',
    inspectionNote: 'Honest repair-vs-replace guidance if cavity rust is severe.',
    warrantyNote: 'Safety-checked and heat-tested before handover.',
  },
];

export const ASSURANCES = [
  {
    value: '4',
    label: 'Core Appliances',
    detail: 'Washers, fridges, ACs, and microwaves',
  },
  {
    value: 'Same-Day',
    label: 'Chikkamagaluru Visits',
    detail: 'Prompt doorstep scheduling 7 days a week',
  },
  {
    value: 'Upfront',
    label: 'Quote Before Work',
    detail: 'No surprise charges after repair begins',
  },
  {
    value: '6362915596',
    label: 'Direct Technician Line',
    detail: 'Speak directly without call-center loops',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Call or Request a Visit',
    description:
      'Tap the call button for 6362915596 or submit the short callback form with your appliance type and area in Chikkamagaluru.',
  },
  {
    number: '02',
    title: 'On-Site Diagnosis & Quote',
    description:
      'Our technician arrives with testing meters and common spares, identifies the exact fault, and shares a clear price before starting.',
  },
  {
    number: '03',
    title: 'Clean Repair & Test Run',
    description:
      'Once approved, we complete the repair, test cooling, spin, or heating cycles thoroughly, and leave your utility space neat.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Raghavendra Rao',
    locality: 'Vijayapura, Chikkamagaluru',
    appliance: 'Front-Load Washing Machine',
    quote:
      'Our front-load washer stopped draining mid-wash and started throwing an error code on Sunday morning. They arrived the same afternoon, cleared a jammed coin trap and replaced the drain pump without overcharging.',
    resolution: 'Drain pump replaced & test wash completed in one visit',
  },
  {
    id: 't2',
    name: 'Meghana Kulkarni',
    locality: 'Basavanahalli, Chikkamagaluru',
    appliance: 'Double-Door Refrigerator',
    quote:
      'The freezer was icy cold while vegetables below kept spoiling. Instead of blindly pushing a gas refill, the technician checked the defrost heater and replaced the faulty fan motor. Cooling returned evenly by evening.',
    resolution: 'Evaporator fan & defrost sensor replaced',
  },
  {
    id: 't3',
    name: 'Syed Imran',
    locality: 'IG Road, Chikkamagaluru',
    appliance: 'Split AC & Microwave Oven',
    quote:
      'We booked them for bedroom AC water dripping and our IFB microwave stopped heating a week later. Honest explanation of what actually needed replacement, clean work area, and easy to reach directly on phone.',
    resolution: 'AC drain line cleared & microwave diode replaced',
  },
];

export const FAQ_CATEGORIES: Array<FaqItem['category']> = [
  'General & Booking',
  'Washing Machine',
  'Refrigerator',
  'AC Repair',
  'Microwave Oven',
];

export const FAQS: FaqItem[] = [
  {
    id: 'gen-1',
    category: 'General & Booking',
    question: 'How do I book a repair visit in Chikkamagaluru?',
    answer:
      'Call us directly on 6362915596 or submit the service request form on this website. Share your appliance type, brand, symptom, and locality—we confirm an arrival slot right away.',
  },
  {
    id: 'gen-2',
    category: 'General & Booking',
    question: 'Which areas around Chikkamagaluru do you cover?',
    answer:
      'We provide doorstep service across Chikkamagaluru town including IG Road, Vijayapura, Basavanahalli, Kalyana Nagar, RG Road, Jaynagar, Hiremagalur, Housing Board, Rathnagiri Bore, KM Road, and nearby residential areas like Mugthihalli and Indavara.',
  },
  {
    id: 'gen-3',
    category: 'General & Booking',
    question: 'Will I know the repair cost before work begins?',
    answer:
      'Yes. After inspecting your appliance with testing meters, the technician explains what failed and gives an upfront estimate covering labor and any required spare parts. Repair work proceeds only after your approval.',
  },
  {
    id: 'gen-4',
    category: 'General & Booking',
    question: 'Do you repair multiple brands or only one manufacturer?',
    answer:
      'We are an independent multi-brand service center handling LG, Samsung, IFB, Bosch, Whirlpool, Godrej, Haier, Panasonic, Voltas, Daikin, Hitachi, Blue Star, Carrier, Lloyd, and more.',
  },
  {
    id: 'gen-5',
    category: 'General & Booking',
    question: 'What are your working hours and Sunday availability?',
    answer:
      'We are open Monday through Sunday from 8:00 AM to 8:30 PM, so working families can easily schedule weekend or evening inspections.',
  },
  {
    id: 'wm-1',
    category: 'Washing Machine',
    question: 'Why does my washing machine shake loudly or walk across the floor during spin?',
    answer:
      'Heavy vibration usually comes from an uneven floor level, worn shock absorbers, a loose counterweight, or worn drum bearings. If caught early, replacing dampers or leveling the feet prevents larger drum damage.',
  },
  {
    id: 'wm-2',
    category: 'Washing Machine',
    question: 'My washer fills with water but refuses to drain. What could be wrong?',
    answer:
      'First check the small bottom coin trap filter for hairpins, lint, or coins. If the filter is clear, the drain pump motor, outlet hose kink, or pressure sensor may require professional testing.',
  },
  {
    id: 'wm-3',
    category: 'Washing Machine',
    question: 'How often should I descale a washing machine in Chikkamagaluru?',
    answer:
      'With seasonal borewell and municipal water changes, running a drum-clean cycle with mild descaler every 6 to 8 weeks helps prevent chalky buildup on heating elements and rubber door gaskets.',
  },
  {
    id: 'ref-1',
    category: 'Refrigerator',
    question: 'Why is the freezer cold while the fridge compartment below is warm?',
    answer:
      'On frost-free double-door refrigerators, this almost always points to a blocked air vent, a frosted-over evaporator coil from a failed defrost heater/sensor, or a stopped circulation fan motor—rarely a gas leak.',
  },
  {
    id: 'ref-2',
    category: 'Refrigerator',
    question: 'Does a non-cooling refrigerator always need gas refilling?',
    answer:
      'No. Many cooling complaints stem from a weak start relay, tripped overload protector, thermostat fault, or dusty condenser coils. We pressure-test the sealed system first so you never pay for unnecessary gas charging.',
  },
  {
    id: 'ref-3',
    category: 'Refrigerator',
    question: 'How can I stop water from collecting under the vegetable tray?',
    answer:
      'That happens when the small rear defrost drain hole gets blocked by ice or food crumbs. Defrosting carefully and flushing the drain tube clears it; if it repeats within days, the drain heater or slope should be checked.',
  },
  {
    id: 'ac-1',
    category: 'AC Repair',
    question: 'Why is water dripping from the indoor split AC unit?',
    answer:
      'Dust and slime inside the condensate drain tray or clogged drain pipe cause water to back up indoors. A foam-jet service and drain pipe flush resolves most leaks within an hour.',
  },
  {
    id: 'ac-2',
    category: 'AC Repair',
    question: 'How often should I get my AC serviced?',
    answer:
      'We recommend washing the removable mesh filters at home every 3 weeks during regular use and booking a professional deep coil cleaning once or twice a year to keep airflow strong and electricity consumption low.',
  },
  {
    id: 'ac-3',
    category: 'AC Repair',
    question: 'Does AC gas get used up like fuel every summer?',
    answer:
      'No. An AC cooling circuit is sealed—refrigerant only drops if there is a leak at a flare nut, valve, or copper coil joint. Proper leak repair must always be done before refilling gas.',
  },
  {
    id: 'mw-1',
    category: 'Microwave Oven',
    question: 'My microwave turns on and spins, but food stays cold. Can it be fixed?',
    answer:
      'Yes. When the light and turntable work without heating, the issue is typically a blown high-voltage fuse, faulty diode, capacitor, or magnetron. All four can be tested safely and replaced.',
  },
  {
    id: 'mw-2',
    category: 'Microwave Oven',
    question: 'Why did sparks suddenly appear inside the microwave?',
    answer:
      'Turn it off immediately. Aside from accidental foil or metal bowls, sparks are commonly caused by food grease burning onto the side mica waveguide sheet. Replacing the mica sheet early protects the magnetron.',
  },
  {
    id: 'mw-3',
    category: 'Microwave Oven',
    question: 'Is it safe to open a microwave oven myself to check the fuse?',
    answer:
      'We strongly advise against opening a microwave cabinet at home. The internal high-voltage capacitor stores dangerous electrical charge even after the plug is pulled from the wall socket.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'monsoon-appliance-care-chikkamagaluru',
    title: 'Protecting Washing Machines & Kitchen Appliances During the Chikkamagaluru Monsoon',
    category: 'Seasonal Care',
    publishedDate: 'June 18, 2026',
    readTime: '5 min read',
    excerpt:
      'High Malnad humidity, fluctuating voltage during heavy rain, and damp utility corners quietly shorten appliance lifespans. Practical steps to keep every machine running cleanly.',
    image: '/src/assets/images/blog_monsoon_care_1798094600477.jpg',
    imageAlt: 'Sunlit modern kitchen and washing machine alcove overlooking misty green Western Ghats hills in Chikkamagaluru',
    author: 'Next Gen Service Team',
    relatedService: 'washing-machine',
    sections: [
      {
        heading: '1. Guard Control Boards Against Humidity',
        paragraphs: [
          'Modern front-load washing machines, inverter refrigerators, and split ACs rely on sensitive printed circuit boards (PCBs). During continuous monsoon weeks in Chikkamagaluru, trapped indoor dampness causes faint corrosion around relay pins and ribbon connectors.',
          'Leave the washing machine door slightly ajar after every wash so moisture escapes instead of soaking into the door lock switch and rubber gasket. Ensure utility room windows allow cross-ventilation during dry morning breaks.',
        ],
      },
      {
        heading: '2. Use Proper Earthing and Voltage Protection',
        paragraphs: [
          'Thunderstorms frequently introduce short power dips and return spikes across overhead lines. A voltage surge can damage refrigerator inverter boards or AC outdoor PCBs far faster than ordinary wear.',
        ],
        bullets: [
          'Keep refrigerators connected through a dedicated stabilizer with a startup delay timer.',
          'Check that wall sockets for washing machines and microwave ovens have solid earthing—never use loose three-pin conversion adapters.',
          'Switch off AC main isolators during heavy lightning if the unit is not in use.',
        ],
      },
      {
        heading: '3. Watch for Musty Odors and Mold on Gaskets',
        paragraphs: [
          'Wet coffee-estate jackets and slower drying times make damp clothes linger longer in laundry baskets. Wipe the folds of front-load rubber seals dry with a soft cotton cloth once a week to stop dark mildew spots before they harden.',
        ],
      },
    ],
    quickTip:
      'Notice a mild tingling shock when touching your washer body or fridge door during rainy days? Stop using the socket and have both earthing and the appliance filter capacitor checked immediately.',
  },
  {
    id: 'washing-machine-error-codes-explained',
    title: 'Common Washing Machine Error Codes and Simple Checks Before Calling a Technician',
    category: 'Washing Machine',
    publishedDate: 'May 12, 2026',
    readTime: '4 min read',
    excerpt:
      'Codes like OE, IE, UE, and LE look alarming on your display panel. Here is what each code actually means and the safe checks you can perform in five minutes.',
    image: '/src/assets/images/service_washing_machine_1798094599874.jpg',
    imageAlt: 'Technician inspecting the drum and gasket of a front-load washing machine',
    author: 'Next Gen Service Team',
    relatedService: 'washing-machine',
    sections: [
      {
        heading: 'Drain Errors (OE, E20, 5E)',
        paragraphs: [
          'Drain codes indicate the washer could not pump dirty water out within its expected time limit. Before assuming the motor has failed, place a flat towel below the small lower front door, unscrew the drain filter cap slowly, and clear trapped coins, threads, or buttons.',
          'Also check that the rear corrugated drain pipe is not pinched behind the machine cabinet.',
        ],
      },
      {
        heading: 'Inlet Water Errors (IE, 4E, E10)',
        paragraphs: [
          'When water enters too slowly, sensors pause the cycle to avoid dry heating. Turn off the wall tap, unscrew the inlet hose at the back of the machine, and rinse the tiny plastic mesh screen under running water to remove sand or rust flakes.',
        ],
      },
      {
        heading: 'Unbalanced Load Errors (UE, UB, E4)',
        paragraphs: [
          'Washing a single heavy blanket or doormat causes the drum to wobble off-center during high-speed spin. Pause the cycle, add one or two matching towels to balance the weight, and restart the spin cycle. If it repeats with normal loads, worn shock absorbers may be the real cause.',
        ],
      },
    ],
    quickTip:
      'Always use the recommended amount of liquid detergent for front-load machines. Excess foam confuses level sensors and triggers false drain errors.',
  },
  {
    id: 'refrigerator-cooling-efficiency-guide',
    title: 'Why Your Refrigerator Stops Cooling Evenly (And How to Lower Power Bills)',
    category: 'Refrigerator',
    publishedDate: 'April 26, 2026',
    readTime: '4 min read',
    excerpt:
      'Simple spacing, gasket checks, and airflow habits keep vegetables crisp longer and reduce unnecessary strain on your fridge compressor.',
    author: 'Next Gen Service Team',
    relatedService: 'refrigerator',
    sections: [
      {
        heading: 'Leave Breathing Room Around Air Vents',
        paragraphs: [
          'Stuffing stainless steel vessels directly against the white multi-air-flow vent column blocks cold air from circulating from the freezer down into the main compartment. Leave at least two inches of space directly in front of rear vents.',
        ],
      },
      {
        heading: 'Try the Paper Strip Gasket Test',
        paragraphs: [
          'Close a crisp sheet of paper inside the refrigerator door seal and tug gently. If it slides right out without resistance, warm kitchen air is leaking in around the corner—forcing the compressor to run almost continuously.',
        ],
      },
      {
        heading: 'Let Hot Food Reach Room Temperature First',
        paragraphs: [
          'Placing steaming pots directly onto glass shelves raises interior humidity rapidly, causing faster frost accumulation around the cooling coil and higher electricity usage.',
        ],
      },
    ],
    quickTip:
      'Set the fridge compartment between 3°C and 5°C and keep the freezer around -18°C for balanced cooling without over-freezing daily milk and produce.',
  },
  {
    id: 'split-ac-water-leak-causes',
    title: '5 Reasons Your Split AC Leaks Water Indoors and How to Prevent Wall Damage',
    category: 'AC Repair',
    publishedDate: 'March 19, 2026',
    readTime: '3 min read',
    excerpt:
      'Indoor water dripping rarely means your AC is broken beyond repair. Understanding drain trays, clogged filters, and coil icing helps fix it cleanly.',
    author: 'Next Gen Service Team',
    relatedService: 'air-conditioner',
    sections: [
      {
        heading: 'Blocked Drain Pipe and Algae Buildup',
        paragraphs: [
          'Condensation collected from room humidity flows down a thin white drain tray into the outdoor pipe. Over months, airborne dust combines with moisture into a thick gel that clogs the exit pipe, making water spill right down the bedroom wall.',
        ],
      },
      {
        heading: 'Dirty Mesh Filters Causing Frozen Coils',
        paragraphs: [
          'When indoor filters are choked with lint, cold air cannot escape fast enough. The evaporator fins drop below freezing and coat with ice—once the compressor pauses, all that ice melts faster than the tray can drain.',
        ],
      },
      {
        heading: 'Improper Drain Slope or Low Gas',
        paragraphs: [
          'Occasionally the wall unit tilts slightly toward the indoor side after shifting, or low refrigerant causes partial coil icing. A technician checks both the spirit level slope and operating pressure before completing repairs.',
        ],
      },
    ],
    quickTip:
      'Rinse your removable AC mesh filters gently under cool tap water every 3 to 4 weeks during regular summer use—let them dry completely in the shade before sliding them back in.',
  },
  {
    id: 'microwave-sparking-safety-tips',
    title: 'Why Microwave Ovens Spark Inside—and When to Stop Using It Immediately',
    category: 'Microwave Oven',
    publishedDate: 'February 08, 2026',
    readTime: '3 min read',
    excerpt:
      'A quick homeowner guide to safe microwave cookware, protecting the mica waveguide cover, and avoiding costly magnetron damage.',
    author: 'Next Gen Service Team',
    relatedService: 'microwave-oven',
    sections: [
      {
        heading: 'Keep Food Splatter Off the Side Mica Sheet',
        paragraphs: [
          'Look inside the right wall of your microwave chamber and you will notice a thin grey cardboard-like rectangle called the mica waveguide cover. It lets microwaves pass through cleanly while keeping steam and curry splatters away from the antenna.',
          'When dried grease builds up on that sheet, it heats rapidly until it chars and throws bright blue sparks. Replacing this inexpensive sheet early saves the far costlier magnetron behind it.',
        ],
      },
      {
        heading: 'Check Decorative Trim on Plates and Bowls',
        paragraphs: [
          'Ceramic plates with faint gold or silver rim patterns often contain real metallic paint that flashes inside a microwave. Always use plain borosilicate glass, microwave-safe ceramics, or vented silicone covers.',
        ],
      },
      {
        heading: 'Never Run the Cavity Empty',
        paragraphs: [
          'Without water or food molecules absorbing the energy, microwaves bounce back directly into the magnetron and shorten its life sharply. Always keep a cup of water inside if testing the timer.',
        ],
      },
    ],
    quickTip:
      'If a microwave smells burnt or makes a louder humming sound than usual, unplug it and schedule a diagnostic check rather than retrying another cycle.',
  },
];
