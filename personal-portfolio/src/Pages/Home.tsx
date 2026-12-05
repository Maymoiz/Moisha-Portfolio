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

type Expertise = {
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

const expertise: Expertise[] = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Building responsive applications and practical digital products.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Data Science",
    description: "Exploring intelligent systems, data and machine learning.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Learning security testing, ethical hacking and vulnerability analysis.",
  },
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
    link: "",
    label: "Project details coming soon",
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
            SOFTWARE DEVELOPER · AI · CYBERSECURITY
          </motion.div>

          <motion.h1 variants={item}>
            Building technology
            <br />
            <span className="gradient-text">with purpose.</span>
          </motion.h1>

          <motion.div variants={item}><Terminal /></motion.div>

          <motion.p className="hero-description" variants={item}>
            I'm Moisha Ndlovu, a developer and data science student interested in
            software engineering, artificial intelligence and cybersecurity. I
            enjoy turning ideas into practical technology and exploring how
            systems work.
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <Link to="/projects" className="button button-primary">
              Explore my work <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="button button-secondary">
              Get in touch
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

          <div className="floating-label label-top">AI / ML</div>
          <div className="floating-label label-right">DEVELOPMENT</div>
          <div className="floating-label label-bottom">CYBERSECURITY</div>
        </motion.div>

        <a href="#expertise" className="scroll-indicator">
          <ArrowDown size={16} aria-hidden="true" /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="expertise-section section-light" id="expertise">
        <div className="page-container section-inner">
          <div className="section-heading">
            <span className="eyebrow">WHAT I EXPLORE</span>
            <h2>Technology, from different perspectives.</h2>
            <p>
              My interests span building software, understanding data and
              exploring the security of digital systems.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((entry, index) => {
              const Icon = entry.icon;
              return (
                <motion.article
                  className="expertise-card"
                  key={entry.title}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.12, duration: 0.5 }}
                >
                  <Icon size={26} aria-hidden="true" />
                  <h3>{entry.title}</h3>
                  <p>{entry.description}</p>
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
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: reduceMotion ? 0 : index * 0.12, duration: 0.5 }}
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

      <section className="closing-section">
        <div className="page-container closing-inner">
          <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
          <h2>Let's build something meaningful.</h2>
          <Link to="/contact" className="button button-light">
            Start a conversation <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}