import React from "react";
import { Experience } from "@/types/experience.types";

interface ExperienceItemProps {
  experience: Experience;
  isOpen: boolean;
  onToggle: () => void;
}

export function ExperienceItem({
  experience,
  isOpen,
  onToggle,
}: ExperienceItemProps) {
  return (
    <article
      className={`experience-item ${isOpen ? "is-open" : ""}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="experience-period">{experience.period}</span>
        <span className="experience-role">{experience.role}</span>
        <span className="experience-company">{experience.company}</span>
        <span className="experience-toggle" aria-hidden="true">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      <div className="experience-detail">
        <div>
          <span className="detail-label">ATUAÇÃO</span>
          <p>{experience.description}</p>
        </div>
        <div>
          <span className="detail-label">CONTRIBUIÇÃO</span>
          <p>{experience.contribution}</p>
        </div>
        <ul aria-label={`Tecnologias utilizadas na ${experience.company}`}>
          {experience.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
