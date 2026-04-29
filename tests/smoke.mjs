import { readFileSync } from 'node:fs';

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
assert(html.includes('<link rel="stylesheet" href="./css/styles.css">'), 'Missing stylesheet link');
assert(html.includes('<script type="module" src="./js/app.js"></script>'), 'Missing module bootstrap');
assert(!/on(click|input|change)=/i.test(html), 'Inline event handlers still present in index.html');

const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
assert(app.includes("document.addEventListener('click'"), 'Missing click delegation');
assert(app.includes("document.addEventListener('input'"), 'Missing input delegation');
assert(app.includes("document.addEventListener('change'"), 'Missing change delegation');

console.log('Smoke checks passed.');
