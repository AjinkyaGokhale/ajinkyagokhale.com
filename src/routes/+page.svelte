<script>
  import Seo from '$lib/components/Seo.svelte';
  import Hero from '$lib/home/Hero.svelte';
  import Collage from '$lib/home/Collage.svelte';
  import Bento from '$lib/home/Bento.svelte';
  import BlogTeaser from '$lib/home/BlogTeaser.svelte';

  import credly from '$lib/data/credly.json';

  let { data } = $props();

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ajinkya Gokhale',
    url: 'https://ajinkyagokhale.com',
    image: 'https://ajinkyagokhale.com/img/avatar.png',
    jobTitle: 'Cloud, Platform & AI Engineer',
    description:
      'AWS Certified cloud, platform and IoT engineer in Stuttgart, Germany. Former Founding Engineer at Nineti GmbH, available for full-time roles.',
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'University of Stuttgart' },
      { '@type': 'CollegeOrUniversity', name: 'Veermata Jijabai Technological Institute' }
    ],
    hasCredential: [
      ...credly
        .filter((b) => !/training badge/i.test(b.name))
        .map((b) => ({ '@type': 'EducationalOccupationalCredential', name: b.name, url: b.url }))
    ],
    sameAs: [
      'https://github.com/AjinkyaGokhale',
      'https://www.linkedin.com/in/gokhaleajinkya/',
      'https://www.xing.com/profile/AjinkyaPrashant_Gokhale'
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Stuttgart', addressCountry: 'DE' },
    knowsAbout: [
      'Cloud Engineering',
      'Platform Engineering',
      'Infrastructure Engineering',
      'AWS',
      'Kubernetes',
      'Terraform',
      'AWS CDK',
      'DevOps',
      'IoT',
      'Embedded Systems',
      'AI Engineering',
      'AI Agents',
      'Large Language Models',
      'Serverless'
    ]
  };
  const personLdTag =
    '<script type="application/ld+json">' + JSON.stringify(personLd) + '</' + 'script>';
</script>

<svelte:head>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD, no user input -->
  {@html personLdTag}
</svelte:head>

<Seo path="/" />

<Hero />
<Collage />
<Bento />
<BlogTeaser posts={data.posts} />
