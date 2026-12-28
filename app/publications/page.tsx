import type { Metadata } from "next";
import PublicationList from "@/components/PublicationList";
import { conferencePapers, interests, journalPapers } from "@/lib/cv";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research & Publications | Mehdi Shakeri",
  description:
    "Journal and conference papers on haptics, friction modeling, stability, and control.",
};

export default function PublicationsPage() {
  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">RESEARCH</p>
        <h1>Research & Publications</h1>
        <p className="projects-intro">
          My published work studies the stability of haptic devices: how virtual
          mass, time delay, and friction affect the forces a user feels. My PhD
          research extends to aerial robots that physically manipulate objects.
        </p>
        <div className="project-detail-tags">
          {interests.map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
        {site.scholar && (
          <div className="actions">
            <a
              className="button secondary"
              href={site.scholar}
              target="_blank"
              rel="noreferrer"
            >
              Google Scholar
            </a>
          </div>
        )}
      </section>

      <section className="container page-section">
        <h2 className="section-title">Journal Publications</h2>
        <PublicationList papers={journalPapers} />
      </section>

      <section className="container page-section">
        <h2 className="section-title">Conference Papers</h2>
        <PublicationList papers={conferencePapers} />
      </section>
    </main>
  );
}
