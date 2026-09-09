<script setup lang="ts">
import type { Project } from '#shared/data/projects';

/**
 * The project's work shown as itself, on its brand color: a fanned trio of
 * phone screens for app projects (`frame: 'window'`), or a browser-chrome
 * card for web projects (`frame: 'thangka'`). The fan lifts and straightens
 * slightly when a parent `group` link is hovered.
 */
const props = withDefaults(defineProps<{ project: Project; priority?: boolean }>(), { priority: false });

const fg = computed(() => props.project.brand.fg);
const shots = computed(() => props.project.gallery.slice(0, 3));
</script>

<template>
  <div
    v-if="project.frame === 'window'"
    class="relative mx-auto flex w-full items-center justify-center py-2 transition-transform duration-500 group-hover:-translate-y-2"
  >
    <!-- grounding shadow — pools the fan onto the card like objects on a desk -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute bottom-3 left-1/2 z-0 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-black/30 blur-2xl transition-all duration-500 group-hover:w-[64%] group-hover:bg-black/40"
    />
    <div class="relative z-10 -mr-[11%] w-[35%] shrink-0 -rotate-[10deg] translate-y-6 transition-transform duration-500 group-hover:-rotate-[7deg] group-hover:translate-y-4">
      <NuxtImg
        :src="shots[0]"
        :alt="`${project.title} screen`"
        width="1320"
        height="2868"
        :preload="priority"
        :loading="priority ? 'eager' : undefined"
        class="w-full rounded-[1.2rem] shadow-[0_22px_50px_rgba(0,0,0,0.42)] ring-1 ring-white/15"
        sizes="140px"
      />
    </div>
    <div class="relative z-20 w-[46%] shrink-0 transition-transform duration-500 group-hover:-translate-y-1.5">
      <NuxtImg
        :src="shots[1] ?? shots[0]"
        :alt="`${project.title} screen`"
        width="1320"
        height="2868"
        :preload="priority"
        :loading="priority ? 'eager' : undefined"
        class="w-full rounded-[1.4rem] shadow-[0_36px_78px_rgba(0,0,0,0.55)] ring-1 ring-white/25"
        sizes="180px"
      />
    </div>
    <div class="relative z-10 -ml-[11%] w-[35%] shrink-0 rotate-[10deg] translate-y-6 transition-transform duration-500 group-hover:rotate-[7deg] group-hover:translate-y-4">
      <NuxtImg
        :src="shots[2] ?? shots[0]"
        :alt="`${project.title} screen`"
        width="1320"
        height="2868"
        :preload="priority"
        :loading="priority ? 'eager' : undefined"
        class="w-full rounded-[1.2rem] shadow-[0_22px_50px_rgba(0,0,0,0.42)] ring-1 ring-white/15"
        sizes="140px"
      />
    </div>
  </div>

  <div v-else class="relative mx-auto w-full rotate-1 transition-transform duration-500 group-hover:rotate-0">
    <!-- grounding shadow — settles the browser card onto the tile -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-4 left-1/2 h-10 w-[82%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-2xl transition-all duration-500 group-hover:bg-black/35"
    />
    <div
      class="relative rounded-2xl p-2 shadow-[0_34px_74px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
      :style="{ background: `${fg}14` }"
    >
      <div class="flex items-center gap-1.5 px-3 py-2">
        <span class="h-2 w-2 rounded-full" :style="{ background: `${fg}4D` }" />
        <span class="h-2 w-2 rounded-full" :style="{ background: `${fg}33` }" />
        <span class="h-2 w-2 rounded-full" :style="{ background: `${fg}26` }" />
      </div>
      <div class="relative aspect-[16/10] overflow-hidden rounded-xl">
        <NuxtImg
          :src="project.image"
          :alt="`${project.title} website`"
          :preload="priority"
          :loading="priority ? 'eager' : undefined"
          class="absolute inset-0 h-full w-full object-cover object-top"
          sizes="xs:90vw lg:560px"
        />
      </div>
    </div>
  </div>
</template>
