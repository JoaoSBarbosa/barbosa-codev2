import React from "react";
import { SectionIntro } from "@/components/common/SectionIntro";
import { skills } from "@/data/skills.data";
import { SkillGroup } from "./SkillGroup";

export function SkillsSection() {
  return (
    <section
      className="skills section"
      id="competencias"
      aria-labelledby="skills-title"
    >
      <SectionIntro
        index="04"
        eyebrow="Campo de atuação"
        title={
          <>
            Tecnologias organizadas
            <br />
            por <em>responsabilidade.</em>
          </>
        }
      />

      <div className="skills-grid" id="skills-title">
        {skills.map((group) => (
          <SkillGroup key={group.title} group={group} />
        ))}
      </div>
    </section>
  );
}

