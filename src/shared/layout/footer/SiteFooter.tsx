import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/shared/components/icons/brand-icons";
import { socialLinks } from "@/sections/contact/data/social-links.data";

const year = new Date().getFullYear();

const iconMap = {
    GitHub: GithubIcon,
    LinkedIn: LinkedinIcon,
    Email: Mail,
} as const;

export function SiteFooter() {
    const github = socialLinks.find((item) => item.label === "GitHub");
    const linkedin = socialLinks.find((item) => item.label === "LinkedIn");
    const email = socialLinks.find((item) => item.label === "Email");

    return (
        <footer className="section-band-dark border-t border-border bg-background text-foreground">
            <div className="container mx-auto max-w-7xl px-4 py-10 md:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    {/* Identidade */}
                    <div className="text-center md:text-left">
                        <p className="text-base font-bold tracking-tight">João Barbosa</p>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                            Desenvolvedor Fullstack
                        </p>
                    </div>

                    {/* Links de navegação rápida */}
                    <nav aria-label="Links rápidos do rodapé" className="hidden gap-4 md:flex">
                        {[
                            { href: "/#sobre", label: "Sobre" },
                            { href: "/#projetos", label: "Projetos" },
                            { href: "/#contato", label: "Contato" },
                        ].map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Redes sociais */}
                    <div className="flex gap-3">
                        {github && (
                            <a
                                href={github.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Perfil de João Barbosa no GitHub"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <GithubIcon className="h-4 w-4" />
                            </a>
                        )}
                        {linkedin && (
                            <a
                                href={linkedin.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Perfil de João Barbosa no LinkedIn"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <LinkedinIcon className="h-4 w-4" />
                            </a>
                        )}
                        {email && (
                            <a
                                href={email.href}
                                aria-label="Enviar e-mail para João Barbosa"
                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-foreground/5 text-muted-foreground transition-colors hover:bg-foreground/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                            >
                                <Mail className="h-4 w-4" />
                            </a>
                        )}
                    </div>
                </div>

                {/* Linha divisória e copyright */}
                <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 sm:flex-row">
                    <p className="text-xs text-muted-foreground">
                        © {year} João Barbosa. Todos os direitos reservados.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Desenvolvido com Next.js, TypeScript e Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    );
}
