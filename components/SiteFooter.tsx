import Link from "next/link";
import { Github, Mail } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">{siteConfig.initials}</span>
            <span className="brand-copy">
              <strong>{siteConfig.name}</strong>
              <span>{siteConfig.location}</span>
            </span>
          </div>
          <p className="footer-note">Urban sustainability, spatial analysis, and engineering.</p>
        </div>

        <div className="footer-links">
          <Link href="/#work">Selected work</Link>
          <Link href="/resume">Resume</Link>
          <a href={`mailto:${siteConfig.email}`}><Mail /> Email</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>Built with Next.js · Deployed on Vercel</span>
      </div>
    </footer>
  );
}
