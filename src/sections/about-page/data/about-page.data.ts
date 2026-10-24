import type {
  CareerMoment,
  EducationMoment,
  StudyFocus,
} from "@/sections/about-page/types/about-page.type";

export const aboutIntro = {
  eyebrow: "Trajetória profissional",
  title: "Uma carreira construída entre produto, suporte, arquitetura e sistemas reais",
  description:
    "Comecei na tecnologia atuando perto do negócio, do e-commerce e do suporte. Essa base me ajudou a evoluir para desenvolvimento backend, frontend, sustentação de sistemas críticos e hoje para soluções com foco em arquitetura, escalabilidade e qualidade de código.",
};

export const careerMoments: CareerMoment[] = [
  {
    company: "Fanstore | Branded Gifts as a Service",
    role: "Assistente de Tecnologia",
    period: "ago. de 2022 — ago. de 2023",
    location: "São Paulo, SP",
    mode: "Remoto",
    summary:
      "Início da carreira em tecnologia, atuando entre TI, marketing, e-commerce e desenvolvimento web. A experiência trouxe uma visão prática sobre operação, suporte, integrações e entrega de interfaces para clientes.",
    highlights: [
      "Desenvolvimento e manutenção de plataformas de e-commerce em WordPress com JavaScript, HTML5 e CSS.",
      "Atualização de produtos, personalização de páginas, criação de layouts e suporte a demandas de marketing e tecnologia.",
      "Contato com empresas parceiras para integrações de serviços, incluindo fluxos ligados a ERP.",
      "Monitoramento, correção de falhas, testes, revisão de código e documentação técnica.",
      "Uso de Jira, Google Analytics, Search Console, Hotjar e Mautic para análise e melhoria de resultados.",
      "Participação em projetos para clientes como Ambev, BMW e Itaú.",
      "Criação de formulário com lógica automática de expiração, reduzindo etapas manuais no processo de aprovação.",
    ],
    stack: ["JavaScript", "WordPress", "HTML5", "CSS", "ERP", "Jira"],
  },
  {
    company: "Angulo Sistemas",
    role: "Desenvolvedor Java",
    period: "set. de 2023 — mai. de 2025",
    location: "Ferraz de Vasconcelos, SP",
    mode: "Presencial",
    summary:
      "Atuação no desenvolvimento de sistemas internos, ERP e plataforma de suporte técnico para clientes externos, integrando frontend moderno com backend Java e Spring Boot.",
    highlights: [
      "Construção de módulos para abertura e gestão de chamados técnicos.",
      "Desenvolvimento de funcionalidades para cadastro e gerenciamento de colaboradores, eventos, agendamentos, contabilidade e servidores.",
      "Integração com APIs externas, incluindo Dropbox, para automação de processos.",
      "Implementação de comunicação em tempo real com WebSocket.",
      "Uso de Context API e useReducer para gerenciamento de estado no frontend.",
      "Arquitetura em camadas com Controller, Service, Repository e DAO, integrada por APIs RESTful.",
    ],
    stack: ["Java 17", "Java 21", "Spring Boot", "React", "Next.js", "TypeScript", "Tailwind CSS", "WebSocket"],
  },
  {
    company: "Metasix Tecnologia",
    role: "Desenvolvedor de Sistemas",
    period: "jun. de 2025 — dez. de 2025",
    location: "São Paulo, SP",
    mode: "Híbrido",
    summary:
      "Atuação na equipe de Sustentação, mantendo e evoluindo sistemas legados em ambiente crítico, com foco em estabilidade, continuidade dos serviços e melhoria de funcionalidades.",
    highlights: [
      "Correção, manutenção e evolução de sistemas com Java EE 8, Spring, WildFly 10, Angular e Ember.js.",
      "Resolução de incidentes em produção, acompanhando chamados e ciclo de correção via Jira.",
      "Evolução de aplicações Java e JavaScript com foco em disponibilidade e qualidade operacional.",
      "Integração e suporte a sistemas baseados em mensageria com RabbitMQ e ActiveMQ.",
      "Atuação com Elasticsearch para busca e análise de dados.",
    ],
    stack: ["Java EE 8", "Spring", "WildFly 10", "Angular", "Ember.js", "RabbitMQ", "ActiveMQ", "Elasticsearch"],
  },
  {
    company: "D.Andrade — Assessoria em Precatórios",
    role: "Desenvolvedor de Software Pleno",
    period: "jan. de 2026 — presente",
    location: "São Paulo, SP",
    mode: "Presencial",
    summary:
      "Atuação atual em sistemas do domínio jurídico, com foco em C# .NET, arquitetura orientada a serviços, mensageria e boas práticas para evolução sustentável de produto.",
    highlights: [
      "Desenvolvimento de sistemas com C# e .NET aplicando código limpo, DDD e arquitetura orientada a serviços.",
      "Uso de mensageria no Azure para comunicação entre serviços e automação de processos.",
      "Aplicação de Kubernetes para orquestração de aplicações.",
      "Uso de Dapper para acesso performático ao SQL Server.",
      "Implementação de testes unitários, testes de integração e automações para ganho de eficiência operacional.",
    ],
    stack: ["C#", ".NET", "DDD", "Azure", "Mensageria", "Kubernetes", "Dapper", "SQL Server"],
  },
];

export const educationMoment: EducationMoment = {
  institution: "UNINTER — Centro Universitário Internacional",
  course: "Análise e Desenvolvimento de Sistemas",
  period: "fev. de 2022 — jun. de 2024",
  description:
    "Formação superior com base em desenvolvimento de software, programação, documentação técnica e fundamentos para construção de sistemas.",
};

export const studyFocusItems: StudyFocus[] = [
  {
    title: "Arquitetura e boas práticas",
    description:
      "Estudo contínuo de DDD, código limpo, arquitetura em camadas, serviços distribuídos e decisões técnicas que mantêm sistemas evolutivos.",
  },
  {
    title: "Backend e integrações",
    description:
      "Aprofundamento em Java, Spring, C# .NET, mensageria, APIs REST, persistência e comunicação entre sistemas.",
  },
  {
    title: "Frontend com produto",
    description:
      "Evolução em React, Next.js, TypeScript, interfaces responsivas e experiência do usuário aplicada a sistemas reais.",
  },
  {
    title: "Aprendizado constante",
    description:
      "Cursos, documentações, conteúdos técnicos, estudos independentes e prática contínua para acompanhar tecnologias e conceitos complexos.",
  },
];
