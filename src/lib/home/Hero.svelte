<script>
  import { t } from '$lib/i18n';
  import { reveal } from '$lib/actions/reveal';
  import HeroVideo from './HeroVideo.svelte';
  import AskAi from './AskAi.svelte';
</script>

<section class="shell pb-10 pt-14 md:pb-16 md:pt-24 lg:pb-20 lg:pt-28">
  <div
    class="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12 lg:gap-16"
  >
    <!-- Hero video -->
    <div class="order-2" use:reveal>
      <HeroVideo />
    </div>

    <!-- Greeting · what I am · summary -->
    <div class="order-1" use:reveal>
      <p class="eyebrow flex items-center gap-2">
        <span class="inline-block origin-[70%_70%] animate-wave text-base">👋</span>
        {$t.home.greeting}
      </p>
      <h1
        class="mt-4 font-display text-[1.95rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl sm:leading-[1.04] md:text-[3.4rem]"
      >
        Cloud, platform &amp; AI engineer<br class="hidden sm:block" />
        <span class="text-accent">building IoT at scale.</span>
      </h1>
      <p class="prose-warm mt-6">{$t.home.summary}</p>
      <div class="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="https://www.linkedin.com/in/gokhaleajinkya/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-accent"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path
              d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
            />
          </svg>
          LinkedIn
        </a>
        <a
          href="https://github.com/AjinkyaGokhale"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path
              d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3Z"
            />
          </svg>
          GitHub
        </a>
        <AskAi />
      </div>
    </div>
  </div>
</section>
