// Writes the page into dist/index.html as it looks on the day of the build, so it shows before the script has run.
import { readFileSync, writeFileSync } from 'node:fs';
import { DAY, render } from './node_modules/.prerender/prerender.js';
const file = new URL('./dist/index.html', import.meta.url);
let html = readFileSync(file, 'utf8');
const swap = (from, to) => {
  if (html.split(from).length !== 2)
    throw new Error(`dist/index.html should have one ${from.slice(0, 60)}`);
  html = html.replace(from, () => to);
};
const page = render();
for (const part of ['<h1', 'class="noon"', 'class="year"', 'class="zones"', '<footer'])
  if (!page.includes(part)) throw new Error(`The rendered page is missing ${part}`);
// the script is most of the file, so it goes after the text
const start = html.indexOf('<script type="module"'),
  end = html.indexOf('</script>', start) + 9;
if (start < 0 || end < 9) throw new Error('dist/index.html has no script');
const script = html.slice(start, end);
html = html.slice(0, start) + html.slice(end);
swap('<div id="root"></div>', `<div id="root">${page}</div>${script}`);
swap('<html lang="en"', `<html lang="en" data-built="${DAY}"`);
writeFileSync(file, html);
console.log(`Wrote ${page.length} characters of page for ${DAY} into dist/index.html`);
