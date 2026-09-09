<script setup lang="ts">
import type { Block } from '#shared/data/blog';

/**
 * Block renderer — the article body is typed content, not raw HTML, so every
 * shape is styled with the site's own tokens rather than a second, competing
 * set of prose styles.
 */
defineProps<{ block: Block }>();
</script>

<template>
  <p v-if="block.kind === 'p'" class="text-lg leading-[1.75] text-ink-soft">{{ block.text }}</p>

  <h3 v-else-if="block.kind === 'h3'" class="pt-2 font-display text-xl font-bold text-ink sm:text-2xl">
    {{ block.text }}
  </h3>

  <ul v-else-if="block.kind === 'list'" class="space-y-3">
    <li v-for="(item, i) in block.items" :key="i" class="relative pl-6 text-lg leading-[1.7] text-ink-soft">
      <!-- a small cairn stone rather than a browser bullet -->
      <span aria-hidden="true" class="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-laligurans" />
      {{ item }}
    </li>
  </ul>

  <ol v-else-if="block.kind === 'steps'" class="space-y-4">
    <li v-for="(item, i) in block.items" :key="i" class="flex gap-4">
      <span
        aria-hidden="true"
        class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-laligurans-faint font-display text-sm font-bold text-madder-deep"
      >
        {{ i + 1 }}
      </span>
      <span class="text-lg leading-[1.7] text-ink-soft">{{ item }}</span>
    </li>
  </ol>

  <aside v-else-if="block.kind === 'note'" class="card-note rounded-2xl border-l-[3px] border-l-laligurans p-6">
    <p class="chapter">{{ block.title }}</p>
    <p class="mt-3 text-lg leading-relaxed text-ink-soft">{{ block.text }}</p>
  </aside>

  <!-- wide content scrolls inside its own container; the page body never does -->
  <div v-else-if="block.kind === 'table'" class="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
    <table class="w-full min-w-[34rem] border-collapse text-left">
      <thead>
        <tr class="border-b border-ink/15">
          <th
            v-for="h in block.head"
            :key="h"
            scope="col"
            class="pb-3 pr-6 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-faint last:pr-0"
          >
            {{ h }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in block.rows" :key="i" class="border-b border-ink/[0.08] last:border-0">
          <td
            v-for="(cell, j) in row"
            :key="j"
            class="py-3.5 pr-6 leading-relaxed last:pr-0"
            :class="j === 0 ? 'font-semibold text-ink' : 'text-ink-soft'"
          >
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
