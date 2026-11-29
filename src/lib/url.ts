/**
 * Monta URLs internas respeitando o BASE_PATH (GitHub Pages em subpasta ou domínio próprio).
 * Links externos, âncoras e mailto passam intactos.
 */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Compara a rota atual com um link de navegação (ignorando base e barra final). */
export function isCurrent(pathname: string, href: string): boolean {
  const strip = (p: string) => p.replace(import.meta.env.BASE_URL.replace(/\/$/, ''), '').replace(/\/$/, '') || '/';
  const current = strip(pathname);
  const target = strip(url(href));
  return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
}

export function mailto(email: string, subject?: string): string {
  return subject ? `mailto:${email}?subject=${encodeURIComponent(subject)}` : `mailto:${email}`;
}
