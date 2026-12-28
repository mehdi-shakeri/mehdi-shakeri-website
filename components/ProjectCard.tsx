import Link from "next/link";
import Photo from "@/components/Photo";
import type { Project } from "@/lib/projects";

export type ProjectWithImage = Project & { src: string | null };

export default function ProjectCard({ project }: { project: ProjectWithImage }) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="project-card">
      <div className="project-image">
        <Photo
          src={project.src}
          alt={project.title}
          file={`projects/${project.image ?? project.slug}`}
          contain={project.imageContain}
        />
      </div>

      <div className="project-meta">
        <div className="project-category-row">
          <span className="project-category">{project.category}</span>
          {project.featured && (
            <span className="project-featured">FEATURED</span>
          )}
        </div>
      </div>

      <h2>
        <Link href={href}>{project.title}</Link>
      </h2>

      <p className="project-description">{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span className="project-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className="project-outcomes">
        {project.outcomes.map((outcome) => (
          <p key={outcome}>
            <span>↳</span> {outcome}
          </p>
        ))}
      </div>

      <Link
        className="project-view-link"
        href={href}
        aria-label={`View project: ${project.title}`}
      >
        View Project <span>→</span>
      </Link>
    </article>
  );
}
