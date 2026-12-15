import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const catalogPath = path.join(root, 'src/design-system/foundations/icons/industryIcons.js');
export const outputDirectory = path.join(root, 'src/design-system/foundations/icons/svg/industry');

// Read the data without executing the JSX component factory in the same file.
export async function readCatalog() {
  const source = await readFile(catalogPath, 'utf8');
  const match = source.match(/export const industryIconCatalog = (\[[\s\S]*?\n\]);/);
  if (!match) throw new Error('Industry catalog data was not found');
  return JSON.parse(match[1]);
}

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, character => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
  })[character]);
}

export function renderSvg(icon) {
  const metadata = { id: icon.name, name: icon.label, category: icon.category, keywords: icon.keywords };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="${escapeXml(icon.viewBox)}" fill="none" stroke="currentColor" stroke-width="${escapeXml(icon.strokeWidth)}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-labelledby="${icon.name}-title ${icon.name}-description">\n  <title id="${icon.name}-title">${escapeXml(icon.label)}</title>\n  <desc id="${icon.name}-description">${escapeXml(icon.category)}: ${escapeXml(icon.label)} icon.</desc>\n  <metadata>${escapeXml(JSON.stringify(metadata))}</metadata>\n  ${icon.markup}\n</svg>\n`;
}

export async function exportIcons() {
  const catalog = await readCatalog();
  if (catalog.length !== 300) throw new Error(`Expected 300 industry icons, found ${catalog.length}`);
  await mkdir(outputDirectory, { recursive: true });
  for (const icon of catalog) {
    if (!/^[A-Za-z0-9]+$/.test(icon.name)) throw new Error(`Unsafe icon ID: ${icon.name}`);
    if (!Array.isArray(icon.keywords) || icon.keywords.length < 3 || icon.keywords.length > 7) {
      throw new Error(`Expected 3–7 keywords for ${icon.name}`);
    }
    await writeFile(path.join(outputDirectory, `${icon.name}.svg`), renderSvg(icon));
  }
  console.log(`Exported ${catalog.length} SVGs to ${outputDirectory}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await exportIcons();
}
