/*
  Creative slots for articles.

  In a blog post, write <ev-slot id="..." phase="..." caption="..." alt="..."></ev-slot>.
  At build time (see src/pages/blog/[slug].astro) this turns into a figure. If public/assets/blog/<id>.(webp|jpg|jpeg|png) exists, the image is shown.
  If not, a clearly labelled placeholder is shown instead, so the layout stays complete.
  To fill a slot: drop the image into public/assets/blog/ with the exact id as its file name. No code change needed.
*/
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('public/assets/blog');
const EXT = ['webp', 'jpg', 'jpeg', 'png'];
const find = (id) => EXT.map((e) => `${id}.${e}`).find((f) => fs.existsSync(path.join(DIR, f)));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = (tag, name) => (tag.match(new RegExp(`${name}="([^"]*)"`)) || [])[1] || '';

function slot(tag) {
  const id = attr(tag, 'id');
  const phase = attr(tag, 'phase');
  const caption = attr(tag, 'caption');
  const alt = attr(tag, 'alt');
  const spec = attr(tag, 'spec') || '1080 x 1350, WebP, under 200 KB';
  const file = find(id);
  const inner = file
    ? `<img src="/assets/blog/${file}" alt="${esc(alt)}" width="1080" height="1350" loading="lazy" decoding="async">`
    : `<div class="ev-ph" role="img" aria-label="Image placeholder: ${esc(alt)}"><span class="mono">Image needed</span><b>${esc(id)}.webp</b><small>${esc(spec)}</small></div>`;
  return `<figure class="ev-creative ${file ? 'is-filled' : 'is-empty'}"><div class="ev-frame">${inner}</div><figcaption><span class="mono">${esc(phase)}</span>${esc(caption)}</figcaption></figure>`;
}

/* Replace every <ev-slot ...></ev-slot> in rendered article HTML with a figure or a placeholder. */
export function resolveCreativeSlots(html) {
  return html.replace(/<ev-slot\b[^>]*><\/ev-slot>/g, (m) => slot(m));
}
