<script setup lang="ts">
/** Prayer flags — blue, white, red, green, yellow — fluttering on a hanging line. */
const COLORS = ['#2E5EAA', '#EDEDED', '#C9354E', '#2F6B4F', '#F2B705'];

const FLAGS = Array.from({ length: 10 }, (_, i) => {
  const x = 20 + i * 38;
  // approximate y on the hanging curve
  const t = x / 400;
  const y = 8 + Math.sin(t * Math.PI) * 16 + (t > 0.5 ? (1 - t) * 6 : t * 6);
  return { x, y, fill: COLORS[i % 5], delay: `${i * 0.25}s` };
});
</script>

<template>
  <svg viewBox="0 0 400 46" aria-hidden="true" fill="none">
    <path d="M0 8 Q 100 30, 200 22 T 400 8" stroke="#8B7355" stroke-width="1.5" fill="none" />
    <path
      v-for="(flag, i) in FLAGS"
      :key="i"
      :d="`M${flag.x} ${flag.y} h20 l-4 14 h-12 z`"
      :fill="flag.fill"
      class="animate-flutter"
      :style="{ transformOrigin: `${flag.x + 10}px ${flag.y}px`, animationDelay: flag.delay }"
    />
  </svg>
</template>
