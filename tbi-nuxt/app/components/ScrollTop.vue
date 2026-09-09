<script setup lang="ts">
/** A quiet "back to top" button that fades in once you've scrolled down. */
const { $lenis } = useNuxtApp();
const show = ref(false);

const onScroll = () => {
  show.value = window.scrollY > 700;
};
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));

const toTop = () => {
  if ($lenis) $lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
};
</script>

<template>
  <button
    type="button"
    aria-label="Back to top"
    class="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-madder text-paper shadow-[0_6px_20px_rgba(34,48,58,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-madder-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-reduce:transition-none"
    :class="show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'"
    @click="toTop"
  >
    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  </button>
</template>
