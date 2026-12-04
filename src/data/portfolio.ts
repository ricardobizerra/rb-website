import { languages } from '@/data';

const personal = {
  name: 'Ricardo Bizerra',
  email: 'rblf@cin.ufpe.br',
  description: {
    prefix: 'Engenheiro de Software',
    suffix: 'Full-Stack',
  },
} as const;

type WorkExperience = {
  institution: keyof typeof companies;
  title: string;
  type: string;
  startDate: string;
  endDate: string | null;
  description: string;
  skills: (keyof typeof languages)[];
};

const companies = {
  citi: {
    institution: 'CITi',
    fullName: 'Centro Integrado de Tecnologia da Informação',
    color: 'green',
  },
  trackingTrade: {
    institution: 'TrackingTrade',
    color: 'blue',
  },
  serpro: {
    institution: 'Serpro',
    fullName: 'Serviço Federal de Processamento de Dados',
    color: 'blue',
  },
} as const;

const workExperience: WorkExperience[] = [
  {
    institution: 'citi',
    title: 'Desenvolvedor Full-Stack',
    type: 'Empresa Júnior',
    startDate: '01/01/2023',
    endDate: '30/06/2023',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a CITi.',
    skills: ['nestjs', 'docker', 'postgresql', 'nextjs', 'reactnative'],
  },
  {
    institution: 'citi',
    title: 'Gerente de Software',
    type: 'Empresa Júnior',
    startDate: '01/07/2023',
    endDate: '31/12/2023',
    description: 'Gerenciamento de projetos para a CITi.',
    skills: [
      'nodejs',
      'express',
      'docker',
      'postgresql',
      'nextjs',
      'reactnative',
    ],
  },
  {
    institution: 'trackingTrade',
    title: 'Desenvolvimento Front-End',
    type: 'Estágio',
    startDate: '24/01/2024',
    endDate: '30/06/2026',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a TrackingTrade.',
    skills: ['react', 'nextjs', 'tailwindcss', 'shadcn', 'graphql'],
  },
  {
    institution: 'trackingTrade',
    title: 'Desenvolvedor Full-Stack',
    type: 'Contrato PJ',
    startDate: '01/07/2026',
    endDate: '14/08/2026',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a TrackingTrade.',
    skills: [
      'react',
      'nextjs',
      'tailwindcss',
      'shadcn',
      'graphql',
      'rails',
      'postgresql',
      'docker',
      'redis',
    ],
  },
  {
    institution: 'serpro',
    title: 'Analista de Tecnologia',
    type: 'Empregado Público',
    startDate: '17/08/2026',
    endDate: null,
    description: 'Desenvolvimento de soluções tecnológicas para o Serpro.',
    skills: [],
  },
] as const;

type EducationExperience = {
  institution: keyof typeof universities;
  title: string;
  type: string;
  startDate: string;
  endDate: string;
  description: string;
};

const universities = {
  senac: {
    institution: 'Senac',
    fullName: 'Serviço Nacional de Aprendizagem Comercial',
    color: 'orange',
  },
  ufpe: {
    institution: 'UFPE',
    fullName: 'Universidade Federal de Pernambuco',
    color: 'red',
  },
} as const;

const educationExperience: EducationExperience[] = [
  {
    institution: 'senac',
    title: 'Análise e Desenvolvimento de Sistemas',
    type: 'Tecnólogo',
    startDate: '31/01/2022',
    endDate: '30/06/2024',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a CITi.',
  },
  {
    institution: 'ufpe',
    title: 'Bacharelado em Ciência da Computação',
    type: 'Graduação',
    startDate: '27/06/2022',
    endDate: '15/07/2026',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a CITi.',
  },
  {
    institution: 'ufpe',
    title: 'Mestrado em Ciência da Computação',
    type: 'Pós-graduação',
    startDate: '10/08/2026',
    endDate: '10/08/2028',
    description:
      'Desenvolvimento de uma plataforma de gerenciamento de projetos para a CITi.',
  },
] as const;

type SkillKey = 'backend' | 'frontendMobile' | 'general';
type SkillValue = { title: string; languages: (keyof typeof languages)[] };
type Skills = Record<SkillKey, SkillValue>;

const skills: Skills = {
  backend: {
    title: 'Back-End',
    languages: [
      'nodejs',
      'express',
      'nestjs',
      'docker',
      'postgresql',
      'redis',
      'graphql',
    ],
  },
  frontendMobile: {
    title: 'Front-End + Mobile',
    languages: [
      'react',
      'nextjs',
      'tailwindcss',
      'shadcn',
      'reactnative',
      'expo',
    ],
  },
  general: {
    title: 'Geral',
    languages: ['javascript', 'typescript', 'python', 'go'],
  },
} as const;

const socialLinks = {
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/ricardobizerra/',
  },
  github: {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/ricardobizerra',
  },
  // curriculo: {
  //   id: 'file',
  //   label: 'Currículo [PDF]',
  //   url: '/curriculo.pdf',
  // },
} as const;

export const data = {
  personal,
  companies,
  workExperience,
  universities,
  educationExperience,
  skills,
  socialLinks,
};
