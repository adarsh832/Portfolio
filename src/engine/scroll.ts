import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

export type ScrollState = { y: number; velocity: number; progress: number };

let lenis: Lenis | null = null;
let nativeBound = false;
const listeners = new Set<(state: ScrollState) => void>();
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((listener) => listener(state));
}

export function initScroll() {
  if (lenis || nativeBound) return;
  if (prefersReducedMotion()) {
    addEventListener('scroll', nativeTick, { passive: true });
    nativeBound = true;
    return;
  }
  lenis = new Lenis({ lerp: 0.095, wheelMultiplier: 1, touchMultiplier: 1.15, anchors: true });
  lenis.on('scroll', (event: Lenis) => {
    state.y = event.scroll;
    state.velocity = event.velocity;
    state.progress = event.limit > 0 ? event.scroll / event.limit : 0;
    ScrollTrigger.update();
    listeners.forEach((listener) => listener(state));
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const onScroll = (listener: (state: ScrollState) => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const scrollState = () => state;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();

export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
  state.y = 0;
  state.velocity = 0;
  state.progress = 0;
}

export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) lenis.scrollTo(target, { duration: 1.25, easing: (time) => 1 - Math.pow(1 - time, 4) });
  else if (typeof target === 'number') scrollTo({ top: target });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}
