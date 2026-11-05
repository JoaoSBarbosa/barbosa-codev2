import React from "react";

export function SkipLink({ targetId = "conteudo" }: { targetId?: string }) {
  return (
    <a className="skip-link" href={`#${targetId}`}>
      Ir para o conteúdo principal
    </a>
  );
}

