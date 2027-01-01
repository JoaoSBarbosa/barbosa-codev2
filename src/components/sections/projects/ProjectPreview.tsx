import React from "react";
import Image from "next/image";
import { Project } from "@/types/project.types";

interface ProjectPreviewProps {
  project: Project;
}

export function ProjectPreview({ project }: ProjectPreviewProps) {
  const { name, image, imageAlt, displayType = "browser", demo } = project;

  // Clean URL or domain for the browser header
  const domainUrl = demo
    ? demo.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${name.toLowerCase().replace(/\s+/g, "")}.dev`;

  // 1. Diagram / Architecture Preview (Microservices, JBCatalog API)
  if (displayType === "diagram" && image) {
    return (
      <div
        className="mockup mockup-browser"
        aria-label={`Diagrama de arquitetura do projeto ${name}`}
      >
        <div className="browser-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="browser-title">
            {domainUrl.toUpperCase()} · ARQUITETURA
          </span>
          <span className="browser-tag">DISTRIBUÍDO</span>
        </div>

        <div className="diagram-stage">
          <Image
            src={image}
            alt={imageAlt || `Arquitetura do projeto ${name}`}
            width={1495}
            height={577}
            sizes="(max-width: 768px) 100vw, 1100px"
            loading="lazy"
            className="diagram-image"
          />
        </div>
      </div>
    );
  }

  // 2. Contained Brand Card (Bikcraft 400x400 - displayed crisp at true native resolution)
  if (displayType === "card" && image) {
    return (
      <div
        className="mockup mockup-browser"
        aria-label={`Prévia do projeto ${name}`}
      >
        <div className="browser-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="browser-title">
            {domainUrl.toUpperCase()} · ESTUDO
          </span>
          <span className="browser-tag">INTERFACE</span>
        </div>

        <div className="brand-stage">
          <div className="brand-card">
            <Image
              src={image}
              alt={imageAlt || `Identidade visual do ${name}`}
              width={340}
              height={340}
              loading="lazy"
              className="brand-image"
            />
            <div className="brand-card-footer">
              <span>{name.toUpperCase()}</span>
              <i>·</i>
              <span>DESIGN &amp; CODING</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. Desktop Full-Resolution Browser View (DevStore, PlayCineJB, Beerfanstore, ByFanstore)
  if (image) {
    return (
      <div
        className="mockup mockup-browser"
        aria-label={`Interface do projeto ${name}`}
      >
        <div className="browser-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="browser-title">
            {domainUrl}
          </span>
          <span className="browser-tag">PRODUÇÃO</span>
        </div>

        <div className="browser-viewport">
          <Image
            src={image}
            alt={imageAlt || `Captura de tela em alta resolução do projeto ${name}`}
            fill
            sizes="(max-width: 768px) 100vw, 1100px"
            loading="lazy"
            className="browser-screenshot-scroll"
          />
          <div className="browser-overlay" aria-hidden="true" />
          <div className="scroll-hint-pill" aria-hidden="true">
            <span>PASSE O MOUSE PARA PERCORRER</span>
            <span className="hint-arrow">↓</span>
          </div>
        </div>
      </div>
    );
  }

  // Fallback if no image is available
  return (
    <div className="mockup mockup-browser">
      <div className="browser-bar">
        <div className="browser-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="browser-title">{name}</span>
        <span className="browser-tag">EM BREVE</span>
      </div>
      <div className="diagram-stage">
        <p className="font-mono text-xs text-muted-foreground">Prévia em preparação</p>
      </div>
    </div>
  );
}
