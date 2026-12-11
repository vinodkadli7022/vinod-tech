import { MORE_PROJECTS, INDUSTRIAL_PROJECT } from "@/lib/content";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectLinks from "@/components/ProjectLinks";

export default function Work() {
  return (
    <section className="section shell" id="work" aria-labelledby="work-title">
      <ProjectGallery />
      <section className="project-index" id="more-work" aria-labelledby="more-work-title">
        <h3 id="more-work-title">Project archive</h3>
        <div className="index-list">
          {MORE_PROJECTS.map((project) => (
            <article className="index-row" key={project.title}>
              <div>
                <p className="eyebrow">{project.category}</p>
                <h4>{project.title}</h4>
              </div>
              <div>
                <p>{project.description}</p>
                <p className="index-result">{project.result}</p>
                <p className="tool-line">{project.tools.join(" · ")}</p>
              </div>
              {(project.github || project.live) && (
                <div className="actions index-actions"><ProjectLinks project={project} /></div>
              )}
            </article>
          ))}
          <article className="index-row" id="now">
            <div>
              <p className="eyebrow">Multi-agent AI</p>
              <h4>{INDUSTRIAL_PROJECT.title}</h4>
            </div>
            <div>
              <p>{INDUSTRIAL_PROJECT.description}</p>
              <p className="index-result">{INDUSTRIAL_PROJECT.result}</p>
              <p className="tool-line">{INDUSTRIAL_PROJECT.tools.join(" · ")}</p>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}
