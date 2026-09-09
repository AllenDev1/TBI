<script setup lang="ts">
import type { NuxtError } from '#app';

const props = defineProps<{ error: NuxtError }>();

const notFound = computed(() => props.error.statusCode === 404);

useSeoMeta({
  title: notFound.value ? 'Page not found' : 'Something went wrong',
  robots: 'noindex, follow',
});
</script>

<template>
  <Navbar />
  <main class="container-site flex min-h-[80vh] flex-col items-center justify-center pb-28 pt-36 text-center sm:pb-36 sm:pt-40">
    <NuxtImg
      src="/image-story/img7.webp"
      alt="A snow leopard adorned with Nepali patterns, prowling between a stupa and a pagoda temple"
      width="1086"
      height="1448"
      sizes="256px sm:320px"
      class="h-auto w-64 sm:w-80"
    />
    <h1 class="mt-10 font-display text-4xl font-black text-ink sm:text-5xl">
      {{ notFound ? 'You’ve wandered off the trail' : 'The trail gave way' }}
    </h1>
    <p class="mt-5 max-w-md text-lg text-ink-soft">
      <template v-if="notFound">
        This page is as elusive as the snow leopard. Let&rsquo;s get you back to basecamp.
      </template>
      <template v-else>
        Something went wrong on our side ({{ error.statusCode }}). Let&rsquo;s get you back to basecamp.
      </template>
    </p>
    <button type="button" class="btn-primary mt-10" @click="clearError({ redirect: '/' })">
      Back to Home
    </button>
    <p class="mt-8 text-sm text-ink-faint">
      Or pick up the trail at
      <NuxtLink to="/work" class="font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-laligurans hover:underline">Our Work</NuxtLink>
      ·
      <NuxtLink to="/services" class="font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-laligurans hover:underline">Services</NuxtLink>
      ·
      <NuxtLink to="/contact" class="font-semibold text-ink-soft underline-offset-4 transition-colors hover:text-laligurans hover:underline">Contact</NuxtLink>
    </p>
  </main>
  <Footer />
  <ScrollTop />
</template>
