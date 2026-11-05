import React from "react";
import { principles } from "@/data/principles.data";

export function PrinciplesList() {
  return (
    <div className="principles">
      {principles.map((item) => (
        <article className="principle reveal" key={item.number}>
          <span>{item.number}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </article>
      ))}
    </div>
  );
}

