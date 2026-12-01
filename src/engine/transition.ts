import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

export type Transition = {
  leave: (curtain: HTMLElement) => gsap.core.Animation;
  enter: (curtain: HTMLElement) => gsap.core.Animation;
};

let current: Transition = {
  leave: (curtain) =>
    gsap
      .timeline()
      .set(curtain, { autoAlpha: 1 })
      .fromTo(curtain.querySelector('.curtain__panel'), { yPercent: 100 }, { yPercent: 0, duration: 0.8, ease: ease.inOut }),
  enter: (curtain) =>
    gsap
      .timeline()
      .to(curtain.querySelector('.curtain__panel'), { yPercent: -100, duration: 0.8, ease: ease.inOut })
      .set(curtain, { autoAlpha: 0 }),
};

const reduced: Transition = {
  leave: (curtain) => gsap.timeline().set(curtain, { autoAlpha: 1 }).fromTo(curtain, { opacity: 0 }, { opacity: 1, duration: 0.15 }),
  enter: (curtain) => gsap.to(curtain, { autoAlpha: 0, duration: 0.15 }),
};

export const setTransition = (transition: Transition) => {
  current = transition;
};

const getCurtain = () => document.getElementById('curtain') as HTMLElement;
const selected = () => (prefersReducedMotion() ? reduced : current);
export const playLeave = () => Promise.resolve(selected().leave(getCurtain()));
export const playEnter = () => Promise.resolve(selected().enter(getCurtain()));
