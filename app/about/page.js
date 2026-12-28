import Image from "next/image";
import Trail from "@/components/Trail";
import { certificates, education, experience, leadership, profile, skills } from "@/data/portfolio";

export const metadata = {
  title: "About",
  description: "Experience, education, skills and certificates of Muhammad Hafizh Fenaldi.",
};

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
          <figure className="portrait" data-slot="portrait">
            <Image src="/profile.jpg" alt="Muhammad Hafizh Fenaldi" width={576} height={1024} priority sizes="(min-width: 60rem) 320px, 60vw" />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container split-head">
          <div className="head"><h2>Experience</h2></div>
          <Trail items={experience} />
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="head"><h2>What I work with</h2></div>
          <dl className="skills">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head">
            <h2>Courses and certificates</h2>
            <p className="lead">The CCNA entries are Networking Academy courses, each with its certificate.</p>
          </div>
          <table className="table table--certs">
            <thead>
              <tr><th scope="col">Certificate</th><th scope="col">Issued by</th><th scope="col">Date</th></tr>
            </thead>
            <tbody>
              {certificates.map((cert) => (
                <tr key={cert.title}>
                  <th scope="row"><a href={cert.href}>{cert.title}</a></th>
                  <td>{cert.issuer}</td>
                  <td className="measured">{cert.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="container split-head">
          <div className="head"><h2>Leading student teams</h2></div>
          <Trail items={leadership} />
        </div>
      </section>

      <section className="section section--last">
        <div className="container split-head">
          <div className="head"><h2>Education</h2></div>
          <Trail items={education} />
        </div>
      </section>
    </>
  );
}
