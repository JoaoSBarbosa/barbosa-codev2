import React from "react";
import { Project } from "@/types/project.types";
import { ArrowUpRight } from "@/components/common/ArrowIcon";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectItemProps {
  project: Project;
}

export function ProjectItem({ project }: ProjectItemProps) {
  return (
    <article className="project">
      <div className="project-heading">
        <span className="project-number">{project.number}</span>
        <div>
          <p>{project.type}</p>
          <h3>{project.name}</h3>
        </div>
      </div>

      <ProjectPreview project={project} />

      <div className="project-info">
        <div>
          <span className="detail-label">SOBRE</span>
          <p>{project.description}</p>
        </div>

        <div>
          <span className="detail-label">PROBLEMA</span>
          <p>{project.problem}</p>
        </div>

        <ul aria-label={`Tecnologias do projeto ${project.name}`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-links">
          {project.code && (
            <a
              href={project.code}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código-fonte do ${project.name} no GitHub`}
            >
              <span>Código</span>
              <ArrowUpRight />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir demonstração online do ${project.name}`}
            >
              <span>Abrir projeto</span>
              <ArrowUpRight />
            </a>
          )}

          {!project.code && !project.demo && (
            <span>Estudo de interface</span>
          )}
        </div>
      </div>
    </article>
  );
}

