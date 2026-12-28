import type { Metadata } from "next";
import ContactBanner from "@/components/ContactBanner";
import Photo from "@/components/Photo";
import Timeline from "@/components/Timeline";
import { teaching } from "@/lib/cv";
import { findImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Teaching & Consulting | Mehdi Shakeri",
  description:
    "University teaching, student mentoring, and technical consulting in robotics, AI, haptics, and control.",
};

const consulting = [
  {
    title: "Robotics & Prototyping",
    text: "Mechanical design, fabrication, and assembly of mobile robots, drones, and custom devices.",
  },
  {
    title: "AI & Computer Vision",
    text: "Detection and perception for robotic systems, with tools such as PyTorch, OpenCV, and YOLOv8.",
  },
  {
    title: "Haptics, Dynamics & Control",
    text: "System modeling, stability analysis, controller design, and experimental validation.",
  },
  {
    title: "Mentoring",
    text: "Support for students and early-stage teams in turning ideas into working prototypes.",
  },
];

export default function TeachingPage() {
  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">TEACHING & CONSULTING</p>
        <h1>Teaching, Mentoring & Consulting</h1>
        <p className="projects-intro">
          I teach through hands-on work and clear engineering intuition,
          connecting theory to real systems. I have taught at universities in
          Canada and Iran and mentored over 550 students.
        </p>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Teaching Experience</h2>
        <Timeline entries={teaching} />
      </section>

      <section className="container page-section">
        <h2 className="section-title">In the Classroom & Lab</h2>
        <div className="project-gallery">
          {[1, 2, 3].map((number) => (
            <div className="project-image" key={number}>
              <Photo
                src={findImage("teaching", `teaching-${number}`)}
                alt={`Teaching, photo ${number}`}
                file={`teaching/teaching-${number}`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Consulting Areas</h2>
        <div className="card-grid">
          {consulting.map((item) => (
            <div className="about-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
