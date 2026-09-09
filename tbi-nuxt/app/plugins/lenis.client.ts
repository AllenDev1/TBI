import Lenis from 'lenis';

/**
 * Smooth scrolling for the whole site, client-only (the `.client` suffix keeps
 * it out of the server bundle). Exposed as `$lenis` so ScrollTop can drive it.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    return { provide: { lenis: null as Lenis | null } };
  }

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Lenis keeps its own scroll position across route changes and drags the
  // new page back to the old offset — snap it to the top on navigation.
  nuxtApp.hook('page:finish', () => {
    lenis.scrollTo(0, { immediate: true, force: true });
  });

  return { provide: { lenis: lenis as Lenis | null } };
});
