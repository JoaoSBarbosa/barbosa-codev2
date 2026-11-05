import React from "react";
import { SkillCategory } from "@/types/skill.types";

interface SkillGroupProps {
  group: SkillCategory;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <article className="skill-group reveal">
      <div className="skill-heading">
        <span>{group.index}</span>
        <h3>{group.title}</h3>
      </div>
      <p>{group.description}</p>
      <ul aria-label={`Tecnologias em ${group.title}`}>
        {group.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

