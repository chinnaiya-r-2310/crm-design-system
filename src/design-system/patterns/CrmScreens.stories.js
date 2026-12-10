import { expect, userEvent, waitFor, within } from 'storybook/test';
import { TlsBanner } from './TlsBanner.stories';
import { DetailPage } from './CrmScreens.page';
import { FieldHistorySection } from './FieldHistoryTracking.stories';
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
  render: () => (
    <DetailPage variant="fieldHistory" showContacts historySection={<FieldHistorySection plainFirstColumn rowLimit={2} />} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByRole('heading', { name: 'HM Watches - $ 2,43,556.00' })).toBeVisible();
    const history = within(canvas.getByRole('region', { name: 'Field History - Stage' }));
    await expect(history.getByRole('columnheader', { name: /Deal Stage.*Moved To/ })).toBeVisible();
    await expect(history.getAllByRole('row')).toHaveLength(3);
    await expect(canvas.getByRole('region', { name: 'Field History - Stage' })).toHaveTextContent('Needs Analysis');
    await expect(history.queryByText('Closed Won', { exact: false })).not.toBeInTheDocument();
    const contacts = within(canvas.getByRole('region', { name: 'Contacts', exact: true }));
    await expect(contacts.getAllByRole('row')).toHaveLength(6);
    await expect(contacts.getByRole('columnheader', { name: 'Email' })).toBeVisible();
    await userEvent.click(contacts.getByRole('button', { name: 'Manage Contacts columns' }));
    const contactColumns = await page.findByRole('dialog', { name: 'Manage Contacts columns' });
    const manageContactsButton = contacts.getByRole('button', { name: 'Manage Contacts columns' });
    await expect(manageContactsButton).toHaveAttribute('aria-expanded', 'true');
    await userEvent.unhover(manageContactsButton);
    await expect(getComputedStyle(manageContactsButton).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    const expectInsideViewport = panel => {
      const rect = panel.getBoundingClientRect();
      const view = canvasElement.ownerDocument.defaultView;
      expect(rect.left).toBeGreaterThanOrEqual(8);
      expect(rect.top).toBeGreaterThanOrEqual(8);
      expect(rect.right).toBeLessThanOrEqual(view.innerWidth - 8);
      expect(rect.bottom).toBeLessThanOrEqual(view.innerHeight - 8);
    };
    await waitFor(() => expectInsideViewport(contactColumns));
    const expectTriggerUncovered = (panel, trigger) => {
      const panelRect = panel.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      expect(panelRect.bottom <= triggerRect.top || panelRect.top >= triggerRect.bottom).toBe(true);
      const separator = panel.querySelector('.mc-apply-layouts');
      const tokenColor = canvasElement.ownerDocument.createElement('span');
      tokenColor.style.color = 'var(--ds-border-lightest)';
      panel.appendChild(tokenColor);
      expect(getComputedStyle(separator).borderTopColor).toBe(getComputedStyle(tokenColor).color);
      tokenColor.remove();
    };
    await userEvent.click(within(contactColumns).getByRole('searchbox'));
    await expect(within(contactColumns).getByRole('searchbox')).toHaveFocus();
    await waitFor(() => expectTriggerUncovered(contactColumns, manageContactsButton));
    await expect(within(contactColumns).getAllByRole('checkbox').length).toBeGreaterThan(10);
    await expect(within(contactColumns).getByRole('checkbox', { name: 'Account Name', exact: true })).not.toBeChecked();
    await userEvent.type(within(contactColumns).getByRole('searchbox'), 'Account Name');
    await userEvent.click(within(contactColumns).getByRole('checkbox', { name: 'Account Name', exact: true }));
    await userEvent.click(within(contactColumns).getByRole('button', { name: 'Clear search' }));
    await userEvent.click(within(contactColumns).getByRole('checkbox', { name: 'Phone', exact: true }));
    await userEvent.click(within(contactColumns).getByRole('button', { name: 'Done', exact: true }));
    await waitFor(() => expect(contactColumns).not.toBeInTheDocument());
    await expect(contacts.queryByRole('columnheader', { name: 'Phone' })).not.toBeInTheDocument();
    await expect(manageContactsButton).toHaveAttribute('aria-expanded', 'false');
    await expect(getComputedStyle(manageContactsButton).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(contacts.getByRole('columnheader', { name: 'Account Name' })).toBeVisible();
    await expect(contacts.getAllByRole('cell', { name: 'HM Watches', exact: true })).toHaveLength(5);
    await userEvent.click(contacts.getByRole('button', { name: 'Expand Contacts' }));
    const expandedContacts = await page.findByRole('dialog', { name: 'Contacts', exact: true });
    await expect(within(expandedContacts).getAllByRole('row')).toHaveLength(6);
    await expect(within(expandedContacts).queryByRole('columnheader', { name: 'Phone' })).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(expandedContacts).not.toBeInTheDocument());
    await expect(canvas.queryByRole('button', { name: 'Try New UI' })).not.toBeInTheDocument();
    await expect(canvasElement.querySelector('.crm-screens__transition')).toBeNull();

    await userEvent.click(history.getByRole('button', { name: 'Manage Column', exact: true }));
    const columns = await page.findByRole('dialog', { name: 'Manage columns' });
    await expect(columns).toBeVisible();
    await waitFor(() => expectInsideViewport(columns));
    await userEvent.click(within(columns).getByRole('searchbox'));
    await expect(within(columns).getByRole('searchbox')).toHaveFocus();
    await waitFor(() => expectTriggerUncovered(columns, history.getByRole('button', { name: 'Manage Column', exact: true })));
    await userEvent.click(within(columns).getByRole('button', { name: 'Cancel', exact: true }));
    await waitFor(() => expect(columns).not.toBeInTheDocument());

    await userEvent.click(history.getByRole('button', { name: 'Expand Field History' }));
    const expanded = await page.findByRole('dialog', { name: 'Field History - Stage' });
    await expect(within(expanded).getByRole('button', { name: 'Filter', exact: true })).toBeVisible();
    await expect(within(expanded).getByRole('button', { name: 'Sort', exact: true })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(expanded).not.toBeInTheDocument());
  },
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
