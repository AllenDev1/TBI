<script setup lang="ts">
/** A single five-petal laligurans blossom with a golden centre. */
const props = defineProps<{ x: number; y: number; r: number; fill: string }>();

const petals = computed(() =>
  Array.from({ length: 5 }, (_, i) => {
    const angle = (i * 72 - 90) * (Math.PI / 180);
    return {
      cx: props.x + Math.cos(angle) * props.r * 0.75,
      cy: props.y + Math.sin(angle) * props.r * 0.75,
    };
  }),
);
</script>

<template>
  <g>
    <circle v-for="(p, i) in petals" :key="i" :cx="p.cx" :cy="p.cy" :r="r * 0.62" :fill="fill" />
    <circle :cx="x" :cy="y" :r="r * 0.34" fill="#F2B705" />
  </g>
</template>
