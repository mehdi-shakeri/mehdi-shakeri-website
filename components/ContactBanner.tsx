import { CalendarDays } from "lucide-react";
import Link from "next/link";
import { meetingHref } from "@/lib/site";

export default function ContactBanner() {
  return (
    <section className="container page-section">
      <div className="about-card about-card-cta">
        <p className="about-card-label">Work With Me</p>
        <h2>Interested in a research or engineering collaboration?</h2>
        <p>
          I am open to research collaborations, industrial projects, and
          technical consulting in robotics, AI, haptics, dynamics, and control.
        </p>
        <div className="about-actions">
          <a className="button meeting" href={meetingHref}>
            <CalendarDays size={22} aria-hidden="true" />
            Schedule a Meeting
          </a>
          <Link className="button secondary" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
