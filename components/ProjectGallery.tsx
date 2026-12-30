"use client";

import { useState } from "react";
import Link from "next/link";
import { DUBLOOP, FEATURED_PROJECTS, type FeaturedProject } from "@/lib/content";
import ProjectLinks from "@/components/ProjectLinks";
import ProjectVisual from "@/components/ProjectVisual";

const filters = ["All projects", "AI & data", "Web & systems", "Games & graphics"] as const;
type Filter = (typeof filters)[number];
const galleryProjects = FEATURED_PROJECTS.filter((project) => project.slug !== DUBLOOP.slug);

function ProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="project-card">
      <ProjectVisual visual={project.visual} />
      <div className="project-copy">
        <p className="eyebrow project-category">{project.category}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.title}</Link></h3>
        <p className="project-description">{project.description}</p>
        <p className="project-result">{project.result}</p>
        <div className="actions project-actions">
          <Link
            href={`/work/${project.slug}`}
            className="button button-small"
            aria-label={`Read the ${project.title} case study`}
          >
            Case study
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All projects");
  const projects = galleryProjects.filter((project) =>
    filter === "All projects" || project.discipline === filter
  );

  return (
    <>
      <div className="section-heading">
        <h2 id="work-title">Selected projects</h2>
        <div className="filters" role="group" aria-label="Filter case studies">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              aria-controls="project-gallery"
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{projects.length} case studies shown</p>
      <div className="featured-grid" id="project-gallery">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
    </>
  );
}
