export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  body: string[];
  highlights: string[];
};

export const POSTS: Post[] = [
  {
    slug: "semiconductor-thin-film-process-guide",
    title: "From recipe to repeatable wafer: a practical thin-film process guide",
    description:
      "Lithography, etch, deposition and metrology have to work as one loop. Here is how we specify a thin-film line that repeats.",
    date: "12/08/26",
    category: "Semiconductor",
    readTime: "6 min read",
    image: "/images/categories/scientific-research-lab-solutions.jpg",
    body: [
      "A thin-film process is a loop, not a list of tools. Lithography defines the pattern, etch transfers it, deposition builds the next layer, and metrology tells you whether the loop is still in control. Optimising one tool in isolation usually moves the problem somewhere else.",
      "We start by writing down the device stack and the tolerance that matters: critical dimension, film thickness, stress, or interface quality. From there we specify the process window for each step, then choose equipment that can hold that window repeatably, not just reach it once in a demo.",
      "Cleanroom utilities are part of the process specification. Gas purity, exhaust, chill water, vibration and particle control all show up in the final wafer. That is why we design the utilities and the tools together rather than treating the cleanroom as a landlord service.",
      "Metrology closes the loop. Ellipsometry, sheet resistance, film stress and inspection data need to feed back into the recipe in a way the process engineer can act on. We commission the data path along with the tools.",
      "The output is a documented process: recipes, calibration records, preventive maintenance and training. A line that depends on one person's memory is not yet a line.",
    ],
    highlights: [
      "Process window defined before equipment selection",
      "Utilities, safety and cleanroom design integrated with the tools",
      "Metrology and data feedback commissioned with the process",
    ],
  },
  {
    slug: "materials-characterisation-suite",
    title: "Building a materials characterisation suite that teams actually use",
    description:
      "SEM, AFM, XRD, Raman and thermal analysis work best as a workflow, not a showroom of instruments.",
    date: "11/26/26",
    category: "Advanced Materials",
    readTime: "5 min read",
    image: "/images/categories/energy-environmental-technologies.jpg",
    body: [
      "Most materials labs do not suffer from a lack of instruments. They suffer from a lack of sample flow. A sample that needs coating before SEM, milling before AFM and drying before XRD can lose days between techniques.",
      "We map the characterisation questions first: what do you need to know, in what order, and how many samples per week? Imaging, diffraction, spectroscopy and thermal analysis each answer a different question, and the suite should be arranged so the answer from one technique informs the next.",
      "Practical details matter more than brochure specifications. Sample preparation benches, consumables storage, vibration isolation, power conditioning and data storage all determine utilisation. A microscope in the wrong room is an expensive shelf.",
      "Training and method ownership keep the suite alive. We hand over standard operating procedures, reference samples and a maintenance calendar, and we train more than one operator per technique.",
      "The result is a suite that produces comparable data across users and years, not just a good first image.",
    ],
    highlights: [
      "Workflow-first layout across imaging, diffraction and spectroscopy",
      "Sample preparation, utilities and data storage planned together",
      "Multi-operator training and documented methods",
    ],
  },
  {
    slug: "lab-automation-that-gets-used",
    title: "Lab automation that actually gets used",
    description:
      "LIMS, liquid handling and IoT monitoring only pay off when they fit the bench workflow they are meant to support.",
    date: "10/14/26",
    category: "Lab Automation",
    readTime: "4 min read",
    image: "/images/categories/smart-infrastructure.jpg",
    body: [
      "Automation projects fail quietly. A robot runs a demo, a dashboard shows a green light, and six months later the analysts are back to spreadsheets. The usual reason is that the automation was designed around the instrument instead of the work.",
      "We begin with the sample journey: who receives it, what is recorded, which steps are error-prone, and where the waiting happens. Often the biggest win is not a robot but a barcode, a better form, or an instrument integration that removes a manual transcription step.",
      "LIMS and ELN platforms are only useful if the data model matches the lab. We configure templates, roles, audit trails and instrument links around the actual workflow, then validate with the people who will use it.",
      "Liquid handling and automated storage come next, once the process is stable enough to automate. Environmental monitoring is the easy win: continuous temperature, humidity and access data with alerts that prevent a lost batch.",
      "Every automation handover includes training, documentation and a fallback procedure, because a system that cannot be operated manually during downtime is a single point of failure.",
    ],
    highlights: [
      "Workflow mapping before any robotic hardware",
      "LIMS / ELN configured around real sample journeys",
      "Monitoring with alerts, documentation and manual fallback",
    ],
  },
  {
    slug: "equipping-indias-research-labs",
    title: "Equipping India's next generation of research labs",
    description:
      "From photolithography to clean-room fit-outs, here is what goes into building a research facility that actually works.",
    date: "11/11/26",
    category: "Research Infrastructure",
    readTime: "5 min read",
    image: "/images/categories/scientific-research-lab-solutions.jpg",
    body: [
      "A modern research lab is more than a list of instruments. It is a chain of dependencies — power, gases, water, vibration control, exhaust and operator training — and a weakness at any one point can hold back every experiment in the building.",
      "DEETC works from the process outwards. We begin with the research question: the films, devices or materials the team needs to make, and the throughput they need to reach. From there we specify the deposition and characterisation tools, then design the utilities and clean-room environment that keep them running repeatably.",
      "That approach matters most for semiconductor and thin-film work. A sputtering system is only as good as its gas delivery, its vacuum hygiene and the operator's understanding of the recipe. We commission the whole chain together, so the first wafer out of the tool is a usable one.",
      "The same thinking applies to a teaching laboratory. Equipment selected for durability, serviceability and local spare-parts availability will teach more students over ten years than a fragile instrument that spends half its life waiting for a part.",
      "If you are planning a new lab or upgrading an existing one, bring us the research goals and the floor plan. We will come back with a configuration, utility schedule and indicative timeline.",
    ],
    highlights: [
      "Process-led specification, not catalogue-driven buying",
      "Utilities, clean-room furniture and safety integrated from day one",
      "Commissioning, calibration and operator training on site",
    ],
  },
  {
    slug: "hydrogen-test-benches-explained",
    title: "Hydrogen test benches: from stack validation to field deployment",
    description:
      "What a fuel-cell test bench really needs — and why control, safety and data matter as much as the stack itself.",
    date: "09/30/26",
    category: "Energy Systems",
    readTime: "4 min read",
    image: "/images/categories/energy-environmental-technologies.jpg",
    body: [
      "A fuel cell may generate clean power, but proving it does so safely and repeatably takes a bench that can hold conditions steady for hundreds of hours. Hydrogen handling, humidification, load control and thermal management all have to work together.",
      "DEETC supplies test systems configured around the stack under test: the gas train, mass-flow control, humidification, electronic load and the data acquisition that ties it together. The goal is a dataset an engineer can trust, not just a curve on a screen.",
      "Safety is designed in from the start — detection, ventilation, interlocks and emergency shutdown are part of the specification, never an afterthought added at installation.",
      "The same platforms support battery cycling and environmental monitoring work, because the underlying requirement is identical: stable conditions, accurate measurement and a record that can be audited later.",
    ],
    highlights: [
      "Configurable gas and load control for different stack sizes",
      "Integrated hydrogen detection, ventilation and interlocks",
      "Data logging built for repeatable, auditable experiments",
    ],
  },
  {
    slug: "building-modern-forensic-labs",
    title: "Building a modern forensic lab: what a crime branch actually needs",
    description:
      "Field collection, DNA and toxicology workflows, digital forensics — and the lab design that connects them.",
    date: "06/24/26",
    category: "Forensic Science",
    readTime: "6 min read",
    image: "/images/categories/forensic-crime-laboratory-systems.jpg",
    body: [
      "Forensic capability is a chain of custody as much as a set of instruments. Evidence is collected at a scene, logged, transported, examined and defended in court. Every hand-off needs to be documented and every result reproducible.",
      "We start with the workflow. Field teams need alternate light sources, GSR collection kits and 3D scene documentation. The laboratory needs DNA extraction, capillary electrophoresis and toxicology platforms arranged so samples move in one direction, without cross-contamination.",
      "Digital forensics is now part of almost every investigation. Mobile extraction, video enhancement and forensic workstations need their own secure space and data-handling procedures, separate from the wet lab.",
      "DEETC designs the full environment — benches, ventilation, power, glassware, instruments — then trains the analysts who will run it. A laboratory is only as strong as the people using it.",
    ],
    highlights: [
      "Field-to-lab workflow designed around chain of custody",
      "Separate wet, instrumental and digital-forensics zones",
      "Training and documentation handed over with the equipment",
    ],
  },
  {
    slug: "inside-an-integrated-command-centre",
    title: "Inside an integrated command-and-control centre",
    description:
      "The screens are the easy part. What makes a command centre work is the integration behind them.",
    date: "03/18/26",
    category: "Smart Infrastructure",
    readTime: "5 min read",
    image: "/images/categories/smart-infrastructure.jpg",
    body: [
      "A command centre is often judged by its video wall. In practice, the wall is the last ten percent. The real work is bringing traffic sensors, ticketing, fleet telematics, CCTV and emergency feeds into one operational picture that an operator can act on.",
      "DEETC designs the room and the system together: operator desks, ergonomics, UPS and cooling, secure networking, and the integration layer that normalises data from different vendors into a single view.",
      "Intelligent transport is a good example. A signal alert, a bus delay and a crowded platform only become useful when they appear in the same workflow, with the right escalation path attached.",
      "We also build in growth. The architecture is documented and modular, so a city can add a new corridor, camera network or department without replacing the whole platform.",
    ],
    highlights: [
      "One operational view across traffic, transport and safety systems",
      "Ergonomics, power and cooling designed for 24/7 operation",
      "Modular architecture that scales with the city",
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((post) => post.slug === slug);
}
