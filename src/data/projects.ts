/**
 * Projetos de desenvolvimento (página /projects e /projects/[slug]).
 * Projetos independentes (jogo, marca, arte) ficam no Archive — src/data/archive.ts.
 * Para adicionar um projeto, acrescente um objeto à lista: a página dele é gerada sozinha.
 */
import type { ImageMetadata } from 'astro';
import envioDocs from '@/assets/work/envio-docs.png';
import uaiviu from '@/assets/work/uaiviu.png';
import dnotas from '@/assets/work/dnotas.png';

export type ProjectStatus = 'live' | 'development';

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  statusLabel: string;
  /** Só preencher com datas confirmadas. */
  year?: string;
  concept: string;
  description: string;
  problem?: string;
  role?: string;
  stack: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  links: { label: string; href: string }[];
  /** Pendências de revisão — não aparecem no site. */
  review?: string;
};

export const projects: Project[] = [
  {
    slug: 'envio-docs',
    name: 'Envio-Docs',
    status: 'live',
    statusLabel: 'Em produção',
    concept: 'Gestão documental para escritórios de contabilidade.',
    description:
      'Sistema web e mobile que organiza e automatiza o envio de documentos entre escritórios de contabilidade e seus clientes. Processamento assíncrono de documentos, autenticação JWT e integração entre sistemas.',
    problem:
      'Escritórios perdiam tempo enviando guias e documentos manualmente por WhatsApp e e-mail. O Envio-Docs centraliza tudo em um aplicativo para o cliente final.',
    role: 'Criador — produto, arquitetura e desenvolvimento',
    stack: ['Node.js', 'Java', 'Flutter', 'AWS', 'JWT'],
    image: envioDocs,
    imageAlt: 'Telas do Envio-Docs em notebook e celular',
    links: [{ label: 'Acessar o sistema', href: 'https://enviossdocss.flutterflow.app/login' }],
    review: 'Confirmar se o link de login pode ser público (o currículo fala em projeto confidencial).',
  },
  {
    slug: 'uaiviu',
    name: 'UaiViu',
    status: 'live',
    statusLabel: 'No ar',
    concept: 'Plataforma SaaS de atendimento com IA integrada ao WhatsApp.',
    description:
      'Automação de comunicação empresarial com arquitetura de microsserviços, webhooks em tempo real, fila de mensagens com Redis e processamento de linguagem natural.',
    problem: 'Empresas precisavam atender no WhatsApp em escala, com organização por equipe e respostas automatizadas.',
    role: 'Desenvolvimento full stack',
    stack: ['Node.js', 'Java', 'Vue.js', 'Docker', 'Redis', 'AWS'],
    image: uaiviu,
    imageAlt: 'Página e painel do UaiViu em notebook e celular',
    links: [{ label: 'app.uaiviu.com.br', href: 'https://app.uaiviu.com.br' }],
    review: 'Informar o ano de início do UaiViu.',
  },
  {
    slug: 'dnotas-landing',
    name: 'Dnotas',
    status: 'live',
    statusLabel: 'No ar',
    concept: 'Site institucional da startup de serviços fiscais.',
    description: 'Landing page responsiva, otimizada para SEO e conversão, com animações suaves e carregamento leve.',
    role: 'Design e desenvolvimento da landing page',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: dnotas,
    imageAlt: 'Landing page da Dnotas em notebook e celular',
    links: [{ label: 'dnotas.com.br', href: 'https://dnotas.com.br' }],
  },
  {
    slug: 'validabr-api',
    name: 'ValidaBR API',
    status: 'development',
    statusLabel: 'Em desenvolvimento',
    concept: 'API RESTful de validação de dados brasileiros.',
    description:
      'Validação de CPF e CNPJ e consulta de CEP integrada ao ViaCEP, com cache em Redis, rate limiting e testes automatizados com RSpec.',
    problem: 'Centralizar validações recorrentes de cadastro em um serviço único, rápido e testado.',
    role: 'Desenvolvimento',
    stack: ['Ruby on Rails 7', 'PostgreSQL', 'Redis', 'RSpec', 'Docker'],
    links: [],
    review: 'Código "disponível mediante solicitação" — confirmar se o repositório pode ser linkado. Informar o ano.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
