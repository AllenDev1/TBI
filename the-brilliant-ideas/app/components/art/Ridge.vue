<script setup lang="ts">
/** Mountain ridgeline section divider. */
withDefaults(defineProps<{ fill?: string; flip?: boolean }>(), { fill: '#FBF9F5', flip: false });
</script>

<template>
  <svg
    viewBox="0 0 1440 110"
    preserveAspectRatio="none"
    class="block w-full"
    :class="{ 'rotate-180': flip }"
    aria-hidden="true"
  >
    <path
      d="M0 110 L0 74 L 96 44 L 180 70 L 290 22 L 372 58 L 470 30 L 560 66 L 680 12 L 790 58 L 880 34 L 990 70 L 1090 26 L 1190 62 L 1290 40 L 1380 68 L 1440 50 L 1440 110 Z"
      :fill="fill"
    />
  </svg>
</template>
