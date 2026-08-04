import Image from "next/image";
import Link from "next/link";

const expertise = [
  {
    icon: "🤖",
    title: "Robotics",
    description:
      "Mobile robots, inspection platforms, drones, autonomous systems, and intelligent sensing.",
    href: "/projects?category=robotics",
    className: "expertise-card robotics-card",
  },
  {
    icon: "🧠",
    title: "Artificial Intelligence",
    description:
      "Computer vision, machine learning, sensor fusion, and AI-powered robotic systems.",
    href: "/projects?category=ai",
    className: "expertise-card ai-card",
  },
  {
    icon: "✋",
    title: "Haptics",
    description:
      "Force feedback, haptic rendering, teleoperation, transparency, and human–machine interaction.",
    href: "/projects?category=haptics",
    className: "expertise-card haptics-card",
  },
  {
    icon: "⚙️",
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
      <section className="container home-hero">
        <div className="hero-content">
          <p className="muted hero-eyebrow">
            Mehdi Shakeri • PhD Researcher • University of Regina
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
              Explore My Work
            </Link>

            <Link className="button secondary" href="/contact">
              Book a Meeting
            </Link>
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
    </main>
  );
}
