/**
 * WM NOIR — configuração central.
 * Tudo que é "dado da marca" (nome, slogans, navegação, redes, contato) vive aqui,
 * para que nenhum componente precise repetir essas informações.
 */

export const site = {
  brand: 'WM NOIR',
  founder: 'William Martins',
  slogan: 'The Art of Irreverence.',
  tagline: 'Technology. Fashion. Art. Identity.',
  motto: 'My individual world',
  established: 2026,
  locale: 'pt-BR',
  defaultDescription:
    'WM NOIR — o mundo independente de William Martins. Desenvolvimento de software, moda, fotografia editorial, arte e projetos independentes.',
  location: 'Bom Despacho, Minas Gerais — Brasil',
} as const;

export type NavItem = {
  label: string;
  href: string;
  description: string;
};

/** Navegação completa (menu em tela cheia). A ordem define a numeração editorial. */
export const nav: NavItem[] = [
  { label: 'Index', href: '/', description: 'The independent world' },
  { label: 'Editorial', href: '/editorial', description: 'Fashion & visual expression' },
  { label: 'Digital', href: '/dev', description: 'Development & technology' },
  { label: 'Archive', href: '/archive', description: 'Art, ideas & experiments' },
  { label: 'Projects', href: '/projects', description: 'Independent creations' },
  { label: 'About', href: '/about', description: 'William Martins' },
  { label: 'Contact', href: '/contact', description: 'Conversations & collaborations' },
];

export type SocialLink = {
  id: 'instagram' | 'github' | 'linkedin' | 'tiktok' | 'email';
  label: string;
  handle: string;
  href: string;
};

/**
 * Redes sociais vindas do site anterior (legacy/). Confirmar se continuam ativas.
 * Ver docs/REVISAR.md.
 */
export const social: Record<SocialLink['id'], SocialLink> = {
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    handle: '@7will_martins',
    href: 'https://www.instagram.com/7will_martins/',
  },
  github: {
    id: 'github',
    label: 'GitHub',
    handle: 'UiWill',
    href: 'https://github.com/UiWill',
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'william-martins',
    href: 'https://www.linkedin.com/in/william-martins-83b9ba344/',
  },
  tiktok: {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@williamemanoel7',
    href: 'https://www.tiktok.com/@williamemanoel7',
  },
  email: {
    id: 'email',
    label: 'E-mail',
    handle: 'devwilliamemanoel7@gmail.com',
    href: 'mailto:devwilliamemanoel7@gmail.com',
  },
};

/** Links do rodapé — o documento mestre pede somente estes quatro. */
export const footerSocial: SocialLink['id'][] = ['instagram', 'github', 'linkedin', 'email'];

export const contact = {
  email: social.email.handle,
  /** Currículo em PDF (public/cv). Contém telefone — ver docs/REVISAR.md. */
  cv: '/cv/William-Martins-CV.pdf',
} as const;

/** Assuntos da página de contato: cada um abre o e-mail já com o assunto preenchido. */
export const contactChannels = [
  {
    id: 'dev',
    number: '01',
    title: 'Development',
    subtitle: 'Desenvolvimento e oportunidades profissionais',
    text: 'Vagas, freelas, APIs, sistemas e integrações.',
    subject: 'WM NOIR — Desenvolvimento',
  },
  {
    id: 'creative',
    number: '02',
    title: 'Creative Projects',
    subtitle: 'Projetos criativos',
    text: 'Direção de arte, experiências digitais e ideias fora da caixa.',
    subject: 'WM NOIR — Projeto criativo',
  },
  {
    id: 'fashion',
    number: '03',
    title: 'Fashion & Photography',
    subtitle: 'Moda e fotografia',
    text: 'Ensaios, editoriais e trabalhos como modelo.',
    subject: 'WM NOIR — Moda e fotografia',
  },
  {
    id: 'collab',
    number: '04',
    title: 'Collaborations',
    subtitle: 'Colaborações e parcerias',
    text: 'Marcas, artistas e iniciativas independentes.',
    subject: 'WM NOIR — Colaboração',
  },
] as const;
