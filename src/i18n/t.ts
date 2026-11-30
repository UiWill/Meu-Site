/**
 * Textos bilíngues. Um texto pode ser:
 *  - string: igual nos dois idiomas (marca, nomes de seção, títulos editoriais — nunca traduzir)
 *  - { pt, en }: traduzido pelo botão PT/EN do cabeçalho
 * O HTML sai em português (idioma principal); o inglês é aplicado no navegador.
 */
export type L = string | { pt: string; en: string };

export const pt = (l: L): string => (typeof l === 'string' ? l : l.pt);
export const en = (l: L): string => (typeof l === 'string' ? l : l.en);

/** Atributos para um elemento folha (só texto) que troca de idioma. */
export function tr(l: L): Record<string, string> {
  return typeof l === 'string' || l.pt === l.en ? {} : { 'data-pt': l.pt, 'data-en': l.en };
}
