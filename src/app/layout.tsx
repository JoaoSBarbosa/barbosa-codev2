import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Providers } from "../shared/components/Providers";
import "../styles/index.css";

export const metadata: Metadata = {
    title: {
        default: "João Barbosa — Desenvolvedor Fullstack",
        template: "%s | João Barbosa",
    },
    description:
        "Portfólio de João Barbosa, desenvolvedor fullstack com mais de 4 anos de experiência em Java, Spring Boot, C# .NET, React e Next.js. Confira projetos e trajetória profissional.",
    keywords: [
        "desenvolvedor fullstack",
        "Java",
        "Spring Boot",
        "C#",
        ".NET",
        "React",
        "Next.js",
        "TypeScript",
        "portfólio",
        "João Barbosa",
    ],
    authors: [{ name: "João Barbosa" }],
    creator: "João Barbosa",
    icons: {
        icon: "/favicon.ico",
    },
    openGraph: {
        type: "website",
        locale: "pt_BR",
        siteName: "João Barbosa — Portfólio",
        title: "João Barbosa — Desenvolvedor Fullstack",
        description:
            "Portfólio de João Barbosa: Java, Spring Boot, C# .NET, React, Next.js e TypeScript.",
    },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="pt-BR" suppressHydrationWarning>
            <body
                className="min-h-screen bg-background text-foreground antialiased"
                suppressHydrationWarning
            >
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
