import Link from "next/link";
import Terminal from "@/components/Terminal";
import Trail from "@/components/Trail";
import { aclConfig, aclTests, caseStudies, experience, profile, speedup } from "@/data/portfolio";

export default function Home() {
  const coworking = caseStudies.find((p) => p.slug === "coworking-network");

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__top">
            <div>
              <h1 className="display-s">Hafizh Fenaldi builds and tests secure networks</h1>
              <p className="lead">Informatics student at Universitas Padjadjaran, with the full CCNA course track.</p>
            </div>
            <div className="actions">
              <a href={profile.cv} className="btn btn--primary">Download CV</a>
              <Link href="/contact" className="btn">Contact me</Link>
            </div>
          </div>
          <ul className="index">
            {caseStudies.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects#${project.slug}`} className="index__row">
                  <span className="index__title">{project.title}</span>
                  <span className="index__stack">{project.stack}</span>
                  <span className="index__result measured">{project.result}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <h2>Coworking devices cannot reach staff</h2>
            <p className="lead">The rule that blocks them, and the tests that prove it.</p>
          </div>
          <div className="panels panels--record">
            <div className="panel panel--deep">
              <h3>Rule on the core switch</h3>
              <pre className="code" tabIndex={0}><code>{aclConfig.join("\n")}</code></pre>
              <p className="muted">VLAN 30 is coworking, VLAN 20 is staff. Simulated in Packet Tracer by a team of three.</p>
              <a href={coworking.links[0].href}>Read the full report</a>
            </div>
            <div className="panel">
              <table className="table">
                <caption>Five of the eight tests in the report</caption>
                <thead>
                  <tr><th scope="col">Test</th><th scope="col">Result</th></tr>
                </thead>
                <tbody>
                  {aclTests.map((row) => (
                    <tr key={row.test} className={row.blocked ? "row--minus" : undefined}>
                      <th scope="row">{row.test}</th>
                      <td className="measured">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container reading-grid">
          <div>
            <p className="reading">1.84×</p>
            <h2>Faster on two nodes</h2>
            <p className="lead">My Flask backend splits a job across a Docker cluster and times it.</p>
            <Link href="/projects#hpc-dashboard" className="btn">See how it works</Link>
          </div>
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
                  <td className="measured">{row.one}</td>
                  <td className="measured">{row.two}</td>
                  <td className="measured">{row.speedup}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container split-head">
          <div className="head">
            <h2>Teaching and internship</h2>
            <p className="lead">Two roles at my university in 2026.</p>
            <Link href="/about">All experience and certificates</Link>
          </div>
          <Trail items={experience} />
        </div>
      </section>

      <section className="section section--last">
        <div className="container">
          <div className="head">
            <h2>Or ask the terminal</h2>
          </div>
          <Terminal />
        </div>
      </section>
    </>
  );
}
