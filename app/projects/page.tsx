import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectBrowser from "@/components/ProjectBrowser";
import ProjectCard from "@/components/ProjectCard";
import { findImage } from "@/lib/images";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects | Mehdi Shakeri",
  description:
    "Research and engineering projects in robotics, AI, haptics, control, and medical and product design.",
};

export default function ProjectsPage() {
  const items = projects.map((project) => ({
    ...project,
    src: findImage("projects", project.image ?? project.slug),
  }));

  return (
    <main className="projects-page">
      <section className="container projects-hero">
        <p className="projects-eyebrow">PROJECTS</p>

        <h1>Research & Engineering Projects</h1>

        <p className="projects-intro">
          Selected projects across robotics, artificial intelligence, haptics,
          dynamics, control, and intelligent engineering systems.
        </p>
      </section>

      {/* The fallback keeps every project in the page HTML for search engines. */}
      <Suspense
        fallback={
          <section className="container projects-grid">
            {items.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </section>
        }
      >
        <ProjectBrowser projects={items} />
      </Suspense>
    </main>
  );
}
