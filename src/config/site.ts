/**
 * WM NOIR — configuração central.
 * Tudo que é "dado da marca" (nome, slogans, navegação, redes, contato) vive aqui,
 * para que nenhum componente precise repetir essas informações.
 */
import type { L } from '@/i18n/t';

export const site = {
  brand: 'WM NOIR',
  founder: 'William Martins',
  slogan: 'The Art of Irreverence.',
  tagline: 'Technology. Style. Art. Identity.',
  motto: 'My individual world',
  established: 2026,
  locale: 'pt-BR',
  defaultDescription:
    'WM NOIR — o mundo independente de William Martins. Desenvolvimento de software, estilo, fotografia, arte e projetos independentes.',
  location: 'Bom Despacho, Minas Gerais — Brasil',
} as const;

export type NavItem = {
  label: string;
  href: string;
  description: L;
};

/** Navegação completa (menu em tela cheia). A ordem define a numeração editorial. */
export const nav: NavItem[] = [
  { label: 'Index', href: '/', description: { pt: 'O mundo independente', en: 'The independent world' } },
  { label: 'Editorial', href: '/editorial', description: { pt: 'Estilo e expressão visual', en: 'Style & visual expression' } },
  { label: 'Projects', href: '/projects', description: { pt: 'Desenvolvimento de software', en: 'Software development' } },
  { label: 'Archive', href: '/archive', description: { pt: 'Projetos independentes e arte', en: 'Independent work & art' } },
  { label: 'About', href: '/about', description: 'William Martins' },
  { label: 'Contact', href: '/contact', description: { pt: 'Conversas e parcerias', en: 'Conversations & collaborations' } },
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
export const contactChannels: {
  id: string;
  number: string;
  title: string;
  subtitle: L;
  subject: string;
}[] = [
  { id: 'dev', number: '01', title: 'Development', subtitle: { pt: 'Vagas, freelas e sistemas', en: 'Jobs, freelance and systems' }, subject: 'WM NOIR — Desenvolvimento' },
  { id: 'creative', number: '02', title: 'Creative Projects', subtitle: { pt: 'Projetos criativos', en: 'Creative projects' }, subject: 'WM NOIR — Projeto criativo' },
  { id: 'style', number: '03', title: 'Style & Photography', subtitle: { pt: 'Ensaios, editoriais e trabalhos como modelo', en: 'Shoots, editorials and modeling' }, subject: 'WM NOIR — Estilo e fotografia' },
  { id: 'collab', number: '04', title: 'Collaborations', subtitle: { pt: 'Marcas, artistas e parcerias', en: 'Brands, artists and partnerships' }, subject: 'WM NOIR — Colaboração' },
];
