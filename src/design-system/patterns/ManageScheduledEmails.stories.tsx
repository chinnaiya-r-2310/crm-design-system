import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { NextGenLeftMenu } from '../components/NextGenLeftMenu/NextGenLeftMenu';
import { NextGenTopBand } from '../components/NextGenTopBand/NextGenTopBand';
import { WMSBar } from '../components/WMSBar/WMSBar';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { SetupTable } from '../components/Table/Table';
import { Modal } from '../components/Modal/Modal';
import { Tooltip } from '../components/Tooltip/Tooltip';
import { HelpCircle, Info, ModuleLeads, ModuleContacts, ModuleAccounts, ModuleDeals, ModuleForecasts, ModuleDocs, ModuleSocial, ModuleMyJobs, ModuleMeeting, ModuleActivities, ModuleProducts, ModuleCustom } from '../foundations/icons/Icons';
import './ManageScheduledEmails.css';

const meta = {
  title: 'Work Items/Manage Scheduled Emails',
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Screenshot recreation of Analytics scheduled emails. Search, filters, selection, pagination and scheduler creation are local preview interactions; no emails are sent or scheduled.' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
type Schedule = { id: string; name: string; dashboard: string; frequency: string; cadence: string; last: string; next: string; owner: string; status: string; created: string; modified: string; modifiedDate: string; avatar: string };
const topNav = [{ id: 'home', label: 'Home', iconName: 'CrmNewhome' }, { id: 'analytics', label: 'Analytics', iconName: 'CrmNewDashboard' }];
const modules = [
  { id: 'sales', label: 'Sales', type: 'folder', children: [
    { id: 'leads', label: 'Leads', icon: ModuleLeads }, { id: 'contacts', label: 'Contacts', icon: ModuleContacts },
    { id: 'accounts', label: 'Accounts', icon: ModuleAccounts }, { id: 'deals', label: 'Deals', icon: ModuleDeals },
    { id: 'forecasts', label: 'Forecasts', icon: ModuleForecasts }, { id: 'documents', label: 'Documents', icon: ModuleDocs }, { id: 'campaigns', label: 'Campaigns', icon: ModuleSocial },
  ] },
  { id: 'activities', label: 'Activities', type: 'folder', children: [
    { id: 'tasks', label: 'Tasks', icon: ModuleMyJobs }, { id: 'meetings', label: 'Meetings', icon: ModuleMeeting }, { id: 'calls', label: 'Calls', icon: ModuleActivities },
  ] },
  { id: 'inventory', label: 'Inventory', type: 'folder', children: [
    { id: 'products', label: 'Products', icon: ModuleProducts }, ...['Price Books', 'Quotes', 'Sales Orders', 'Purchase Orders', 'Invoices', 'Vendors'].map(label => ({ id: label.toLowerCase().replaceAll(' ', '-'), label, icon: ModuleCustom })),
  ] },
  { id: 'support', label: 'Support', type: 'folder', children: [{ id: 'cases', label: 'Cases', icon: ModuleCustom }] },
];
const initialRows: Schedule[] = Array.from({ length: 98 }, (_, index) => {
  const first = [
    { name: "TODAY’S LEADS", dashboard: 'Lead Analytics', frequency: 'Yearly on 4th Sunday of January, June, July, August at 12:00 AM', cadence: 'Yearly', last: '-', next: '2 Dec, 2026' },
    { name: 'LEAD GENERATION TARGET - THIS MONTH', frequency: 'Weekly on Tuesday at 1:00 AM', cadence: 'Weekly', last: '2 Dec, 2026', next: '15 Dec, 2026' },
    { name: 'REVENUE THIS MONTH', frequency: 'Daily at 4:30 PM', last: '5 Dec, 2026', next: '7 Dec, 2026' },
    { name: 'ACCOUNTS THIS MONTH', frequency: 'Daily at 5:00 PM', last: '4 Dec, 2026', next: '5 Dec, 2026' },
    { name: 'notes notes', frequency: 'Sent Once on 3 Dec, 2026 at 12:00 AM', cadence: 'Once', last: '-', next: '3 Dec, 2026' },
  ][index];
  return { id: `schedule-${index + 1}`, name: 'LEADS THIS MONTH', dashboard: 'Org Overview', frequency: 'Daily at 12:00 AM', cadence: 'Daily', last: '7 Dec, 2026', next: '8 Dec, 2026', owner: 'Patricia Boyle', status: 'Active', created: '1 Dec, 2026 at 9:00 AM', modified: '7 Dec, 2026 at 4:30 PM', modifiedDate: '7 Dec, 2026', avatar: '/images/avatars/user_01.jpg', ...first };
});
const options = (labels: string[]) => labels.map(label => ({ label, value: label }));

// Story-local composition of existing design-system components.
function ScheduledEmailsPage() {
  const [rows, setRows] = useState(initialRows);
  const [query, setQuery] = useState('');
  const [dashboard, setDashboard] = useState('All Schedules');
  const [status, setStatus] = useState('Active');
  const [cadence, setCadence] = useState('All Frequency');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pageSize, setPageSize] = useState('200');
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState('');
  const [dialog, setDialog] = useState<Schedule | 'new' | 'help' | null>(null);
  const [name, setName] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = rows.filter(row => row.name.toLowerCase().includes(query.toLowerCase()) && (dashboard === 'All Schedules' || row.dashboard === dashboard) && (status === 'All Statuses' || row.status === status) && (cadence === 'All Frequency' || row.cadence === cadence));
  const start = page * Number(pageSize);
  const visible = filtered.slice(start, start + Number(pageSize));
  const resetPage = () => { setPage(0); setSelectedIds([]); };
  const text = (value: string) => <span className="scheduled-emails__truncate" title={value}>{value}</span>;
  const columns = [
    { key: 'name', label: 'Components', width: 263, render: (value: string, row: Schedule) => <span className="scheduled-emails__component"><Button variant="link-primary" className="scheduled-emails__link" onClick={() => setDialog(row)} title={value}>{value}</Button><Tooltip variant="white" placement="top" followCursor maxWidth={600} content={<span className="scheduled-emails__audit-details"><span><strong>Created</strong><span>{row.owner} on {row.created}</span></span></span>}><button type="button" className="scheduled-emails__info" aria-label={`Creation details for ${value}`}><Info aria-hidden="true" /></button></Tooltip></span> },
    { key: 'dashboard', label: 'Associated Dashboard', width: 263, render: (value: string) => <Button variant="link-primary" className="scheduled-emails__link" onClick={() => setNotice(`${value} selected. Dashboard navigation is a local preview.`)} title={value}>{value}</Button> },
    { key: 'frequency', label: 'Frequency', width: 330, render: text },
    { key: 'last', label: 'Scheduler Last Run', width: 158, render: text },
    { key: 'next', label: 'Scheduler Next Run', width: 158, render: text },
    { key: 'modifiedDate', label: 'Last Modified', width: 180, render: (value: string, row: Schedule) => <Tooltip variant="white" placement="top" showArrow offset={2} maxWidth={600} wrapperStyle={{ display: 'inline-flex', maxWidth: '100%' }} content={<span className="scheduled-emails__audit-details"><span><strong>Last Modified</strong><span>{row.owner} on {row.modified}</span></span></span>}><span className="scheduled-emails__modified" tabIndex={0} aria-label={`Last modified by ${row.owner} on ${row.modified}`}><img src={row.avatar} alt="" className="scheduled-emails__avatar" /><span>{value}</span></span></Tooltip> },
  ];
  const detail = dialog && typeof dialog === 'object' ? dialog : null;
  return <div className="scheduled-emails">
    <div className="scheduled-emails__shell">
      <aside className="scheduled-emails__sidebar" data-open={menuOpen || undefined} aria-label="CRM navigation">
        <NextGenLeftMenu width={240} activeId="analytics" topNavItems={topNav} modules={modules} defaultOpenFolders={['sales', 'activities', 'inventory', 'support']} teamspaceName="CRM Teamspace" onItemClick={(id: string) => { setMenuOpen(false); setNotice(`${id} selected. Navigation is a local preview.`); }} />
      </aside>
      <div className="scheduled-emails__workspace">
        <NextGenTopBand moduleLabel="Analytics" searchPlaceholder="Search records" showTerritory={false} />
        <main aria-labelledby="scheduled-emails-title">
          <header className="scheduled-emails__heading">
            <Button variant="link-default" aria-label="Back to Analytics" onClick={() => setNotice('Analytics selected. This preview stays on Manage Scheduled Emails.')}><span aria-hidden="true">←</span></Button>
            <h1 id="scheduled-emails-title">Manage Scheduled Emails</h1>
            <Button variant="link-default" className="scheduled-emails__help" onClick={() => setDialog('help')}><HelpCircle /> Help</Button>
          </header>
          <div className="scheduled-emails__content">
            <Button className="scheduled-emails__mobile-toggle" variant="default" aria-expanded={menuOpen} onClick={() => setMenuOpen(current => !current)}>{menuOpen ? 'Close navigation' : 'Open navigation'}</Button>
            <section className="scheduled-emails__toolbar" aria-label="Schedule filters">
              <Input type="search" aria-label="Search by Components" placeholder="Search by Components" width={285} value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => { setQuery(event.target.value); resetPage(); }} />
              <Dropdown width={150} triggerAriaLabel="Schedule dashboard" options={options(['All Schedules', 'Lead Analytics', 'Org Overview'])} value={dashboard} onChange={(value: string) => { setDashboard(value); resetPage(); }} />
              <Dropdown width={150} triggerAriaLabel="Schedule status" options={options(['All Statuses', 'Active', 'Inactive'])} value={status} onChange={(value: string) => { setStatus(value); resetPage(); }} />
              <Dropdown width={150} triggerAriaLabel="Schedule frequency" options={options(['All Frequency', 'Daily', 'Weekly', 'Yearly', 'Once'])} value={cadence} onChange={(value: string) => { setCadence(value); resetPage(); }} />
              <Button className="scheduled-emails__new" onClick={() => { setName(''); setDialog('new'); }}>New Scheduler</Button>
            </section>
            {(notice || selectedIds.length > 0) && <div className="scheduled-emails__notice" role="status">{selectedIds.length ? `${selectedIds.length} schedules selected` : notice}</div>}
            <section className="scheduled-emails__list" aria-label="Scheduled emails">
              <SetupTable columns={columns} rows={visible} resizable={false} selectable selectedIds={selectedIds} onSelectionChange={setSelectedIds} width="100%" maxHeight="calc(100dvh - 310px)" emptyMessage="No schedules match your filters." />
              <footer className="scheduled-emails__footer">
                <span role="status">Total Schedules <strong>{filtered.length}</strong></span>
                <div className="scheduled-emails__pagination">
                  <Dropdown size="sm" width={60} triggerAriaLabel="Schedules per page" value={pageSize} options={options(['20', '50', '100', '200'])} onChange={(value: string) => { setPageSize(value); resetPage(); }} />
                  <span>{filtered.length ? start + 1 : 0} - {Math.min(start + Number(pageSize), filtered.length)}</span>
                  <Button variant="link-default" aria-label="Previous page" disabled={page === 0} onClick={() => { setPage(current => current - 1); setSelectedIds([]); }}>‹</Button>
                  <Button variant="link-default" aria-label="Next page" disabled={start + Number(pageSize) >= filtered.length} onClick={() => { setPage(current => current + 1); setSelectedIds([]); }}>›</Button>
                </div>
              </footer>
            </section>
          </div>
        </main>
      </div>
    </div>
    <WMSBar />
    <Modal isOpen={dialog !== null} title={dialog === 'new' ? 'New Scheduler' : dialog === 'help' ? 'Manage Scheduled Emails help' : detail?.name ?? 'Schedule details'} onClose={() => setDialog(null)} saveLabel={dialog === 'new' ? 'Create preview schedule' : 'Done'} saveDisabled={dialog === 'new' && !name.trim()} onSave={() => {
      if (dialog === 'new' && name.trim()) {
        setRows(current => [{ id: `schedule-${current.length + 1}`, name: name.trim(), dashboard: 'Org Overview', frequency: 'Daily at 12:00 AM', cadence: 'Daily', last: '-', next: '8 Dec, 2026', owner: 'Patricia Boyle', status: 'Active', created: '7 Dec, 2026 at 4:30 PM', modified: '7 Dec, 2026 at 4:30 PM', modifiedDate: '7 Dec, 2026', avatar: '/images/avatars/user_01.jpg' }, ...current]);
        setQuery(''); setDashboard('All Schedules'); setStatus('Active'); setCadence('All Frequency'); resetPage();
        setNotice('Preview schedule created locally. No email will be sent.');
      }
      setDialog(null);
    }}>
      {dialog === 'new' ? <div className="scheduled-emails__dialog"><p>Local preview only. No email will be sent or scheduled.</p><Input label="Component name" layout="vertical" width="100%" value={name} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setName(event.target.value)} /><p>Org Overview · Daily at 12:00 AM</p></div> : dialog === 'help' ? <p>Search components, filter by dashboard, status or frequency, and select schedules using the checkboxes. Hover over truncated values for their full text. This is a local UI preview; no CRM data is changed.</p> : detail ? <dl className="scheduled-emails__dialog">{[['Associated Dashboard', detail.dashboard], ['Frequency', detail.frequency], ['Scheduler Last Run', detail.last], ['Scheduler Next Run', detail.next], ['Created', `${detail.owner} on ${detail.created}`], ['Last Modified', `${detail.owner} on ${detail.modified}`]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : null}
    </Modal>
  </div>;
}

export const Default: Story = {
  render: () => <ScheduledEmailsPage />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Manage Scheduled Emails' })).toBeVisible();
    await expect(canvas.getByText('Total Schedules')).toHaveTextContent('98');
    await expect(canvas.getByRole('columnheader', { name: 'Last Modified' })).toBeVisible();
    const creationInfo = canvas.getByRole('button', { name: 'Creation details for TODAY’S LEADS' });
    await expect(creationInfo).toHaveStyle({ opacity: '0', cursor: 'default' });
    await userEvent.hover(creationInfo);
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('CreatedPatricia Boyle on 1 Dec, 2026 at 9:00 AM');
    await userEvent.unhover(creationInfo);
    const modified = canvas.getAllByLabelText('Last modified by Patricia Boyle on 7 Dec, 2026 at 4:30 PM')[0];
    await userEvent.hover(modified);
    await expect(await within(document.body).findByRole('tooltip')).toHaveTextContent('Last ModifiedPatricia Boyle on 7 Dec, 2026 at 4:30 PM');
    await userEvent.unhover(modified);
    const search = canvas.getByRole('searchbox', { name: 'Search by Components' });
    await userEvent.type(search, 'REVENUE');
    await expect(canvas.getByRole('button', { name: 'REVENUE THIS MONTH' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'ACCOUNTS THIS MONTH' })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Select all rows' }));
    await expect(canvas.getByText('1 schedules selected')).toBeVisible();
    await userEvent.clear(search);
    await userEvent.click(canvas.getByRole('button', { name: 'Schedule frequency' }));
    await userEvent.click(within(document.body).getByRole('option', { name: 'Weekly', exact: true }));
    await expect(canvas.getByRole('button', { name: 'LEAD GENERATION TARGET - THIS MONTH' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'REVENUE THIS MONTH' })).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Schedule frequency' }));
    await userEvent.click(within(document.body).getByRole('option', { name: 'All Frequency', exact: true }));
    await userEvent.click(canvas.getByRole('button', { name: 'New Scheduler' }));
    const dialog = within(await within(document.body).findByRole('dialog'));
    await expect(dialog.getByText('Local preview only. No email will be sent or scheduled.')).toBeVisible();
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
  },
};
