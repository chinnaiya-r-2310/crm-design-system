import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, userEvent, within, waitFor } from 'storybook/test';
import { DetailPage } from './CrmScreens.page';
import { Modal } from '../components/Modal/Modal';
import { Tabs } from '../components/Tabs/Tabs';
import { Input } from '../components/Input/Input';
import { FormTable } from '../components/FormTable/FormTable';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { Button } from '../components/Button/Button';
import { Icon } from '../components/Icon/Icon';
import { Tooltip } from '../components/Tooltip/Tooltip';
import './RelatedListViews.css';

type Activity = 'tasks' | 'meetings' | 'calls';
type View = { id: string; activity: Activity; name: string; layouts: string; modified: string; owner: string; photo: string };
type ViewAction = { kind: 'create' | 'edit' | 'clone' | 'delete'; view?: View };
const views: View[] = [
  { id: 'all-tasks', activity: 'tasks', name: 'All Closed Tasks', layouts: 'Standard', modified: '', owner: 'System', photo: '' },
  { id: 'delivery-tasks', activity: 'tasks', name: 'Completed Delivery Follow-ups', layouts: 'Standard, Enterprise Sales', modified: 'Dec 7, 2026', owner: 'Ananya Sharma', photo: 'user_02.jpg' },
  { id: 'customs-tasks', activity: 'tasks', name: 'Closed Customs Documentation', layouts: 'Inside Sales, Channel Sales, Strategic Accounts', modified: 'Dec 6, 2026', owner: 'Patricia Lewis', photo: 'user_03.jpg' },
  { id: 'all-meetings', activity: 'meetings', name: 'All Closed Meetings', layouts: 'Standard', modified: '', owner: 'System', photo: '' },
  { id: 'carrier-meetings', activity: 'meetings', name: 'Completed Carrier Reviews', layouts: 'Standard, Strategic Accounts', modified: 'Dec 7, 2026', owner: 'Ananya Sharma', photo: 'user_02.jpg' },
  { id: 'all-calls', activity: 'calls', name: 'All Closed Calls', layouts: 'Standard', modified: '', owner: 'System', photo: '' },
  { id: 'consignee-calls', activity: 'calls', name: 'Completed Consignee Calls', layouts: 'Inside Sales, Enterprise Sales', modified: 'Dec 5, 2026', owner: 'Patricia Lewis', photo: 'user_03.jpg' },
];
const tabs = [
  { id: 'tasks', label: <><Icon name="CrmTaskssm" />Tasks</> },
  { id: 'meetings', label: <><Icon name="CrmCalendarEvent" />Meetings</> },
  { id: 'calls', label: <><Icon name="CrmCallssm" />Calls</> },
];

const meta = {
  title: 'Work Items/Related List Views',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Manage closed-activity views in a right-side panel over the CRM detail page. Create, edit, and clone are visual entry points only. Delete uses local demo state.' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const ManageViews: Story = {
  render: function ManageViewsStory() {
    const [open, setOpen] = useState(true);
    const [activity, setActivity] = useState<Activity>('tasks');
    const [query, setQuery] = useState('');
    const [items, setItems] = useState(views);
    const [action, setAction] = useState<ViewAction | null>(null);
    const [announcement, setAnnouncement] = useState('');
    const reorder = (sourceId: string, targetId: string) => {
      const source = items.find(item => item.id === sourceId);
      const target = items.find(item => item.id === targetId);
      if (!source || !target || source.activity !== target.activity || sourceId === targetId) return;
      const ordered = items.filter(item => item.activity === source.activity);
      const from = ordered.findIndex(item => item.id === sourceId);
      const to = ordered.findIndex(item => item.id === targetId);
      ordered.splice(to, 0, ordered.splice(from, 1)[0]);
      let index = 0;
      setItems(current => current.map(item => item.activity === source.activity ? ordered[index++] : item));
      setAnnouncement(`${source.name} moved to position ${to + 1}`);
    };
    const shown = items.filter(item => item.activity === activity && item.name.toLowerCase().includes(query.trim().toLowerCase()));
    const beginAction = (kind: ViewAction['kind'], view?: View) => {
      if (kind === 'delete') setAction({ kind, view });
    };
    const save = () => {
      if (!action) return;
      setItems(current => current.filter(item => item.id !== action.view?.id));
      setAction(null);
    };
    return <>
      <DetailPage />
      <div className="related-views__launcher"><Button variant="default" onClick={() => setOpen(true)}>Manage Views</Button></div>
      <Modal isOpen={open} title="Manage Views - Closed Activities" titleAs="h1" className="related-views" width="min(1120px, calc(100vw - 48px))" showFooter={false} showClose closeLabel="Close Manage Views" closeOnEscape={false} onClose={() => {}}>
        <Tabs tabs={tabs} activeTab={activity} variant="primary" onChange={(value: Activity) => { setActivity(value); setQuery(''); }} />
        <section className="related-views__listing" aria-label={`${activity} views`}>
          <div className="related-views__toolbar">
            <div className="related-views__search"><Input variant="search" aria-label="Search views" placeholder="Search" value={query} width="100%" onClear={() => setQuery('')} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} /></div>
            <Button variant="outline-blue" onClick={() => beginAction('create')}>Create View</Button>
          </div>
          <div className="related-views__table">
            <span className="related-views__announcement" role="status">{announcement}</span>
            <FormTable ariaLabel={`${activity} views`} rows={shown}
              headers={['View Name', 'Used Layouts', 'Created By', 'Last Modified']}
              canReorder={shown.length > 1} onMove={reorder}
              renderGrip={(row: View) => <button type="button" className="related-views__grip" disabled={shown.length < 2}
                aria-label={`Reorder ${row.name}`} title="Drag to reorder, or use Arrow Up and Arrow Down"
                onKeyDown={event => {
                  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                  event.preventDefault();
                  const index = shown.findIndex(item => item.id === row.id);
                  const target = shown[index + (event.key === 'ArrowUp' ? -1 : 1)];
                  if (target) reorder(row.id, target.id);
                }}><Icon name="CrmMaskDrag" size={12} /></button>}
              renderCells={(row: View) => [
              { key: 'name', render: (value: string, row: View) => <div className="related-views__name">
                <Dropdown width="auto" triggerIcon={<Icon name="More" />} triggerAriaLabel={`More options for ${row.name}`} showSelectionIndicator={false} options={[{ value: 'edit', label: 'Edit' }, { value: 'clone', label: 'Clone' }, { value: 'delete', label: 'Delete' }]} panelClassName="related-views__row-menu" panelStyle={{ width: 'max-content', minWidth: 140 }} onChange={(kind: ViewAction['kind']) => beginAction(kind, row)} />
                <span>{value}</span>
              </div> },
              { key: 'layouts', label: 'Used Layouts', width: 375, render: (value: string) => {
                const layouts = value.split(',').map(layout => layout.trim()).filter(Boolean);
                const visibleLayouts = layouts.slice(0, 2).join(', ');
                const remaining = layouts.slice(2);
                return <span className="related-views__layouts">
                  <span className="related-views__layout-label" title={visibleLayouts}>{visibleLayouts || '-'}</span>
                  {remaining.length > 0 && <span className="related-views__layouts-more"> and <Tooltip variant="white" placement="top" followCursor
                    content={<span className="related-views__layout-list">{remaining.map(layout => <span key={layout}>{layout}</span>)}</span>}>
                    <button type="button" className="related-views__layouts-trigger" aria-label={`Show ${remaining.length} more layouts: ${remaining.join(', ')}`}>{remaining.length} more</button>
                  </Tooltip></span>}
                </span>;
              } },
              { key: 'owner', label: 'Created By', width: 165, render: (_value: string, row: View) => row.owner === 'System' ? '-' : <Tooltip variant="white" placement="top" followCursor content={<span><strong>Created By</strong><br />{row.owner} on Dec 1, 2026 at 9:00 AM</span>}>
                <span className="related-views__creator" tabIndex={0} aria-label={`Created by ${row.owner}, Dec 1, 2026 at 9:00 AM`}><img src={`${import.meta.env.BASE_URL}images/avatars/${row.photo}`} alt="" />Dec 1, 2026</span>
              </Tooltip> },
              { key: 'modified', label: 'Last Modified', width: 165, render: (value: string, row: View) => <Tooltip variant="white" placement="top" followCursor content={<span><strong>Last Modified</strong><br />{row.owner} on {value || 'Dec 1, 2026'} at 10:30 AM</span>}>
                <span className="related-views__creator" tabIndex={0} aria-label={`Last modified by ${row.owner}, ${value || 'Dec 1, 2026'} at 10:30 AM`}><img src={`${import.meta.env.BASE_URL}images/avatars/${row.photo || 'user_01.jpg'}`} alt="" />{value || 'Dec 1, 2026'}</span>
              </Tooltip> },
            ].map(column => column.render(row[column.key as keyof View], row))} />
            {shown.length === 0 && <div className="related-views__empty">No views found</div>}
          </div>
        </section>
      </Modal>
      <Modal type="alert" variant="error" isOpen={Boolean(action)} title="Delete View" description={`Delete “${action?.view?.name ?? ''}”? This removes the view from this local demo.`} width="min(480px, calc(100vw - 32px))" showClose onClose={() => setAction(null)} onSave={save} confirmLabel="Delete" />
    </>;
  },
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    const dialog = await page.findByRole('dialog', { name: 'Manage Views - Closed Activities' });
    const panel = within(dialog);
    await expect(panel.getByRole('heading', { level: 1, name: 'Manage Views - Closed Activities' })).toBeInTheDocument();
    await waitFor(() => expect(panel.getByText('All Closed Tasks')).toBeVisible());
    await expect(panel.queryByText('All Status')).not.toBeInTheDocument();
    await expect(panel.queryByRole('switch')).not.toBeInTheDocument();
    await expect(panel.getByRole('columnheader', { name: 'Created By' })).toBeVisible();
    await expect(panel.getByRole('button', { name: 'Create View' })).toHaveAttribute('data-variant', 'outline-blue');
    // Match the 40px header and data rows in Usage Limit's Add External Apps table.
    const rowHeight = Number.parseFloat(getComputedStyle(dialog).getPropertyValue('--ds-line-height-base')) * 2;
    for (const row of dialog.querySelectorAll('.related-views__table tr')) {
      await expect(row.getBoundingClientRect().height).toBe(rowHeight);
    }
    const order = () => Array.from(dialog.querySelectorAll('tbody tr')).map(row => row.querySelector('.related-views__name > span')?.textContent);
    const grip = panel.getByRole('button', { name: 'Reorder Closed Customs Documentation' });
    const dragToRow = async (targetName: string, before: boolean) => {
      const start = grip.getBoundingClientRect();
      const target = panel.getByText(targetName, { exact: true }).closest('tr')!;
      const targetTop = target.closest('table')!.getBoundingClientRect().top + target.offsetTop;
      await fireEvent.pointerDown(grip, { button: 0, clientX: start.x + start.width / 2, clientY: start.y + start.height / 2 });
      await fireEvent.pointerMove(window, { clientX: start.x + start.width / 2, clientY: before ? targetTop - 8 : targetTop + target.offsetHeight + 8 });
      await expect(canvasElement.ownerDocument.querySelector('.ft-drag-ghost')).toBeInTheDocument();
      await fireEvent.pointerUp(window);
      await waitFor(() => expect(canvasElement.ownerDocument.querySelector('.ft-drag-ghost')).not.toBeInTheDocument());
    };
    await dragToRow('All Closed Tasks', true);
    await expect(order()).toEqual(['Closed Customs Documentation', 'All Closed Tasks', 'Completed Delivery Follow-ups']);
    await dragToRow('Completed Delivery Follow-ups', false);
    await expect(order()).toEqual(['All Closed Tasks', 'Completed Delivery Follow-ups', 'Closed Customs Documentation']);
    grip.focus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(order()).toEqual(['All Closed Tasks', 'Closed Customs Documentation', 'Completed Delivery Follow-ups']);
    await expect(grip).toHaveFocus();
    await userEvent.click(panel.getByRole('tab', { name: 'Meetings' }));
    await userEvent.click(panel.getByRole('tab', { name: 'Tasks' }));
    await expect(order()).toEqual(['All Closed Tasks', 'Closed Customs Documentation', 'Completed Delivery Follow-ups']);
    panel.getByRole('button', { name: 'Reorder Closed Customs Documentation' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(order()).toEqual(['All Closed Tasks', 'Completed Delivery Follow-ups', 'Closed Customs Documentation']);
    const creator = panel.getByLabelText('Created by Ananya Sharma, Dec 1, 2026 at 9:00 AM');
    const deliveryRow = panel.getByText('Completed Delivery Follow-ups').closest('tr')!;
    await expect(within(deliveryRow).getByText('Standard, Enterprise Sales')).toBeVisible();
    await expect(within(deliveryRow).queryByRole('button', { name: /more layouts/ })).not.toBeInTheDocument();
    const customsRow = panel.getByText('Closed Customs Documentation').closest('tr')!;
    await expect(within(customsRow).getByText('Inside Sales, Channel Sales')).toBeVisible();
    const layouts = within(customsRow).getByRole('button', { name: 'Show 1 more layouts: Strategic Accounts' });
    await expect(layouts).toHaveTextContent('1 more');
    await userEvent.hover(layouts);
    await expect(await page.findByRole('tooltip')).toHaveTextContent('Strategic Accounts');
    await userEvent.unhover(layouts);
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    await expect(creator.querySelector('img')).toBeInTheDocument();
    await userEvent.hover(creator);
    await expect(await page.findByRole('tooltip')).toHaveTextContent('Ananya Sharma on Dec 1, 2026 at 9:00 AM');
    await userEvent.unhover(creator);
    await userEvent.type(panel.getByRole('searchbox', { name: 'Search views' }), 'no matching view');
    await expect(panel.getByText('No views found')).toBeVisible();
    await userEvent.click(panel.getByRole('tab', { name: 'Meetings' }));
    await expect(panel.getByText('All Closed Meetings')).toBeVisible();
    await userEvent.click(panel.getByRole('tab', { name: 'Tasks' }));
    const systemRow = panel.getByText('All Closed Tasks').closest('tr')!;
    await expect(within(systemRow).getAllByRole('cell')[3]).toHaveTextContent('-');
    const more = panel.getByRole('button', { name: 'More options for Completed Delivery Follow-ups' });
    const moreBounds = more.getBoundingClientRect();
    await expect(moreBounds.width).toBe(moreBounds.height);
    const iconBounds = more.querySelector('svg')!.getBoundingClientRect();
    await expect(Math.abs(iconBounds.x + iconBounds.width / 2 - moreBounds.x - moreBounds.width / 2)).toBeLessThan(1);
    await expect(Math.abs(iconBounds.y + iconBounds.height / 2 - moreBounds.y - moreBounds.height / 2)).toBeLessThan(1);
    for (const option of ['Edit', 'Clone']) {
      await userEvent.click(more);
      const item = await page.findByRole('option', { name: option, exact: true });
      await expect(item.closest('.dropdown-panel')!.getBoundingClientRect().width).toBeGreaterThanOrEqual(140);
      await userEvent.click(item);
      await expect(page.queryByRole('dialog', { name: `${option} View` })).not.toBeInTheDocument();
      await expect(panel.getByText('Completed Delivery Follow-ups')).toBeVisible();
    }
    await userEvent.click(panel.getByRole('button', { name: 'Create View' }));
    await expect(page.queryByRole('dialog', { name: 'Create View' })).not.toBeInTheDocument();
    await userEvent.click(more);
    await userEvent.click(await page.findByRole('option', { name: 'Delete', exact: true }));
    const alert = await page.findByRole('alertdialog', { name: 'Delete View' });
    const deletion = within(alert);
    await expect(alert.querySelector('.modal-header-icon svg')).toBeInTheDocument();
    await waitFor(() => expect(deletion.getByRole('button', { name: 'Cancel' })).toBeVisible());
    await userEvent.click(deletion.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(page.queryByRole('alertdialog', { name: 'Delete View' })).not.toBeInTheDocument());
    await expect(panel.getByText('Completed Delivery Follow-ups')).toBeVisible();
    await userEvent.click(more);
    await userEvent.click(await page.findByRole('option', { name: 'Delete', exact: true }));
    const confirmation = within(await page.findByRole('alertdialog', { name: 'Delete View' }));
    await waitFor(() => expect(confirmation.getByRole('button', { name: 'Delete' })).toBeVisible());
    await expect(confirmation.getByRole('button', { name: 'Delete' })).toHaveAttribute('data-variant', 'negative');
    await userEvent.click(confirmation.getByRole('button', { name: 'Delete' }));
    await waitFor(() => expect(panel.queryByText('Completed Delivery Follow-ups')).not.toBeInTheDocument());
    await waitFor(() => expect(page.queryByRole('alertdialog', { name: 'Delete View' })).not.toBeInTheDocument());
    await userEvent.click(panel.getByRole('tab', { name: 'Calls' }));
    await expect(panel.getByText('All Closed Calls')).toBeVisible();
    await userEvent.click(panel.getByRole('button', { name: 'Close Manage Views' }));
    await expect(dialog).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeVisible();
    await expect(panel.getByText('All Closed Calls')).toBeVisible();
  },
};
