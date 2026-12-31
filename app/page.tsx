import { Bot, BrainCircuit, CalendarDays, Cog, Hand } from "lucide-react";
import Link from "next/link";
import ContactBanner from "@/components/ContactBanner";
import ProjectCard from "@/components/ProjectCard";
import PublicationList from "@/components/PublicationList";
import { awards, conferencePapers, journalPapers } from "@/lib/cv";
import { findImage } from "@/lib/images";
import { projects } from "@/lib/projects";

const featured = projects.filter((project) => project.featured);

const stats = [
  { value: `${projects.length}`, label: "Documented projects" },
  {
    value: `${journalPapers.length + conferencePapers.length}`,
    label: "Journal and conference papers",
  },
  { value: "550+", label: "Students advised and mentored" },
  { value: "5th", label: "Nationwide in Iran's PhD entrance exam (2022)" },
];

const expertise = [
  {
    icon: <Bot size={42} strokeWidth={1.8} />,
    title: "Robotics",
    description:
      "Mobile robots, inspection platforms, drones, autonomous systems, and intelligent sensing.",
    href: "/projects?category=robotics",
    className: "expertise-card robotics-card",
  },
  {
    icon: <BrainCircuit size={42} strokeWidth={1.8} />,
    title: "Artificial Intelligence",
    description:
      "Computer vision, machine learning, sensor fusion, and AI-powered robotic systems.",
    href: "/projects?category=ai",
    className: "expertise-card ai-card",
  },
  {
    icon: <Hand size={42} strokeWidth={1.8} />,
    title: "Haptics",
    description:
      "Force feedback, teleoperation, transparency, and human–machine interaction.",
    href: "/projects?category=haptics",
    className: "expertise-card haptics-card",
  },
  {
    icon: <Cog size={42} strokeWidth={1.8} />,
    title: "Dynamics & Control",
    description:
      "Dynamic modeling, stability analysis, motion control, and advanced control systems.",
    href: "/projects?category=control",
    className: "expertise-card control-card",
  },
];

export default function Home() {
  return (
    <main>
      <section className="container home-hero home-hero-single">
        <div className="hero-content">
          <p className="muted hero-eyebrow">
            Mehdi Shakeri • PhD Researcher • University of Regina • Canada
          </p>

          <h1>Developing Intelligent Human–Machine Systems</h1>

          <div className="hero-accent" />

          <p className="hero-description">
            I am a PhD researcher specializing in Robotics, Artificial
            Intelligence, Haptics, and Dynamics &amp; Control. My research
            focuses on developing intelligent robotic systems that solve
            real-world engineering challenges.
          </p>

          <div className="actions">
            <Link className="button" href="/projects">
              Explore Projects
            </Link>

            <Link className="button meeting" href="/contact">
              <CalendarDays size={22} aria-hidden="true" />
              Schedule a Meeting
            </Link>
          </div>

          <p className="student-link">
            Are you my student?{" "}
            <Link className="text-link" href="/students">
              Book a student meeting →
            </Link>
          </p>
          <p className="student-link">
            Want to work with me?{" "}
            <Link className="text-link" href="/join">
              Send your resume →
            </Link>
          </p>
        </div>

      </section>

      <section className="container expertise-section">
        <div className="expertise-grid">
          {expertise.map((item) => (
            <Link key={item.title} href={item.href} className={item.className}>
              <div className="expertise-icon" aria-hidden="true">
                {item.icon}
              </div>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <span className="learn-more">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container stats-strip" aria-label="Highlights">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="container page-section">
        <div className="section-heading">
          <h2 className="section-title">Selected Projects</h2>
          <Link className="text-link" href="/projects">
            View all {projects.length} projects →
          </Link>
        </div>
        <div className="projects-grid">
          {featured.map((project) => (
            <ProjectCard
              key={project.slug}
              project={{
                ...project,
                src: findImage("projects", project.image ?? project.slug),
              }}
            />
          ))}
        </div>
      </section>

      <section className="container page-section">
        <div className="section-heading">
          <h2 className="section-title">Recent Publications</h2>
          <Link className="text-link" href="/publications">
            All publications →
          </Link>
        </div>
        <PublicationList papers={journalPapers.slice(0, 3)} />
      </section>

      <section className="container page-section">
        <div className="section-heading">
          <h2 className="section-title">Honors & Awards</h2>
          <Link className="text-link" href="/cv">
            Full CV →
          </Link>
        </div>
        <div className="card-grid">
          {awards.slice(0, 4).map((award) => (
            <div className="about-card" key={award.title}>
              <p className="about-card-label">{award.year}</p>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactBanner />
    </main>
  );
}
