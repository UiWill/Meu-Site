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
import controleAgro from '@/assets/work/controle-agro.webp';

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
      pt: 'O Controle Agro é um aplicativo e painel web para o dia a dia da fazenda: cadastro de animais, lotes, pesagens, vacinas e manejos, taxa de prenhez, financeiro e alertas. Funciona no computador e no celular.',
      en: 'Controle Agro is an app and web dashboard for everyday farm work: animal records, lots, weighing, vaccines and handling, pregnancy rate, finances and alerts. Works on desktop and mobile.',
    },
    features: [
      { pt: 'Pesagem e vacinação', en: 'Weighing & vaccination' },
      { pt: 'Reprodução', en: 'Breeding' },
      { pt: 'Financeiro', en: 'Finances' },
      { pt: 'Web + celular', en: 'Web + mobile' },
    ],
    stack: [],
    image: controleAgro,
    imageAlt: 'Painel e aplicativo do Controle Agro em notebook e celular',
    review: 'Ainda sem site. Informar tecnologias quando quiser.',
  },
];

/**
 * Fora do site por enquanto (pedido do William): Envio-Docs, UaiViu e ValidaBR API.
 * As informações completas estão no histórico do Git (commit 322baac, src/data/projects.ts)
 * e no currículo; imagens em src/assets/work/envio-docs.png e uaiviu.png.
 */
