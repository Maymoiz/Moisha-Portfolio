import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Code2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

import portrait from "../assets/me.jpeg";
import Terminal from "../components/Terminal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  link: string;
  label: string;
};

const services: Service[] = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Fast, modern websites and web applications that look right on every device and are easy to maintain and grow.",
  },
  {
    icon: ShieldCheck,
    title: "Security Testing",
    description:
      "Penetration testing of web applications: finding weaknesses before attackers do, with clear reports and practical fixes.",
  },
  {
    icon: BrainCircuit,
    title: "Data & AI Solutions",
    description:
      "Data analysis, dashboards and AI-powered features that turn raw information into decisions you can act on.",
  },
];

const process = [
  { step: "01", title: "Discuss", text: "We talk through your goals, scope and timeline." },
  { step: "02", title: "Plan", text: "You get a clear proposal with deliverables and pricing." },
  { step: "03", title: "Build or test", text: "I do the work and keep you updated along the way." },
  { step: "04", title: "Deliver", text: "Handover, documentation and support after launch." },
];

// Edit this list to match the tools you actually use.
const skills = [
  "React",
  "TypeScript",
  "Python",
  "SQL",
  "Data Analysis",
  "Machine Learning",
  "Web App Security Testing",
  "Vulnerability Reporting",
];

const projects: Project[] = [
  {
    number: "01",
    name: "StudyFlow AI",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An AI-powered study companion designed to turn learning topics into structured learning experiences.",
    link: "https://github.com/Maymoiz/StudyFlow-AI",
    label: "View on GitHub",
  },
  {
    number: "02",
    name: "Volo",
    category: "SPACE TECHNOLOGY · PYTHON",
    description:
      "An open-source Space Traffic Management concept exploring orbital data and predictive safety.",
    link: "https://github.com/Maymoiz/Volo",
    label: "View on GitHub",
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Maymoiz" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/moishandlovu/" },
];

export default function Home() {
  const reduceMotion = useReducedMotion();

  // One shared fade-up, staggered by the parent. Disabled for reduced-motion users.
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.6, ease: "easeOut" } },
  };

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { delay: reduceMotion ? 0 : delay, duration: reduceMotion ? 0 : 0.5 },
  });

  return (
    <>
      <section className="hero page-container" aria-label="Introduction">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="eyebrow" variants={item}>
            <span className="status-dot" aria-hidden="true" />
            DEVELOPER · PENTESTER · DATA ANALYST
          </motion.div>

          <motion.h1 variants={item}>
            Secure software.
            <br />
            <span className="gradient-text">Smarter data.</span>
          </motion.h1>

          <motion.div variants={item}>
            <Terminal />
          </motion.div>

          <motion.p className="hero-description" variants={item}>
            I'm Moisha Ndlovu, a Data Science and Analytics student in
            Pretoria. I build web applications, test them for security
            weaknesses and use data to help businesses make better
            decisions. Available for client projects.
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <Link to="/contact" className="button button-primary">
              Work with me <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/projects" className="button button-secondary">
              View my work
            </Link>
          </motion.div>

          <motion.div className="social-links" variants={item}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label} ↗
              </a>
            ))}
            <Link to="/about">About me →</Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.2 }}
        >
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />

          <div className="visual-center has-photo">
            <img
              src={portrait}
              alt="Portrait of Moisha Ndlovu"
              className="portrait"
              width={220}
              height={220}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="floating-label label-top">DATA / AI</div>
          <div className="floating-label label-right">DEVELOPMENT</div>
          <div className="floating-label label-bottom">PENTESTING</div>
        </motion.div>

        <a href="#services" className="scroll-indicator">
          <ArrowDown size={16} aria-hidden="true" /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="expertise-section section-light" id="services">
        <div className="page-container section-inner">
          <div className="section-heading">
            <span className="eyebrow">SERVICES</span>
            <h2>How I can help your business.</h2>
            <p>
              Three areas of work, one consistent standard: clear communication,
              careful testing and honest results.
            </p>
          </div>

          <div className="expertise-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  className="expertise-card"
                  key={service.title}
                  {...reveal(index * 0.12)}
                >
                  <Icon size={26} aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="featured-section page-container" aria-label="Selected work">
        <div className="section-heading">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Ideas turned into projects.</h2>
          <p>A selection of things I'm building and exploring.</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              {...reveal(index * 0.12)}
            >
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {project.label} <ArrowRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <span className="project-coming">{project.label}</span>
              )}
            </motion.article>
          ))}
        </div>

        <Link to="/projects" className="text-link">
          Explore all projects <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <section className="expertise-section section-light" aria-label="How it works">
        <div className="page-container section-inner">
          <div className="section-heading">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>A simple process from idea to delivery.</h2>
          </div>

          <div className="project-grid">
            {process.map((entry, index) => (
              <motion.article
                className="project-card"
                key={entry.step}
                {...reveal(index * 0.1)}
              >
                <div className="project-top">
                  <span>{entry.step} / STEP</span>
                </div>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section page-container" aria-label="Tools and skills">
        <div className="section-heading">
          <span className="eyebrow">TOOLKIT</span>
          <h2>What I work with.</h2>
        </div>

        <motion.div className="skill-card" {...reveal()}>
          <div className="skill-tags">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="closing-section">
        <div className="page-container closing-inner">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let's build something secure and meaningful.</h2>
          <Link to="/contact" className="button button-light">
            Start a conversation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}