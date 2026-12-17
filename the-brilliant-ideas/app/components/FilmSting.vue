<script setup lang="ts">
/**
 * A short silent logo animation (a "sting"). It plays once when it scrolls
 * into view and then rests on its finished mark, which is also its poster.
 * `src` is an mp4, or an animated SVG that runs once (its poster is the still
 * emblem). Readers who ask for reduced motion only ever see the poster. A
 * quiet Replay button plays it again.
 */
const props = defineProps<{ src: string; poster: string; title: string; ground: string }>();

const isSvg = props.src.endsWith('.svg');
const stage = useTemplateRef<HTMLElement>('stage');
const video = useTemplateRef<HTMLVideoElement>('video');
/** bumped on each play: a fresh SVG document restarts its CSS animation */
const run = ref(0);

function play() {
  if (isSvg) {
    run.value++;
    return;
  }
  const el = video.value;
  if (!el) return;
  el.currentTime = 0;
  el.play().catch(() => {});
}

onMounted(() => {
  const el = stage.value;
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
  <div
    ref="stage"
    class="relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-[1.75rem] border border-ink/10"
    :style="{ background: props.ground }"
  >
    <img
      v-if="isSvg"
      :key="run"
      :src="run ? `${props.src}?run=${run}` : props.poster"
      :alt="props.title"
      class="h-[58%] w-auto"
    >
    <video
      v-else
      ref="video"
      muted
      playsinline
      preload="auto"
      :poster="props.poster"
      :aria-label="props.title"
      class="h-[86%] w-full object-contain"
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
