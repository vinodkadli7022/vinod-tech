import Image from "next/image";
import Link from "next/link";
import { CONTACT_LINKS, PROFILE, VOICE_KHATA } from "@/lib/content";
import ProjectVisual from "@/components/ProjectVisual";

export default function Hero() {
  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role">{PROFILE.role}</p>
        <h1 id="hero-title">AI systems.<br /><span>Web products.</span></h1>
        <p className="hero-intro">{PROFILE.intro}</p>
        <div className="actions hero-actions">
          <a className="button button-primary" href="#work">Explore projects</a>
          <a className="button" href={CONTACT_LINKS.resume}>View résumé</a>
        </div>
        <div className="hero-signature">
          <Image
            src="/vinod-avatar.webp"
            alt=""
            width={48}
            height={48}
            className="signature-photo"
          />
          <div>
            <p>{PROFILE.firstName} {PROFILE.lastName}</p>
            <p>{PROFILE.location}</p>
          </div>
        </div>
      </div>
      <figure className="spotlight">
        <ProjectVisual visual={VOICE_KHATA.visual} large />
        <figcaption className="spotlight-caption">
          <div>
            <p className="eyebrow">Voice-first bookkeeping</p>
            <h2>{VOICE_KHATA.title}</h2>
          </div>
          <Link className="button button-small button-primary" href={`/work/${VOICE_KHATA.slug}`} aria-label="Read the Voice Khata case study">
            Case study
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
