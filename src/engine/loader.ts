import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

let format = (progress: number) => String(Math.round(progress)).padStart(3, '0');
let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;

export const setLoaderFormat = (formatter: (progress: number) => string) => {
  format = formatter;
};
export const setLoaderExit = (handler: (root: HTMLElement) => gsap.core.Timeline) => {
  exit = handler;
};

const MIN_SECONDS = 0.65;
const MAX_SECONDS = 1.35;
const wait = (seconds: number) => new Promise((resolve) => setTimeout(resolve, seconds * 1000));

function criticalAssets(): Promise<unknown>[] {
  const images = [...document.querySelectorAll<HTMLImageElement>('img[data-critical], [data-intro] img')];
  return [document.fonts.ready, ...images.map((image) => (image.complete ? Promise.resolve() : image.decode().catch(() => undefined)))];
}

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
}

export async function runLoader() {
  const root = document.getElementById('loader');
  if (!root) return;
  const compact = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  if (prefersReducedMotion() || compact) {
    await Promise.all([
      Promise.race([Promise.all(criticalAssets()), wait(0.65)]),
      wait(0.28),
    ]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.12 });
    finish(root);
    return;
  }

  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const bar = root.querySelector<HTMLElement>('[data-loader-bar]');
  const tasks = criticalAssets();
  let completed = 0;
  let target = 0;
  let shown = 0;
  tasks.forEach((task) => task.then(() => {
    completed += 1;
    target = (completed / tasks.length) * 100;
  }));
  const started = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - started) / 1000;
      const timeCap = Math.min(100, (elapsed / MIN_SECONDS) * 100);
      const goal = elapsed > MAX_SECONDS ? 100 : Math.min(target, timeCap);
      shown += (goal - shown) * 0.24;
      if (goal === 100 && shown > 99.5) shown = 100;
      if (count) count.textContent = format(shown);
      if (bar) bar.style.transform = `scaleX(${shown / 100})`;
      if (shown === 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  if (exit) await exit(root);
  else await gsap.timeline().to(root, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: ease.inOut });
  finish(root);
}
