import { createContext, useContext, useEffect, useState } from 'react'

const STRINGS = {
  pt: {
    locale: 'PT',
    code: 'pt-BR',
    nav: {
      sobre: 'Sobre',
      stack: 'Stack',
      ia: 'IA & RAG',
      projetos: 'Projetos',
      stats: 'GitHub',
      contato: 'Contato',
      cta: 'Contato',
    },
    status: 'Disponível para novos projetos',
    hero: {
      title: 'Desenvolvedor Pleno',
      subtitle: 'Python · Java · Django · RAG & Automação com IA',
      phrases: [
        'Backend com Django.',
        'Automação de processos.',
        'RAG & chatbots com IA.',
        'Engenharia de produção.',
      ],
      promptPrefix: '$ diogo --stack',
      ctaPrimary: 'Ver projetos',
      ctaSecondary: 'Falar comigo',
      ctaTerminal: '$ contact --send',
    },
about: {
      heading: 'Minha caminhada:',
      headingAccent: '',
      body: 'Há dez anos nisso: comecei em suporte em 2015, passei por Dev Jr, hoje sou Pleno (2025). Antes de entrar na área, já realizava automações em VBA e estudava cyber segurança, PHP e Java por conta própria. Hoje atuo diretamente focado em Python, principalmente em integrações. O que me manteve nesse percurso foi sempre o mesmo: a satisfação de ver um problema real virar solução que funciona. Meu foco atual é IA aplicada: LangChain, Agno, RAG, MCP servers, agents, chatbots treinados com dados do próprio negócio, automação que tira trabalho repetitivo de cima das pessoas.',
      statsLabel: 'Em números',
      experienceLabel: 'Trajetória',
      educationLabel: 'Formação',
      currentBadge: 'atual',
    },
    stack: {
      heading: 'Stack &',
      headingAccent: 'ferramentas',
      lead: 'Estudos e habilidades que desenvolvi no percurso.',
      categories: {
        languages: 'Linguagens',
        backend: 'Backend',
        frontend: 'Frontend',
        data: 'Banco de Dados',
        cloud: 'Cloud & DevOps',
        ai: 'IA & Automação',
      },
    },
    ia: {
      heading: 'IA, RAG, MCP',
      headingAccent: '& automação',
      lead: 'A camada que me interessa hoje — engenharia aplicada, não hype. Pipelines que aprendem com dados do negócio, chatbots com contexto real, MCP servers que expõem ferramentas internas para qualquer cliente LLM, e automações que substituem trabalho braçal por software.',
      pipeline: {
        title: 'Pipeline RAG + MCP típica',
        steps: ['Documento', 'Embedding', 'Retrieval', 'MCP/Tools', 'LLM', 'Resposta'],
      },
      focusLabel: 'foco',
      languagesFile: 'meus-projetos.py',
      languagesStatusLive: 'ao vivo',
      languagesUnit: 'repos',
      freelanceStat: {
        title: 'Trabalhos.py',
        value: '7',
        label: 'freelances',
      },
      focus: [
        'LangChain', 'Agno', 'MCP servers', 'RAG', 'agents',
        'chatbots', 'pipelines', 'SIEM', 'embeddings',
      ],
      blocks: [
        {
          title: '[Descreva aqui um projeto de RAG que você implementou]',
          body: 'Reserve este bloco para um caso real de RAG — pipeline, stack, métrica de qualidade. Substitua quando estiver pronto.',
          tags: ['placeholder', 'RAG'],
        },
        {
          title: '[Descreva aqui um chatbot / agente que você entregou]',
          body: 'Reserve este bloco para um chatbot com LLM em produção — agente, ferramenta, integração, latência.',
          tags: ['placeholder', 'LLM', 'agent'],
        },
        {
          title: '[Descreva aqui um MCP server que você criou]',
          body: 'Reserve este bloco para um MCP server real — tools expostas, transporte (stdio/http), cliente que consome (Claude, Cursor, etc), caso de uso.',
          tags: ['placeholder', 'MCP'],
        },
        {
          title: '[Descreva aqui uma automação que substituiu trabalho manual]',
          body: 'Reserve este bloco para uma automação com impacto mensurável — antes vs depois, stack, economia de horas.',
          tags: ['placeholder', 'automation'],
        },
      ],
    },
    projects: {
      heading: 'Projetos em',
      headingAccent: 'destaque',
      lead: 'Meus projetos no Github',
      loading: 'fetching /repos...',
      empty: 'nenhum repo público no momento — adicione placeholders.',
      error: 'github',
      viewRepo: 'ver repo',
      tabPlaceholder: '~/projects',
      prev: 'anterior',
      next: 'próximos projetos',
      pageOf: (page, total, count) => `página ${page} de ${total} · ${count} repos`,
      noMore: 'fim da lista',
      openDetails: 'ver detalhes',
      close: 'fechar',
      noDocs: 'Diogo não adicionou explicação para este projeto, entre no repositório no GitHub para mais informações.',
      noReadme: 'Diogo não adicionou explicação para este projeto, entre no repositório no GitHub para mais informações.',
      galleryLabel: 'galeria',
    },
    stats: {
      heading: 'Atividade no',
      headingAccent: 'GitHub',
      lead: 'Veja o que estou construindo:',
      streak: 'Streak',
      languages: 'Linguagens',
      contributions: 'Contribuições',
      fallback: 'widgets offline — abra no github.com/DiogovBortolotti',
    },
    contact: {
      heading: 'Vamos',
      headingAccent: 'conversar.',
      lead: 'Aberto a posições Pleno, consultorias de IA e colaborações técnicas. Respondo em todos os canais abaixo.',
      channels: {
        linkedin: { label: 'LinkedIn', handle: 'br.linkedin.com/in/diogobortolotti', desc: 'Vagas, freelas, parcerias.' },
        github: { label: 'GitHub', handle: 'github.com/DiogovBortolotti', desc: 'Código, side projects, contribuições.' },
        instagram: { label: 'Instagram', handle: '@diogovbortolotti', desc: 'Bastidores, processos, IA aplicada.' },
        email: { label: 'E-mail', handle: 'diogovbortolotti@gmail.com', desc: 'Resposta em até 1 dia útil.' },
      },
      promptCmd: 'contato',
      promptFlag: '--enviar',
      promptSent: 'mensagem na fila · confira o inbox',
      prompt: '$ contact --send',
    },
    footer: {
      copyright: 'construído com react + tailwind + framer motion',
    },
  },

  en: {
    locale: 'EN',
    code: 'en-US',
    nav: {
      sobre: 'About',
      stack: 'Stack',
      ia: 'AI & RAG',
      projetos: 'Projects',
      stats: 'GitHub',
      contato: 'Contact',
      cta: 'Contact',
    },
    status: 'Available for new projects',
    hero: {
      title: 'Mid-level Developer',
      subtitle: 'Python · Java · Django · RAG & AI Automation',
      phrases: [
        'Backend with Django.',
        'Process automation.',
        'RAG & chatbots with AI.',
        'Production engineering.',
      ],
      promptPrefix: '$ diogo --stack',
      ctaPrimary: 'See projects',
      ctaSecondary: 'Talk to me',
      ctaTerminal: '$ contact --send',
    },
about: {
      heading: 'My path:',
      headingAccent: '',
      body: 'Ten years at this: started in support in 2015, moved through Junior Dev, reached Mid-level in 2025. Before entering tech, I was already doing automations in VBA and self-teaching cyber security, PHP, and Java. Today I work directly focused on Python, mainly on integrations. What kept me on this path is always the same: the satisfaction of seeing a real problem become a solution that works. My current focus is applied AI: LangChain, Agno, RAG, MCP servers, agents, chatbots trained on the business\'s own data, automation that takes repetitive work off people\'s plates.',
      statsLabel: 'By the numbers',
      experienceLabel: 'Experience',
      educationLabel: 'Education',
      currentBadge: 'current',
    },
    stack: {
      heading: 'Stack &',
      headingAccent: 'tools',
      lead: 'Studies and skills I built along the way.',
      categories: {
        languages: 'Languages',
        backend: 'Backend',
        frontend: 'Frontend',
        data: 'Databases',
        cloud: 'Cloud & DevOps',
        ai: 'AI & Automation',
      },
    },
    ia: {
      heading: 'AI, RAG, MCP',
      headingAccent: '& automation',
      lead: 'The layer that interests me today — applied engineering, not hype. Pipelines that learn from business data, chatbots with real context, MCP servers exposing internal tools to any LLM client, and automations that replace manual work with software.',
      pipeline: {
        title: 'Typical RAG + MCP pipeline',
        steps: ['Document', 'Embedding', 'Retrieval', 'MCP/Tools', 'LLM', 'Answer'],
      },
      focusLabel: 'focus',
      languagesFile: 'my-projects.py',
      languagesStatusLive: 'live',
      languagesUnit: 'repos',
      freelanceStat: {
        title: 'Freelance.py',
        value: '7',
        label: 'freelance jobs',
      },
      focus: [
        'LangChain', 'Agno', 'MCP servers', 'RAG', 'agents',
        'chatbots', 'pipelines', 'SIEM', 'embeddings',
      ],
      blocks: [
        {
          title: '[Describe a RAG project you implemented]',
          body: 'Reserve this block for a real RAG case — pipeline, stack, quality metric. Replace when ready.',
          tags: ['placeholder', 'RAG'],
        },
        {
          title: '[Describe a chatbot / agent you shipped]',
          body: 'Reserve this block for a production LLM chatbot — agent, tool, integration, latency.',
          tags: ['placeholder', 'LLM', 'agent'],
        },
        {
          title: '[Describe an MCP server you built]',
          body: 'Reserve this block for a real MCP server — tools exposed, transport (stdio/http), client that consumes it (Claude, Cursor, etc), use case.',
          tags: ['placeholder', 'MCP'],
        },
        {
          title: '[Describe an automation that replaced manual work]',
          body: 'Reserve this block for automation with measurable impact — before vs after, stack, hours saved.',
          tags: ['placeholder', 'automation'],
        },
      ],
    },
    projects: {
      heading: 'Featured',
      headingAccent: 'projects',
      lead: 'My projects on Github',
      loading: 'fetching /repos...',
      empty: 'no public repos right now — add placeholders.',
      error: 'GitHub API is down right now — showing curated cards in the meantime.',
      viewRepo: 'view repo',
      tabPlaceholder: '~/projects',
      prev: 'previous',
      next: 'next projects',
      pageOf: (page, total, count) => `page ${page} of ${total} · ${count} repos`,
      noMore: 'end of list',
      openDetails: 'view details',
      close: 'close',
      noDocs: 'Diogo hasn’t added notes for this project, check the GitHub repo for more info.',
      noReadme: 'Diogo hasn’t added notes for this project, check the GitHub repo for more info.',
      galleryLabel: 'gallery',
    },
    stats: {
      heading: 'GitHub',
      headingAccent: 'activity',
      lead: 'See what I am building:',
      streak: 'Streak',
      languages: 'Languages',
      contributions: 'Contributions',
      fallback: 'widgets offline — open at github.com/DiogovBortolotti',
    },
    contact: {
      heading: "Let's",
      headingAccent: 'talk.',
      lead: 'Open to mid-level positions, AI consulting, and technical collaborations. I reply on every channel below.',
      channels: {
        linkedin: { label: 'LinkedIn', handle: 'br.linkedin.com/in/diogobortolotti', desc: 'Jobs, freelance, partnerships.' },
        github: { label: 'GitHub', handle: 'github.com/DiogovBortolotti', desc: 'Code, side projects, contributions.' },
        instagram: { label: 'Instagram', handle: '@diogovbortolotti', desc: 'Behind-the-scenes, processes, applied AI.' },
        email: { label: 'E-mail', handle: 'diogovbortolotti@gmail.com', desc: 'Replies within 1 business day.' },
      },
      promptCmd: 'contact',
      promptFlag: '--send',
      promptSent: 'message queued · check your inbox',
      prompt: '$ contact --send',
    },
    footer: {
      copyright: 'built with react + tailwind + framer motion',
    },
  },
}

const I18nContext = createContext({
  lang: 'pt',
  setLang: () => {},
  t: STRINGS.pt,
})

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'pt'
    return localStorage.getItem('db-lang') || 'pt'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('db-lang', lang)
      document.documentElement.lang = STRINGS[lang].code
    }
  }, [lang])

  const value = {
    lang,
    setLang,
    t: STRINGS[lang],
    toggle: () => setLang((l) => (l === 'pt' ? 'en' : 'pt')),
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
export const getStrings = (lang) => STRINGS[lang] || STRINGS.pt