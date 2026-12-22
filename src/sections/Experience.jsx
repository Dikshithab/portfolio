import { motion } from "framer-motion";
import { Briefcase, Calendar, Code2, BrainCircuit } from "lucide-react";

const experiences = [
  {
    role: "Python Full Stack Development Intern",
    company: "AICET",
    duration: "July 2025 – September 2025",
    icon: <Briefcase size={16} />,
    description:
      "Worked on Python Full Stack Development concepts and practical web application development across frontend, backend, and database layers.",
  },
  {
    role: "Frontend Development Intern",
    company: "CodeAlpha",
    duration: "2025",
    icon: <Code2 size={16} />,
    description:
      "Gained practical experience in frontend development and building responsive, user-friendly web interfaces.",
  },
  {
    role: "AI/ML Virtual Intern",
    company: "Google for Developers (Virtual Internship)",
    duration: "2025",
    icon: <BrainCircuit size={16} />,
    description:
      "Explored Artificial Intelligence and Machine Learning concepts through practical virtual learning and real-world use cases.",
  },
];

export default function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="aurora-orb aurora-orb--violet" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">My Professional Journey</span>
          <h2>
            Experience &amp; <span>Internships</span>
          </h2>
          <p>
            Hands-on virtual internships shaping my full-stack, frontend, and AI
            engineering skills.
          </p>
        </motion.div>

        <div className="timeline">
          <div className="timeline-spine" aria-hidden="true" />

          {experiences.map((item, index) => (
            <motion.div
              className="timeline-item"
              key={item.company}
              initial={{ opacity: 0, y: 28, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.58, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="timeline-dot" aria-hidden="true" />

              <div className="timeline-card">
                <div className="timeline-card-top">
                  <span className="timeline-date">
                    <Calendar size={13} />
                    {item.duration}
                  </span>
                  <span className="timeline-icon-mini" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>

                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
