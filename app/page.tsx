import Link from "next/link";
const areas = [
  [
    "Robotics & Autonomous Systems",
    "Mobile robots, inspection platforms, drones, and intelligent sensing.",
  ],
  [
    "Haptics & Control",
    "Stability, transparency, time delay, and human–machine interaction.",
  ],
  [
    "AI & Computer Vision",
    "Perception, intelligent inspection, and applied machine learning.",
  ],
];
export default function Home() {
  return (
    <main>
      <section className="container hero">
        <p className="muted">PhD Researcher · University of Regina</p>
        <h1>
          Developing intelligent robotic systems for real-world applications.
        </h1>
        <p>
          I am Mehdi Shakeri, a researcher working at the intersection of
          robotics, haptics, control engineering, artificial intelligence, and
          computer vision.
        </p>
        <div className="actions">
          <Link className="button" href="/projects">
            View Projects
          </Link>
          <Link className="button secondary" href="/publications">
            Research & Publications
          </Link>
          <Link className="button secondary" href="/contact">
            Schedule a Meeting
          </Link>
        </div>
      </section>
      <section className="container section">
        <h2>Areas of Work</h2>
        <div className="grid">
          {areas.map(([t, d]) => (
            <article className="card" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
