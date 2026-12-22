import { motion } from "framer-motion";
import { Award, ShieldCheck, Sparkles, Database, Cpu, Coffee } from "lucide-react";

const certificates = [
  {
    name: "Programming in Java",
    provider: "NPTEL",
    detail: "Elite + Silver | 73% | 2025",
    badge: "Elite + Silver",
    icon: <Coffee size={22} />,
  },
  {
    name: "Generative AI",
    provider: "Infosys Springboard",
    detail: "Completed 2025",
    badge: "2025",
    icon: <Sparkles size={22} />,
  },
  {
    name: "SQL Basic",
    provider: "HackerRank",
    detail: "Verified Skill Certificate | 2026",
    badge: "2026",
    icon: <Database size={22} />,
  },
  {
    name: "Introduction to Cybersecurity",
    provider: "Cisco Networking Academy",
    detail: "Certification",
    badge: "Cisco",
    icon: <ShieldCheck size={22} />,
  },
  {
    name: "Operating Systems Basics",
    provider: "Cisco Networking Academy",
    detail: "Certification",
    badge: "Cisco",
    icon: <Cpu size={22} />,
  },
  {
    name: "Introduction to Modern AI",
    provider: "Cisco Networking Academy",
    detail: "Certification",
    badge: "Cisco",
    icon: <Award size={22} />,
  },
];

export default function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="aurora-orb aurora-orb--pink" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Continuous Learning</span>
          <h2>
            Certifications &amp; <span>Achievements</span>
          </h2>
          <p>
            Verified credentials spanning Java, Generative AI, SQL, operating
            systems, and cybersecurity.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="certificate-card"
              key={certificate.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="cert-card-top">
                <div className="cert-icon-pod" aria-hidden="true">
                  {certificate.icon}
                </div>
                <span className="cert-badge-pill">{certificate.badge}</span>
              </div>

              <h3>{certificate.name}</h3>
              <h4>{certificate.provider}</h4>
              <p>{certificate.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
