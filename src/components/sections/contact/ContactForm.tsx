"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "@/components/common/ArrowIcon";

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-spam
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Não foi possível enviar sua mensagem. Tente novamente.");
        return;
      }

      setStatus("success");
      setFeedback("Mensagem enviada! Vou responder pelo e-mail informado assim que possível.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Falha de conexão ao enviar. Tente novamente em instantes.");
    }
  }

  return (
    <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-header">
        <span>MENSAGEM DIRETA</span>
        <span>SEM EXPOR E-MAIL PÚBLICO</span>
      </div>

      {/* Campo honeypot invisível para bloquear spam bots */}
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Nome</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={status === "sending"}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Seu e-mail</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={160}
            autoComplete="email"
            placeholder="voce@empresa.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "sending"}
          />
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-subject">Assunto</label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={140}
          placeholder="Ex.: Oportunidade Full Stack / Projeto"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          disabled={status === "sending"}
        />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Mensagem</label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          placeholder="Conte um pouco sobre a vaga, projeto ou ideia..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={status === "sending"}
        />
      </div>

      <div className="contact-form-actions">
        <button
          type="submit"
          className="contact-submit"
          disabled={status === "sending"}
        >
          <span>{status === "sending" ? "Enviando..." : "Enviar mensagem"}</span>
          <ArrowUpRight />
        </button>

        {feedback && (
          <p
            className={`contact-feedback ${status === "success" ? "is-success" : "is-error"}`}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
