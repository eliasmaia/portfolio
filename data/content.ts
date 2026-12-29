import type { Language, PortfolioContent } from "@/types/portfolio";

export const content = {
  pt: {
    seo: {
      title: "Elias Moraes | Engenheiro de Software",
      description: "Engenheiro de software com experiência em desenvolvimento backend, PHP, Laravel, APIs REST, infraestrutura em nuvem, automação e inteligência artificial aplicada."
    },
    hero: {
      role: "Engenheiro de Software | Desenvolvedor Backend",
      headline: "Desenvolvimento software confiável para resolver problemas reais.",
      subtext: "Engenheiro de software com mais de 7 anos de experiência no desenvolvimento de aplicações web, APIs REST e soluções em nuvem. Experiência com PHP/Laravel e equipes internacionais, com atuação crescente em automação com Python e inteligência artificial aplicada.",
      ctaProjects: "Explorar Projetos",
      ctaContact: "Entre em Contato",
    },
    skills: {
      title: "Tecnologias & Ferramentas",
      categories: [
        {
          name: "Backend & Frameworks PHP",
          items: ["PHP", "Laravel", "Symfony", "CakePHP", "Yii2", "Java", "Spring Boot", "Python", "Node.js", "Go"]
        },
        {
          name: "CMS, E-Learning & Relatórios",
          items: ["WordPress", "CraftCMS", "SCORM", "Jaspersoft Reports"]
        },
        {
          name: "Frontend & Web",
          items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5/CSS3"]
        },
        {
          name: "Arquitetura, Cloud & BPM",
          items: ["BPMN 2.0", "Camunda BPMS", "AWS", "Terraform", "Docker", "RabbitMQ", "REST APIs", "MySQL", "PostgreSQL", "Snowflake", "Git / GitLab CI", "Linux"]
        }
      ]
    },
    highlights: {
      title: "Diferenciais & Idiomas",
      items: [
        {
          title: "Trabalho Remoto Consolidado",
          description: "Mais de 5 anos de experiência atuando 100% remoto com alta autonomia e entregas orientadas a resultados."
        },
        {
          title: "Times Globais & Multiculturais",
          description: "Quase 3 anos de colaboração direta em equipes internacionais lidando com múltiplos fusos horários."
        },
        {
          title: "Metodologias Ágeis",
          description: "Mais de 5 anos vivenciando e aplicando Scrum/Kanban em ciclos contínuos de entrega de software."
        }
      ],
      languagesTitle: "Idiomas",
      languages: [
        { name: "Português", level: "Nativo" },
        { name: "Inglês", level: "Fluente" },
        { name: "Espanhol", level: "Avançado / Quase fluente" }
      ]
    },
    services: {
      title: "Como posso ajudar seu negócio",
      items: [
        {
          title: "Landing Pages & Páginas Comerciais",
          description: "Páginas leves, responsivas e estruturadas para SEO técnico e carregamento rápido."
        },
        {
          title: "Sistemas Web & Aplicações Sob Medida",
          description: "Desenvolvimento de plataformas completas, painéis administrativos e aplicações web estruturadas para crescer."
        },
        {
          title: "Automação & Integrações",
          description: "Conexão entre sistemas via APIs, rotinas automatizadas e otimização de fluxos internos."
        }
      ]
    },
    projects: {
      title: "Projetos em Destaque",
      labels: {
        liveDemo: "Ver projeto",
        sourceCode: "Código-fonte",
      },
      items: [
        {
          id: "teresina-daily-pulse",
          title: "Teresina Daily Pulse",
          category: "Engenharia de IA / Automação",
          description: "Pipeline automatizado que transforma notícias locais em episódios diários de podcast, utilizando embeddings para deduplicação semântica, LLMs com validação de saídas estruturadas, síntese de voz e publicação via RSS.",
          tech: [
            "Python",
            "FastAPI",
            "LLMs",
            "Embeddings",
            "Pydantic",
            "GitHub Actions"
          ],
          linkLive: "https://open.spotify.com/show/504MGJgBqPR2B2kNo1V8MG",
          linkGithub: "https://github.com/eliasmaia/teresina-daily-pulse",
          liveLabel: "Ouvir podcast"
        },
        {
          id: "vasco-news-engine",
          title: "Vasco News Engine",
          category: "Backend / Go & Cloud",
          description: "Serviço automatizado de agregação de notícias que realiza coleta concorrente em múltiplas fontes, utiliza persistência em nuvem para evitar notificações duplicadas e distribui atualizações via Telegram.",
          tech: ["Go (Golang)", "Turso (libSQL)", "GitHub Actions", "Telegram API"],
          linkLive: "https://t.me/vascaonews",
          linkGithub: "https://github.com/eliasmaia/vasco-news-engine",
          liveLabel: "Ver canal no Telegram"
        },
        {
          id: "go-shortener",
          title: "Go Shortener",
          category: "Backend / Go",
          description: "Encurtador de URLs de alta performance e baixa latência desenvolvido em Go para gerenciamento eficiente de links.",
          tech: ["Go (Golang)", "REST API", "Backend"],
          linkLive: null,
          linkGithub: "https://github.com/eliasmaia/goshortener"
        },
        {
          id: "movies-wrapped",
          title: "Movies Wrapped",
          category: "Python / Data & API",
          description: "Aplicação para compilação e visualização de estatísticas personalizadas sobre consumo de filmes utilizando APIs de dados.",
          tech: ["Python", "API Integration", "Data Processing"],
          linkLive: "https://movieswrapped.streamlit.app/",
          linkGithub: "https://github.com/eliasmaia/movies_wrapped",
          liveLabel: "Abrir aplicação"
        },
        {
          id: "clinica-vida-saude",
          title: "Clínica Vida & Saúde",
          category: "Web / Landing Page",
          description: "Landing page médica de alta performance com design responsivo, suporte a Open Graph, SEO avançado e nota 100 no Google Lighthouse.",
          tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Vercel"],
          linkLive: "https://clinicavidaesaude.vercel.app",
          linkGithub: "https://github.com/eliasmaia/landing-page-clinica",
          liveLabel: "Visitar site"
        }
      ]
    },
    footer: {
      rights: "Elias Moraes. Todos os direitos reservados.",
      contactText: "Quer desenvolver um projeto ou discutir uma oportunidade?",
      contactLabel: "Contato:",
      emailLabel: "E-mail",
      email: "eeliasmaia@gmail.com",
      linkedin: "https://www.linkedin.com/in/elias-de-moraes-neto/",
      github: "https://github.com/eliasmaia"
    }
  },
  en: {
    seo: {
      title: "Elias Moraes | Software Engineer",
      description: "Software engineer experienced in backend development, PHP, Laravel, REST APIs, cloud infrastructure, automation, and applied artificial intelligence."
    },
    hero: {
      role: "Software Engineer | Backend Developer",
      headline: "Building reliable software that solves real problems.",
      subtext: "Software engineer with 7+ years of experience building web applications, REST APIs, and cloud-based solutions. Experienced in PHP/Laravel and international teams, with a growing focus on Python automation and applied AI.",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
    },
    skills: {
      title: "Technologies & Tech Stack",
      categories: [
        {
          name: "Backend & PHP Ecosystem",
          items: ["PHP", "Laravel", "Symfony", "CakePHP", "Yii2", "Java", "Spring Boot", "Python", "Node.js", "Go"]
        },
        {
          name: "CMS, E-Learning & Reporting",
          items: ["WordPress", "CraftCMS", "SCORM", "Jaspersoft Reports"]
        },
        {
          name: "Frontend & Web",
          items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5/CSS3"]
        },
        {
          name: "Architecture, Cloud & BPM",
          items: ["BPMN 2.0", "Camunda BPMS", "AWS", "Terraform", "Docker", "RabbitMQ", "REST APIs", "MySQL", "PostgreSQL", "Snowflake", "Git / GitLab CI", "Linux"]
        }
      ]
    },
    highlights: {
      title: "Highlights & Languages",
      items: [
        {
          title: "Solid Remote Experience",
          description: "Over 5 years of experience working 100% remotely with high autonomy and a results-driven mindset."
        },
        {
          title: "Global & Cross-Cultural Teams",
          description: "Nearly 3 years of direct collaboration in international teams across multiple time zones."
        },
        {
          title: "Agile Methodologies",
          description: "Over 5 years applying Scrum/Kanban frameworks in continuous software delivery cycles."
        }
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Portuguese", level: "Native" },
        { name: "English", level: "Fluent" },
        { name: "Spanish", level: "Advanced / Upper-Intermediate" }
      ]
    },
    services: {
      title: "How I can help your business",
      items: [
        {
          title: "Landing Pages & Commercial Sites",
          description: "Fast, responsive pages built with clean structure and technical SEO best practices."
        },
        {
          title: "Custom Web Apps & Platforms",
          description: "End-to-end web systems, dashboards, and backend architectures designed for long-term maintainability."
        },
        {
          title: "Automation & API Integrations",
          description: "System-to-system integrations, background workers, and workflow automation to eliminate manual bottlenecks."
        }
      ]
    },
    projects: {
      title: "Featured Projects",
      labels: {
        liveDemo: "View project",
        sourceCode: "Source code",
      },
      items: [
        {
          id: "teresina-daily-pulse",
          title: "Teresina Daily Pulse",
          category: "AI Engineering / Automation",
          description: "An automated news-to-podcast pipeline that uses vector embeddings for semantic deduplication, LLMs with structured output validation, text-to-speech, and scheduled publication through RSS.",
          tech: [
            "Python",
            "FastAPI",
            "LLMs",
            "Embeddings",
            "Pydantic",
            "GitHub Actions"
          ],
          linkLive: "https://open.spotify.com/show/504MGJgBqPR2B2kNo1V8MG",
          linkGithub: "https://github.com/eliasmaia/teresina-daily-pulse",
          liveLabel: "Listen to podcast"
        },
        {
          id: "vasco-news-engine",
          title: "Vasco News Engine",
          category: "Backend / Go & Cloud",
          description: "An automated news aggregation service that collects articles concurrently from multiple sources, uses cloud persistence to prevent duplicate notifications, and delivers updates via Telegram.",  
          tech: ["Go (Golang)", "Turso (libSQL)", "GitHub Actions", "Telegram API"],
          linkLive: "https://t.me/vascaonews",
          linkGithub: "https://github.com/eliasmaia/vasco-news-engine",
          liveLabel: "View Telegram channel"
        },
        {
          id: "go-shortener",
          title: "Go Shortener",
          category: "Backend / Go",
          description: "High-performance, low-latency URL shortener built in Go for efficient link management.",
          tech: ["Go (Golang)", "REST API", "Backend"],
          linkLive: null,
          linkGithub: "https://github.com/eliasmaia/goshortener"
        },
        {
          id: "movies-wrapped",
          title: "Movies Wrapped",
          category: "Python / Data & API",
          description: "Application for compiling and visualizing personalized movie consumption statistics using external data APIs.",
          tech: ["Python", "API Integration", "Data Processing"],
          linkLive: "https://movieswrapped.streamlit.app/",
          linkGithub: "https://github.com/eliasmaia/movies_wrapped",
          liveLabel: "Open application"
        },
        {
          id: "clinica-vida-saude",
          title: "Vida & Saúde Clinic",
          category: "Web / Landing Page",
          description: "High-performance medical landing page with responsive design, Open Graph support, advanced SEO, and a 100 Lighthouse score.",
          tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Vercel"],
          linkLive: "https://clinicavidaesaude.vercel.app",
          linkGithub: "https://github.com/eliasmaia/landing-page-clinica",
          liveLabel: "Visit website"
        }
      ]
    },
    footer: {
      rights: "Elias Moraes. All rights reserved.",
      contactText: "Looking to build a project or discuss an engineering opportunity?",
      contactLabel: "Contact:",
      emailLabel: "Email",
      email: "eeliasmaia@gmail.com",
      linkedin: "https://www.linkedin.com/in/elias-de-moraes-neto/",
      github: "https://github.com/eliasmaia"
    }
  }
} satisfies Record<Language, PortfolioContent>;

export function isLanguage(locale: string): locale is Language {
  return Object.prototype.hasOwnProperty.call(content, locale);
}