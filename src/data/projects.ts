/**
 * Projetos.
 *  - kind "independent": criações autorais (página /projects e /projects/[slug])
 *  - kind "professional": trabalhos de software (página /dev)
 * Um projeto pode aparecer nas duas áreas (ex.: produtos próprios).
 * Para adicionar um projeto, acrescente um objeto à lista — as páginas se geram sozinhas.
 */
import type { ImageMetadata } from 'astro';
import envioDocs from '@/assets/work/envio-docs.png';
import uaiviu from '@/assets/work/uaiviu.png';
import dnotas from '@/assets/work/dnotas.png';

export type ProjectStatus = 'live' | 'development' | 'concept';

export type Project = {
  slug: string;
  name: string;
  /** Linha curta, em inglês, no tom editorial da marca. */
  kicker: string;
  kinds: ('independent' | 'professional')[];
  status: ProjectStatus;
  statusLabel: string;
  /** Só preencher com datas confirmadas. */
  year?: string;
  concept: string;
  description: string;
  problem?: string;
  role?: string;
  stack: string[];
  /** Ilustração vetorial própria (ver components/art) quando não há imagem. */
  art?: 'crown' | 'noir';
  image?: ImageMetadata;
  imageAlt?: string;
  links: { label: string; href: string }[];
  /** Pendências de revisão — não aparecem no site, servem de lembrete. */
  review?: string;
};

export const projects: Project[] = [
  {
    slug: 'hollow-crown',
    name: 'Hollow Crown',
    kicker: 'A crown of thorns, an independent game.',
    kinds: ['independent'],
    status: 'development',
    statusLabel: 'Em desenvolvimento',
    concept: 'Coroa de Espinhos — um jogo de ação sombrio, criado de forma independente.',
    description:
      'Hollow Crown é o meu projeto de jogo autoral, desenvolvido na Unreal Engine. Ele ganha identidade visual própria dentro do universo NOIR. Detalhes, imagens e datas serão publicados aqui conforme o desenvolvimento avançar.',
    role: 'Criação, game design e desenvolvimento',
    stack: ['Unreal Engine'],
    art: 'crown',
    links: [],
    review: 'Confirmar nome público (Hollow Crown / Hollow Crow), descrição e o que pode ser divulgado.',
  },
  {
    slug: 'wm-noir',
    name: 'WM NOIR',
    kicker: 'The art of irreverence.',
    kinds: ['independent'],
    status: 'development',
    statusLabel: 'Versão 1.0',
    year: '2026',
    concept: 'Uma identidade independente entre tecnologia, moda e expressão artística.',
    description:
      'A marca e este site: identidade tipográfica, direção de arte e desenvolvimento. Um universo pensado para crescer — do portfólio ao futuro NOIR Journal.',
    role: 'Direção criativa, design e desenvolvimento',
    stack: ['Astro', 'TypeScript', 'GSAP', 'CSS'],
    art: 'noir',
    links: [{ label: 'Identidade visual', href: '/archive#entry-002' }],
  },
  {
    slug: 'envio-docs',
    name: 'Envio-Docs',
    kicker: 'Order for accounting offices.',
    kinds: ['independent', 'professional'],
    status: 'live',
    statusLabel: 'Em produção',
    concept: 'Gestão documental para escritórios de contabilidade.',
    description:
      'Sistema completo, web e mobile, que organiza e automatiza o envio de documentos entre escritórios de contabilidade e seus clientes. Processamento assíncrono de documentos, autenticação JWT e integração entre sistemas.',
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
    kicker: 'Conversations, automated.',
    kinds: ['independent', 'professional'],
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
    slug: 'validabr-api',
    name: 'ValidaBR API',
    kicker: 'Brazilian data, validated.',
    kinds: ['professional'],
    status: 'development',
    statusLabel: 'Em desenvolvimento',
    concept: 'API RESTful de validação de dados brasileiros.',
    description:
      'Validação de CPF e CNPJ e consulta de CEP integrada ao ViaCEP, com cache em Redis, rate limiting e testes automatizados com RSpec.',
    problem: 'Centralizar validações recorrentes de cadastro em um serviço único, rápido e testado.',
    role: 'Desenvolvimento',
    stack: ['Ruby on Rails 7', 'PostgreSQL', 'Redis', 'RSpec', 'Docker'],
    links: [],
    review: 'Código "disponível mediante solicitação" — confirmar se o repositório pode ser linkado. Confirmar o ano.',
  },
  {
    slug: 'dnotas-landing',
    name: 'Dnotas',
    kicker: 'You sell. We issue the invoices.',
    kinds: ['professional'],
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
];

export const independentProjects = projects.filter((p) => p.kinds.includes('independent'));
export const professionalProjects = projects.filter((p) => p.kinds.includes('professional'));
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
