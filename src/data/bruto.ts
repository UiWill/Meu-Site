/**
 * CLUBE DO BRUTO — página de links da bio do Instagram: wmnoir.com.br/bruto
 *
 * Projeto separado da WM NOIR: só usa o mesmo domínio. A página tem HTML, fontes e
 * cores próprias (src/pages/bruto.astro) e não aparece no menu nem no sitemap do site.
 *
 * PARA FIXAR UM PRODUTO: salve a foto em src/assets/bruto/produtos/, importe aqui e
 * acrescente um objeto em `products`. A ordem da lista é a ordem na página.
 * Com a lista vazia, a área de produtos não aparece.
 */
import type { ImageMetadata } from 'astro';
import sabonete from '@/assets/bruto/produtos/sabonete-deep-blue.webp';

export type BrutoProduct = {
  name: string;
  /** Para onde o link leva (ex.: "Ver no Mercado Livre"). */
  store: string;
  href: string;
  image: ImageMetadata;
  /** Uma frase que vende (até ~90 caracteres). Só o que dá para comprovar no anúncio. */
  description?: string;
  /** Só com preço conferido. Preço muda: se não for atualizar, deixe sem. */
  price?: string;
  /** Link de afiliado? Mostra o aviso no fim da lista. */
  affiliate?: boolean;
};

export const bruto = {
  name: 'Clube do Bruto',
  line: 'Promoção de tudo que é coisa de homem.',
  motto: 'Se vira, rapaz.',
  group: 'https://chat.whatsapp.com/FsTjg7nvdVKCfFPID5DE7T?s=cl&p=i&iam=2',
};

export const products: BrutoProduct[] = [
  {
    // Fatos conferidos em 22/12/2026: anúncio (print do William) e properjack.com.br
    // (carvão ativado, fragrância amadeirada, barra de 120 g, kit com 2).
    name: 'Kit 2 sabonetes Deep Blue, da Proper Jack',
    description: 'Larga o sabonete de florzinha. Esse tem carvão ativado e cheiro amadeirado.',
    store: 'Ver no Mercado Livre',
    href: 'https://meli.la/1oRv2NM',
    image: sabonete,
    affiliate: true,
  },
];
