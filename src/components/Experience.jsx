import React from "react";
import { experience } from "../data/profile";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function Experience() {
  return (
    <section className="experience-section section-pad" id="experience">
      <div className="section-wrap">
        <SectionHeading
          number="02"
          eyebrow="PROFESSIONAL JOURNEY"
          title="A little context behind the work."
          description="Six years at Kore.ai, contributing to products with different users, workflows and engineering needs."
        />
        <div className="timeline">
          {experience.map((job, index) => (
            <article className="timeline-item" key={job.project}>
              <div className="timeline-side">
                <span className="timeline-index">0{index + 1}</span>
                <span className="timeline-period">{job.period}</span>
                <span className="timeline-company">{job.company}</span>
              </div>
              <div className="timeline-content">
                <div className="timeline-heading">
                  <div><p className="job-role">{job.role} · {job.company}</p><h3>{job.project}</h3></div>
                  <span className="timeline-arrow"><Icon name="arrow" /></span>
                </div>
                <p className="job-description">{job.description}</p>
                <div className="responsibility-grid">
                  {job.points.map((point) => (
                    <div className="responsibility" key={point}><Icon name="check" size={15} /><span>{point}</span></div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
