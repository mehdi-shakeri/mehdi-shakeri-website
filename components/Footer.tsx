import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="container footer-container">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>
            Robotics · Artificial Intelligence · Haptics · Dynamics &amp; Control
          </p>
          <p>{site.location}</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/projects">Projects</Link>
          <Link href="/publications">Publications</Link>
          <Link href="/cv">CV</Link>
          <Link href="/students">Student</Link>
          <Link href="/join">Work With Me</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {site.scholar && (
            <a href={site.scholar} target="_blank" rel="noreferrer">
              Google Scholar
            </a>
          )}
        </nav>
      </div>

      <p className="container footer-copyright">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
