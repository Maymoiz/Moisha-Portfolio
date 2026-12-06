import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";


type Project = {
  name: string;
  type: string;
  description: string;
  url: string;
  image: string;
};

const projects: Project[] = [
  {
    name: "StudyFlow AI",
    type: "AI · EDUCATION · WEB DEVELOPMENT",
    description:
      "An AI-powered study companion that aims to transform topics into structured learning paths, summaries, quizzes and flashcards.",
    url: "https://github.com/Maymoiz/StudyFlow-AI",
    image: "/projects/studyflow.png",
  },
  {
    name: "Volo",
    type: "PYTHON · SPACE TECHNOLOGY · DATA",
    description:
      "An open-source Space Traffic Management project exploring orbital data and predictive orbital safety.",
    url: "",
    image: "/projects/volo.png",
  },
  {
    name: "Organised Learning Platform",
    type: "FRONTEND · UI/UX",
    description:
      "A student-focused academic portal concept bringing lectures, results and communication into one organised interface.",
    url: "",
    image: "/projects/learning-platform.png",
  },
];

function ProjectImage({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="project-media project-media-empty"
        role="img"
        aria-label={`${name} screenshot coming soon`}
      >
        <span>SCREENSHOT COMING SOON</span>
        {/* This hint only shows while you develop, never to visitors */}
        {import.meta.env.DEV && <small>Add file: public{src}</small>}
      </div>
    );
  }

  return (
    <div className="project-media">
      <img
        src={src}
        alt={`Screenshot of ${name}`}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="page-container content-page">
      <span className="eyebrow">SELECTED WORK</span>
      <h1>Projects & experiments.</h1>
      <p>Some of the ideas I've been working on.</p>

      <div className="project-grid project-grid-page">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.name}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              delay: reduceMotion ? 0 : (index % 2) * 0.12,
              duration: reduceMotion ? 0 : 0.5,
            }}
          >
            <ProjectImage src={project.image} name={project.name} />
            <span className="eyebrow">{project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                View project <ExternalLink size={16} aria-hidden="true" />
              </a>
            ) : (
              <span className="project-coming">Project details coming soon</span>
            )}
          </motion.article>
        ))}
      </div>
    </main>
  );
}