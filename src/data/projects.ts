export const categories = ["Machine Design", "Robotics", "Motorsports", "Sustainability", "Software"] as const;
export type Category = (typeof categories)[number];

type ProjectImage = { src: string; alt: string; caption?: string };
type Project = {
  slug: string;
  title: string;
  category: Category;
  context: string;
  summary: string;
  tags: string[];
  cover?: ProjectImage;
  evidence?: ProjectImage[];
  demo?: string;
  resource?: { href: string; label: string };
  certificate?: { id: string; label: string };
  sections: { heading: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "v6-engine-cad",
    resource: { href: "https://grabcad.com/ahmed.barakat-25/models", label: "Browse my CAD models on GrabCAD" },
    title: "V6 Engine CAD & Motion Study",
    category: "Machine Design",
    context: "Academic project",
    summary: "A detailed SOLIDWORKS assembly with motion analysis and technical drawings.",
    tags: ["SOLIDWORKS", "Kinematics", "Technical drawings"],
    cover: { src: "/work/v6-front.webp", alt: "Assembled V6 engine with the front drive visible" },
    evidence: [
      { src: "/work/v6-side.webp", alt: "Side elevation with the engine block transparent", caption: "Side elevation showing the external routing and internal assembly" },
      { src: "/work/v6-assembly-tree.webp", alt: "SOLIDWORKS assembly tree beside the transparent V6 engine", caption: "Assembly structure, component patterns and motion-study tabs" },
      { src: "/work/v6-render.webp", alt: "Rendered V6 engine with the intake and exhaust visible", caption: "Surface render of the complete engine" },
    ],
    sections: [
      { heading: "My contribution", text: "I modeled the engine parts and worked on the assembly and motion study under faculty supervision." },
      { heading: "Deliverables", text: "The academic work included exploded views and technical drawings of the modeled assembly." },
      { heading: "Building the assembly", text: "I worked from smaller assemblies, including the pistons and rocker arms, into the engine block. The final model brings the crankshaft, cylinder heads, valve train and front drive together with the external manifolds." },
      { heading: "Reading the model", text: "The front view shows the angle between the two cylinder banks. The transparent side view makes the shaft layout visible behind the housing. The SOLIDWORKS capture records the component hierarchy alongside the motion studies." },
    ],
  },
  {
    slug: "hybrid-mixer-ball-mill",
    title: "IoT-Enabled Hybrid Mixer & Ball Mill",
    category: "Machine Design",
    context: "Kadry Group",
    summary: "A SOLIDWORKS prototype for a horizontal mixer and ball mill, with an IoT monitoring study and a fabrication quotation.",
    tags: ["Machine design", "CAD", "IoT planning"],
    cover: { src: "/work/hig-assembly.webp", alt: "CAD view of the enclosed horizontal mixer on its support frame" },
    evidence: [{ src: "/work/hig-chamber.webp", alt: "Open mixing chamber showing the internal shaft and blades", caption: "Mixing chamber and shaft layout" }],
    sections: [
      { heading: "My contribution", text: "I led the mechanical design of the SOLIDWORKS prototype and prepared the part drawings and assembly documentation." },
      { heading: "Project status", text: "We studied how IoT monitoring could be incorporated and prepared a quotation. Physical fabrication is the next stage." },
      { heading: "Inside the machine", text: "The design packages the horizontal mixing chamber and grinding stage on a common support frame. The enclosed model shows the footprint and drive position. Opening the chamber in CAD reveals the shaft and the mixing elements that the outer housing conceals." },
      { heading: "Preparing for fabrication", text: "The team used the digital prototype to prepare a quotation. The monitoring study considered temperature, vibration and current as ways to observe the drive during operation. Fabrication and physical performance testing remain ahead." },
    ],
  },
  {
    slug: "robotiva-robot",
    title: "Robotiva Competition Robot",
    category: "Robotics",
    context: "Robotiva 2025",
    summary: "A student competition project involving mobile robotics and manipulation.",
    tags: ["Robotics", "Mechanical design"],
    cover: { src: "/work/robotiva-cad.webp", alt: "Robotiva chassis and front manipulation mechanism in CAD" },
    evidence: [{ src: "/work/robotiva-prototype.webp", alt: "Assembled mobile robot on a tabletop", caption: "Competition robot prototype" }],
    sections: [
      { heading: "Project scope", text: "One robot had to follow a line, avoid obstacles, and pick up and place objects. Each part had to come apart and go back together without adhesive, carry its load, and fit within the overall weight limit." },
      { heading: "My mechanical design", text: "I designed the entire mechanical assembly. Two motors drove the rear wheels, and two front caster wheels supported the chassis and kept its front end raised." },
      { heading: "From assembly to fabrication", text: "The design archive includes the chassis assembly, caster-wheel models and manufacturing profiles. Keeping the mechanical interfaces removable allowed the drive, front supports and handling mechanism to be assembled as separate pieces." },
      { heading: "What the prototype shows", text: "The CAD view records how the front mechanism fits within the chassis. The tabletop photograph documents the physical build that brought the drive and manipulation hardware onto the same platform." },
    ],
  },
  {
    slug: "formula-student-aerodynamics",
    title: "Formula Student Aerodynamics",
    category: "Motorsports",
    context: "SCU Racing Team · Formula Student UK 2026",
    summary: "Wing geometry and bodywork layout for the team's Formula Student car.",
    tags: ["Aerodynamics", "Airfoil selection", "SOLIDWORKS"],
    cover: { src: "/work/formula-assembly.webp", alt: "CAD render of the complete Formula Student car with front and rear wings" },
    evidence: [{ src: "/work/formula-aero.webp", alt: "Separate bodywork and rear-wing CAD models", caption: "Bodywork and rear-wing geometry" },
      { src: "/work/formula-flow.webp", alt: "Side views of the simulated airflow around the Formula Student car and its rear wing", caption: "Airflow around the car in the team’s CFD study" } ],
    certificate: { id: "scurt-aero-head", label: "See the Aerodynamics Team Head certificate" },
    sections: [
      { heading: "The challenge", text: "With limited funding, we aimed to generate as much downforce as we could with a wing package the team could afford to build." },
      { heading: "My contribution", text: "As Aerodynamics Head, I led component geometry, airfoil selection, and rear-wing structural layout." },
      { heading: "What the simulation showed", text: "At 80 km/h, the team’s SOLIDWORKS Flow Simulation predicted 290 N of downforce and 160 N of drag for the full aerodynamic package. These figures describe the simulated design." },
      { heading: "Leading the cost report", text: "With one to two days left before submission, I assembled a small group from within SCU Racing and led the cost report, a task outside my aerodynamics specialty. We submitted it five minutes before the deadline." },
      { heading: "Deliverables", text: "The CAD renders show the assembled car and separate aero components. I also ran a SOLIDWORKS bodywork session at the team bootcamp and represented SCURT at Formula Student UK 2026 in Silverstone." },
      { heading: "Wing configuration", text: "We selected the NACA 4412 profile because published wind-tunnel data gave the team a reference. The package combined two-element front and rear wings with a flat undertray. The rear wing spans 950 mm, with a 15° main element and a 25° flap." },
      { heading: "Balance and cost documentation", text: "The EV layout put 63% of the static weight at the rear. We targeted 40–45% front aero balance. For the cost event, the submission paired the bill of materials with a cost and emissions explanation and supporting drawings for the chassis, body and assembly." },
    ],
  },
  {
    slug: "smart-motor-monitoring",
    title: "Smart Motor Health Monitoring",
    category: "Machine Design",
    context: "Industrial IoT · Proof of concept",
    summary: "An Arduino-based retrofit for monitoring the health of existing industrial motors.",
    tags: ["SOLIDWORKS", "Sensor integration", "Arduino"],
    cover: { src: "/work/motor-cad.webp", alt: "CAD render of the industrial motor and monitoring enclosure" },
    evidence: [{ src: "/work/motor-prototype.webp", alt: "Physical test bench with a motor and prototype enclosure", caption: "Proof-of-concept test bench" },
      { src: "/work/motor-readings.webp", alt: "Wired motor test rig beside a laptop displaying Arduino serial output", caption: "Live sensor readings in the Arduino IDE during a bench test" }],
    certificate: { id: "eccat-motor", label: "See the ECCAT fourth-place certificate" },
    sections: [
      { heading: "The challenge", text: "Monitor existing motors for early signs of mechanical and electrical faults using a retrofit that can be mounted on the machine." },
      { heading: "My contribution", text: "I designed the enclosure and planned the mounting layout for vibration, temperature, current, and speed sensors." },
      { heading: "Reading the motor", text: "During bench testing, we used the Arduino IDE serial monitor to watch temperature, vibration and its rate, electrical draw, and motor speed in RPM as the motor ran." },
      { heading: "Prototype and result", text: "The team integrated the sensors with an Arduino, an IoT dashboard, alerts, and relay-based shutdown. The prototype placed fourth at the ECCAT Student Research Conference in the 2025–2026 academic year. I developed the work into a research abstract submitted to the IV OIC Youth Scientific Congress." },
      { heading: "From the motor to the screen", text: "The retrofit uses an SW-420 vibration sensor, an LM35 temperature sensor and an ACS712 current sensor alongside speed sensing. The enclosure had to accommodate the electronics while leaving the sensor connections accessible on the bench." },
      { heading: "Interpreting a fault", text: "The research abstract describes reading channels together. A rise in vibration alongside an increase in current points to a different condition from a temperature rise alone. The relay provides a way for the controller to interrupt operation." },
    ],
  },
  {
    slug: "agro-shield",
    title: "Agro Shield Orchard Sprayer",
    category: "Sustainability",
    context: "Creativa Green Hackathon · Second place",
    summary: "A tractor-mounted retrofit designed to spray an orchard tree from all sides in one pass.",
    tags: ["Mechanical design", "Agricultural technology"],
    cover: { src: "/work/agro-sprayer.webp", alt: "Sprayer tank and extended frame in the Agro Shield CAD model" },
    sections: [
      { heading: "My contribution", text: "I designed the spraying frame at the center of the tractor-mounted system." },
      { heading: "Result", text: "The team earned second place at the Creativa Green Hackathon. The concept included sensor-based tree detection and a calculator for projected savings." },
      { heading: "One pass through the orchard", text: "A tractor carries the tank and spray frame together. My frame design positions the spraying structure around the tree so the operator can treat multiple sides while moving down the row. The concept uses tree detection to determine when spraying is needed." },
      { heading: "Evaluating the concept", text: "The team used a savings calculator to estimate how fewer passes would affect fuel use and time. The proposal targeted 35–40% lower fuel use and a 50% reduction in spraying time. These are design projections; field measurements would be needed to establish actual savings." },
    ],
  },
  {
    slug: "aakruti-global",
    title: "AAKRUTI · Water Tank Cleaning Robot",
    category: "Sustainability",
    context: "Student design competition",
    summary: "Our team modeled a robot for cleaning the inside of large water tanks.",
    tags: ["Product design", "Sustainability"],
    certificate: { id: "aakruti-2024", label: "See the 2024 Certificate of Excellence" },
    sections: [
      { heading: "Competition participation", text: "I participated in AAKRUTI Global in 2024 and 2025. Dassault Systèmes recognized my 2024 participation with a Certificate of Excellence." },
      { heading: "The design brief", text: "Our team chose a maintenance problem at the scale of a large water tank. We modeled a robot intended to clean the tank interior. The project reached the model stage." },
    ],
  },
  {
    slug: "kadry-os",
    title: "Kadry OS",
    category: "Software",
    context: "Kadry Group · Internal operations",
    summary: "An internal workspace for managing projects, tasks, documents, and funding opportunities.",
    tags: ["Product planning", "Software development"],
    cover: { src: "/work/kadry-dashboard.webp", alt: "Kadry OS dashboard with open tasks, alerts and upcoming deadlines" },
    evidence: [{ src: "/work/kadry-overview.webp", alt: "Second dashboard view in Kadry OS", caption: "Operations overview in Kadry OS" }],
    sections: [
      { heading: "From planning to implementation", text: "I planned and built the entire application myself. I brought projects, task tracking, and company documents into one workspace so staff could see what was due and where to find the related information." },
      { heading: "Designing the dashboard", text: "I organized the landing screen around the questions a team member needs answered first: which projects are active, which tasks are open and what is due next. Alerts and upcoming deadlines sit alongside the project and funding summaries." },
      { heading: "Organizing the workspace", text: "The navigation groups projects, tasks and submissions under operations. Funding and contacts have their own area, while documents and meetings sit together for reference. The two dashboard captures show how the same workspace supports a quick status check and a more detailed overview." },
    ],
  },
  {
    slug: "neilo",
    resource: { href: "https://github.com/zeroomood5-create/the-neilo-project", label: "Explore the GitHub repository" },
    demo: "https://zeroomood5-create.github.io/the-neilo-project/",
    title: "NEILO · First Signal",
    category: "Software",
    context: "NASA Space Apps · Educational game",
    summary: "A Mars exploration game for children, built around illustrated characters and cinematic scenes.",
    tags: ["Game development", "AI-assisted production", "Music"],
    cover: { src: "/work/neilo-title.webp", alt: "First Signal title screen from the published game" },
    evidence: [{ src: "/work/neilo-circuit.webp", alt: "Power workshop with the circuit connected", caption: "The player connects both plugs to restore the pump circuit" }, { src: "/work/neilo-capsule.webp", alt: "Capsule scene artwork from NEILO", caption: "Artwork from the game's cinematic sequence" }],
    sections: [
      { heading: "The team and the idea", text: "We planned the game together, and my teammates gathered the data for it." },
      { heading: "My implementation", text: "I handled production and implementation on my own. I used AI tools to create the character artwork, scenes, and music, and to help me write the code that brought them together as a playable game." },
      { heading: "A playable first chapter", text: "Players aged 7–12 land beside a Mars base and restore it with NEILO. They wire a pump, allocate power, contact the crew, grow crops and submit a field report. Touch controls, spoken cues and a browser save let a player leave a mission and return to it." },
      { heading: "Working with rover observations", text: "The field report uses 84 archived Curiosity radiation readings. Players inspect the graph and flag missing measurements. The garden uses a simulated calendar to compare lettuce and soybean; each crop can be harvested and saved separately." },
      { heading: "Implementation and testing", text: "The browser game uses JavaScript, Canvas and Web Audio. I integrated the visual and audio assets with the mission logic. The repository documents 16 state tests plus browser checks for save recovery, mission progression and the chapter finale." },
    ],
  },
];
