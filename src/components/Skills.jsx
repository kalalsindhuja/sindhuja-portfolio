import React from "react";
import { useState } from "react";
import { skills } from "../data/profile";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section className="skills-section section-pad" id="skills">
      <div className="section-wrap">
        <SectionHeading
          number="04"
          eyebrow="TECHNICAL TOOLKIT"
          title="The skills behind the screen."
          description="Explore the technologies and practices I use across frontend development, application architecture and delivery."
        />
        <div className="skills-explorer">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {skills.map((group, index) => (
              <button
                type="button"
                role="tab"
                id={`skill-tab-${index}`}
                aria-selected={active === index}
                aria-controls="skill-panel"
                className={active === index ? "skill-tab active" : "skill-tab"}
                onClick={() => setActive(index)}
                key={group.category}
              >
                <span>0{index + 1}</span>{group.category}<b>↗</b>
              </button>
            ))}
          </div>
          <div className="skill-panel" id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`}>
            <div className="skill-panel-heading"><span>AREA 0{active + 1}</span><Icon name="layers" size={23} /></div>
            <h3>{skills[active].category}</h3>
            <p>{skills[active].description}</p>
            <div className="skill-pills">
              {skills[active].items.map((item) => <span key={item}>{item}</span>)}
            </div>
            <div className="skill-panel-foot"><span>{skills[active].items.length} SKILLS & TOOLS</span><span>SELECT A CATEGORY TO EXPLORE</span></div>
          </div>
        </div>
        <div className="learning-strip"><span className="learning-dot" /><div><strong>Currently learning</strong><p>Preparing for Google Cloud Platform (GCP) certification.</p></div><span className="learning-arrow">↗</span></div>
      </div>
    </section>
  );
}
