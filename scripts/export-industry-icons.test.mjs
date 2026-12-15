import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { readCatalog, outputDirectory, renderSvg } from './export-industry-icons.mjs';

test('all 300 industry icons have distinct, bounded searchable keywords', async () => {
  const catalog = await readCatalog();
  assert.equal(catalog.length, 300);
  assert.equal(new Set(catalog.map(icon => icon.name)).size, 300);
  for (const icon of catalog) {
    assert.ok(icon.keywords.length >= 3 && icon.keywords.length <= 7, icon.name);
    assert.equal(new Set(icon.keywords).size, icon.keywords.length, icon.name);
    assert.ok(icon.keywords.includes(icon.label.toLowerCase()), icon.name);
    assert.ok(icon.keywords.includes(icon.category.toLowerCase()), icon.name);
    assert.ok(icon.keywords.every(keyword => typeof keyword === 'string' && keyword.trim()), icon.name);
  }
  assert.ok(catalog.find(icon => icon.name === 'IndustryStethoscope').keywords.includes('auscultation'));
});

test('all SVG exports match the catalog artwork and embedded metadata', async () => {
  const catalog = await readCatalog();
  const filenames = (await readdir(outputDirectory)).filter(name => name.endsWith('.svg'));
  assert.equal(filenames.length, 300);
  for (const icon of catalog) {
    const svg = await readFile(path.join(outputDirectory, `${icon.name}.svg`), 'utf8');
    assert.equal(svg, renderSvg(icon), icon.name);
    assert.ok(svg.includes(icon.markup), icon.name);
    assert.ok(svg.includes('<metadata>'), icon.name);
    assert.ok(svg.includes('stroke="currentColor"'), icon.name);
  }
});
