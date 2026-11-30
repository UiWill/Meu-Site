/**
 * The Imp — interações do mascote.
 *
 * 1. Deixas de pose: um elemento com `data-imp-cue="point"` faz o Imp mais próximo
 *    (dentro do ancestral `[data-imp-scope]`) trocar para essa pose enquanto o
 *    ponteiro ou o foco estiverem nele. Ex.: na 404, o Imp aponta para o botão.
 * 2. Easter egg: digitar "imp" em qualquer página (fora de campos de texto) faz o
 *    Imp subir no canto da tela, acenar e ir embora. A dica fica no console.
 */

function initCues() {
  document.querySelectorAll<HTMLElement>('[data-imp-cue]').forEach((el) => {
    const scope = el.closest('[data-imp-scope]') ?? document;
    const imp = scope.querySelector<HTMLElement>('.imp');
    const pose = el.dataset.impCue;
    if (!imp || !pose) return;
    const on = () => (imp.dataset.state = pose);
    const off = () => {
      if (imp.dataset.state === pose) delete imp.dataset.state;
    };
    el.addEventListener('pointerenter', on);
    el.addEventListener('pointerleave', off);
    el.addEventListener('focus', on);
    el.addEventListener('blur', off);
  });
}

let summoning = false;

function summon() {
  if (summoning) return;
  const tpl = document.getElementById('imp-summon') as HTMLTemplateElement | null;
  const node = tpl?.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined;
  if (!node) return;
  summoning = true;
  document.body.append(node);
  const img = node.querySelector('img');
  const show = () => requestAnimationFrame(() => node.classList.add('is-in'));
  if (img && !img.complete) img.addEventListener('load', show, { once: true });
  else show();
  setTimeout(() => {
    node.classList.remove('is-in');
    node.classList.add('is-out');
    setTimeout(() => {
      node.remove();
      summoning = false;
    }, 700);
  }, 3200);
}

function initSecret() {
  const word = 'imp';
  let typed = '';
  document.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement | null;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-word.length);
    if (typed === word) {
      typed = '';
      summon();
    }
  });

  const en = document.documentElement.dataset.lang === 'en';
  console.log('%cWM NOIR', 'font: italic 600 26px "Bodoni Moda Variable", Georgia, serif; color: #8c2234;');
  console.log(en ? 'Psst. Type "imp" on any page.' : 'Psst. Digite "imp" em qualquer página.');
}

export function initImp() {
  initCues();
  initSecret();
}
