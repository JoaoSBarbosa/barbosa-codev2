"use client";

import React, { useState } from "react";
import { SectionIntro } from "@/components/common/SectionIntro";
import { featuredProjects, additionalProjects } from "@/data/projects.data";
import { ArrowUpRight } from "@/components/common/ArrowIcon";
import { ProjectItem } from "./ProjectItem";

export function ProjectsSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      className="projects section"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <SectionIntro
        index="03"
        eyebrow="Selected systems"
        headingId="projects-title"
        title={
          <>
            Projetos feitos para
            <br />
            <em>resolver e demonstrar.</em>
          </>
        }
      />

      <p className="projects-intro reveal">
        Uma seleção de aplicações públicas. Cada projeto combina decisões de
        produto, interface e implementação com código limpo.
      </p>

      <div className="project-list reveal">
        {featuredProjects.map((project) => (
          <ProjectItem key={project.name} project={project} />
        ))}

        {showMore &&
          additionalProjects.map((project) => (
            <ProjectItem key={project.name} project={project} />
          ))}
      </div>

      <div className="projects-actions">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          aria-expanded={showMore}
          className="toggle-more-projects-btn"
        >
          <span>
            {showMore
              ? "− Mostrar menos projetos"
              : "+ Ver mais projetos & APIs"}
          </span>
        </button>

        <a
          className="all-projects-link"
          href="https://github.com/JoaoSBarbosa?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Explorar repositórios no GitHub</span>
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

