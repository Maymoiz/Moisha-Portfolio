import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";

type Project = {
  name: string;
  type: string;
  description: string;
  url: string;
  liveUrl?: string;
  image: string;
};

// BASE_URL makes the image paths work on GitHub Pages as well as on your computer.
const img = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;

const projects: Project[] = [
  {
    name: "StudyFlow AI",
    type: "AI · EDUCATION · WEB DEVELOPMENT",
    description:
      "An AI-powered study companion that aims to transform topics into structured learning paths, summaries, quizzes and flashcards.",
    url: "https://github.com/Maymoiz/StudyFlow-AI",
    image: img("studyflow.png"),
  },
  {
    name: "Volo",
    type: "PYTHON · SPACE TECHNOLOGY · DATA",
    description:
      "An open-source Space Traffic Management project exploring orbital data and predictive orbital safety.",
    url: "https://github.com/Maymoiz/Volo",
    image: img("volo.png"),
  },
  {
    name: "Distance Risk Analyzer",
    type: "ESP32 · C++ (ARDUINO) · WOKWI · MQTT · IOT",
    description:
      "A distance risk analyzer that uses an ESP32 microcontroller to measure distances and analyze potential risks in real-time, with data visualization and MQTT integration.",
    url: "https://github.com/Maymoiz/Distance_Risk_Analyzer",
    liveUrl: "https://wokwi.com/projects/463674829541635073",
    image: img("public/projects/bluematic.png"),
  },
  {
    name: "Memory Game",
    type: "FRONTEND · GAME DEVELOPMENT · WEB DEVELOPMENT",
    description:
      "A simple memory game built with React, TypeScript and Tailwind CSS, featuring a responsive design and interactive gameplay.",
    url: "https://github.com/Maymoiz/Memory-Game",
    image: img("bluematic.png"),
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
        {import.meta.env.DEV && <small>Check the file name in public/projects</small>}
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
            <div className="project-links">
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  View project <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo <ExternalLink size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}