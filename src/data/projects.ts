/**
 * Projetos de desenvolvimento (página /projects e /projects/[slug]).
 * Projetos independentes (jogo, marca, arte) ficam no Archive — src/data/archive.ts.
 * Textos em { pt, en } trocam com o botão PT/EN. Para adicionar um projeto,
 * acrescente um objeto à lista: a página dele é gerada sozinha.
 */
import type { ImageMetadata } from 'astro';
import type { L } from '@/i18n/t';
import fechaFiscal from '@/assets/work/fecha-fiscal.webp';
import dnotasDark from '@/assets/work/dnotas-dark.webp';
import controleAgro from '@/assets/work/controle-agro.webp';
import envioDocs from '@/assets/work/envio-docs.png';
import uaiviu from '@/assets/work/uaiviu.png';

export type Project = {
  slug: string;
  /** Nome do produto (aparece pequeno). */
  name: string;
  /** O que o sistema é — vira o título do cartão e da página. */
  title: L;
  /** Só preencher com o que for confirmado. */
  statusLabel?: L;
  year?: string;
  concept: L;
  description: L;
  problem?: L;
  role?: L;
  stack: string[];
  image?: ImageMetadata;
  /** 'dark': captura em fundo escuro; 'paper': mockup em fundo branco (vai sobre papel marfim). */
  imageStyle?: 'dark' | 'paper';
  imageAlt?: string;
  links: { label: L; href: string }[];
  /** Pendências de revisão — não aparecem no site. */
  review?: string;
};

export const projects: Project[] = [
  {
    slug: 'fecha-fiscal',
    name: 'Fecha Fiscal',
    title: { pt: 'Fechamento fiscal automático', en: 'Automated tax closing' },
    concept: { pt: 'Busca as notas na SEFAZ, classifica por CFOP e entrega o arquivo pronto para o Domínio — sem digitação.', en: 'Pulls invoices from SEFAZ, sorts them by CFOP and delivers the file ready for Domínio — no typing.' },
    description: {
      pt: 'Busca as notas de entrada direto na SEFAZ, classifica por CFOP e gera o TXT para o Domínio Sistemas — todo dia, para cada CNPJ da carteira.',
      en: 'Pulls incoming invoices straight from SEFAZ, classifies them by CFOP and generates the TXT for Domínio Sistemas — every day, for every company in the portfolio.',
    },
    stack: [],
    image: fechaFiscal,
    imageStyle: 'dark',
    imageAlt: 'Telas do Fecha Fiscal em notebook e celular',
    links: [],
    review: 'Informar status, tecnologias, seu papel e link (se puder ser público).',
  },
  {
    slug: 'dnotas',
    name: 'Dnotas',
    title: { pt: 'Emissão de notas fiscais', en: 'Electronic invoicing' },
    statusLabel: { pt: 'No ar', en: 'Live' },
    concept: { pt: 'Venda no cartão vira NFC-e sozinha, pela integração com a Stone.', en: 'Card sales turn into NFC-e on their own, through the Stone integration.' },
    description: {
      pt: 'Site e plataforma da startup de BPO fiscal. Inclui a API integrada à Stone, que captura as vendas no cartão e gera a NFC-e automaticamente.',
      en: "The fiscal BPO startup's website and platform, including the Stone-integrated API that captures card sales and issues NFC-e automatically.",
    },
    role: { pt: 'Desenvolvedor full stack', en: 'Full stack developer' },
    stack: ['Node.js', 'JavaScript', 'Oracle', 'APIs REST', 'Stone'],
    image: dnotasDark,
    imageStyle: 'dark',
    imageAlt: 'Site e painel da Dnotas em notebook e celular',
    links: [{ label: 'dnotas.com.br', href: 'https://dnotas.com.br' }],
    review: 'Confirmar se o painel (dashboard) mostrado na imagem é seu trabalho.',
  },
  {
    slug: 'controle-agro',
    name: 'Controle Agro',
    title: { pt: 'Gestão de fazenda', en: 'Farm management' },
    concept: { pt: 'Rebanho, manejos e custos da fazenda no computador e no celular.', en: 'Herd, handling and farm costs on desktop and mobile.' },
    description: {
      pt: 'Animais, manejos, custos e resultados em um só lugar, no computador e no celular.',
      en: 'Animals, handling, costs and results in one place, on desktop and mobile.',
    },
    stack: [],
    image: controleAgro,
    imageStyle: 'dark',
    imageAlt: 'Site e aplicativo do Controle Agro em notebook e celular',
    links: [],
    review: 'Informar status, tecnologias e link.',
  },
  {
    slug: 'envio-docs',
    name: 'Envio-Docs',
    title: { pt: 'Documentos contábeis em um app', en: 'Accounting documents in one app' },
    statusLabel: { pt: 'Em produção', en: 'In production' },
    concept: { pt: 'Escritório e cliente trocam guias e documentos num lugar só, sem WhatsApp e sem e-mail.', en: 'Firm and client swap tax forms and documents in one place — no WhatsApp, no e-mail.' },
    description: {
      pt: 'Sistema web e mobile que organiza e automatiza o envio de documentos entre escritórios de contabilidade e seus clientes. Processamento assíncrono, autenticação JWT e integração entre sistemas.',
      en: 'Web and mobile system that organizes and automates document delivery between accounting firms and their clients. Asynchronous processing, JWT authentication and system integrations.',
    },
    problem: {
      pt: 'Escritórios perdiam tempo enviando guias e documentos manualmente por WhatsApp e e-mail. O Envio-Docs centraliza tudo em um aplicativo para o cliente final.',
      en: 'Firms wasted time sending tax forms and documents by hand over WhatsApp and e-mail. Envio-Docs puts everything in one app for the end client.',
    },
    role: { pt: 'Criador — produto, arquitetura e desenvolvimento', en: 'Creator — product, architecture and development' },
    stack: ['Node.js', 'Java', 'Flutter', 'AWS', 'JWT'],
    image: envioDocs,
    imageStyle: 'paper',
    imageAlt: 'Telas do Envio-Docs em notebook e celular',
    links: [{ label: { pt: 'Acessar o sistema', en: 'Open the app' }, href: 'https://enviossdocss.flutterflow.app/login' }],
    review: 'Confirmar se o link de login pode ser público (o currículo fala em projeto confidencial).',
  },
  {
    slug: 'uaiviu',
    name: 'UaiViu',
    title: { pt: 'Atendimento com IA no WhatsApp', en: 'AI customer service on WhatsApp' },
    statusLabel: { pt: 'No ar', en: 'Live' },
    concept: { pt: 'Equipes atendendo no WhatsApp com fila organizada e respostas automáticas.', en: 'Teams handling WhatsApp with an organized queue and automated replies.' },
    description: {
      pt: 'Plataforma SaaS de comunicação empresarial com microsserviços, webhooks em tempo real, fila de mensagens com Redis e processamento de linguagem natural.',
      en: 'Business communication SaaS with microservices, real-time webhooks, Redis message queues and natural language processing.',
    },
    problem: {
      pt: 'Empresas precisavam atender no WhatsApp em escala, com organização por equipe e respostas automatizadas.',
      en: 'Companies needed to handle WhatsApp at scale, organized by team and with automated replies.',
    },
    role: { pt: 'Desenvolvimento full stack', en: 'Full stack development' },
    stack: ['Node.js', 'Java', 'Vue.js', 'Docker', 'Redis', 'AWS'],
    image: uaiviu,
    imageStyle: 'paper',
    imageAlt: 'Página e painel do UaiViu em notebook e celular',
    links: [{ label: 'app.uaiviu.com.br', href: 'https://app.uaiviu.com.br' }],
    review: 'Informar o ano de início do UaiViu.',
  },
  {
    slug: 'validabr-api',
    name: 'ValidaBR API',
    title: { pt: 'API de validação de dados', en: 'Data validation API' },
    statusLabel: { pt: 'Em desenvolvimento', en: 'In development' },
    concept: { pt: 'CPF, CNPJ e CEP validados num serviço só, com cache e testes automatizados.', en: 'CPF, CNPJ and ZIP codes validated in a single service, with caching and automated tests.' },
    description: {
      pt: 'Validação de CPF e CNPJ e consulta de CEP integrada ao ViaCEP, com cache em Redis, rate limiting e testes automatizados com RSpec.',
      en: 'CPF and CNPJ validation and ZIP code lookup via ViaCEP, with Redis caching, rate limiting and automated tests with RSpec.',
    },
    problem: {
      pt: 'Centralizar validações recorrentes de cadastro em um serviço único, rápido e testado.',
      en: 'Centralize recurring sign-up validations in a single, fast, tested service.',
    },
    role: { pt: 'Desenvolvimento', en: 'Development' },
    stack: ['Ruby on Rails 7', 'PostgreSQL', 'Redis', 'RSpec', 'Docker'],
    links: [],
    review: 'Código "disponível mediante solicitação" — confirmar se o repositório pode ser linkado. Informar o ano.',
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
