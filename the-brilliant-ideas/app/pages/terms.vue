<script setup lang="ts">
import { SITE } from '#shared/data/site';

usePageSeo('/terms', {
  title: 'Terms of Service',
  description: 'The terms for using The Brilliant Ideas website: acceptable use, intellectual property, how our service proposals work, downloads, and limits of liability.',
  robots: 'index, follow',
});
</script>

<template>
  <Navbar />
  <main class="container-site max-w-3xl pb-20 pt-28 sm:pt-32">
    <h1 class="font-display text-4xl font-black text-ink">Terms of Service</h1>
    <p class="mt-3 text-ink-faint">Last updated: July 2026</p>

    <div class="mt-8 space-y-8 leading-relaxed text-ink-soft">
      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Use of this website</h2>
        <p class="mt-3">
          By accessing thebrilliantideas.com you agree to use it lawfully and not to attempt to
          disrupt, damage, or gain unauthorized access to the site or its services.
        </p>
      </section>

      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Intellectual property</h2>
        <p class="mt-3">
          All content on this site, including text, graphics, logos, illustrations, and
          project imagery, is the property of The Brilliant Ideas or its clients and is
          protected by applicable copyright and trademark law. You may not reproduce it without
          written permission.
        </p>
      </section>

      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Services and proposals</h2>
        <p class="mt-3">
          Information on this website is provided for general purposes and does not constitute
          a binding offer. Project engagements are governed by individual written agreements
          covering scope, timeline, and payment terms.
        </p>
      </section>

      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Downloads</h2>
        <p class="mt-3">
          Files offered for download (such as our app APKs) are provided as-is. While we take
          care to keep them safe, you download and install them at your own discretion.
        </p>
      </section>

      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Limitation of liability</h2>
        <p class="mt-3">
          The Brilliant Ideas is not liable for any indirect or consequential damages arising
          from the use of this website or reliance on its content.
        </p>
      </section>

      <section>
        <h2 class="font-display text-2xl font-bold text-ink">Contact</h2>
        <p class="mt-3">
          Questions about these terms? Email
          <a :href="`mailto:${SITE.email}`" class="font-semibold text-sunrise-deep [overflow-wrap:anywhere] hover:underline">{{ SITE.email }}</a>.
        </p>
      </section>
    </div>
  </main>
  <Footer />
</template>
