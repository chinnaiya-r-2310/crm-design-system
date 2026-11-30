import { loadCsf } from 'storybook/internal/csf-tools';

// Normal previews are interactive demos, not automatic test runs. Apply this to
// every story module (including future ones), without changing the test runner.
export function idleStoriesPlugin() {
  let testing = false;

  return {
    name: 'storybook-idle-stories',
    enforce: 'pre',
    configResolved(config) {
      testing = config.mode === 'test';
    },
    transform(code, id) {
      const filename = id.split('?')[0];
      if (testing || filename.includes('/node_modules/') ||
          !/\.stories\.[cm]?[jt]sx?$/.test(filename)) return null;

      const csf = loadCsf(code, { fileName: filename, makeTitle: title => title }).parse();
      const stories = Object.keys(csf._storyExports);
      if (!stories.length) return null;

      // Override after all declarations, including inherited/meta play functions
      // and CSF2 assignments. Removing play also restores normal auto-mounting
      // for stories whose tests destructure mount(). No render code is changed.
      const overrides = stories.map(name => `${name}.play = undefined;`).join('\n');
      let source = code;
      if (csf._metaNode) {
        const properties = csf._metaNode.properties;
        const lastProperty = properties.at(-1);
        const end = lastProperty?.end ?? csf._metaNode.start + 1;
        source = source.slice(0, end) + (lastProperty ? ',' : '') +
          ' play: undefined ' + source.slice(end);
      }
      return { code: `${source}\n${overrides}\n`, map: null };
    },
  };
}
