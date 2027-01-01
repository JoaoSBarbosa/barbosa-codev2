"use client";

import React, { useState } from "react";
import { SectionIntro } from "@/components/common/SectionIntro";
import { experiences } from "@/data/experiences.data";
import { ExperienceItem } from "./ExperienceItem";

export function ExperienceSection() {
  const [openExperience, setOpenExperience] = useState<number>(0);

  const handleToggle = (index: number) => {
    setOpenExperience((current) => (current === index ? -1 : index));
  };

  return (
    <section
      className="experience section section-dark"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <SectionIntro
        index="02"
        eyebrow="Registro de trajetória"
        headingId="experience-title"
        title={
          <>
            Experiência construída
            <br />
            em <em>camadas.</em>
          </>
        }
      />

      <div className="experience-list reveal">
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={`${experience.company}-${experience.period}`}
            experience={experience}
            isOpen={openExperience === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </section>
  );
}
