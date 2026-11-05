import React from "react";

interface SectionIntroProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  id?: string;
}

export function SectionIntro({ index, eyebrow, title, id }: SectionIntroProps) {
  return (
    <header className="section-intro reveal" id={id}>
      <span className="section-number">{index}</span>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
    </header>
  );
}

