import React from "react";
import { projects } from "../data/profile";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

function ProjectVisual({ project }) {
  return (
    <div className={`project-visual ${project.visual}`}>
      <div className="visual-topline"><span>CASE STUDY / {project.number}</span><Icon name="arrow" size={17} /></div>
      {project.visual === "visual-ai" && (
        <div className="ai-visual-art">
          <div className="ai-orbit orbit-one" /><div className="ai-orbit orbit-two" />
          <div className="ai-core">AI</div>
          <span className="orbit-label label-one">AGENTS</span><span className="orbit-label label-two">WORKFLOWS</span><span className="orbit-label label-three">LLMs</span>
        </div>
      )}
      {project.visual === "visual-workspace" && (
        <div className="workspace-art">
          <div className="mock-window"><div className="mock-bar"><i /><i /><i /></div><div className="mock-body"><div className="mock-sidebar"><b /><b /><b /><b /></div><div className="mock-content"><span /><span /><span /><div className="mock-cards"><i /><i /><i /></div><span /></div></div></div>
        </div>
      )}
      {project.visual === "visual-delivery" && (
        <div className="delivery-art"><div className="delivery-step"><i>01</i><b>Build</b></div><span /><div className="delivery-step"><i>02</i><b>Test</b></div><span /><div className="delivery-step"><i>03</i><b>Release</b></div></div>
      )}
      <div className="visual-title">{project.title}</div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-card-body">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <details className="project-details">
          <summary>Explore my contributions <span>＋</span></summary>
          <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="projects-section section-pad" id="projects">
      <div className="section-wrap">
        <SectionHeading
          number="03"
          eyebrow="SELECTED WORK"
          title="Products I've helped shape."
          description="A closer look at the product environments and engineering work that have shaped my experience."
        />
        <div className="projects-grid">
          {projects.map((project) => <ProjectCard project={project} key={project.number} />)}
        </div>
      </div>
    </section>
  );
}
