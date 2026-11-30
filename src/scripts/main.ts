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

/** Anima faixas contínuas (marquee) só enquanto estão visíveis na tela. */
function initMarquees() {
  const io = new IntersectionObserver((entries) =>
    entries.forEach((e) => e.target.classList.toggle('is-running', e.isIntersecting)),
  );
  document.querySelectorAll('.marquee').forEach((m) => io.observe(m));
}

initLang();
initMenu();
initCursor();
initLightbox();
initAutoVideos();
initMarquees();
initImp();
playIntro(() => {
  initMotion().finally(() => (window.__noirReady = true));
});
