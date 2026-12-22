import { motion } from "framer-motion";
import { GraduationCap, Calendar, Building2 } from "lucide-react";

export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="aurora-orb aurora-orb--cyan" aria-hidden="true" />

      <div className="section-inner">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Academic Background</span>
          <h2>
            My <span>Education</span>
          </h2>
          <p>
            Building strong computer science and cybersecurity fundamentals.
          </p>
        </motion.div>

        <div className="education-timeline">
          <span className="education-timeline-dot" aria-hidden="true" />

          <motion.article
            className="education-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="education-icon-wrap" aria-hidden="true">
              <GraduationCap size={32} />
            </div>

            <div>
              <span className="education-date">
                <Calendar size={13} /> 2023 – 2027
              </span>
              <h3>Bachelor of Technology (B.Tech)</h3>
              <h4>Computer Science and Engineering (Cyber Security)</h4>
              <p className="education-college">
                <Building2 size={16} /> Narasimha Reddy Engineering College
              </p>

              <div className="education-cgpa-box">
                <div className="education-cgpa-head">
                  <span>Cumulative Grade Point Average</span>
                  <strong>8.23 / 10</strong>
                </div>
                <div className="cgpa-track" aria-label="CGPA 8.23 out of 10">
                  <motion.div
                    className="cgpa-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: "82.3%" }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
