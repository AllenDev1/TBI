<script setup lang="ts">
/** Fades content up into view the first time it scrolls into the viewport. */
withDefaults(
  defineProps<{
    /** Stagger delay in ms */
    delay?: number;
    as?: 'div' | 'section' | 'article' | 'li' | 'figure' | 'nav';
  }>(),
  { delay: 0, as: 'div' },
);

const el = useTemplateRef<HTMLElement>('el');

onMounted(() => {
  const node = el.value;
  if (!node) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          node.classList.add('revealed');
          observer.unobserve(node);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  );

  observer.observe(node);
  onBeforeUnmount(() => observer.disconnect());
});
</script>

<template>
  <component :is="as" ref="el" class="reveal" :style="delay ? { transitionDelay: `${delay}ms` } : undefined">
    <slot />
  </component>
</template>
