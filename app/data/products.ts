export type Product = {
  slug: string;
  name: string;
  summary: string;
  image: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName: string;
  code: string;
  image: string;
  iconKey:
    | "scientific"
    | "energy"
    | "forensic"
    | "smart"
    | "chip"
    | "materials"
    | "automation";
  tagline: string;
  description: string;
  highlights: string[];
  products: Product[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "scientific-research-lab-solutions",
    name: "Scientific Research & Lab Solutions",
    shortName: "Scientific Research & Lab",
    code: "DE-SRL",
    image: "/images/categories/scientific-research-lab-solutions.jpg",
    iconKey: "scientific",
    tagline:
      "Semiconductor fabrication, thin-film deposition, materials characterisation and complete lab infrastructure.",
    description:
      "From photolithography and deposition tools to furnaces, centrifuges and clean-room furniture, we specify, supply, install and support the equipment that research institutions and industry depend on every day.",
    highlights: [
      "Turnkey lab planning, procurement, installation and commissioning",
      "Semiconductor and thin-film process equipment configured to your recipe",
      "Service contracts, calibration and operator training across India",
    ],
    products: [
      {
        slug: "photolithography",
        image: "/images/products/photolithography.jpg",
        name: "Photolithography",
        summary:
          "Manual, semi-automatic and fully automatic photolithography systems for wafer processing.",
      },
      {
        slug: "probe-station",
        image: "/images/products/probe-station.jpg",
        name: "Probe Station",
        summary:
          "Manual, semi-automatic and fully automatic probe stations, including cryogenic controlled-environment models.",
      },
      {
        slug: "chemical-vapour-deposition",
        image: "/images/products/chemical-vapour-deposition.jpg",
        name: "Chemical Vapour Deposition",
        summary:
          "Automatic CVD systems configured with the required number of mass flow controllers (MFCs).",
      },
      {
        slug: "magnetron-sputtering-system",
        image: "/images/products/magnetron-sputtering-system.jpg",
        name: "Magnetron Sputtering System",
        summary:
          "Single- and multiple-target magnetron sputtering systems for thin-film deposition.",
      },
      {
        slug: "thermal-evaporator-ebeam",
        image: "/images/products/thermal-evaporator-ebeam.jpg",
        name: "Thermal Evaporator / E-Beam Deposition System",
        summary:
          "Thermal evaporation and e-beam deposition systems for high-quality thin films.",
      },
      {
        slug: "multipurpose-furnace",
        image: "/images/products/multipurpose-furnace.jpg",
        name: "Multipurpose Furnace",
        summary:
          "High-temperature laboratory furnaces operating up to 2000 °C.",
      },
      {
        slug: "automatic-programmable-spin-coater",
        image: "/images/products/automatic-programmable-spin-coater.jpg",
        name: "Automatic Programmable Spin Coater",
        summary:
          "Programmable spin coaters in multiple models for uniform resist films.",
      },
      {
        slug: "laboratory-hot-press",
        image: "/images/products/laboratory-hot-press.jpg",
        name: "Laboratory Hot Press",
        summary:
          "Laboratory-scale hot press for lamination, bonding and materials research.",
      },
      {
        slug: "gas-sensing-system",
        image: "/images/products/gas-sensing-system.jpg",
        name: "Gas Sensing System",
        summary:
          "Laboratory-scale gas sensing and characterisation system for research.",
      },
      {
        slug: "freeze-drier",
        image: "/images/products/freeze-drier.jpg",
        name: "Freeze Drier",
        summary: "Freeze-drying systems in multiple models down to −80 °C.",
      },
      {
        slug: "laser-engraving-machine",
        image: "/images/products/laser-engraving-machine.jpg",
        name: "Laser Engraving Machine",
        summary:
          "Sealed glass CO₂ laser tube systems for acrylic and general engraving.",
      },
      {
        slug: "digital-magnetic-stirrer-hot-plate",
        image: "/images/products/digital-magnetic-stirrer-hot-plate.jpg",
        name: "Digital Magnetic Stirrer with Hot Plate",
        summary:
          "Digital stirring and heating with accurate temperature control.",
      },
      {
        slug: "sonicator",
        image: "/images/products/sonicator.jpg",
        name: "Sonicator",
        summary:
          "Ultrasonic processors and cleaning baths from 1.5 L to 30 L.",
      },
      {
        slug: "di-water-purification",
        image: "/images/products/di-water-purification.jpg",
        name: "Water Purification System for DI Water",
        summary: "Type I, Type II and Type III deionised water systems.",
      },
      {
        slug: "conductivity-ph-meter",
        image: "/images/products/conductivity-ph-meter.jpg",
        name: "Conductivity & pH Meter",
        summary:
          "Measurement of conductivity, TDS, salinity, resistivity, °C and °F.",
      },
      {
        slug: "anti-vibrational-tables",
        image: "/images/products/anti-vibrational-tables.jpg",
        name: "Anti-Vibrational Tables",
        summary:
          "Active and passive vibration isolation tables for sensitive instruments.",
      },
      {
        slug: "optical-tables",
        image: "/images/products/optical-tables.jpg",
        name: "Optical Tables",
        summary:
          "Passive support with automated pressure and level control for optical setups.",
      },
      {
        slug: "centrifuge",
        image: "/images/products/centrifuge.jpg",
        name: "Centrifuge",
        summary: "Refrigerated and non-refrigerated laboratory centrifuges.",
      },
      {
        slug: "high-precision-weighing-balance",
        image: "/images/products/high-precision-weighing-balance.jpg",
        name: "High-Precision Weighing Balance",
        summary:
          "Up to six-digit precision balances for analytical laboratories.",
      },
      {
        slug: "contact-angle-measurement",
        image: "/images/products/contact-angle-measurement.jpg",
        name: "Contact Angle Measurement",
        summary:
          "Motorised substrate holder, automated dispenser and temperature control.",
      },
      {
        slug: "fume-hood-pp",
        image: "/images/products/fume-hood-pp.jpg",
        name: "Fume Hood (PP)",
        summary:
          "Porcelain-white polypropylene hoods resistant to acids, alkalis and corrosion.",
      },
      {
        slug: "bio-safety-cabinet",
        image: "/images/products/bio-safety-cabinet.jpg",
        name: "Bio Safety Cabinet",
        summary: "Class I and Class II A2 biosafety cabinets.",
      },
      {
        slug: "clean-room-furniture",
        image: "/images/products/clean-room-furniture.jpg",
        name: "Clean Room Furniture",
        summary: "Complete clean-room furniture and fit-out solutions.",
      },
    ],
  },
  {
    slug: "energy-environmental-technologies",
    name: "Energy & Environmental Technologies",
    shortName: "Energy & Environmental",
    code: "DE-EET",
    image: "/images/categories/energy-environmental-technologies.jpg",
    iconKey: "energy",
    tagline:
      "Hydrogen, battery and water systems for the energy transition, plus instruments for monitoring air, water and soil.",
    description:
      "We supply the test benches, storage systems and treatment equipment behind cleaner energy programmes — and the analytical instruments that keep environmental performance measurable and accountable.",
    highlights: [
      "Hydrogen generation, fuel-cell testing and battery cycling benches",
      "RO, EDI and electrocoagulation water treatment systems",
      "Air, water and soil monitoring with calibration and service support",
    ],
    products: [
      {
        slug: "hydrogen-fuel-cell-test-systems",
        image: "/images/products/hydrogen-fuel-cell-test-systems.jpg",
        name: "Hydrogen Production & Fuel Cell Test Systems",
        summary:
          "Hydrogen generation and fuel-cell test benches for research and industry.",
      },
      {
        slug: "battery-storage-cycling-equipment",
        image: "/images/products/battery-storage-cycling-equipment.jpg",
        name: "Battery Storage & Cycling Equipment",
        summary:
          "Battery test and cycling equipment for cells, modules and packs.",
      },
      {
        slug: "water-purification-ro-edi",
        image: "/images/products/water-purification-ro-edi.jpg",
        name: "Water Purification Systems (RO, EDI, Electrocoagulation)",
        summary:
          "Industrial water treatment using reverse osmosis, EDI and electrocoagulation.",
      },
      {
        slug: "environmental-monitoring-instruments",
        image: "/images/products/environmental-monitoring-instruments.jpg",
        name: "Environmental Monitoring & Analysis Instruments",
        summary:
          "Air, water and soil monitoring and analysis instruments.",
      },
    ],
  },
  {
    slug: "forensic-crime-laboratory-systems",
    name: "Forensic & Crime Laboratory Systems",
    shortName: "Forensic & Crime Lab",
    code: "DE-FCL",
    image: "/images/categories/forensic-crime-laboratory-systems.jpg",
    iconKey: "forensic",
    tagline:
      "End-to-end forensic capability — from field evidence collection to DNA, toxicology and digital forensics.",
    description:
      "We support modern forensic investigation with accredited-grade instrumentation, digital forensics platforms and complete laboratory design for police, crime branches and government agencies.",
    highlights: [
      "Field kits, GSR collection and 3D scene documentation",
      "Automated DNA extraction, CE analysis and toxicology workflows",
      "Complete lab design to national standards, including training",
    ],
    products: [
      {
        slug: "field-lab-forensic-equipment",
        image: "/images/products/field-lab-forensic-equipment.jpg",
        name: "Field & Lab Forensic Equipment",
        summary:
          "ALS kits, GSR collectors and 3D scanners for on-site evidence collection.",
      },
      {
        slug: "dna-toxicology-analysis",
        image: "/images/products/dna-toxicology-analysis.jpg",
        name: "DNA & Toxicology Analysis Systems",
        summary:
          "Automated DNA extractors, CE genetic analysers and HPLC-MS/MS systems.",
      },
      {
        slug: "digital-forensics",
        image: "/images/products/digital-forensics.jpg",
        name: "Digital Forensics: Data Recovery, Video AI & Cellebrite",
        summary:
          "Mobile data recovery, video AI enhancement and forensic workstations.",
      },
      {
        slug: "forensic-lab-setup",
        image: "/images/products/forensic-lab-setup.jpg",
        name: "Complete Forensic Lab Setup for Police & Government",
        summary:
          "Design and implementation of fully equipped forensic laboratories.",
      },
    ],
  },
  {
    slug: "smart-infrastructure",
    name: "Smart Infrastructure & Integrated Systems",
    shortName: "Smart Infrastructure",
    code: "DE-SII",
    image: "/images/categories/smart-infrastructure.jpg",
    iconKey: "smart",
    tagline:
      "Command centres, intelligent transport, AI surveillance and secure data infrastructure for modern public systems.",
    description:
      "We integrate the systems that keep cities moving and public infrastructure safe — from command and control rooms and ITS platforms to AI video analytics and secure data infrastructure.",
    highlights: [
      "Integrated command and control centre design and delivery",
      "Intelligent transport, ticketing and fleet monitoring",
      "AI surveillance, ADAS, telematics and secure IT infrastructure",
    ],
    products: [
      {
        slug: "command-control-centers",
        image: "/images/products/command-control-centers.jpg",
        name: "Command & Control Centres",
        summary:
          "Integrated command and control rooms for cities, transport and utilities.",
      },
      {
        slug: "intelligent-transport-systems",
        image: "/images/products/intelligent-transport-systems.jpg",
        name: "Intelligent Transport Systems (ITS)",
        summary:
          "ITS platforms for traffic management, fleet monitoring and tolling.",
      },
      {
        slug: "ai-surveillance-adas-telematics",
        image: "/images/products/ai-surveillance-adas-telematics.jpg",
        name: "AI Surveillance, ADAS & Telematics",
        summary:
          "AI video analytics, advanced driver assistance and telematics systems.",
      },
      {
        slug: "secure-it-data-infrastructure",
        image: "/images/products/secure-it-data-infrastructure.jpg",
        name: "Secure IT & Data Infrastructure",
        summary:
          "Secure compute, networking and data-centre infrastructure.",
      },
      {
        slug: "automatic-ticket-vending-machine",
        image: "/images/products/automatic-ticket-vending-machine.jpg",
        name: "Automatic Ticket Vending Machine",
        summary:
          "Self-service ticket vending kiosks for public transport networks.",
      },
    ],
  },
  {
    slug: "semiconductor-thin-film-process",
    name: "Semiconductor & Thin Film Process",
    shortName: "Semiconductor & Thin Film",
    code: "DE-SFT",
    image: "/images/categories/scientific-research-lab-solutions.jpg",
    iconKey: "chip",
    tagline:
      "Wafer processing, deposition, etching and metrology for semiconductor and thin-film R&D.",
    description:
      "Process tools for the full thin-film loop: lithography, etch, deposition, annealing, cleaning and measurement. Each system is configured to your recipe, installed in your cleanroom and supported through calibration and process training.",
    highlights: [
      "Lithography, etch and deposition configured to your process recipe",
      "Cleanroom-compatible utilities, safety and waste handling",
      "Metrology, calibration and process support after installation",
    ],
    products: [
      {
        slug: "mask-aligner-lithography",
        image: "/images/products/photolithography.jpg",
        name: "Mask Aligner & UV Lithography",
        summary:
          "Manual and semi-automatic mask aligners for contact and proximity UV lithography.",
      },
      {
        slug: "plasma-etching-system",
        image: "/images/products/chemical-vapour-deposition.jpg",
        name: "Plasma Etching System",
        summary:
          "RIE and ICP plasma etch tools for semiconductor, MEMS and thin-film patterning.",
      },
      {
        slug: "atomic-layer-deposition",
        image: "/images/products/thermal-evaporator-ebeam.jpg",
        name: "Atomic Layer Deposition (ALD)",
        summary:
          "Precision ALD systems for conformal oxide, nitride and metal films.",
      },
      {
        slug: "rapid-thermal-processing",
        image: "/images/products/multipurpose-furnace.jpg",
        name: "Rapid Thermal Processing (RTP)",
        summary:
          "Rapid thermal annealing and oxidation with precise temperature control.",
      },
      {
        slug: "wafer-cleaning-station",
        image: "/images/products/di-water-purification.jpg",
        name: "Wafer Cleaning Station",
        summary:
          "Wet benches for RCA cleaning, resist stripping and DI-water rinse.",
      },
      {
        slug: "thin-film-ellipsometer",
        image: "/images/products/contact-angle-measurement.jpg",
        name: "Thin-Film Ellipsometer",
        summary:
          "Optical thickness and refractive-index measurement for thin films.",
      },
    ],
  },
  {
    slug: "advanced-materials-nanotechnology",
    name: "Advanced Materials & Nanotechnology",
    shortName: "Advanced Materials",
    code: "DE-AMN",
    image: "/images/categories/energy-environmental-technologies.jpg",
    iconKey: "materials",
    tagline:
      "Microscopy, spectroscopy and thermal analysis for material discovery and characterisation.",
    description:
      "From electron and atomic-force microscopy to XRD, Raman and thermal analysis, we equip materials science teams with the characterisation stack they need — and the sample preparation, data and service ecosystem around it.",
    highlights: [
      "Imaging, diffraction and spectroscopy in one integrated workflow",
      "Sample preparation, consumables and method development support",
      "Data acquisition, analysis software and operator training",
    ],
    products: [
      {
        slug: "scanning-electron-microscope",
        image: "/images/products/probe-station.jpg",
        name: "Scanning Electron Microscope (SEM)",
        summary:
          "High-resolution SEM with EDS elemental analysis and variable-pressure options.",
      },
      {
        slug: "atomic-force-microscope",
        image: "/images/products/optical-tables.jpg",
        name: "Atomic Force Microscope (AFM)",
        summary:
          "Nanoscale topography, roughness and mechanical property mapping.",
      },
      {
        slug: "x-ray-diffractometer",
        image: "/images/products/gas-sensing-system.jpg",
        name: "X-Ray Diffractometer (XRD)",
        summary:
          "Phase identification, crystallite size and thin-film diffraction.",
      },
      {
        slug: "raman-spectrometer",
        image: "/images/products/contact-angle-measurement.jpg",
        name: "Raman Spectrometer",
        summary:
          "Molecular fingerprinting and stress mapping with confocal Raman.",
      },
      {
        slug: "nanoparticle-size-analyser",
        image: "/images/products/centrifuge.jpg",
        name: "Nanoparticle Size Analyser",
        summary:
          "Dynamic light scattering and zeta-potential measurement.",
      },
      {
        slug: "thermal-analysis-dsc-tga",
        image: "/images/products/laboratory-hot-press.jpg",
        name: "Thermal Analysis (DSC / TGA)",
        summary:
          "Thermal transitions, stability and composition analysis under controlled atmosphere.",
      },
    ],
  },
  {
    slug: "lab-automation-digital-systems",
    name: "Lab Automation & Digital Systems",
    shortName: "Lab Automation",
    code: "DE-LAD",
    image: "/images/categories/smart-infrastructure.jpg",
    iconKey: "automation",
    tagline:
      "LIMS, liquid handling, sample storage and IoT monitoring for connected laboratories.",
    description:
      "Automation and informatics that make a lab reproducible and auditable: LIMS and ELN platforms, robotic liquid handling, automated storage and environmental monitoring, integrated with your instruments and data systems.",
    highlights: [
      "LIMS, ELN and instrument integration with audit trails",
      "Robotic liquid handling and automated sample storage",
      "IoT temperature, humidity and access monitoring with alerts",
    ],
    products: [
      {
        slug: "lims-lab-informatics",
        image: "/images/products/secure-it-data-infrastructure.jpg",
        name: "LIMS & Lab Informatics",
        summary:
          "Sample tracking, workflows, results and audit trails in one lab information system.",
      },
      {
        slug: "automated-liquid-handling",
        image: "/images/products/automatic-programmable-spin-coater.jpg",
        name: "Automated Liquid Handling",
        summary:
          "Robotic pipetting platforms for high-throughput sample preparation.",
      },
      {
        slug: "automated-sample-storage",
        image: "/images/products/clean-room-furniture.jpg",
        name: "Automated Sample Storage",
        summary:
          "Temperature-controlled automated storage with barcode tracking.",
      },
      {
        slug: "iot-lab-monitoring",
        image: "/images/products/environmental-monitoring-instruments.jpg",
        name: "IoT Lab Monitoring",
        summary:
          "Continuous temperature, humidity, gas and access monitoring with alerts.",
      },
      {
        slug: "electronic-lab-notebook",
        image: "/images/products/digital-forensics.jpg",
        name: "Electronic Lab Notebook (ELN)",
        summary:
          "Digital experiment records with templates, signatures and instrument links.",
      },
      {
        slug: "environmental-chamber-control",
        image: "/images/products/multipurpose-furnace.jpg",
        name: "Environmental Chamber & Control",
        summary:
          "Programmable temperature, humidity and atmosphere control for stability studies.",
      },
    ],
  },
];

export const TOTAL_PRODUCTS = CATEGORIES.reduce(
  (total, category) => total + category.products.length,
  0,
);

export function getCategory(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getProduct(categorySlug: string, productSlug: string) {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const product = category.products.find((item) => item.slug === productSlug);
  if (!product) return undefined;
  return { category, product };
}
