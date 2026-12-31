// Shared visual and structural primitives for the static website.
export const repository = 'https://github.com/noverlap/noverlap';

export const links = [
  ['Research', '/research/'],
  ['How it works', '/how-it-works/'],
  ['Enterprise', '/enterprise/'],
  ['Trust center', '/security/'],
  ['Pricing', '/pricing/'],
];

export const mark = `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="40" fill="#17983d"/><path d="M26 18 A40 40 0 0 0 26 82 A40 40 0 0 0 26 18Z" fill="#ec4549"/><path d="M26 18 A40 40 0 0 1 26 82" fill="none" stroke="#fff" stroke-width="4"/></svg>`;
export const brand = `<span class="wordmark" aria-label="Noverlap">n${mark}verlap</span>`;

export function button(label, href, secondary = false) {
  return `<a class="button${secondary ? ' secondary' : ''}" href="${href}">${label}</a>`;
}

export function pageIntro(title, description) {
  return `<section class="wrap page-intro"><h1>${title}</h1><p class="lead">${description}</p></section>`;
}

export function section(title, body, id = '') {
  return `<section class="wrap section"${id ? ` id="${id}"` : ''}><h2>${title}</h2>${body}</section>`;
}

export function detailsList(items) {
  return `<dl class="detail-list">${items.map(([title, description]) =>
    `<div><dt>${title}</dt><dd>${description}</dd></div>`
  ).join('')}</dl>`;
}

export function resourceLinks(items) {
  return `<ul class="resource-list">${items.map(([label, href]) =>
    `<li><a href="${href}">${label}<span aria-hidden="true">↗</span></a></li>`
  ).join('')}</ul>`;
}

export function notice(title, description) {
  return `<aside class="notice"><strong>${title}</strong><p>${description}</p></aside>`;
}
