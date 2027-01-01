import type { Language, PortfolioContent } from "@/types/portfolio";

export const content = {
  pt: {
    resume: {
      label: "Baixar currículo",
      href: "/resumes/elias-moraes-cv-pt.pdf",
    },
    seo: {
      title: "Elias Moraes | Engenheiro de Software",
      description: "Engenheiro de software com experiência em desenvolvimento backend, PHP, Laravel, APIs REST, infraestrutura em nuvem, automação e inteligência artificial aplicada."
    },
    header: {
      navigationLabel: "Navegação principal",
      languageLabel: "Selecionar idioma",
      about: "Sobre",
      experience: "Experiência",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: {
      role: "Engenheiro de Software | Desenvolvedor Backend",
      headline: "Desenvolvimento software confiável para resolver problemas reais.",
      subtext: "Engenheiro de software com mais de 7 anos de experiência no desenvolvimento de aplicações web, APIs REST e soluções em nuvem. Experiência com PHP/Laravel e equipes internacionais, com atuação crescente em automação com Python e inteligência artificial aplicada.",
      ctaProjects: "Explorar Projetos",
      ctaContact: "Entre em Contato",
    },
    about: {
      title: "Sobre mim",
      paragraphs: [
        "Sou engenheiro de software brasileiro, formado em Ciência da Computação, com mais de sete anos de experiência em desenvolvimento de software. Trabalhei em equipes distribuídas e multiculturais, contribuindo para soluções nas áreas de educação, desenvolvimento social e operações empresariais.",
        "Minha trajetória profissional está concentrada no desenvolvimento backend com PHP e Laravel. Também desenvolvo projetos independentes explorando automação, sistemas concorrentes, processamento de dados e inteligência artificial aplicada."
      ]
    },
    experience: {
      title: "Experiência profissional",
      items: [
          {
            id: "r-damasio",
            company: "R Damásio",
            role: "Analista de Projetos",
            period: "Dez 2025 – Abr 2026",
            location: "Teresina, Brasil · Presencial",
            summary:
              "Atuação em arquitetura de processos, automação e integrações entre sistemas corporativos.",
            achievements: [
              "Mapeamento e modelagem de processos operacionais de diferentes áreas utilizando BPMN 2.0.",
              "Desenvolvimento de provas de conceito de orquestração de processos com Camunda e Spring Boot.",
              "Elaboração de especificações técnicas para integrações entre sistemas corporativos.",
            ],
            tech: ["BPMN 2.0", "Camunda", "Java", "Spring Boot"],
          },
          {
            id: "compassion-international",
            company: "Compassion International",
            role: "Software Engineer III",
            period: "Mar 2023 – Out 2025",
            location: "Remoto · Equipe internacional",
            summary: "Desenvolvimento de soluções de software para a região da América Latina e Caribe.",
            achievements: [
              "Participação na construção de uma nova aplicação web, desde sua concepção até a implantação em produção.",
              "Desenvolvimento de funcionalidades, dashboards, filtros, relatórios e exportação de dados.",
              "Utilização de infraestrutura em nuvem, Infrastructure as Code e pipelines de CI/CD.",
              "Colaboração diária em inglês e espanhol com uma equipe multicultural."
            ],
            tech: [
              "PHP",
              "Laravel",
              "Livewire",
              "Tailwind CSS",
              "AWS",
              "Terraform",
              "GitLab CI/CD",
              "MySQL",
              "Snowflake"
            ]
          },
          {
            id: "dot-digital-group",
            company: "DOT Digital Group",
            role: "Analista Desenvolvedor Júnior",
            period: "Nov 2019 – Ago 2022",
            location: "Florianópolis · Predominantemente remoto",
            summary: "Desenvolvimento e manutenção de plataformas de educação digital, portais e aplicações web.",
            achievements: [
              "Evolução e manutenção de aplicações utilizando diferentes frameworks PHP.",
              "Desenvolvimento de funcionalidades e relatórios para plataformas de educação a distância.",
              "Colaboração com desenvolvedores, designers, profissionais de QA e gestores de projeto."
            ],
            tech: [
              "PHP",
              "Laravel",
              "Symfony",
              "Yii2",
              "CakePHP",
              "CraftCMS",
              "Jaspersoft"
            ]
          },
          {
            id: "dex-solucoes",
            company: "DEX Soluções",
            role: "Desenvolvedor Full Stack",
            period: "Jun 2018 – Set 2019",
            location: "Teresina, Brasil · Presencial",
            summary:
              "Desenvolvimento de sistemas web, portais, APIs REST e aplicações mobile.",
            achievements: [
              "Desenvolvimento de sistemas e portais utilizando PHP e Symfony.",
              "Desenvolvimento de aplicativos mobile utilizando React Native e Redux.",
              "Gerenciamento de demandas e entregas em múltiplos projetos.",
            ],
            tech: ["PHP", "Symfony", "REST APIs", "React Native", "Redux"],
          },
        ]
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
    education: {
      title: "Formação acadêmica",
      items: [
        {
          id: "ufpi",
          institution: "Universidade Federal do Piauí",
          qualification: "Bacharelado em Ciência da Computação",
          period: "2012 - 2017"
        },
        {
          id: "university-of-oregon",
          institution: "University of Oregon",
          qualification: "Intercâmbio acadêmico — Ciência sem Fronteiras",
          period: "2015–2016"
        },
        {
          id: "arizona-state-university",
          institution: "Arizona State University",
          qualification: "Workshop de Startup Entrepreneurship",
          period: "Junho - Julho de 2016"
        }
      ]
    },
    projects: {
      title: "Projetos em Destaque",
      otherProjectsTitle: "Outros projetos",
      labels: {
        liveDemo: "Ver projeto",
        sourceCode: "Código-fonte",
      },
      caseStudyLabels: {
        problem: "Problema",
        architecture: "Fluxo da aplicação",
        decisions: "Decisões técnicas",
      },
      items: [
        {
          id: "teresina-daily-pulse",
          title: "Teresina Daily Pulse",
          category: "Engenharia de IA / Automação",
          description: "Pipeline automatizado de processamento de notícias que transforma conteúdos de múltiplos portais regionais em um podcast diário, utilizando deduplicação semântica, modelos de linguagem, validação estruturada e síntese de voz, com publicação automatizada via RSS.",
          tech: [
            "Python",
            "FastAPI",
            "Pydantic",
            "Gemini",
            "Groq",
            "Vector Embeddings",
            "Edge-TTS",
            "GitHub Actions",
            "GitHub Pages",
          ],
          linkLive: "https://open.spotify.com/show/504MGJgBqPR2B2kNo1V8MG",
          linkGithub: "https://github.com/eliasmaia/teresina-daily-pulse",
          liveLabel: "Ouvir podcast",
          caseStudy: {
            problem: "O acompanhamento de notícias locais exige a consulta a diferentes portais, frequentemente com informações fragmentadas e matérias repetidas sobre um mesmo acontecimento.",
            flow: [
              "Coleta e enriquecimento concorrente",
              "Embeddings e agrupamento semântico",
              "Geração e validação estruturada",
              "Síntese de voz e publicação RSS",
            ],
            decisions: [
              "Agrupamento de notícias por similaridade de cosseno, com priorização de acontecimentos cobertos por múltiplas fontes.",
              "Validação das respostas dos LLMs por meio de contratos Pydantic.",
              "Fallback entre modelos e provedores, com estratégias de degradação graciosa diante de falhas externas.",
              "Execução automatizada e publicação de episódios sem necessidade de um servidor dedicado permanentemente ativo.",
            ],
          },
        },
        {
          id: "vasco-news-engine",
          title: "Vasco News Engine",
          category: "Backend / Go & Cloud",
          description: "Serviço automatizado de monitoramento e agregação de notícias, desenvolvido em Go, com coleta concorrente de múltiplas fontes, persistência de dados em nuvem e distribuição de novas publicações via Telegram.",          
          tech: [
            "Go",
            "Colly",
            "Turso",
            "libSQL",
            "Telegram Bot API",
            "GitHub Actions",
          ],
          linkLive: "https://t.me/vascaonews",
          linkGithub: "https://github.com/eliasmaia/vasco-news-engine",
          liveLabel: "Ver canal no Telegram",
          caseStudy: {
            problem: "Centralizar notícias publicadas em diferentes portais esportivos e distribuí-las automaticamente, evitando notificações repetidas.",
            flow: [
              "Coleta concorrente de notícias",
              "Consolidação dos resultados",
              "Verificação de links no banco",
              "Notificação e persistência",
            ],
            decisions: [
              "Processamento concorrente utilizando Goroutines, Channels e WaitGroups.",
              "Arquitetura modular baseada em interfaces para facilitar a inclusão de novas fontes.",
              "Persistência em Turso/libSQL para identificar notícias já notificadas entre diferentes execuções.",
              "Separação das responsabilidades de coleta, persistência, formatação e entrega de mensagens.",
            ],
          },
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
      contactText: "Estou aberto a conversar sobre oportunidades em engenharia de software, colaborações técnicas e novos projetos.",
      contactLabel: "Contato:",
      emailLabel: "E-mail",
      email: "eeliasmaia@gmail.com",
      linkedin: "https://www.linkedin.com/in/elias-de-moraes-neto/",
      github: "https://github.com/eliasmaia"
    }
  },
  en: {
    resume: {
      label: "Download résumé",
      href: "/resumes/elias-moraes-resume-en.pdf",
    },
    seo: {
      title: "Elias Moraes | Software Engineer",
      description: "Software engineer experienced in backend development, PHP, Laravel, REST APIs, cloud infrastructure, automation, and applied artificial intelligence."
    },
    header: {
      navigationLabel: "Main navigation",
      languageLabel: "Select language",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      role: "Software Engineer | Backend Developer",
      headline: "Building reliable software that solves real problems.",
      subtext: "Software engineer with 7+ years of experience building web applications, REST APIs, and cloud-based solutions. Experienced in PHP/Laravel and international teams, with a growing focus on Python automation and applied AI.",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
    },
    about: {
      title: "About me",
      paragraphs: [
        "I'm a Brazilian software engineer with a Computer Science degree and over seven years of experience in software development. I've worked with distributed and multicultural teams, contributing to solutions in education, social development, and business operations.",
        "My professional background is primarily in backend development with PHP and Laravel. I also build independent projects exploring automation, concurrent systems, data processing, and applied artificial intelligence."
      ]
    },
    experience: {
      title: "Professional experience",
      items: [
        {
          id: "r-damasio",
          company: "R Damásio",
          role: "Project Analyst",
          period: "Dec 2025 – Apr 2026",
          location: "Teresina, Brazil · On-site",
          summary:
            "Worked on process architecture, automation, and enterprise system integrations.",
          achievements: [
            "Mapped and modeled cross-functional business processes using BPMN 2.0.",
            "Developed process orchestration proofs of concept using Camunda and Spring Boot.",
            "Authored technical specifications for enterprise system integrations.",
          ],
          tech: ["BPMN 2.0", "Camunda", "Java", "Spring Boot"],
        },
        {
          id: "compassion-international",
          company: "Compassion International",
          role: "Software Engineer III",
          period: "Mar 2023 – Oct 2025",
          location: "Remote · International team",
          summary: "Development of software solutions for Latin America and the Caribbean.",
          achievements: [
            "Contributed to building a new web application from initial design through production deployment.",
            "Developed application features, dashboards, filters, reports, and data exports.",
            "Worked with cloud infrastructure, Infrastructure as Code, and CI/CD pipelines.",
            "Collaborated daily in English and Spanish within a multicultural team."
          ],
          tech: [
            "PHP",
            "Laravel",
            "Livewire",
            "Tailwind CSS",
            "AWS",
            "Terraform",
            "GitLab CI/CD",
            "MySQL",
            "Snowflake"
          ]
        },
        {
          id: "dot-digital-group",
          company: "DOT Digital Group",
          role: "Junior Software Developer",
          period: "Nov 2019 – Aug 2022",
          location: "Florianópolis, Brazil · Primarily remote",
          summary: "Development and maintenance of digital learning platforms, portals, and web applications.",
          achievements: [
            "Maintained and extended applications built with multiple PHP frameworks.",
            "Developed features and reports for e-learning platforms.",
            "Collaborated with developers, designers, QA professionals, and project managers."
          ],
          tech: [
            "PHP",
            "Laravel",
            "Symfony",
            "Yii2",
            "CakePHP",
            "CraftCMS",
            "Jaspersoft"
          ]
        },
        {
          id: "dex-solucoes",
          company: "DEX Soluções",
          role: "Full Stack Developer",
          period: "Jun 2018 – Sep 2019",
          location: "Teresina, Brazil · On-site",
          summary:
            "Developed web applications, portals, REST APIs, and mobile applications.",
          achievements: [
            "Developed web systems and portals using PHP and Symfony.",
            "Built mobile applications using React Native and Redux.",
            "Managed requirements and deliverables across multiple concurrent projects.",
          ],
          tech: ["PHP", "Symfony", "REST APIs", "React Native", "Redux"],
        },
      ]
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
    education: {
      title: "Education",
      items: [
        {
          id: "ufpi",
          institution: "Federal University of Piauí",
          qualification: "B.Sc. in Computer Science",
          period: "2012-2017"
        },
        {
          id: "university-of-oregon",
          institution: "University of Oregon",
          qualification: "Academic Exchange — Science Without Borders",
          period: "2015–2016"
        },
        {
          id: "arizona-state-university",
          institution: "Arizona State University",
          qualification: "Startup Entrepreneurship Workshop",
          period: "June - July 2016"
        }
      ]
    },
    projects: {
      title: "Featured Projects",
      otherProjectsTitle: "Other projects",
      labels: {
        liveDemo: "View project",
        sourceCode: "Source code",
      },
      caseStudyLabels: {
        problem: "Problem",
        architecture: "Application workflow",
        decisions: "Engineering decisions",
      },
      items: [
        {
          id: "teresina-daily-pulse",
          title: "Teresina Daily Pulse",
          category: "AI Engineering / Automation",
          description: "An automated news processing pipeline that transforms content from multiple regional news outlets into a daily podcast using semantic deduplication, large language models, structured output validation, and text-to-speech, with automated RSS publishing.",
          tech: [
            "Python",
            "FastAPI",
            "Pydantic",
            "Gemini",
            "Groq",
            "Vector Embeddings",
            "Edge-TTS",
            "GitHub Actions",
            "GitHub Pages",
          ],
          linkLive: "https://open.spotify.com/show/504MGJgBqPR2B2kNo1V8MG",
          linkGithub: "https://github.com/eliasmaia/teresina-daily-pulse",
          liveLabel: "Listen to podcast",
          caseStudy: {
            problem: "Following local news requires browsing multiple outlets, often resulting in fragmented information and repeated coverage of the same events.",
            flow: [
              "Concurrent collection and enrichment",
              "Embeddings and semantic clustering",
              "Structured generation and validation",
              "Speech synthesis and RSS publishing",
            ],
            decisions: [
              "Cosine similarity-based news clustering, prioritizing events covered by multiple sources.",
              "LLM response validation through Pydantic data contracts.",
              "Model and provider fallback strategies, with graceful degradation when external services fail.",
              "Automated execution and episode publishing without requiring a continuously running dedicated server.",
            ],
          },
        },
        {
          id: "vasco-news-engine",
          title: "Vasco News Engine",
          category: "Backend / Go & Cloud",
          description: "An automated news monitoring and aggregation service built with Go, featuring concurrent data collection from multiple sources, cloud-based persistence, and automated delivery of new articles through Telegram.",
          tech: [
            "Go",
            "Colly",
            "Turso",
            "libSQL",
            "Telegram Bot API",
            "GitHub Actions",
          ],
          linkLive: "https://t.me/vascaonews",
          linkGithub: "https://github.com/eliasmaia/vasco-news-engine",
          liveLabel: "View Telegram channel",
          caseStudy: {
           problem: "Centralizing news published across multiple sports outlets and distributing new articles automatically while avoiding duplicate notifications.",
            flow: [
              "Concurrent news collection",
              "Result aggregation",
              "Database link verification",
              "Notification and persistence",
            ],
            decisions: [
              "Concurrent processing using goroutines, channels, and wait groups.",
              "Modular, interface-based architecture to simplify the integration of new sources.",
              "Turso/libSQL persistence to identify previously delivered articles across executions.",
              "Separation of responsibilities for data collection, storage, message formatting, and delivery.",
            ],
          },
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
      contactText: "I'm open to discussing software engineering opportunities, technical collaborations, and new projects.",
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