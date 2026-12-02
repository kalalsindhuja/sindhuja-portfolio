import React from "react";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";

const strengths = [
  { number: "01", title: "Product thinking", text: "Understanding the user flow and the product need behind a feature." },
  { number: "02", title: "Reliable interfaces", text: "Building reusable UI and connecting it cleanly with backend APIs." },
  { number: "03", title: "Team delivery", text: "Working closely with engineering, design and product teams." }
];

export default function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="section-wrap">
        <SectionHeading
          number="01"
          eyebrow="A LITTLE ABOUT ME"
          title={<>Engineering is more<br />than writing code.</>}
          description="I care about how a feature works, how it fits into the product and how easy it is to maintain."
        />
        <div className="about-layout">
          <div className="about-copy">
            <p className="about-lead">{profile.summary}</p>
            <p>
              At Kore.ai, I've worked across two product environments — from React-based
              collaboration experiences in Workspace.ai to frontend development for an
              enterprise Agentic AI platform. The common thread has been building useful
              interfaces, integrating services and working through real product requirements.
            </p>
            <a className="inline-link" href="#experience">See my experience <span>↗</span></a>
          </div>
          <div className="strength-list">
            {strengths.map((item) => (
              <article className="strength-item" key={item.number}>
                <span>{item.number}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
                <b>↗</b>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
