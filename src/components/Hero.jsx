import React from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid section-wrap">
        <div className="hero-copy">
          <div className="availability"><span /> SOFTWARE ENGINEER <i /> HYDERABAD, INDIA</div>
          <p className="hero-greeting">Hello, I'm Sindhuja</p>
          <h1>Turning complex<br /><em>ideas into</em><br />usable products<span>.</span></h1>
          <p className="hero-description">
            Senior Software Engineer with 6+ years of experience building enterprise
            web applications with React, Angular and API-driven architectures.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <Icon name="arrow" size={16} /></a>
            <a className="button button-quiet" href="#contact">Let's connect</a>
          </div>
          <div className="hero-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" size={13} /></a>
            <a href={`mailto:${profile.email}`}>Email <Icon name="arrow" size={13} /></a>
            <span>6+ YEARS EXPERIENCE</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85"
              alt="A developer workspace with a laptop and code editor"
            />
            <div className="photo-overlay" />
            <div className="photo-caption"><span>01 / 04</span><strong>Thoughtful engineering.<br />Practical outcomes.</strong></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Icon name="code" /></span><span><strong>Frontend</strong><small>React · Angular</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon note-green"><Icon name="layers" /></span><span><strong>API integration</strong><small>Connecting the pieces</small></span></div>
          <div className="hero-stamp">BUILD<br />WITH<br />PURPOSE</div>
        </div>
      </div>
      <div className="hero-bottom section-wrap">
        <span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>PORTFOLIO — 2026</span>
      </div>
    </section>
  );
}
