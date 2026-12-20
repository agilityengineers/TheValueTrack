// Draws the small diagrams shown when an editor adds a section to a page
// (public/admin/sections/*.svg): one per kind of section, in the site's own
// colours, so the choice is made by shape rather than by name alone.
//
//   node scripts/draw-section-thumbnails.mjs
//
// Run it again after changing a diagram below; the files are committed.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'admin', 'sections');
mkdirSync(out, { recursive: true });

const NAVY = '#1C2B52';
const NAVY_TINT = '#EFF2F8';
const GREEN = '#115E30';
const GREEN_TINT = '#EFF5F0';
const GREEN_LIGHT = '#A9DDB9';
const LINE = '#D3DAE6';
const PHOTO = '#C9D3EA';
const W = 480;
const H = 320;

const rect = (x, y, w, h, fill, r = 3, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const outline = (x, y, w, h, r = 4, fill = '#fff') => rect(x, y, w, h, fill, r, `stroke="${LINE}" stroke-width="2"`);
const bar = (x, y, w, fill = LINE, h = 8) => rect(x, y, w, h, fill, h / 2);
const circle = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const eyebrow = (x, y, w = 70) => bar(x, y, w, GREEN, 6);
const headline = (x, y, w, fill = NAVY) => bar(x, y, w, fill, 14);
const text = (x, y, w, lines = 2, fill = LINE) =>
  Array.from({ length: lines }, (_, i) => bar(x, y + i * 16, i === lines - 1 ? w * 0.7 : w, fill)).join('');
const button = (x, y, w = 96, fill = GREEN) => rect(x, y, w, 26, fill, 2);
// A photograph: a tinted frame with a horizon and a sun.
const photo = (x, y, w, h, r = 4) =>
  `${rect(x, y, w, h, PHOTO, r)}<path d="M${x} ${y + h} L${x + w * 0.32} ${y + h * 0.45} L${x + w * 0.52} ${y + h * 0.72} L${x + w * 0.68} ${y + h * 0.55} L${x + w} ${y + h} Z" fill="#AEB8CC"/>${circle(x + w * 0.78, y + h * 0.28, Math.min(w, h) * 0.09, '#fff')}`;
const centredHeading = (y) => `${eyebrow(205, y)}${headline(150, y + 18, 180)}${bar(130, y + 44, 220)}`;

const diagrams = {
  hero: [
    rect(0, 0, W, H, NAVY_TINT, 0),
    eyebrow(36, 84),
    headline(36, 104, 190),
    headline(36, 126, 140),
    text(36, 158, 180, 2, '#C2CBDB'),
    button(36, 204),
    photo(268, 66, 176, 148),
    outline(268, 214, 176, 36, 0),
    rect(280, 225, 44, 14, GREEN_TINT, 7),
    rect(330, 225, 54, 14, GREEN_TINT, 7),
  ],
  homeHero: [
    rect(0, 0, W, H, NAVY, 0),
    `<path d="M240 0 H480 V320 H330 Z" fill="#283558"/>`,
    eyebrow(36, 46, 110).replace(GREEN, GREEN_LIGHT),
    headline(36, 66, 250, '#fff'),
    headline(36, 88, 170, '#fff'),
    bar(36, 120, 210, '#8691AA'),
    rect(36, 156, 196, 92, GREEN, 4),
    bar(52, 176, 90, '#fff', 10),
    bar(52, 198, 140, GREEN_LIGHT),
    bar(52, 224, 70, '#fff', 6),
    rect(248, 156, 196, 92, '#2C3F73', 4, 'stroke="#52628F" stroke-width="1.5"'),
    bar(264, 176, 110, '#fff', 10),
    bar(264, 198, 140, '#AEB8CC'),
    bar(264, 224, 70, '#fff', 6),
    bar(36, 272, 150, '#8691AA', 6),
  ],
  split: [
    rect(0, 0, W, H, '#fff', 0),
    eyebrow(36, 92),
    headline(36, 112, 180),
    headline(36, 134, 120),
    text(36, 168, 180, 3),
    bar(36, 226, 96, GREEN),
    photo(256, 74, 188, 172),
  ],
  cards: [
    rect(0, 0, W, H, '#fff', 0),
    centredHeading(44),
    ...[36, 176, 316].flatMap((x) => [
      outline(x, 126, 128, 138),
      bar(x + 16, 146, 30, GREEN, 4),
      bar(x + 16, 166, 70, NAVY, 10),
      text(x + 16, 190, 96, 3),
    ]),
  ],
  process: [
    rect(0, 0, W, H, GREEN_TINT, 0),
    centredHeading(44),
    bar(74, 158, 332, GREEN_LIGHT, 3),
    ...[74, 185, 296, 407].flatMap((cx, i) => [
      circle(cx, 159, 18, GREEN),
      `<text x="${cx}" y="165" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#fff">${i + 1}</text>`,
      bar(cx - 34, 196, 60, NAVY, 10),
      text(cx - 34, 218, 68, 2, '#C2CBDB'),
    ]),
  ],
  stats: [
    rect(0, 0, W, H, '#fff', 0),
    rect(0, 106, W, 108, NAVY_TINT, 0),
    ...[40, 150, 260, 370].flatMap((x) => [
      `<circle cx="${x + 16}" cy="160" r="15" fill="none" stroke="${GREEN}" stroke-width="3"/>`,
      bar(x + 40, 146, 44, '#9AA5BC', 6),
      bar(x + 40, 162, 56, NAVY, 13),
    ]),
  ],
  faq: [
    rect(0, 0, W, H, '#fff', 0),
    headline(80, 50, 210),
    ...[92, 142, 192, 242].flatMap((y) => [
      bar(80, y, 320, LINE, 2),
      bar(80, y + 20, 190 - ((y / 50) % 2) * 40, NAVY, 10),
      circle(386, y + 25, 13, GREEN_TINT),
      `<path d="M380 ${y + 22} l6 6 l6 -6" fill="none" stroke="${GREEN}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    ]),
    bar(80, 292, 320, LINE, 2),
  ],
  founder: [
    rect(0, 0, W, H, '#fff', 0),
    `<circle cx="126" cy="160" r="62" fill="${PHOTO}" stroke="${GREEN_LIGHT}" stroke-width="3"/>`,
    circle(126, 142, 22, '#fff'),
    `<path d="M82 204 a44 40 0 0 1 88 0 a62 62 0 0 1 -88 0 Z" fill="#fff"/>`,
    eyebrow(220, 100),
    headline(220, 120, 160),
    text(220, 156, 210, 3),
    bar(220, 216, 110, GREEN),
  ],
  richText: [
    rect(0, 0, W, H, '#fff', 0),
    headline(100, 50, 200),
    text(100, 84, 280, 3),
    bar(100, 146, 130, NAVY, 11),
    ...[172, 190, 208].flatMap((y) => [circle(106, y + 4, 4, GREEN), bar(120, y, 220)]),
    rect(100, 236, 3, 38, GREEN, 0),
    text(118, 242, 240, 2, '#C2CBDB'),
  ],
  band: [
    rect(0, 0, W, H, '#fff', 0),
    rect(0, 50, W, 220, GREEN, 0),
    headline(36, 82, 230, '#fff'),
    bar(36, 108, 260, GREEN_LIGHT),
    ...[36, 180, 324].flatMap((x, i) => [
      i > 0 ? rect(x - 16, 150, 1.5, 88, '#5FA679', 0) : '',
      bar(x, 152, 90, '#fff', 10),
      text(x, 176, 112, 3, GREEN_LIGHT),
    ]),
  ],
  cta: [
    rect(0, 0, W, H, '#fff', 0),
    rect(0, 90, W, 140, GREEN, 0),
    headline(36, 130, 220, '#fff'),
    text(36, 158, 230, 2, GREEN_LIGHT),
    rect(332, 144, 112, 32, '#fff', 2),
    bar(350, 157, 76, NAVY, 6),
  ],
  conversation: [
    rect(0, 0, W, H, '#fff', 0),
    rect(0, 90, W, 140, GREEN, 0),
    headline(36, 130, 220, '#fff'),
    text(36, 158, 230, 2, GREEN_LIGHT),
    rect(332, 144, 112, 32, '#fff', 2),
    bar(350, 157, 76, NAVY, 6),
    // Marks it as the shared band: worded once, shown everywhere.
    circle(430, 54, 22, NAVY_TINT),
    `<path d="M420 54 a10 10 0 0 1 17 -7 M440 54 a10 10 0 0 1 -17 7" fill="none" stroke="${NAVY}" stroke-width="2.5" stroke-linecap="round"/><path d="M437 41 v7 h-7 M423 67 v-7 h7" fill="none" stroke="${NAVY}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  ],
  testimonials: [
    rect(0, 0, W, H, NAVY, 0),
    headline(140, 44, 200, '#fff'),
    ...[36, 248].flatMap((x) => [
      rect(x, 88, 196, 188, '#283558', 4, 'stroke="#52628F" stroke-width="1.5"'),
      `<text x="${x + 18}" y="140" font-family="Georgia, serif" font-size="54" font-weight="700" fill="${GREEN_LIGHT}">“</text>`,
      text(x + 18, 152, 160, 4, '#AEB8CC'),
      bar(x + 18, 236, 90, '#fff'),
      bar(x + 18, 252, 60, '#8691AA', 6),
    ]),
  ],
  engagements: [
    rect(0, 0, W, H, GREEN_TINT, 0),
    centredHeading(34),
    ...[36, 176, 316].flatMap((x) => [
      outline(x, 112, 128, 172),
      photo(x, 112, 128, 84, 4),
      rect(x + 12, 208, 46, 12, GREEN_TINT, 6),
      bar(x + 12, 230, 96, NAVY, 10),
      text(x + 12, 252, 100, 2),
    ]),
  ],
  contact: [
    rect(0, 0, W, H, '#fff', 0),
    eyebrow(36, 46),
    headline(36, 64, 170),
    outline(36, 98, 190, 86),
    bar(52, 114, 130, NAVY, 10),
    bar(52, 134, 80, GREEN, 6),
    button(52, 148, 106),
    ...[206, 240, 274].flatMap((y) => [circle(50, y, 13, GREEN_TINT), bar(72, y - 4, 120, NAVY)]),
    outline(256, 46, 188, 244),
    bar(272, 64, 110, NAVY, 10),
    ...[90, 128, 166].map((y) => outline(272, y, 156, 26, 3)),
    outline(272, 204, 156, 40, 3),
    rect(272, 254, 156, 24, GREEN, 2),
  ],
  inquiry: [
    rect(0, 0, W, H, NAVY_TINT, 0),
    eyebrow(36, 78),
    headline(36, 98, 170),
    text(36, 132, 180, 2, '#C2CBDB'),
    ...[
      [36, 178, 58],
      [100, 178, 70],
      [176, 178, 48],
      [36, 202, 64],
      [106, 202, 76],
    ].map(([x, y, w]) => rect(x, y, w, 16, '#fff', 8, `stroke="${LINE}" stroke-width="1.5"`)),
    outline(256, 46, 188, 244),
    bar(272, 64, 120, NAVY, 10),
    ...[90, 128, 166].map((y) => outline(272, y, 156, 26, 3)),
    outline(272, 204, 156, 40, 3),
    rect(272, 254, 156, 24, GREEN, 2),
  ],
};

for (const [name, parts] of Object.entries(diagrams)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">\n${parts.filter(Boolean).join('\n')}\n</svg>\n`;
  writeFileSync(join(out, `${name}.svg`), svg);
}

console.log(`Drew ${Object.keys(diagrams).length} section diagrams in public/admin/sections/`);
