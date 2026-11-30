/**
 * Botão PT/EN: troca só os textos de leitura (elementos com data-en).
 * Marca, nomes de seção e títulos editoriais não têm data-en e nunca mudam.
 * A escolha fica salva no navegador. Antes/depois da troca, outros módulos
 * (ex.: animação de texto) podem reagir via onLangChange.
 */
export type Lang = 'pt' | 'en';
const KEY = 'noir-lang';

type Hook = { before: () => void; after: () => void };
const hooks: Hook[] = [];

export const onLangChange = (before: () => void, after: () => void) => hooks.push({ before, after });

export function getLang(): Lang {
  try {
    return localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
  } catch {
    return 'pt';
  }
}

function apply(lang: Lang) {
  document.querySelectorAll<HTMLElement>('[data-en]').forEach((el) => {
    const value = lang === 'en' ? el.dataset.en : el.dataset.pt;
    if (value !== undefined && el.textContent !== value) el.textContent = value;
  });
  document.querySelectorAll<HTMLElement>('[data-en-label]').forEach((el) => {
    const value = lang === 'en' ? el.dataset.enLabel : el.dataset.ptLabel;
    if (value) el.setAttribute('aria-label', value);
  });
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)),
  );
}

export function setLang(lang: Lang) {
  if (document.documentElement.dataset.lang === lang) return;
  hooks.forEach((h) => h.before());
  apply(lang);
  document.documentElement.dataset.lang = lang;
  hooks.forEach((h) => h.after());
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* navegação privada: só não salva */
  }
}

export function initLang() {
  const lang = getLang();
  apply(lang);
  document.documentElement.dataset.lang = lang;
  document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.langBtn === 'en' ? 'en' : 'pt')),
  );
}
