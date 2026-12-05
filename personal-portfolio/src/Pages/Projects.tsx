
import { ExternalLink } from "lucide-react";

const projects = [
  {
    name: "StudyFlow AI",
    type: "AI · EDUCATION · WEB DEVELOPMENT",
    description:
      "An AI-powered study companion that aims to transform topics into structured learning paths, summaries, quizzes and flashcards.",
    url: "https://github.com/Maymoiz/StudyFlow-AI",
  },
  {
    name: "Volo",
    type: "PYTHON · SPACE TECHNOLOGY · DATA",
    description:
      "An open-source Space Traffic Management project exploring orbital data and predictive orbital safety.",
    url: "",
  },
  {
    name: "Organised Learning Platform",
    type: "FRONTEND · UI/UX",
    description:
      "A student-focused academic portal concept bringing lectures, results and communication into one organised interface.",
    url: "",
  },
];

export default function Projects() {
  return (
    <main className="page-container content-page">
      <span className="eyebrow">SELECTED WORK</span>
      <h1>Projects & experiments.</h1>
      <p>Some of the ideas I've been working on.</p>

      <div className="project-grid project-grid-page">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <span className="eyebrow">{project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer">
                View project <ExternalLink size={16} />
              </a>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}