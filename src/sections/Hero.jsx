import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaArrowUpRightFromSquare,
  FaDownload,
  FaGithub,
  FaLinkedinIn,
  FaPython,
  FaReact,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { SiDjango } from "react-icons/si";
import { MapPin, Sparkles } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const handleStageMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 14).toFixed(2)),
      ry: Number((px * 16).toFixed(2)),
    });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section className="hero" id="home" ref={sectionRef}>
      <div className="bg-grid-pattern" aria-hidden="true" />
      <motion.div
        className="aurora-orb aurora-orb--violet"
        style={{ y: orbY }}
        aria-hidden="true"
      />
      <motion.div
        className="aurora-orb aurora-orb--cyan"
        style={{ y: visualY }}
        aria-hidden="true"
      />
      <div className="aurora-orb aurora-orb--pink" aria-hidden="true" />

      <div className="hero-grid">
        <div className="hero-content">
          <motion.div
            className="hero-label"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="hero-label-dot" aria-hidden="true" />
            <span>Open to Opportunities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m{" "}
            <span className="hero-name-gradient">Burra Shiva</span>
            <br />
            <span className="hero-name-gradient">Dikshitha</span>.
          </motion.h1>

          <motion.div
            className="hero-roles"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <span>Python Full Stack Developer</span>
            <span className="hero-role-sep" aria-hidden="true">✦</span>
            <span>AI &amp; Generative AI</span>
            <span className="hero-role-sep" aria-hidden="true">✦</span>
            <span>Cybersecurity</span>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
          >
            I build intelligent, secure, and modern full-stack applications using
            Python, Django REST Framework, React, MySQL, and Generative AI — turning
            ambitious ideas into thoughtful digital experiences.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
          >
            <a href="#projects" className="primary-btn">
              Explore My Work <FaArrowUpRightFromSquare size={14} />
            </a>

            <a
              href="/images/bsd.pdf"
              download="Burra_Shiva_Dikshitha_Resume.pdf"
              className="secondary-btn"
            >
              Download Resume <FaDownload size={14} />
            </a>

            <div className="hero-social-group">
              <a
                href="https://github.com/Dikshithab"
                target="_blank"
                rel="noreferrer"
                className="icon-social-btn"
                aria-label="GitHub profile"
              >
                <FaGithub size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/burra-shiva-dikshitha-353173350/"
                target="_blank"
                rel="noreferrer"
                className="icon-social-btn"
                aria-label="LinkedIn profile"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.48 }}
          >
            <span className="hero-meta-item">
              <MapPin size={16} /> Hyderabad, India
            </span>
            <span className="hero-meta-item">
              <Sparkles size={15} /> B.Tech CSE (Cyber Security) &apos;27
            </span>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="hero-3d-stage"
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="hero-glow-aura" aria-hidden="true" />
            <div className="orbit-ring orbit-ring--outer" aria-hidden="true" />
            <div className="orbit-ring orbit-ring--inner" aria-hidden="true" />

            <div className="profile-frame">
              <div className="profile-frame-inner">
                <img src="/images/bsd.png" alt="Burra Shiva Dikshitha" />
              </div>
            </div>

            <div className="floating-chip floating-chip--python">
              <FaPython />
              <span>Python</span>
            </div>

            <div className="floating-chip floating-chip--django">
              <SiDjango />
              <span>Django REST</span>
            </div>

            <div className="floating-chip floating-chip--react">
              <FaReact />
              <span>React</span>
            </div>

            <div className="floating-chip floating-chip--genai">
              <FaWandMagicSparkles />
              <span>Gen AI</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero-scroll-indicator"
        aria-label="Scroll to About section"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <span className="scroll-mouse" aria-hidden="true">
          <span className="scroll-mouse-wheel" />
        </span>
        <span>Scroll</span>
      </motion.a>
    </section>
  );
}
