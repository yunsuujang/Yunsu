import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { Github, Mail } from "@/components/Icons";
import { education, experience, siteConfig, skillGroups } from "@/data/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name}, focused on urban sustainability, spatial analysis, and engineering.`,
};

export default function ResumePage() {
  return (
    <main id="main-content" className="resume-page section-shell">
      <div className="container resume-toolbar">
        <Link className="back-link" href="/">← Back to portfolio</Link>
        <PrintButton />
      </div>

      <article className="container resume-sheet">
        <header className="resume-header">
          <div>
            <p className="eyebrow">Resume</p>
            <h1>{siteConfig.name}</h1>
            <p className="resume-title">{siteConfig.title}</p>
          </div>
          <div className="resume-contact">
            <span>{siteConfig.location}</span>
            <a href={`mailto:${siteConfig.email}`}><Mail /> {siteConfig.email}</a>
            <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github /> github.com/yunsuujang</a>
          </div>
        </header>

        <section className="resume-summary">
          <h2>Profile</h2>
          <p>{siteConfig.about}</p>
        </section>

        <div className="resume-columns">
          <div>
            <section className="resume-section">
              <h2>Experience</h2>
              {experience.map((item) => (
                <article className="resume-item" key={`${item.period}-${item.title}`}>
                  <div className="resume-item-heading">
                    <h3>{item.title}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="timeline-org">{item.organization}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </section>

            <section className="resume-section">
              <h2>Selected projects</h2>
              <article className="resume-item">
                <div className="resume-item-heading"><h3>Zaanstad Green Infrastructure</h3><span>2026</span></div>
                <p>GIS-based vulnerability mapping, health-oriented site assessment, stakeholder research, and green-corridor network design.</p>
              </article>
              <article className="resume-item">
                <div className="resume-item-heading"><h3>Structural Greenhouse Design</h3><span>2026</span></div>
                <p>SAP2000 structural model evaluating timber members, cable action, foundation response, and governing load effects.</p>
              </article>
            </section>
          </div>

          <aside>
            <section className="resume-section">
              <h2>Education</h2>
              {education.map((item) => (
                <article className="resume-item" key={`${item.period}-${item.title}`}>
                  <div className="resume-item-heading">
                    <h3>{item.title}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="timeline-org">{item.organization}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </section>

            <section className="resume-section">
              <h2>Skills</h2>
              {skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.skills.join(" · ")}</p>
                </div>
              ))}
            </section>
          </aside>
        </div>
      </article>
    </main>
  );
}
