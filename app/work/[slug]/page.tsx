import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectLinks from "@/components/ProjectLinks";
import ProjectVisual from "@/components/ProjectVisual";
import { FEATURED_PROJECTS } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  const { title, description, visual } = project;
  const image = visual.kind === "image" ? visual.source : visual.kind === "dubloop" ? "/projects/dubloop-studio.webp" : undefined;
  const url = `/work/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: image ? [image] : undefined },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: image ? [image] : undefined },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main id="main" tabIndex={-1} className="shell case-study">
      <Link href="/#work" className="text-link">Back to work</Link>
      <div className="case-header">
        <div>
          <p className="eyebrow project-category">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-lead">{project.description}</p>
        </div>
        {(project.github || project.live) && (
          <div className="actions"><ProjectLinks project={project} /></div>
        )}
      </div>
      <figure className="case-cover">
        <ProjectVisual visual={project.visual} large />
        {project.visual.kind === "voice" && <figcaption>Voice Khata app designs with sample shop data</figcaption>}
        {project.visual.kind === "dubloop" && <figcaption>DubLoop Play and Studio screenshots from the repository’s offline demo.</figcaption>}
        {project.visual.kind === "image" && project.visual.caption && <figcaption>{project.visual.caption}</figcaption>}
      </figure>
      <div className="case-content">
        <aside className="case-facts" aria-label="Project facts">
          <p className="eyebrow">Project type</p>
          <p>{project.role}</p>
          <p className="eyebrow">Tools</p>
          <ul className="chips">
            {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
        </aside>
        <div className="case-narrative">
          <section>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <h2>How it works</h2>
            <ol>
              {project.approach.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
          </section>
        </div>
      </div>
    </main>
  );
}
