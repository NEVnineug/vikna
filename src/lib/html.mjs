import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const manifest = JSON.parse(readFileSync(fileURLToPath(new URL('../assets/img/manifest.json', import.meta.url)), 'utf8'));

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const money = (n) => n.toLocaleString('uk-UA').replace(/\u00a0|\u202f|,/g, ' ');

// Current page context (relative root), set by the build for every page.
export const ctx = { root: './' };
export const u = (p = '') => ctx.root + p; // link helper: u('vikna/')
export const asset = (p) => ctx.root + 'assets/' + p;

export function imgSrc(name, w) {
  const m = manifest[name];
  if (!m) throw new Error('Unknown image ' + name);
  const width = w ? m.widths.reduce((a, b) => (Math.abs(b - w) < Math.abs(a - w) ? b : a)) : m.widths[m.widths.length - 1];
  return asset(`img/${name}-${width}.webp`);
}

/**
 * Responsive <img>. sizes: CSS sizes attr. eager: for LCP images.
 */
export function img(name, alt, { sizes = '100vw', eager = false, cls = '', attrs = '' } = {}) {
  const m = manifest[name];
  if (!m) throw new Error('Unknown image ' + name);
  const srcset = m.widths.map((w) => `${asset(`img/${name}-${w}.webp`)} ${w}w`).join(', ');
  const mid = m.widths[Math.min(1, m.widths.length - 1)];
  return `<img src="${asset(`img/${name}-${mid}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}${attrs ? ' ' + attrs : ''}>`;
}

export const icon = (id, cls = 'i') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;

// Brand mark: orange circle with a 4-pane window (recreated from the original logo).
export const mark = (cls = 'logo__mark') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="24" fill="#EA7D23"/><rect x="15" y="11.5" width="18" height="25" rx=".6" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M24 12.5v23M16.2 24h15.6" stroke="#fff" stroke-width="2.4"/></svg>`;

export const kicker = (num, text, cls = '') => `<p class="kicker ${cls}"><span class="kicker__pane" aria-hidden="true"></span>${num ? `<span class="kicker__num">${num}</span>` : ''}${text}</p>`;

export const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="i-phone" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 12h15m-6-6 6 6-6 6"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.2 4.2L19 7"/></symbol>
<symbol id="i-chevron" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h10"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 7.5V12l3 2"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m4 7 8 6 8-6"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13a.7.7 0 0 0 1.1.6l10-6.5a.7.7 0 0 0 0-1.2l-10-6.5A.7.7 0 0 0 8 5.5z"/></symbol>
<symbol id="i-viber" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M12 3c5 0 8 1.7 8 7.5S17 18 12 18c-.8 0-1.6 0-2.3-.2L6.5 21v-3.9C4.7 16 4 14 4 10.5 4 4.7 7 3 12 3z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M9.3 7.6c.3-.3.8-.3 1 0l.9 1.2c.2.3.2.7-.1 1l-.4.4c.5 1.2 1.3 2 2.5 2.5l.4-.4c.3-.3.7-.3 1-.1l1.2.9c.3.2.3.7 0 1l-.6.6c-.5.5-1.3.6-2 .3a8 8 0 0 1-4.5-4.5c-.3-.7-.2-1.5.3-2z"/></symbol>
<symbol id="i-telegram" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="M20.5 4.5 3.8 11c-.8.3-.8 1.4 0 1.6l4.2 1.3 1.6 5c.2.6 1 .8 1.5.3l2.3-2.2 4.3 3.2c.6.4 1.4.1 1.6-.6L21.9 6c.2-1-.6-1.8-1.4-1.5z"/><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" d="m8 13.9 9-6.4-6.6 7.4"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H7.9v3h2.6V21h3z"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></symbol>
<symbol id="i-ruler" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3.5 15.5 12-12 5 5-12 12z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m7 12 2 2m1-5 2 2m1-5 2 2"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3 5 6v5.5c0 4.4 3 8.2 7 9.5 4-1.3 7-5.1 7-9.5V6z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="m9 12 2.2 2.2L15.5 10"/></symbol>
<symbol id="i-design" viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="17" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 3.5v17M4 12h16"/></symbol>
<symbol id="i-gift" viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3 9h18M12 9v11M12 9S10.5 4 8 4.5 7 9 12 9zm0 0s1.5-5 4-4.5S17 9 12 9z"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3.5 12h17M12 3.5c2.5 2.3 3.5 5.3 3.5 8.5s-1 6.2-3.5 8.5c-2.5-2.3-3.5-5.3-3.5-8.5s1-6.2 3.5-8.5z"/></symbol>
<symbol id="i-catalog" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m12 3 9 4.5-9 4.5-9-4.5z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/></symbol>
<symbol id="i-thermo" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M10 13.5V5a2 2 0 0 1 4 0v8.5a4 4 0 1 1-4 0z"/><circle cx="12" cy="17" r="1.6" fill="currentColor"/></symbol>
<symbol id="i-sound" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></symbol>
<symbol id="i-static" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m3 19 6.5-11 4 6.5 2.5-4L21 19z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M7 19h10"/></symbol>
<symbol id="i-diamond" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M7 4h10l4 5-9 11L3 9z"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/></symbol>
<symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="m8.5 13.3-1.5 7 5-2.3 5 2.3-1.5-7"/></symbol>
<symbol id="i-truck" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M3 6.5h11v10H3zM14 9.5h4l3 3.5v3.5h-7z"/><circle cx="7" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.8"/></symbol>
<symbol id="i-zoom" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="m15 15 5 5M10.5 8v5M8 10.5h5"/></symbol>
<symbol id="i-calc" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M8.5 7h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5v3M8.5 17.5h.01M12 17.5h.01"/></symbol>
</defs>
</svg>`;
