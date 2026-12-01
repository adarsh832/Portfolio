import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ease,
  onPage,
  onScroll,
  prefersReducedMotion,
  setLoaderExit,
  setLoaderFormat,
  setTransition,
} from '../engine';

gsap.registerPlugin(ScrollTrigger);

function registerTransition() {
  setTransition({
    leave: (curtain) => {
      const panel = curtain.querySelector('.curtain__panel');
      const line = curtain.querySelector('.curtain__line');
      return gsap
        .timeline()
        .set(curtain, { autoAlpha: 1 })
        .set(panel, { yPercent: 100 })
        .set(line, { scaleX: 0, transformOrigin: 'left' })
        .to(panel, { yPercent: 0, duration: 0.72, ease: ease.inOut })
        .to(line, { scaleX: 1, duration: 0.55, ease: ease.out }, '-=0.18');
    },
    enter: (curtain) => {
      const panel = curtain.querySelector('.curtain__panel');
      const line = curtain.querySelector('.curtain__line');
      return gsap
        .timeline()
        .to(line, { scaleX: 0, transformOrigin: 'right', duration: 0.35, ease: ease.soft })
        .to(panel, { yPercent: -100, duration: 0.78, ease: ease.inOut }, '-=0.08')
        .set(curtain, { autoAlpha: 0 });
    },
  });
}

function registerLoader() {
  setLoaderFormat((progress) => `${String(Math.round(progress)).padStart(3, '0')}%`);
  setLoaderExit((root) => {
    const mark = root.querySelector('.loader__mark');
    const count = root.querySelector('[data-loader-count]');
    return gsap
      .timeline()
      .to(mark, { xPercent: 7, duration: 0.25, ease: ease.soft })
      .to(count, { yPercent: -120, duration: 0.2, ease: ease.inOut }, '<0.04')
      .to(root, { clipPath: 'inset(0 0 100% 0)', duration: 0.45, ease: ease.inOut }, '-=0.08');
  });
}

function registerSignalDriver() {
  onPage(({ intro }) => {
    const hero = document.querySelector<HTMLElement>('[data-signal-hero]');
    const path = document.querySelector<SVGPathElement>('[data-signal-path]');
    const packet = document.querySelector<SVGCircleElement>('[data-signal-packet]');
    const projectRows = [...document.querySelectorAll<HTMLElement>('[data-project-row]')];
    const previews = [...document.querySelectorAll<HTMLElement>('[data-project-preview]')];
    if (!hero || !path || !packet) return;

    const length = path.getTotalLength();
    let progress = 0.075;
    let pointer = 0;
    let lastY = 0;
    let ticking = true;
    let hoverIndex: number | null = null;

    const setProject = (index: number) => {
      projectRows.forEach((row, rowIndex) => row.classList.toggle('is-signal', rowIndex === index));
      previews.forEach((preview, previewIndex) => preview.classList.toggle('is-active', previewIndex === index));
    };

    const apply = (time = 0) => {
      const drift = prefersReducedMotion() ? 0 : Math.sin(time * 0.42) * 0.012 + pointer * 0.008;
      const position = gsap.utils.clamp(0.035, 0.965, progress + drift);
      const point = path.getPointAtLength(length * position);
      packet.setAttribute('cx', String(point.x));
      packet.setAttribute('cy', String(point.y));
      packet.setAttribute('r', String(prefersReducedMotion() ? 7 : 7 + Math.sin(time * 0.8) * 1.2));
    };

    gsap.set(path, { strokeDasharray: length, strokeDashoffset: prefersReducedMotion() ? 0 : length });
    if (!prefersReducedMotion()) {
      intro.add(gsap.to(path, { strokeDashoffset: 0, duration: 1.5, ease: ease.inOut }), 0.08);
    }
    apply();
    setProject(0);

    const offScroll = onScroll((state) => {
      progress = gsap.utils.clamp(0.075, 0.94, 0.075 + state.progress * 0.865);
      const mapped = gsap.utils.clamp(0, Math.max(0, projectRows.length - 1), Math.floor((state.progress - 0.14) / 0.13));
      if (hoverIndex === null && projectRows.length) setProject(mapped);
      if (Math.abs(state.y - lastY) > 4) {
        document.documentElement.classList.toggle('frame-away', state.y > 180 && state.y > lastY);
        lastY = state.y;
      }
    });

    const pointerMove = (event: PointerEvent) => {
      pointer = event.clientX / innerWidth - 0.5;
    };
    addEventListener('pointermove', pointerMove, { passive: true });

    const listeners: Array<() => void> = [];
    projectRows.forEach((row, index) => {
      const enter = () => {
        hoverIndex = index;
        setProject(index);
      };
      const leave = () => {
        hoverIndex = null;
      };
      row.addEventListener('pointerenter', enter);
      row.addEventListener('focusin', enter);
      row.addEventListener('pointerleave', leave);
      row.addEventListener('focusout', leave);
      listeners.push(() => {
        row.removeEventListener('pointerenter', enter);
        row.removeEventListener('focusin', enter);
        row.removeEventListener('pointerleave', leave);
        row.removeEventListener('focusout', leave);
      });
    });

    const tick = (time: number) => {
      if (ticking) apply(time);
    };
    if (!prefersReducedMotion()) gsap.ticker.add(tick);
    const heroTrigger = ScrollTrigger.create({
      trigger: hero,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        ticking = self.isActive;
        if (ticking && !prefersReducedMotion()) apply(gsap.ticker.time);
      },
    });

    return () => {
      offScroll();
      listeners.forEach((remove) => remove());
      removeEventListener('pointermove', pointerMove);
      gsap.ticker.remove(tick);
      heroTrigger.kill();
      document.documentElement.classList.remove('frame-away');
    };
  });
}

function registerCaseChapters() {
  onPage(() => {
    const chapters = [...document.querySelectorAll<HTMLElement>('[data-case-chapter]')];
    const stage = document.querySelector<HTMLElement>('[data-case-stage]');
    if (!chapters.length || !stage) return;
    const triggers = chapters.map((chapter, index) =>
      ScrollTrigger.create({
        trigger: chapter,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) stage.dataset.state = String(index);
        },
      }),
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  });
}

export function setupMotion() {
  registerLoader();
  registerTransition();
  registerSignalDriver();
  registerCaseChapters();
}
