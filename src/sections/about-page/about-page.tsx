import Image from "next/image";
import { ArrowLeft, ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { Button } from "../../shared/components/Button";
import { Section } from "../../shared/layout/section/Section";
import {
    aboutIntro,
    careerMoments,
    educationMoment,
    studyFocusItems,
} from "@/sections/about-page/data/about-page.data";
import { CareerTimelineCard } from "@/sections/about-page/components/career-timeline-card";
import { hero } from "@/sections/hero/data/hero.data";

export function AboutPage() {
    return (
        <>
            {/* Seção de introdução */}
            <Section className="bg-gradient-to-b from-background to-muted/30">
                <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                    <div className="max-w-4xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                            {aboutIntro.eyebrow}
                        </p>
                        <h1 className="mb-6 text-4xl font-bold leading-[1.12] tracking-tight text-foreground md:text-5xl lg:text-6xl">
                            {aboutIntro.title}
                        </h1>
                        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                            {aboutIntro.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button href="/#contato" size="lg">
                                Entrar em contato
                                <ArrowRight className="h-5 w-5" />
                            </Button>
                            <Button href="/" variant="outline" size="lg">
                                <ArrowLeft className="h-5 w-5" />
                                Voltar ao portfólio
                            </Button>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-sm lg:ml-auto">
                        <div
                            className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl opacity-40"
                            style={{ background: "linear-gradient(135deg, #7c6bff 0%, #a99bff 100%)" }}
                            aria-hidden="true"
                        />
                        <div className="relative overflow-hidden rounded-2xl shadow-xl">
                            <Image
                                src={hero.imageCover}
                                alt="Foto de João Barbosa"
                                width={520}
                                height={520}
                                priority
                                quality={80}
                                sizes="(max-width: 1024px) 22rem, 24rem"
                                className="aspect-square w-full object-cover object-top"
                            />
                        </div>
                    </div>
                </div>
            </Section>

            {/* Linha do tempo da carreira */}
            <Section className="bg-background">
                <div className="mb-12 max-w-3xl">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                        Linha do tempo
                    </p>
                    <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                        Experiências que moldaram minha forma de construir software
                    </h2>
                    <p className="leading-relaxed text-muted-foreground">
                        Minha trajetória passou por operação, suporte, e-commerce, desenvolvimento
                        Java, sustentação de sistemas legados e desenvolvimento pleno com .NET.
                        Isso me deu uma leitura mais completa sobre produto, negócio, incidentes,
                        arquitetura e entrega técnica.
                    </p>
                </div>

                <div className="space-y-6">
                    {careerMoments.map((moment, index) => (
                        <CareerTimelineCard
                            key={`${moment.company}-${moment.period}`}
                            moment={moment}
                            index={index}
                        />
                    ))}
                </div>
            </Section>

            {/* Formação e estudos continuados */}
            <Section className="bg-muted/20">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    {/* Card de formação */}
                    <article className="rounded-xl border border-border bg-card p-6 shadow-sm">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <GraduationCap className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
                            Formação
                        </p>
                        <h2 className="mb-2 text-2xl font-bold text-foreground">
                            {educationMoment.course}
                        </h2>
                        <p className="mb-2 font-medium text-foreground/80">
                            {educationMoment.institution}
                        </p>
                        <p className="mb-4 text-sm text-muted-foreground">{educationMoment.period}</p>
                        <p className="leading-relaxed text-muted-foreground">
                            {educationMoment.description}
                        </p>
                    </article>

                    {/* Estudos continuados */}
                    <div>
                        <div className="mb-6 flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <BookOpen className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <div>
                                <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-primary">
                                    Estudos contínuos
                                </p>
                                <h2 className="text-3xl font-bold text-foreground">
                                    Aprendizado além da formação acadêmica
                                </h2>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {studyFocusItems.map((item) => (
                                <article
                                    key={item.title}
                                    className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                                >
                                    <h3 className="mb-2 text-base font-semibold text-foreground">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">
                                        {item.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </Section>
        </>
    );
}
