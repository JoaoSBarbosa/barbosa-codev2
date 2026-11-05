import React from "react";
import { socialLinks } from "@/data/social.data";
import { ContactChannel } from "./ContactChannel";

export function ContactSection() {
  return (
    <section
      className="contact section section-signal"
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className="contact-top reveal">
        <span>05 / PRÓXIMA CONVERSA</span>
        <span>ABERTO A OPORTUNIDADES PROFISSIONAIS</span>
      </div>

      <h2 id="contact-title" className="reveal">
        Vamos construir
        <br />
        algo que <em>permaneça?</em>
      </h2>

      <p className="contact-copy reveal">
        Para oportunidades técnicas, posições plenas/sênior ou conversas sobre
        arquitetura e produto, escolha o canal mais conveniente.
      </p>

      <div className="contact-links">
        {socialLinks.map((channel) => (
          <ContactChannel key={channel.label} channel={channel} />
        ))}
      </div>
    </section>
  );
}

