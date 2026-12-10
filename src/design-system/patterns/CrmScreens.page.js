import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NextGenTopBand } from '../components/NextGenTopBand/NextGenTopBand';
import { NextGenLeftMenu } from '../components/NextGenLeftMenu/NextGenLeftMenu';
import { Button } from '../components/Button/Button';
import { Tabs } from '../components/Tabs/Tabs';
import { SetupTable } from '../components/Table/Table';
import { ManageColumns } from '../components/ManageColumns/ManageColumns';
import { Modal } from '../components/Modal/Modal';
import { Tooltip } from '../components/Tooltip/Tooltip';
import { crmIconMap } from '../foundations/icons/CrmCatalog';
import './CrmScreens.css';

// Shared CRM record screen shell (Detail Page). Used by the CRM Screens and
// Field History Tracking patterns. The history card is passed in as `historySection`.

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const DEAL = {
  name: 'HM Watches',
  amount: '$ 2,43,556.00',
  initial: 'H',
  lastUpdate: '26 day(s) ago',
};

const STAGE_HISTORY = [
  {
    id: 'sh-1',
    stage: 'PVK - Stage',
    movedTo: '',
    duration: '',
    modifiedBy: 'Chinnaiya Raja Velayutham',
    modifiedTime: '14 Oct, 2026 04:53 PM',
    amount: '$ 2,43,556.00',
    probability: '12',
    expectedRevenue: '$ 29,226.72',
    closingDate: '',
  },
];

const CONTACTS = [
  { id: 'contact-1', name: 'Amelia Brooks', title: 'Procurement Manager', email: 'amelia.brooks@example.com', phone: '+1 415 555 0101', department: 'Purchasing' },
  { id: 'contact-2', name: 'Ravi Menon', title: 'Operations Director', email: 'ravi.menon@example.com', phone: '+1 415 555 0102', department: 'Operations' },
  { id: 'contact-3', name: 'Sofia Martinez', title: 'Finance Manager', email: 'sofia.martinez@example.com', phone: '+1 415 555 0103', department: 'Finance' },
  { id: 'contact-4', name: 'Ethan Williams', title: 'Sales Director', email: 'ethan.williams@example.com', phone: '+1 415 555 0104', department: 'Sales' },
  { id: 'contact-5', name: 'Priya Nair', title: 'Account Manager', email: 'priya.nair@example.com', phone: '+1 415 555 0105', department: 'Client Services' },
].map((contact, index) => ({
  ...contact,
  accountName: 'HM Watches',
  contactOwner: ['Patricia Boyle', 'Chinnaiya Raja Velayutham'][index % 2],
  mobile: `+1 628 555 010${index + 1}`,
  leadSource: ['Trade Show', 'Referral', 'Web Research', 'Partner', 'Website'][index],
  mailingCity: ['San Francisco', 'San Jose', 'Oakland', 'Sacramento', 'San Diego'][index],
  mailingCountry: 'United States',
  createdBy: 'Patricia Boyle',
  createdTime: `${10 + index} Oct, 2026 09:30 AM`,
  modifiedTime: `${20 + index} Oct, 2026 02:15 PM`,
}));
const CONTACT_COLUMNS = [
  { key: 'name', label: 'Contact Name', required: true },
  { key: 'title', label: 'Title' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'department', label: 'Department' },
  { key: 'accountName', label: 'Account Name' },
  { key: 'contactOwner', label: 'Contact Owner' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'leadSource', label: 'Lead Source' },
  { key: 'mailingCity', label: 'Mailing City' },
  { key: 'mailingCountry', label: 'Mailing Country' },
  { key: 'createdBy', label: 'Created By' },
  { key: 'createdTime', label: 'Created Time' },
  { key: 'modifiedTime', label: 'Modified Time' },
];
// Detail-page column management uses the table-and-dropdown icon.
export const ColumnAddIcon = (props) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M5.06787 2.88892V13.4445" stroke="var(--ds-text-label)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.3801 6H0.995483" stroke="var(--ds-text-label)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 8.07692V2.59231C15 2.25385 14.7544 2 14.4269 2H1.5731C1.24561 2 1 2.25385 1 2.59231V13.4923C1 13.8308 1.24561 14 1.49123 14H7.18713" stroke="var(--ds-text-label)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.7929 11H9.20711C8.76165 11 8.53857 11.5386 8.85355 11.8536L11.6464 14.6464C11.8417 14.8417 12.1583 14.8417 12.3536 14.6464L15.1464 11.8536C15.4614 11.5386 15.2383 11 14.7929 11Z" fill="var(--ds-text-label)" />
  </svg>
);
const ExpandIcon = crmIconMap.CrmExpand;

const RELATED_LISTS = [
  { id: 'notes', label: 'Notes' },
  { id: 'attachments', label: 'Attachments' },
  { id: 'open-activities', label: 'Open Activities' },
  { id: 'pandadoc-documents', label: 'PandaDoc Documents' },
  { id: 'closed-activities', label: 'Closed Activities' },
  { id: 'stage-history', label: 'Stage History', count: 1 },
  { id: 'products', label: 'Products' },
  { id: 'emails', label: 'Emails' },
  { id: 'connected-records', label: 'Connected Records' },
  { id: 'quotes', label: 'Quotes' },
  { id: 'cases', label: 'Cases' },
  { id: 'invoices', label: 'Invoices' },
];

const STAGE_HISTORY_COLUMNS = [
  {
    key: 'stage',
    label: 'Stage',
    width: 160,
    render: value => <span className="crm-screens__stage-pill">{value}</span>,
  },
  { key: 'movedTo', label: 'Moved To', width: 140 },
  { key: 'duration', label: 'Stage Duration (Calendar Days)', width: 220 },
  { key: 'modifiedBy', label: 'Modified By', width: 200 },
  { key: 'modifiedTime', label: 'Modified Time', width: 190 },
  { key: 'amount', label: 'Amount', width: 150 },
  { key: 'probability', label: 'Probability (%)', width: 140 },
  { key: 'expectedRevenue', label: 'Expected Revenue', width: 170 },
  { key: 'closingDate', label: 'Closing Date', width: 140 },
];

// ─────────────────────────────────────────────────────────────────────────────
// Small pieces
// ─────────────────────────────────────────────────────────────────────────────

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M8 4.5V8l2.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

const BackIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SidebarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M6 2.5v11" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

const ColumnsIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M6.5 3v10M10 3v10" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export function RecordCard({ title, actions, children }) {
  return (
    <section className="crm-screens__card" aria-label={title}>
      <header className="crm-screens__card-header">
        <h3 className="crm-screens__card-title">{title}</h3>
        {actions && <div className="crm-screens__card-actions">{actions}</div>}
      </header>
      {children}
    </section>
  );
}

function EmptyState({ message = 'No records found' }) {
  return <div className="crm-screens__empty">{message}</div>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Detail Page
// ─────────────────────────────────────────────────────────────────────────────

function StageHistoryCard() {
  return (
    <RecordCard title="Stage History" actions={
      <button type="button" className="crm-screens__icon-button" aria-label="Manage columns">
        <ColumnsIcon />
      </button>
    }>
      <div className="crm-screens__card-body" style={{ padding: 0 }}>
        <SetupTable
          columns={STAGE_HISTORY_COLUMNS}
          rows={STAGE_HISTORY}
          emptyMessage="No records found"
        />
      </div>
    </RecordCard>
  );
}

// Share collision handling between the Contacts and Stage column popovers.
export function useColumnPanelPosition(open, triggerRef, panelRef) {
  useLayoutEffect(() => {
    if (!open) return undefined;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (!panel || !trigger) return undefined;
    const viewport = window.visualViewport;
    const update = () => {
      const margin = 8;
      const leftEdge = (viewport?.offsetLeft ?? 0) + margin;
      const topEdge = (viewport?.offsetTop ?? 0) + margin;
      const rightEdge = leftEdge + (viewport?.width ?? window.innerWidth) - margin * 2;
      const bottomEdge = topEdge + (viewport?.height ?? window.innerHeight) - margin * 2;
      panel.style.maxWidth = `${Math.max(0, rightEdge - leftEdge)}px`;
      panel.style.maxHeight = `${Math.max(0, bottomEdge - topEdge)}px`;
      const anchor = trigger.getBoundingClientRect();
      const naturalHeight = panel.getBoundingClientRect().height;
      const spaceBelow = Math.max(0, bottomEdge - anchor.bottom - margin);
      const spaceAbove = Math.max(0, anchor.top - margin - topEdge);
      const openBelow = naturalHeight <= spaceBelow || spaceBelow >= spaceAbove;
      // Keep the trigger visible when focus moves into a tall panel.
      panel.style.maxHeight = `${openBelow ? spaceBelow : spaceAbove}px`;
      const { width, height } = panel.getBoundingClientRect();
      const preferredTop = openBelow ? anchor.bottom + margin : anchor.top - margin - height;
      panel.style.top = `${Math.max(topEdge, Math.min(preferredTop, bottomEdge - height))}px`;
      panel.style.left = `${Math.max(leftEdge, Math.min(anchor.right - width, rightEdge - width))}px`;
      panel.style.right = 'auto';
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    viewport?.addEventListener('resize', update);
    viewport?.addEventListener('scroll', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      viewport?.removeEventListener('resize', update);
      viewport?.removeEventListener('scroll', update);
    };
  }, [open, triggerRef, panelRef]);
}

export function DetailPage({ historySection, variant = 'default', lastUpdateText, showContacts = false }) {
  const [activeView, setActiveView] = useState('overview');
  const [emailTab, setEmailTab] = useState('mails');
  const [relatedOpen, setRelatedOpen] = useState(true);
  const [selectedList, setSelectedList] = useState('stage-history');

  const [contactColumns, setContactColumns] = useState(['name', 'title', 'email', 'phone', 'department']);
  const [contactDraft, setContactDraft] = useState(contactColumns);
  const [manageContacts, setManageContacts] = useState(null);
  const contactSettingsRef = useRef(null);
  const contactPanelRef = useRef(null);
  useColumnPanelPosition(!!manageContacts, contactSettingsRef, contactPanelRef);

  useEffect(() => {
    if (!manageContacts) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    contactPanelRef.current?.querySelector('input[type="search"]')?.focus({ preventScroll: true });
    const onDown = event => {
      if (!contactPanelRef.current?.contains(event.target) && !contactSettingsRef.current?.contains(event.target)) {
        setManageContacts(null);
      }
    };
    const onKey = event => { if (event.key === 'Escape') setManageContacts(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      contactSettingsRef.current?.focus({ preventScroll: true });
    };
  }, [manageContacts]);
  const [expandedContacts, setExpandedContacts] = useState(false);
  const displayedContactColumns = contactColumns.map(key => CONTACT_COLUMNS.find(column => column.key === key));
  const relatedLists = showContacts
    ? RELATED_LISTS.flatMap(item => item.id === 'stage-history'
      ? [{ id: 'contacts', label: 'Contacts', count: CONTACTS.length }, { ...item, label: 'Field History - Stage', count: 2 }]
      : [item])
    : RELATED_LISTS;

  const isFieldHistory = variant === 'fieldHistory';
  const lastUpdate = lastUpdateText ?? (isFieldHistory ? '1 day(s) ago' : DEAL.lastUpdate);
  const buttonSize = isFieldHistory ? 'sm' : 'md'; // section buttons are small on the Field History page

  return (
    <div className={isFieldHistory ? 'crm-screens crm-screens--field-history' : 'crm-screens'}>
      <aside className="crm-screens__nav">
        <NextGenLeftMenu activeId="deals" teamspaceName="CRM Teamspace" />
      </aside>

      <div className="crm-screens__workspace">
        <header>
          <NextGenTopBand moduleLabel="Deals" userInitials="C" showTerritory={!isFieldHistory} />
        </header>

        <div className="crm-screens__record-header">
          <button type="button" className="crm-screens__back" aria-label="Back to Deals">
            <BackIcon />
          </button>
          <div className="crm-screens__avatar" aria-hidden="true">{DEAL.initial}</div>
          <div className="crm-screens__title-block">
            <h1 className="crm-screens__title">
              {DEAL.name} <span className="crm-screens__title-amount">- {DEAL.amount}</span>
            </h1>
            <Button variant="link-default">Add Tags</Button>
          </div>

          <div className="crm-screens__actions">
            {!isFieldHistory && <Button variant="outline-blue">Try New UI</Button>}
            {!isFieldHistory && (
              <button type="button" className="crm-screens__icon-button" aria-label="Translate">
                <span aria-hidden="true">文A</span>
              </button>
            )}
            <Button variant="primary">Send Email</Button>
            <Button variant="default">Edit</Button>
            <Button variant="default" arrow>Send with PandaDoc</Button>
            <Button variant="default" aria-label="More actions">···</Button>
          </div>
        </div>

        <div className="crm-screens__body">
          <aside className="crm-screens__related" aria-label="Related lists">
            <h2 className="crm-screens__related-title">Related List</h2>
            <ul className="crm-screens__related-list">
              {relatedLists.map(item => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="crm-screens__related-item"
                    aria-current={selectedList === item.id ? 'true' : undefined}
                    onClick={() => setSelectedList(item.id)}
                  >
                    <span>{item.label}</span>
                    {item.count !== undefined && <span className="crm-screens__count">{item.count}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="crm-screens__content">
            <div className="crm-screens__toolbar">
              {!isFieldHistory && (
                <button
                  type="button"
                  className="crm-screens__icon-button"
                  aria-label={relatedOpen ? 'Hide related list' : 'Show related list'}
                  aria-expanded={relatedOpen}
                  onClick={() => setRelatedOpen(open => !open)}
                >
                  <SidebarIcon />
                </button>
              )}
              <Tabs
                tabs={[
                  { id: 'overview', label: 'Overview' },
                  { id: 'timeline', label: 'Timeline' },
                ]}
                activeTab={activeView}
                onChange={setActiveView}
                variant={isFieldHistory ? 'secondary' : 'primary'}
              />
              <span className="crm-screens__toolbar-spacer" />
              <span className="crm-screens__updated">
                <ClockIcon /> Last Update : {lastUpdate}
              </span>
            </div>

            <div className="crm-screens__cards">
              {showContacts && (
                <RecordCard title="Contacts" actions={
                  <>
                    <Tooltip content="Manage Column" placement="top" followCursor variant="black" disabled={!!manageContacts}>
                      <button ref={contactSettingsRef} type="button" className="crm-screens__header-icon" aria-label="Manage Contacts columns"
                        aria-haspopup="dialog" aria-expanded={!!manageContacts}
                        onClick={() => {
                          const rect = contactSettingsRef.current.getBoundingClientRect();
                          setContactDraft(contactColumns);
                          setManageContacts({ top: rect.bottom + 8, right: Math.max(8, window.innerWidth - rect.right) });
                        }}>
                        <ColumnAddIcon width={16} height={16} aria-hidden="true" />
                      </button>
                    </Tooltip>
                    <Tooltip content="Expand" placement="top" followCursor>
                      <button type="button" className="crm-screens__header-icon crm-screens__header-icon--expand"
                        aria-label="Expand Contacts" aria-haspopup="dialog" aria-expanded={expandedContacts}
                        onClick={() => setExpandedContacts(true)}>
                        <ExpandIcon width={14} height={14} aria-hidden="true" />
                      </button>
                    </Tooltip>
                  </>
                }>
                  <div className="crm-screens__fh-table">
                    <SetupTable columns={displayedContactColumns} rows={CONTACTS} />
                  </div>
                  <Modal isOpen={expandedContacts} title="Contacts" className="fht-expanded-slider"
                    width="min(90vw, calc(100vw - 48px))" showFooter={false} showClose
                    onClose={() => setExpandedContacts(false)}>
                    <div className="crm-screens__fh-table">
                      <SetupTable columns={displayedContactColumns} rows={CONTACTS} />
                    </div>
                  </Modal>
                  {manageContacts && createPortal(
                    <>
                      <div className="fht-settings-backdrop" aria-hidden="true" />
                      <div ref={contactPanelRef} className="fht-settings-panel" role="dialog"
                        aria-label="Manage Contacts columns" style={{ top: manageContacts.top, right: manageContacts.right }}>
                        <ManageColumns variant="modal" fields={CONTACT_COLUMNS} selected={contactDraft}
                          onChange={selected => setContactDraft(selected.includes('name') ? selected : ['name', ...selected])}
                          saveLabel="Done"
                          onSave={() => { setContactColumns(contactDraft); setManageContacts(null); }}
                          onCancel={() => setManageContacts(null)} />
                      </div>
                    </>, document.body,
                  )}
                </RecordCard>
              )}
              {historySection ?? <StageHistoryCard />}

              <RecordCard title="Products" actions={<Button variant="outline-blue" size={buttonSize}>Add Products</Button>}>
                <EmptyState />
              </RecordCard>

              <RecordCard title="Emails" actions={<Button variant="outline-blue" size={buttonSize}>Compose Email</Button>}>
                <div className="crm-screens__card-body">
                  <Tabs
                    tabs={[
                      { id: 'mails', label: 'Mails' },
                      { id: 'drafts', label: 'Drafts' },
                      { id: 'scheduled', label: 'Scheduled' },
                    ]}
                    activeTab={emailTab}
                    onChange={setEmailTab}
                  />
                </div>
                <EmptyState />
              </RecordCard>

              <RecordCard title="Connected Records" actions={<Button variant="outline-blue" size={buttonSize} arrow>Add New</Button>}>
                <EmptyState />
              </RecordCard>

              <RecordCard title="Quotes" actions={
                <>
                  <Button variant="outline-blue" size={buttonSize}>Assign</Button>
                  <Button variant="outline-blue" size={buttonSize}>New</Button>
                </>
              }>
                <EmptyState />
              </RecordCard>

              <RecordCard title="Cases" actions={
                <>
                  <Button variant="outline-blue" size={buttonSize}>Assign</Button>
                  <Button variant="outline-blue" size={buttonSize}>New</Button>
                </>
              }>
                <EmptyState />
              </RecordCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
