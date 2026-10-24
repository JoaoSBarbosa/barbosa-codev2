import Image from "next/image";
import { ChevronDown, Mail, Download } from "lucide-react";
import { Button } from "../../shared/components/Button";
import { Section } from "../../shared/layout/section/Section";
import { socialLinks } from "../contact/data/social-links.data";
import { IconBadge } from "@/shared/components/ui/icon-badge";
import { GithubIcon, LinkedinIcon } from "@/shared/components/icons/brand-icons";
import { hero } from "@/sections/hero/data/hero.data";

export function HeroSection() {
    const github = socialLinks[0];
    const linkedin = socialLinks[1];
    const email = socialLinks[2];

    return (
        <Section
            tone="dark"
            className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden pt-8"
        >
            {/* Gradientes decorativos de fundo */}
            <div
                className="pointer-events-none absolute -top-32 left-0 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #7c6bff 0%, transparent 70%)" }}
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute bottom-0 right-0 h-[22rem] w-[22rem] rounded-full opacity-10 blur-3xl"
                style={{ background: "radial-gradient(circle, #a99bff 0%, transparent 70%)" }}
                aria-hidden="true"
            />

            <div className="grid w-full items-center gap-12 lg:grid-cols-2">
                {/* Coluna de texto */}
                <div className="z-10">
                    {/* Badge de disponibilidade */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" aria-hidden="true" />
                        {hero.badge}
                    </div>

                    <h1 className="mb-5 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
                        {hero.title}
                    </h1>

                    <p className="mb-3 text-xl font-semibold text-primary sm:text-2xl">
                        {hero.subtitle}
                    </p>

                    <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {hero.description}
                    </p>

                    {/* Imagem — visível só em mobile */}
                    <div className="relative mb-8 lg:hidden">
                        <div className="relative mx-auto aspect-square w-full max-w-xs sm:max-w-sm">
                            <div
                                className="absolute inset-0 rotate-3 rounded-2xl opacity-50"
                                style={{ background: "linear-gradient(135deg, #7c6bff 0%, #a99bff 100%)" }}
                                aria-hidden="true"
                            />
                            <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-2xl">
                                <Image
                                    src={hero.image}
                                    alt="Foto de João Barbosa, desenvolvedor fullstack"
                                    width={820}
                                    height={820}
                                    priority
                                    quality={80}
                                    sizes="(max-width: 640px) 80vw, 20rem"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>

                    {/* CTAs */}
                    <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
                        <Button
                            variant="primary"
                            size="md"
                            href="#projetos"
                            className="w-full px-5 py-2.5 text-sm sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                        >
                            Ver Projetos
                        </Button>
                        <Button
                            variant="outline"
                            size="md"
                            href="#contato"
                            className="w-full px-5 py-2.5 text-sm sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                        >
                            Entrar em Contato
                        </Button>
                    </div>

                    {/* Links sociais */}
                    <div className="mt-8 flex gap-3">
                        <IconBadge
                            as="a"
                            href={github.href}
                            target="_blank"
                            aria-label="Abrir perfil no GitHub"
                            rel="noopener noreferrer"
                            icon={GithubIcon}
                            iconClassName="text-primary"
                        />
                        <IconBadge
                            as="a"
                            href={linkedin.href}
                            target="_blank"
                            aria-label="Abrir perfil no LinkedIn"
                            rel="noopener noreferrer"
                            icon={LinkedinIcon}
                            iconClassName="text-primary"
                        />
                        <IconBadge
                            as="a"
                            href={email.href}
                            aria-label="Enviar e-mail para João Barbosa"
                            icon={Mail}
                            iconClassName="text-primary"
                        />
                    </div>
                </div>

                {/* Coluna de imagem — visível só em desktop */}
                <div className="relative z-10 hidden lg:block">
                    <div className="relative mx-auto aspect-square max-w-md">
                        {/* Moldura decorativa */}
                        <div
                            className="absolute inset-0 rotate-3 rounded-2xl opacity-40"
                            style={{ background: "linear-gradient(135deg, #7c6bff 0%, #a99bff 100%)" }}
                            aria-hidden="true"
                        />
                        {/* Card da imagem */}
                        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-2xl">
                            <Image
                                src={hero.image}
                                alt="Foto de João Barbosa, desenvolvedor fullstack"
                                width={820}
                                height={820}
                                priority
                                quality={80}
                                sizes="(max-width: 1280px) 40vw, 32rem"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Indicador de scroll */}
            <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 lg:flex">
                <span className="text-xs text-muted-foreground">Role para baixo</span>
                <ChevronDown className="h-5 w-5 text-muted-foreground motion-safe:animate-bounce" aria-hidden="true" />
            </div>
        </Section>
    );
}
