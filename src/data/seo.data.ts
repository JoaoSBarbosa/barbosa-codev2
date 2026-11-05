export const siteConfig = {
  name: "João Barbosa",
  title: "João Barbosa — Desenvolvedor Full Stack | Java, .NET, React & Next.js",
  shortTitle: "João Barbosa / Full Stack",
  description:
    "Portfólio de João Barbosa, desenvolvedor Full Stack com mais de 4 anos de experiência construindo sistemas corporativos, microsserviços resilientes em Java e C# .NET e interfaces web modernas de alta performance com React e Next.js.",
  url: "https://barbosacode.com.br",
  ogImage: "https://barbosacode.com.br/assets/img/barbosa-cover-2.webp",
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
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      "@type": "Person",
      name: siteConfig.author.name,
    },
    inLanguage: "pt-BR",
  };
}

