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
    const trigger = canvas.getByRole('button', { name: 'CRM Teamspace' });
    await userEvent.hover(trigger);
    const flyout = await body.findByRole('region', { name: 'CRM Teamspace modules' });
    await userEvent.hover(flyout);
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
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('Sales Team');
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
