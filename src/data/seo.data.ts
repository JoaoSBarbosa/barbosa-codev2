const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://joaobarbosadev.vercel.app").replace(/\/$/, "");

export const siteConfig = {
  name: "João Barbosa",
  title: "João Barbosa — Desenvolvedor Full Stack | Java, .NET, React & Next.js",
  shortTitle: "João Barbosa Dev",
  description:
    "Portfólio de João Barbosa (João Barbosa Dev), desenvolvedor Full Stack Pleno com mais de 4 anos de experiência em Java, Spring Boot, C# .NET, microsserviços, React, Next.js e TypeScript.",
  url: SITE_URL,
  ogImage: `${SITE_URL}/assets/img/og-image.png`,
  author: {
    name: "João Barbosa",
    role: "Desenvolvedor Full Stack Pleno",
    email: "dev.joaobarbosa@gmail.com",
    location: "São Paulo, SP — Brasil",
    github: "https://github.com/JoaoSBarbosa",
    linkedin: "https://www.linkedin.com/in/devjbarbosa/",
  },
  keywords: [
    "João Barbosa",
    "João Barbosa Dev",
    "Desenvolvedor Full Stack",
    "Engenheiro de Software",
    "Java",
    "Spring Boot",
    "C#",
    ".NET",
    "Microsserviços",
    "RabbitMQ",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "Docker",
    "Clean Code",
    "SOLID",
    "Portfólio de Programador",
    "São Paulo",
  ],
};

export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    alternateName: ["João Barbosa Dev", "JoaoSBarbosa"],
    jobTitle: siteConfig.author.role,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    email: siteConfig.author.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    knowsAbout: [
      "Software Engineering",
      "Java",
      "Spring Boot",
      "C#",
      ".NET",
      "Microservices",
      "Event-Driven Architecture",
      "RabbitMQ",
      "React",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Clean Architecture",
      "SOLID Principles",
    ],
  };
}

export function generateWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.shortTitle,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
    inLanguage: "pt-BR",
  };
}
