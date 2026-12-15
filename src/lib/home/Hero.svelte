<script>
  import { t } from '$lib/i18n';
  import { reveal } from '$lib/actions/reveal';
  import HeroVideo from './HeroVideo.svelte';
  import AskAi from './AskAi.svelte';
  import { icons } from '$lib/icons';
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
          class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d={icons.linkedin} />
          </svg>
          LinkedIn
        </a>
        <a
          href="https://www.xing.com/profile/AjinkyaPrashant_Gokhale"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d={icons.xing} />
          </svg>
          XING
        </a>
        <a
          href="https://github.com/AjinkyaGokhale"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d={icons.github} />
          </svg>
          GitHub
        </a>
        <AskAi />
      </div>
    </div>
  </div>
</section>
