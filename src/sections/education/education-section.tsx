import { Award, BriefcaseBusiness, GraduationCap, type LucideIcon } from "lucide-react";
import { Section } from "../../shared/layout/section/Section";
import { educationItems } from "@/sections/education/data/education-items.data";

const educationIcons: Record<string, LucideIcon> = {
    graduation: GraduationCap,
    award: Award,
    briefcaseBusiness: BriefcaseBusiness,
};

export function EducationSection() {
    return (
        <Section id="formacao" tone="light">
            <div className="mb-12">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                    Qualificações
                </p>
                <h2 className="text-3xl font-bold md:text-4xl">
                    Formação &amp; Certificações
                </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {educationItems.map((item) => {
                    const Icon = educationIcons[item.icon];

                    return (
                        <article
                            key={item.id}
                            className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                        >
                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-200 group-hover:bg-primary/20">
                                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                            </div>
                            <h3 className="mb-2 flex-1 text-sm font-semibold leading-snug">
                                {item.title}
                            </h3>
                            <p className="mb-1 text-sm font-medium text-primary">
                                {item.organization}
                            </p>
                            <p className="text-xs text-muted-foreground">{item.period}</p>
                        </article>
                    );
                })}
            </div>
        </Section>
    );
}
