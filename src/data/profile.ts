/**
 * Dados profissionais (página /dev).
 * Fonte: currículo e site anterior (docs/curriculo-original.md e legacy/).
 * Nada aqui foi inventado; itens que precisam de confirmação estão em docs/REVISAR.md.
 * Para atualizar a carreira, edite somente este arquivo.
 */
import type { L } from '@/i18n/t';

export const profile = {
  name: 'William Martins',
  role: 'Software Developer.',
  roleDetail: 'Desenvolvedor Full Stack',
  location: 'Bom Despacho, MG — Brasil',
  availability: 'Aberto a oportunidades e projetos',
  summary:
    'Desenvolvedor Full Stack com experiência em Node.js, Ruby on Rails e arquitetura de APIs REST. Trabalho com integrações fiscais, sistemas de emissão de notas e soluções sob medida — do levantamento de requisitos ao deploy em produção.',
  values: 'Código limpo, testes automatizados e metodologias ágeis.',
  /** Linha única do topo da página Projects. */
  oneLiner: {
    pt: 'Desenvolvedor full stack. Node.js, Ruby on Rails, APIs e integrações fiscais.',
    en: 'Full stack developer. Node.js, Ruby on Rails, APIs and tax integrations.',
  } as L,
};

export const specializations = [
  {
    title: 'APIs & integrações',
    text: 'APIs RESTful, webhooks e integrações entre sistemas de pagamento, ERPs e bancos de dados.',
  },
  {
    title: 'Sistemas fiscais',
    text: 'Emissão e conferência de NF-e, NFC-e e NFS-e, captura automática de vendas e transmissão de declarações.',
  },
  {
    title: 'Produtos full stack',
    text: 'Aplicações web e mobile completas, com autenticação, processamento assíncrono e deploy em nuvem.',
  },
];

export type Experience = {
  role: string;
  company: string;
  context: string;
  period: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: 'Desenvolvedor Full Stack',
    company: 'Dnotas',
    context: 'Startup de BPO fiscal — emissão de notas fiscais eletrônicas e terceirização de processos fiscais.',
    period: '2023 — atual',
    highlights: [
      'API integrada à Stone para captura automática de vendas no cartão e geração de NFC-e, eliminando digitação manual.',
      'Integrações automatizadas entre sistemas de pagamento e banco Oracle para emissão fiscal em tempo real.',
      'Soluções para conferência de vendas, controle de estoque contábil e transmissão de declarações fiscais.',
      'APIs RESTful para integração com múltiplos sistemas fiscais (NF-e, NFC-e, NFS-e).',
      'Contato direto com clientes, do levantamento de requisitos ao deploy em produção.',
    ],
    stack: ['Node.js', 'JavaScript', 'Oracle Database', 'APIs REST', 'Stone'],
  },
  {
    role: 'Desenvolvedor Full Stack',
    company: 'Projetos freelance e próprios',
    context: 'Produtos autorais e sistemas sob medida para empresas.',
    period: '2022 — atual',
    highlights: [
      'Envio-Docs: sistema web e mobile de gestão documental para escritórios de contabilidade.',
      'UaiViu: plataforma SaaS de comunicação empresarial com IA integrada ao WhatsApp.',
      'ValidaBR API: validação de CPF/CNPJ e consulta de CEP (em desenvolvimento).',
    ],
    stack: ['Node.js', 'Java', 'Flutter', 'Vue.js', 'Ruby on Rails', 'Docker', 'Redis', 'AWS'],
  },
];

export const skills: { group: L; items: string[] }[] = [
  { group: 'Back-end', items: ['Node.js', 'TypeScript', 'Ruby on Rails', 'Java'] },
  { group: 'Front-end', items: ['JavaScript', 'React', 'Vue.js', 'HTML & CSS'] },
  { group: 'Mobile', items: ['Flutter'] },
  { group: { pt: 'Dados', en: 'Data' }, items: ['PostgreSQL', 'Oracle Database', 'Redis', 'Supabase'] },
  { group: 'Infra & DevOps', items: ['Docker', 'AWS (EC2, S3, RDS)', 'CI/CD', 'Git & GitHub'] },
  { group: { pt: 'Testes', en: 'Testing' }, items: ['RSpec', 'Jest'] },
  { group: { pt: 'Arquitetura', en: 'Architecture' }, items: ['REST', 'MVC', 'Webhooks', 'JWT', 'Sidekiq', 'Rate limiting'] },
  { group: { pt: 'Práticas', en: 'Practices' }, items: ['Scrum & Kanban', 'TDD & BDD', 'Git Flow', 'Code review'] },
];

/** Serviços oferecidos (do site anterior, reescritos de forma objetiva). */
export const services = [
  { title: 'Sites sob medida', text: 'Sites exclusivos, rápidos e pensados para o objetivo do negócio.' },
  { title: 'Aplicativos', text: 'Apps para Android e iOS com foco em funcionalidade e boa experiência de uso.' },
  { title: 'APIs e integrações', text: 'APIs escaláveis e integrações eficientes entre sistemas e aplicações.' },
  { title: 'Customização avançada', text: 'Ajustes técnicos para adaptar sistemas e sites às demandas de cada mercado.' },
  { title: 'Suporte técnico', text: 'Acompanhamento contínuo para manter tudo funcionando sem interrupções.' },
];

export const education = [
  { title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', institution: 'UNINTER', period: '2022 — 2025' },
  { title: 'Curso Full Stack', institution: 'EBAC — Escola Britânica de Artes Criativas', period: '2024' },
];

export const languagesSpoken = [
  { language: 'Português', level: 'Nativo' },
  { language: 'Inglês', level: 'Intermediário — leitura técnica e documentação' },
];
