import { Project } from "@/types/project.types";

export const featuredProjects: Project[] = [
  {
    number: "01",
    name: "DevStore",
    type: "Produto digital · código + deploy",
    description:
      "E-commerce moderno para desenvolvedores, construído com foco em performance, componentização e gerenciamento global de estado.",
    problem:
      "Organiza uma experiência de compra responsiva e direta, mantendo consistência entre catálogo, carrinho e navegação fluida.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    code: "https://github.com/JoaoSBarbosa/DevStore-ui/",
    demo: "https://barbosadevstore.vercel.app/",
    image: "/assets/projects-opt/devstore.webp",
    imageAlt: "Interface do e-commerce DevStore",
    displayType: "browser",
  },
  {
    number: "02",
    name: "PlayCineJB",
    type: "Streaming · código + deploy",
    description:
      "Aplicação de streaming e descoberta de filmes e séries com trailers, avaliações e uma interface adaptada a diferentes dispositivos.",
    problem:
      "Transforma dados extensos da API TMDB em uma experiência de exploração visual clara, acessível e cinematográfica.",
    stack: ["React", "JavaScript", "TMDB API", "CSS Modules"],
    code: "https://github.com/JoaoSBarbosa/playcinejb",
    demo: "https://playcinejb.vercel.app/",
    image: "/assets/projects-opt/playcinejb.webp",
    imageAlt: "Interface da plataforma PlayCineJB",
    displayType: "browser",
  },
  {
    number: "03",
    name: "Microserviço - Crédito & Cartões",
    type: "Arquitetura distribuída · backend",
    description:
      "Arquitetura de microsserviços para gestão de clientes, avaliação de risco de crédito e emissão assíncrona de cartões com mensageria.",
    problem:
      "Garante desacoplamento, tolerância a falhas e escalabilidade horizontal com processamento distribuído de transações assíncronas.",
    stack: ["Java", "Spring Boot", "RabbitMQ", "Docker", "Eureka", "Keycloak"],
    code: "https://github.com/JoaoSBarbosa/spring-microservices-credit",
    image: "/assets/projects-opt/microservices-credit.webp",
    imageAlt: "Diagrama da arquitetura de microsserviços de crédito",
    displayType: "diagram",
  },
  {
    number: "04",
    name: "Bikcraft",
    type: "E-commerce · projeto de estudo",
    description:
      "E-commerce fictício de bicicletas elétricas personalizadas com foco em responsividade, acessibilidade e experiência do usuário.",
    problem:
      "Apresenta produtos técnicos e suas especificações com uma jornada de navegação simples, tipográfica e orientada à decisão.",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP"],
    code: "https://github.com/JoaoSBarbosa",
    image: "/assets/projects-opt/bikcraft.webp",
    imageAlt: "Interface e identidade visual do projeto Bikcraft",
    displayType: "card",
  },
];

export const additionalProjects: Project[] = [
  {
    number: "05",
    name: "JBCatalog API",
    type: "API Corporativa · backend",
    description:
      "API RESTful de catálogo de produtos com CRUD completo, paginação, regras de negócio robustas e testes automatizados.",
    problem:
      "Estrutura um ecossistema seguro de autenticação JWT, controle de permissões por perfil e persistência relacional otimizada.",
    stack: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "JUnit 5"],
    code: "https://github.com/JoaoSBarbosa/catalog-javaspring",
    image: "/assets/projects-opt/jbcatalog.webp",
    imageAlt: "Estrutura da API JBCatalog",
    displayType: "diagram",
  },
  {
    number: "06",
    name: "Beerfanstore",
    type: "E-commerce corporativo · produção",
    description:
      "E-commerce institucional e de varejo desenvolvido para produtos oficiais Ambev com foco em estabilidade e conversão.",
    problem:
      "Entrega uma experiência de compra ágil, segura e integrada a sistemas de pagamento e rastreio de pedidos.",
    stack: ["WordPress", "PHP", "JavaScript", "MySQL", "WooCommerce"],
    demo: "https://beerfanstore.com.br/",
    image: "/assets/projects-opt/beer-fanstore.webp",
    imageAlt: "Plataforma Beerfanstore",
    displayType: "browser",
  },
  {
    number: "07",
    name: "ByFanstore",
    type: "Site institucional · produção",
    description:
      "Site institucional desenvolvido para fortalecer a presença digital da Fanstore com foco em apresentação profissional e navegação fluida.",
    problem:
      "Estrutura uma vitrine institucional moderna para apresentação de serviços e produtos corporativos.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS3", "Elementor"],
    demo: "https://byfanstore.com/",
    image: "/assets/projects-opt/byfanstore.webp",
    imageAlt: "Site institucional ByFanstore",
    displayType: "browser",
  },
];
