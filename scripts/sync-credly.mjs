#!/usr/bin/env node
// Snapshot public Credly badges into the repo so the site never calls Credly at runtime.
//
//   npm run sync:credly            # re-run after earning a new badge, then commit
//
// Writes src/lib/data/credly.json and badge images to static/img/badges/.
import { mkdir, writeFile, readdir, unlink } from 'node:fs/promises';

const USER = 'ajinkya.gokhale';
const IMG_DIR = 'static/img/badges';
const DATA_FILE = 'src/lib/data/credly.json';
const EXT = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg'
};

async function get(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json, image/*' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

const { data } = await (await get(`https://www.credly.com/users/${USER}/badges.json`)).json();
const badges = data.filter((b) => b.public !== false && b.state !== 'revoked');

await mkdir(IMG_DIR, { recursive: true });
const keep = new Set();
const out = [];

for (const b of badges) {
  const t = b.badge_template;
  const img = await get(b.image_url || t.image_url);
  const ext = EXT[(img.headers.get('content-type') || '').split(';')[0]] || 'png';
  const file = `${t.vanity_slug || b.id}.${ext}`;
  await writeFile(`${IMG_DIR}/${file}`, Buffer.from(await img.arrayBuffer()));
  keep.add(file);

  out.push({
    name: t.name,
    issuer: (b.issuer?.summary || t.issuer?.summary || '').replace(/^issued by /i, ''),
    issued: b.issued_at_date,
    expires: b.expires_at_date || null,
    level: t.level || null,
    image: `/img/badges/${file}`,
    url: `https://www.credly.com/badges/${b.id}/public_url`
  });
}

// Newest first; drop images for badges that are gone.
out.sort((a, b) => b.issued.localeCompare(a.issued));
for (const f of await readdir(IMG_DIR)) if (!keep.has(f)) await unlink(`${IMG_DIR}/${f}`);

await writeFile(DATA_FILE, JSON.stringify(out, null, 2) + '\n');
console.log(`Synced ${out.length} Credly badges → ${DATA_FILE}`);
