import { boot, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (event) => {
    navigating = true;
    const preparation = event as Event & { loader: () => Promise<void> };
    const load = preparation.loader;
    preparation.loader = async () => {
      await Promise.all([leave(), load()]);
    };
  });
  document.addEventListener('astro:before-swap', () => cleanup());
  document.addEventListener('astro:after-swap', () => {
    syncFlags();
    document.getElementById('loader')?.remove();
  });
  document.addEventListener('astro:page-load', () => {
    if (!navigating) {
      void boot(setup);
      return;
    }
    navigating = false;
    void enter();
  });
  void boot(setup);
}
