import { useEffect, useId, useRef, useState } from 'react';
import { Input } from '../components/Input/Input';
import { Icon } from '../components/Icon/Icon';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Modal } from '../components/Modal/Modal';
import { MessageBox } from '../components/MessageBox/MessageBox';
import { Dropdown } from '../components/Dropdown/Dropdown';
import { Tags, type TagItem } from '../components/Tags/Tags';
import { Switch } from '../components/Switch/Switch';
import { Checkbox } from '../components/Checkbox/Checkbox';
import { Button } from '../components/Button/Button';
import { MergeField } from '../components/MergeField/MergeField';
import { CriteriaBuilder } from '../components/CriteriaBuilder/CriteriaBuilder';
import { Tooltip } from '../components/Tooltip/Tooltip';
import { ChevronDownFilled, CrmAlertInfo, Info, More, Search } from '../foundations/icons/Icons';
import { NextGenTopBand } from '../components/NextGenTopBand/NextGenTopBand';
import { VerticalTabs } from '../components/VerticalTabs/VerticalTabs';
import { SETUP_MENU_ITEMS } from '../components/VerticalTabs/setupMenuItems';
import { Tabs } from '../components/Tabs/Tabs';
import { SetupTable } from '../components/Table/Table';
import { SortingHat } from '../components/SortingHat/SortingHat';
import './UsageLimitNotification.page.css';
import { USAGE_FEATURES } from './UsageLimitNotification.data';
import { TemplateDialog } from './TemplateDialog';
import { UsageRecipientDialog } from './UsageRecipientDialog';
import type { UsageRecipient } from './UsageRecipientDialog';
import type { TemplateSettings } from './TemplateDialog';
import {
  COMPARISON_OPTIONS, INTERVAL_OPTIONS, WINDOW_OPTIONS, WINDOW_MAX,
  USAGE_MESSAGE_FIELDS, usageNotificationMessage,
  changeUsageBasis, createUsageTrigger, prettyUsageName, selectedUsageMeasure,
  usageBasisOptions, usageBasisValue, usageTriggerSummary, usageValueUnit, usageWindowApplies, validateUsageTrigger,
} from './UsageLimitNotification.logic';

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// ─────────────────────────────────────────────────────────────────────────────

const meta: Meta = {
  title: 'Work Items/Usage Limit Notification',
  parameters: {
    layout: 'fullscreen',
    docs: {
      // Group headers contain React elements inside table data. Dynamic source
      // generation traverses their owner trees and can exhaust the browser heap.
      // Use the story's static source instead; canvas rendering is unchanged.
      source: { type: 'code' },
      description: {
        component:
          'Modal pattern for creating usage limit notifications — ' +
          'configure thresholds, notification channels, recipients, and message content.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// ─────────────────────────────────────────────────────────────────────────────
// Option lists
// ─────────────────────────────────────────────────────────────────────────────

const FEATURE_OPTIONS = Object.entries(USAGE_FEATURES).map(([value, feature]) => ({ value, label: feature.label }));

function UsageBasisDropdown({ feature, value, onChange, error }: {
  feature: string; value: string; onChange: (value: string) => void; error: boolean;
}) {
  const [filter, setFilter] = useState('All');
  const options = usageBasisOptions(feature);
  return (
    <Dropdown layout="vertical" triggerAriaLabel="Based on" width={390} tooltipVariant="white" tooltipMaxWidth={600}
      error={error}
      helperText={error ? <span role="alert">Select a supported measure and calculation.</span> : undefined}
      moduleFilter={['All', ...new Set(options.map(option => option.aggregation))]}
      moduleValue={filter} onModuleChange={setFilter} moduleFilterAriaLabel="Calculation filter"
      options={options.map(option => ({
        value: option.value, label: option.label,
        module: filter === 'All' ? undefined : option.aggregation,
        trailingIcon: <Tooltip content={option.description} variant="white" maxWidth={600} placement="top" followCursor>
          <CrmAlertInfo className="usage-notification-measure-info" width={12} height={12} tabIndex={0} role="img" aria-label={`About ${option.label}`} />
        </Tooltip>,
      }))}
      value={value} onChange={onChange} />
  );
}


const ZOHO_USER_OPTIONS = [
  { value: 'alice',  label: 'Alice Johnson' },
  { value: 'bob',    label: 'Bob Smith' },
  { value: 'carol',  label: 'Carol Williams' },
  { value: 'david',  label: 'David Brown' },
  { value: 'eve',    label: 'Eve Davis' },
];

const ZOHO_CHANNEL_OPTIONS = [
  { value: 'general',     label: '#general' },
  { value: 'engineering', label: '#engineering' },
  { value: 'alerts',      label: '#alerts' },
  { value: 'support',     label: '#support' },
  { value: 'marketing',   label: '#marketing' },
];



// ─────────────────────────────────────────────────────────────────────────────
// Shared style constants (all values from design tokens)
// ─────────────────────────────────────────────────────────────────────────────

const LABEL_COL = '155px';

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--ds-font-family-base)',
  fontSize:   'var(--ds-font-size-base)',
  fontWeight: 'var(--ds-font-weight-regular)',
  color:      'var(--ds-text-label)',
  whiteSpace: 'nowrap',
  textAlign:  'right',
};

const sectionHeadingStyle: React.CSSProperties = {
  margin:     0,
  fontFamily: 'var(--ds-font-family-base)',
  fontSize:   'var(--ds-font-size-h2)',
  fontWeight: 'var(--ds-font-weight-semibold)',
  lineHeight: 'var(--ds-line-height-h2)',
  color:      'var(--ds-text-heading)',
};

const subHeadingStyle: React.CSSProperties = {
  fontFamily: 'var(--ds-font-family-base)',
  fontSize:   'var(--ds-font-size-base)',
  fontWeight: 'var(--ds-font-weight-semibold)',
  color:      'var(--ds-text-base)',
};

// ─────────────────────────────────────────────────────────────────────────────
// Reusable layout helpers (not exported components — story-local only)
// ─────────────────────────────────────────────────────────────────────────────

function FormRow({
  label,
  children,
  align = 'center',
  labelOffset,
  labelInfo,
}: {
  labelInfo?: string;
  label: string;
  children: React.ReactNode;
  align?: 'center' | 'start';
  labelOffset?: number;
}) {
  const pt = labelOffset !== undefined ? labelOffset : (align === 'start' ? 2 : 0);
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `${LABEL_COL} minmax(0, 1fr)`,
      columnGap: 20,
      alignItems: align,
    }}>
      <span style={{ ...labelStyle, paddingTop: pt }}>
        {labelInfo ? <span className="usage-notification-label-info">
          <span>{label}</span>
          <Tooltip content={labelInfo} variant="white" placement="top" followCursor
            wrapperStyle={{ display: 'inline-flex', alignItems: 'center', alignSelf: 'center', lineHeight: 0 }}>
            <CrmAlertInfo className="usage-notification-message-info" width={14} height={14}
              tabIndex={0} role="img" aria-label={labelInfo} />
          </Tooltip>
        </span> : label}
      </span>
      <div data-usage-field={label ? '' : undefined} style={{ minWidth: 0, width: label ? 'max-content' : undefined }}>{children}</div>
    </div>
  );
}

// TODO: Missing component — TagInput (multi-value token field for Users / Roles)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function TagPlaceholder({ tags }: { tags: Array<{ label: string; count: number }> }) {
  return (
    <div style={{
      display:    'flex',
      alignItems: 'center',
      flexWrap:   'wrap',
      gap:        6,
      padding:    '4px 10px',
      minHeight:  34,
      width:      390,
      border:     '1px solid var(--ds-border-default)',
      borderRadius: 4,
      background: 'var(--ds-bg-common-card)',
      boxSizing:  'border-box',
    }}>
      {tags.map((tag) => (
        <span
          key={tag.label}
          style={{
            display:    'inline-flex',
            alignItems: 'center',
            gap:        6,
            background: 'var(--ds-bg-common-bg)',
            border:     '1px solid var(--ds-border-subtle)',
            borderRadius: 12,
            padding:    '2px 10px',
            fontFamily: 'var(--ds-font-family-base)',
            fontSize:   'var(--ds-font-size-md)',
            color:      'var(--ds-text-base)',
          }}
        >
          {tag.label}
          <span style={{
            display:      'inline-flex',
            alignItems:   'center',
            justifyContent: 'center',
            minWidth:     18,
            padding:      '0 5px',
            background:   'var(--ds-border-default)',
            borderRadius: 10,
            fontSize:     'var(--ds-font-size-sm)',
            fontWeight:   'var(--ds-font-weight-medium)',
            color:        'var(--ds-text-base)',
          }}>
            {tag.count}
          </span>
        </span>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Story
// ─────────────────────────────────────────────────────────────────────────────

const CURRENT_USAGE_USER = 'Priya Nair';
const USAGE_EMAIL_FIELDS = [
  { value: 'user.first_name', label: 'First Name' },
  { value: 'feature.name', label: 'Feature Name' },
  { value: 'trigger.condition', label: 'Trigger Condition' },
  { value: 'configured.value', label: 'Configured Value' },
  { value: 'time.period', label: 'Time Period' },
];

const USAGE_EMAIL_BODY = 'Dear ${user.first_name},\n\nYou are receiving this email from the Zoho CRM Usage Limit Notification Configurator.\n\nThe usage of ${feature.name} has ${trigger.condition} the configured limit of ${configured.value} over the last ${time.period}.\n\nPlease review the usage details and take the necessary action, if required.\n\nRegards,\nZoho CRM Team';
type UsageCriteriaRow = { id: string; field: string; operator: string; value: string; type: string; connector: string };
type UsageCriteria = { rows: UsageCriteriaRow[]; pattern: string };
const newUsageCriteria = (): UsageCriteria => ({
  rows: [{ id: 'criterion-1', field: '', operator: '', value: '', type: 'text', connector: 'AND' }], pattern: '1',
});

type UsageListRow = {
  id: string; feature: string; name: string; creator?: string; date?: string; time?: string;
  modifier?: string; modifiedDate?: string; modifiedTime?: string; lastTriggeredOn?: string;
  channels?: string[]; status?: 'Active' | 'Paused' | 'Completed'; system?: boolean;
  summary?: string;
  newlyAdded?: boolean;
  config?: {
    trigger: ReturnType<typeof createUsageTrigger>; recipients: UsageRecipient[];
    pushEmailEnabled: boolean; externalAppsEnabled: boolean;
    notifyPush: boolean; notifyEmail: boolean; notifyZohoCliq: boolean; notifySlack: boolean;
    externalAppOrder?: string[];
    criteria?: UsageCriteria;
    users: TagItem[]; channels: TagItem[]; slackUsers?: TagItem[]; slackChannels?: TagItem[]; slackTeam?: string; message: string; template?: TemplateSettings;
  };
};

type RowAction = 'edit' | 'clone' | 'pause' | 'resume' | 'delete';
function UsageRowActions({ row, onAction }: { row: UsageListRow; onAction: (action: RowAction, row: UsageListRow) => void }) {
  return <span className="usage-page__row-actions"><Dropdown width={27} triggerIcon={<More />}
    triggerAriaLabel={`More options for ${row.name}`} value="" panelStyle={{ width: 160, '--usage-actions-menu': 1 }}
    options={[
      { value: 'edit', label: 'Edit', disabled: row.system || row.status === 'Completed',
        disabledTooltip: row.status === 'Completed' ? 'Completed notifications cannot be edited.' : 'System-defined notifications cannot be edited.' },
      { value: 'clone', label: 'Clone' },
      ...(!row.system && row.status === 'Active' ? [{ value: 'pause', label: 'Disable' }] : []),
      ...(!row.system && row.status === 'Paused' ? [{ value: 'resume', label: 'Enable' }] : []),
      { value: 'delete', label: 'Delete', disabled: row.system, disabledTooltip: 'System-defined notifications cannot be deleted.' },
    ]} onChange={(action: RowAction) => onAction(action, row)} /></span>;
}

// Seed partial trigger history deterministically, rounding to the nearest row.
function withTriggerHistory(rows: UsageListRow[]): UsageListRow[] {
  const totals = {
    system: rows.filter(row => row.system).length,
    user: rows.filter(row => !row.system).length,
  };
  const seen = { system: 0, user: 0 };
  return rows.map(row => {
    const group = row.system ? 'system' : 'user';
    const populated = seen[group]++ < Math.round(totals[group] * (row.system ? 0.35 : 0.7));
    return { ...row, lastTriggeredOn: populated ? 'Nov 26, 2026, 10:30 AM' : undefined };
  });
}

const USAGE_LIST_ROWS: UsageListRow[] = withTriggerHistory([
  ...['60%', '5000', '4000', '3000', '2500'].map((value, index) => ({
    id: `api-${index}`, feature: 'API', name: `Reached add-on limit ${value}`,
    creator: index > 2 ? 'System' : index === 2 ? 'Arjun Kumar' : 'Priya Nair',
    modifier: index > 2 ? 'System' : index === 2 ? 'Priya Nair' : 'Arjun Kumar',
    date: index > 2 ? 'Jan 12, 2026' : 'Jul 3, 2026', system: index > 2,
    lastTriggeredOn: 'Nov 26, 2026, 10:30 AM',
    channels: ['Push Notification', 'Emails', 'Zoho Cliq', 'Slack'], status: 'Active' as const,
  })),
  { id: 'functions', feature: 'Functions', name: 'Reached daily limit 5000 calls', creator: 'Meera Iyer', date: 'Jul 3, 2026', channels: ['Push Notification', 'Emails', 'Zoho Cliq', 'Slack'], status: 'Active' },
  { id: 'webhooks', feature: 'Webhooks', name: 'Slow webhook responses', creator: 'Sam Carter', date: 'Jul 3, 2026', channels: ['Push Notification', 'Emails'], status: 'Active' },
  { id: 'data-storage', feature: 'Data storage', name: 'Storage above 85%', creator: 'System', date: 'Jan 12, 2026', system: true, channels: ['Push Notification', 'Emails', 'Zoho Cliq', 'Slack'], status: 'Active' },
  { id: 'file-storage', feature: 'File storage', name: 'File storage nearly full', creator: 'Priya Nair', date: 'Jul 3, 2026', channels: ['Push Notification', 'Emails'], status: 'Completed' },
  { id: 'api-credit-warning', feature: 'API', name: 'API credit usage warning', creator: 'Arjun Kumar', modifier: 'Meera Iyer', date: 'Jul 2, 2026', channels: ['Emails', 'Slack'], status: 'Active' },
  { id: 'functions-execution-warning', feature: 'Functions', name: 'Function execution usage warning', creator: 'Meera Iyer', modifier: 'Priya Nair', date: 'Jul 2, 2026', channels: ['Push Notification', 'Emails'], status: 'Paused' },
  { id: 'webhooks-daily-warning', feature: 'Webhooks', name: 'Daily webhook usage warning', creator: 'Sam Carter', modifier: 'Arjun Kumar', date: 'Jul 1, 2026', channels: ['Emails', 'Zoho Cliq'], status: 'Active' },
  { id: 'data-storage-capacity-warning', feature: 'Data storage', name: 'Data storage capacity warning', creator: 'Priya Nair', modifier: 'Sam Carter', date: 'Jul 1, 2026', channels: ['Push Notification', 'Emails', 'Slack'], status: 'Active' },
  { id: 'file-storage-capacity-warning', feature: 'File storage', name: 'File storage capacity warning', creator: 'Arjun Kumar', modifier: 'Meera Iyer', date: 'Jun 30, 2026', channels: ['Emails'], status: 'Paused' },
  { id: 'api-credit-review', feature: 'API', name: 'API credit consumption review', creator: 'Meera Iyer', modifier: 'Sam Carter', date: 'Jun 30, 2026', channels: ['Push Notification', 'Zoho Cliq'], status: 'Completed' },
  { id: 'functions-allocation-warning', feature: 'Functions', name: 'Function execution allocation warning', creator: 'Sam Carter', modifier: 'Priya Nair', date: 'Jun 29, 2026', channels: ['Emails', 'Slack'], status: 'Active' },
  { id: 'webhooks-allocation-warning', feature: 'Webhooks', name: 'Webhook allocation warning', creator: 'Priya Nair', modifier: 'Arjun Kumar', date: 'Jun 29, 2026', channels: ['Push Notification', 'Emails', 'Zoho Cliq', 'Slack'], status: 'Paused' },
  { id: 'data-storage-usage-review', feature: 'Data storage', name: 'Data storage usage review', creator: 'Arjun Kumar', modifier: 'Sam Carter', date: 'Jun 28, 2026', channels: ['Emails', 'Zoho Cliq'], status: 'Completed' },
  { id: 'file-storage-allocation-warning', feature: 'File storage', name: 'File storage allocation warning', creator: 'Meera Iyer', modifier: 'Priya Nair', date: 'Jun 28, 2026', channels: ['Push Notification', 'Emails', 'Slack'], status: 'Active' },
]);

// Initial setup: built-in notifications only, before any user-defined rules.
const INITIAL_USAGE_LIST_ROWS: UsageListRow[] = withTriggerHistory(Object.values(USAGE_FEATURES)
  .filter(feature => !feature.blank)
  .flatMap(feature => ['60%', '70%', '80%', '85%', '90%', '95%', '100%'].map(threshold => ({
    id: `system-${feature.label}-${threshold}`,
    feature: feature.label,
    name: `${feature.label} usage reached ${threshold}`,
    creator: 'System', modifier: 'System', date: 'Jan 12, 2026', system: true,
    channels: ['Push Notification', 'Emails'], status: 'Active' as const,
  }))).slice(0, 47));

const V2_USAGE_LIST_ROWS = [...USAGE_LIST_ROWS.filter(row => !row.system), ...INITIAL_USAGE_LIST_ROWS];

const USAGE_USER_AVATARS: Record<string, string> = {
  'Priya Nair': 'user_03.jpg',
  'Arjun Kumar': 'user_04.jpg',
  'Meera Iyer': 'user_07.jpg',
  'Sam Carter': 'user_08.jpg',
};

const lastModifiedCell = (_value: unknown, row: UsageListRow) => {
  if (row.system) return '-';
  const user = row.modifier ?? row.creator;
  const date = row.modifiedDate ?? row.date;
  const time = row.modifiedTime ?? row.time;
  const details = `${user} on ${date}${time ? ` at ${time}` : ''}`;
  const avatar = USAGE_USER_AVATARS[user];
  return (
    <Tooltip variant="white" placement="top" showArrow offset={2} maxWidth={600}
      wrapperStyle={{ display: 'inline-flex', maxWidth: '100%' }}
      content={<span className="usage-page__audit-details">
        <span><strong>Last Modified</strong><span>{details}</span></span>
      </span>}>
      <span className="usage-page__person" tabIndex={0} aria-label={details}>
        {avatar ? <img src={`${import.meta.env.BASE_URL}images/avatars/${avatar}`} alt="" /> : <Icon name="user-avatar" />}
        <span>{date}</span>
      </span>
    </Tooltip>
  );
};
function UsageChannelsCell({ channels = [] }: { channels?: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visibleCount, setVisibleCount] = useState(1);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      let count = 1;
      element.querySelectorAll<HTMLElement>('[data-channel-count]').forEach(candidate => {
        if (candidate.getBoundingClientRect().width <= element.clientWidth) count = Number(candidate.dataset.channelCount);
      });
      setVisibleCount(count);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    let mounted = true;
    document.fonts.ready.then(() => { if (mounted) measure(); });
    return () => { mounted = false; observer.disconnect(); };
  }, [channels]);
  const count = Math.min(visibleCount, channels.length);
  const hidden = channels.slice(count);
  return <span ref={ref} className="usage-page__channels">
    <span className="usage-page__channel-label" title={channels.slice(0, count).join(', ')}>{channels.slice(0, count).join(', ') || '-'}</span>
    {hidden.length > 0 && <span className="usage-page__more"> and <Tooltip
      content={<span className="usage-page__hover-list">{hidden.map(channel => <span key={channel}>{channel}</span>)}</span>}
      variant="white" placement="top" followCursor>
      <button type="button" className="usage-page__more-trigger">{hidden.length} more</button>
    </Tooltip></span>}
    <span className="usage-page__channel-measure" aria-hidden="true">{channels.map((_, index) =>
      <span key={index} data-channel-count={index + 1}>{channels.slice(0, index + 1).join(', ')}{index + 1 < channels.length ? ` and ${channels.length - index - 1} more` : ''}</span>
    )}</span>
  </span>;
}

const usageListColumns = (onAction: (action: RowAction, row: UsageListRow) => void, showSummaryDetails = false) => [
  { key: 'actions', label: '', width: 40, render: (_value: unknown, row: UsageListRow) => <UsageRowActions row={row} onAction={onAction} /> },
  { key: 'name', label: 'Notification Name', width: '25%', render: (_value: unknown, row: UsageListRow) =>
    <span className="usage-page__name-cell" data-new-notification={row.newlyAdded || undefined}>
      <Tooltip content={row.name} variant="black" placement="top" followCursor
        overflowSelector=".usage-page__name" wrapperClassName="usage-page__name-tooltip">
        <button type="button" className="usage-page__name" aria-haspopup="dialog" onClick={() => onAction('edit', row)}>{row.name}</button>
      </Tooltip>
      <Tooltip variant="white" placement="top" followCursor maxWidth={600}
        wrapperClassName="usage-page__summary-tooltip"
        content={showSummaryDetails ? <span className="usage-page__audit-details">
          <span><strong>Trigger Summary</strong><span>{row.summary || `${row.feature}: ${row.name}. Notify via ${row.channels?.join(', ')}.`}</span></span>
          <span><strong>Created</strong><span>{row.creator} on {row.date}{row.time ? ` at ${row.time}` : ''}</span></span>
        </span> : row.summary || `${row.feature}: ${row.name}. Notify via ${row.channels?.join(', ')}.`}>
        <Info className="usage-page__summary-info" width={16} height={16} role="img"
          aria-label={`Summary: ${row.summary || `${row.feature}: ${row.name}`}`} />
      </Tooltip>
    </span> },
  { key: 'feature', label: 'Feature', width: '13%' },
  { key: 'channels', label: 'Notify via', width: '22%', render: (_value: unknown, row: UsageListRow) => <UsageChannelsCell channels={row.channels} /> },
  { key: 'modifier', label: 'Last Modified', width: 160, render: lastModifiedCell },
  { key: 'lastTriggeredOn', label: 'Last Triggered On', width: 200, render: (value: string | undefined) => <span className="usage-page__triggered-date">{value || '-'}</span> },
  { key: 'status', label: 'Status', width: 120, align: 'center', render: (_value: unknown, row: UsageListRow) =>
    row.status === 'Completed'
      ? <span className="usage-page__status" data-status="Completed">Completed</span>
      : <Switch checked={row.status === 'Active'} aria-label={`Enable ${row.name}`}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => onAction(event.target.checked ? 'resume' : 'pause', row)} /> },
];

export const CreateNotification: Story = {
  name: 'V1',
  play: async ({ canvasElement }) => {
    // Only auto-open the modal for the test runner or when ?playModal is in the URL,
    // so the story page loads without the modal for normal viewing.
    const shouldPlay = navigator.webdriver || new URLSearchParams(window.location.search).has('playModal');
    if (!shouldPlay) return;
    const page = within(canvasElement.ownerDocument.body);
    const userCount = USAGE_LIST_ROWS.filter(row => !row.system).length;
    const systemCount = USAGE_LIST_ROWS.filter(row => row.system).length;
    const userGroup = page.getByRole('button', { name: `Admin Defined, ${userCount} notifications` });
    const systemGroup = page.getByRole('button', { name: `System Defined, ${systemCount} notifications` });
    await expect(userGroup).toHaveAttribute('aria-expanded', 'true');
    await expect(systemGroup).toHaveAttribute('aria-expanded', 'true');
    await expect(userGroup.querySelector('.usage-page__group-count')).toHaveTextContent(String(userCount));
    const countBounds = userGroup.querySelector('.usage-page__group-count')!.getBoundingClientRect();
    await expect(countBounds.width).toBeGreaterThan(countBounds.height);
    await userEvent.click(userGroup);
    await expect(userGroup).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(page.getByText('Slow webhook responses', { exact: true })).not.toBeVisible());
    await expect(page.getByRole('button', { name: 'Storage above 85%', exact: true })).toBeVisible();
    userGroup.focus();
    await userEvent.keyboard('{Enter}');
    await expect(userGroup).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(systemGroup);
    await waitFor(() => expect(page.getByText('Storage above 85%', { exact: true })).not.toBeVisible());
    await expect(page.getByRole('button', { name: 'Slow webhook responses', exact: true })).toBeVisible();
    await userEvent.click(systemGroup);
    const listSearch = page.getByRole('searchbox', { name: 'Search notifications' });
    await userEvent.type(listSearch, 'Slow webhook responses');
    await expect(page.getByRole('button', { name: 'Admin Defined, 1 notifications' })).toBeVisible();
    await expect(page.queryByRole('button', { name: /System Defined, / })).not.toBeInTheDocument();
    await userEvent.clear(listSearch);
    await userEvent.click(page.getByRole('button', { name: 'Create Notification', exact: true }));
    const nameInput = page.getByRole('textbox', { name: 'Notification Name' });
    const nameLabel = page.getByText('Notification Name', { selector: 'label' });
    await waitFor(() => expect(nameInput).toHaveFocus());
    const nameWrapper = nameInput.closest('.input-input-wrapper')!;
    const expectNameLabelCentered = () => {
      const labelBounds = nameLabel.getBoundingClientRect();
      const inputBounds = nameWrapper.getBoundingClientRect();
      const labelPadding = parseFloat(getComputedStyle(nameLabel).paddingTop);
      expect(Math.abs(labelBounds.top + labelPadding + (labelBounds.height - labelPadding) / 2 - inputBounds.top - inputBounds.height / 2)).toBeLessThanOrEqual(1);
    };
    await expect(nameWrapper).not.toHaveAttribute('data-required');
    expectNameLabelCentered();
    const labelTop = nameLabel.getBoundingClientRect().top - nameInput.getBoundingClientRect().top;
    const fieldGroup = nameInput.closest('.usage-notification-fields')!;
    const initialFieldsHeight = fieldGroup.getBoundingClientRect().height;
    const featureOffset = () => page.getByRole('button', { name: 'Feature', exact: true }).getBoundingClientRect().top - fieldGroup.getBoundingClientRect().top;
    const initialFeatureTop = featureOffset();
    await userEvent.click(page.getByRole('button', { name: 'Save', exact: true }));
    await expect(fieldGroup.getBoundingClientRect().height).toBe(initialFieldsHeight);
    await expect(featureOffset()).toBeCloseTo(initialFeatureTop, 0);
    const nameAlert = page.getByText('Notification Name cannot be empty.');
    await expect(nameAlert).toHaveAttribute('role', 'alert');
    await expect(getComputedStyle(nameAlert).color).toBe('rgb(255, 93, 90)');
    await expect(getComputedStyle(nameAlert).webkitTextFillColor).toBe('rgb(255, 93, 90)');
    const featureAlert = page.getByText('Select a feature.');
    await expect(featureAlert).toHaveAttribute('role', 'alert');
    await expect(getComputedStyle(featureAlert).color).toBe('rgb(255, 93, 90)');
    await expect(Math.abs(nameLabel.getBoundingClientRect().top - nameInput.getBoundingClientRect().top - labelTop)).toBeLessThanOrEqual(1);
    await userEvent.type(nameInput, 'Test notification');
    await expect(page.queryByText('Notification Name cannot be empty.')).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Feature', exact: true }));
    await userEvent.click(page.getByRole('option', { name: 'Webhooks', exact: true }));
    await expect(page.queryByRole('alert')).not.toBeInTheDocument();
    await expect(page.getByRole('button', { name: 'Based on', exact: true })).toBeVisible();
    await expect(page.queryByRole('button', { name: 'Calculation', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Feature', exact: true }));
    await userEvent.click(page.getByRole('option', { name: 'API', exact: true }));
    await expect(page.getByRole('button', { name: 'Based on', exact: true })).toHaveTextContent('Total Free Credit Used');
    await userEvent.click(page.getByRole('button', { name: 'Based on', exact: true }));
    for (const label of ['Total Credit Used per API', 'Count of Credit Used per API', 'Average of Credit Used per API']) {
      await expect(page.getByRole('option', { name: label, exact: true })).toBeInTheDocument();
    }
    for (const [label, explanation] of [
      ['Total Credit Used per API', 'Adds up Credit Used per API'],
      ['Count of Credit Used per API', 'Counts the matching API calls'],
      ['Average of Credit Used per API', 'Calculates the average of Credit Used per API'],
      ['Maximum of Credit Used per API', 'Returns the highest recorded value'],
      ['Minimum of Credit Used per API', 'Returns the lowest recorded value'],
    ]) {
      const info = page.getByRole('option', { name: label, exact: true })
        .querySelector('.usage-notification-measure-info')!;
      await userEvent.hover(info);
      await expect(await page.findByRole('tooltip')).toHaveTextContent(explanation);
      await userEvent.unhover(info);
      await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    }
    await userEvent.click(page.getByRole('button', { name: 'Calculation filter', exact: true }));
    await userEvent.click(within(page.getByRole('listbox', { name: 'Calculation filter' })).getByRole('option', { name: 'Total', exact: true }));
    await expect(page.getByRole('option', { name: 'Total Free Credit Used', exact: true })).toBeInTheDocument();
    await expect(page.queryByRole('option', { name: 'Average of Credit Used per API', exact: true })).not.toBeInTheDocument();
    const basisSearch = page.getByRole('textbox', { name: 'Search options', exact: true });
    await userEvent.type(basisSearch, 'per API');
    await expect(page.getByRole('option', { name: 'Total Credit Used per API', exact: true })).toBeInTheDocument();
    await expect(page.queryByRole('option', { name: 'Total Free Credit Used', exact: true })).not.toBeInTheDocument();
    await userEvent.clear(basisSearch);
    await userEvent.click(page.getByRole('button', { name: 'Calculation filter', exact: true }));
    await userEvent.click(within(page.getByRole('listbox', { name: 'Calculation filter' })).getByRole('option', { name: 'All', exact: true }));
    await expect(page.getByRole('option', { name: 'Count of Credit Used per API', exact: true })).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Calculation filter', exact: true }));
    await userEvent.click(within(page.getByRole('listbox', { name: 'Calculation filter' })).getByRole('option', { name: 'Average', exact: true }));
    await expect(page.queryByRole('option', { name: 'Total Credit Used per API', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('option', { name: 'Average of Credit Used per API', exact: true }));
    await expect(page.getByRole('button', { name: 'Based on', exact: true })).toHaveTextContent('Average of Credit Used per API');
    await expect(page.queryByRole('button', { name: 'Calculation', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Feature', exact: true }));
    await userEvent.click(page.getByRole('option', { name: 'Webhooks', exact: true }));
    await userEvent.click(await page.findByRole('button', { name: 'Select User', exact: true }));
    const directory = within(await page.findByRole('region', { name: 'Available recipients' }));
    await waitFor(() => expect(page.getByText('Email: You can select up to 90 CRM users and add up to 10 additional email addresses. The total number of email recipients cannot exceed 100.')).toBeVisible());
    await userEvent.click(directory.getByRole('button', { name: /Esther Howard/ }));
    await userEvent.click(page.getByRole('button', { name: 'Recipient type' }));
    await userEvent.click(page.getByRole('option', { name: 'Groups', exact: true }));
    await expect(page.getByRole('button', { name: 'Recipient collection' })).toHaveTextContent('Sales Group');
    await expect(within(directory.getByRole('button', { name: /Esther Howard/ })).getByText('Added')).toBeVisible();
    await userEvent.click(directory.getByRole('button', { name: /Jacob Jones/ }));
    await expect(page.getByRole('button', { name: 'Add Additional Recipient', exact: true })).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Done', exact: true }));
    await waitFor(() => expect(page.queryByRole('region', { name: 'Selected recipients' })).not.toBeInTheDocument());
    const recipients = within(page.getByRole('group', { name: 'Send notification to', exact: true }));
    await expect(recipients.getByRole('button', { name: 'Users: 2. Edit selected recipients' })).toBeVisible();
    await expect(recipients.queryByRole('button', { name: /Groups:/ })).not.toBeInTheDocument();
    await userEvent.click(recipients.getByRole('button', { name: 'Edit notification recipients' }));
    const selected = within(await page.findByRole('region', { name: 'Selected recipients' }));
    await expect(selected.getByRole('button', { name: 'Remove Esther Howard' })).toBeInTheDocument();
    const removeJacob = selected.getByRole('button', { name: 'Remove Jacob Jones' });
    removeJacob.focus();
    await waitFor(() => expect(removeJacob).toBeVisible());
    await userEvent.click(removeJacob);
    await userEvent.click(page.getAllByRole('button', { name: 'Cancel', exact: true }).at(-1)!);
    await waitFor(() => expect(recipients.getByRole('button', { name: 'Users: 2. Edit selected recipients' })).toBeVisible());
    await userEvent.click(page.getByRole('switch', { name: 'Toggle external app notifications' }));
    const cliq = within(page.getByRole('group', { name: 'Zoho Cliq recipients' }));
    await userEvent.click(cliq.getByRole('button', { name: 'Select Recipients' }));
    await waitFor(() => expect(page.getByText('Zoho Cliq Notification', { exact: true })).toBeVisible());
    await expect(await page.findByPlaceholderText('Select recipients')).toBeVisible();
    await userEvent.click(page.getAllByRole('button', { name: 'Cancel', exact: true }).at(-1)!);
    await waitFor(() => expect(page.queryByText('Zoho Cliq Notification', { exact: true })).not.toBeInTheDocument());
    await userEvent.click(page.getByRole('checkbox', { name: 'Slack', exact: true }));
    const slack = within(page.getByRole('group', { name: 'Slack recipients' }));
    await userEvent.click(slack.getByRole('button', { name: 'Select Recipients' }));
    await waitFor(() => expect(page.getByText('Slack Notification', { exact: true })).toBeVisible());
    await expect(page.queryByRole('checkbox', { name: 'Notify to users' })).not.toBeInTheDocument();
    await expect(page.queryByRole('checkbox', { name: 'Notify in Channels' })).not.toBeInTheDocument();
    await expect(page.queryByPlaceholderText('Select recipients')).not.toBeInTheDocument();
    await expect(page.queryByText('Select a team first to choose recipients.')).not.toBeInTheDocument();
    await expect(page.getByRole('button', { name: 'Slack team' })).toHaveTextContent('Select');
    const appModal = page.getByText('Slack Notification', { exact: true }).closest('.modal-dialog') as HTMLElement;
    await expect(appModal.style.width).toBe('fit-content');
    await expect(appModal.querySelector('.usage-app-recipients')).toBeNull();
    await userEvent.click(page.getByRole('button', { name: 'Slack team' }));
    await expect(page.queryByRole('option', { name: 'Select', exact: true })).not.toBeInTheDocument();
    await expect(page.getByRole('option', { name: 'Bennett Electronics', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Authorise another team', exact: true })).toBeVisible();
    await userEvent.click(page.getByRole('option', { name: 'scranton store', exact: true }));
    await expect(page.getByPlaceholderText('Select recipients')).toBeEnabled();
    await expect(page.queryByText('Select a team first to choose recipients.')).not.toBeInTheDocument();
    await expect(page.getByRole('checkbox', { name: 'Notify to users' })).toBeEnabled();
    await expect(getComputedStyle(appModal.querySelector('.usage-app-recipients')!).gap).toBe('28px');
    await userEvent.click(page.getByRole('checkbox', { name: 'Notify in Channels' }));
    await expect(page.getByPlaceholderText('Select channels')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getByPlaceholderText('Select channels'));
    await userEvent.click(page.getByRole('option', { name: '#general', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeEnabled();
    await userEvent.click(page.getByRole('button', { name: 'Done', exact: true }));
    await waitFor(() => expect(page.queryByText('Slack Notification', { exact: true })).not.toBeInTheDocument());
    await userEvent.click(slack.getByRole('button', { name: 'Edit Slack recipients' }));
    await waitFor(() => expect(page.getByRole('button', { name: 'Slack team' })).toHaveTextContent('scranton store'));
    await userEvent.click(page.getByRole('button', { name: 'Slack team' }));
    await userEvent.click(page.getByRole('button', { name: 'Authorise another team', exact: true }));
    await expect(page.queryByLabelText('Team name')).not.toBeInTheDocument();
    await expect(page.getByRole('button', { name: 'Slack team' })).toHaveTextContent('scranton store');
    await waitFor(() => expect(page.queryByText('Authorise another team', { exact: true })).not.toBeInTheDocument());
    await userEvent.click(page.getAllByRole('button', { name: 'Cancel', exact: true }).at(-1)!);
    await waitFor(() => expect(page.queryByText('Slack Notification', { exact: true })).not.toBeInTheDocument());
    await userEvent.click(page.getByRole('button', { name: 'Cancel', exact: true }));
  },
  render: (args) => {
    const addExternalAppsVariant = args.externalAppsVariant === 'dropdown';
    const [open, setOpen] = useState(false);
    const [sidebarId, setSidebarId] = useState('admin-tools');
    const [featureFilter, setFeatureFilter] = useState('all');
    const [pageTab, setPageTab] = useState('usage');
    const [sectionTab, setSectionTab] = useState('notifications');
    const [savedRows, setSavedRows] = useState<UsageListRow[]>(() => (args.listState === 'initial' ? INITIAL_USAGE_LIST_ROWS : addExternalAppsVariant ? V2_USAGE_LIST_ROWS : USAGE_LIST_ROWS).map(row => {
      const featureKey = Object.entries(USAGE_FEATURES).find(([, item]) => item.label.toLowerCase() === row.feature.toLowerCase())?.[0];
      const trigger = createUsageTrigger(featureKey);
      // Seed demo rules with real editable criteria, shared by their hover summary.
      if (row.id.startsWith('api-')) {
        const threshold = row.name.split(' ').at(-1)!;
        trigger.mode = threshold.endsWith('%') ? 'pct' : 'val';
        trigger.value = threshold.replace('%', '');
      } else if (row.id === 'functions') { trigger.mode = 'val'; trigger.value = '5000'; }
      else if (row.id === 'data-storage') { trigger.mode = 'pct'; trigger.value = '85'; }
      return { ...row, feature: USAGE_FEATURES[trigger.feature]?.label ?? row.feature, time: '10:30 AM',
        summary: usageTriggerSummary(trigger),
        config: { trigger, recipients: [], pushEmailEnabled: true,
          externalAppsEnabled: !!row.channels?.some(channel => ['Zoho Cliq', 'Slack'].includes(channel)),
          notifyPush: !!row.channels?.includes('Push Notification'), notifyEmail: !!row.channels?.includes('Emails'),
          notifyZohoCliq: !!row.channels?.includes('Zoho Cliq'), notifySlack: !!row.channels?.includes('Slack'),
          users: [], channels: [], message: usageNotificationMessage(trigger) },
      };
    }));
    const [collapsedGroups, setCollapsedGroups] = useState<string[]>(() => args.listState === 'initial' ? ['system'] : []);
    const [statusFilter, setStatusFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [editingId, setEditingId] = useState<string>();
    const isSystemDefined = !!savedRows.find(row => row.id === editingId)?.system;
    const [pendingDelete, setPendingDelete] = useState<UsageListRow>();
    const [successMessage, setSuccessMessage] = useState<string>();
    const [newNotificationId, setNewNotificationId] = useState<string>();
    useEffect(() => {
      if (!successMessage) return;
      const timeout = window.setTimeout(() => setSuccessMessage(undefined), 4000);
      return () => window.clearTimeout(timeout);
    }, [successMessage]);
    useEffect(() => {
      if (!newNotificationId) return;
      const timeout = window.setTimeout(() => {
        setSavedRows(current => current.map(row => row.id === newNotificationId ? { ...row, newlyAdded: false } : row));
        setNewNotificationId(undefined);
      }, 4000);
      return () => window.clearTimeout(timeout);
    }, [newNotificationId]);
    const visibleRows = savedRows.filter(row =>
      (featureFilter === 'all' || row.feature === featureFilter) &&
      (statusFilter === 'all' || row.status === statusFilter) &&
      `${row.name} ${row.feature}`.toLowerCase().includes(search.trim().toLowerCase()));
    const notificationNameId = useId();
    const [notificationName, setNotificationName] = useState('');
    const [nameError, setNameError] = useState(false);

    const [trigger, setTrigger] = useState(() => createUsageTrigger());
    const [criteria, setCriteria] = useState<UsageCriteria>();
    const [triggerError, setTriggerError] = useState<string>();
    const measure = selectedUsageMeasure(trigger);
    const feature = USAGE_FEATURES[trigger.feature];
    const featureError = !!triggerError && !feature;
    const measureError = !!triggerError && !!feature && !feature.blank &&
      (!measure || !measure.aggs.includes(trigger.calculation));
    const updateTrigger = (patch: Partial<typeof trigger>) => {
      setTrigger(current => ({ ...current, ...patch }));
      setTriggerError(undefined);
    };

    // Send notification to
    const [notifyToTags, setNotifyToTags] = useState<UsageRecipient[]>([]);
    const [recipientDialogOpen, setRecipientDialogOpen] = useState(false);

    // Notify via toggles
    const [pushEmailEnabled,    setPushEmailEnabled]    = useState(true);
    const [externalAppsEnabled, setExternalAppsEnabled] = useState(false);

    // Channel checkboxes
    const [notifyPush,     setNotifyPush]     = useState(true);
    const [notifyEmail,    setNotifyEmail]    = useState(true);
    const [notifyZohoCliq, setNotifyZohoCliq] = useState(true);
    const [notifySlack,    setNotifySlack]    = useState(false);
    const [externalAppOrder, setExternalAppOrder] = useState<string[]>([]);
    const removeExternalApp = (app: string) => {
      setExternalAppOrder(current => current.filter(value => value !== app));
      if (app === 'cliq') setNotifyZohoCliq(false);
      else setNotifySlack(false);
    };

    // Message
    const criteriaKey = JSON.stringify(trigger);
    const [messageDraft, setMessageDraft] = useState({ criteriaKey: '', value: '' });
    const message = messageDraft.criteriaKey === criteriaKey
      ? messageDraft.value : usageNotificationMessage(trigger);

    const [emailDialog, setEmailDialog] = useState<'preview' | 'edit'>();
    const [emailTemplate, setEmailTemplate] = useState<TemplateSettings>();
    const emailDefaults: TemplateSettings = {
      sender: 'owner',
      subject: notificationName.trim() || 'Usage limit notification',
      body: USAGE_EMAIL_BODY,
    };

    // Zoho Cliq Notification sub-modal — draft/committed pattern
    const [zohoOpen,           setZohoOpen]           = useState(false);
    const [zohoNotifyUsers,    setZohoNotifyUsers]    = useState(true);
    const [zohoNotifyChannels, setZohoNotifyChannels] = useState(false);
    const [zohoDraftUsers,     setZohoDraftUsers]     = useState<TagItem[]>([]);
    const [zohoDraftChannels,  setZohoDraftChannels]  = useState<TagItem[]>([]);
    const [zohoCommittedUsers,    setZohoCommittedUsers]    = useState<TagItem[]>([]);
    const [zohoCommittedChannels, setZohoCommittedChannels] = useState<TagItem[]>([]);

    const [recipientApp, setRecipientApp] = useState<'Zoho Cliq' | 'Slack'>('Zoho Cliq');
    const [slackCommittedUsers, setSlackCommittedUsers] = useState<TagItem[]>([]);
    const [slackCommittedChannels, setSlackCommittedChannels] = useState<TagItem[]>([]);
    const [slackTeams] = useState([
      { value: 'scranton-store', label: 'scranton store' },
      { value: 'bennett-electronics', label: 'Bennett Electronics' },
    ]);
    const [slackCommittedTeam, setSlackCommittedTeam] = useState('');
    const [slackDraftTeam, setSlackDraftTeam] = useState('');
    const openAppRecipients = (app: 'Zoho Cliq' | 'Slack') => {
      const users = app === 'Slack' ? slackCommittedUsers : zohoCommittedUsers;
      const channels = app === 'Slack' ? slackCommittedChannels : zohoCommittedChannels;
      setRecipientApp(app);
      setSlackDraftTeam(slackCommittedTeam);
      setZohoDraftUsers(users);
      setZohoDraftChannels(channels);
      setZohoNotifyUsers(true);
      setZohoNotifyChannels(channels.length > 0);
      setZohoOpen(true);
    };
    const openZohoModal = () => openAppRecipients('Zoho Cliq');
    const canSaveAppRecipients = (recipientApp !== 'Slack' || !!slackDraftTeam) && (
      (zohoNotifyUsers && zohoDraftUsers.length > 0) ||
      (zohoNotifyChannels && zohoDraftChannels.length > 0)
    );
    const handleZohoDone = () => {
      if (!canSaveAppRecipients) return;
      const users = zohoNotifyUsers ? zohoDraftUsers : [];
      const channels = zohoNotifyChannels ? zohoDraftChannels : [];
      if (recipientApp === 'Slack') {
        setSlackCommittedUsers(users);
        setSlackCommittedChannels(channels);
        setSlackCommittedTeam(slackDraftTeam);
      } else {
        setZohoCommittedUsers(users);
        setZohoCommittedChannels(channels);
      }
      setZohoOpen(false);
    };
    const handleZohoCancel = () => setZohoOpen(false);

    // Whether the Message section should be shown.
    // Hidden only when the ONLY active channel that carries a message is Email
    // (which has its own template), and no push channels are enabled.
    const onlyEmailNotify =
      pushEmailEnabled && notifyEmail && !notifyPush &&
      (!externalAppsEnabled || (!notifyZohoCliq && !notifySlack));
    const showMessage = !onlyEmailNotify;

    const showCriteria = !!measure && !feature?.blank;
    const showWindow = usageWindowApplies(trigger);
    const isRange = ['bt', 'nb'].includes(trigger.comparator);
    const summary = usageTriggerSummary(trigger);
    const whenRowRef = useRef<HTMLDivElement>(null);
    const [content, setContent] = useState<HTMLDivElement | null>(null);
    const [modalWidth, setModalWidth] = useState(625);

    useEffect(() => {
      const dialog = content?.closest('.modal-dialog');
      if (!open || !content || !dialog) return;

      // Hug the widest field, not just When: recipient controls can be wider.
      // Exclude the summary, whose wrapping should follow the modal width.
      const fields = Array.from(content.querySelectorAll<HTMLElement>(
        '[data-usage-field], [data-usage-criteria], input[type="text"], [aria-label="Feature"]',
      ));
      const updateWidth = () => {
        const dialogLeft = dialog.getBoundingClientRect().left;
        const right = Math.max(...fields.map(field => field.getBoundingClientRect().right));
        setModalWidth(Math.ceil(right - dialogLeft + 30));
      };
      const observer = new ResizeObserver(updateWidth);
      fields.forEach(field => observer.observe(field));
      window.addEventListener('resize', updateWidth);
      updateWidth();
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', updateWidth);
      };
    }, [open, content, showCriteria, externalAppsEnabled, pushEmailEnabled, showMessage, criteria]);

    const openEditor = (row?: UsageListRow, clone = false) => {
      if ((row?.system || row?.status === 'Completed') && !clone) return;
      setEditingId(clone ? undefined : row?.id);
      setNotificationName(row ? `${row.name}${clone ? '_Cloned' : ''}` : '');
      const config = row?.config;
      setCriteria(config?.criteria ? { rows: config.criteria.rows.map(item => ({ ...item })), pattern: config.criteria.pattern } : undefined);
      const systemEdit = !!row?.system && !clone;
      const featureKey = Object.entries(USAGE_FEATURES).find(([, item]) => item.label.toLowerCase() === row?.feature.toLowerCase())?.[0];
      setTrigger(config ? { ...config.trigger } : createUsageTrigger(featureKey));
      setNotifyToTags(config?.recipients ?? []);
      setPushEmailEnabled(systemEdit || (config?.pushEmailEnabled ?? true));
      setExternalAppsEnabled(!systemEdit && (config?.externalAppsEnabled ?? !!row?.channels?.some(channel => ['Zoho Cliq', 'Slack'].includes(channel))));
      setNotifyPush(systemEdit || (config?.notifyPush ?? (row ? !!row.channels?.includes('Push Notification') : true)));
      setNotifyEmail(systemEdit || (config?.notifyEmail ?? (row ? !!row.channels?.includes('Emails') : true)));
      setNotifyZohoCliq(config?.notifyZohoCliq ?? (row ? !!row.channels?.includes('Zoho Cliq') : !addExternalAppsVariant));
      setNotifySlack(config?.notifySlack ?? !!row?.channels?.includes('Slack'));
      setExternalAppOrder(config?.externalAppOrder ?? (row?.channels ?? [])
        .filter(channel => channel === 'Zoho Cliq' || channel === 'Slack')
        .map(channel => channel === 'Zoho Cliq' ? 'cliq' : 'slack'));
      setZohoCommittedUsers(config?.users ?? []);
      setZohoCommittedChannels(config?.channels ?? []);
      setSlackCommittedUsers(config?.slackUsers ?? []);
      setSlackCommittedChannels(config?.slackChannels ?? []);
      setSlackCommittedTeam(config?.slackTeam ?? '');
      setMessageDraft(config ? { criteriaKey: JSON.stringify(config.trigger), value: config.message } : { criteriaKey: '', value: '' });
      setEmailTemplate(config?.template);
      setNameError(false);
      setTriggerError(undefined);
      setOpen(true);
    };
    const onRowAction = (action: RowAction, row: UsageListRow) => {
      if (action === 'edit' || action === 'clone') openEditor(row, action === 'clone');
      else if (action === 'delete') { if (!row.system) setPendingDelete(row); }
      else if (row.status !== 'Completed') {
        setSavedRows(current => current.map(item => item.id === row.id
          ? { ...item, status: action === 'pause' ? 'Paused' : 'Active' } : item));
        setSuccessMessage(`${row.name} ${action === 'pause' ? 'disabled' : 'enabled'} successfully.`);
      }
    };
    const columns = usageListColumns(onRowAction, addExternalAppsVariant);

    return (
      <>
        {/* Hide number input spinners globally for this pattern */}
        <style>{`
          .usage-notification-modal {
            max-width: calc(100vw - 32px);
            transition: width 280ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          .usage-notification-modal .modal-body {
            padding-right: 30px;
            overflow-x: hidden;
          }
          @media (prefers-reduced-motion: reduce) {
            .usage-notification-modal { transition: none; }
          }
          .usage-notification-when > * { flex-shrink: 0; }
          .usage-notification-measure-info {
            visibility: hidden;
            color: var(--ds-text-label);
            transform: none;
            scale: none;
          }
          .usage-notification-label-info {
            display: inline-flex;
            align-items: center;
            vertical-align: middle;
            gap: calc(var(--ds-font-size-sm) / 3);
          }
          .usage-notification-message-info {
            display: block;
            color: var(--ds-text-label);
          }
          .usage-notification-message-info > circle:first-child,
          .usage-notification-measure-info > circle:first-child {
            fill: currentColor;
          }
          .dropdown-option:hover .usage-notification-measure-info {
            visibility: visible;
          }
          input[type=number]::-webkit-inner-spin-button,
          input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        `}</style>

        {successMessage && <MessageBox variant="success" className="usage-page__success-alert"
          message={successMessage} onClose={() => setSuccessMessage(undefined)} />}

        <div className="usage-page">
          <aside className="usage-page__sidebar" aria-label="Setup navigation">
            <VerticalTabs variant="setup" searchable width="100%" items={SETUP_MENU_ITEMS}
              activeId={sidebarId} onSelect={setSidebarId} />
          </aside>
          <header className="usage-page__topband"><NextGenTopBand moduleLabel={null} showTerritory={false} /></header>
          <main className="usage-page__workspace" aria-label="Usage limit notifications">
            <Tabs tabs={[{ id: 'admin', label: 'Admin tool' }, { id: 'usage', label: 'Usage Limits' }]}
              activeTab={pageTab} onChange={setPageTab} />
            {pageTab === 'usage' ? <>
              <div className="usage-page__sections">
                <Tabs variant="secondary" tabs={[{ id: 'limits', label: 'Usage Limits' }, { id: 'notifications', label: 'Notification Configurator' }]}
                  activeTab={sectionTab} onChange={setSectionTab} />
              </div>
              {sectionTab === 'notifications' ? <section className="usage-page__content" aria-label="Notification Configurator">
                <div className="usage-page__toolbar">
                  <p>Manage CRM usage limits and events by enabling admins to be notified when required</p>
                </div>
                <div className="usage-page__toolbar">
                  <div className="usage-page__filters">
                    <div className="usage-page__search">
                      <Search aria-hidden="true" />
                      <Input layout="vertical" type="search" width={200} aria-label="Search notifications" placeholder="Search"
                        value={search} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)} />
                      {search && <button type="button" className="usage-page__search-clear dropdown-clear-btn" aria-label="Clear search"
                        onClick={event => { setSearch(''); event.currentTarget.parentElement?.querySelector('input')?.focus(); }}>
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                          <path d="M1 1L7 7M7 1L1 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                      </button>}
                    </div>
                    <Dropdown triggerAriaLabel="Filter notifications by feature" width={150} value={featureFilter}
                      panelStyle={{ width: 'max-content', minWidth: 150, maxWidth: 'calc(100vw - 32px)' }}
                      options={[{ value: 'all', label: 'All Features' }, ...FEATURE_OPTIONS.map(item => ({ value: item.label, label: item.label }))]}
                      onChange={setFeatureFilter} />
                    <Dropdown triggerAriaLabel="Filter notifications by status" width={150} value={statusFilter}
                      options={[{ value: 'all', label: 'All Status' }, ...['Active', 'Paused', 'Completed'].map(status => ({ value: status, label: status }))]}
                      onChange={setStatusFilter} />
                  </div>
                  <Button variant="primary" className="usage-page__create-notification" onClick={() => openEditor()}>Create Notification</Button>
                </div>
                <div className="usage-page__table-region" role="region" aria-label="Notifications table" tabIndex={0}>
                  <SetupTable variant="report" width="100%" columns={columns} rows={visibleRows} emptyMessage="No notifications found"
                    groups={[
                      { id: 'user', label: 'Admin Defined', system: false },
                      { id: 'system', label: 'System Defined', system: true },
                    ].map(group => {
                      const rows = visibleRows.filter(row => !!row.system === group.system);
                      const collapsed = collapsedGroups.includes(group.id);
                      return {
                        id: group.id, rows, collapsed,
                        header: <button type="button" className="usage-page__group" aria-expanded={!collapsed}
                          aria-label={`${group.label}, ${rows.length} notifications`}
                          onClick={() => setCollapsedGroups(current => collapsed
                            ? current.filter(id => id !== group.id) : [...current, group.id])}>
                          <ChevronDownFilled aria-hidden="true" className="usage-page__group-chevron" />
                          <span>{group.label}</span>
                          <span className="usage-page__group-count" aria-hidden="true">{rows.length}</span>
                        </button>,
                      };
                    }).filter(group => group.rows.length > 0)} />
                </div>
              </section> : <section className="usage-page__content"><h1>Usage Limits</h1><p>Configure usage alerts in the Notification Configurator tab.</p></section>}
            </> : <section className="usage-page__content"><h1>Admin tool</h1><p>Select Usage Limits to manage usage notifications.</p></section>}
          </main>
        </div>

        <SortingHat variations={[
          { label: 'Default', storyId: 'work-items-usage-limit-notification--add-external-apps' },
          { label: 'Initial State', storyId: 'work-items-usage-limit-notification--initial-state' },
        ]} />

        {/* ── Zoho Cliq Notification sub-modal ─────────────────────────── */}
        <Modal
          isOpen={zohoOpen}
          title={`${recipientApp} Notification`}
          onClose={handleZohoCancel}
          onCancel={handleZohoCancel}
          onSave={handleZohoDone}
          saveDisabled={!canSaveAppRecipients}
          cancelLabel="Cancel"
          saveLabel="Done"
          width="fit-content"
          className="usage-app-modal"
        >
          <div className="usage-app-modal__content">
            {recipientApp === 'Slack' && <Dropdown label="Team" placeholder="Select" width="100%"
              triggerAriaLabel="Slack team" value={slackDraftTeam}
              options={slackTeams}
              onChange={(team: string) => {
                if (team === slackDraftTeam) return;
                setSlackDraftTeam(team);
                setZohoDraftUsers([]);
                setZohoDraftChannels([]);
              }}
              panelStyle={{ '--usage-slack-team-menu': 1 } as React.CSSProperties}
              footerAction={{ label: 'Authorise another team', icon: null, onClick: () => {} }} />}
            {(recipientApp !== 'Slack' || slackDraftTeam) && <fieldset className="usage-app-recipients">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Checkbox
                label="Notify to users"
                disabled={recipientApp === 'Slack' && !slackDraftTeam}
                checked={zohoNotifyUsers}
                onChange={(e) => setZohoNotifyUsers(e.target.checked)}
              />
              {zohoNotifyUsers && (
                <Tags
                  value={zohoDraftUsers}
                  options={ZOHO_USER_OPTIONS}
                  onChange={setZohoDraftUsers}
                  placeholder="Select recipients"
                  disabled={recipientApp === 'Slack' && !slackDraftTeam}
                  width="100%"
                />
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Checkbox
                label="Notify in Channels"
                disabled={recipientApp === 'Slack' && !slackDraftTeam}
                checked={zohoNotifyChannels}
                onChange={(e) => setZohoNotifyChannels(e.target.checked)}
              />
              {zohoNotifyChannels && (
                <Tags
                  value={zohoDraftChannels}
                  options={ZOHO_CHANNEL_OPTIONS}
                  onChange={setZohoDraftChannels}
                  placeholder="Select channels"
                  disabled={recipientApp === 'Slack' && !slackDraftTeam}
                  width="100%"
                />
              )}
            </div>
            </fieldset>}
          </div>
        </Modal>

        {/* ── Main modal ───────────────────────────────────────────────── */}
        <Modal
          isOpen={open}
          title="Configure Usage Limit Notification"
          className="usage-notification-modal"
          onClose={() => setOpen(false)}
          onCancel={() => setOpen(false)}
          onSave={() => {
            const missingName = !notificationName.trim();
            const error = isSystemDefined ? undefined : validateUsageTrigger(trigger);
            setNameError(missingName);
            setTriggerError(error);
            if (missingName) document.getElementById(notificationNameId)?.focus();
            if (missingName || error) return;
            setNotificationName(notificationName.trim());
            const channels = [
              ...(pushEmailEnabled && notifyPush ? ['Push Notification'] : []),
              ...(pushEmailEnabled && notifyEmail ? ['Emails'] : []),
              ...(externalAppsEnabled && notifyZohoCliq ? ['Zoho Cliq'] : []),
              ...(externalAppsEnabled && notifySlack ? ['Slack'] : []),
            ];
            const existing = savedRows.find(row => row.id === editingId);
            const saved: UsageListRow = {
              ...existing,
              id: editingId ?? `notification-${Date.now()}`, feature: feature.label, name: notificationName.trim(),
              creator: existing?.creator ?? CURRENT_USAGE_USER,
              date: existing?.date ?? new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
              time: existing?.time ?? new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(new Date()),
              modifier: CURRENT_USAGE_USER,
              modifiedDate: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
              modifiedTime: new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(new Date()),
              channels, status: existing?.status ?? 'Active', summary: usageTriggerSummary(trigger),
              config: { trigger: { ...trigger }, criteria, recipients: notifyToTags, pushEmailEnabled, externalAppsEnabled,
                notifyPush, notifyEmail, notifyZohoCliq, notifySlack, externalAppOrder, users: zohoCommittedUsers,
                channels: zohoCommittedChannels, slackUsers: slackCommittedUsers, slackChannels: slackCommittedChannels, slackTeam: slackCommittedTeam,
                message, template: emailTemplate },
            };
            setSavedRows(current => editingId ? current.map(row => row.id === editingId ? saved : row)
              : [{ ...saved, newlyAdded: true }, ...current.map(row => ({ ...row, newlyAdded: false }))]);
            if (!editingId) setNewNotificationId(saved.id);
            setNameError(false);
            setOpen(false);
          }}
          cancelLabel="Cancel"
          saveLabel="Save"
          width={modalWidth}
        >
          <div ref={setContent} style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>

          {/* ── Notification name, feature, condition, and frequency ───── */}
          <div className="usage-notification-fields" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Input
            id={notificationNameId}
            label="Notification Name"
            type="text"
            layout="horizontal"
            columns={`${LABEL_COL} 390px`}
            value={notificationName}
            disabled={isSystemDefined}
            style={isSystemDefined ? { '--_input-disabled-text-color': 'var(--ds-text-base)', WebkitTextFillColor: 'var(--ds-text-base)', opacity: 1 } as React.CSSProperties : undefined}
            aria-required="true"
            aria-invalid={nameError || undefined}
            error={nameError}
            helperText={nameError ? <span role="alert">Notification Name cannot be empty.</span> : undefined}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
              setNotificationName(event.target.value);
              if (event.target.value.trim()) setNameError(false);
            }}
          />
          {!isSystemDefined && <>
          <Dropdown layout="horizontal" label="Feature" columns={`${LABEL_COL} 390px`}
            triggerAriaLabel="Feature" placeholder="Select"
            error={featureError}
            helperText={featureError ? <span role="alert">Select a feature.</span> : undefined}
            options={FEATURE_OPTIONS} value={trigger.feature}
            onChange={(value: string) => { setTrigger(createUsageTrigger(value)); setCriteria(undefined); setTriggerError(undefined); }} />
          {feature && !feature.blank && (
            <>
              <FormRow label="Based on" align="start" labelOffset={7}>
                <div style={{ display: 'flex', alignItems: 'start', flexWrap: 'wrap', gap: 'calc(var(--ds-font-size-base) * 0.6)' }}>
                  <UsageBasisDropdown key={trigger.feature} feature={trigger.feature} error={measureError}
                    value={usageBasisValue(trigger)} onChange={(value: string) => {
                      setTrigger(current => changeUsageBasis(current, value)); setTriggerError(undefined);
                    }} />
                </div>
              </FormRow>
              {measure && <FormRow label="When">
                <div ref={whenRowRef} className="usage-notification-when" style={{ display: 'flex', width: 'max-content', alignItems: 'center', flexWrap: 'nowrap', gap: 'calc(var(--ds-font-size-base) * 0.6)' }}>
                  {!!measure.limits?.length && <Dropdown layout="vertical" triggerAriaLabel="Threshold type" width={150}
                    options={[{ value: 'pct', label: 'Percent' }, { value: 'val', label: 'Value' }]}
                    value={trigger.mode} onChange={(mode: string) => updateTrigger({ mode,
                      value: mode === 'pct' ? '80' : '90000', valueTo: mode === 'pct' ? '100' : '100000' })} />}
                  <Dropdown layout="vertical" triggerAriaLabel="Comparator" width={150}
                    options={COMPARISON_OPTIONS} value={trigger.comparator}
                    onChange={(comparator: string) => updateTrigger({ comparator })} />
                  <Input layout="vertical" type="number" width={150} aria-label={isRange ? 'Threshold from' : 'Threshold value'}
                    min={trigger.mode === 'pct' ? 0.01 : 0} max={trigger.mode === 'pct' ? 500 : undefined}
                    step="any" value={trigger.value} placeholder={isRange ? 'From' : ''}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateTrigger({ value: event.target.value })} />
                  {isRange && <Input layout="vertical" type="number" width={150} aria-label="Threshold to"
                    min={trigger.mode === 'pct' ? 0.01 : 0} max={trigger.mode === 'pct' ? 500 : undefined}
                    step="any" value={trigger.valueTo} placeholder="To"
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateTrigger({ valueTo: event.target.value })} />}
                  {trigger.mode === 'pct' && (measure.limits?.length ?? 0) > 1 && <Dropdown
                    layout="vertical" triggerAriaLabel="Limit" width={150}
                    options={measure.limits!.map(value => ({ value, label: prettyUsageName(value) }))}
                    value={trigger.constant} onChange={(constant: string) => updateTrigger({ constant })} />}
                  {trigger.mode === 'val' && <span style={labelStyle}>{usageValueUnit(trigger)}</span>}
                  {showWindow && <>
                    <span style={labelStyle}>over the last</span>
                    <Input layout="vertical" type="number" width={150} aria-label="Window length"
                      min={1} max={WINDOW_MAX[trigger.windowUnit]} step={1} value={trigger.windowValue}
                      onChange={(event: React.ChangeEvent<HTMLInputElement>) => updateTrigger({ windowValue: event.target.value })} />
                    <Dropdown layout="vertical" triggerAriaLabel="Window unit" width={150} options={WINDOW_OPTIONS}
                      value={trigger.windowUnit} onChange={(windowUnit: string) => updateTrigger({ windowUnit })} />
                  </>}
                </div>
              </FormRow>}
              {measure && (criteria ? <section className="usage-criteria-filter" data-usage-criteria
                aria-label="Criteria Filter">
                <div className="usage-criteria-filter__header">
                  <h3 style={{ ...subHeadingStyle, margin: 0 }}>Criteria Filter</h3>
                  <Button variant="link-red" className="usage-criteria-filter__remove"
                    aria-label="Remove criteria filter" onClick={() => setCriteria(undefined)}>Remove</Button>
                </div>
                <CriteriaBuilder rows={criteria.rows} pattern={criteria.pattern} valueWidth={200}
                  fieldOptions={feature.properties.map(property => ({ value: property.name, label: prettyUsageName(property.name), fieldType: 'number' }))}
                  operatorOptions={COMPARISON_OPTIONS.map(option => ({ ...option,
                    value: option.value === 'bt' ? 'between' : option.value === 'nb' ? 'not_between' : option.value }))}
                  getDefaultOperator={() => 'eq'}
                  onChange={(rows: UsageCriteriaRow[]) => setCriteria(current => current ? { ...current, rows } : current)}
                  onPatternChange={(pattern: string) => setCriteria(current => current ? { ...current, pattern } : current)} />
              </section> : <FormRow label="">
                <Button variant="ghost-blue" onClick={() => setCriteria(newUsageCriteria())}>Add Criteria</Button>
              </FormRow>)}
            </>
          )}
          <FormRow label="Notify once every">
            <Dropdown layout="vertical" triggerAriaLabel="Notify once every" options={INTERVAL_OPTIONS}
              width={390} value={trigger.interval} onChange={(interval: string) => updateTrigger({ interval })} />
          </FormRow>
          </>}
          {summary && <div style={{ paddingLeft: isSystemDefined ? 0 : `calc(${LABEL_COL} + 20px)` }}>
            <div style={{ width: isSystemDefined ? '100%' : 'fit-content',
              maxWidth: 'calc(100% - 30px)', marginRight: 30,
              overflowWrap: 'anywhere', boxSizing: 'border-box',
              padding: 'var(--ds-font-size-base)', border: '1px solid var(--ds-border-subtle)',
              borderRadius: 'calc(var(--ds-font-size-base) * 0.4)', background: 'var(--ds-bg-common-bg)',
              lineHeight: 'var(--ds-line-height-base)',
              color: 'var(--ds-text-base)', fontSize: 'var(--ds-font-size-base)',
              fontFamily: 'var(--ds-font-family-base)' }} aria-live="polite">
              {summary}
            </div>
          </div>}
          {triggerError && !featureError && !measureError && <FormRow label=""><div className="input-root" data-variant="error"><span className="input-helper-text" role="alert">{triggerError}</span></div></FormRow>}
          </div>{/* end first-group */}

          {/* ── Notify via ──────────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={sectionHeadingStyle}>Notify via</h2>

            {/* Push Notification / Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <h3 style={{ ...subHeadingStyle, margin: 0 }}>Push Notification / Email</h3>
                {!isSystemDefined && <Switch
                  checked={pushEmailEnabled}
                  onChange={(e) => setPushEmailEnabled(e.target.checked)}
                  aria-label="Toggle push notification and email"
                />}
              </div>

              {pushEmailEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {!isSystemDefined && <FormRow label="Send notification to">
                    <div className={`usage-recipient-field${notifyToTags.length > 0 ? ' usage-recipient-editable' : ''}`} role="group" aria-label="Send notification to"
                      onClick={(event) => {
                        if (!(event.target instanceof Element) || !event.target.closest('button')) {
                          setRecipientDialogOpen(true);
                        }
                      }}>
                      {notifyToTags.length === 0 ? (
                        <Button variant="default" size="sm" aria-haspopup="dialog" onClick={() => setRecipientDialogOpen(true)}>
                          Select User
                        </Button>
                      ) : (['user', 'group', 'role', 'role-and-subordinates', 'territory', 'territory-and-subterritories', 'email'] as const).map(kind => {
                        const recipients = notifyToTags.filter(recipient => recipient.kind === kind);
                        const label = { user: 'Users', group: 'Groups', role: 'Roles', 'role-and-subordinates': 'Roles and Subordinates', territory: 'Territories', 'territory-and-subterritories': 'Territories and Sub-territories', email: 'Emails' }[kind];
                        return recipients.length > 0 && (
                          <Tooltip key={kind} variant="white" placement="top" maxWidth={320}
                            content={<span className="usage-recipient-preview">
                              <strong>{label} ({recipients.length})</strong>
                              {recipients.map(recipient => <span key={recipient.value}>{recipient.label}</span>)}
                            </span>}>
                            <button type="button" className="tags-tag usage-recipient-count" aria-haspopup="dialog"
                              aria-label={`${label}: ${recipients.length}. Edit selected recipients`}
                              onClick={() => setRecipientDialogOpen(true)}>
                              <span className="tags-tag-label">{label}</span>
                              <span className="tags-tag-count">{recipients.length}</span>
                            </button>
                          </Tooltip>
                        );
                      })}
                      {notifyToTags.length > 0 && <button type="button" className="usage-cliq-edit" aria-label="Edit notification recipients"
                        aria-haspopup="dialog" onClick={() => setRecipientDialogOpen(true)}>
                        <Icon name="CrmEditFilledMd" size={13} />
                      </button>}
                    </div>
                  </FormRow>}

                  <FormRow label="Notify Via" align="start">
                    <div className="usage-notification-channels" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <Checkbox
                        label="Push Notification"
                        disabled={isSystemDefined}
                        checked={notifyPush}
                        onChange={(e) => setNotifyPush(e.target.checked)}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Checkbox
                          label="Email"
                          disabled={isSystemDefined}
                          checked={notifyEmail}
                          onChange={(e) => setNotifyEmail(e.target.checked)}
                        />
                        {/* Preview · Edit Template — only visible when Email is checked */}
                        {notifyEmail && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <button
                            type="button"
                            style={{
                              background: 'none',
                              border:     'none',
                              padding:    0,
                              cursor:     'pointer',
                              fontFamily: 'var(--ds-font-family-base)',
                              fontSize:   'var(--ds-font-size-base)',
                              color:      'var(--ds-text-link)',
                            }}
                            aria-label="Preview email template"
                            aria-haspopup="dialog"
                            onClick={() => setEmailDialog('preview')}
                          >
                            Preview
                          </button>
                          <span aria-hidden="true" style={{
                            display: 'inline-block',
                            width: 4,
                            height: 4,
                            marginInline: 2,
                            flexShrink: 0,
                            borderRadius: '50%',
                            background: 'var(--ds-text-muted)',
                          }} />
                          <button
                            type="button"
                            style={{
                              background: 'none',
                              border:     'none',
                              padding:    0,
                              cursor:     'pointer',
                              fontFamily: 'var(--ds-font-family-base)',
                              fontSize:   'var(--ds-font-size-base)',
                              color:      'var(--ds-text-link)',
                            }}
                            aria-label="Edit email template"
                            aria-haspopup="dialog"
                            onClick={() => setEmailDialog('edit')}
                          >
                            Edit Template
                          </button>
                        </span>}
                      </div>
                    </div>
                  </FormRow>
                </div>
              )}
            </div>

            {/* External apps */}
            {!isSystemDefined && <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {addExternalAppsVariant ? (
                externalAppsEnabled && (notifyZohoCliq || notifySlack) && <h3 style={{ ...subHeadingStyle, margin: 0 }}>External apps</h3>
              ) : <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <h3 style={{ ...subHeadingStyle, margin: 0 }}>External apps</h3>
                <Switch
                  checked={externalAppsEnabled}
                  onChange={(e) => setExternalAppsEnabled(e.target.checked)}
                  aria-label="Toggle external app notifications"
                />
              </div>}

              {externalAppsEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ds-line-height-base)' }}>
                  {(addExternalAppsVariant ? externalAppOrder : ['cliq', 'slack']).map(app => app === 'cliq' ? (
                  (!addExternalAppsVariant || notifyZohoCliq) && <FormRow key={app} label={addExternalAppsVariant ? 'Notify via Zoho Cliq' : 'Notify Via'} align="center">
                    <div className={addExternalAppsVariant ? 'usage-external-app-row' : undefined} style={{ display: 'flex', alignItems: 'center', gap: addExternalAppsVariant ? 'var(--ds-space-6, 6px)' : 12 }}>
                      {/* Keep the checkbox in the original variant only. */}
                      {!addExternalAppsVariant && <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Checkbox
                          label="Zoho Cliq"
                          checked={notifyZohoCliq}
                          onChange={(e) => setNotifyZohoCliq(e.target.checked)}
                        />
                      </div>}
                      <div style={{
                        flex: addExternalAppsVariant ? 1 : undefined,
                        minWidth: 0,
                        opacity:       notifyZohoCliq ? 1 : 0,
                        pointerEvents: notifyZohoCliq ? 'auto' : 'none',
                      }}>
                        <div className={`usage-recipient-field usage-cliq-field${zohoCommittedUsers.length > 0 || zohoCommittedChannels.length > 0 ? ' usage-recipient-editable' : ''}`} role="group" aria-label="Zoho Cliq recipients"
                          onClick={(event) => {
                            if (!(event.target instanceof Element) || !event.target.closest('button')) {
                              openZohoModal();
                            }
                          }}>
                          {zohoCommittedUsers.length === 0 && zohoCommittedChannels.length === 0 && (
                            <Button variant="default" size="sm" aria-haspopup="dialog" onClick={openZohoModal}>
                              Select Recipients
                            </Button>
                          )}
                          {[
                            { label: 'Users', recipients: zohoCommittedUsers },
                            { label: 'Channels', recipients: zohoCommittedChannels },
                          ].map(({ label, recipients }) => recipients.length > 0 && (
                            <Tooltip key={label} variant="white" placement="top" maxWidth={320}
                              content={<span className="usage-recipient-preview">
                                <strong>{label} ({recipients.length})</strong>
                                {recipients.map(recipient => <span key={recipient.value}>{recipient.label}</span>)}
                              </span>}>
                              <button type="button" className="tags-tag usage-recipient-count" aria-haspopup="dialog"
                                aria-label={`${label}: ${recipients.length}. Edit Zoho Cliq recipients`}
                                onClick={openZohoModal}>
                                <span className="tags-tag-label">{label}</span>
                                <span className="tags-tag-count">{recipients.length}</span>
                              </button>
                            </Tooltip>
                          ))}
                          {(zohoCommittedUsers.length > 0 || zohoCommittedChannels.length > 0) && <button type="button" className="usage-cliq-edit" aria-label="Edit Zoho Cliq recipients"
                            aria-haspopup="dialog" onClick={openZohoModal}>
                            <Icon name="CrmEditFilledMd" size={13} />
                          </button>}
                        </div>
                      </div>
                      {addExternalAppsVariant && <button type="button" className="usage-external-app-remove"
                        aria-label="Remove Zoho Cliq" onClick={() => removeExternalApp('cliq')}>
                        <Icon name="CrmMinusRounded" size={16} />
                      </button>}
                    </div>
                  </FormRow>
                  ) : (
                  (!addExternalAppsVariant || notifySlack) && <FormRow key={app} label={addExternalAppsVariant ? 'Notify via Slack' : ''}>
                    <div className={`usage-slack-row${addExternalAppsVariant ? ' usage-external-app-row' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: addExternalAppsVariant ? 'var(--ds-space-6, 6px)' : 12 }}>
                    {!addExternalAppsVariant && <Checkbox
                      label="Slack"
                      checked={notifySlack}
                      onChange={(e) => setNotifySlack(e.target.checked)}
                    />}
                    {notifySlack && <div className={`usage-recipient-field usage-cliq-field${slackCommittedUsers.length || slackCommittedChannels.length ? ' usage-recipient-editable' : ''}`}
                      role="group" aria-label="Slack recipients" onClick={(event) => {
                        if (!(event.target instanceof Element) || !event.target.closest('button')) openAppRecipients('Slack');
                      }}>
                      {!slackCommittedUsers.length && !slackCommittedChannels.length && <Button variant="default" size="sm"
                        aria-haspopup="dialog" onClick={() => openAppRecipients('Slack')}>Select Recipients</Button>}
                      {[
                        { label: 'Users', recipients: slackCommittedUsers },
                        { label: 'Channels', recipients: slackCommittedChannels },
                      ].map(({ label, recipients }) => recipients.length > 0 && <Tooltip key={label}
                        variant="white" placement="top" maxWidth={320}
                        content={<span className="usage-recipient-preview">
                          <strong>{label} ({recipients.length})</strong>
                          {recipients.map(recipient => <span key={recipient.value}>{recipient.label}</span>)}
                        </span>}>
                        <button type="button" className="tags-tag usage-recipient-count" aria-haspopup="dialog"
                          aria-label={`${label}: ${recipients.length}. Edit Slack recipients`} onClick={() => openAppRecipients('Slack')}>
                          <span className="tags-tag-label">{label}</span><span className="tags-tag-count">{recipients.length}</span>
                        </button>
                      </Tooltip>)}
                      {(slackCommittedUsers.length > 0 || slackCommittedChannels.length > 0) && <button type="button"
                        className="usage-cliq-edit" aria-label="Edit Slack recipients" aria-haspopup="dialog"
                        onClick={() => openAppRecipients('Slack')}><Icon name="CrmEditFilledMd" size={13} /></button>}
                    </div>}
                    {addExternalAppsVariant && <button type="button" className="usage-external-app-remove"
                      aria-label="Remove Slack" onClick={() => removeExternalApp('slack')}>
                      <Icon name="CrmMinusRounded" size={16} />
                    </button>}
                    </div>
                  </FormRow>
                  ))}
                </div>
              )}

              {addExternalAppsVariant && !(externalAppsEnabled && notifyZohoCliq && notifySlack) && (
                <div style={{ alignSelf: 'flex-start', marginBlock: -6 }}>
                  <Dropdown
                    width={190}
                    triggerButtonVariant="ghost-blue"
                    triggerAriaLabel="Add External Apps"
                    placeholder="Add External Apps"
                    panelStyle={{ '--dropdown-option-padding-left': '10px' }}
                    value=""
                    showSelectionIndicator={false}
                    options={[
                      ...(!externalAppsEnabled || !notifyZohoCliq ? [{ value: 'cliq', label: 'Zoho Cliq' }] : []),
                      ...(!externalAppsEnabled || !notifySlack ? [{ value: 'slack', label: 'Slack' }] : []),
                    ]}
                    onChange={(app: string) => {
                      setExternalAppOrder(current => !externalAppsEnabled ? [app] : current.includes(app) ? current : [...current, app]);
                      if (!externalAppsEnabled) {
                        setNotifyZohoCliq(app === 'cliq');
                        setNotifySlack(app === 'slack');
                      } else if (app === 'cliq') setNotifyZohoCliq(true);
                      else setNotifySlack(true);
                      setExternalAppsEnabled(true);
                    }}
                  />
                </div>
              )}
            </div>}
          </div>

          {/* ── Message ─────────────────────────────────────────────────── */}
          {showMessage && (
            <FormRow label="Notification message" align="start" labelOffset={7}
              labelInfo="Applicable for both push notifications and external apps">
              <MergeField
                key={criteriaKey}
                aria-label="Notification message"
                layout="vertical"
                variant="multiline"
                width={390}
                defaultValue={message}
                mergeFields={USAGE_MESSAGE_FIELDS}
                hint="Type # to insert merge field"
                onChange={(value: string) => setMessageDraft({ criteriaKey, value })}
              />
            </FormRow>
          )}

          </div>
        </Modal>
        {pendingDelete && <Modal type="alert" variant="error" isOpen title={`Delete "${pendingDelete.name}"`} width={460}
          confirmLabel="Delete" cancelLabel="Cancel"
          onClose={() => setPendingDelete(undefined)} onCancel={() => setPendingDelete(undefined)}
          onSave={() => {
            if (!pendingDelete.system) {
              setSavedRows(current => current.filter(row => row.id !== pendingDelete.id));
              setSuccessMessage(`${pendingDelete.name} deleted successfully.`);
            }
            setPendingDelete(undefined);
          }}
        />}
        {recipientDialogOpen && <UsageRecipientDialog
          value={notifyToTags}
          onClose={() => setRecipientDialogOpen(false)}
          onSave={recipients => { setNotifyToTags(recipients); setRecipientDialogOpen(false); }}
        />}
        {emailDialog && <TemplateDialog
          kind="email"
          title={emailDialog === 'preview' ? 'Usage Notification Email Preview' : 'Edit Email Content'}
          readOnly={emailDialog === 'preview'}
          initial={emailTemplate}
          defaults={emailDefaults}
          mergeFields={USAGE_EMAIL_FIELDS}
          onClose={() => setEmailDialog(undefined)}
          onSave={settings => {
            setEmailTemplate(settings);
            setEmailDialog(undefined);
          }}
        />}
      </>
    );
  },
};

export const AddExternalApps: Story = {
  name: 'V2',
  args: { externalAppsVariant: 'dropdown' },
  render: CreateNotification.render,
  play: async ({ canvasElement }) => {
    if (!navigator.webdriver && !new URLSearchParams(window.location.search).has('playModal')) return;
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(page.getByRole('button', { name: 'Create Notification', exact: true }));
    const messageInfoText = 'Applicable for both push notifications and external apps';
    const messageInfo = page.getByRole('img', { name: messageInfoText });
    await waitFor(() => expect(messageInfo).toBeVisible());
    await expect(messageInfo.getBoundingClientRect().width).toBe(14);
    await expect(messageInfo.getBoundingClientRect().height).toBe(14);
    const messageLabelRect = page.getByText('Notification message', { exact: true }).getBoundingClientRect();
    const messageInfoRect = messageInfo.getBoundingClientRect();
    await expect(Math.abs((messageInfoRect.top + messageInfoRect.height / 2)
      - (messageLabelRect.top + messageLabelRect.height / 2))).toBeLessThanOrEqual(1);
    await expect(getComputedStyle(messageInfo).color).toBe(getComputedStyle(page.getByText('Notification message', { exact: true })).color);
    await expect(getComputedStyle(messageInfo.querySelector('circle')!).fill).toBe(getComputedStyle(messageInfo).color);
    await userEvent.hover(messageInfo);
    await expect(page.getByRole('tooltip')).toHaveTextContent(messageInfoText);
    await expect(page.getByRole('tooltip')).toHaveClass('tooltip-white');
    await userEvent.unhover(messageInfo);
    await expect(page.queryByRole('tooltip')).not.toBeInTheDocument();
    await expect(page.queryByRole('switch', { name: 'Toggle external app notifications' })).not.toBeInTheDocument();
    await expect(page.queryByRole('checkbox', { name: 'Zoho Cliq', exact: true })).not.toBeInTheDocument();
    const addApps = page.getByRole('button', { name: 'Add External Apps', exact: true });
    await expect(addApps).toHaveAttribute('data-variant', 'ghost-blue');
    await userEvent.click(addApps);
    await expect(page.getByRole('option', { name: 'Slack', exact: true })).toBeVisible();
    await userEvent.click(page.getByRole('option', { name: 'Zoho Cliq', exact: true }));
    await expect(page.queryByRole('checkbox', { name: 'Zoho Cliq', exact: true })).not.toBeInTheDocument();
    await expect(page.getByText('Notify via Zoho Cliq', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Remove Zoho Cliq', exact: true })).toBeVisible();
    await expect(page.queryByRole('checkbox', { name: 'Slack', exact: true })).not.toBeInTheDocument();
    const cliq = within(page.getByRole('group', { name: 'Zoho Cliq recipients' }));
    await userEvent.click(cliq.getByRole('button', { name: 'Select Recipients' }));
    await waitFor(() => expect(page.getByText('Zoho Cliq Notification', { exact: true })).toBeVisible());
    await expect(page.getByPlaceholderText('Select recipients').closest('.tags-container')!.getBoundingClientRect().width).toBe(390);
    await userEvent.click(page.getByRole('checkbox', { name: 'Notify in Channels' }));
    await expect(page.getByPlaceholderText('Select channels').closest('.tags-container')!.getBoundingClientRect().width).toBe(390);
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getByPlaceholderText('Select recipients'));
    await userEvent.click(page.getByRole('option', { name: 'Alice Johnson', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeEnabled();
    await userEvent.click(page.getByRole('checkbox', { name: 'Notify to users' }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getByPlaceholderText('Select channels'));
    await userEvent.click(page.getByRole('option', { name: '#general', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeEnabled();
    await userEvent.click(page.getByRole('button', { name: 'Remove #general', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getAllByRole('button', { name: 'Cancel', exact: true }).at(-1)!);
    await waitFor(() => expect(page.queryByText('Zoho Cliq Notification', { exact: true })).not.toBeInTheDocument());
    const heading = page.getByRole('heading', { name: 'External apps', exact: true });
    await expect(heading).toBeVisible();
    const nextAddApps = page.getByRole('button', { name: 'Add External Apps', exact: true });
    await expect(cliq.getByRole('button', { name: 'Select Recipients' }).getBoundingClientRect().bottom)
      .toBeLessThanOrEqual(nextAddApps.getBoundingClientRect().top);
    await expect(Math.abs(heading.getBoundingClientRect().left - nextAddApps.getBoundingClientRect().left)).toBeLessThanOrEqual(1);
    await userEvent.click(nextAddApps);
    await expect(page.queryByRole('option', { name: 'Zoho Cliq', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('option', { name: 'Slack', exact: true }));
    await expect(page.queryByRole('checkbox', { name: 'Slack', exact: true })).not.toBeInTheDocument();
    await expect(page.getByText('Notify via Slack', { exact: true })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Slack recipients' })).toBeVisible();
    await userEvent.click(within(page.getByRole('group', { name: 'Slack recipients' })).getByRole('button', { name: 'Select Recipients' }));
    const teamDropdown = await page.findByRole('button', { name: 'Slack team' });
    await expect(teamDropdown).toHaveTextContent('Select');
    const teamRow = teamDropdown.closest('.dropdown-form-row')!;
    const teamLabel = teamRow.querySelector('.dropdown-label')!;
    await expect(getComputedStyle(teamLabel).textAlign).toBe('right');
    await expect(getComputedStyle(teamRow).columnGap).toBe('20px');
    await expect(teamDropdown.getBoundingClientRect().left - teamLabel.getBoundingClientRect().right).toBeCloseTo(20, 0);
    await expect(teamLabel.getBoundingClientRect().width).toBeLessThan(60);
    await expect(teamDropdown.getBoundingClientRect().height).toBe(34);
    await expect(teamDropdown.getBoundingClientRect().width).toBe(390);
    await expect(page.queryByRole('checkbox', { name: 'Notify to users' })).not.toBeInTheDocument();
    await expect(page.queryByRole('checkbox', { name: 'Notify in Channels' })).not.toBeInTheDocument();
    await expect(page.queryByPlaceholderText('Select recipients')).not.toBeInTheDocument();
    await expect(page.queryByText('Select a team first to choose recipients.')).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Slack team' }));
    await expect(page.getByRole('button', { name: 'Authorise another team', exact: true })).toBeVisible();
    await userEvent.click(page.getByRole('option', { name: 'scranton store', exact: true }));
    await expect(page.getByRole('checkbox', { name: 'Notify to users' })).toBeEnabled();
    await expect(page.getByRole('checkbox', { name: 'Notify in Channels' })).toBeEnabled();
    await expect(page.getByPlaceholderText('Select recipients')).toBeVisible();
    const usersField = page.getByPlaceholderText('Select recipients').closest('.tags-container')!;
    await expect(usersField.getBoundingClientRect().width).toBe(390);
    await expect(usersField.getBoundingClientRect().left).toBe(teamDropdown.getBoundingClientRect().left);
    await userEvent.click(page.getByRole('checkbox', { name: 'Notify in Channels' }));
    await expect(page.getByPlaceholderText('Select channels').closest('.tags-container')!.getBoundingClientRect().width).toBe(390);
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getByPlaceholderText('Select recipients'));
    await userEvent.click(page.getByRole('option', { name: 'Alice Johnson', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeEnabled();
    await userEvent.click(page.getByRole('checkbox', { name: 'Notify to users' }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getByPlaceholderText('Select channels'));
    await userEvent.click(page.getByRole('option', { name: '#general', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeEnabled();
    await userEvent.click(page.getByRole('button', { name: 'Remove #general', exact: true }));
    await expect(page.getByRole('button', { name: 'Done', exact: true })).toBeDisabled();
    await userEvent.click(page.getAllByRole('button', { name: 'Cancel', exact: true }).at(-1)!);
    await waitFor(() => expect(page.queryByText('Slack Notification', { exact: true })).not.toBeInTheDocument());
    await expect(within(heading.parentElement!).getAllByRole('group').map(group => group.getAttribute('aria-label')))
      .toEqual(['Zoho Cliq recipients', 'Slack recipients']);
    await expect(page.queryByRole('button', { name: 'Add External Apps', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Remove Zoho Cliq', exact: true }));
    await expect(page.queryByRole('group', { name: 'Zoho Cliq recipients' })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Add External Apps', exact: true }));
    await expect(page.queryByRole('option', { name: 'Slack', exact: true })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('option', { name: 'Zoho Cliq', exact: true }));
    await expect(page.getByRole('group', { name: 'Zoho Cliq recipients' })).toBeVisible();
    const externalSection = heading.parentElement!;
    await expect(within(externalSection).getAllByRole('group').map(group => group.getAttribute('aria-label')))
      .toEqual(['Slack recipients', 'Zoho Cliq recipients']);
    const pushHeading = page.getByRole('heading', { name: 'Push Notification / Email', level: 3, exact: true });
    await expect(heading.tagName).toBe(pushHeading.tagName);
    const pushSection = pushHeading.parentElement!.parentElement!;
    await expect(getComputedStyle(externalSection).rowGap).toBe(getComputedStyle(pushSection).rowGap);
    await expect(getComputedStyle(heading).marginBottom).toBe('0px');
    const removeSlack = page.getByRole('button', { name: 'Remove Slack', exact: true });
    const slackField = page.getByRole('group', { name: 'Slack recipients' });
    await expect(removeSlack.getBoundingClientRect().left - slackField.getBoundingClientRect().right).toBeCloseTo(6, 0);
    const cliqField = page.getByRole('group', { name: 'Zoho Cliq recipients' });
    await expect(cliqField.getBoundingClientRect().top - slackField.getBoundingClientRect().bottom).toBeCloseTo(20, 0);
    const messageHint = page.getByText('Type # to insert merge field', { exact: true });
    const labelColor = getComputedStyle(page.getByText('Notify via Zoho Cliq', { exact: true })).color;
    await expect(getComputedStyle(messageHint).color).toBe(labelColor);
    await expect(page.getByRole('button', { name: 'Remove Zoho Cliq' }).getBoundingClientRect().left - cliqField.getBoundingClientRect().right).toBeCloseTo(6, 0);
    await userEvent.click(removeSlack);
    await expect(page.queryByRole('group', { name: 'Slack recipients' })).not.toBeInTheDocument();
    await userEvent.click(page.getByRole('button', { name: 'Remove Zoho Cliq', exact: true }));
    await expect(page.queryByRole('heading', { name: 'External apps', exact: true })).not.toBeInTheDocument();
    await expect(page.getByRole('button', { name: 'Add External Apps', exact: true })).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Cancel', exact: true }));
    const primaryTabs = canvasElement.querySelector('.usage-page__workspace > .tabs-tab-bar')!;
    await expect(within(primaryTabs as HTMLElement).getAllByRole('tab').map(tab => tab.textContent)).toEqual(['Admin tool', 'Usage Limits']);
    const firstName = page.getByRole('button', { name: 'Reached add-on limit 60%', exact: true });
    const { page: browserPage } = await import('vitest/browser');
    const nameCell = firstName.closest('.usage-page__name-cell')!;
    const summaryTrigger = nameCell.querySelector('.usage-page__summary-tooltip')!;
    await browserPage.elementLocator(primaryTabs).hover();
    await expect(summaryTrigger).not.toBeVisible();
    await browserPage.elementLocator(firstName).hover();
    await expect(summaryTrigger).toBeVisible();
    await userEvent.hover(firstName);
    const nameIsTruncated = firstName.scrollWidth > firstName.clientWidth;
    if (nameIsTruncated) {
      await expect(await page.findByRole('tooltip')).toHaveTextContent(firstName.textContent!);
    } else {
      await expect(page.queryByRole('tooltip')).not.toBeInTheDocument();
    }
    await userEvent.unhover(firstName);
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    firstName.focus();
    const summaryIcon = nameCell.querySelector('.usage-page__summary-info')!;
    const iconBounds = summaryIcon.getBoundingClientRect();
    const nameBounds = firstName.getBoundingClientRect();
    await expect(iconBounds.width).toBe(16);
    await expect(iconBounds.height).toBe(16);
    await expect(Math.abs(iconBounds.top + iconBounds.height / 2 - nameBounds.top - nameBounds.height / 2)).toBeLessThanOrEqual(1);
    await expect(summaryIcon.querySelector('circle')).toHaveAttribute('stroke', 'currentColor');
    await expect(summaryIcon).toHaveAttribute('fill', 'none');
    await userEvent.hover(summaryIcon);
    const summaryTooltip = await page.findByRole('tooltip');
    await expect(summaryTooltip).toHaveTextContent('60');
    await expect(within(summaryTooltip).getByText('Trigger Summary', { exact: true })).toBeVisible();
    await expect(within(summaryTooltip).getByText('Created', { exact: true })).toBeVisible();
    await expect(summaryTooltip).toHaveTextContent('Priya Nair on Jul 3, 2026');
    const summarySections = summaryTooltip.querySelectorAll('.usage-page__audit-details > span');
    await expect(summarySections).toHaveLength(2);
    for (const heading of summaryTooltip.querySelectorAll('strong')) {
      await expect(getComputedStyle(heading).fontWeight).toBe('600');
    }
    await expect(summarySections[1].getBoundingClientRect().top).toBeGreaterThan(summarySections[0].getBoundingClientRect().bottom);
    await userEvent.unhover(summaryIcon);
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    const row = firstName.closest('tr')!;
    const actions = within(row).getByRole('button', { name: 'More options for Reached add-on limit 60%' });
    await userEvent.hover(row);
    await userEvent.click(actions);
    await userEvent.click(page.getByRole('option', { name: 'Disable', exact: true }));
    await waitFor(() => expect(page.getByText('Reached add-on limit 60% disabled successfully.')).toBeVisible());
    await expect(within(row).getByRole('switch', { name: 'Enable Reached add-on limit 60%' })).not.toBeChecked();
    await userEvent.click(actions);
    await userEvent.click(page.getByRole('option', { name: 'Enable', exact: true }));
    await waitFor(() => expect(page.getByText('Reached add-on limit 60% enabled successfully.')).toBeVisible());
    await expect(within(row).getByRole('switch', { name: 'Enable Reached add-on limit 60%' })).toBeChecked();
    await userEvent.click(actions);
    await userEvent.click(page.getByRole('option', { name: 'Clone', exact: true }));
    await userEvent.click(page.getByRole('button', { name: 'Save', exact: true }));
    const newName = page.getByRole('button', { name: 'Reached add-on limit 60%_Cloned', exact: true });
    const newRow = newName.closest('tr')!;
    await expect(newRow).toBe(canvasElement.querySelector('.table-report tbody tr:not(.table-report-group)'));
    const newCell = newName.closest('td')!;
    await expect(getComputedStyle(newCell).backgroundColor).toBe('rgb(253, 250, 222)');
    const highlight = newCell.getAnimations()[0];
    await expect(highlight).toBeDefined();
    await expect(highlight.effect!.getTiming().duration).toBe(4000);
    highlight.currentTime = 3000;
    await expect(getComputedStyle(newCell).backgroundColor).not.toBe('rgb(253, 250, 222)');
    await expect(getComputedStyle(newCell).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await waitFor(() => expect(newRow.querySelector('[data-new-notification]')).toBeNull(), { timeout: 6000 });
    await expect(getComputedStyle(newCell).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  },
};

export const InitialState: Story = {
  args: { externalAppsVariant: 'dropdown', listState: 'initial' },
  render: CreateNotification.render,
  play: async ({ canvasElement }) => {
    if (!navigator.webdriver && !new URLSearchParams(window.location.search).has('playModal')) return;
    const page = within(canvasElement);
    const group = page.getByRole('button', { name: 'System Defined, 47 notifications' });
    await expect(group).toBeVisible();
    await expect(page.queryByRole('button', { name: /Admin Defined, / })).not.toBeInTheDocument();
    await expect(group.querySelector('.usage-page__group-count')).toHaveTextContent('47');
    await expect(getComputedStyle(group.querySelector('.usage-page__group-count')!).fontSize).toBe('12px');
    await expect(getComputedStyle(group.closest('td')!).borderBottomWidth).toBe('0px');
    await expect(group).toHaveAttribute('aria-expanded', 'false');
    await expect(page.queryByRole('button', { name: 'API usage reached 60%', exact: true })).not.toBeInTheDocument();
    await userEvent.click(group);
    await waitFor(() => expect(page.getByRole('button', { name: 'API usage reached 60%', exact: true })).toBeVisible());
    await userEvent.click(group);
    await waitFor(() => expect(page.getByText('API usage reached 60%', { exact: true })).not.toBeVisible());
  },
};
