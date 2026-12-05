
import { ShieldCheck, Search, FileSearch } from "lucide-react";

const areas = [
  {
    icon: Search,
    title: "Reconnaissance",
    description: "Learning how to map and understand authorised testing environments.",
  },
  {
    icon: ShieldCheck,
    title: "Web application security",
    description: "Studying common web vulnerabilities and secure application design.",
  },
  {
    icon: FileSearch,
    title: "Security assessments",
    description: "Documenting testing methodology, observations and remediation.",
  },
];

export default function Cybersecurity() {
  return (
    <main className="page-container content-page">
      <span className="eyebrow">CYBERSECURITY</span>
      <h1>Understand systems.<br />Help make them safer.</h1>
      <p>
        I'm developing practical cybersecurity skills through
        ethical hacking, authorised penetration testing exercises
        and security research.
      </p>

      <div className="expertise-grid">
        {areas.map((area) => {
          const Icon = area.icon;
          return (
            <article className="expertise-card" key={area.title}>
              <Icon size={25} />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          );
        })}
      </div>

      <div className="security-note">
        <h2>Security case studies</h2>
        <p>
          Documented lab exercises and authorised assessments
          will be added here, including scope, methodology,
          findings and recommended fixes.
        </p>
        <span>Case studies coming soon</span>
      </div>
    </main>
  );
}