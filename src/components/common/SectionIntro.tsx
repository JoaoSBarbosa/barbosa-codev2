import React from "react";

interface SectionIntroProps {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  id?: string;
  headingId?: string;
}

export function SectionIntro({ index, eyebrow, title, id, headingId }: SectionIntroProps) {
  return (
    <header className="section-intro reveal" id={id}>
      <span className="section-number">{index}</span>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 id={headingId}>{title}</h2>
    </header>
  );
}
