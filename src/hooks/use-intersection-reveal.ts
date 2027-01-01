"use client";

import { useEffect } from "react";

export function useIntersectionReveal(selector = ".reveal", threshold = 0.12) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const revealElement = (el: Element) => {
      el.classList.add("is-visible");
      el.setAttribute("data-revealed", "true");
    };

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(selector).forEach(revealElement);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Garante que novos itens montados dinamicamente (ex.: "Ver mais projetos") também sejam revelados
    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [selector, threshold]);
}
