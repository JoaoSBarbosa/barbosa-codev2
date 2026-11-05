import React from "react";
import { HeroMeta } from "./HeroMeta";
import { SystemMap } from "./SystemMap";
import { HeroSocial } from "./HeroSocial";
import { ArrowDown } from "@/components/common/ArrowIcon";

export function HeroSection() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <HeroMeta />

      <h1 id="hero-title" className="hero-name">
        <span className="name-first">João</span>
        <span className="name-last">Barbosa</span>
      </h1>

      <div className="hero-bottom">
        <SystemMap />

        <div className="hero-copy reveal">
          <p>
            Desenvolvo sistemas web entre backend confiável, interfaces
            claras e decisões técnicas que sustentam produtos em evolução.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#projetos">
              <span>Ver projetos</span>
              <ArrowDown />
            </a>
            <a className="text-link" href="#experiencia">
              Percorrer trajetória
            </a>
          </div>
        </div>

        <HeroSocial />
      </div>

      <div className="scroll-note" aria-hidden="true">
        <span>ROLE PARA EXPLORAR</span>
        <ArrowDown />
      </div>
    </section>
  );
}

