import { ProjectCard } from "../../shared/components/ProjectCard";
import { Section } from "../../shared/layout/section/Section";
import { projects, projectsSectionInfo } from "@/sections/projects/data/projects.data";
import { Button } from "../../shared/components/Button";
import { ArrowRight } from "lucide-react";

export function ProjectsSection() {
    const featuredProjects = projects.slice(0, 3);

    return (
        <Section id="projetos" tone="light">
            <div className="mb-12">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                    Portfólio
                </p>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold md:text-4xl">
                            {projectsSectionInfo.title}
                        </h2>
                        <p className="mt-3 max-w-xl text-base text-muted-foreground">
                            {projectsSectionInfo.description}
                        </p>
                    </div>
                    <Button
                        href="/projetos"
                        variant="outline"
                        size="sm"
                        className="shrink-0 border-primary/40 text-primary hover:border-primary hover:bg-primary/10"
                    >
                        Ver todos
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                    <ProjectCard key={project.id} {...project} />
                ))}
            </div>

            <div className="mt-10 flex justify-center md:hidden">
                <Button href="/projetos" variant="outline" size="lg">
                    Ver todos os projetos
                    <ArrowRight className="h-5 w-5" />
                </Button>
            </div>
        </Section>
    );
}
