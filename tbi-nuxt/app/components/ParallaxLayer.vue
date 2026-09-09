<script setup lang="ts">
/** Depth layer that shifts with the page scroll, giving the hero real parallax. */
const props = withDefaults(
  defineProps<{
    /** Scroll speed multiplier: positive lags behind the scroll, negative moves ahead */
    speed?: number;
  }>(),
  { speed: 0.3 },
);

const el = useTemplateRef<HTMLDivElement>('el');

onMounted(() => {
  const node = el.value;
  if (!node) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    // Only meaningful near the top of the page (the hero)
    const y = Math.min(window.scrollY, window.innerHeight * 1.5);
    node.style.transform = `translate3d(0, ${(y * props.speed).toFixed(1)}px, 0)`;
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    if (frame) cancelAnimationFrame(frame);
  });
});
</script>

<template>
  <div ref="el" class="will-change-transform">
    <slot />
  </div>
</template>
