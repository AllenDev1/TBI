<script setup lang="ts">
/**
 * Shared "expedition journal" chrome for every project card (homepage flagship,
 * homepage featured grid, and the work-list). Purely decorative layers that sit
 * *behind* the card content: a faint paper grain, a thin inked inner frame, and
 * the oversized project-name watermark bleeding off the tile. All three card
 * surfaces include this so they read as pages from the same handcrafted log.
 */
withDefaults(
  defineProps<{
    title: string;
    /** The project's readable foreground colour. */
    fg: string;
    watermarkClass?: string;
    frameClass?: string;
  }>(),
  {
    watermarkClass: 'text-[7rem] sm:text-[11rem]',
    frameClass: 'inset-3 rounded-[1.5rem] sm:inset-4',
  },
);
</script>

<template>
  <!-- organic wash — a faint watercolor bloom pooling in one corner and a soft
       inky settling around the edges, so the flat brand fill gains depth and
       irregularity without another illustration -->
  <span
    aria-hidden="true"
    class="pointer-events-none absolute inset-0"
    :style="{
      background: `radial-gradient(72% 68% at 14% 14%, ${fg}14, transparent 46%), radial-gradient(135% 130% at 50% 6%, transparent 58%, rgba(9,14,20,0.2) 100%)`,
    }"
  />
  <!-- faint hand-made paper grain over the brand ground -->
  <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />
  <!-- thin, warm, almost-invisible inner frame — a paper margin, not a UI line -->
  <span
    aria-hidden="true"
    class="pointer-events-none absolute"
    :class="frameClass"
    :style="{ boxShadow: 'inset 0 0 0 1px rgba(246,240,229,0.09)' }"
  />
  <!-- oversized project name, ghosted, bleeding off the corner -->
  <span
    aria-hidden="true"
    class="pointer-events-none absolute -bottom-[0.16em] right-0 select-none whitespace-nowrap font-display font-black uppercase leading-none tracking-tight"
    :class="watermarkClass"
    :style="{ '-webkit-text-stroke': `1px ${fg}`, color: 'transparent', opacity: 0.1 }"
  >
    {{ title }}
  </span>
</template>
