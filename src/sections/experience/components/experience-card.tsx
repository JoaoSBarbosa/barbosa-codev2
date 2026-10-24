import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

interface ExperienceCardProps {
    company: string;
    position: string;
    period: string;
    description: string;
    index: number;
    side: "left" | "right";
}

export function ExperienceCard({
    company,
    position,
    period,
    description,
    side,
}: ExperienceCardProps) {
    const isLeft = side === "left";

    return (
        <article
            className={`relative mb-8 flex flex-col gap-4 last:mb-0 md:mb-12 md:items-start md:gap-0 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
            }`}
        >
            {/* Card de conteúdo */}
            <div className="w-full flex-1 md:max-w-[calc(50%-2.5rem)]">
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow duration-200 hover:shadow-lg">
                    {/* Cabeçalho */}
                    <div className="mb-4 flex items-start gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                            <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold leading-tight">{position}</h3>
                            <p className="mt-0.5 text-sm font-medium text-primary">{company}</p>
                        </div>
                    </div>

                    {/* Descrição */}
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                        {description.trim()}
                    </p>

                    {/* Período */}
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                        <span className="text-xs text-muted-foreground">{period}</span>
                    </div>
                </div>
            </div>

            {/* Marcador da timeline — desktop */}
            <div className="relative mx-5 hidden flex-shrink-0 items-center justify-center md:flex">
                <div className="h-4 w-4 rounded-full border-4 border-background bg-primary ring-4 ring-primary/20" />
            </div>

            {/* Espaço reservado do lado oposto */}
            <div className="hidden flex-1 md:block md:max-w-[calc(50%-2.5rem)]" aria-hidden="true" />
        </article>
    );
}
