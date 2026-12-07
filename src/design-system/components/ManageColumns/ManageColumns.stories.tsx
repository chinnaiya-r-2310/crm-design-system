import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ManageColumns } from './ManageColumns';
import { getModuleFields } from '../../data/crm-sample-data';
import { expect, userEvent, within } from 'storybook/test';

// Field lists come from the shared CRM sample data, not hand-typed copies.
const toColumns = (moduleKey: string, module: string, scope: string) =>
  getModuleFields(moduleKey).map(field => ({ key: field.key, label: field.label, scope, module }));

const LEAD_FIELDS = toColumns('Leads', 'Leads', 'lead');
const QUOTE_FIELDS = [
  ...toColumns('Quotes', 'Quotes', 'quote'),
  ...toColumns('Products', 'Products', 'quote'),
];

const ALL_FIELDS = [...LEAD_FIELDS, ...QUOTE_FIELDS];
const SELECTED = ['Last_Name', 'First_Name', 'Annual_Revenue', 'Lead_Status', 'Lead_Source', 'Discount', 'Unit_Price'];

const meta: Meta<typeof ManageColumns> = {
  title: 'Design System/Components/Manage Columns',
  component: ManageColumns,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Choose and order the columns shown in a list or report. Variants: popover (search, Cancel/Done), ' +
          'reorder (drag handles), withTitle (scope dropdown, selected count, module groups) and page ' +
          '(no footer, open-in-page icon).',
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['modal', 'reorder', 'withTitle', 'page'] },
    title: { control: 'text' },
  },
  args: {
    variant: 'modal',
    title: 'Manage Columns',
  },
  render: args => <ManageColumnsDemo {...args} />,
};

export default meta;
type Story = StoryObj<typeof meta>;

function ManageColumnsDemo({ variant, title }: { variant: 'modal' | 'reorder' | 'withTitle' | 'page'; title: string }) {
  const [selected, setSelected] = useState(SELECTED);
  const fields = variant === 'withTitle' ? ALL_FIELDS : LEAD_FIELDS;
  return (
    <ManageColumns
      variant={variant}
      title={title}
      fields={fields}
      selected={selected}
      onChange={setSelected}
      saveLabel={variant === 'modal' ? 'Done' : 'Save'}
      onSave={() => {}}
      onCancel={() => {}}
      onOpenPage={() => {}}
    />
  );
}

export const Popover: Story = {
  args: { variant: 'modal' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('heading')).not.toBeInTheDocument();
    await expect(canvas.getByRole('searchbox')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Done' })).toBeVisible();
    const popover = canvasElement.querySelector('.mc--modal')!;
    await expect(getComputedStyle(popover).boxShadow).not.toBe('none');
    const row = canvasElement.querySelector('.mc-selected .dragger-item')!;
    const grip = row.querySelector('.dragger-grip')!;
    await expect(getComputedStyle(grip).opacity).toBe('0');
    await userEvent.tab();
    await userEvent.tab();
    await expect(row).toContainElement(document.activeElement as HTMLElement);
    await expect(getComputedStyle(grip).opacity).toBe('1');
    const applyToLayouts = canvas.getByRole('checkbox', { name: 'Apply changes to all layouts in this module' });
    await expect(applyToLayouts).toBeChecked();
    const footerOption = canvasElement.querySelector('.mc-apply-layouts')!;
    const footerLabel = footerOption.querySelector('.checkbox-label-text')!;
    await expect(getComputedStyle(footerLabel).whiteSpace).toBe('nowrap');
    const panelBounds = popover.getBoundingClientRect();
    const separatorBounds = footerOption.getBoundingClientRect();
    await expect(Math.abs(separatorBounds.left - panelBounds.left - 1)).toBeLessThan(1);
    await expect(Math.abs(panelBounds.right - separatorBounds.right - 1)).toBeLessThan(1);
    await expect(footerLabel.getBoundingClientRect().right).toBeLessThan(panelBounds.right);
    await userEvent.click(applyToLayouts);
    await expect(applyToLayouts).not.toBeChecked();
    await userEvent.click(applyToLayouts);
    await expect(applyToLayouts).toBeChecked();
    const checkboxes = within(canvasElement.querySelector('.mc-list') as HTMLElement).getAllByRole('checkbox');
    const firstLeft = checkboxes[0].closest('.checkbox-root')!.getBoundingClientRect().left;
    for (const checkbox of checkboxes) {
      const left = checkbox.closest('.checkbox-root')!.getBoundingClientRect().left;
      await expect(Math.abs(left - firstLeft)).toBeLessThan(1);
    }
  },
};
export const FieldReorder: Story = { args: { variant: 'reorder' } };
export const WithTitle: Story = { args: { variant: 'withTitle' } };
export const Page: Story = { args: { variant: 'page' } };
