// Substitua os campos null por dados reais. Links ausentes não são renderizados como links.
export const profile = {
  name: 'Italo Pedro',
  initials: 'IP',
  email: 'italop26122007@gmail.com' as string | null,
  linkedin: 'https://www.linkedin.com/in/italo-pedro-20590a3a6/' as string | null,
  github: 'https://github.com/italop26',
  resume: '/curriculo.pdf' as string | null,
}

export const skills = [
  { title: 'Backend', items: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'Node.js', 'APIs REST'] },
  { title: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { title: 'Banco de dados', items: ['SQL', 'MySQL', 'SQLite', 'PostgreSQL', 'SQLAlchemy'] },
  { title: 'Automação', items: ['Python', 'Pandas', 'OpenPyXL', 'Selenium', 'n8n', 'Webhooks'] },
  { title: 'Ferramentas', items: ['Git', 'GitHub', 'Docker', 'Vercel'] },
  { title: 'Desenvolvimento de software', items: ['Autenticação JWT', 'Testes', 'Debugging', 'Refatoração', 'Arquitetura de software'] },
]

export interface Project {
  id: string; name: string; category: string; description: string;
  technologies: string[]; image: string | null; github?: string; demo?: string;
  problem?: string; features?: string[]; screenshots?: string[];
}

export const projects: Project[] = [
  { id: 'medagenda', name: 'MedAgenda', category: 'GESTÃO MÉDICA', description: 'Sistema de gerenciamento e agendamento médico.', technologies: [], image: null, github: 'https://github.com/italop26/Sistema-Hospitalar', features: [], screenshots: [] },
  { id: 'draxivo', name: 'Draxivo Digital', category: 'WEBSITE INSTITUCIONAL', description: 'Website profissional voltado à apresentação de soluções digitais para empresas.', technologies: [], image: null, demo: 'https://draxivo-digital.vercel.app/' },
]

// Adicione objetos aqui: a galeria se atualiza sem alterar os componentes.
export const landingPages: Project[] = [
  { id: 'barbearia', name: 'Barbearia', category: 'BELEZA & CUIDADO', description: 'Landing page para o segmento de barbearias.', technologies: [], image: null, demo: 'https://draxivo-digital.vercel.app/barber-shop/index.html' },
  { id: 'advocacia', name: 'Advocacia', category: 'SERVIÇOS JURÍDICOS', description: 'Landing page para o segmento de advocacia.', technologies: [], image: null, demo: 'https://lading-page-advocacia.vercel.app/' },
]
