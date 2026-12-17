<script setup lang="ts">
/**
 * A short silent logo animation (a "sting"). It plays once when it scrolls
 * into view and then rests on its last frame, which is also its poster, so
 * the panel always ends on the finished mark. Readers who ask for reduced
 * motion only ever see the poster. A quiet Replay button plays it again.
 */
const props = defineProps<{ src: string; poster: string; title: string; ground: string }>();

const video = useTemplateRef<HTMLVideoElement>('video');

function play() {
  const el = video.value;
  if (!el) return;
  el.currentTime = 0;
  el.play().catch(() => {});
}

onMounted(() => {
  const el = video.value;
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        play();
        observer.disconnect();
      }
    },
    { threshold: 0.6 },
  );
  observer.observe(el);
  onBeforeUnmount(() => observer.disconnect());
});
</script>

<template>
  <div class="relative overflow-hidden rounded-[1.75rem] border border-ink/10" :style="{ background: props.ground }">
    <video
      ref="video"
      muted
      playsinline
      preload="auto"
      :poster="props.poster"
      :aria-label="props.title"
      class="mx-auto block aspect-[3/2] w-full max-w-[720px] object-cover"
    >
      <source :src="props.src" type="video/mp4">
    </video>
    <button
      type="button"
      class="absolute bottom-4 right-4 rounded-full border border-ink/15 bg-paper/80 px-4 py-2 text-xs font-semibold text-ink-soft backdrop-blur transition-colors hover:text-ink"
      @click="play"
    >
      Replay
    </button>
  </div>
</template>
