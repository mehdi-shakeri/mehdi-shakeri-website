import { CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import StudentGallery from "@/components/StudentGallery";
import { bookingEmbedUrl, studentBookingUrl, studentEmailHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Student | Mehdi Shakeri",
  description:
    "Classes, student projects, and awards, with meeting booking for students of Mehdi Shakeri.",
};

export default function StudentsPage() {
  const embedUrl = bookingEmbedUrl(studentBookingUrl);
  const steps = studentBookingUrl
    ? [
        ["Choose a time", "Pick any open time in the calendar."],
        ["Tell me the topic", "Write your course or project and your question."],
        ["Check your email", "Your confirmation is sent to you by email."],
      ]
    : [
        ["Open the email", "The button above starts an email for you."],
        ["Fill in the blanks", "Add your name, your topic, and three times."],
        ["Wait for my reply", "I will confirm one of your times by email."],
      ];

  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">STUDENT</p>
        <h1>For My Students</h1>
        <p className="projects-intro">
          Need help with a course, a project, or your academic plans? Book a
          time to talk with me.
        </p>
        <div className="actions">
          {embedUrl ? (
            <a className="button meeting" href="#calendar">
              <CalendarDays size={22} aria-hidden="true" />
              Choose a Time
            </a>
          ) : studentBookingUrl ? (
            <a
              className="button meeting"
              href={studentBookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays size={22} aria-hidden="true" />
              Choose a Time
            </a>
          ) : (
            <a className="button meeting" href={studentEmailHref}>
              <CalendarDays size={22} aria-hidden="true" />
              Request a Meeting by Email
            </a>
          )}
        </div>
      </section>

      {embedUrl && (
        <section className="container page-section" id="calendar">
          <iframe
            className="booking-calendar"
            src={embedUrl}
            title="Booking calendar"
          />
          <p className="section-text">
            Calendar not loading?{" "}
            <a
              className="text-link"
              href={studentBookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open it in a new tab ↗
            </a>
          </p>
        </section>
      )}

      <section className="container page-section">
        <h2 className="section-title">How to Book a Meeting</h2>
        <ol className="card-grid booking-steps">
          {steps.map(([title, text], index) => (
            <li className="about-card" key={title}>
              <h3>
                {index + 1}. {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <StudentGallery
        title="Classes"
        text="Moments from our classes and laboratory sessions."
        folder="classes"
        examples={["01-robotics-class", "02-lab-session", "03-workshop"]}
      />
      <StudentGallery
        title="Student Projects"
        text="Robots and prototypes designed and built by my students."
        folder="projects"
        examples={["01-project-name", "02-project-name", "03-project-name"]}
      />
      <StudentGallery
        title="Student Awards"
        text="My students have achieved top-ranking positions at provincial and national competitions."
        folder="awards"
        examples={["01-award-name", "02-award-name", "03-award-name"]}
      />
    </main>
  );
}
