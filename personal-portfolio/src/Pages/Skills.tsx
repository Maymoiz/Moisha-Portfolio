const groups = [
  {
    title: "Development",
    skills: ["JavaScript", "TypeScript", "React", "Vite", "Python", "HTML", "CSS", "C++", "Arduino", "ESP32"],
  },
  {
    title: "AI & Data",
    skills: ["Data Science", "AI Integration", "LLMs", "Data Analysis"],
  },
  {
    title: "Cybersecurity",
    skills: ["Web Security", "Ethical Hacking", "Penetration Testing Fundamentals"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Firebase","supabase", "Linux", "Wokwi", "MQTT"],
  },
];

export default function Skills() {
  return (
    <main className="page-container content-page">
      <span className="eyebrow">TECHNICAL ARSENAL</span>
      <h1>Tools I work with<br />and continue to explore.</h1>
      <p>
        A growing collection of technologies and technical areas
        that form part of my development journey.
      </p>

      <div className="skills-grid">
        {groups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}