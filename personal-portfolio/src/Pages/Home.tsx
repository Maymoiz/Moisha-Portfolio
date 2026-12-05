
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const expertise = [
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

const projects = [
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

export default function Home() {
  return (
    <>
      <section className="hero page-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow">
            <span className="status-dot" />
            SOFTWARE DEVELOPER · AI · CYBERSECURITY
          </div>

          <h1>
            Building technology
            <br />
            <span className="gradient-text">with purpose.</span>
          </h1>

          <p className="hero-description">
            I'm Moisha Ndlovu, a developer and data science student
            interested in software engineering, artificial intelligence
            and cybersecurity. I enjoy turning ideas into practical
            technology and exploring how systems work.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">
              Explore my work <ArrowRight size={17} />
            </Link>
            <Link to="/contact" className="button button-secondary">
              Get in touch
            </Link>
          </div>

          <div className="social-links">
  <a
    href="https://github.com/Maymoiz"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/moishandlovu/"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>
</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-center">
            <span>MN</span>
            <small>BUILD · EXPLORE · SECURE</small>
          </div>
          <div className="floating-label label-top">AI / ML</div>
          <div className="floating-label label-right">DEVELOPMENT</div>
          <div className="floating-label label-bottom">CYBERSECURITY</div>
        </motion.div>

        <a href="#expertise" className="scroll-indicator">
          <ArrowDown size={16} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="expertise-section section-light" id="expertise">
        <div className="page-container section-inner">
          <div className="section-heading">
            <span className="eyebrow">WHAT I EXPLORE</span>
            <h2>Technology, from different perspectives.</h2>
            <p>
              My interests span building software, understanding data
              and exploring the security of digital systems.
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className="expertise-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <Icon size={26} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="featured-section page-container">
        <div className="section-heading">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>Ideas turned into projects.</h2>
          <p>A selection of things I'm building and exploring.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span>{project.number} / PROJECT</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              {project.link ? (
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.label} <ArrowRight size={16} />
                </a>
              ) : (
                <span className="project-coming">{project.label}</span>
              )}
            </article>
          ))}
        </div>

        <Link to="/projects" className="text-link">
          Explore all projects <ArrowRight size={17} />
        </Link>
      </section>

      <section className="closing-section">
        <div className="page-container closing-inner">
          <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
          <h2>Let's build something meaningful.</h2>
          <Link to="/contact" className="button button-light">
            Start a conversation <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}