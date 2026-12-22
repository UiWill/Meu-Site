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

export type BrutoProduct = {
  name: string;
  /** Loja onde está à venda (ex.: "Mercado Livre"). */
  store: string;
  href: string;
  image: ImageMetadata;
  /** Só com preço conferido. Preço muda: se não for atualizar, deixe sem. */
  price?: string;
  /** Link de afiliado? Mostra o aviso no fim da lista. */
  affiliate?: boolean;
};

export const bruto = {
  name: 'Clube do Bruto',
  line: 'Promoção de ferramenta, cuidado pessoal e peça de carro e moto.',
  motto: 'Se vira, rapaz.',
  group: 'https://chat.whatsapp.com/FsTjg7nvdVKCfFPID5DE7T?s=cl&p=i&iam=2',
};

export const products: BrutoProduct[] = [];
