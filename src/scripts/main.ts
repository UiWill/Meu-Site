/** Ponto de entrada do JavaScript do site (carregado em todas as páginas). */
import { initMotion } from './motion';
import { initMenu } from './menu';
import { initCursor } from './cursor';
import { initLightbox } from './lightbox';
import { playIntro } from './intro';
import { initAutoVideos } from './video';
import { initLang } from './lang';
import { initImp } from './imp';

declare global {
  interface Window {
    __noirReady?: boolean;
  }
}

/** Anima faixas contínuas (marquee) só enquanto estão visíveis na tela; o botão pausa/retoma. */
function initMarquees() {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => e.target.classList.toggle('is-running', e.isIntersecting)),
  );
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((m) => {
    io.observe(m);
    const btn = m.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    btn?.addEventListener('click', () => {
      const paused = m.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
    });
  });
}

/** Linha de progresso de leitura (só nas páginas que pedem). */
function initReadProgress() {
  const bar = document.querySelector<HTMLElement>('[data-read-progress] span');
  if (!bar) return;
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}

initLang();
initMenu();
initCursor();
initLightbox();
initAutoVideos();
initMarquees();
initReadProgress();
initImp();
playIntro(() => {
  initMotion().finally(() => (window.__noirReady = true));
});
