/**
 * Abertura editorial curta (≈1,6 s), só na primeira visita da sessão.
 * O conteúdo já está carregado por trás; a abertura não bloqueia a navegação
 * e pode ser pulada com um clique ou qualquer tecla.
 * `onLift` é chamado quando a cortina começa a subir (início das animações da página).
 */
import { gsap } from 'gsap';
import { motion } from './tokens';

export function playIntro(onLift: () => void): void {
  const root = document.documentElement;
  const intro = document.querySelector<HTMLElement>('.intro');
  if (!intro || !root.classList.contains('intro-on')) {
    intro?.remove();
    onLift();
    return;
  }

  let lifted = false;
  const lift = () => {
    if (lifted) return;
    lifted = true;
    onLift();
  };
  const finish = () => {
    sessionStorage.setItem('noir-intro', '1');
    root.classList.remove('intro-on');
    intro.remove();
    lift();
  };

  const tl = gsap.timeline({ onComplete: finish });
  tl.from('.intro-wm', { yPercent: 110, duration: 0.9, ease: motion.ease })
    .from('.intro-noir', { yPercent: 110, duration: 1.1, ease: motion.ease }, 0.12)
    .from('.intro-rule', { scaleX: 0, duration: 0.8, ease: motion.easeInOut }, 0.5)
    .to('.intro-inner', { yPercent: -18, opacity: 0, duration: 0.6, ease: 'power3.in' }, 1.35)
    .call(lift, [], 1.4)
    .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: motion.easeInOut }, 1.45);

  const skip = () => tl.progress(1);
  intro.addEventListener('click', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
}
