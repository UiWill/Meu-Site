/**
 * Projetos de desenvolvimento (página /projects).
 * Projetos independentes (jogo, curtas, marca, arte) ficam no Archive — src/data/archive.ts.
 * Textos em { pt, en } trocam com o botão PT/EN.
 * Descrições baseadas nos sites oficiais (fechafiscal.com.br, market.dnotas.com.br) e nas
 * telas enviadas pelo William.
 */
import type { ImageMetadata } from 'astro';
import type { L } from '@/i18n/t';
import fechaFiscal from '@/assets/work/fecha-fiscal.webp';
import dnotas from '@/assets/work/dnotas.webp';
import controleAgroMobile from '@/assets/work/controle-agro-mobile.webp';

export type Project = {
  slug: string;
  /** Nome do produto (aparece pequeno). */
  name: string;
  /** Título do bloco (em geral, o que o sistema faz). */
  title: L;
  /** Etiqueta pequena acima do título; se ausente, mostra o nome do produto. */
  kicker?: L;
  /** Uma linha de impacto. */
  concept: L;
  /** Parágrafo curto: como funciona. */
  description: L;
  /** Destaques em etiquetas. */
  features: L[];
  role?: L;
  stack: string[];
  image: ImageMetadata;
  imageAlt: string;
  link?: { label: string; href: string };
  /** Pendências de revisão — não aparecem no site. */
  review?: string;

  /* --- Estudo de caso (/projects/[slug]) -----------------------------------
   * Só aparece o que estiver preenchido: seção vazia some da página.
   * Nada de métricas, clientes ou faturamento sem confirmação do William. */
  /** Empresa ou marca dona do produto. */
  company?: string;
  /** Tipo de produto (web, mobile, API…). */
  category?: L;
  /** Situação atual (no ar, em desenvolvimento…). */
  status?: L;
  /** 02 — The Problem */
  problem?: L;
  /** 03 — The Solution (se ausente, usa a descrição) */
  solution?: L;
  /** 04 — Development: como foi construído */
  development?: L;
  /** Integrações com outros sistemas/serviços */
  integrations?: L[];
  /** Desafios técnicos */
  challenges?: L[];
  /** 06 — The Result: só com dados reais */
  result?: L;
  /** Aviso quando as telas usam dados de demonstração */
  demoData?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'fecha-fiscal',
    name: 'Fecha Fiscal',
    title: { pt: 'Fechamento fiscal automático', en: 'Automated tax closing' },
    concept: {
      pt: 'Para escritórios de contabilidade: as notas de entrada chegam da SEFAZ já classificadas e prontas para o Domínio.',
      en: 'For accounting firms: incoming invoices arrive from SEFAZ already classified and ready for Domínio.',
    },
    description: {
      pt: 'Todo dia o sistema entra na SEFAZ com o certificado digital de cada CNPJ, faz a manifestação do destinatário e traz as notas novas. Cada CFOP sai com observação e acumulador certos, e o TXT é gerado no leiaute do Domínio Sistemas — é importar e fechar o mês. A carteira inteira num painel só.',
      en: 'Every day the system logs into SEFAZ with each company’s digital certificate, acknowledges receipt and pulls the new invoices. Every CFOP comes out with the right note and accumulator, and the TXT is generated in the Domínio Sistemas layout — import it and the month is closed. The whole client portfolio in one dashboard.',
    },
    features: [
      { pt: 'Busca automática na SEFAZ', en: 'Automatic SEFAZ sync' },
      { pt: 'Classificação por CFOP', en: 'CFOP classification' },
      { pt: 'Exportação para o Domínio', en: 'Export to Domínio' },
      { pt: 'Certificados criptografados', en: 'Encrypted certificates' },
    ],
    stack: [],
    image: fechaFiscal,
    imageAlt: 'Site do Fecha Fiscal em notebook e celular',
    link: { label: 'fechafiscal.com.br', href: 'https://fechafiscal.com.br/' },
    review: 'Informar tecnologias e o seu papel (o site diz que o produto é operado por outra empresa).',
    category: { pt: 'Aplicação web — automação fiscal', en: 'Web application — tax automation' },
    problem: {
      pt: 'No escritório de contabilidade, buscar as notas de entrada de cada CNPJ na SEFAZ e classificá-las para importar no Domínio é trabalho manual — repetido todo mês, cliente por cliente.',
      en: 'At an accounting firm, pulling each company’s incoming invoices from SEFAZ and classifying them for Domínio is manual work — repeated every month, client by client.',
    },
    integrations: [
      { pt: 'SEFAZ (manifestação do destinatário)', en: 'SEFAZ (recipient acknowledgement)' },
      { pt: 'Certificado digital de cada CNPJ', en: 'Each company’s digital certificate' },
      { pt: 'Domínio Sistemas (TXT no leiaute de importação)', en: 'Domínio Sistemas (import-layout TXT)' },
    ],
  },
  {
    slug: 'dnotas',
    name: 'Dnotas',
    title: { pt: 'NF-e automática para marketplaces', en: 'Automatic invoicing for marketplaces' },
    concept: {
      pt: 'Cada pedido aprovado na Shopee, no Mercado Livre ou no TikTok Shop vira NF-e autorizada na SEFAZ, sem digitação.',
      en: 'Every approved order on Shopee, Mercado Livre or TikTok Shop becomes a SEFAZ-authorized invoice — no typing.',
    },
    description: {
      pt: 'Conecta mais de 7 marketplaces por API oficial. O pedido aprovado gera a NF-e, assina com o certificado A1, transmite à SEFAZ, baixa o estoque e gera a etiqueta de envio, que já é enviada para o pedido. O cliente acompanha tudo num portal: notas, XML e DANFE, etiquetas, cancelamento, carta de correção e estoque contábil — com base de dados isolada por cliente.',
      en: 'Connects 7+ marketplaces through their official APIs. An approved order generates the invoice, signs it with the A1 certificate, sends it to SEFAZ, updates stock and creates the shipping label, which is sent straight to the order. Clients follow everything in a portal: invoices, XML and DANFE, labels, cancellations, corrections and stock — with an isolated database per client.',
    },
    features: [
      { pt: '7+ marketplaces', en: '7+ marketplaces' },
      { pt: 'Etiquetas de envio', en: 'Shipping labels' },
      { pt: 'Estoque contábil integrado', en: 'Built-in stock control' },
      { pt: 'Portal do cliente', en: 'Client portal' },
      { pt: 'Multiempresa', en: 'Multi-company' },
    ],
    role: { pt: 'Desenvolvedor full stack', en: 'Full stack developer' },
    stack: ['Node.js', 'JavaScript', 'Oracle', 'APIs REST'],
    image: dnotas,
    imageAlt: 'Plataforma Dnotas em notebook e celular',
    link: { label: 'market.dnotas.com.br', href: 'https://market.dnotas.com.br/' },
    company: 'Dnotas',
    category: { pt: 'Plataforma web — NF-e e integrações', en: 'Web platform — invoicing & integrations' },
    problem: {
      pt: 'Quem vende em vários marketplaces precisa emitir uma NF-e por pedido, baixar o estoque e gerar a etiqueta de envio — à mão, pedido a pedido, em cada canal.',
      en: 'Selling on several marketplaces means issuing one invoice per order, updating stock and creating the shipping label — by hand, order by order, on every channel.',
    },
    integrations: [
      { pt: 'APIs oficiais de 7+ marketplaces (Shopee, Mercado Livre, TikTok Shop…)', en: 'Official APIs of 7+ marketplaces (Shopee, Mercado Livre, TikTok Shop…)' },
      { pt: 'SEFAZ — emissão, cancelamento e carta de correção', en: 'SEFAZ — issuing, cancellation and correction letters' },
      { pt: 'Assinatura com certificado A1', en: 'A1 certificate signing' },
      { pt: 'Etiquetas de envio dos marketplaces', en: 'Marketplace shipping labels' },
    ],
    challenges: [
      { pt: 'Base de dados isolada por cliente', en: 'Isolated database per client' },
      { pt: 'Fluxo automático do pedido aprovado até a nota autorizada', en: 'Automatic flow from approved order to authorized invoice' },
    ],
  },
  {
    slug: 'controle-agro',
    name: 'Controle Agro',
    title: 'Controle Agro',
    kicker: { pt: 'Gestão completa de fazenda', en: 'Complete farm management' },
    concept: {
      pt: 'Rebanho, pesagem, vacinação, reprodução e financeiro num app só.',
      en: 'Herd, weighing, vaccination, breeding and finances in a single app.',
    },
    description: {
      pt: 'O Controle Agro é um aplicativo para Android e iOS feito para o dia a dia da fazenda: animais, lotes e pastos, pesagens, vacinas e tratamentos, reprodução, financeiro, estoque de insumos e alertas. Funciona sem internet e sincroniza na nuvem com toda a equipe.',
      en: 'Controle Agro is an Android and iOS app for everyday farm work: animals, lots and pastures, weighing, vaccines and treatments, breeding, finances, supply stock and alerts. Works offline and syncs to the cloud with the whole team.',
    },
    features: [
      { pt: 'Pesagem e vacinação', en: 'Weighing & vaccination' },
      { pt: 'Reprodução', en: 'Breeding' },
      { pt: 'Financeiro', en: 'Finances' },
      { pt: 'Funciona offline', en: 'Works offline' },
      { pt: 'Android e iOS', en: 'Android & iOS' },
    ],
    stack: ['Flutter', 'Firebase', 'Hive'],
    image: controleAgroMobile,
    imageAlt: 'Tela inicial do aplicativo Controle Agro num celular, com dados de demonstração',
    review: 'Ainda sem site. Confirmar status (publicado nas lojas?) e seu papel no projeto.',
    category: { pt: 'Aplicativo mobile — Android e iOS', en: 'Mobile app — Android & iOS' },
    problem: {
      pt: 'Na fazenda, o controle do rebanho costuma ficar no caderno ou na planilha — difícil de manter em dia no campo e de dividir com a equipe.',
      en: 'On the farm, herd records usually live in a notebook or a spreadsheet — hard to keep up to date in the field and to share with the team.',
    },
    development: {
      pt: 'App em Flutter com Firebase. Funciona offline primeiro (dados locais com Hive) e sincroniza quando há sinal. Acesso da equipe com permissões por papel: dono, gerente, funcionário e visualizador.',
      en: 'Flutter app on Firebase. Offline-first (local data with Hive), syncing when there is signal. Team access with role permissions: owner, manager, staff and viewer.',
    },
    integrations: [
      { pt: 'Firebase (login, nuvem e arquivos)', en: 'Firebase (auth, cloud data and files)' },
      { pt: 'Exportação em CSV e PDF', en: 'CSV and PDF export' },
    ],
    challenges: [
      { pt: 'Uso no campo, sem internet', en: 'Field use with no connection' },
      { pt: 'Vários usuários na mesma fazenda', en: 'Several users on the same farm' },
    ],
    demoData: true,
  },
];

/**
 * Fora do site por enquanto (pedido do William): Envio-Docs, UaiViu e ValidaBR API.
 * As informações completas estão no histórico do Git (commit 322baac, src/data/projects.ts)
 * e no currículo; imagens em src/assets/work/envio-docs.png e uaiviu.png.
 */
