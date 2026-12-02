import React from "react";
export default function SectionHeading({ number, eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <div className="section-kicker">
        {number && <span className="section-number">{number}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
