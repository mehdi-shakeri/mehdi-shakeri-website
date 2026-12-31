import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin } from "lucide-react";
import { meetingHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Mehdi Shakeri",
  description:
    "Get in touch about research collaboration, industrial projects, or technical consulting.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">CONTACT</p>
        <h1>Contact & Meetings</h1>
        <p className="projects-intro">
          For research collaboration, industrial projects, technical consulting,
          or mentoring, send me an email or request a meeting.
        </p>
      </section>

      <section className="container page-section card-grid">
        <div className="about-card">
          <CalendarDays className="card-icon" aria-hidden="true" />
          <h3>Book a Meeting</h3>
          <p>
            {site.bookingUrl
              ? "Choose a time that works for you."
              : "Email me your topic and a few times that work for you."}
          </p>
          <a className="button meeting" href={meetingHref}>
            <CalendarDays size={22} aria-hidden="true" />
            {site.bookingUrl ? "Choose a Time" : "Request a Meeting"}
          </a>
        </div>

        <div className="about-card">
          <Mail className="card-icon" aria-hidden="true" />
          <h3>Email</h3>
          <p>
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>

        <div className="about-card">
          <MapPin className="card-icon" aria-hidden="true" />
          <h3>Location & Profiles</h3>
          <p>
            University of Regina
            <br />
            {site.location}
          </p>
          <p className="contact-profiles">
            <a
              className="text-link"
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="text-link"
              href={site.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            {site.scholar && (
              <a
                className="text-link"
                href={site.scholar}
                target="_blank"
                rel="noreferrer"
              >
                Google Scholar ↗
              </a>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}
