import Link from "next/link";
import { CONTACT_LINKS, PROFILE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer shell" id="contact">
      <div className="contact-panel">
        <h2>Let’s talk<span className="accent">.</span></h2>
        <p>Reach out about engineering roles, project ideas, or anything you’d like to build together.</p>
        <div className="actions">
          <a className="button button-primary" href={`mailto:${CONTACT_LINKS.email}`}>Email me</a>
          <a className="button" href={CONTACT_LINKS.linkedin}>LinkedIn</a>
          <a className="button" href={CONTACT_LINKS.github}>GitHub</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{PROFILE.firstName} {PROFILE.lastName} <span aria-hidden="true">·</span> {PROFILE.location}</p>
        <Link className="text-link" href="/#main">Back to top</Link>
      </div>
    </footer>
  );
}
