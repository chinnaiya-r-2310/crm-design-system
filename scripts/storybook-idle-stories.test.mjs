import assert from 'node:assert/strict';
import test from 'node:test';
import { idleStoriesPlugin } from '../storybook-idle-stories-plugin.js';

const filename = '/src/Example.stories.js';
function transform(source, mode = 'development') {
  const plugin = idleStoriesPlugin();
  plugin.configResolved({ mode });
  return plugin.transform(source, filename);
}

for (const mode of ['development', 'production']) {
  test(`${mode}: suppresses story, inherited, and assigned play functions`, async () => {
    const result = transform(`
      const meta = { title: 'Example', play: () => { throw Error('meta played'); }, };
      export default meta;
      export const First = { render: () => 'idle', play: () => { throw Error('played'); } };
      export const Inherited = { ...First };
      export const Assigned = () => 'function story';
      Assigned.play = () => { throw Error('assigned played'); };
    `, mode);
    const module = await import(`data:text/javascript,${encodeURIComponent(result.code)}`);
    assert.equal(module.default.play, undefined);
    for (const name of ['First', 'Inherited', 'Assigned']) assert.equal(module[name].play, undefined);
    assert.equal(module.First.render(), 'idle');
    assert.equal(module.Assigned(), 'function story');
  });
}

test('preserves all interaction tests in test mode', () => {
  assert.equal(transform('export default {}; export const A = { play() {} };', 'test'), null);
});

test('handles inline metadata without a trailing comma', async () => {
  const result = transform("export default { title: 'Inline', play() {} }; export const A = {};");
  const module = await import(`data:text/javascript,${encodeURIComponent(result.code)}`);
  assert.equal(module.default.play, undefined);
  assert.equal(module.A.play, undefined);
});

test('ignores non-story modules and dependencies', () => {
  const plugin = idleStoriesPlugin();
  assert.equal(plugin.transform('not a story', '/src/Component.tsx'), null);
  assert.equal(plugin.transform('not a story', '/node_modules/Example.stories.tsx'), null);
});

test('handles TypeScript stories and mount-controlled tests without altering render', () => {
  const result = transform(`export default { title: 'Typed' } satisfies Meta;
    export const Mounted: Story = { render: () => 'initial', play: async ({ mount }) => { await mount(); } };`);
  assert.match(result.code, /Mounted\.play = undefined/);
  assert.match(result.code, /render: \(\) => 'initial'/);
});
