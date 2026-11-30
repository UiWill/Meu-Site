/**
 * WM NOIR — sistema de animação (GSAP + SplitText; ScrollTrigger só para parallax).
 *
 * Atributos declarativos usados nos componentes:
 *   data-reveal="lines"   títulos revelados linha a linha por máscara
 *   data-reveal="chars"   letras sobem uma a uma (manchetes)
 *   data-reveal="image"   imagem revelada por recorte + leve zoom
 *   data-reveal="up"      bloco sobe e aparece
 *   data-reveal="fade"    bloco aparece
 *   data-stagger          filhos entram em sequência
 *   data-parallax="0.15"  deslocamento sutil durante a rolagem (só desktop)
 *   data-delay="0.2"      atraso opcional
 *   data-immediate        anima ao carregar (acima da dobra), sem esperar a rolagem
 *
 * As revelações são disparadas por IntersectionObserver (nativo e leve).
 * Sem JavaScript ou com movimento reduzido, tudo fica visível e estático.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { motion, prefersReducedMotion } from './tokens';
import { onLangChange } from './lang';

gsap.registerPlugin(ScrollTrigger, SplitText);

type Player = { play: () => void };
const queue = new Map<Element, Player>();

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      queue.get(entry.target)?.play();
      queue.delete(entry.target);
      io.unobserve(entry.target);
    });
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0 },
);

/** Toca imediatamente (acima da dobra) ou quando o elemento entra na tela. */
function schedule(el: HTMLElement, player: Player) {
  if (el.dataset.immediate !== undefined) {
    player.play();
    return;
  }
  queue.set(el, player);
  io.observe(el);
}

const delayOf = (el: Element) => Number((el as HTMLElement).dataset.delay ?? 0);

const splits: { revert: () => void; resplit: () => void }[] = [];
onLangChange(
  () => splits.forEach((s) => s.revert()),
  () => splits.forEach((s) => s.resplit()),
);

function revealLines(el: HTMLElement) {
  const byChar = el.dataset.reveal === 'chars';
  let played = false;
  let current: gsap.core.Tween | undefined;

  // Leitores de tela leem uma cópia íntegra do texto; a versão fatiada fica oculta para eles.
  const clean = () => el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const sr = document.createElement('span');
  sr.className = 'sr-only';
  sr.textContent = clean();
  el.before(sr);

  let split: SplitText | undefined;
  const make = () => {
    split = SplitText.create(el, {
      type: byChar ? 'chars,lines' : 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      aria: 'hidden',
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        current = gsap.from(byChar ? self.chars : self.lines, {
          yPercent: 112,
          rotate: byChar ? 4 : 0,
          duration: motion.reveal,
          ease: motion.ease,
          stagger: byChar ? 0.035 : 0.1,
          delay: delayOf(el),
          paused: !played,
        });
        // Ao redividir (resize ou troca de idioma), linhas já reveladas continuam visíveis.
        if (played) current.progress(1);
        return current;
      },
    });
  };
  make();

  // Troca de idioma: desfaz a divisão, o texto é trocado e a divisão é refeita.
  splits.push({
    revert: () => split?.revert(),
    resplit: () => {
      sr.textContent = clean();
      make();
    },
  });

  schedule(el, {
    play: () => {
      played = true;
      current?.play();
    },
  });
}

function revealImage(el: HTMLElement) {
  const media = el.querySelector('img, svg, video, .plate-inner, .sheet');
  const tl = gsap.timeline({ paused: true, delay: delayOf(el) });
  tl.to(el, { clipPath: 'inset(0% 0 0 0)', duration: motion.reveal * 1.1, ease: motion.easeInOut });
  if (media) {
    // Imagens com parallax mantêm o transform (o scrub continua controlando o eixo Y).
    const keep = media.hasAttribute('data-parallax');
    tl.from(media, { scale: 1.2, duration: motion.reveal * 1.6, ease: motion.ease, clearProps: keep ? '' : 'transform' }, 0);
  }
  schedule(el, { play: () => tl.play() });
}

function revealBlock(el: HTMLElement) {
  const tween = gsap.fromTo(
    el,
    { opacity: 0, y: el.dataset.reveal === 'up' ? 36 : 0 },
    { opacity: 1, y: 0, duration: motion.slow, ease: motion.easeSoft, delay: delayOf(el), paused: true, clearProps: 'transform' },
  );
  schedule(el, { play: () => tween.play() });
}

function revealStagger(el: HTMLElement) {
  const tween = gsap.fromTo(
    el.children,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: motion.slow,
      ease: motion.easeSoft,
      stagger: Number(el.dataset.stagger || motion.stagger),
      delay: delayOf(el),
      paused: true,
      clearProps: 'transform',
    },
  );
  schedule(el, { play: () => tween.play() });
}

function parallax(el: HTMLElement) {
  const amount = Number(el.dataset.parallax || 0.12);
  gsap.fromTo(
    el,
    { yPercent: -amount * 40 },
    {
      yPercent: amount * 40,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  );
}

export async function initMotion() {
  if (prefersReducedMotion()) return;
  // As máscaras de linha dependem das fontes finais: espera o carregamento.
  await document.fonts.ready;

  const all = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<HTMLElement>(sel)] as unknown as T[];
  all<HTMLElement>('[data-reveal="lines"], [data-reveal="chars"]').forEach(revealLines);
  all<HTMLElement>('[data-reveal="image"]').forEach(revealImage);
  all<HTMLElement>('[data-reveal="up"], [data-reveal="fade"]').forEach(revealBlock);
  all<HTMLElement>('[data-stagger]').forEach(revealStagger);

  gsap.matchMedia().add('(min-width: 900px)', () => {
    all<HTMLElement>('[data-parallax]').forEach(parallax);
  });
}

export { gsap, ScrollTrigger };
