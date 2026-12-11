import { CONTACT_LINKS, EXPERIENCE, HONORS, PROFILE, STACK } from "@/lib/content";

export default function Experience() {
  return (
    <div className="shell">
      <section className="section about" id="about" aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About me<span className="accent">.</span></h2>
          <p className="about-bio">{PROFILE.bio}</p>
        </div>
        <div id="stack" className="stack">
          <h3>Tools I work with</h3>
          <dl>
            {STACK.map(({ label, items }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section" id="experience" aria-labelledby="experience-title">
        <div className="section-heading">
          <h2 id="experience-title">Experience<span className="accent">.</span></h2>
          <a className="text-link" href={CONTACT_LINKS.resume}>View résumé</a>
        </div>
        <ol className="timeline">
          {EXPERIENCE.map(({ years, role, company, description }) => (
            <li key={role}>
              <p className="eyebrow timeline-years">{years}</p>
              <div>
                <h3>{role}</h3>
                <p className="timeline-company">{company}</p>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="honors" id="honors">
          <h3>Recognition</h3>
          <ul>
            {HONORS.map(({ award, event, description }) => (
              <li key={event}>
                <p className="eyebrow">{award}</p>
                <h4>{event}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
