import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { NextGenLeftMenu } from './NextGenLeftMenu';

const meta: Meta<typeof NextGenLeftMenu> = {
  title: 'Design System/Components/NextGenLeftMenu',
  component: NextGenLeftMenu,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Next-generation left navigation menu for Zoho CRM. ' +
          'Dark navy sidebar with app header, top nav, teamspace section, and searchable module list. ' +
          'Supports expandable folder groups. ' +
          'Figma: Chinnaiya-Style-Sheet node 93673-150972.',
      },
    },
  },
  argTypes: {
    appName:             { control: 'text' },
    teamspaceName:       { control: 'text' },
    topNavItems:         { control: false },
    modules:             { control: false },
    activeId:            { control: 'text' },
    onItemClick:         { control: false },
    defaultOpenFolders:  { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof NextGenLeftMenu>;

// ─────────────────────────────────────────────────────────────────────────────
// Wrapper — tracks active item
// ─────────────────────────────────────────────────────────────────────────────

function Shell({ initialActiveId, defaultCollapsed = false }: { initialActiveId?: string; defaultCollapsed?: boolean }) {
  const [activeId, setActiveId] = useState<string | undefined>(initialActiveId);
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <NextGenLeftMenu
        activeId={activeId}
        defaultCollapsed={defaultCollapsed}
        onItemClick={setActiveId}
      />
      <div style={{
        flex: 1,
        background: '#f0f2f7',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--ds-font-family-base, sans-serif)',
        fontSize: 14,
        color: '#616E88',
      }}>
        {activeId ? `Active: ${activeId}` : 'Click a menu item'}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Stories
// ─────────────────────────────────────────────────────────────────────────────

export const TeamspaceAvatarColors: Story = {
  render: () => <NextGenLeftMenu defaultCollapsed teamspaces={[
    { id: 'sales', name: 'Sales Team', color: 'var(--ds-icon-primary-orange)' },
    { id: 'design', name: 'Design Team', color: 'var(--ds-icon-primary-purple)' },
  ]} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const rail = canvas.getByRole('button', { name: 'Sales Team', exact: true });
    await userEvent.hover(rail);
    const flyout = await body.findByRole('region', { name: 'Sales Team modules' });
    await userEvent.click(within(flyout).getByRole('button', { name: 'Switch Teamspace' }));
    const option = await body.findByRole('option', { name: 'Design Team' });
    const expected = getComputedStyle(option.querySelector('.nglm-ts-badge')!).backgroundColor;
    await userEvent.click(option);
    const selectedRail = canvas.getByRole('button', { name: 'Design Team', exact: true });
    await expect(getComputedStyle(selectedRail.querySelector('.nglm-ts-badge')!).backgroundColor).toBe(expected);
    await expect(getComputedStyle(flyout.querySelector('.dropdown-trigger .nglm-ts-badge')!).backgroundColor).toBe(expected);
    await userEvent.click(canvas.getByRole('button', { name: 'Expand sidebar from logo' }));
    const expanded = canvas.getByRole('button', { name: 'Switch Teamspace' });
    await expect(getComputedStyle(expanded.querySelector('.nglm-ts-badge')!).backgroundColor).toBe(expected);
  },
};

export const CollapsedState: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Shell initialActiveId="reports" defaultCollapsed />,
};

export const CollapsedTeamspaceInteractions: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Shell initialActiveId="reports" defaultCollapsed />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.queryByRole('button', { name: 'Expand sidebar', exact: true })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Expand sidebar from logo' })).toBeInTheDocument();
    const trigger = canvas.getByRole('button', { name: 'CRM Teamspace' });
    await userEvent.hover(within(trigger).getByText('CRM Teamspace'));
    await expect(await body.findByRole('tooltip')).toHaveTextContent('CRM Teamspace');
    await userEvent.unhover(within(trigger).getByText('CRM Teamspace'));
    await userEvent.hover(trigger);
    const flyout = await body.findByRole('region', { name: 'CRM Teamspace modules' });
    await userEvent.hover(flyout);
    await expect(flyout).toBeVisible();
    const autofocusSearch = within(flyout).getByRole('textbox', { name: 'Search Teamspace modules' });
    await expect(autofocusSearch).toHaveFocus();
    await userEvent.type(autofocusSearch, 'yhu');
    const emptyState = within(flyout).getByRole('status');
    await expect(emptyState).toHaveTextContent('No Module(s) Found');
    await expect(emptyState.querySelector('img')).toBeVisible();
    await userEvent.click(within(flyout).getByRole('button', { name: 'Clear module search' }));
    await expect(autofocusSearch).toHaveValue('');
    await expect(autofocusSearch).toHaveFocus();
    await expect(within(flyout).queryByRole('status')).not.toBeInTheDocument();
    await expect(flyout.querySelector('.nglm-teamspace-flyout-title')).toBeNull();
    const switcher = within(flyout).getByRole('button', { name: 'Switch Teamspace' });
    await userEvent.click(switcher);
    await userEvent.click(await body.findByRole('option', { name: /Sales Team/ }));
    await expect(switcher).toHaveTextContent('Sales Team');
    await expect(flyout).toBeVisible();
    const flyoutStyle = getComputedStyle(flyout);
    await expect(flyoutStyle.paddingRight).toBe('3px');
    const activity = within(flyout).getByRole('button', { name: 'Activity', exact: true });
    const folderPanel = activity.nextElementSibling as HTMLElement;
    await expect(folderPanel).toHaveAttribute('data-open', 'true');
    await userEvent.click(activity);
    await expect(folderPanel).toHaveAttribute('data-open', 'false');
    await expect(folderPanel).toHaveAttribute('inert');
    await userEvent.click(activity);
    await expect(folderPanel).toHaveAttribute('data-open', 'true');
    await expect(folderPanel).not.toHaveAttribute('inert');
    const moduleList = flyout.querySelector<HTMLElement>('.nglm-module-list')!;
    const listStyle = getComputedStyle(moduleList);
    await expect(listStyle.scrollbarGutter).toBe('stable');
    await expect(parseFloat(listStyle.paddingInlineEnd)).toBeGreaterThanOrEqual(8);
    const firstRow = moduleList.querySelector<HTMLElement>('.nglm-item')!;
    await expect(firstRow.getBoundingClientRect().right).toBeLessThanOrEqual(
      moduleList.getBoundingClientRect().left + moduleList.clientLeft + moduleList.clientWidth - 8,
    );
    await expect(moduleList.scrollHeight).toBeGreaterThan(moduleList.clientHeight);
    const search = within(flyout).getByRole('textbox', { name: 'Search Teamspace modules' });
    await userEvent.type(search, 'meet');
    await userEvent.click(within(flyout).getByRole('button', { name: 'Meetings', exact: true }));
    await expect(canvas.getByText('Active: meetings')).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    await expect(await body.findByRole('textbox', { name: 'Search Teamspace modules' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
  },
};

export const TeamspaceSelection: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Shell />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Switch Teamspace' });
    const triggerLogo = trigger.querySelector('.dropdown-leading-icon')!;
    const triggerText = trigger.querySelector('.dropdown-trigger-value')!;
    await expect(getComputedStyle(trigger).borderTopStyle).toBe('solid');
    await expect(getComputedStyle(trigger).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(triggerLogo).marginRight).toBe('0px');
    await expect(getComputedStyle(triggerText).paddingInlineStart).toBe('0px');
    await expect(triggerLogo.getBoundingClientRect().left).toBeGreaterThan(trigger.getBoundingClientRect().left);
    await userEvent.click(trigger);
    const option = await body.findByRole('option', { name: /Sales Team/ });
    const value = trigger.querySelector('.dropdown-trigger-value')!;
    const chevron = trigger.querySelector('.dropdown-chevron')!;
    const label = option.querySelector('.dropdown-option-label')!;
    const badge = option.querySelector('.nglm-teamspace-option')!;
    const foreground = getComputedStyle(badge).color;
    await expect(getComputedStyle(value).color).toBe(foreground);
    await expect(getComputedStyle(chevron).color).toBe(foreground);
    await expect(getComputedStyle(label).color).not.toBe(foreground);
    const panel = option.closest('.dropdown-panel')!;
    await expect(getComputedStyle(panel).backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(within(panel as HTMLElement).queryByRole('textbox')).not.toBeInTheDocument();
    await expect(panel.querySelector('.nglm-teamspace-selected')).toBeInTheDocument();
    await expect(getComputedStyle(label).fontFamily).toContain('Puvi');
    const badges = panel.querySelectorAll('.nglm-teamspace-option');
    await expect(getComputedStyle(badges[0]).backgroundColor).not.toBe(getComputedStyle(badges[1]).backgroundColor);
    await expect(getComputedStyle(label).color).not.toBe(
      getComputedStyle(option.closest('.dropdown-panel')!).backgroundColor,
    );
    const moduleIds = () => Array.from(canvasElement.querySelectorAll('.nglm-module-list > div > .nglm-module-item, .nglm-module-list > .nglm-folder > div > .nglm-folder-trigger'))
      .map(row => row.querySelector('.nglm-item-label')?.textContent);
    const originalOrder = moduleIds();
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('Sales Team');
    const salesOrder = moduleIds();
    await expect(salesOrder).toHaveLength(originalOrder.length);
    await expect(salesOrder).not.toEqual(originalOrder);
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole('option', { name: /CRM Teamspace/ }));
    await expect(moduleIds()).toEqual(originalOrder);
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole('option', { name: /Sales Team/ }));
    await expect(moduleIds()).toEqual(salesOrder);
  },
};

export const Default: Story = {
  name: 'Default',
  parameters: { controls: { disable: true } },
  render: () => <Shell />,
};

export const WithActiveItem: Story = {
  name: 'Active Item — Contacts',
  parameters: { controls: { disable: true } },
  render: () => <Shell initialActiveId="contacts" />,
};

export const ActiveTopNav: Story = {
  name: 'Active Item — Analytics (top nav)',
  parameters: { controls: { disable: true } },
  render: () => <Shell initialActiveId="analytics" />,
};

export const TeamspaceManagement: Story = {
  render: () => <NextGenLeftMenu canManageTeamspaces onEditTeamspace={() => {}}
    onDeleteTeamspace={() => {}} onCreateTeamspace={() => {}} onManageTeamspaces={() => {}} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Switch Teamspace' });
    const previousOverflow = canvasElement.ownerDocument.body.style.overflowY;
    await userEvent.click(trigger);
    const selected = await body.findByRole('option', { name: /CRM Teamspace/ });
    const panel = selected.closest('.dropdown-panel')!;
    await expect(panel.getBoundingClientRect().width).toBe(270);
    await expect(trigger).toHaveFocus();
    await expect(canvasElement.ownerDocument.body.style.overflowY).toBe(previousOverflow);
    await expect(panel.querySelector('.dropdown-option:last-child')).toHaveStyle({ marginBottom: '0px' });
    await userEvent.hover(selected);
    await expect(body.getByRole('button', { name: 'Edit CRM Teamspace' })).toBeVisible();
    await expect(body.queryByRole('button', { name: 'Delete CRM Teamspace' })).not.toBeInTheDocument();
    const sales = body.getByRole('option', { name: /Sales Team/ });
    await userEvent.hover(sales);
    await userEvent.click(body.getByRole('button', { name: 'Delete Sales Team' }));
    const dialog = await body.findByRole('alertdialog');
    await expect(dialog).toHaveTextContent('Delete Sales Team?');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }));
  },
};

export const EmptyFoldersHidden: Story = {
  args: {
    modules: [
      { id: 'empty', label: 'Empty folder', type: 'folder', children: [] },
      { id: 'missing', label: 'Missing children', type: 'folder' },
      { id: 'activity', label: 'Activity', type: 'folder', children: [
        { id: 'calls', label: 'Calls' },
      ] },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.queryByText('Empty folder')).not.toBeInTheDocument();
    await expect(canvas.queryByText('Missing children')).not.toBeInTheDocument();
    await userEvent.type(canvas.getByPlaceholderText('Search Modules'), 'Activity');
    await expect(canvas.getByText('Calls')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Collapse sidebar' }));
    await userEvent.hover(canvas.getByRole('button', { name: 'CRM Teamspace' }));
    const flyout = await body.findByRole('region', { name: 'CRM Teamspace modules' });
    await expect(within(flyout).getByText('Calls')).toBeVisible();
    await userEvent.clear(within(flyout).getByRole('textbox'));
    await expect(within(flyout).queryByText('Empty folder')).not.toBeInTheDocument();
    await expect(within(flyout).queryByText('Missing children')).not.toBeInTheDocument();
  },
};

export const TeamspaceUnavailable: Story = {
  args: { freeEdition: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Switch Teamspace' })).toBeDisabled();
  },
};
