import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BrainCircuit, Code2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import portrait from "../assets/me.jpeg";

const facts = [
  { label: "BASED IN", value: "Pretoria, South Africa" },
  { label: "EDUCATION", value: "Data Science & Analytics" },
  { label: "DISCIPLINES", value: "Development · Pentesting · Data" },
  { label: "AVAILABILITY", value: "Open to client projects" },
];

const disciplines = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Full-stack web applications built with React, TypeScript and modern tooling. Fast, responsive and maintainable, from first sketch to deployment.",
  },
  {
    icon: ShieldCheck,
    title: "Penetration Testing",
    description:
      "Security assessments of web applications and systems: finding vulnerabilities, explaining the risk in plain language and recommending practical fixes.",
  },
  {
    icon: BrainCircuit,
    title: "Data Science & Analytics",
    description:
      "Turning raw data into clear insight, from cleaning and analysis to dashboards and machine learning models that support real decisions.",
  },
];

const experience = [
  {
    title: "Web Application Pentesting- Jr Analyst",
    source: "Just Hacking Training",
    description:
      "I completed a 6-week web application penetration testing course, where I learned how to identify and exploit vulnerabilities in web applications, and how to report findings effectively.",
    link: "https://learn.justhacking.com/completion/25321d9d40e60f41", 
  },
];

export default function About() {
  const reduce = useReducedMotion();
  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: reduce ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay },
  });

  return (
    <>
      <section className="about-hero page-container" aria-label="About me">
        <motion.div className="about-copy" {...fade()}>
          <span className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            ABOUT ME
          </span>
          <h1>
            Moisha Ndlovu.
            <br />
            <span className="gradient-text">Developer. Pentester. Data analyst.</span>
          </h1>

          <p>
            I'm a Data Science and Analytics student based in Pretoria,
            working at the intersection of software development, penetration
            testing and data. I build digital products, test them the way an
            attacker would, and use data to understand how they perform.
          </p>
          <p>
            That combination shapes how I work. Applications I build are
            designed with security in mind from the start, and the systems I
            assess are examined with a developer's understanding of how they
            were made. Every engagement ends with clear findings and
            practical next steps, not just a list of problems.
          </p>
          <p>
            My flagship project, StudyFlow AI, is a full-stack platform that
            turns learning topics into structured lessons. I'm now taking on
            client work: web applications, security assessments and data
            analysis for businesses that want reliable results.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button button-primary">
              Work with me <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/projects" className="button button-secondary">
              View my projects
            </Link>
          </div>
        </motion.div>

        <motion.div className="about-photo glass-frame" {...fade(0.15)}>
          <img
            src={portrait}
            alt="Portrait of Moisha Ndlovu"
            width={420}
            height={520}
            decoding="async"
          />
        </motion.div>
      </section>

      <section className="page-container about-facts" aria-label="Quick facts">
        {facts.map((fact, index) => (
          <motion.div className="fact-card" key={fact.label} {...fade(index * 0.08)}>
            <span className="fact-label">{fact.label}</span>
            <strong>{fact.value}</strong>
          </motion.div>
        ))}
      </section>

      <section className="page-container section-inner" aria-label="Areas of expertise">
        <div className="section-heading">
          <span className="eyebrow">WHAT I BRING</span>
          <h2>Three disciplines, one standard of work.</h2>
          <p>
            Clear communication, careful testing and honest reporting are
            part of every project, whatever the discipline.
          </p>
        </div>

        <div className="expertise-grid">
          {disciplines.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article className="expertise-card" key={item.title} {...fade(index * 0.12)}>
                <Icon size={26} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {experience.length > 0 && (
        <section className="page-container section-inner" aria-label="Hands-on experience">
          <div className="section-heading">
            <span className="eyebrow">HANDS-ON EXPERIENCE</span>
            <h2>Security work, in practice.</h2>
          </div>

          <div className="project-grid">
            {experience.map((item, index) => (
              <motion.article className="project-card" key={item.title} {...fade(index * 0.12)}>
                <div className="project-top">
                  <span>{item.source.toUpperCase()}</span>
                  <span className="project-category">PENETRATION TESTING</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    View credential <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}