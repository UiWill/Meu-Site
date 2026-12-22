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
import furadeira from '@/assets/bruto/produtos/furadeira-mymotors.webp';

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
    // Conferido em 22/12/2026 pelo anúncio (print do William): 2 baterias, maleta com
    // acessórios, +50 mil vendidos. O "48V" do nome ficou de fora de propósito: guias
    // de compra dizem que não é a tensão real da bateria.
    name: 'Parafusadeira e furadeira sem fio, da MyMotors',
    description: 'Para de pedir a do vizinho. Vem com 2 baterias e maleta, e já passou de 50 mil vendidas.',
    store: 'Ver no Mercado Livre',
    href: 'https://www.mercadolivre.com.br/parafusadeira-furadeira-48v-profissional-2-baterias-sem-fio/up/MLBU3584842699?pdp_filters=item_id%3AMLB4317803385',
    image: furadeira,
  },
];
