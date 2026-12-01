import { expect, within } from 'storybook/test';
import { TlsBanner } from './TlsBanner.stories';
import { DetailPage } from './CrmScreens.page';
import { LayoutEditorPage } from './CrmScreens.layoutEditor';

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Design System/Patterns/CRM Screens',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'CRM record screens built from existing components. The Detail Page variant shows a ' +
          'record header with actions, a related list, and related-record cards. The Layout Editor ' +
          'variant shows Setup › Modules › Leads › Layouts › Standard with the field palette and ' +
          'Create / Quick Create / Detail View canvases. The Homepage variant reuses the TLS Banner ' +
          'work item’s homepage content without the banner.',
      },
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Stories
// ─────────────────────────────────────────────────────────────────────────────

export const HomepageVariant = {
  name: 'Homepage',
  render: () => <TlsBanner showBanner={false} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Welcome Particia Boyle' })).toBeVisible();
    await expect(canvas.getByRole('region', { name: 'My open activities' })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.getByRole('region', { name: 'My next 7 days and overdue tasks' })).toHaveTextContent('Product Demo');
    await expect(canvas.getByRole('region', { name: 'My meetings today' })).toHaveTextContent('No Meetings found.');
    await expect(canvas.getByRole('region', { name: "My today's appointments" })).toHaveTextContent('No Appointments found.');
    await expect(canvas.queryByRole('button', { name: 'Close banner' })).not.toBeInTheDocument();
    await expect(canvas.queryByText(/Zoho CRM is ending support/)).not.toBeInTheDocument();
  },
};

export const DetailPageVariant = {
  name: 'Detail Page',
  render: () => <DetailPage />,
};

export const LayoutEditorVariant = {
  name: 'Layout Editor',
  args: {
    initialView: 'create',
  },
  argTypes: {
    initialView: {
      control: 'inline-radio',
      options: ['create', 'quickCreate', 'detailView'],
      description: 'Canvas tab shown first.',
    },
  },
  render: args => <LayoutEditorPage {...args} />,
};
