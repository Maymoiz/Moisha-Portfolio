import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Gauge, MessageCircle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import portrait from "../assets/me.jpeg";

const facts = [
  { label: "BASED IN", value: "Pretoria, South Africa" },
  { label: "BACKGROUND", value: "Data Science & Analytics" },
  { label: "FOCUS", value: "Web apps · AI · Security" },
  { label: "WORKING", value: "Remote or in person" },
];

const principles = [
  {
    icon: MessageCircle,
    title: "Clear communication",
    description:
      "You always know what is being built, how far along it is and what comes next. Quick replies, no jargon.",
  },
  {
    icon: Gauge,
    title: "Fast, modern builds",
    description:
      "Websites and apps that load quickly, look right on a phone and are easy to keep updating.",
  },
  {
    icon: ShieldCheck,
    title: "Security by default",
    description:
      "My cybersecurity studies shape how I build: safe forms, sensible access rules and no careless shortcuts.",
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
            Hi, I'm Moisha.
            <br />
            <span className="gradient-text">I build things that work.</span>
          </h1>

          <p>
            I'm a developer  data science student based in Pretoria. I
            design and build web applications and AI-powered tools, and I
            care as much about how a product feels to use as how it is
            built underneath.
          </p>
          <p>
            My main project is StudyFlow AI, a full-stack study platform that
            turns learning topics into structured lessons. Building it taught
            me to take an idea from a rough sketch to something people can
            actually use.
          </p>
          <p>
            I'm now taking on client work: business websites, web apps and AI
            features for people who want something modern, reliable and
            secure.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button button-primary">
              Work with me <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/projects" className="button button-secondary">
              See my projects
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

      <section className="page-container section-inner" aria-label="How I work">
        <div className="section-heading">
          <span className="eyebrow">HOW I WORK</span>
          <h2>What you can expect from me.</h2>
        </div>

        <div className="expertise-grid">
          {principles.map((item, index) => {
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
    </>
  );
}