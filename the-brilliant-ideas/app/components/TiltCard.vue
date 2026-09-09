<script setup lang="ts">
/**
 * Mouse-tracking 3D tilt. The card rotates in perspective toward the cursor
 * and lifts slightly, with children preserved in 3D space.
 */
const props = withDefaults(
  defineProps<{
    /** Max tilt angle in degrees */
    max?: number;
    /** Scale applied while hovered */
    scale?: number;
  }>(),
  { max: 8, scale: 1.02 },
);

const el = useTemplateRef<HTMLDivElement>('el');
let frame = 0;

const onMove = (e: MouseEvent) => {
  const node = el.value;
  if (!node) return;
  const rect = node.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    node.style.transform = `perspective(1000px) rotateX(${(-py * props.max).toFixed(2)}deg) rotateY(${(px * props.max).toFixed(2)}deg) scale(${props.scale})`;
  });
};

const onLeave = () => {
  const node = el.value;
  if (!node) return;
  cancelAnimationFrame(frame);
  node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
};

onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<template>
  <div
    ref="el"
    class="transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d] motion-reduce:!transform-none"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <slot />
  </div>
</template>
