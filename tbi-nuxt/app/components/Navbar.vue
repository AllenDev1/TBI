<script setup lang="ts">
const props = withDefaults(defineProps<{ theme?: 'light' | 'dark' }>(), { theme: 'light' });

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Journal' },
];

const route = useRoute();
const scrolled = ref(false);
const open = ref(false);

const onScroll = () => {
  scrolled.value = window.scrollY > 24;
};
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));

// close the mobile menu on navigation
watch(() => route.path, () => {
  open.value = false;
});

const isActive = (href: string) => route.path === href;

// dark = floating over a dark cinematic hero, before any scroll
const dark = computed(() => props.theme === 'dark' && !scrolled.value && !open.value);
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <nav
      class="transition-all duration-300"
      :class="scrolled || open ? 'bg-paper/95 shadow-[0_2px_20px_rgba(32,48,60,0.08)]' : 'bg-transparent'"
      aria-label="Main navigation"
    >
      <div class="container-site flex h-16 items-center justify-between sm:h-[72px]">
        <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="The Brilliant Ideas — home">
          <NuxtImg
            :src="dark ? '/white-logo.webp' : '/logo-mark.webp'"
            alt="The Brilliant Ideas logo"
            width="36"
            height="43"
            loading="eager"
          />
          <span class="hidden font-display text-lg font-bold sm:block" :class="dark ? 'text-white' : 'text-ink'">
            The Brilliant Ideas
          </span>
        </NuxtLink>

        <!-- Desktop links -->
        <ul class="hidden items-center gap-1 md:flex">
          <li v-for="link in LINKS" :key="link.href">
            <NuxtLink
              :to="link.href"
              :aria-current="isActive(link.href) ? 'page' : undefined"
              class="relative px-3 py-2 text-sm font-semibold transition-colors duration-200 after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none"
              :class="[
                dark ? 'after:bg-white/70' : 'after:bg-madder',
                isActive(link.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                isActive(link.href)
                  ? dark ? 'text-white' : 'text-madder'
                  : dark ? 'text-white/75 hover:text-white' : 'text-ink-soft hover:text-ink',
              ]"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
          <li class="ml-3">
            <NuxtLink to="/contact" class="btn-primary !px-5 !py-2.5 text-sm">
              Start a Project
            </NuxtLink>
          </li>
        </ul>

        <!-- Mobile toggle -->
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          :class="dark ? 'text-white' : 'text-ink'"
          :aria-expanded="open"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path v-if="open" stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
            <path v-else stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div v-if="open" class="border-t border-ink/5 bg-paper px-5 pb-6 pt-3 md:hidden">
        <ul class="space-y-1">
          <li v-for="link in LINKS" :key="link.href">
            <NuxtLink
              :to="link.href"
              :aria-current="isActive(link.href) ? 'page' : undefined"
              class="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-colors"
              :class="isActive(link.href) ? 'bg-madder-faint text-madder-deep' : 'text-ink hover:bg-ink/[0.03]'"
            >
              <span
                class="h-1.5 w-1.5 shrink-0 rounded-full transition-colors"
                :class="isActive(link.href) ? 'bg-madder' : 'bg-ink/20'"
              />
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink to="/contact" class="btn-primary mt-4 w-full">
          Start a Project
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
