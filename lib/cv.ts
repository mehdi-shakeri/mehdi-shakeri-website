export const education = [
  {
    title: "PhD in Industrial Engineering",
    place: "University of Regina, Regina, Canada",
    period: "2025 – 2029 (expected)",
    points: [
      "Thesis: Physical Manipulation of Objects Using Quadcopters via Physical AI: A Case Study of Cable Cutting",
      "Supervisor: Prof. Mehran Mehrandezh",
    ],
  },
  {
    title: "M.Sc. in Mechanical Engineering",
    place: "Isfahan University of Technology, Isfahan, Iran",
    period: "2015 – 2018",
    points: [
      "Applied Mechanics: Vibrations, Dynamics, and Control",
      "Thesis: Stability Analysis and Improvement of Performance Transparency of a Haptic Device (grade: Excellent)",
      "Supervisors: Prof. Mehdi Keshmiri and Prof. Saeed Behbahani",
    ],
  },
  {
    title: "B.Sc. in Mechanical Engineering",
    place: "University of Isfahan, Isfahan, Iran",
    period: "2010 – 2014",
    points: [
      "Thesis: Direct and Inverse Kinematic Analysis of Yaskawa Robot and Simulation with ADAMS (grade: Excellent)",
      "Supervisor: Dr. Alireza Ariaei",
    ],
  },
];

export const teaching = [
  {
    title: "Instructor",
    place: "University of Regina, Canada",
    period: "2026",
    points: [
      "Teach the laboratory section of Introduction to Mechatronics.",
    ],
  },
  {
    title: "Teaching Assistant",
    place: "University of Regina, Canada",
    period: "2025 – Present",
    points: [
      "Assist in the Engineering Graphics and Statics courses under the supervision of Dr. deMontigny.",
    ],
  },
  {
    title: "Visiting Lecturer",
    place: "Arak University, Iran",
    period: "2024 – 2025",
    points: [
      "Taught Embedded Hardware and Software Systems (Robotics) for two semesters, the first offering of this course at Arak University, supported by Godakhtar Company.",
    ],
  },
  {
    title: "Teaching Assistant",
    place: "Isfahan University of Technology, Iran",
    period: "2017 – 2019",
    points: [
      "Assisted in Automatic Control, Advanced Control, and Intelligent Control under the supervision of Dr. Behbahani.",
    ],
  },
  {
    title: "Academic Advisor & Instructor",
    place: "Daneshmadaran Institute and Hoosh Peima Institute, Isfahan, Iran",
    period: "2012 – 2023",
    points: [
      "Provided academic advising and mentorship to over 550 students.",
      "Taught mathematics and physics to high school students preparing for the national university entrance exam.",
      "Taught robotics to school and university students, who achieved top-ranking positions at provincial and national competitions.",
    ],
  },
];

export const research = [
  {
    title: "Research Assistant",
    place:
      "Advanced Robotics and Mechatronics Laboratory (ARMLab), Isfahan University of Technology, Iran",
    period: "2015 – 2024",
    points: [
      "Conducted research under the supervision of Dr. Mehdi Keshmiri and Dr. Marzieh Mojaddarasil.",
      "Worked with KUKA LBR robots, haptic devices, mobile robots, quadcopters, and rescue robots.",
      "Initiated and integrated the laboratory's first haptic device, enabling experiments in human–robot interaction and contributing to multiple publications.",
    ],
  },
  {
    title: "Entrepreneur",
    place: "RAMiS Co. (start-up), ISTT, Isfahan, Iran",
    period: "2016 – 2017",
    points: [
      "Designed and developed two devices for harvesting and separating saffron, a first-of-its-kind implementation in Iran.",
      "Engineered and prototyped a 3D-printed spinal drilling guide, successfully tested during surgery at Al-Zahra Hospital under the supervision of Dr. Majid Rezvani.",
    ],
  },
];

export const skills = [
  { group: "Programming", items: ["C/C++", "Python", "MATLAB/Simulink"] },
  { group: "Robotics Software", items: ["ROS / ROS 2", "Gazebo"] },
  {
    group: "Embedded Systems",
    items: ["Arduino", "STM32", "Raspberry Pi", "AVR"],
  },
  {
    group: "AI & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "OpenCV",
      "YOLOv8",
      "Neural Networks",
      "Genetic Algorithms",
    ],
  },
  {
    group: "Control Methods",
    items: ["Adaptive Control", "Robust Control", "Fuzzy Control"],
  },
  {
    group: "CAD, FEA & Simulation",
    items: ["SolidWorks", "Abaqus", "ADAMS", "Unity", "Blender"],
  },
];

export const interests = [
  "Control Systems and Dynamics",
  "Haptic Devices and Haptic Rendering",
  "Mobile Robots and Autonomous Systems",
  "Human–Robot Interaction",
  "System Identification",
  "Artificial Intelligence for Robotics",
];

export const awards = [
  {
    year: "2026",
    title: "Saskatchewan Innovation and Excellence Graduate Scholarship",
    detail:
      "Winter 2026 and Fall 2026 · Government of Saskatchewan / University of Regina",
  },
  {
    year: "2025",
    title: "Selected Venture, Lab2Market Program",
    detail: "AI-Based Smart Toy Robot · Regina, Canada",
  },
  {
    year: "2025",
    title: "3rd Place, Intelligent Doctor Assistant Platform",
    detail:
      "2nd Research and Technology Congress of Medical Science Students (7th Region of Iran) · Yazd, Iran",
  },
  {
    year: "2023",
    title: "Best Idea Award, Smart Whiteboard",
    detail: "Festival of Young Scholars · Tehran, Iran",
  },
  {
    year: "2022",
    title: "Ranked 5th Nationwide, National PhD Entrance Exam",
    detail:
      "Mechanical Engineering (Vibrations, Dynamics, and Control) · Iran",
  },
  {
    year: "2016",
    title: "Best Idea Award, Water Entrepreneurship Event",
    detail: "Isfahan University of Technology · Isfahan, Iran",
  },
  {
    year: "2010",
    title: "Top 0.5%, National University Entrance Exam",
    detail: "Ranked 1057th among more than 350,000 applicants · Iran",
  },
];

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string;
};

export const journalPapers: Publication[] = [
  {
    title:
      "Effect of Virtual Mass and Time Delay on the Stability of Haptic Rendering",
    authors: [
      "Ahmad Mashayekhi",
      "Mehdi Shakeri",
      "Amin Khorasani",
      "Tom Verstraten",
    ],
    venue: "IEEE Transactions on Haptics",
    year: 2025,
    doi: "10.1109/TOH.2025.3642614",
  },
  {
    title:
      "Describing Function of the Gaussian Friction Model and Its Effect on Stability of a Haptic Device",
    authors: [
      "Ahmad Mashayekhi",
      "Mehdi Shakeri",
      "Saeed Behbahani",
      "Mehdi Keshmiri",
    ],
    venue:
      "Journal of the Brazilian Society of Mechanical Sciences and Engineering",
    year: 2024,
    doi: "10.1007/s40430-024-04738-9",
  },
  {
    // The CV prints this DOI as jmeut.73-2024..., which is not registered.
    title:
      "Theoretical and Experimental Study of the Virtual Mass Simulation on the Stability of Haptic Devices",
    authors: [
      "Ahmad Mashayekhi",
      "Mehdi Shakeri",
      "Behnam Akhoundi",
      "Vahid Medanlou",
    ],
    venue:
      "Journal of Mechanical Engineering, University of Tabriz (in Persian)",
    year: 2024,
    doi: "10.22034/jmeut.2024.55639.3246",
  },
  {
    title: "Analytical Describing Function of LuGre Friction Model",
    authors: [
      "Ahmad Mashayekhi",
      "Saeed Behbahani",
      "Ali Nahvi",
      "Mehdi Keshmiri",
      "Mehdi Shakeri",
    ],
    venue:
      "International Journal of Intelligent Robotics and Applications, 6(3), 437–448",
    year: 2022,
    doi: "10.1007/s41315-021-00220-0",
  },
];

const hapticsTeam = [
  "Ahmad Mashayekhi",
  "Mehdi Shakeri",
  "Saeed Behbahani",
  "Ali Nahvi",
  "Mehdi Keshmiri",
];

export const conferencePapers: Publication[] = [
  {
    title:
      "Simplification of a Multi-DOF Haptic Device and Its Effect on Stability",
    authors: hapticsTeam,
    venue:
      "6th National Conference on Mechanical and Aerospace Engineering, Iran (in Persian)",
    year: 2021,
  },
  {
    title:
      "Describing Function of LuGre Friction Model and Investigating Its Effect on the Stability of Haptic Devices",
    authors: hapticsTeam,
    venue:
      "6th National Conference on Mechanical and Aerospace Engineering, Iran (in Persian)",
    year: 2021,
  },
  {
    title:
      "Describing Function of Karnopp Friction Model and Investigating Its Effect on the Stability of Haptic Devices",
    authors: hapticsTeam,
    venue:
      "4th National Conference on New Technologies in Electrical, Computer and Mechanical Engineering of Iran (in Persian)",
    year: 2021,
  },
  {
    title: "Design of Fuzzy Auto-tuning PID Controller for Haptic Robot",
    authors: ["Mehdi Shakeri", "Saeed Behbahani"],
    venue:
      "Annual International Conference of the Iranian Society of Mechanical Engineers, ISME 2017 (in Persian)",
    year: 2017,
  },
  {
    title: "Heat Transfer Analysis of Heat Pipes Using Nanofluids",
    authors: ["Mehdi Shakeri"],
    venue:
      "Annual International Conference of the Iranian Society of Mechanical Engineers, ISME 2014 (in Persian)",
    year: 2014,
  },
];

/** `image` is the file name expected in public/events. */
export const events = [
  {
    year: "2025",
    type: "Entrepreneurship program",
    title: "Lab2Market Program",
    place: "Regina, Canada",
    text: "The AI-Based Smart Toy Robot was chosen as a selected venture.",
    image: "lab2market",
  },
  {
    year: "2025",
    type: "Congress",
    title:
      "2nd Research and Technology Congress of Medical Science Students (7th Region of Iran)",
    place: "Yazd, Iran",
    text: "3rd place for the Intelligent Doctor Assistant Platform.",
    image: "medical-congress",
  },
  {
    year: "2023",
    type: "Festival",
    title: "Festival of Young Scholars",
    place: "Tehran, Iran",
    text: "Best Idea Award for the height-adjustable smart whiteboard.",
    image: "young-scholars",
  },
  {
    year: "2021",
    type: "Conference",
    title: "6th National Conference on Mechanical and Aerospace Engineering",
    place: "Iran",
    text: "Two papers, on simplifying a multi-DOF haptic device and on the LuGre friction model.",
    image: "mechanical-aerospace-2021",
  },
  {
    year: "2021",
    type: "Conference",
    title:
      "4th National Conference on New Technologies in Electrical, Computer and Mechanical Engineering of Iran",
    place: "Iran",
    text: "Paper on the Karnopp friction model and the stability of haptic devices.",
    image: "new-technologies-2021",
  },
  {
    year: "2017",
    type: "Conference",
    title: "ISME 2017, Iranian Society of Mechanical Engineers",
    place: "Iran",
    text: "Paper on a fuzzy auto-tuning PID controller for a haptic robot.",
    image: "isme-2017",
  },
  {
    year: "2016",
    type: "Entrepreneurship event",
    title: "Water Entrepreneurship Event",
    place: "Isfahan University of Technology, Iran",
    text: "Best Idea Award.",
    image: "water-entrepreneurship",
  },
  {
    year: "2014",
    type: "Conference",
    title: "ISME 2014, Iranian Society of Mechanical Engineers",
    place: "Iran",
    text: "Paper on heat transfer in heat pipes using nanofluids.",
    image: "isme-2014",
  },
];
