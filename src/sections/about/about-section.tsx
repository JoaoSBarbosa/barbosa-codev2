import { ArrowRight, Code2, Database, type LucideIcon, Wrench } from "lucide-react";
import { Section } from "@/shared/layout/section/Section";
import { competencies } from "@/sections/about/data/competencies.data";
import { Button } from "@/shared/components/Button";
import { aboutParagraphs } from "./data/competencies.data";

const competencyIcons: Record<string, LucideIcon> = {
  code: Code2,
  database: Database,
  wrench: Wrench,
};

export function AboutSection() {
  return (
    <Section id="sobre" tone="light">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        {/* Texto principal */}
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Sobre mim
          </p>
          <h2 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
            Desenvolvedor fullstack com foco em resultado
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <Button
              variant="outline"
              size="lg"
              href="/sobre"
              className="border-primary/40 text-primary shadow-sm hover:border-primary hover:bg-primary/10"
            >
              Conhecer trajetória completa
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Cards de competências */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary">
            Principais competências
          </p>
          <div className="flex flex-col gap-4">
            {competencies.map((item) => {
              const Icon = competencyIcons[item.icon];
              return (
                <article
                  key={item.id}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-shadow duration-200 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-semibold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
