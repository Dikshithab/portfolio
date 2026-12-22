import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  ShieldCheck,
  Lock,
  Sparkles,
  ScanLine,
  Clock,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "HireSphere Job Portal",
    category: "AI-Powered Job Portal",
    filterGroup: "Full Stack & AI",
    theme: "violet",
    mockup: "hiresphere",
    description:
      "An intelligent job portal featuring resume analysis, ATS scoring, AI-powered job matching, job recommendations, and recruiter functionality.",
    technologies: ["Python", "Django REST", "React", "MySQL", "Groq AI"],
    github: "https://github.com/Dikshithab/HireSphere-Job-Portal",
    demo: "https://hiresphere-frontend-mn01.onrender.com/login",
  },
  {
    number: "02",
    title: "AI-Powered Kanban",
    category: "Intelligent Project Management",
    filterGroup: "Full Stack & AI",
    theme: "cyan",
    mockup: "kanban",
    description:
      "An AI-powered project management application that identifies project risks, overdue tasks, and deadlines while providing intelligent recommendations.",
    technologies: ["Python", "Django REST", "React", "Groq AI"],
    github: "https://github.com/Dikshithab/ai-powered-kanban",
    demo: "https://ai-powered-kanban-frontend.vercel.app/login",
  },
  {
    number: "03",
    title: "CipherVault",
    category: "Cybersecurity Application",
    filterGroup: "Cybersecurity",
    theme: "shield",
    mockup: "ciphervault",
    description:
      "A cybersecurity-focused application designed to demonstrate secure data handling, encryption awareness, and protection concepts.",
    technologies: ["Python", "Cybersecurity"],
    github: "#",
    demo: "#",
  },
];

const filters = ["All", "Full Stack & AI", "Cybersecurity"];

function ProjectMockup({ type }) {
  if (type === "hiresphere") {
    return (
      <div className="mock-window" aria-hidden="true">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock-url">hiresphere.app/dashboard</span>
        </div>
        <div className="mock-body mock-hiresphere">
          <div className="mock-ats-box">
            <div className="mock-ring">
              <span>88%</span>
            </div>
            <div className="mock-caption">ATS Resume Score</div>
          </div>
          <div className="mock-job-list">
            <div className="mock-job-row">
              <div className="mock-job-lines">
                <div className="mock-line mock-line--title" />
                <div className="mock-line mock-line--sub" />
              </div>
              <span className="mock-match-tag">AI Match</span>
            </div>
            <div className="mock-job-row">
              <div className="mock-job-lines">
                <div className="mock-line mock-line--title" style={{ width: "60%" }} />
                <div className="mock-line mock-line--sub" style={{ width: "44%" }} />
              </div>
              <span className="mock-match-tag">DRF</span>
            </div>
            <div className="mock-job-row">
              <div className="mock-job-lines">
                <div className="mock-line mock-line--title" style={{ width: "80%" }} />
                <div className="mock-line mock-line--sub" style={{ width: "54%" }} />
              </div>
              <span className="mock-match-tag">React</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "kanban") {
    return (
      <div className="mock-window" aria-hidden="true">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock-url">kanban-ai.app/board</span>
        </div>
        <div className="mock-body mock-kanban">
          <div className="mock-col">
            <div className="mock-col-title">
              <span>TO DO</span>
              <span>3</span>
            </div>
            <div className="mock-task">
              <span className="mock-pill-mini" />
              <div className="mock-line" style={{ width: "85%" }} />
            </div>
            <div className="mock-task">
              <span className="mock-pill-mini mock-pill-mini--cyan" />
              <div className="mock-line" style={{ width: "65%" }} />
            </div>
          </div>
          <div className="mock-col">
            <div className="mock-col-title">
              <span>ACTIVE</span>
              <span>2</span>
            </div>
            <div className="mock-task mock-task--alert">
              <span className="mock-pill-mini mock-pill-mini--pink" />
              <div className="mock-line mock-line--title" style={{ width: "90%" }} />
              <div className="mock-caption" style={{ textAlign: "left", color: "var(--pink)" }}>
                Risk flagged
              </div>
            </div>
          </div>
          <div className="mock-col">
            <div className="mock-col-title">
              <span>DONE</span>
              <span>4</span>
            </div>
            <div className="mock-task">
              <span className="mock-pill-mini mock-pill-mini--cyan" />
              <div className="mock-line" style={{ width: "80%" }} />
            </div>
            <div className="mock-task">
              <span className="mock-pill-mini" />
              <div className="mock-line" style={{ width: "70%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "ciphervault") {
    return (
      <div className="mock-window" aria-hidden="true">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="mock-url">ciphervault://secure</span>
        </div>
        <div className="mock-body mock-cipher">
          <div className="mock-shield-pod">
            <div className="mock-shield-icon">
              <ShieldCheck size={24} />
            </div>
            <div className="mock-caption" style={{ color: "var(--cyan)" }}>
              <Lock size={10} style={{ display: "inline", marginRight: 4 }} />
              Protected Vault
            </div>
          </div>
          <div className="mock-terminal">
            <div>
              <span className="accent">$</span> vault.verify()
            </div>
            <div className="ok">✓ Integrity check passed</div>
            <div>
              <span className="key">policy:</span> zero-trust
            </div>
            <div>
              <span className="key">layer:</span> data protection
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-window" aria-hidden="true">
      <div className="mock-topbar">
        <div className="mock-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mock-url">smartchef.ai/analyze</span>
      </div>
      <div className="mock-body mock-chef">
        <div className="mock-scan-frame">
          <div className="mock-scan-line" />
          <ScanLine size={28} />
          <div className="mock-caption" style={{ color: "var(--pink)" }}>
            <Sparkles size={10} style={{ display: "inline", marginRight: 4 }} />
            Gemini Vision Scan
          </div>
        </div>
        <div className="mock-macros">
          <div className="mock-macro-row">
            <span>Recipe Match</span>
            <div className="mock-macro-bar">
              <i style={{ width: "86%", background: "var(--aurora-gradient)" }} />
            </div>
          </div>
          <div className="mock-macro-row">
            <span>Nutrition Breakdown</span>
            <div className="mock-macro-bar">
              <i style={{ width: "74%", background: "var(--cyan)" }} />
            </div>
          </div>
          <div className="mock-macro-row">
            <span>Prep Steps</span>
            <div className="mock-macro-bar">
              <i style={{ width: "92%", background: "var(--pink)" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const hasLiveDemo = project.demo !== "#";
  const hasGithub = project.github !== "#";

  const handleMouseMove = (event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(px * 8).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  const handleMouseLeave = (event) => {
    const el = event.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "30%");
  };

  return (
    <motion.article
      layout
      className="project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`project-preview project-preview--${project.theme}`}>
        <span className="project-number">{project.number}</span>
        {hasLiveDemo && (
          <span className="project-live-pill">
            <span className="project-live-dot" aria-hidden="true" />
            Live
          </span>
        )}
        <ProjectMockup type={project.mockup} />
      </div>

      <div className="project-content">
        <span className="project-category">{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-links">
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-btn"
            >
              <Github size={16} /> GitHub
            </a>
          )}

          {hasLiveDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="project-btn project-btn--primary"
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          )}

          {!hasGithub && !hasLiveDemo && (
            <span className="project-status-note">
              <Clock size={14} /> Repository &amp; Demo Coming Soon
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  return (
    <section className="projects-section" id="projects">
      <div className="aurora-orb aurora-orb--pink" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Selected Work</span>
          <h2>
            Featured <span>Projects</span>
          </h2>
          <p>
            Ideas transformed into practical, AI-enhanced, and security-focused
            applications.
          </p>
        </motion.div>

        <div className="project-filters" role="tablist" aria-label="Filter projects">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-btn-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                project={project}
                index={index}
                key={project.title}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
