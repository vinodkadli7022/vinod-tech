import Link from "next/link";
import { PROFILE } from "@/lib/content";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
];

export default function Nav() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">VK</span>
          <span>{PROFILE.firstName} {PROFILE.lastName}</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map(({ label, href }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
        <Link className="button button-small nav-contact" href="/#contact">Get in touch</Link>
      </div>
    </header>
  );
}
