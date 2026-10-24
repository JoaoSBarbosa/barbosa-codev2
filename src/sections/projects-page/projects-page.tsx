import { ArrowLeft } from "lucide-react";
import { Button } from "../../shared/components/Button";
import { ProjectCard } from "../../shared/components/ProjectCard";
import { Section } from "../../shared/layout/section/Section";
import { projects } from "@/sections/projects/data/projects.data";

export function ProjectsPage() {
    return (
        <>
            {/* Cabeçalho da página */}
            <Section className="bg-gradient-to-b from-background to-muted/30">
                <div className="max-w-4xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                        Portfólio
                    </p>
                    <h1 className="mb-6 text-4xl font-bold leading-[1.12] tracking-tight text-foreground md:text-5xl lg:text-6xl">
                        Projetos completos, estudos e soluções desenvolvidas
                    </h1>
                    <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                        Uma área dedicada para reunir todos os projetos sem sobrecarregar a
                        página inicial. Aqui estão trabalhos em produção, estudos técnicos,
                        experimentos e soluções criadas ao longo da carreira.
                    </p>
                    <Button href="/#projetos" variant="outline" size="lg">
                        <ArrowLeft className="h-5 w-5" />
                        Voltar aos destaques
                    </Button>
                </div>
            </Section>

            {/* Grid de projetos */}
            <Section className="bg-background">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} {...project} />
                    ))}
                </div>
            </Section>
        </>
    );
}
