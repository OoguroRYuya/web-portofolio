import Link from "next/link";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="site-footer__name">{profile.name}</p>
        <div className="site-footer__row">
          <nav aria-label="Footer" className="site-footer__links">
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
          </nav>
          <p className="muted">
            © {new Date().getFullYear()}, {profile.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
