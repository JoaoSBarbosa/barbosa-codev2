import { ExperienceCard } from "./components/experience-card";
import { Section } from "../../shared/layout/section/Section";
import { experiences } from "./data/experiences.data";

export function ExperienceSection() {
    return (
        <Section id="experiencia" tone="dark">
            <div className="mb-12 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                    Trajetória
                </p>
                <h2 className="text-3xl font-bold md:text-4xl">
                    Experiência Profissional
                </h2>
            </div>

            <div className="relative">
                {/* Linha central da timeline — visível apenas em desktop */}
                <div
                    className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-primary/40 via-primary/20 to-transparent md:block"
                    aria-hidden="true"
                />
                {experiences.map((experience, index) => (
                    <ExperienceCard
                        key={experience.id}
                        index={index}
                        {...experience}
                    />
                ))}
            </div>
        </Section>
    );
}
