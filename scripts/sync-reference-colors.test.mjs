import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createSnapshot, parseColor, syncReferenceColors } from './sync-reference-colors.mjs';

const root = new URL('../', import.meta.url);
const read = async path => JSON.parse(await fs.readFile(new URL(path, root), 'utf8'));

test('generated colors and compatibility tokens are reproducible', async () => {
  await syncReferenceColors({ check: true });
});

test('every documented component state has its exact reference variable', async () => {
  const snapshot = await read('src/design-system/foundations/tokens/reference-colors.json');
  for (const component of snapshot.components) {
    for (const variant of component.variants) {
      for (const state of Object.values(variant.tokens)) {
        for (const token of Object.values(state)) {
          assert.ok(snapshot.variables[token.name], token.name);
          assert.equal(snapshot.variables[token.name].value, token.value, token.name);
        }
      }
    }
  }
});

test('mapped JSON tokens equal the canonical reference, including alpha', async () => {
  const tokens = await read('src/design-system/foundations/tokens/color.json');
  const mapping = await read('src/design-system/foundations/tokens/reference-color-mapping.json');
  const snapshot = await read('src/design-system/foundations/tokens/reference-colors.json');
  for (const [path, name] of Object.entries(mapping)) {
    const token = path.split('.').reduce((node, key) => node[key], tokens);
    assert.deepEqual(token.$value, parseColor(snapshot.variables[name].value), path);
    assert.equal(token.$extensions['crm.referenceVariable'], name);
  }
});

test('legacy aliases resolve without missing targets or cycles', async () => {
  const tokens = await read('src/design-system/foundations/tokens/color.json');
  function resolve(node, seen = new Set()) {
    if (typeof node.$value !== 'string') return node.$value;
    const path = node.$value.slice(1, -1);
    assert.ok(!seen.has(path), `Cycle at ${path}`);
    const target = path.split('.').reduce((value, key) => value?.[key], tokens);
    assert.ok(target?.$type, `Missing ${path}`);
    return resolve(target, new Set([...seen, path]));
  }
  function walk(node) {
    if (node.$type === 'color') { assert.ok(resolve(node)); return; }
    for (const [key, value] of Object.entries(node)) if (!key.startsWith('$') && value && typeof value === 'object') walk(value);
  }
  walk(tokens);
});

test('theme values win; dark/RTL upstream overrides are not imported as default', () => {
  const item = (value, extra = {}) => ({ name: '--sample', value, raw: value, isColor: true, ...extra });
  const snapshot = createSnapshot({
    generatedAt: 'test', source: {},
    componentColors: [{ name: 'Theme', items: [item('#123456')] }], appColors: [],
    componentVariables: [{ name: 'Default', groups: [{ items: [item('#ffffff'), { ...item('#000000', { scope: 'Dark theme' }), name: '--darkOnly' }] }] }],
    figmaMapping: { groups: [] }, componentCatalog: { cards: [] },
  });
  assert.equal(snapshot.variables['--sample'].value, '#123456');
  assert.equal(snapshot.variables['--darkOnly'], undefined);
});

test('malformed source CSS is reported rather than breaking generated styles', () => {
  const snapshot = createSnapshot({
    generatedAt: 'test', source: {},
    componentColors: [{ name: 'Step', items: [{ name: '--broken', value: '#F9C6A1)', raw: '#F9C6A1)', isColor: true }] }],
    appColors: [], componentVariables: [], figmaMapping: { groups: [] }, componentCatalog: { cards: [] },
  });
  assert.equal(snapshot.variables['--broken'], undefined);
  assert.equal(snapshot.excluded[0].name, '--broken');
});

test('solid colors preserve short hex, transparency and alpha', () => {
  assert.equal(parseColor('#fff').hex, '#FFFFFF');
  assert.equal(parseColor('rgba(76, 94, 253, 0.5)').alpha, 0.5);
  assert.equal(parseColor('#00000000').alpha, 0);
  assert.throws(() => parseColor('linear-gradient(red, blue)'));
});
