import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight, ArrowUpRight, Github, Mail } from "@/components/Icons";
import { projects } from "@/data/projects";
import { education, experience, profileStats, siteConfig, skillGroups } from "@/data/site";

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero section-shell">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteConfig.heroEyebrow}</p>
            <h1>{siteConfig.heroTitle}</h1>
            <p className="hero-description">{siteConfig.heroDescription}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="#work">View selected work <ArrowRight /></Link>
              <Link className="button button-secondary" href="/resume">View resume <ArrowUpRight /></Link>
            </div>
            <div className="hero-links" aria-label="Contact links">
              <a href={`mailto:${siteConfig.email}`}><Mail /> {siteConfig.email}</a>
              <a href={siteConfig.github} target="_blank" rel="noreferrer"><Github /> GitHub</a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Profile highlights">
            <div className="visual-grid" aria-hidden="true" />
            <div className="orbit orbit-one" aria-hidden="true" />
            <div className="orbit orbit-two" aria-hidden="true" />
            <div className="hero-monogram" aria-hidden="true">{siteConfig.initials}</div>
            <div className="visual-label visual-label-one">GIS</div>
            <div className="visual-label visual-label-two">Urban health</div>
            <div className="visual-label visual-label-three">Engineering</div>
            <div className="visual-caption">
              <span>Based in</span>
              <strong>{siteConfig.location}</strong>
            </div>
          </div>
        </div>

        <div className="container hero-stats">
          {profileStats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="section-shell work-section">
        <div className="container">
          <SectionHeading
            eyebrow="Selected work"
            title="Research and design grounded in metropolitan evidence."
            description="Each case study connects analytical methods with a practical planning or engineering decision."
          />
          <div className="project-grid">
            <ProjectCard project={projects[0]} featured />
            <div className="project-stack">
              <ProjectCard project={projects[1]} />
              <ProjectCard project={projects[2]} />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell about-section">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">About</p>
            <h2>Engineering logic, urban perspective, implementation focus.</h2>
          </div>
          <div className="about-copy">
            <p>{siteConfig.about}</p>
            <blockquote>
              “The objective is not only to produce a strong map or model, but to make the assumptions, trade-offs, and next decisions clear.”
            </blockquote>
          </div>
        </div>
      </section>

      <section id="skills" className="section-shell skills-section">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="A cross-disciplinary toolkit."
            description="Technical analysis is combined with field knowledge, stakeholder input, and clear communication."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell timeline-section">
        <div className="container timeline-grid">
          <div>
            <p className="eyebrow">Education</p>
            <div className="timeline-list">
              {education.map((item) => (
                <article className="timeline-item" key={`${item.period}-${item.title}`}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="timeline-org">{item.organization}</p>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Experience</p>
            <div className="timeline-list">
              {experience.map((item) => (
                <article className="timeline-item" key={`${item.period}-${item.title}`}>
                  <span>{item.period}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="timeline-org">{item.organization}</p>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <Link className="text-link timeline-link" href="/resume">Open full resume <ArrowUpRight /></Link>
          </div>
        </div>
      </section>

      <section id="contact" className="section-shell contact-section">
        <div className="container contact-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s discuss urban systems, spatial analysis, or sustainable transformation.</h2>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={`mailto:${siteConfig.email}`}>Send an email <Mail /></a>
            <a className="button button-ghost-light" href={siteConfig.github} target="_blank" rel="noreferrer">View GitHub <Github /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
