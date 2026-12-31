import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { interests, skills } from "@/lib/cv";

export const metadata: Metadata = {
  title: "About | Mehdi Shakeri",
  description:
    "Background, research interests, and technical skills of Mehdi Shakeri.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="container about-hero about-hero-photo">
        <div>
        <p className="about-eyebrow">About Me</p>

        <h1>Turning Ideas into Working Robotic Systems</h1>

        <div className="about-story">
          <p>
            I am Mehdi Shakeri. My background is in mechanical engineering,
            dynamics and control, and haptics, and my current work extends into
            robotics, artificial intelligence, computer vision, and human–robot
            interaction.
          </p>

          <p>
            Throughout my research and engineering experience, I have been
            involved in the design and development of a wide range of robotic
            and intelligent systems, including drones, mobile robots, haptic
            devices, robotic manipulators, and computer vision systems. These
            projects have given me hands-on experience in integrating mechanical
            design, sensing, control, embedded systems, and intelligent
            algorithms to develop complete robotic platforms and experimental
            prototypes.
          </p>

          <p>
            Teaching and mentoring have also been an important part of my
            professional journey. I have taught robotics to both university and
            school students, helping them turn their ideas into practical
            robotic systems and innovative prototypes, with some achieving top
            rankings in provincial and national competitions. Beyond technical
            education, I have extensive experience in academic advising and
            mentoring, and I enjoy supporting students and early-stage teams in
            developing their ideas, solving engineering challenges, and moving
            toward practical implementation.
          </p>
        </div>
        </div>

        <div className="hero-photo-card">
          <Image
            src="/images/mehdi.jpg"
            alt="Mehdi Shakeri"
            width={520}
            height={620}
            priority
            className="profile-photo"
          />
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Research Interests</h2>
        <div className="technical-stack">
          {interests.map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Technical Skills</h2>
        <div className="card-grid">
          {skills.map((skill) => (
            <div className="about-card" key={skill.group}>
              <h3>{skill.group}</h3>
              <p>{skill.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container about-work page-section">
        <div className="about-card about-card-cta">
          <p className="about-card-label">Work With Me</p>

          <h2>Interested in a research or engineering collaboration?</h2>

          <p>
            I am open to research collaborations, industrial projects, and
            technical consulting in robotics, AI, haptics, dynamics, and
            control.
          </p>

          <div className="about-actions">
            <Link className="button" href="/projects">
              Explore Projects
            </Link>

            <Link className="button meeting" href="/contact">
              <CalendarDays size={22} aria-hidden="true" />
              Schedule a Meeting
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
