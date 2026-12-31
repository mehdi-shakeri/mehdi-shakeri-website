import type { Metadata } from "next";
import JoinForm from "@/components/JoinForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work With Me | Mehdi Shakeri",
  description: "Register and send your resume to Mehdi Shakeri.",
};

export default function JoinPage() {
  // Without the email key the form cannot deliver, so visitors get an email
  // link instead. While developing, the form is always shown.
  const formReady =
    Boolean(process.env.RESEND_API_KEY) ||
    process.env.NODE_ENV === "development";

  return (
    <main>
      <section className="container projects-hero">
        <p className="projects-eyebrow">WORK WITH ME</p>
        <h1>Send Me Your Resume</h1>
        <p className="projects-intro">
          Interested in working with me on robotics, AI, haptics, or control?
          Register here and attach your resume.
        </p>
        {!formReady && (
          <div className="actions">
            <a
              className="button"
              href={`mailto:${site.email}?subject=${encodeURIComponent("My resume")}`}
            >
              Email Your Resume
            </a>
          </div>
        )}
      </section>

      {formReady && (
        <section className="container page-section">
          <JoinForm />
        </section>
      )}
    </main>
  );
}
