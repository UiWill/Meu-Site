/**
 * Menu em tela cheia: abre com animação editorial, prende o foco, fecha com Esc,
 * devolve o foco ao botão e torna o resto da página inerte enquanto aberto.
 */
import { gsap } from 'gsap';
import { motion, prefersReducedMotion } from './tokens';

export function initMenu() {
  const menu = document.getElementById('site-menu');
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]');
  if (!menu || !toggles.length) return;

  const panel = menu.querySelector<HTMLElement>('.menu-panel');
  const items = menu.querySelectorAll<HTMLElement>('[data-menu-item]');
  const extras = menu.querySelectorAll<HTMLElement>('[data-menu-extra]');
  const outside = [document.getElementById('main'), document.querySelector('.site-footer')].filter(
    Boolean,
  ) as HTMLElement[];
  let open = false;
  let lastFocus: HTMLElement | null = null;

  const setExpanded = (value: boolean) => {
    toggles.forEach((t) => {
      t.setAttribute('aria-expanded', String(value));
      const label = value ? t.dataset.labelClose : t.dataset.labelOpen;
      if (label) t.setAttribute('aria-label', label);
      const text = t.querySelector('[data-menu-text]');
      if (text) text.textContent = value ? 'Close' : 'Menu';
    });
  };

  const show = () => {
    open = true;
    lastFocus = document.activeElement as HTMLElement;
    menu.hidden = false;
    document.documentElement.classList.add('menu-open');
    outside.forEach((el) => (el.inert = true));
    setExpanded(true);

    if (prefersReducedMotion()) {
      gsap.set([panel, items, extras], { clearProps: 'all' });
    } else {
      gsap
        .timeline()
        .fromTo(panel, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: motion.easeInOut })
        .fromTo(items, { yPercent: 105 }, { yPercent: 0, duration: 1, ease: motion.ease, stagger: 0.05 }, 0.35)
        .fromTo(extras, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: motion.easeSoft, stagger: 0.06 }, 0.6);
    }
    menu.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true });
  };

  const hide = (restoreFocus = true) => {
    if (!open) return;
    open = false;
    setExpanded(false);
    const done = () => {
      menu.hidden = true;
      document.documentElement.classList.remove('menu-open');
      outside.forEach((el) => (el.inert = false));
      if (restoreFocus) lastFocus?.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) return done();
    gsap.to(panel, { clipPath: 'inset(100% 0 0% 0)', duration: 0.6, ease: motion.easeInOut, onComplete: done });
  };

  toggles.forEach((t) => t.addEventListener('click', () => (open ? hide() : show())));

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      hide();
      return;
    }
    if (e.key !== 'Tab') return;
    // Foco preso dentro do menu.
    const focusables = [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => el.offsetParent !== null,
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Ao navegar para a mesma página (ex.: Index na Home), apenas fecha.
  menu.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) =>
    a.addEventListener('click', () => {
      if (a.getAttribute('aria-current') === 'page') hide(false);
    }),
  );
}
