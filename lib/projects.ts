export const projectFilters = [
  { slug: "robotics", label: "Robotics" },
  { slug: "ai", label: "Artificial Intelligence" },
  { slug: "haptics", label: "Haptics" },
  { slug: "control", label: "Dynamics & Control" },
  { slug: "design", label: "Product & Medical Design" },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]["slug"];

export type Project = {
  /** Page address (/projects/<slug>) and default image file name. */
  slug: string;
  title: string;
  category: string;
  filters: ProjectFilter[];
  featured?: boolean;
  description: string;
  tags: string[];
  outcomes: string[];
  period?: string;
  role?: string;
  location?: string;
  context?: string;
  overview: string[];
  contributions: string[];
  highlights?: { title: string; text: string }[];
  /** Image file name in public/projects, when it differs from the slug. */
  image?: string;
  /** Show the whole image on cards instead of cropping it. */
  imageContain?: boolean;
};

export const projects: Project[] = [
  {
    // This project has its own page: app/projects/crawlbot/page.tsx
    slug: "crawlbot",
    title: "Crawl Space Inspection Robot",
    category: "ROBOTICS • INDUSTRIAL INSPECTION",
    filters: ["robotics"],
    featured: true,
    description:
      "A mobile robot that navigates harsh residential and industrial crawl spaces, maps the environment, and transmits images and sensor data to the user.",
    tags: [
      "Mobile Robotics",
      "Mechanical Design",
      "Control",
      "Sensing",
      "Computer Vision",
    ],
    outcomes: [
      "Designed for confined spaces and challenging terrain",
      "Sends images and sensor data to the user",
    ],
    overview: [],
    contributions: [],
  },
  {
    slug: "quadcopter",
    title: "Quadcopter for Cable Detection and Grasping",
    category: "ROBOTICS • AERIAL SYSTEMS",
    filters: ["robotics", "ai", "control"],
    featured: true,
    description:
      "A quadcopter that detects telephone cables, autonomously approaches them, and grasps them with an onboard gripper.",
    tags: [
      "Drone",
      "Computer Vision",
      "Aerial Manipulation",
      "Control",
      "Embedded Systems",
    ],
    outcomes: [
      "Autonomous approach to a detected cable",
      "Grasping with an onboard gripper, tested in the laboratory",
    ],
    period: "2026",
    role: "Design, assembly, algorithm development, and laboratory testing",
    location: "Regina, Canada",
    context: "PhD research, University of Regina",
    overview: [
      "This project develops a quadcopter that can physically interact with its surroundings instead of only observing them. The platform detects a telephone cable, approaches it autonomously, and grasps it with a gripper mounted on the airframe.",
      "It supports my PhD thesis, Physical Manipulation of Objects Using Quadcopters via Physical AI: A Case Study of Cable Cutting, supervised by Prof. Mehran Mehrandezh.",
    ],
    contributions: [
      "Design of the aerial platform",
      "Assembly of the vehicle and gripper",
      "Algorithm development",
      "Laboratory testing",
    ],
    highlights: [
      { title: "Detect", text: "Find the telephone cable from the drone." },
      { title: "Approach", text: "Fly to the cable autonomously." },
      { title: "Grasp", text: "Hold the cable with the onboard gripper." },
    ],
  },
  {
    slug: "ai-toy-robot",
    image: "ai-toy",
    imageContain: true,
    title: "Interactive AI Toy Robot",
    category: "ROBOTICS • ARTIFICIAL INTELLIGENCE",
    filters: ["robotics", "ai"],
    featured: true,
    description:
      "An AI-based interactive toy robot that entertains children and supports parents in child-rearing.",
    tags: [
      "Robotics",
      "Artificial Intelligence",
      "Human–Robot Interaction",
      "Embedded Systems",
    ],
    outcomes: [
      "Selected venture in the Lab2Market program (2025)",
      "Designed, fabricated, and programmed as sole developer",
    ],
    period: "2024",
    role: "Sole developer (design, fabrication, and programming)",
    location: "Isfahan, Iran",
    context: "Selected venture, Lab2Market Program, 2025",
    overview: [
      "This project combines artificial intelligence, sensing, and human–robot interaction in a physical companion for children. The robot is designed to entertain children while supporting parents in child-rearing.",
      "The current software prototype holds spoken conversations: it listens through a microphone, generates a reply with a large language model, and speaks the answer aloud. Content rules are written for children aged 3 to 8, and the prototype is tested by adults.",
    ],
    contributions: [
      "Robot design and fabrication",
      "Programming of the interactive system",
      "Speech-based conversation prototype",
      "Safety rules and parent controls",
    ],
    highlights: [
      {
        title: "Conversation",
        text: "Speech recognition, AI-generated replies, and spoken answers.",
      },
      {
        title: "Child safety",
        text: "Rules that make the robot decline unsuitable questions.",
      },
      {
        title: "Parent page",
        text: "A PIN-protected page on the home network, opened from a phone.",
      },
      {
        title: "Daily routines",
        text: "Parents can set alarms and a daily talking limit.",
      },
    ],
  },
  {
    slug: "haptic-systems",
    image: "haptics",
    title: "Haptic Systems & Virtual Environments",
    category: "HAPTICS • CONTROL",
    filters: ["haptics", "control"],
    featured: true,
    description:
      "Research and experimental development of haptic systems with a focus on stability, transparency, force feedback, and interaction with virtual environments.",
    tags: [
      "Haptics",
      "Force Feedback",
      "Dynamics",
      "Control",
      "Human–Machine Interaction",
    ],
    outcomes: [
      "Built a one-degree-of-freedom haptic device for experiments",
      "Investigated stability and transparency of haptic interaction",
    ],
    period: "2016 – 2017 (device)",
    role: "Design and fabrication",
    location: "Isfahan, Iran",
    context: "M.Sc. research, Isfahan University of Technology",
    overview: [
      "This research introduces a new process for designing the controller of a haptic device. The aim is to improve the device's transparency, and the stability boundary is investigated under various controllers.",
      "A haptic device lets a person feel a virtual environment through force. The central difficulty is keeping the interaction stable while making it feel transparent, so that the user senses the virtual object and not the device itself.",
      "For my M.Sc. thesis, Stability Analysis and Improvement of Performance Transparency of a Haptic Device, I built a one-degree-of-freedom haptic device driven by a Maxon motor as the experimental platform. Related work on virtual mass, time delay, and friction models has been published in journals and conferences.",
    ],
    contributions: [
      "Design and fabrication of the one-DOF device",
      "Experimental platform for thesis tests",
      "New controller design process to improve transparency",
      "Stability boundary analysis under various controllers",
    ],
    highlights: [
      { title: "Actuation", text: "Maxon RE35 motor." },
      { title: "Position sensing", text: "E50S8 rotary encoder." },
      { title: "User interface", text: "Paddle moved by the user's finger." },
    ],
  },
  {
    slug: "mobile-robot",
    title: "Autonomous Mapping Mobile Robot",
    category: "ROBOTICS • AUTONOMOUS SYSTEMS",
    filters: ["robotics"],
    imageContain: true,
    description:
      "A mobile robot that learns the map of its surroundings and chooses the best next destination to continue scanning autonomously.",
    tags: ["Mobile Robotics", "ROS", "Mapping", "Autonomous Exploration"],
    outcomes: [
      "Builds a map of its environment",
      "Chooses its own next destination to continue scanning",
    ],
    role: "Group project",
    overview: [
      "This mobile robot learns the map of the world around it and chooses the optimum destination to continue the autonomous scanning of the environment.",
      "The Robot Operating System (ROS) framework is used as the software platform of the robot. The project was done as a group.",
    ],
    contributions: [],
    highlights: [
      { title: "Map", text: "Learn the map of the environment." },
      { title: "Decide", text: "Choose the optimum next destination." },
      { title: "Explore", text: "Continue scanning autonomously." },
    ],
  },
  {
    slug: "quadcopter-vision",
    title: "Quadcopter Design & Image Processing",
    category: "ROBOTICS • AERIAL SYSTEMS",
    filters: ["robotics", "ai"],
    imageContain: true,
    description:
      "Design and construction of a quadcopter, and image processing projects in Python with the DJI Tello.",
    tags: ["Drone", "Image Processing", "Python", "DJI Tello"],
    outcomes: [
      "Designed and built a quadcopter",
      "Completed image processing projects with the DJI Tello",
    ],
    overview: [
      "This work has two parts. In the first, I designed and built a quadcopter.",
      "In the second, I carried out image processing projects with the DJI Tello quadcopter, programmed in Python.",
    ],
    contributions: [
      "Quadcopter design",
      "Quadcopter construction",
      "Image processing in Python",
    ],
  },
  {
    slug: "catch-basin-robot",
    image: "Catch Basin Inspection Robot",
    imageContain: true,
    title: "Catch Basin Inspection Robot",
    category: "ROBOTICS • INDUSTRIAL INSPECTION",
    filters: ["robotics"],
    description:
      "A robot that enters catch basins and their connected pipelines to inspect them, streaming live video to the user and mapping the pipe network.",
    tags: ["Mobile Robotics", "Pipe Inspection", "Live Video", "Mapping"],
    outcomes: [
      "Streams live video to the user",
      "Maps the connected pipe network",
    ],
    period: "2026",
    role: "Design, fabrication, and assembly",
    location: "Regina, Canada",
    overview: [
      "Catch basins and the pipelines connected to them are difficult for people to enter and inspect. This robot goes into the basin and its pipes in their place.",
      "While it moves, it streams live video to the user and maps the pipe network.",
    ],
    contributions: ["Robot design", "Fabrication", "Assembly"],
  },
  {
    slug: "potash-classification",
    image: "potash",
    title: "AI-Based Potash Ore Classification",
    category: "AI • INDUSTRIAL INSPECTION",
    filters: ["ai"],
    description:
      "Development of an intelligent sensing and classification system combining imaging, depth, thermal, and sensor data for real-time industrial material analysis.",
    tags: [
      "Artificial Intelligence",
      "Computer Vision",
      "Thermal Imaging",
      "Sensor Fusion",
      "Industrial Inspection",
    ],
    outcomes: [
      "Combines multiple sensing modalities for material analysis",
      "Designed toward real-time industrial classification",
    ],
    overview: [
      "This project develops an intelligent sensing and classification system for potash ore. It combines imaging, depth, thermal, and other sensor data to analyze material, and is designed toward real-time use in industry.",
    ],
    contributions: [
      "Multi-sensor data combination",
      "Classification system development",
    ],
  },
  {
    slug: "kuka-robot",
    title: "KUKA Robot Commissioning & Impedance Control",
    category: "ROBOTICS • CONTROL",
    filters: ["robotics", "control"],
    imageContain: true,
    description:
      "Installation and commissioning of a KUKA robot at ARMLab, followed by projects on desired trajectory and impedance control.",
    tags: ["KUKA", "Impedance Control", "Trajectory", "Robotic Manipulation"],
    outcomes: [
      "Installed and commissioned the robot in the laboratory",
      "Guided graduate students in completing their projects",
    ],
    role: "Installation, commissioning, research, and student guidance",
    location: "Isfahan, Iran",
    context: "Advanced Robotics and Mechatronics Laboratory (ARMLab)",
    overview: [
      "I installed and commissioned the KUKA robot at the Advanced Robotics and Mechatronics Laboratory (ARMLab).",
      "I then carried out various projects on it, with desired trajectory and impedance control as the general topic, and guided graduate students in completing their own projects.",
    ],
    contributions: [
      "Installation and commissioning",
      "Desired trajectory projects",
      "Impedance control projects",
      "Guidance of graduate students",
    ],
  },
  {
    slug: "robotic-manipulation",
    image: "manipulator",
    title: "Robotic Manipulation & Control",
    category: "ROBOTICS • CONTROL",
    filters: ["robotics", "control"],
    description:
      "Robust and adaptive control of a multi-joint robotic arm, with hands-on laboratory experience on robotic manipulators.",
    tags: [
      "Robotic Manipulation",
      "Adaptive Control",
      "Robust Control",
      "Dynamics",
      "MATLAB/Simulink",
    ],
    outcomes: [
      "Developed robust and adaptive controllers for a multi-joint arm",
      "Verified control performance in simulation",
    ],
    period: "2016 – 2017",
    role: "Graduate researcher",
    location: "Isfahan, Iran",
    context: "Isfahan University of Technology, with Dr. Danesh",
    overview: [
      "This work covers the design of robust and adaptive controllers for a multi-joint robotic arm. The arm's kinematics and dynamics were simulated in MATLAB/Simulink and used to verify control performance.",
      "It is complemented by laboratory experience with robotic systems, including KUKA LBR robots, at the Advanced Robotics and Mechatronics Laboratory (ARMLab).",
    ],
    contributions: [
      "Robust controller design",
      "Adaptive controller design",
      "Kinematic and dynamic simulation",
      "Verification of control performance",
    ],
  },
  {
    slug: "inverted-pendulum",
    title: "Inverted Pendulum with Fuzzy Learning Control",
    category: "CONTROL • INTELLIGENT SYSTEMS",
    filters: ["control", "ai"],
    description:
      "Fuzzy Model Reference Learning Control (FMRLC) of an inverted pendulum, with stability evaluated under uncertainty.",
    tags: ["Fuzzy Control", "FMRLC", "Stability", "MATLAB/Simulink"],
    outcomes: [
      "Implemented FMRLC for an inverted pendulum",
      "Evaluated system stability under uncertainties",
    ],
    period: "2016 – 2017",
    role: "Graduate researcher",
    location: "Isfahan, Iran",
    context: "Isfahan University of Technology, with Prof. Behbahani",
    overview: [
      "The inverted pendulum is a classic unstable system and a demanding test for a controller. In this project I implemented Fuzzy Model Reference Learning Control and evaluated how the system's stability holds up under uncertainties.",
      "The fuzzy controllers were simulated and tuned in MATLAB/Simulink for real-time control.",
    ],
    contributions: [
      "FMRLC implementation",
      "Fuzzy controller simulation and tuning",
      "Stability evaluation under uncertainties",
    ],
  },
  {
    slug: "smart-whiteboard",
    title: "Height-Adjustable Smart Whiteboard",
    category: "PRODUCT DESIGN • AUTOMATION",
    filters: ["design"],
    description:
      "A smart whiteboard that automatically adjusts its height to the user's height for comfortable use.",
    tags: ["Product Design", "Automation", "Fabrication", "Programming"],
    outcomes: [
      "Best Idea Award, Festival of Young Scholars (2023)",
      "Designed, fabricated, and programmed as sole developer",
    ],
    period: "2023",
    role: "Sole developer (design, fabrication, and programming)",
    location: "Isfahan, Iran",
    context: "Best Idea Award, Festival of Young Scholars",
    overview: [
      "A fixed whiteboard is too high for some people and too low for others. This one automatically adjusts its height to match the person using it.",
      "The project received the Best Idea Award at the Festival of Young Scholars in 2023.",
    ],
    contributions: ["Design", "Fabrication", "Programming"],
  },
  {
    slug: "eye-chart",
    title: "Snellen Eye Chart for Vision Testing",
    category: "MEDICAL DEVICE • PRODUCT DESIGN",
    filters: ["design"],
    description:
      "A Snellen eye chart device for vision testing, built for Tabgah Company.",
    tags: ["Medical Device", "Product Design", "Fabrication"],
    outcomes: ["Built for Tabgah Company"],
    period: "2022",
    role: "Design and fabrication",
    location: "Tehran, Iran",
    context: "Built for Tabgah Company",
    overview: [
      "A Snellen eye chart device used for vision testing. I designed and fabricated it for Tabgah Company in Tehran.",
    ],
    contributions: ["Device design", "Fabrication"],
  },
  {
    slug: "spinal-drilling-guides",
    title: "Spinal Drilling Guides",
    category: "MEDICAL DEVICE • 3D PRINTING",
    filters: ["design"],
    description:
      "Drilling guides for spinal surgery that assist surgeons and simplify surgical procedures.",
    tags: ["Medical Device", "3D Printing", "Mimics", "Mechanical Design"],
    outcomes: [
      "3D-printed prototype tested during surgery at Al-Zahra Hospital",
      "Developed under the supervision of Dr. Majid Rezvani",
    ],
    period: "2016 – 2018",
    role: "Design and fabrication",
    location: "Isfahan, Iran",
    context: "RAMiS Co. (start-up)",
    overview: [
      "These guides assist surgeons when drilling during spinal surgery and are intended to simplify the procedure. They were designed with Mimics software and made with 3D printers.",
      "A 3D-printed prototype was engineered at the start-up RAMiS Co. and successfully tested during surgery at Al-Zahra Hospital under the supervision of Dr. Majid Rezvani, a neurosurgeon.",
    ],
    contributions: ["Guide design", "3D-printed prototyping", "Fabrication"],
  },
  {
    slug: "saffron-harvesting",
    imageContain: true,
    title: "Saffron Harvesting Robot & Separator",
    category: "ROBOTICS • AGRICULTURE",
    filters: ["robotics", "design"],
    description:
      "Two devices for saffron production: a ride-on harvesting robot controlled with the feet, and a separator that removes the stigmas from the flowers.",
    tags: ["Agricultural Robotics", "Mechanical Design", "Prototyping"],
    outcomes: [
      "Makes harvesting in the field easier for workers",
      "A first-of-its-kind implementation in Iran",
    ],
    period: "2016 – 2017",
    role: "Design and assembly support",
    location: "Isfahan, Iran",
    context: "RAMiS Co. (start-up)",
    overview: [
      "Harvesting saffron in the field is demanding manual work. The first device is a ride-on robot with two working positions. The worker steers it with the feet, which leaves both hands free to pick the saffron.",
      "The second device processes the harvested flowers and separates the saffron from the petals.",
    ],
    contributions: [
      "Harvesting robot design",
      "Stigma separator development",
      "Assembly support",
    ],
    highlights: [
      {
        title: "Harvesting robot",
        text: "Ride-on platform with two positions, steered with the worker's feet.",
      },
      {
        title: "Separator",
        text: "Separates the saffron from the petals.",
      },
    ],
  },
];
