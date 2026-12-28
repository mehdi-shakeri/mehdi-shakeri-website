import type { Metadata } from "next";
import Link from "next/link";
import Timeline from "@/components/Timeline";
import {
  awards,
  conferencePapers,
  education,
  journalPapers,
  research,
  skills,
  teaching,
} from "@/lib/cv";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV | Mehdi Shakeri",
  description:
    "Education, experience, skills, and awards of Mehdi Shakeri, PhD researcher at the University of Regina.",
};

export default function CvPage() {
  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">CURRICULUM VITAE</p>
        <h1>Mehdi Shakeri</h1>
        <p className="projects-intro">
          Mechanical engineer, industrial systems engineer, and PhD researcher
          at the University of Regina.
        </p>
        <div className="actions">
          {site.cvPdf && (
            <a className="button" href={site.cvPdf} download>
              Download CV
            </a>
          )}
          <Link className="button secondary" href="/contact">
            Contact
          </Link>
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Education</h2>
        <Timeline entries={education} />
      </section>

      <section className="container page-section">
        <h2 className="section-title">Research & Industry Experience</h2>
        <Timeline entries={research} />
      </section>

      <section className="container page-section">
        <h2 className="section-title">Teaching Experience</h2>
        <Timeline entries={teaching} />
      </section>

      <section className="container page-section">
        <h2 className="section-title">Skills</h2>
        <div className="card-grid">
          {skills.map((skill) => (
            <div className="about-card" key={skill.group}>
              <h3>{skill.group}</h3>
              <div className="technical-stack">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Honors & Awards</h2>
        <div className="publication-list">
          {awards.map((award) => (
            <article className="publication" key={award.title}>
              <p className="publication-year">{award.year}</p>
              <div>
                <h3>{award.title}</h3>
                <p className="publication-venue">{award.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container page-section">
        <h2 className="section-title">Publications</h2>
        <p className="section-text">
          {journalPapers.length} journal papers and {conferencePapers.length}{" "}
          conference papers.{" "}
          <Link className="text-link" href="/publications">
            See all publications →
          </Link>
        </p>
        <p className="section-text">References are available on request.</p>
      </section>
    </main>
  );
}
