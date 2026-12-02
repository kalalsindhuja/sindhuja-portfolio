import React from "react";
import { education, awards } from "../data/profile";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section className="education-section section-pad" id="education">
      <div className="section-wrap">
        <SectionHeading number="05" eyebrow="EDUCATION & RECOGNITION" title="The foundations matter." />
        <div className="education-grid">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.degree}>
                <span>{item.level}</span><h3>{item.degree}</h3><p>{item.institution}</p>
              </article>
            ))}
          </div>
          <div className="awards-panel">
            <p className="awards-kicker">RECOGNITION</p>
            {awards.map((award) => (
              <article className="award-item" key={award.year}>
                <div><h3>{award.title}</h3>{award.detail && <p>{award.detail}</p>}</div>
                <span>{award.year}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
