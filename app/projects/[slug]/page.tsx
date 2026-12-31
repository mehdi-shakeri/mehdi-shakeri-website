import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import ProjectCard from "@/components/ProjectCard";
import { findImage } from "@/lib/images";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Every page is built ahead of time; unknown addresses return a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects
    .filter((project) => project.slug !== "crawlbot") // has its own page
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Mehdi Shakeri`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const image = project.image ?? project.slug;
  const gallery = [1, 2, 3].map((number) => `${image}-${number}`);
  const facts = [
    ["Period", project.period],
    ["Location", project.location],
    ["Role", project.role],
    ["Context", project.context],
  ].filter(([, value]) => value);
  const related = projects
    .filter(
      (item) =>
        item.slug !== project.slug &&
        item.filters.some((filter) => project.filters.includes(filter)),
    )
    .slice(0, 2);

  return (
    <main className="project-detail-page">
      <section className="container project-detail-hero">
        <Link href="/projects" className="back-to-projects">
          ← Back to Projects
        </Link>
        <p className="project-detail-category">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="project-detail-intro">{project.description}</p>
        <div className="project-detail-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section className="container project-detail-image">
        <Photo
          src={findImage("projects", image)}
          alt={project.title}
          file={`projects/${image}`}
        />
      </section>

      <section
        className={`container project-overview-panel${facts.length && project.contributions.length ? "" : " project-overview-single"}`}
      >
        {facts.length > 0 && (
          <div className="project-overview-info">
            {facts.map(([label, value]) => (
              <div className="project-overview-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        )}
        {project.contributions.length > 0 && (
          <div className="project-contributions">
            <p className="project-section-label">MY CONTRIBUTIONS</p>
            <h2>Engineering Contributions</h2>
            <ul>
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <div className="container">
        <div className="project-detail-main project-detail-wide">
          <section>
            <p className="project-section-label">OVERVIEW</p>
            <h2>Project Overview</h2>
            {project.overview.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>

          {project.highlights && (
            <section>
              <p className="project-section-label">SYSTEM</p>
              <h2>Main Parts</h2>
              <div className="architecture-grid">
                {project.highlights.map((item, index) => (
                  <div className="architecture-item" key={item.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <p className="project-section-label">RESULTS</p>
            <h2>Outcomes</h2>
            <ul className="project-capabilities">
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="container page-section">
        <p className="project-section-label">GALLERY</p>
        <h2 className="section-title">Project Gallery</h2>
        <div className="project-gallery">
          {gallery.map((name, index) => (
            <div className="project-image" key={name}>
              <Photo
                src={findImage("projects", name)}
                alt={`${project.title}, photo ${index + 1}`}
                file={`projects/${name}`}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="container page-section">
        <p className="project-section-label">MORE WORK</p>
        <h2 className="section-title">Related Projects</h2>
        <div className="projects-grid">
          {related.map((item) => (
            <ProjectCard
              key={item.slug}
              project={{
                ...item,
                src: findImage("projects", item.image ?? item.slug),
              }}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
