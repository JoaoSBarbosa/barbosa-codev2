import { SkillCategory } from "@/types/skill.types";

export const skills: SkillCategory[] = [
  {
    index: "A",
    title: "Construção de domínio",
    description: "Regras de negócio, APIs e sistemas preparados para evoluir.",
    items: [
      "Java",
      "Spring Boot",
      "Spring Framework",
      "C#",
      ".NET",
      "APIs REST",
      "Arquitetura Limpa",
    ],
  },
  {
    index: "B",
    title: "Interfaces",
    description: "Experiências consistentes conectadas a produtos reais.",
    items: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "HTML5",
      "CSS3 / Tailwind",
    ],
  },
  {
    index: "C",
    title: "Integração",
    description: "Comunicação confiável entre serviços e processos.",
    items: [
      "Microsserviços",
      "RabbitMQ",
      "ActiveMQ",
      "Processamento assíncrono",
      "WebSocket",
      "Event-Driven",
    ],
  },
  {
    index: "D",
    title: "Operação & dados",
    description: "Ambientes reproduzíveis e persistência bem estruturada.",
    items: [
      "Docker",
      "Kubernetes",
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "Git & GitHub",
      "Azure DevOps",
    ],
  },
];

