"use client";

import React from "react";
import { navItems } from "@/data/navigation.data";
import { useScrollSpy } from "@/hooks/use-scroll-spy";
import { useIntersectionReveal } from "@/hooks/use-intersection-reveal";
import { SkipLink } from "@/components/common/SkipLink";
import { VisitTracker } from "@/components/common/VisitTracker";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { ExperienceSection } from "@/components/sections/experience/ExperienceSection";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";

const sectionIds = ["inicio", ...navItems.map((item) => item.id)];

export default function App() {
  const activeSection = useScrollSpy(sectionIds, "inicio");
  useIntersectionReveal(".reveal", 0.1);

  return (
    <>
      <VisitTracker />
      <SkipLink />
      <Header navItems={navItems} activeSection={activeSection} />

      <main id="conteudo">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
