import { type LucideIcon, Mail } from "lucide-react";
import { Section } from "../../shared/layout/section/Section";
import { socialLinks } from "@/sections/contact/data/social-links.data";
import { GithubIcon, LinkedinIcon } from "@/shared/components/icons/brand-icons";
import { ContactForm } from "@/sections/contact/components/contact-form";
import { ContactLinkCard } from "@/sections/contact/components/contact-link-card";

const contactIcons: Record<string, LucideIcon | typeof GithubIcon> = {
    GitHub: GithubIcon,
    LinkedIn: LinkedinIcon,
    Email: Mail,
};

export function ContactSection() {
    return (
        <Section id="contato" tone="dark">
            <div className="mx-auto max-w-5xl">
                {/* Cabeçalho da seção */}
                <div className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
                        Contato
                    </p>
                    <h2 className="mb-4 text-3xl font-bold leading-tight md:text-4xl">
                        Vamos conversar sobre oportunidades
                    </h2>
                    <p className="mx-auto max-w-xl text-base text-muted-foreground">
                        Estou aberto a vagas, processos seletivos e oportunidades alinhadas
                        à minha experiência como desenvolvedor fullstack.
                    </p>
                </div>

                {/* Links de contato */}
                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                    {socialLinks.map((item) => {
                        const Icon = contactIcons[item.label];

                        return (
                            <ContactLinkCard
                                key={item.id}
                                href={item.href}
                                label={item.label}
                                handle={item.handle}
                                icon={Icon}
                            />
                        );
                    })}
                </div>

                {/* Formulário */}
                <ContactForm />
            </div>
        </Section>
    );
}
