<script>
  import Seo from '$lib/components/Seo.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { reveal } from '$lib/actions/reveal';

  const updated = '12 December 2026';

  const glance = [
    'No account, no analytics, no tracking, no ads.',
    'Your name, tasks, settings and timer stay in your browser. They are never sent to the developer or anyone else.',
    'One optional network request fetches a Stoic saying. You can turn it off in Settings.',
    'No remote code. No data is sold, shared or used for advertising.'
  ];

  const stored = [
    ['Your name', 'for the greeting, if you choose to enter one.'],
    [
      'Settings',
      'timer lengths, auto-start, sound choice and volumes, clock format, background palette, saying preferences.'
    ],
    ['Your task list', 'the tasks you add, tick and reorder.'],
    [
      'Timer state',
      'the current phase, when it ends, and how many focus sessions you have completed.'
    ],
    [
      'Saying history',
      'a short queue of upcoming sayings and a list of sayings already shown, so they do not repeat.'
    ]
  ];

  const permissions = [
    ['storage', 'Keeps the data listed above on your device.'],
    ['alarms', 'Ends each focus session or break on time, even when no Lull tab is open.'],
    [
      'offscreen',
      'Plays ambient sound and the end-of-session chime from a hidden extension page, so audio continues while you work in other tabs.'
    ],
    ['notifications', 'Shows a silent notification when a session or break ends.'],
    [
      'https://stoic.tekloon.net/*',
      'Lets the new-tab page request a Stoic saying (see Network requests). Lull has no other host access.'
    ]
  ];
</script>

<Seo
  title="Lull Privacy Policy | Ajinkya Gokhale"
  path="/lull-privacy-policy"
  description="Privacy policy for Lull: Calm Focus New Tab, a Chrome extension by Ajinkya Gokhale. Lull collects no personal data and keeps everything in your browser."
/>

<PageHeader
  eyebrow="Lull · Chrome extension"
  title="Privacy policy"
  intro="Lull: Calm Focus New Tab is built to keep your data on your own device. This page explains exactly what the extension stores, what it sends over the network, and why it asks for each permission."
/>

<article class="shell pb-20 pt-8" use:reveal>
  <p class="font-body text-sm text-ink-3">
    Last updated {updated} · Applies to Lull version 1.0.0 and later
  </p>

  <div
    class="mt-8 max-w-read rounded-2xl border border-line bg-ink/[0.03] p-6"
    role="note"
    aria-labelledby="glance-title"
  >
    <h2 id="glance-title" class="eyebrow">In short</h2>
    <ul class="prose-warm mt-3 !list-none space-y-2 !pl-0">
      {#each glance as item}
        <li class="flex gap-3">
          <span class="text-accent" aria-hidden="true">✓</span>
          <span>{item}</span>
        </li>
      {/each}
    </ul>
  </div>

  <div class="prose-warm mt-10">
    <h2 id="who">Who we are</h2>
    <p>
      Lull is a Chrome extension (Manifest V3) made and maintained by
      <a href="https://ajinkyagokhale.com/">Ajinkya Gokhale</a>, an individual developer based in
      Stuttgart, Germany. It replaces Chrome's new-tab page with a clock, your tasks for the day, a
      Pomodoro focus timer with soft ambient sound, and a daily Stoic saying. This policy covers the
      Lull extension only.
    </p>

    <h2 id="collect">What data Lull collects</h2>
    <p>
      <strong>The developer collects no personal data.</strong> Lull has no servers, no user accounts,
      no analytics or crash reporting, no advertising, and no tracking of any kind. Nothing you type or
      choose in Lull is transmitted to the developer.
    </p>

    <h2 id="stored">What Lull stores on your device</h2>
    <p>
      To work, Lull saves the following in your browser's extension storage (<code
        >chrome.storage.local</code
      >). It never leaves your device through Lull, and it is not synced to your Google account by
      Lull.
    </p>
    <ul>
      {#each stored as [what, detail]}
        <li><strong>{what}:</strong> {detail}</li>
      {/each}
    </ul>
    <p>
      Lull also keeps a few short-lived values for the current browser session (for example whether
      a sound preview is playing). These are held in memory by Chrome and cleared when the browser
      closes.
    </p>
    <p>
      Lull does not read your browsing history, bookmarks, open tabs, cookies, location, contacts or
      the content of any web page.
    </p>

    <h2 id="network">Network requests</h2>
    <p>
      Lull makes <strong>one kind of network request</strong>. When <strong>Sayings</strong> are
      turned on, the new-tab page sends a plain <code>GET</code> request to
      <code>https://stoic.tekloon.net/stoic-quote</code> to fetch a random Stoic quote. Lull tops up a
      small queue of sayings in the background so one appears instantly on each new tab.
    </p>
    <ul>
      <li>The request is sent without cookies or credentials, and contains none of your data.</li>
      <li>
        Like any web request, it exposes your IP address and standard browser headers (such as the
        user agent) to that server. It is run by an independent third party, and Lull and the
        developer do not control or receive what that server logs. See the service's own terms and
        policy for how it handles requests.
      </li>
      <li>
        Only quotes by classical philosophers are kept. Everything else the service returns is
        discarded.
      </li>
      <li>
        If you turn <strong>Sayings</strong> off in Settings, or you are offline, Lull makes no requests
        and falls back to a built-in collection of public-domain sayings that ships inside the extension.
      </li>
    </ul>
    <p>
      Ambient sounds and the chime ship inside the extension or are generated in code. They are
      never streamed. The Credits panel contains links to the sound sources; they open only if you
      click them.
    </p>

    <h2 id="permissions">Why Lull asks for each permission</h2>
    <p>
      Lull requests the minimum permissions it needs. None of them is used to read or collect your
      browsing data.
    </p>
    <ul>
      {#each permissions as [name, why]}
        <li><code>{name}</code>: {why}</li>
      {/each}
    </ul>

    <h2 id="sharing">Sharing, selling and advertising</h2>
    <p>
      Lull does not sell, rent, trade or share user data, and does not use it for advertising,
      profiling, creditworthiness or any purpose unrelated to the extension's single purpose: a calm
      new-tab page with a focus timer. The use of information received from Google APIs will adhere
      to the
      <a href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">
        Chrome Web Store User Data Policy</a
      >, including its Limited Use requirements.
    </p>

    <h2 id="code">Remote code</h2>
    <p>
      Lull does not load or run remote code. All JavaScript ships inside the extension package and
      is reviewed by the Chrome Web Store.
    </p>

    <h2 id="control">Your control over your data</h2>
    <ul>
      <li>Edit or clear your name, tasks and settings at any time inside Lull.</li>
      <li>Turn <strong>Sayings</strong> off in Settings to stop all network requests.</li>
      <li>
        Uninstall Lull from <code>chrome://extensions</code> to delete everything it stored on your device.
      </li>
    </ul>
    <p>
      Because the developer holds no copy of your data, there is nothing for the developer to
      export, correct or delete on your behalf. Your rights under the GDPR and similar laws can be
      exercised directly on your device as described above, and you can always write to the address
      below with any question.
    </p>

    <h2 id="security">Security</h2>
    <p>
      Data stays inside Chrome's sandboxed extension storage on your device and is protected by your
      operating system account and Chrome profile. Lull runs under Manifest V3's default
      content-security policy, which blocks remote code, and makes only the single outbound request
      described above, over HTTPS. Anyone with access to your unlocked computer and Chrome profile
      could view locally stored tasks, so avoid putting sensitive information in them on a shared
      device.
    </p>

    <h2 id="children">Children</h2>
    <p>
      Lull is not directed at children under 13 (or the minimum age in your country) and knowingly
      collects no personal information from anyone.
    </p>

    <h2 id="website">This website</h2>
    <p>
      This page is hosted on ajinkyagokhale.com, which is separate from the extension. Like most web
      hosts, the infrastructure serving it may keep standard server access logs (such as IP address
      and request time) for security and operations. The extension never contacts this website.
    </p>

    <h2 id="changes">Changes to this policy</h2>
    <p>
      If Lull's data practices change, for example a new permission or a new network request, this
      page will be updated at the same address with a new date at the top, and the change will be
      noted in the extension's release notes. Material changes will ship in a new version of the
      extension.
    </p>

    <h2 id="contact">Contact</h2>
    <p>
      Questions about this policy or about Lull's privacy practices:
      <a href="mailto:hi@ajinkyagokhale.com">hi@ajinkyagokhale.com</a>.
    </p>
  </div>
</article>
