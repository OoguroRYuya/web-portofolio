import Image from "next/image";
import GithubActivity from "@/components/GithubActivity";
import { archive, caseStudies, moreProjects } from "@/data/portfolio";

export const metadata = {
  title: "Projects",
  description: "Network, security and backend projects by Hafizh Fenaldi, with reports, simulation files and code.",
};

function CaseLinks({ links }) {
  if (links.length === 0) return null;
  return (
    <div className="actions">
      {links.map((link) => (
        <a key={link.href} href={link.href} download={link.download} className="btn">
          {link.label}
        </a>
      ))}
    </div>
  );
}

function CaseBody({ project }) {
  if (project.steps) {
    return (
      <ol className="steps">
        {project.steps.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p className="muted">{text}</p>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="case__body">
      <figure className="shot">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(min-width: 60rem) 60vw, 100vw"
        />
      </figure>
      <dl className="facts">
        {project.facts.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display-s">Projects, with their evidence</h1>
          <p className="lead">Four opened in full, then the rest as a list.</p>
        </div>
      </section>

      {caseStudies.map((project) => (
        <article key={project.slug} id={project.slug} className={`case case--${project.slug}`}>
          <div className="container">
            <div className="case__head">
              <div>
                <h2>{project.title}</h2>
                <p className="lead">{project.summary}</p>
                <p className="muted">{project.context}</p>
              </div>
              <p className="case__result measured">{project.result}</p>
            </div>
            <CaseBody project={project} />
            <CaseLinks links={project.links} />
          </div>
        </article>
      ))}

      <section className="band">
        <div className="container">
          <div className="head">
            <h2>More work</h2>
          </div>
          <ul className="work">
            {moreProjects.map((project) => (
              <li key={project.title}>
                <h3><a href={project.href}>{project.title}</a></h3>
                <p>{project.desc}</p>
                <p className="muted">
                  {project.stack}
                  {project.extra && (
                    <>
                      <br />
                      <a href={project.extra.href} download>{project.extra.label}</a>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <details className="archive">
            <summary>Earlier projects ({archive.length})</summary>
            <ul>
              {archive.map((project) => (
                <li key={project.title}>
                  <a href={project.href}>{project.title}</a>
                  <span className="muted">{project.desc}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <section className="section section--last">
        <div className="container">
          <div className="head">
            <h2>A year on GitHub</h2>
          </div>
          <GithubActivity />
        </div>
      </section>
    </>
  );
}
