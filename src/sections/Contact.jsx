import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, MapPin, Copy, Check, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "./Contact.css";

const EMAIL = "shivadikshithaburra0@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="aurora-orb aurora-orb--violet" aria-hidden="true" />
      <div className="aurora-orb aurora-orb--cyan" aria-hidden="true" />

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-heading contact-heading">
          <span className="section-badge">Get in Touch</span>
          <h2>
            Let&apos;s Build Something <span>Great Together.</span>
          </h2>
          <p>
            I&apos;m always excited to connect, explore new opportunities,
            collaborate on impactful projects, and learn emerging technologies.
            Have an idea or role in mind? Let&apos;s talk!
          </p>
        </div>

        <div className="contact-cards">
          <a href={`mailto:${EMAIL}`} className="contact-card">
            <span className="contact-card-icon" aria-hidden="true">
              <Mail size={22} />
            </span>
            <div className="contact-card-text">
              <h3>Email Me</h3>
              <p>{EMAIL}</p>
            </div>
            <ArrowUpRight className="contact-card-arrow" size={18} />
          </a>

          <a
            href="https://github.com/Dikshithab"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-card-icon contact-card-icon--cyan" aria-hidden="true">
              <FaGithub size={22} />
            </span>
            <div className="contact-card-text">
              <h3>GitHub</h3>
              <p>github.com/Dikshithab</p>
            </div>
            <ArrowUpRight className="contact-card-arrow" size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/burra-shiva-dikshitha-353173350/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span className="contact-card-icon contact-card-icon--pink" aria-hidden="true">
              <FaLinkedinIn size={20} />
            </span>
            <div className="contact-card-text">
              <h3>LinkedIn</h3>
              <p>Let&apos;s connect professionally</p>
            </div>
            <ArrowUpRight className="contact-card-arrow" size={18} />
          </a>
        </div>

        <div className="contact-cta-row">
          <a href={`mailto:${EMAIL}`} className="primary-btn contact-main-cta">
            <Send size={16} /> Send a Message
          </a>

          <button
            type="button"
            className="secondary-btn"
            onClick={handleCopyEmail}
          >
            {copied ? (
              <>
                <Check size={16} /> Email Copied!
              </>
            ) : (
              <>
                <Copy size={16} /> Copy Email
              </>
            )}
          </button>
        </div>

        <div className="contact-location">
          <span className="contact-location-item">
            <MapPin size={16} /> Hyderabad, India
          </span>
          <span className="contact-divider" aria-hidden="true">•</span>
          <span className="contact-location-item">
            <span className="availability-dot" aria-hidden="true" />
            Open to opportunities
          </span>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
