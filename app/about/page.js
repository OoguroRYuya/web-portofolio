import Image from "next/image";
import Chip from "@/components/Chip";
import SectionLabel from "@/components/SectionLabel";
import Trail from "@/components/Trail";
import { certificates, education, experience, languages, leadership, otherSkills, profile, skills } from "@/data/portfolio";

export const metadata = {
  title: "About",
  description: "Experience, education, skills and certificates of Muhammad Hafizh Fenaldi.",
};

const years = [...new Set(certificates.map((cert) => cert.date.slice(-4)))];

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="container about-head">
          <div>
            <h1 className="display-s">Networks first, then what runs on them</h1>
            <p className="lead">
              I study informatics in Jatinangor. I design networks, attack them in a lab, and write the backends that sit behind them.
            </p>
            <a href={profile.cv} className="btn btn--primary">Download CV</a>
          </div>
          <figure className="fig portrait">
            <Image src="/profile.jpg" alt="Muhammad Hafizh Fenaldi in a white shirt and black tie" width={576} height={1024} priority sizes="(min-width: 60rem) 320px, 60vw" />
            <figcaption>FIG. 1 — Hafizh Fenaldi</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--first">
        <div className="container split-head">
          <div className="head">
            <SectionLabel n={1}>Experience</SectionLabel>
            <h2>Work at the university</h2>
          </div>
          <Trail items={experience} />
        </div>
      </section>

      <section className="band grid-paper">
        <div className="container">
          <div className="head">
            <SectionLabel n={2}>Skills</SectionLabel>
            <h2>What I can do, and where I did it</h2>
          </div>
          <table className="table table--stack">
            <thead>
              <tr><th scope="col">Skill</th><th scope="col">Proven in</th><th scope="col">Evidence</th></tr>
            </thead>
            <tbody>
              {skills.map((row) => (
                <tr key={row.skill}>
                  <th scope="row">{row.skill}</th>
                  <td><a href={row.href}>{row.proof}</a></td>
                  <td><Chip>{row.kind}</Chip></td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="also">
            <div><dt>Also used</dt><dd>{otherSkills}</dd></div>
            <div><dt>Languages</dt><dd>{languages}</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" data-reveal="">
        <div className="container split-head">
          <div className="head">
            <SectionLabel n={3}>Certificates</SectionLabel>
            <h2>Courses, each with its PDF</h2>
          </div>
          <div className="certs">
            {years.map((year) => (
              <div key={year} className="certs__year">
                <h3 className="mono">{year}</h3>
                <ul>
                  {certificates.filter((cert) => cert.date.endsWith(year)).map((cert) => (
                    <li key={cert.title}>
                      <a href={cert.href}>{cert.title}</a>
                      <span className="muted">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal="">
        <div className="container split-head">
          <div className="head">
            <SectionLabel n={4}>Leadership</SectionLabel>
            <h2>Leading student teams</h2>
          </div>
          <Trail items={leadership} />
        </div>
      </section>

      <section className="section section--last" data-reveal="">
        <div className="container split-head">
          <div className="head">
            <SectionLabel n={5}>Education</SectionLabel>
            <h2>Schools</h2>
          </div>
          <Trail items={education} />
        </div>
      </section>
    </>
  );
}
