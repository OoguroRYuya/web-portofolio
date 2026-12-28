import Chip from "@/components/Chip";
import Figure from "@/components/Figure";
import GithubActivity from "@/components/GithubActivity";
import PacketPath from "@/components/PacketPath";
import SectionLabel from "@/components/SectionLabel";
import SpecBlock from "@/components/SpecBlock";
import TestTable from "@/components/TestTable";
import { aclConfig, aclTests, archive, caseStudies, moreProjects, natConfig, speedup, splitCode, warnet } from "@/data/portfolio";

export const metadata = {
  title: "Projects",
  description: "Network, security and backend projects by Hafizh Fenaldi, with reports, simulation files and code.",
};

function Links({ links }) {
  if (links.length === 0) return null;
  return (
    <div className="actions">
      {links.map((link) => (
        <a key={link.href} href={link.href} download={link.download} className="btn">{link.label}</a>
      ))}
    </div>
  );
}

function SpeedupTable() {
  return (
    <table className="table">
      <caption>Mean of three runs, both nodes on one physical host</caption>
      <thead>
        <tr>
          <th scope="col">Samples</th>
          <th scope="col">One node</th>
          <th scope="col">Two nodes</th>
          <th scope="col">Speedup</th>
        </tr>
      </thead>
      <tbody>
        {speedup.map((row) => (
          <tr key={row.samples}>
            <th scope="row">{row.samples}</th>
            <td className="mono">{row.one}</td>
            <td className="mono">{row.two}</td>
            <td><Chip tone="cool">{row.speedup}</Chip></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// The config or code behind a result, next to the numbers it produced.
const evidence = {
  "coworking-network": (
    <div className="proof">
      <div className="proof__config">
        <SpecBlock title="Core switch, ACL 110: blocks the staff VLAN" lines={aclConfig} mark={1} />
        <SpecBlock title="Main router, NAT: opens the way to the ISP" lines={natConfig} mark={2} />
      </div>
      <TestTable caption="All eight tests in the report" tests={aclTests} />
    </div>
  ),
  "hpc-dashboard": (
    <div className="proof">
      <SpecBlock title="backend/montecarlo.py" lines={splitCode} mark={5} tone="cool" />
      <SpeedupTable />
    </div>
  ),
};

export default function Projects() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="display-s">Projects, with their evidence</h1>
          <p className="lead">Topologies, configs, test tables and code for four of them, then the rest.</p>
        </div>
      </section>

      {caseStudies.map((project, i) => (
        <article key={project.slug} id={project.slug} className={`case case--${project.slug}`}>
          <div className="container">
            <div className="case__head">
              <div>
                <SectionLabel n={i + 1}>{project.label}</SectionLabel>
                <h2>{project.title}</h2>
                <p className="lead">{project.summary}</p>
              </div>
              <div className="case__meta">
                <Chip tone={project.tone}>{project.result}</Chip>
                <p className="mono muted">{project.context}</p>
              </div>
            </div>
            {project.image ? <Figure n={i + 1} image={project.image} priority={i === 0} /> : <PacketPath n={i + 1} />}
            {evidence[project.slug]}
            <div className="case__foot">
              <dl className="facts">
                {project.facts.map(([term, value]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="muted">{project.note}</p>
              <Links links={project.links} />
            </div>
          </div>
        </article>
      ))}

      <section className="band grid-paper" id="more-work">
        <div className="container">
          <div className="head">
            <SectionLabel n={5}>More work</SectionLabel>
            <h2>Other projects</h2>
          </div>
          <div className="more">
            <div className="more__lead">
              <Figure n={5} image={warnet.image} sizes="(min-width: 60rem) 40vw, 100vw" />
              <h3>{warnet.title}</h3>
              <p>{warnet.desc}</p>
              <Links links={warnet.links} />
            </div>
            <ul className="work">
              {moreProjects.map((project) => (
                <li key={project.title}>
                  <h3><a href={project.href}>{project.title}</a></h3>
                  <p>{project.desc}</p>
                  <p className="mono muted">{project.stack}</p>
                </li>
              ))}
            </ul>
          </div>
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

      <section className="section section--last" data-reveal="">
        <div className="container">
          <div className="head">
            <SectionLabel n={6}>GitHub activity</SectionLabel>
            <h2>A year of commits</h2>
          </div>
          <GithubActivity />
        </div>
      </section>
    </>
  );
}
