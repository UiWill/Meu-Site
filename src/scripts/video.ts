/**
 * Vídeos com autoplay discreto: <video data-autoplay> toca sem som só enquanto
 * está visível. Com movimento reduzido ou "economia de dados" fica parado no pôster.
 * Botões <button data-video-toggle aria-controls="id-do-video"> alternam Play/Pause
 * (aria-pressed="true" = pausado).
 *
 * A visibilidade é medida no ancestral [data-video-root] (fora da máscara de revelação):
 * o IntersectionObserver considera o clip-path animado e reportaria "fora da tela".
 */
import { prefersReducedMotion } from './tokens';

type NavConnection = { saveData?: boolean };

export function initAutoVideos() {
  const saveData = (navigator as Navigator & { connection?: NavConnection }).connection?.saveData === true;
  const startPaused = prefersReducedMotion() || saveData;

  document.querySelectorAll<HTMLVideoElement>('video[data-autoplay]').forEach((video) => {
    let userPaused = startPaused;
    const toggles = [...document.querySelectorAll<HTMLButtonElement>(`[data-video-toggle][aria-controls="${video.id}"]`)];

    const sync = () => toggles.forEach((t) => t.setAttribute('aria-pressed', String(video.paused)));
    const tryPlay = () => {
      if (!userPaused) video.play().catch(sync);
    };

    const root = video.closest<HTMLElement>('[data-video-root]') ?? video;
    new IntersectionObserver(([entry]) => (entry.isIntersecting ? tryPlay() : video.pause())).observe(root);
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    toggles.forEach((t) =>
      t.addEventListener('click', () => {
        userPaused = !video.paused;
        if (userPaused) video.pause();
        else video.play().catch(sync);
      }),
    );
    sync();
  });
}
