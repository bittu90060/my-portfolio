import React from "react";
export default function Experience() {
  return (
    <section className="premium-experience">
      <span className="eyebrow">CAREER JOURNEY</span>
      <h2>Experience</h2>
      <div className="experience-line">
        <span className="experience-dot" />
        <div>
          <span className="status-pill">Ongoing</span>
          <h3>Full Stack Development Intern</h3>
          <p>MetaSkillGroup · November 2026 – Present</p>
          <p>
            Building and learning through responsive web development projects.
          </p>
        </div>
      </div>
      <div className="experience-line auspify-entry">
        <span className="experience-dot" />
        <div>
          <span className="status-pill">Completed</span>
          <h3>Full Stack Development Intern</h3>
          <p>Auspify Technologies · October 2026 – November 2026</p>
          <p>Internship completion certificate issued on 4 November 2026.</p>
          <a
            className="certificate-link"
            href={process.env.PUBLIC_URL + "/certificates/auspify.pdf"}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Certificate ↗
          </a>
        </div>
      </div>
    </section>
  );
}
