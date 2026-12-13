<script>
  let {
    title = 'Ajinkya Gokhale | Cloud, Platform & AI Engineer · AWS, IoT',
    description = 'Ajinkya Gokhale is an AWS Certified cloud, platform and AI engineer in Stuttgart who built IoT infrastructure for 10,000+ devices. Available now for full-time roles.',
    path = '/',
    image = '/img/avatar.png',
    type = 'website'
  } = $props();

  const base = 'https://ajinkyagokhale.com';
  const url = $derived(base + path);
  const imageUrl = $derived(image.startsWith('http') ? image : base + image);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />

  <meta property="og:type" content={type} />
  <meta property="og:site_name" content="Ajinkya Gokhale" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={imageUrl} />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={imageUrl} />
</svelte:head>
