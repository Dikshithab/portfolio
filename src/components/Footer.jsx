import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "./Footer.css";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-glow-line" aria-hidden="true" />

      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="footer-logo" onClick={scrollToTop}>
              <span className="logo-mark" aria-hidden="true">SD</span>
              <span>
                SHIVA<span className="logo-accent"> DIKSHITHA</span>
              </span>
            </a>
            <p className="footer-text">
              Python Full Stack Developer, AI &amp; Generative AI enthusiast, and
              Cybersecurity undergraduate — building with curiosity and growing
              with every project.
            </p>
          </div>

          <div className="footer-socials" aria-label="Social links">
            <a
              href="https://github.com/Dikshithab"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/burra-shiva-dikshitha-353173350/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={17} />
            </a>

            <a
              href="mailto:shivadikshithaburra0@gmail.com"
              aria-label="Email Burra Shiva Dikshitha"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} Burra Shiva Dikshitha. All rights reserved.
          </p>

          <a href="#home" className="back-to-top" onClick={scrollToTop}>
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
