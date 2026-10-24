"use client";

import React from "react";
import {motion} from "motion/react";
import {usePrefersReducedMotion} from "@/shared/hooks/usePrefersReducedMotion";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  container?: boolean;
  tone?: "dark" | "light";
}

export function Section({
  id,
  children,
  className = "",
  container = true,
  tone,
}: SectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  const toneClass =
    tone === "dark"
      ? "section-band-dark"
      : tone === "light"
        ? "section-band-light"
        : "";

  const content = container ? (
    <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
      {children}
    </div>
  ) : (
    children
  );

  if (reducedMotion) {
    return (
      <section
        id={id}
        className={`scroll-mt-24 bg-background text-foreground py-16 md:py-24 ${toneClass} ${className}`}
      >
        {content}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={`scroll-mt-24 bg-background text-foreground py-16 md:py-24 ${toneClass} ${className}`}
      initial={{opacity: 0, y: 16}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.18}}
      transition={{duration: 0.45, ease: "easeOut"}}
    >
      {content}
    </motion.section>
  );
}
