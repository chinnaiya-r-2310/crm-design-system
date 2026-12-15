import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readCatalog } from './export-industry-icons.mjs';

const industryIconCatalog = await readCatalog();

const startMarker = '<!-- industry-keyword-search:start -->';
const endMarker = '<!-- industry-keyword-search:end -->';
const normalize = (value) => value.trim().toLowerCase().replace(/[-\s]+/g, ' ');

// Enhance the original standalone export without replacing its artwork or copy handler.
export function syncIndustryGallery(html) {
  const labels = [...html.matchAll(/<button\b[^>]*class="it"[^>]*data-name="([^"]*)"/g)]
    .map((match) => normalize(match[1]));
  if (labels.length !== industryIconCatalog.length
    || labels.some((label, index) => label !== normalize(industryIconCatalog[index].label))) {
    throw new Error('Gallery icons do not match the industry catalog; no changes written.');
  }
  const existing = html.indexOf(startMarker);
  if (existing !== -1) {
    const end = html.indexOf(endMarker, existing);
    if (end === -1) throw new Error('Incomplete keyword-search block; no changes written.');
    html = html.slice(0, existing) + html.slice(end + endMarker.length);
  }
  if (!html.includes('</body>')) throw new Error('Missing closing body tag.');
  const metadata = JSON.stringify(industryIconCatalog.map(({ name, label, category, keywords }) => ({
    name, label, category, keywords,
  }))).replaceAll('<', '\\u003c');
  const enhancement = `${startMarker}
<style>
.industry-search{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.industry-search label{font-size:14px;font-weight:600}
.industry-search input{font:inherit;padding:8px 12px;border:1px solid #c0c6cc;border-radius:6px;max-width:100%;box-sizing:border-box}
.industry-search input:focus-visible{outline:2px solid #5464f2;outline-offset:2px}
.industry-search p,#industry-no-results{font-size:13px;color:#5b6374}
main [hidden]{display:none!important}
</style>
<script id="industry-keywords" type="application/json">${metadata}</script>
<script>
(() => {
  const catalog = JSON.parse(document.getElementById('industry-keywords').textContent);
  const main = document.querySelector('main');
  const controls = document.createElement('div');
  controls.className = 'industry-search';
  controls.innerHTML = '<label for="industry-search">Search icons</label><input id="industry-search" type="search" placeholder="Search names or keywords" autocomplete="off"><p id="industry-result-count" role="status" aria-live="polite"></p>';
  main.querySelector('header').after(controls);
  const input = controls.querySelector('input');
  const count = controls.querySelector('[role="status"]');
  const empty = document.createElement('p');
  empty.id = 'industry-no-results';
  empty.textContent = 'No icons found. Try a different name or keyword.';
  empty.hidden = true;
  controls.after(empty);
  const entries = [...main.querySelectorAll('.it')].map((button, index) => {
    const icon = catalog[index];
    button.dataset.keywords = icon.keywords.join(', ');
    button.title = icon.label + ' — Keywords: ' + icon.keywords.join(', ');
    const svg = button.querySelector('svg');
    // Copied SVGs carry the same keywords as the exported industry SVG files.
    const metadata = document.createElementNS('http://www.w3.org/2000/svg', 'metadata');
    metadata.textContent = JSON.stringify(icon);
    svg.prepend(metadata);
    return { button, search: [icon.name, icon.label, icon.category, ...icon.keywords].join(' ').toLowerCase() };
  });
  const sections = [...main.querySelectorAll('section')];
  const filter = () => {
    const terms = input.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    let matches = 0;
    entries.forEach(({ button, search }) => {
      button.hidden = !terms.every(term => search.includes(term));
      if (!button.hidden) matches++;
    });
    sections.forEach(section => { section.hidden = !section.querySelector('.it:not([hidden])'); });
    count.textContent = matches + ' of ' + catalog.length + ' icons';
    empty.hidden = matches !== 0;
  };
  input.addEventListener('input', filter);
  filter();
})();
</script>
${endMarker}`;
  return html.replace('</body>', enhancement + '</body>');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const target = process.argv[2];
  if (!target) throw new Error('Pass the absolute path to the standalone Industry Icons HTML file.');
  const html = await readFile(target, 'utf8');
  const updated = syncIndustryGallery(html);
  await writeFile(target, updated);
  console.log(`Synced ${industryIconCatalog.length} icons with keywords to ${target}`);
}
