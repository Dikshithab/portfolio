import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <div className="navbar-wrap">
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
        <a href="#home" className="logo" onClick={() => handleLinkClick("home")}>
          <span className="logo-mark" aria-hidden="true">SD</span>
          <span>
            SHIVA<span className="logo-accent"> DIKSHITHA</span>
          </span>
        </a>

        <div className="nav-links" role="list">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                role="listitem"
                className={`nav-link-item ${isActive ? "active" : ""}`}
                onClick={() => handleLinkClick(item.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <a
            href="https://github.com/Dikshithab"
            target="_blank"
            rel="noreferrer"
            className="nav-icon-btn"
            aria-label="GitHub profile"
          >
            <FaGithub size={16} />
          </a>

          <a
            href="https://www.linkedin.com/in/burra-shiva-dikshitha-353173350/"
            target="_blank"
            rel="noreferrer"
            className="nav-icon-btn"
            aria-label="LinkedIn profile"
          >
            <FaLinkedinIn size={15} />
          </a>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.22 }}
                style={{ display: "grid", placeItems: "center" }}
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-drawer-link ${activeId === item.id ? "active" : ""}`}
                onClick={() => handleLinkClick(item.id)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}

            <div className="mobile-drawer-socials">
              <a
                href="https://github.com/Dikshithab"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={16} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/burra-shiva-dikshitha-353173350/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedinIn size={15} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
