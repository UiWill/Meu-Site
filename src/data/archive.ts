/**
 * Archive — entradas do arquivo criativo.
 * Só entram aqui criações reais. As primeiras entradas documentam a própria
 * construção da identidade WM NOIR.
 */

export type ArchiveEntry = {
  id: string;
  number: string;
  title: string;
  category: string;
  date: string;
  description: string;
  /** Peça visual: ilustração vetorial própria ou imagem. */
  visual: 'imp' | 'wordmark' | 'palette' | 'contact-sheet';
};

export const archive: ArchiveEntry[] = [
  {
    id: 'entry-001',
    number: '001',
    title: 'The Imp.',
    category: 'Ilustração / Mascote',
    date: '2026',
    description:
      'Primeiro estudo do mascote NOIR: um diabinho elegante e travesso, desenhado na linguagem rubber hose dos desenhos animados dos anos 1930. Gravata-borboleta, caneta-tinteiro no lugar do tridente. Passe o cursor para ver a piscadela.',
    visual: 'imp',
  },
  {
    id: 'entry-002',
    number: '002',
    title: 'WM / NOIR.',
    category: 'Identidade tipográfica',
    date: '2026',
    description:
      'O logotipo em Bodoni Moda no maior tamanho óptico: hastes finas como fio de cabelo, contraste de revista de moda. WM pequeno e espaçado, NOIR dominante, um traço vinho como assinatura.',
    visual: 'wordmark',
  },
  {
    id: 'entry-003',
    number: '003',
    title: 'Six colours, one mood.',
    category: 'Direção de arte',
    date: '2026',
    description:
      'A paleta oficial: preto absoluto, vinho noir, marfim vintage, tabaco, cinza prata e preto suave. Setenta por cento escuridão, vinte de papel antigo, sete de vinho.',
    visual: 'palette',
  },
];
