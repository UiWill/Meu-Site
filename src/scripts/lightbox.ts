/**
 * Visualização ampliada de imagens com <dialog> nativo:
 * foco gerenciado pelo navegador, Esc fecha, setas navegam, clique fora fecha.
 * Uso: botões com data-lightbox="grupo" data-index="0" e um <dialog data-lightbox-dialog="grupo">
 * contendo <template data-slide> com as imagens em alta.
 */
import { gsap } from 'gsap';
import { prefersReducedMotion } from './tokens';

export function initLightbox() {
  document.querySelectorAll<HTMLDialogElement>('dialog[data-lightbox-dialog]').forEach((dialog) => {
    const group = dialog.dataset.lightboxDialog!;
    const slides = [...dialog.querySelectorAll<HTMLTemplateElement>('template[data-slide]')];
    const stage = dialog.querySelector<HTMLElement>('[data-stage]')!;
    const counter = dialog.querySelector<HTMLElement>('[data-counter]');
    const caption = dialog.querySelector<HTMLElement>('[data-caption]');
    let index = 0;

    const render = (i: number, dir = 0) => {
      index = (i + slides.length) % slides.length;
      const slide = slides[index];
      stage.replaceChildren(slide.content.cloneNode(true));
      if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      if (caption) caption.textContent = slide.dataset.caption ?? '';
      if (dir && !prefersReducedMotion()) {
        gsap.fromTo(stage.firstElementChild, { opacity: 0, x: dir * 40 }, { opacity: 1, x: 0, duration: 0.6, ease: 'expo.out' });
      }
    };

    document.querySelectorAll<HTMLElement>(`[data-lightbox="${group}"]`).forEach((btn) =>
      btn.addEventListener('click', () => {
        render(Number(btn.dataset.index ?? 0));
        dialog.showModal();
        document.documentElement.classList.add('lightbox-open');
      }),
    );

    dialog.querySelector('[data-prev]')?.addEventListener('click', () => render(index - 1, -1));
    dialog.querySelector('[data-next]')?.addEventListener('click', () => render(index + 1, 1));
    dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => document.documentElement.classList.remove('lightbox-open'));
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') render(index + 1, 1);
      if (e.key === 'ArrowLeft') render(index - 1, -1);
    });
  });
}
