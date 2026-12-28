"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProjectCard, { type ProjectWithImage } from "@/components/ProjectCard";
import { projectFilters } from "@/lib/projects";

/** Project grid filtered by the address, e.g. /projects?category=robotics */
export default function ProjectBrowser({
  projects,
}: {
  projects: ProjectWithImage[];
}) {
  const category = useSearchParams().get("category");
  const active = projectFilters.find((filter) => filter.slug === category);
  const shown = active
    ? projects.filter((project) => project.filters.includes(active.slug))
    : projects;

  return (
    <>
      <nav className="container project-filters" aria-label="Filter projects">
        <Link
          href="/projects"
          scroll={false}
          aria-current={active ? undefined : "true"}
        >
          All
        </Link>
        {projectFilters.map((filter) => (
          <Link
            key={filter.slug}
            href={`/projects?category=${filter.slug}`}
            scroll={false}
            aria-current={active === filter ? "true" : undefined}
          >
            {filter.label}
          </Link>
        ))}
        <span role="status">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </span>
      </nav>

      <section className="container projects-grid">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </section>
    </>
  );
}
