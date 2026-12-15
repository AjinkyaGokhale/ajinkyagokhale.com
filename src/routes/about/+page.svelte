<script>
  import { t, lang } from '$lib/i18n';
  import { reveal } from '$lib/actions/reveal';
  import Seo from '$lib/components/Seo.svelte';
  import { ui } from '$lib/i18n/ui.js';
  import credly from '$lib/data/credly.json';
  import { icons } from '$lib/icons';

  const about = $derived($t.about);
  const p = $derived($t.aboutPage);
  const pro = $derived($t.professional);

  const fmtDate = (iso, l) =>
    new Date(iso).toLocaleDateString(l === 'de' ? 'de-DE' : 'en-GB', {
      month: 'short',
      year: 'numeric'
    });
  const shortIssuer = (issuer) => issuer.replace(/ Training and Certification$/, '');

  // FAQPage structured data for search and answer engines (English copy).
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ui.en.faq.items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
  const faqLdTag = '<script type="application/ld+json">' + JSON.stringify(faqLd) + '</' + 'script>';
</script>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD, no user input -->
  {@html faqLdTag}
</svelte:head>

<Seo
  title="About Ajinkya Gokhale | Cloud, Platform & IoT Engineer in Stuttgart"
  path="/about"
  description="Who is Ajinkya Gokhale? AWS Certified Solutions Architect, former Founding Engineer at Nineti GmbH and University of Stuttgart MSc graduate. Experience, certifications, skills and education."
/>

<!-- Profile header -->
<section
  class="shell grid grid-cols-1 items-center gap-10 pt-12 md:pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
  use:reveal
>
  <div>
    <p class="eyebrow">{p.eyebrow}</p>
    <h1
      class="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl"
    >
      {about.name}
    </h1>
    <p class="mt-3 font-display text-xl text-accent sm:text-2xl">{p.headline}</p>
    <p class="prose-warm mt-5">{about.roleText}</p>

    <dl class="mt-7 grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-3">
      <div>
        <dt class="eyebrow">{p.location}</dt>
        <dd class="mt-1 font-body text-sm font-semibold text-ink">{p.locationValue}</dd>
      </div>
      <div>
        <dt class="eyebrow">{p.availability}</dt>
        <dd class="mt-1 flex items-center gap-2 font-body text-sm font-semibold text-ink">
          <span class="h-2 w-2 rounded-full bg-pine"></span>{p.availabilityValue}
        </dd>
      </div>
      <div>
        <dt class="eyebrow">{p.languages}</dt>
        <dd class="mt-1 font-body text-sm font-semibold text-ink">
          {about.langs.map((l) => l.lang).join(', ')}
        </dd>
      </div>
    </dl>

    <div class="mt-6 flex flex-wrap gap-3">
      <a
        href="https://www.linkedin.com/in/gokhaleajinkya/"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-accent"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"
          ><path d={icons.linkedin} /></svg
        >
        LinkedIn
      </a>
      <a
        href="https://www.xing.com/profile/AjinkyaPrashant_Gokhale"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"
          ><path d={icons.xing} /></svg
        >
        XING
      </a>
      <a
        href="https://github.com/AjinkyaGokhale"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"
          ><path d={icons.github} /></svg
        >
        GitHub
      </a>
      <a
        href="mailto:hi@ajinkyagokhale.com"
        class="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-body text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"
          ><path d={icons.email} /></svg
        >
        {p.email}
      </a>
    </div>
  </div>

  <figure
    class="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-paper-2 shadow-card lg:aspect-square lg:max-w-none"
  >
    <img
      src="/img/about/ajinkya-gokhale.jpg"
      alt="Ajinkya Gokhale, cloud, platform and IoT engineer, outdoors in the mountains with a Canon camera"
      width="1280"
      height="1280"
      class="h-full w-full origin-[78%_78%] scale-[1.6] object-cover object-[82%_100%]"
      loading="eager"
    />
  </figure>
</section>

<!-- Certifications (synced from Credly: npm run sync:credly) -->
<section class="shell pt-16" use:reveal>
  <div class="flex flex-wrap items-end justify-between gap-2">
    <h2 class="font-display text-2xl font-semibold text-ink sm:text-3xl">{p.certsTitle}</h2>
    <p class="font-body text-sm text-ink-3">{p.certsIntro}</p>
  </div>
  <ul class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {#each credly as badge (badge.url)}
      <li
        class="flex flex-col items-center rounded-3xl border border-line bg-paper-2 p-6 text-center shadow-card transition-all duration-300 ease-soft hover:-translate-y-1 hover:shadow-lift"
      >
        <img
          src={badge.image}
          alt="{badge.name} badge"
          width="120"
          height="120"
          class="h-28 w-28 object-contain"
          loading="lazy"
        />
        <p class="mt-4 font-body text-sm font-semibold leading-snug text-ink">{badge.name}</p>
        <p class="mt-1 font-body text-xs text-ink-3">
          {shortIssuer(badge.issuer)} · {p.issued}
          {fmtDate(badge.issued, $lang)}
        </p>
        <a
          href={badge.url}
          target="_blank"
          rel="noopener noreferrer"
          class="mt-auto inline-flex items-center gap-1 pt-4 font-body text-xs font-semibold text-accent hover:underline"
        >
          {p.verify} <span aria-hidden="true">↗</span>
        </a>
      </li>
    {/each}
  </ul>
</section>

<!-- Body: story + timeline, with a skills sidebar -->
<div class="shell grid grid-cols-1 gap-12 pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
  <div class="space-y-14" use:reveal>
    <section>
      <h2 class="font-display text-2xl font-semibold text-ink sm:text-3xl">{p.background}</h2>
      <p class="prose-warm mt-4">{about.backgroundText}</p>
    </section>

    <section>
      <h2 class="font-display text-2xl font-semibold text-ink sm:text-3xl">{p.experience}</h2>
      <ol class="mt-6 space-y-8 border-l border-line pl-6">
        {#each pro.timeline as job (job.company)}
          <li class="relative">
            <span
              class="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-accent ring-1 ring-accent/30"
            ></span>
            <p class="font-body text-xs font-semibold uppercase tracking-wider text-ink-3">
              {job.period} · {job.location}
            </p>
            <h3 class="mt-1 font-display text-lg font-semibold text-ink">{job.role}</h3>
            <p class="font-body text-sm font-semibold text-accent">{job.company}</p>
            <ul class="mt-3 space-y-1.5">
              {#each job.bullets as bullet}
                <li class="flex gap-2.5 font-body text-sm leading-relaxed text-ink-2">
                  <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-3"></span>
                  <span>{bullet}</span>
                </li>
              {/each}
            </ul>
          </li>
        {/each}
      </ol>
    </section>

    <section>
      <h2 class="font-display text-2xl font-semibold text-ink sm:text-3xl">{p.education}</h2>
      <ol class="mt-6 space-y-6 border-l border-line pl-6">
        {#each pro.education as edu (edu.institution)}
          <li class="relative">
            <span
              class="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-ink-3"
            ></span>
            <p class="font-body text-xs font-semibold uppercase tracking-wider text-ink-3">
              {edu.period} · {edu.location}
            </p>
            <h3 class="mt-1 font-display text-lg font-semibold text-ink">{edu.degree}</h3>
            <p class="font-body text-sm text-ink-2">{edu.institution} · {edu.detail}</p>
          </li>
        {/each}
      </ol>
    </section>
  </div>

  <aside class="space-y-6 lg:sticky lg:top-24 lg:self-start" use:reveal>
    <div class="rounded-3xl border border-line bg-paper-2 p-6 shadow-card">
      <p class="eyebrow">{p.skills}</p>
      <ul class="mt-4 flex flex-wrap gap-2">
        {#each about.skills as skill (skill.label)}
          <li
            class="rounded-full border border-line bg-paper px-3 py-1.5 font-body text-sm text-ink-2"
          >
            {skill.label}
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-3xl border border-line bg-paper-2 p-6 shadow-card">
      <p class="eyebrow">{p.currently}</p>
      <ul class="mt-4 space-y-2.5">
        {#each about.currently as item}
          <li class="flex gap-2.5 font-body text-sm text-ink-2">
            <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
            <span>{item}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-3xl border border-line bg-paper-2 p-6 shadow-card">
      <p class="eyebrow">{p.languages}</p>
      <ul class="mt-3 space-y-1.5">
        {#each about.langs as l (l.lang)}
          <li class="flex justify-between font-body text-sm">
            <span class="text-ink">{l.lang}</span>
            <span class="text-ink-3">{l.level}</span>
          </li>
        {/each}
      </ul>
    </div>

    <div class="rounded-3xl border border-line bg-paper-2 p-6 shadow-card">
      <p class="eyebrow">{p.beyond}</p>
      <ul class="mt-4 space-y-3">
        {#each about.hobbies as hobby (hobby.label)}
          <li>
            <p class="font-body text-sm font-semibold text-ink">{hobby.label}</p>
            <p class="font-body text-sm text-ink-3">{hobby.desc}</p>
          </li>
        {/each}
      </ul>
    </div>
  </aside>
</div>

<!-- FAQ -->
<section class="shell pb-16 pt-16" use:reveal>
  <h2 class="font-display text-2xl font-semibold text-ink sm:text-3xl">{$t.faq.title}</h2>
  <div class="mt-6 divide-y divide-line rounded-3xl border border-line bg-paper-2 shadow-card">
    {#each $t.faq.items as item (item.q)}
      <details class="group p-5 sm:p-6">
        <summary
          class="flex cursor-pointer list-none items-center justify-between gap-4 font-body font-semibold text-ink"
        >
          <h3>{item.q}</h3>
          <span
            class="shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
            aria-hidden="true">+</span
          >
        </summary>
        <p class="mt-3 font-body text-ink-2">{item.a}</p>
      </details>
    {/each}
  </div>
</section>
