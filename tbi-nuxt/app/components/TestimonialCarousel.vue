<script setup lang="ts">
import type { Testimonial } from '#shared/data/testimonials';

/**
 * One voice at a time — a calm carousel so each testimonial gets the whole
 * stage. Height stays steady across slides, so a short review and a long one
 * both sit balanced in the same frame.
 */
const props = defineProps<{ items: Testimonial[] }>();

const index = ref(0);
const paused = ref(false);
const count = computed(() => props.items.length);
let startX: number | null = null;

const go = (i: number) => {
  index.value = (i + count.value) % count.value;
};

// gentle autoplay — pauses on hover/focus/touch, and never runs for
// visitors who prefer reduced motion. Restarted on every manual nav so the
// next slide gets a full interval before it moves on.
let timer: number | undefined;
let reduced = false;
const stop = () => {
  if (timer) window.clearInterval(timer);
  timer = undefined;
};
const start = () => {
  stop();
  if (paused.value || count.value < 2 || reduced) return;
  timer = window.setInterval(() => go(index.value + 1), 6000);
};
onMounted(() => {
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  start();
});
watch([paused, index], start);
onBeforeUnmount(stop);

const onTouchStart = (e: TouchEvent) => {
  startX = e.touches[0]?.clientX ?? null;
  paused.value = true;
};
const onTouchEnd = (e: TouchEvent) => {
  const endX = e.changedTouches[0]?.clientX;
  if (startX !== null && endX !== undefined) {
    const dx = endX - startX;
    if (dx > 45) go(index.value - 1);
    else if (dx < -45) go(index.value + 1);
    startX = null;
  }
  paused.value = false;
};
</script>

<template>
  <div
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <!-- stage -->
    <div
      class="mx-auto max-w-xl overflow-hidden"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      @touchstart.passive="onTouchStart"
      @touchend="onTouchEnd"
    >
      <div
        class="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        :style="{ transform: `translateX(-${index * 100}%)` }"
      >
        <figure
          v-for="(t, i) in items"
          :key="i"
          :aria-hidden="i !== index"
          class="flex w-full shrink-0 flex-col justify-center rounded-2xl border border-ink/10 bg-paper-warm p-7 text-left shadow-[0_1px_2px_rgba(34,48,58,0.04)] sm:p-8"
        >
          <!-- a small string of prayer flags — gratitude, in place of a generic quote mark -->
          <svg aria-hidden="true" viewBox="0 0 62 24" class="h-5 w-14">
            <path d="M2 5 Q 31 13, 60 5" stroke="#8B7355" stroke-width="1.2" fill="none" />
            <path d="M8 6 h13 l-3 11 h-7 z" fill="#C9354E" />
            <path d="M25 8 h13 l-3 11 h-7 z" fill="#2E5EAA" />
            <path d="M42 6.5 h13 l-3 11 h-7 z" fill="#F2B705" />
          </svg>
          <blockquote
            :lang="t.lang"
            class="mt-6 font-display text-ink"
            :class="t.lang ? 'text-lg not-italic leading-[1.9] sm:text-xl' : 'text-2xl italic leading-[1.4] sm:text-[1.75rem]'"
          >
            {{ t.quote }}
          </blockquote>
          <figcaption class="mt-7 flex items-start gap-3.5 border-t border-ink/10 pt-5">
            <NuxtImg
              v-if="t.avatar"
              :src="t.avatar"
              :alt="t.name"
              width="44"
              height="44"
              class="h-11 w-11 shrink-0 rounded-full object-cover object-top"
            />
            <span
              v-else
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-madder-faint font-display text-lg font-bold text-madder"
            >
              {{ t.name.charAt(0) }}
            </span>
            <div class="min-w-0">
              <p class="font-bold leading-tight text-ink">{{ t.name }}</p>
              <p class="mt-0.5 text-sm text-ink-faint">{{ t.role }}</p>
              <div v-if="t.rating" class="mt-1.5 flex gap-0.5" :aria-label="`${t.rating} out of 5 stars`">
                <svg
                  v-for="s in 5"
                  :key="s"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  class="h-3.5 w-3.5"
                  :class="s <= t.rating ? 'fill-madder' : 'fill-ink/15'"
                >
                  <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.6z" />
                </svg>
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>

    <!-- controls — a quiet row of trail markers -->
    <div class="mt-7 flex items-center justify-center gap-5">
      <button
        type="button"
        aria-label="Previous testimonial"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition duration-300 ease-out hover:-translate-x-0.5 hover:border-madder hover:text-madder motion-reduce:hover:translate-x-0"
        @click="go(index - 1)"
      >
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <div class="flex items-center gap-2">
        <button
          v-for="(_, i) in items"
          :key="i"
          type="button"
          :aria-label="`Go to testimonial ${i + 1} of ${count}`"
          :aria-current="i === index"
          class="h-2 rounded-full transition-all duration-300"
          :class="i === index ? 'w-6 bg-madder' : 'w-2 bg-ink/20 hover:bg-ink/40'"
          @click="go(i)"
        />
      </div>

      <button
        type="button"
        aria-label="Next testimonial"
        class="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft transition duration-300 ease-out hover:translate-x-0.5 hover:border-madder hover:text-madder motion-reduce:hover:translate-x-0"
        @click="go(index + 1)"
      >
        <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>
    </div>
  </div>
</template>
