import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, GraduationCap, BrainCircuit, ShieldCheck } from "lucide-react";

function AnimatedStat({ target, decimals = 0, suffix = "", label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value);

  return (
    <div className="stat-box" ref={ref}>
      <h4>
        {formatted}
        {suffix}
      </h4>
      <span>{label}</span>
    </div>
  );
}

const highlights = [
  {
    icon: <Code2 size={24} />,
    title: "Full Stack Development",
    description:
      "Designing responsive React interfaces paired with clean Django REST Framework APIs and relational MySQL databases.",
  },
  {
    icon: <BrainCircuit size={24} />,
    title: "AI & Generative AI",
    description:
      "Building LLM-powered applications using Groq, Gemini, RAG concepts, and thoughtful prompt engineering.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Cybersecurity Foundation",
    description:
      "Applying secure coding principles, authentication best practices, and data protection concepts across projects.",
  },
  {
    icon: <GraduationCap size={24} />,
    title: "Academic Journey",
    description:
      "B.Tech in Computer Science & Engineering (Cyber Security) at Narasimha Reddy Engineering College (2023–2027).",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="aurora-orb aurora-orb--cyan" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Get to Know Me</span>
          <h2>
            About <span>Me</span>
          </h2>
          <p>
            Combining full-stack engineering, AI curiosity, and cybersecurity
            fundamentals to craft practical software.
          </p>
        </motion.div>

        <div className="about-layout">
          <motion.div
            className="about-bio-card"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h3>
                Turning Ideas Into <span>Intelligent Digital Reality.</span>
              </h3>

              <p>
                I&apos;m <strong>Burra Shiva Dikshitha</strong>, a Computer Science
                undergraduate specializing in Cyber Security at Narasimha Reddy
                Engineering College.
              </p>

              <p>
                I&apos;m deeply passionate about Python Full Stack Development,
                Artificial Intelligence, and Generative AI. I enjoy building
                practical web applications that connect clean user interfaces with
                scalable backend APIs and intelligent automation.
              </p>

              <p>
                Through internships, certifications, and hands-on projects like
                HireSphere and AI-Powered Kanban, I continuously sharpen my
                engineering, problem-solving, and security-first mindset.
              </p>

              <div className="about-focus-chips">
                <span>Python &amp; Django</span>
                <span>React &amp; REST APIs</span>
                <span>LLMs &amp; RAG</span>
                <span>Cybersecurity</span>
              </div>
            </div>

            <div className="about-stats">
              <AnimatedStat target={4} suffix="+" label="Projects" />
              <AnimatedStat target={8.16} decimals={2} label="CGPA / 10" />
              <AnimatedStat target={3} label="Internships" />
              <AnimatedStat target={2027} label="Graduation" />
            </div>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <motion.div
                className="about-card"
                key={item.title}
                initial={{ opacity: 0, x: 28, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="about-icon-pod">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
