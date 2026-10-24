import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Badge } from "./Badge";
import { GithubIcon } from "src/shared/components/icons/brand-icons";

interface ProjectCardProps {
    id?: number;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    githubUrl?: string;
    demoUrl?: string;
}

export function ProjectCard({
    title,
    description,
    image,
    technologies,
    githubUrl,
    demoUrl,
}: ProjectCardProps) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card will-change-transform transition-all duration-200 ease-out hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl">
            {/* Imagem de capa */}
            <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                    src={image}
                    alt={`Prévia do projeto ${title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    quality={75}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                />
                {/* Links flutuantes no hover */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver código-fonte de ${title}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/35"
                        >
                            <GithubIcon className="h-5 w-5" />
                        </a>
                    )}
                    {demoUrl && (
                        <a
                            href={demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ver demonstração de ${title}`}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/35"
                        >
                            <ExternalLink className="h-5 w-5" />
                        </a>
                    )}
                </div>
            </div>

            {/* Conteúdo */}
            <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-base font-semibold">{title}</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {description}
                </p>

                {/* Badges de tecnologias */}
                <div className="mb-4 flex flex-wrap gap-1.5">
                    {technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                        </Badge>
                    ))}
                    {technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                            +{technologies.length - 4}
                        </Badge>
                    )}
                </div>

                {/* Links de rodapé do card */}
                {(githubUrl || demoUrl) && (
                    <div className="flex gap-4 border-t border-border pt-4">
                        {githubUrl && (
                            <a
                                href={githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                                aria-label={`Ver código-fonte de ${title}`}
                            >
                                <GithubIcon className="h-3.5 w-3.5" />
                                Código
                            </a>
                        )}
                        {demoUrl && (
                            <a
                                href={demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                                aria-label={`Ver demonstração de ${title}`}
                            >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Demo ao vivo
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
