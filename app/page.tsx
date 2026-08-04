import Link from "next/link";

const areas = [
  [
    "Robotics",
    "Mobile robots, inspection platforms, drones, autonomous systems, and intelligent sensing.",
  ],
  [
    "Artificial Intelligence",
    "Computer vision, machine learning, sensor fusion, and AI-powered robotic systems.",
  ],
  [
    "Haptics",
    "Force feedback, haptic rendering, teleoperation, transparency, and human–machine interaction.",
  ],
  [
    "Dynamics & Control",
    "Dynamic modeling, stability analysis, motion control, and advanced control systems.",
  ],
];

export default function Home() {
  return (
    <main>
      <section className="container hero">
        <p className="muted">
          Mehdi Shakeri • PhD Researcher • University of Regina
        </p>

        <h1>Developing Intelligent Human–Machine Systems</h1>

        <p>
          I am a PhD researcher specializing in Robotics, Artificial
          Intelligence, Haptics, and Dynamics &amp; Control. My research focuses
          on developing intelligent robotic systems that solve real-world
          engineering challenges.
        </p>

        <div className="actions">
          <Link className="button" href="/projects">
            Explore My Work
          </Link>

          <Link className="button secondary" href="/publications">
            Research
          </Link>

          <Link className="button secondary" href="/contact">
            Book a Meeting
          </Link>
        </div>
      </section>

      <section className="container section">
        <h2>Areas of Expertise</h2>

        <div className="grid">
          {areas.map(([title, description]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
