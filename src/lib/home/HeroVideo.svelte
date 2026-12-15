<script>
  import { fade } from 'svelte/transition';
  import { t } from '$lib/i18n';

  const videoId = 'm7H-2fUzrqk';

  let open = $state(false);
  let closeBtn = $state();

  const close = () => (open = false);

  function onWindowKey(e) {
    if (open && e.key === 'Escape') close();
  }

  $effect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) closeBtn?.focus();
    return () => (document.body.style.overflow = '');
  });
</script>

<svelte:window onkeydown={onWindowKey} />

<button
  type="button"
  onclick={() => (open = true)}
  aria-label={$t.home.videoPlay}
  class="group relative block aspect-video w-full overflow-hidden rounded-3xl border border-line bg-ink shadow-card transition-all duration-300 ease-soft hover:-translate-y-1 hover:shadow-lift"
>
  <img
    src="https://i.ytimg.com/vi/{videoId}/maxresdefault.jpg"
    alt=""
    class="h-full w-full object-cover transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
    loading="eager"
  />
  <span class="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"></span>
  <span
    class="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-paper shadow-lift transition-transform duration-300 group-hover:scale-110"
  >
    <svg viewBox="0 0 24 24" class="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  </span>
  <span
    class="absolute bottom-4 left-4 right-4 text-left font-body text-sm font-semibold text-paper"
  >
    {$t.home.videoTitle}
  </span>
</button>

{#if open}
  <div
    class="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-8"
    role="dialog"
    aria-modal="true"
    aria-label={$t.home.videoTitle}
    transition:fade={{ duration: 150 }}
  >
    <button
      type="button"
      class="absolute inset-0 h-full w-full cursor-default"
      aria-label={$t.home.videoClose}
      tabindex="-1"
      onclick={close}
    ></button>
    <!-- ultrawide (1840×770): as large as fits the viewport -->
    <div
      class="relative aspect-[1840/770] w-[min(96vw,calc(90vh*1840/770))] overflow-hidden rounded-xl bg-ink shadow-lift"
    >
      <iframe
        class="absolute inset-0 h-full w-full"
        src="https://www.youtube-nocookie.com/embed/{videoId}?autoplay=1&rel=0"
        title={$t.home.videoTitle}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
    <button
      type="button"
      bind:this={closeBtn}
      onclick={close}
      aria-label={$t.home.videoClose}
      class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 font-body text-lg text-ink shadow-card transition-colors hover:bg-paper"
    >
      ✕
    </button>
  </div>
{/if}
