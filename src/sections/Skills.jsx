import { motion } from "framer-motion";
import {
  FaBrain,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaJs,
  FaPython,
  FaReact,
  FaServer,
  FaTerminal,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import {
  SiDjango,
  SiGooglegemini,
  SiMysql,
  SiPostman,
  SiSqlite,
} from "react-icons/si";
import { Sparkles, Workflow } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    accent: "cyan",
    icon: <FaReact />,
    focusLabel: "UI & Interactive Web",
    level: "88%",
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
    ],
  },
  {
    title: "Backend Development",
    accent: "violet",
    icon: <FaServer />,
    focusLabel: "APIs & Server Architecture",
    level: "90%",
    skills: [
      { name: "Django", icon: <SiDjango /> },
      { name: "Django REST Framework", icon: <FaServer /> },
      { name: "REST APIs", icon: <Workflow size={14} /> },
      { name: "Python", icon: <FaPython /> },
    ],
  },
  {
    title: "Database",
    accent: "cyan",
    icon: <FaDatabase />,
    focusLabel: "Relational Data & Queries",
    level: "84%",
    skills: [
      { name: "MySQL", icon: <SiMysql /> },
      { name: "SQLite", icon: <SiSqlite /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },
  {
    title: "Programming Languages",
    accent: "pink",
    icon: <FaCode />,
    focusLabel: "Core Languages",
    level: "88%",
    skills: [
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "Java", icon: <FaJava /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },
  {
    title: "AI & Generative AI",
    accent: "pink",
    icon: <FaWandMagicSparkles />,
    focusLabel: "Applied LLM Engineering",
    level: "86%",
    skills: [
      { name: "LLMs", icon: <FaBrain /> },
      { name: "RAG", icon: <Sparkles size={14} /> },
      { name: "Groq", icon: <FaWandMagicSparkles /> },
      { name: "Gemini", icon: <SiGooglegemini /> },
      { name: "Prompt Engineering", icon: <FaTerminal /> },
    ],
  },
  {
    title: "Tools & Platforms",
    accent: "violet",
    icon: <FaGitAlt />,
    focusLabel: "Workflow & Collaboration",
    level: "86%",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Postman", icon: <SiPostman /> },
      { name: "VS Code", icon: <FaCode /> },
      { name: "Cursor", icon: <FaTerminal /> },
    ],
  },
];

function SkillCard({ group, index }) {
  const handleMouseMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 9).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const handleMouseLeave = (event) => {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  return (
    <motion.article
      className="skill-card"
      data-accent={group.accent}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.52, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <div className="skill-card-head">
          <div className="skill-icon-box" aria-hidden="true">
            {group.icon}
          </div>
          <span className="skill-index">0{index + 1}</span>
        </div>

        <h3>{group.title}</h3>

        <div className="skill-tags">
          {group.skills.map((skill) => (
            <span className="skill-pill" key={skill.name}>
              {skill.icon}
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      <div className="skill-meter">
        <div className="skill-meter-meta">
          <span>{group.focusLabel}</span>
        </div>
        <div className="skill-meter-track">
          <motion.div
            className="skill-meter-fill"
            initial={{ width: 0 }}
            whileInView={{ width: group.level }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.15 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="aurora-orb aurora-orb--violet" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">My Technical Stack</span>
          <h2>
            Skills &amp; <span>Technologies</span>
          </h2>
          <p>
            Modern tools, frameworks, and AI technologies I use to transform ideas
            into reliable full-stack applications.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <SkillCard group={group} index={index} key={group.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
