import { Code2, Database, type LucideIcon, Wrench } from "lucide-react";
import { Badge } from "../../shared/components/Badge";
import { Section } from "../../shared/layout/section/Section";
import { technologyGroups } from "@/sections/skills/data/technology-groups.data";

const groupIcons: Record<string, LucideIcon> = {
    code: Code2,
    database: Database,
    wrench: Wrench,
};

export function SkillsSection() {
    return (
        <Section id="tecnologias" tone="dark">
            <div className="mb-12 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                    Stack técnico
                </p>
                <h2 className="text-3xl font-bold md:text-4xl">
                    Tecnologias &amp; Ferramentas
                </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {technologyGroups.map((group) => {
                    const Icon = groupIcons[group.icon];

                    return (
                        <article
                            key={group.id}
                            className="group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                        >
                            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors duration-200 group-hover:bg-primary/20">
                                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                            </div>
                            <h3 className="mb-4 text-lg font-semibold">{group.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <Badge key={item} variant="secondary">
                                        {item}
                                    </Badge>
                                ))}
                            </div>
                        </article>
                    );
                })}
            </div>
        </Section>
    );
}
