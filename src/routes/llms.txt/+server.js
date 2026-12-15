import { translations } from '$lib/i18n/translations.js';
import { ui } from '$lib/i18n/ui.js';
import { getPosts } from '$lib/posts';
import credly from '$lib/data/credly.json';

export const prerender = true;

const SITE = 'https://ajinkyagokhale.com';

// Plain-text profile for AI agents (https://llmstxt.org), built from the site's own
// copy so it never drifts from what the pages say.
export function GET() {
  const { about, professional, projects } = translations.en;
  const home = ui.en.home;
  const list = (items) => items.map((i) => `- ${i}`).join('\n');

  const body = `# ${about.name}

> ${home.role} ${home.summary}

- Location: ${about.location}
- Website: ${SITE}
- GitHub: https://github.com/AjinkyaGokhale
- LinkedIn: https://www.linkedin.com/in/gokhaleajinkya/
- XING: https://www.xing.com/profile/AjinkyaPrashant_Gokhale
- Email: hi@ajinkyagokhale.com
- Available now for: cloud, platform, DevOps, IoT, backend and AI engineer roles

## About

${about.roleText}

${about.backgroundText}

### Currently

${list(about.currently)}

## Experience

${professional.timeline
  .map(
    (job) => `### ${job.role}, ${job.company} (${job.period}, ${job.location})

${list(job.bullets)}

Tech: ${job.tags.join(', ')}`
  )
  .join('\n\n')}

## Education

${list(
  professional.education.map(
    (e) => `${e.degree}, ${e.institution} (${e.period}). ${e.detail}. ${e.location}`
  )
)}

## Certifications

${list(credly.map((c) => `${c.name}, ${c.issuer} (issued ${c.issued}, verify: ${c.url})`))}

## Skills

${list(projects.skillCategories.map((s) => `${s.label}: ${s.items}`))}

## Languages

${list(about.langs.map((l) => `${l.lang}: ${l.level}`))}

## Projects

${projects.projects
  .map((p) => {
    const links = [p.link && `Live: ${p.link}`, p.repo && `Code: ${p.repo}`]
      .filter(Boolean)
      .join(' · ');
    return `### ${p.name}: ${p.subtitle}${p.period ? ` (${p.period})` : ''}

${p.desc}${links ? `\n\n${links}` : ''}`;
  })
  .join('\n\n')}

## FAQ

${ui.en.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Writing

${list(getPosts().map((p) => `[${p.title}](${SITE}/blog/${p.slug}): ${p.excerpt}`))}

## Pages

- [About](${SITE}/about): background, skills and certifications
- [Projects](${SITE}/projects): shipped work
- [Blog](${SITE}/blog): engineering notes
- [Workbench](${SITE}/workbench): tools and tech stack
- [Sitemap](${SITE}/sitemap.xml)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
