import React from "react";
import Link from "next/link";
import { ArrowUp } from "@/components/common/ArrowIcon";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Link className="monogram" href="#inicio" aria-label="Voltar ao início">
          JB<span>/</span>
        </Link>
        <p>
          Desenvolvedor Full Stack
          <br />
          São Paulo · Brasil
        </p>
      </div>

      <div className="site-footer-meta">
        <span>© {currentYear} JOÃO BARBOSA · ARQUITETURA &amp; CÓDIGO</span>
        <a href="#inicio" className="back-to-top" aria-label="Voltar ao início da página">
          VOLTAR AO INÍCIO <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

