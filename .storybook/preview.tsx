import type { Preview } from '@storybook/react-vite'
import '../src/design-system/foundations/design-tokens.css'
import '../src/design-system/foundations/interaction.css'
import { crmThemes, crmModes } from '../src/design-system/foundations/reference-theme'
import { ReferenceThemePreview } from './ReferenceThemePreview'

const preview: Preview = {
  initialGlobals: { crmTheme: 'default', crmMode: 'default' },
  globalTypes: {
    crmTheme: { description: 'CRM reference theme', toolbar: { title: 'CRM Theme', icon: 'paintbrush', dynamicTitle: true, items: crmThemes.map(theme => ({ value: theme.id, title: theme.name })) } },
    crmMode: { description: 'CRM reference mode', toolbar: { title: 'CRM Mode', icon: 'circlehollow', dynamicTitle: true, items: crmModes.map(mode => ({ value: mode, title: mode })) } },
  },
  decorators: [(Story, context) => <ReferenceThemePreview theme={context.globals.crmTheme || 'default'} mode={context.globals.crmMode || 'default'}><Story /></ReferenceThemePreview>],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    // Work Items: newest first. When creating a work item, prepend its exact
    // title (without "Work Items/") to the list below; preserve existing order.
    options: {
      storySort: {
        includeNames: true,
        order: [
          'Design System',
          [
            'Components',
            [
              '*',
              [
                'Overview — All Buttons',
                'All Variants',
                'All States',
                'All Styles',
                'All variations',
                'All with title',
                '*',
              ],
            ],
            '*',
          ],
          'Work Items',
          [
            'AI field Success alert',
            'Template Preview',
            'Sort values for all layouts',
            'Related List Views',
            'Field History Tracking',
            'Joined Reports - Revamp',
            'Cross-module Reports',
            'SB Connections',
            'Dashboard Export',
            'Portal UI',
            'crm-homepage',
            'Record Authentication',
            'Send Dashboard Scheduler',
            'Audit Log Duration',
            'Usage Limit Notification',
          ],
        ],
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;