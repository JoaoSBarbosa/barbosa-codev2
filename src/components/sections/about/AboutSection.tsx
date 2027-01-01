import React from "react";
import { SectionIntro } from "@/components/common/SectionIntro";
import { PrinciplesList } from "./PrinciplesList";

export function AboutSection() {
  return (
    <section className="about section" id="sobre" aria-labelledby="about-title">
      <SectionIntro
        index="01"
        eyebrow="Como trabalho"
        headingId="about-title"
        title={
          <>
            Do problema real
            <br />
            ao sistema <em>que permanece.</em>
          </>
        }
      />

      <div className="about-grid">
        <p className="about-lead reveal">
          Sou Desenvolvedor Full Stack Pleno com mais de quatro anos
          construindo aplicações web e sistemas corporativos.
        </p>

        <div className="about-copy reveal">
          <p>
            Minha atuação conecta backend, frontend e infraestrutura.
            Trabalho com APIs, integrações, mensageria, regras de negócio e
            interfaces responsivas — sempre buscando clareza, desempenho e
            manutenção sustentável.
          </p>
          <p>
            Mais do que escolher tecnologias, procuro entender o contexto,
            reduzir complexidade desnecessária e construir soluções que
            continuem fazendo sentido conforme o produto evolui.
          </p>
          <p>
            Tenho vivência prática em ambientes corporativos críticos utilizando{" "}
            <strong>Java (Spring Boot)</strong> e <strong>C# (.NET)</strong>,
            com mensageria em <strong>RabbitMQ</strong> e bancos relacionais
            robustos como PostgreSQL e SQL Server, combinados a frontends modernos
            com <strong>React, Next.js e TypeScript</strong>.
          </p>
        </div>
      </div>

      <PrinciplesList />
    </section>
  );
}
