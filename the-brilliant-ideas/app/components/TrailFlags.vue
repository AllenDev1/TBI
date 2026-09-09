<script setup lang="ts">
/**
 * A tiny strand of prayer flags, drawn in the current text colour so it takes
 * each project's own brand foreground. The single subtle motif per card.
 */
defineProps<{ color?: string }>();

// the five colours of the wind horse: blue, white, red, green, yellow
const FLAGS: [number, number, string][] = [
  [5, 4.5, '#2E5EAA'],
  [19, 6.5, '#EDEDED'],
  [33, 7.5, '#C9354E'],
  [47, 6.5, '#2F6B4F'],
  [61, 4.5, '#F2B705'],
];
</script>

<template>
  <svg viewBox="0 0 74 18" :style="color ? { color } : undefined" aria-hidden="true" fill="none">
    <path d="M2 4 Q 37 11, 72 4" stroke="currentColor" stroke-width="1" opacity="0.4" />
    <path
      v-for="([x, y, fill], i) in FLAGS"
      :key="i"
      :d="`M${x} ${y} h11 l-2.5 9 h-6 z`"
      :fill="fill"
      opacity="0.9"
    />
  </svg>
</template>
