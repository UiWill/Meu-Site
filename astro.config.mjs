// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * SITE_URL e BASE_PATH permitem publicar em domínio próprio (wmnoir.com.br, base "/")
 * ou no GitHub Pages do repositório sem domínio (https://uiwill.github.io, base "/Meu-Site").
 */
const site = process.env.SITE_URL ?? 'https://wmnoir.com.br';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  // /bruto é a página de links do Clube do Bruto (projeto separado): fora do sitemap da WM NOIR
  integrations: [sitemap({ filter: (page) => !page.includes('/bruto') })],
  redirects: { '/dev': '/projects' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { format: 'directory', inlineStylesheets: 'auto' },
  image: { responsiveStyles: false },
});
