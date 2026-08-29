export const PROFILE = {
  name: 'Diogo Vieira Bortolotti',
  handle: 'diogo',
  title: 'Desenvolvedor Pleno',
  company: 'Grupo Lins Ferrão',
  location: 'Camaquã, RS · Brasil · Remoto',
  city: 'Camaquã, RS',
  email: 'diogovbortolotti@gmail.com',
  instagram: 'https://instagram.com/diogovbortolotti',
  links: {
    linkedin: 'https://br.linkedin.com/in/diogobortolotti',
    github: 'https://github.com/DiogovBortolotti',
  },
  bio: {
    pt: 'Começei desenvolvendo projetos locais como hobbies e acabei gostando. Com o passar do tempo, comecei a escrever código em VBA para macros e passei a fazer cheats em C# e modder de servidores alternativos de jogos como hobby. Após isso, me formei em Análise e Desenvolvimento de Sistemas, com foco em Java e PHP, e fiz uma pós-graduação em desenvolvimento Java. Atualmente trabalho com Python e comecei a focar em RAG e Automação com IA.',
    en: 'My path: started in tech in 2015, moved through IT support and Junior Dev before reaching Mid-level in 2025, and at every stage I learned the same lesson — production software solves real problems, it doesn\'t impress in demos. Today I focus on applied AI: LangChain, RAG, MCP servers, chatbots that learn from business data, and automation.',
  },
}

export const STATS = {
  pt: [
    { id: 'years', value: '10+', label: 'anos em TI desde 2015' },
    { id: 'langs', value: '7', label: 'linguagens em produção' },
    { id: 'role', value: 'PL', label: 'desde fev 2025 · Grupo Lins Ferrão' },
    { id: 'location', value: 'RS', label: 'Camaquã · remoto' },
  ],
  en: [
    { id: 'years', value: '10+', label: 'years in tech since 2015' },
    { id: 'langs', value: '7', label: 'languages in production' },
    { id: 'role', value: 'Mid', label: 'since Feb 2025 · Grupo Lins Ferrão' },
    { id: 'location', value: 'RS', label: 'Camaquã · remote' },
  ],
}

export const EXPERIENCE = [
  {
    id: 'linsferrao-pl',
    period: { start: '2025-02', end: 'present', ptLabel: 'fev 2025 — atual', enLabel: 'Feb 2025 — present' },
    role: { pt: 'Desenvolvedor PL', en: 'Mid-level Developer' },
    company: 'Grupo Lins Ferrão',
    location: { pt: 'Camaquã, RS · Remoto', en: 'Camaquã, RS · Remote' },
    skills: ['Python', 'SQL', 'Django', 'REST APIs', 'RAG', 'MongoDB', 'PostgreSQL', 'Oracle DB', 'MySQL', 'JavaScript', 'Node.js', 'Vue.js', 'LSP'],
  },
  {
    id: 'linsferrao-jr',
    period: { start: '2023-04', end: '2025-01', ptLabel: 'abr 2023 — jan 2025', enLabel: 'Apr 2023 — Jan 2025' },
    role: { pt: 'Desenvolvedor JR', en: 'Junior Developer' },
    company: 'Grupo Lins Ferrão',
    location: { pt: 'Camaquã, RS · Remoto', en: 'Camaquã, RS · Remote' },
    skills: ['Python', 'SQL', 'Django', 'LSP'],
  },
]

export const EDUCATION = [
  {
    id: 'pos-java',
    period: { ptLabel: 'jan 2020 — jan 2021', enLabel: 'Jan 2020 — Jan 2021' },
    degree: { pt: 'Pós-Graduação em Java', en: 'Postgraduate in Java' },
    institution: 'Universidade Estácio de Sá',
  },
  {
    id: 'tecnologo-ads',
    period: { ptLabel: '2015 — 2019', enLabel: '2015 — 2019' },
    degree: { pt: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', en: 'Technologist in Systems Analysis & Development' },
    institution: 'UNIASSELVI',
  },
]

export const STACK = [
  {
    id: 'languages',
    iconKey: 'Code2',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C#', 'PHP', 'LSP'],
    color: '#39FF88',
  },
  {
    id: 'backend',
    iconKey: 'Server',
    items: ['Django', 'Flask', 'FastAPI', 'Spring', 'Node.js', 'REST'],
    color: '#39FF88',
  },
  {
    id: 'frontend',
    iconKey: 'Layout',
    items: ['Vue.js', 'Quasar', 'React', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
    color: '#39FF88',
  },
  {
    id: 'data',
    iconKey: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Redis', 'SQLite', 'Pandas', 'Spark'],
    color: '#39FF88',
  },
  {
    id: 'cloud',
    iconKey: 'Cloud',
    items: ['Google Cloud', 'Docker', 'Git', 'Linux', 'Nginx'],
    color: '#39FF88',
  },
  {
    id: 'ai',
    iconKey: 'Sparkles',
    items: ['LangChain', 'Agno', 'RAG', 'MCP servers', 'agents', 'chatbots', 'Vector stores'],
    color: '#39FF88',
  },
]

export const MARQUEE_TAGS = [
  'Python', 'TypeScript', 'Java', 'C#', 'PHP', 'LSP',
  'Django', 'FastAPI', 'Spring', 'Node.js', 'Vue.js', 'React',
  'PostgreSQL', 'MongoDB', 'Redis', 'Oracle', 'MySQL',
  'GCP', 'Docker', 'Nginx', 'Linux',
  'LangChain', 'RAG', 'MCP', 'LLMs', 'pgvector',
  'Pandas', 'Spark',
  'Git', 'Terraform',
]

export const FALLBACK_PROJECTS = [
  {
    id: 'placeholder-1',
    title: 'placeholder.rag-pipeline',
    description: 'Espaço reservado para um caso real de RAG. Substitua quando o projeto estiver pronto.',
    tags: ['Python', 'LangChain', 'pgvector'],
    languages: ['Python', 'LangChain', 'pgvector'],
    url: 'https://github.com/DiogovBortolotti',
    fallback: true,
  },
  {
    id: 'placeholder-2',
    title: 'placeholder.backend-service',
    description: 'Reserve para um sistema backend relevante — API, microsserviço, integração com ERP.',
    tags: ['Java', 'Spring', 'PostgreSQL'],
    languages: ['Java', 'Spring', 'PostgreSQL'],
    url: 'https://github.com/DiogovBortolotti',
    fallback: true,
  },
  {
    id: 'placeholder-3',
    title: 'placeholder.side-project',
    description: 'Side project open source, ferramenta interna ou experimento técnico.',
    tags: ['TypeScript', 'Node.js', 'Redis'],
    languages: ['TypeScript', 'Node.js', 'Redis'],
    url: 'https://github.com/DiogovBortolotti',
    fallback: true,
  },
]