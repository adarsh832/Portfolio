import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger, SplitText);

const durations = { lines: 1.15, words: 1.05, chars: 0.85 } as const;
const staggers = { lines: 0.07, words: 0.028, chars: 0.016 } as const;

function splitTween(element: HTMLElement, isIntro: boolean) {
  const type = (element.dataset.split || 'lines') as keyof typeof durations;
  const delay = Number.parseFloat(element.dataset.delay || '0');
  const state = { tween: undefined as gsap.core.Tween | undefined, done: false, requested: false };
  SplitText.create(element, {
    type: type === 'lines' ? 'lines' : `lines,${type}`,
    mask: 'lines',
    autoSplit: true,
    linesClass: 'split-line',
    onSplit(instance) {
      gsap.set(element, { visibility: 'visible' });
      if (state.done) return;
      const targets = type === 'lines' ? instance.lines : type === 'words' ? instance.words : instance.chars;
      state.tween = gsap.from(targets, {
        yPercent: 112,
        rotate: type === 'chars' ? 0 : 1.5,
        duration: durations[type],
        stagger: staggers[type],
        ease: ease.out,
        delay,
        paused: isIntro && !state.requested,
        onComplete: () => {
          state.done = true;
        },
        scrollTrigger: isIntro ? undefined : { trigger: element, start: 'top 88%', once: true },
      });
      return state.tween;
    },
  });
  return () => {
    state.requested = true;
    state.tween?.play();
  };
}

function blockTween(element: HTMLElement, paused: boolean) {
  const kind = element.dataset.reveal || 'up';
  const delay = Number.parseFloat(element.dataset.delay || '0');
  const from: gsap.TweenVars =
    kind === 'fade'
      ? { autoAlpha: 0 }
      : kind === 'clip'
        ? { clipPath: 'inset(100% 0 0 0)', autoAlpha: 1 }
        : kind === 'scale'
          ? { scale: 1.08, clipPath: 'inset(8% 8% 8% 8%)', autoAlpha: 1 }
          : { y: 42, autoAlpha: 0 };
  gsap.set(element, { visibility: 'visible' });
  return gsap.fromTo(element, from, {
    y: 0,
    scale: 1,
    clipPath: 'inset(0% 0 0 0)',
    autoAlpha: 1,
    duration: kind === 'fade' ? 0.9 : 1.2,
    ease: ease.out,
    delay,
    paused,
    scrollTrigger: paused ? undefined : { trigger: element, start: 'top 90%', once: true },
  });
}

export function initReveals(root: ParentNode = document) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;

  root.querySelectorAll<HTMLElement>('[data-split]').forEach((element) => {
    const isIntro = element.hasAttribute('data-intro');
    const play = splitTween(element, isIntro);
    if (isIntro) intro.add(play, 0);
  });
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    const isIntro = element.hasAttribute('data-intro');
    const tween = blockTween(element, isIntro);
    if (isIntro) intro.add(() => tween.play(), 0);
  });
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((element) => {
    const amount = Number.parseFloat(element.dataset.parallax || '0.12');
    gsap.fromTo(
      element,
      { yPercent: -amount * 100 },
      {
        yPercent: amount * 100,
        ease: 'none',
        scrollTrigger: { trigger: element.parentElement || element, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
  return intro;
}
