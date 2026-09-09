<script setup lang="ts">
// The explicit-render subset of the reCAPTCHA v2 API this form uses.
// (@nuxt/scripts already declares `window.grecaptcha` with its own shape, so
// we read it through a cast rather than augmenting Window a second time.)
type GRecaptcha = {
  ready: (cb: () => void) => void;
  render: (el: HTMLElement, opts: Record<string, unknown>) => number;
  reset: (id?: number) => void;
};
const grecaptcha = () => (window as unknown as { grecaptcha?: GRecaptcha }).grecaptcha;

const SERVICE_OPTIONS = [
  'Web Design & Development',
  'Mobile App Development',
  'Branding & Identity',
  'UI/UX Design',
  'Digital Marketing & SEO',
  'Custom Software',
  'Something Else',
];

const BUDGET_OPTIONS = [
  'Under NPR 50,000',
  'NPR 50,000 – 1,50,000',
  'NPR 1,50,000 – 5,00,000',
  'Above NPR 5,00,000',
  'Let’s discuss',
];

type FormData = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

const EMPTY: FormData = { name: '', email: '', company: '', service: '', budget: '', message: '' };

const { public: { apiBase, recaptchaSiteKey } } = useRuntimeConfig();

const form = reactive<FormData>({ ...EMPTY });
const errors = ref<Record<string, string>>({});
const isSubmitting = ref(false);
const isSubmitted = ref(false);
const recaptchaToken = ref('');

/* ── reCAPTCHA v2 (explicit render) ─────────────────────────────────────── */
const recaptchaEl = useTemplateRef<HTMLDivElement>('recaptcha');
let widgetId: number | null = null;

const renderRecaptcha = () => {
  const api = grecaptcha();
  if (!recaptchaEl.value || !api?.render || widgetId !== null) return;
  try {
    widgetId = api.render(recaptchaEl.value, {
      sitekey: recaptchaSiteKey,
      callback: (token: string) => {
        recaptchaToken.value = token;
        errors.value = { ...errors.value, recaptcha: '' };
      },
      'expired-callback': () => {
        recaptchaToken.value = '';
      },
    });
  } catch {
    // widget already rendered
  }
};

// `client` = inject the script as soon as this component runs in the browser,
// i.e. only on the contact page and only after hydration.
const { onLoaded } = useScript<GRecaptcha>(
  { src: 'https://www.google.com/recaptcha/api.js?render=explicit', async: true, defer: true },
  { trigger: 'client', use: grecaptcha },
);
onLoaded((api) => api.ready(renderRecaptcha));

// "Send another message" swaps the form back in: the widget's host element
// is new, so render again rather than reuse the stale id.
watch(isSubmitted, async (submitted) => {
  if (submitted) return;
  widgetId = null;
  await nextTick();
  renderRecaptcha();
});

const resetRecaptcha = () => {
  const api = grecaptcha();
  if (api && widgetId !== null) {
    api.reset(widgetId);
    recaptchaToken.value = '';
  }
};

/* ── validation + submit ────────────────────────────────────────────────── */
const clearError = (field: keyof FormData) => {
  if (errors.value[field]) errors.value = { ...errors.value, [field]: '' };
};

const validate = () => {
  const next: Record<string, string> = {};
  if (!form.name.trim()) next.name = 'Please tell us your name.';
  if (!form.email.trim()) next.email = 'We need an email to reply to.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'That email doesn’t look right.';
  if (!form.message.trim()) next.message = 'Tell us a little about your idea.';
  errors.value = next;
  return Object.keys(next).length === 0;
};

const handleSubmit = async () => {
  if (!validate()) return;
  if (!recaptchaToken.value) {
    errors.value = { recaptcha: 'Please complete the reCAPTCHA verification.' };
    return;
  }

  isSubmitting.value = true;
  errors.value = {};
  try {
    const response = await $fetch<{ success: boolean; message?: string }>(`${apiBase}/tbi-contact`, {
      method: 'POST',
      body: {
        name: form.name,
        email: form.email,
        company: form.company,
        serviceInterested: form.service,
        projectBudget: form.budget,
        message: form.message,
        recaptchaToken: recaptchaToken.value,
      },
    });
    if (response.success) {
      isSubmitted.value = true;
      Object.assign(form, EMPTY);
      resetRecaptcha();
    }
  } catch (error) {
    const message =
      (error as { data?: { message?: string } }).data?.message ||
      'Failed to send message. Please try again or email us directly.';
    errors.value = { general: message };
    resetRecaptcha();
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div v-if="isSubmitted" class="rounded-3xl border border-ink/5 bg-forest-faint px-8 py-12 text-center sm:px-10 sm:py-14">
    <NuxtImg
      src="/image-story/namaste.webp"
      alt=""
      aria-hidden="true"
      width="620"
      height="778"
      sizes="160px"
      class="mx-auto h-32 w-auto animate-float motion-reduce:animate-none sm:h-36"
    />
    <p class="mt-5 font-devanagari text-lg font-medium text-laligurans" lang="ne">
      धन्यवाद
    </p>
    <h3 class="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">Message received!</h3>
    <p class="mx-auto mt-3 max-w-sm leading-relaxed text-ink-soft">
      Thank you for reaching out. Your story has begun — we&rsquo;ll reply within one business
      day, usually much sooner.
    </p>
    <button type="button" class="btn-outline mt-7" @click="isSubmitted = false">
      Send another message
    </button>
  </div>

  <form v-else novalidate class="space-y-6" @submit.prevent="handleSubmit">
    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="name" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Your Name *
        </label>
        <input
          id="name"
          v-model="form.name"
          name="name"
          type="text"
          autocomplete="name"
          class="input-field"
          placeholder="Tenzing Norgay"
          @input="clearError('name')"
        >
        <p v-if="errors.name" class="mt-1.5 text-sm text-laligurans">{{ errors.name }}</p>
      </div>
      <div>
        <label for="email" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Email *
        </label>
        <input
          id="email"
          v-model="form.email"
          name="email"
          type="email"
          autocomplete="email"
          class="input-field"
          placeholder="you@company.com"
          @input="clearError('email')"
        >
        <p v-if="errors.email" class="mt-1.5 text-sm text-laligurans">{{ errors.email }}</p>
      </div>
    </div>

    <div>
      <label for="company" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        Company / Organization
      </label>
      <input
        id="company"
        v-model="form.company"
        name="company"
        type="text"
        autocomplete="organization"
        class="input-field"
        placeholder="Optional"
      >
    </div>

    <div class="grid gap-5 sm:grid-cols-2">
      <div>
        <label for="service" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Service You Need
        </label>
        <select id="service" v-model="form.service" name="service" class="input-field">
          <option value="">Choose a trail…</option>
          <option v-for="option in SERVICE_OPTIONS" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
      <div>
        <label for="budget" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Project Budget
        </label>
        <select id="budget" v-model="form.budget" name="budget" class="input-field">
          <option value="">Choose a range…</option>
          <option v-for="option in BUDGET_OPTIONS" :key="option" :value="option">{{ option }}</option>
        </select>
      </div>
    </div>

    <div>
      <label for="message" class="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        Tell Us Your Idea *
      </label>
      <textarea
        id="message"
        v-model="form.message"
        name="message"
        rows="5"
        class="input-field"
        placeholder="Every great story starts with a few words. What are you dreaming of building?"
        @input="clearError('message')"
      />
      <p v-if="errors.message" class="mt-1.5 text-sm text-laligurans">{{ errors.message }}</p>
    </div>

    <div>
      <!-- reCAPTCHA renders a fixed 304px-wide iframe. A bare transform:scale
           shrinks it visually but still reserves the original 304px in layout,
           which overflows the card and forces horizontal page scroll on narrow
           phones. So the wrapper is sized to the SCALED width and clips the
           reserved leftover — keeping the widget inside the viewport at every
           width, with no sideways scroll. -->
      <div class="w-[304px] max-w-full overflow-hidden h-[78px] max-[440px]:h-[72px] max-[390px]:h-[67px] max-[350px]:h-[57px] max-[440px]:w-[280px] max-[390px]:w-[259px] max-[350px]:w-[219px]">
        <div
          ref="recaptcha"
          class="origin-top-left max-[440px]:scale-[0.92] max-[390px]:scale-[0.85] max-[350px]:scale-[0.72]"
        />
      </div>
      <p v-if="errors.recaptcha" class="mt-1.5 text-sm text-laligurans">{{ errors.recaptcha }}</p>
    </div>

    <div v-if="errors.general" class="rounded-xl bg-laligurans-faint px-4 py-3 text-sm font-medium text-laligurans-deep">
      {{ errors.general }}
    </div>

    <button type="submit" :disabled="isSubmitting" class="btn-primary w-full disabled:opacity-60">
      {{ isSubmitting ? 'Sending…' : 'Send Message' }}
      <svg v-if="!isSubmitting" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </button>
  </form>
</template>
