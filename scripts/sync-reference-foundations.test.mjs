import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { generateFoundations, expandFamily, syncFoundations, validValue } from './sync-reference-foundations.mjs';
const root = new URL('../', import.meta.url);
const data = JSON.parse(await fs.readFile(new URL('src/design-system/foundations/tokens/reference-foundations.json', root)));
const colors = JSON.parse(await fs.readFile(new URL('src/design-system/foundations/tokens/reference-colors.json', root)));
const generated = generateFoundations(data, colors.variables);

test('checked-in foundation outputs are reproducible', async () => { await syncFoundations({ check: true }); });
test('preserves all theme ids and modes in independent root scopes', () => {
  assert.equal(data.themes.themes.length, 13);
  for (const theme of data.themes.themes) for (const mode of data.themes.modes) assert.ok(generated.css.includes(`:root[data-theme="${theme.id}"][data-mode="${mode}"]`));
  assert.ok(!generated.css.includes('undefined'));
  assert.ok(generated.issues.missingThemeValues.length > 0);
});
test('does not replace canonical colors or flatten scoped variables', () => {
  for (const name of Object.keys(generated.variables)) assert.equal(colors.variables[name], undefined, name);
  const rootBlock = generated.css.match(/:root \{([^}]+)\}/)[1];
  assert.ok(!rootBlock.includes('--lyte-jsonvr-key-text-color: #CCA6FF'));
  assert.ok(generated.css.includes(':root[data-mode="dark"]'));
});
test('utilities preserve names and are opt-in, including full numeric families', () => {
  assert.ok(generated.utilities.includes(':where([data-crm-utilities]) .mL40'));
  assert.ok(generated.utilities.includes(':where([data-crm-utilities]) .br_border1'));
  assert.ok(generated.utilities.includes('var(--br_c0c6cc)'));
  assert.ok(!generated.utilities.includes('url('));
});
test('generated utility variable references resolve to known source values', () => {
  const known = new Set([...Object.keys(generated.variables), ...Object.keys(colors.variables)]);
  for (const [, name] of generated.utilities.matchAll(/var\((--[\w-]+)/g)) assert.ok(known.has(name), name);
  assert.ok(generated.utilities.includes('border: 1px solid #fff'));
});

test('numeric families preserve endpoints and rem units', () => {
  const family = data.typography.fontSizeFamilies[0];
  const rules = expandFamily(family);
  assert.equal(rules.length, family.count);
  assert.equal(rules.at(-1).declarations[0].value, family.last.value);
});
test('rejects malformed, external and unresolved LESS declarations', () => {
  for (const value of ['#F9C6A1)', 'red; color: blue', '@missing', 'url(/missing.svg)', null]) assert.equal(validValue(value), false);
  assert.equal(validValue('rgba(0, 0, 0, .2)'), true);
});
test('typography aliases preserve names and approved line heights', async () => {
  const tokens = JSON.parse(await fs.readFile(new URL('src/design-system/foundations/tokens/typography.json', root)));
  assert.equal(tokens.fontSize.base.$extensions['crm.referenceVariable'], '--crm-base-font-size');
  assert.equal(tokens.lineHeight.h2.$value, 22);
  assert.equal(tokens.lineHeight.xs.$value, 13);
});
