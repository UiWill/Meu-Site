/**
 * Cursor personalizado (opcional): ponto marfim + anel que cresce sobre links e
 * imagens. Acompanha o mouse sem atraso (posição aplicada direto, no mesmo quadro).
 * Rótulos ("Ver", "Abrir"…) vêm de data-cursor.
 * Só existe em dispositivos com mouse preciso e sem movimento reduzido.
 * Some sobre campos de formulário, onde o cursor do sistema é mantido.
 */
import { finePointer, prefersReducedMotion } from './tokens';

export function initCursor() {
  const el = document.querySelector<HTMLElement>('.cursor');
  if (!el || !finePointer() || prefersReducedMotion()) return;

  const label = el.querySelector<HTMLElement>('.cursor-label');
  document.documentElement.classList.add('has-cursor');

  const move = (x: number, y: number) => {
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  let visible = false;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      if (!visible) {
        visible = true;
        el.classList.add('is-visible');
      }
      move(e.clientX, e.clientY);
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    visible = false;
    el.classList.remove('is-visible');
  });

  const precise = 'input, textarea, select, [contenteditable="true"]';
  const interactive = 'a, button, [data-cursor], summary, label';

  document.addEventListener('pointerover', (e) => {
    const target = e.target as Element;
    if (target.closest(precise)) {
      el.classList.add('is-hidden');
      return;
    }
    el.classList.remove('is-hidden');
    const hit = target.closest<HTMLElement>(interactive);
    const text = hit?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
    el.classList.toggle('is-active', Boolean(hit));
    el.classList.toggle('has-label', Boolean(text));
    if (label) label.textContent = text;
  });

  window.addEventListener('pointerdown', () => el.classList.add('is-down'));
  window.addEventListener('pointerup', () => el.classList.remove('is-down'));
}
