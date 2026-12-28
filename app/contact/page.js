import SectionLabel from "@/components/SectionLabel";
import { profile } from "@/data/portfolio";

export const metadata = {
  title: "Contact",
  description: "Email, LinkedIn and GitHub of Hafizh Fenaldi.",
};

const channels = [
  { name: "LinkedIn", href: profile.linkedin, text: "muhammad-hafizh-fenaldi" },
  { name: "GitHub", href: profile.github, text: "OoguroRYuya" },
  { name: "CV", href: profile.cv, text: "One page, PDF" },
];

export default function Contact() {
  return (
    <section className="contact grid-paper">
      <div className="container">
        <SectionLabel n={1}>Contact</SectionLabel>
        <h1 className="display-s">Write to me directly</h1>
        <p className="lead">I am open to network, security and backend roles.</p>
        <p className="status mono">available for internship — 2027</p>
        <a href={`mailto:${profile.email}`} className="contact__email">{profile.email}</a>
        <dl className="channels">
          {channels.map((channel) => (
            <div key={channel.name}>
              <dt>{channel.name}</dt>
              <dd><a href={channel.href}>{channel.text}</a></dd>
            </div>
          ))}
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
