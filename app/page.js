import Image from "next/image";
import Link from "next/link";
import Chip from "@/components/Chip";
import Figure from "@/components/Figure";
import SectionLabel from "@/components/SectionLabel";
import SpecBlock from "@/components/SpecBlock";
import Terminal from "@/components/Terminal";
import TestTable from "@/components/TestTable";
import Trail from "@/components/Trail";
import { aclConfig, aclTests, caseStudies, experience, neuroRoutes, profile } from "@/data/portfolio";

const [lead, ...rest] = caseStudies;

export default function Home() {
  return (
    <>
      <section className="hero grid-paper">
        <div className="container hero__row">
          <div>
            <h1>Hafizh Fenaldi</h1>
            <p className="lead">
              I build and test secure networks. Informatics student at Universitas Padjadjaran, with the full CCNA course track.
            </p>
            <div className="actions">
              <a href={profile.cv} className="btn btn--primary">Download CV</a>
              <Link href="/contact" className="btn">Contact me</Link>
            </div>
          </div>
          <Terminal />
        </div>
      </section>

      <section className="section section--first">
        <div className="container">
          <div className="head">
            <SectionLabel n={1}>Projects</SectionLabel>
            <h2>Built, then tested</h2>
          </div>
          <article className="lead-project">
            <Figure n={1} image={lead.image} />
            <div className="lead-project__text">
              <Chip tone={lead.tone}>{lead.result}</Chip>
              <h3><Link href={`/projects#${lead.slug}`}>{lead.title}</Link></h3>
              <p>{lead.summary}</p>
              <p className="mono muted">{lead.stack}</p>
            </div>
          </article>
          <ul className="rows">
            {rest.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects#${project.slug}`} className="row">
                  <span className="row__text">
                    <span className="row__title">{project.title}</span>
                    <span className="mono muted">{project.stack}</span>
                  </span>
                  {project.image && (
                    <Image src={project.image.src} alt="" width={project.image.width} height={project.image.height} sizes="200px" className="row__thumb" />
                  )}
                  <span className="row__result"><Chip tone={project.tone}>{project.result}</Chip></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" data-reveal="">
        <div className="container">
          <div className="head">
            <SectionLabel n={2}>Test result</SectionLabel>
            <h2>Coworking devices cannot reach staff</h2>
            <p className="lead">One line on the core switch blocks them. The tests show that everything else still works.</p>
          </div>
          <div className="proof">
            <div className="proof__config">
              <SpecBlock title="Core switch, ACL 110" lines={aclConfig} mark={1} />
              <p className="muted">VLAN 30 is coworking, VLAN 20 is staff. Simulated in Packet Tracer by a team of three.</p>
              <a href={lead.links[0].href}>Read the full report</a>
            </div>
            <TestTable caption="Five of the eight tests in the report" tests={aclTests.filter((row) => row.home)} />
          </div>
        </div>
      </section>

      <section className="section section--last" data-reveal="">
        <div className="container">
          <div className="head">
            <SectionLabel n={3}>Experience</SectionLabel>
            <h2>Teaching and internship</h2>
          </div>
          <div className="proof">
            <div className="proof__config">
              <SpecBlock title="NeuroAI, 6 of the 14 routes I added" lines={neuroRoutes} />
              <p className="muted">They connect the previous team’s machine learning modules to the web app.</p>
              <Link href="/about">All experience and certificates</Link>
            </div>
            <Trail items={experience} marks={false} />
          </div>
        </div>
      </section>
    </>
  );
}
