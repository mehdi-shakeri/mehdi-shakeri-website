import type { Metadata } from "next";
import Photo from "@/components/Photo";
import { events } from "@/lib/cv";
import { findImage } from "@/lib/images";

export const metadata: Metadata = {
  title: "Conferences & Events | Mehdi Shakeri",
  description: "Conferences, competitions, and entrepreneurship events.",
};

export default function EventsPage() {
  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">CONFERENCES & EVENTS</p>
        <h1>Conferences & Events</h1>
        <p className="projects-intro">
          Conference papers, competitions, and entrepreneurship programs.
        </p>
      </section>

      <section className="container page-section events-grid">
        {events.map((event) => (
          <article className="project-card" key={event.image}>
            <div className="project-image">
              <Photo
                src={findImage("events", event.image)}
                alt={event.title}
                file={`events/${event.image}`}
              />
            </div>
            <div className="project-meta">
              <span className="project-category">
                {event.type.toUpperCase()} • {event.year}
              </span>
            </div>
            <h2>{event.title}</h2>
            <p className="project-description">{event.text}</p>
            <p className="event-place">{event.place}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
