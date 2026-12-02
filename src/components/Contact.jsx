import React from "react";
import { profile } from "../data/profile";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function Contact() {
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="section-wrap contact-wrap">
        <SectionHeading
          number="06"
          eyebrow="LET'S CONNECT"
          title={<>Have something<br />interesting in mind<span>?</span></>}
          description="For opportunities, collaborations or a good conversation about building software, I'd be happy to hear from you."
        />
        <div className="contact-card">
          <div className="contact-main">
            <span className="contact-label">START A CONVERSATION</span>
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<Icon name="arrow" size={23} /></a>
            <p>Based in {profile.location}</p>
          </div>
          <div className="contact-meta">
            <a href={`tel:${profile.phone}`}><span>PHONE</span><strong>---</strong></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>Connect with me ↗</strong></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>PROFILE</span><strong>LinkedIn ↗</strong></a>
          </div>
        </div>
      </div>
    </section>
  );
}
