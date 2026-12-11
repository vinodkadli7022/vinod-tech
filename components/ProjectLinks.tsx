import { type Project } from "@/lib/content";

export default function ProjectLinks({
  project,
}: {
  project: Pick<Project, "title" | "github" | "live">;
}) {
  return (
    <>
      {project.github && (
        <a className="text-link" href={project.github} aria-label={`${project.title} source code on GitHub`}>
          GitHub
        </a>
      )}
      {project.live && (
        <a className="text-link" href={project.live} aria-label={`${project.title} live demo`}>
          Live demo
        </a>
      )}
    </>
  );
}
