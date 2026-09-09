<script setup lang="ts">
/**
 * Displays a project screenshot inside a piece of Nepali craft:
 *
 * - `window`  — a carved Newari window (ankhijhyal); the opening is
 *   transparent, so the shot sits *behind* the woodwork and is revealed
 *   through the arch. Best for mobile / portrait shots.
 * - `thangka` — a silk-brocade thangka scroll; the shot lies on the blank
 *   canvas with a multiply blend so the paper grain warms it. Best for
 *   web / landscape shots.
 *
 * Insets are measured from the artwork files (per-mille of the frame box).
 */
const props = withDefaults(
  defineProps<{
    /** The screenshot / artwork to display inside the frame */
    src: string;
    alt: string;
    frame: 'window' | 'thangka';
    /** When set, the window shows this app icon on a lit shrine backdrop
     *  instead of a screenshot — like an idol in a niche. */
    icon?: string;
    priority?: boolean;
  }>(),
  { icon: undefined, priority: false },
);

const FRAMES = {
  window: {
    image: '/image-story/newari-frame.webp',
    width: 1024,
    height: 1536,
    alt: 'an intricately carved wooden Newari window',
    // opening: x 308–717, y 505–1027 of 1024×1536
    inset: { top: '32.9%', right: '30%', bottom: '33.1%', left: '30.1%' },
    shotOnTop: false,
  },
  thangka: {
    image: '/image-story/thangka-frame.webp',
    width: 1024,
    height: 1536,
    alt: 'a silk-brocade thangka scroll',
    // blank canvas: x 335–740, y 350–935 of 1024×1536 (+ breathing room)
    inset: { top: '24.5%', right: '29.5%', bottom: '41%', left: '34.5%' },
    shotOnTop: true,
  },
} as const;

const f = computed(() => FRAMES[props.frame]);
</script>

<template>
  <div class="relative" :style="{ aspectRatio: `${f.width} / ${f.height}` }">
    <!-- inside the frame's opening: an enshrined app icon, or the shot -->
    <div
      class="absolute overflow-hidden"
      :style="{ ...f.inset, zIndex: f.shotOnTop ? 10 : 0 }"
    >
      <div v-if="icon && frame === 'window'" class="flex h-full w-full items-center justify-center">
        <div class="relative aspect-square w-[58%]">
          <NuxtImg :src="icon" :alt="alt" class="absolute inset-0 h-full w-full object-contain" sizes="220px" />
        </div>
      </div>
      <NuxtImg
        v-else
        :src="src"
        :alt="alt"
        class="absolute inset-0 h-full w-full"
        :class="frame === 'window' ? 'object-cover object-top' : 'object-contain'"
        sizes="380px"
      />
    </div>

    <!-- the craft itself -->
    <NuxtImg
      :src="f.image"
      :alt="f.alt"
      :preload="priority"
      :loading="priority ? 'eager' : undefined"
      class="absolute inset-0 h-full w-full object-contain"
      :style="{ zIndex: f.shotOnTop ? 0 : 10 }"
      sizes="xs:90vw sm:520px"
    />
  </div>
</template>
