import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { MessageBox } from '../MessageBox/MessageBox';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Input } from '../Input/Input';
import { Icon } from './Icon';
import './IconGallery.css';
import { iconMap } from './iconMap';
import { crmIconMetadata } from '../../foundations/icons/CrmCatalog';
import { industryIconMetadata } from '../../foundations/icons/industryIcons';
import { Tooltip } from '../Tooltip/Tooltip';
import type { IconName } from './iconMap';
import {
  AlertError, AlertInfo, AlertSuccess, AlertWarning,
  Check, ChevronDownFilled, Close, CloseSmall, CompanyAvatar, CriteriaMinus, CriteriaPlus,
  Edit, GroupAvatar, HelpCircle, ImageAvatar, Info, Lock, More, ResizeHandle, Search, UserAvatar,
  UserAvatarDark, GroupAvatarDark, CompanyAvatarDark, ImageAvatarDark,
  Folder, SidebarCollapse, ChevronUp,
  ModuleLeads, ModuleContacts, ModuleAccounts, ModuleDeals, ModuleForecasts,
  ModuleSolutions, ModuleProducts, ModuleCases, ModuleActivities, ModuleMeeting,
  ModuleReports, ModuleHome, ModuleDocs, ModuleSocial, ModuleCustom, ModuleMyJobs, ModuleAnalytics,
  Bell, CalendarIcon, Settings, BentoMenu, ZiaAI, AppMarket,
  WmsMotivator, WmsReminder, WmsZia, WmsComment, WmsAnnouncements,
  WmsChat, WmsChannel, WmsNotes, WmsUsers,
  RtBold, RtItalic, RtUnderline, RtStrikethrough, RtSubscript,
  RtFontColor, RtBgColor,
  RtAlignLeft, RtAlignCenter, RtAlignRight, RtAlignJustify,
  RtBulletList, RtIndentRight, RtLineHeight,
  RtImage, RtUnlink, RtTable, RtEvenHeight,
  RtBlockquote, RtCode, RtSpellCheck, RtQuote, RtChecklist,
  RtCopyright, RtClearFormat, RtExpand, RtEmoji,
} from '../../foundations/icons/Icons';

// ─────────────────────────────────────────────────────────────────────────────
// Gallery helpers — derived from the central registry (always in sync)
// ─────────────────────────────────────────────────────────────────────────────

const galleryIcons = (Object.keys(iconMap) as IconName[]).sort();

type CopyFeedback = { message: string; variant: 'success' | 'error' };

function CopyIconId({ name, onFeedback }: { name: string; onFeedback: (feedback: CopyFeedback) => void }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(name);
      onFeedback({ message: 'Copied', variant: 'success' });
    } catch {
      onFeedback({ message: `Could not copy ${name}. Please copy the ID below manually.`, variant: 'error' });
    }
  }

  return (
    <button
      type="button"
      aria-label={`Copy icon ID: ${name}`}
      className="icon-gallery-copy"
      title="Copy icon ID"
      onClick={copy}
      style={{
        position: 'absolute', top: 4, right: 4, padding: 5,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '1px solid var(--ds-components-input-default-outline)',
        borderRadius: 4, background: 'var(--ds-bg-common-card)',
        color: 'var(--ds-text-label)', cursor: 'pointer',
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
        <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
        <path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" />
      </svg>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// ─────────────────────────────────────────────────────────────────────────────

const meta: Meta<typeof Icon> = {
  title: 'Design System/Foundations/Icons',
  component: Icon,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: [
          'Renders a design-system icon from the central registry (`iconMap.ts`).',
          'Source: crm-icon-library Figma file (node 91-19).',
          'Icons: AlertError · AlertInfo · AlertSuccess · AlertWarning · Check · ChevronDownFilled · Close · CloseSmall · CompanyAvatar · CriteriaMinus · CriteriaPlus · Edit · GroupAvatar · HelpCircle · ImageAvatar · Info · Lock · More · ResizeHandle · Search · UserAvatar.',
          'Line icons use `currentColor`. Alert icons use fixed Figma brand colors.',
        ].join(' '),
      },
    },
  },
  argTypes: {
    name: {
      control: 'select',
      options: galleryIcons,
      description: 'Icon to render — must match a key in `iconMap`',
      table: { category: 'Core' },
    },
    size: {
      control: { type: 'number', min: 12, max: 64, step: 4 },
      description: 'Width and height in px — icon scales proportionally',
      table: { category: 'Core', defaultValue: { summary: '16' } },
    },
    className: {
      control: 'text',
      description: 'CSS class applied to the SVG element (use for color via currentColor)',
      table: { category: 'Styling' },
    },
    title: {
      control: 'text',
      description: 'Accessible label — applied as aria-label; turns the icon into role="img"',
      table: { category: 'Accessibility' },
    },
    'aria-label': {
      control: 'text',
      description: 'Explicit aria-label — overrides title',
      table: { category: 'Accessibility' },
    },
    'aria-hidden': {
      control: 'boolean',
      description: 'Override auto aria-hidden (true by default for decorative icons)',
      table: { category: 'Accessibility' },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

// ─────────────────────────────────────────────────────────────────────────────
// Playground — single icon with live controls
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Interactive playground — use the controls panel to change the icon name and size.
 */
export const Playground: Story = {
  name: 'Playground',
  args: {
    name: 'Info',
    size: 24,
  },
  render: (args) => (
    <div style={{ color: 'var(--ds-text-base)' }}>
      <Icon {...args} />
    </div>
  ),
};

export const CrmOnboarding: Story = {
  name: 'CRM Onboarding',
  args: { name: 'CrmOnboarding', size: 36, 'aria-label': 'CRM Onboarding' },
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'CRM Onboarding' });
    await expect(icon.querySelector('rect')).toHaveAttribute('fill', '#EDF6FF');
    await expect(icon.querySelector('g')).toHaveAttribute('stroke', '#6366ED');
  },
};

/** Only the two requested icons from the CRM Icon Help document. */
export const MobileAndEmail: Story = {
  name: 'Mobile and Email',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Mobile and Email imported from the CRM Icon Help document (zcicn-mobile and zcicn-emails). Assets are bundled locally; no internal server is required at runtime. Shown at 16, 20, and 24px.',
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--ds-line-height-base)', color: 'var(--ds-text-base)', fontFamily: 'var(--ds-font-family-base)' }}>
      {(['Mobile', 'Email'] as const).map((name) => (
        <div key={name}>
          <p>{name}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ds-line-height-base)' }}>
            {[16, 20, 24].map((size) => (
              <Icon key={size} name={name} size={size} aria-label={`${name} ${size}px`} />
            ))}
          </div>
          <Icon name={name} size={16} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    for (const name of ['Mobile', 'Email']) {
      for (const size of [16, 20, 24]) {
        const icon = canvas.getByRole('img', { name: `${name} ${size}px` });
        await expect(icon).toHaveAttribute('width', String(size));
        await expect(icon).toHaveAttribute('height', String(size));
        await expect(icon.querySelector('path')).not.toBeNull();
        await expect(icon.querySelector('use')).toBeNull();
      }
    }
    await expect(canvasElement.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Gallery — every registered icon
// ─────────────────────────────────────────────────────────────────────────────

/**
 * All registered icons displayed in a responsive grid.
 * Automatically reflects iconMap — add a new entry there and it appears here.
 */
export const Gallery: Story = {
  name: 'Gallery',
  parameters: { controls: { disable: true } },
  render: function GalleryRender() {
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(0);
    const [feedback, setFeedback] = useState<CopyFeedback | null>(null);
    useEffect(() => {
      if (!feedback) return;
      const timeout = window.setTimeout(() => setFeedback(null), 3000);
      return () => window.clearTimeout(timeout);
    }, [feedback]);
    const pageSize = 120;
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filteredIcons = galleryIcons.filter((name) => {
      const keywords = industryIconMetadata[name]?.keywords ?? crmIconMetadata[name]?.keywords ?? '';
      return terms.every(term => `${name} ${keywords}`.toLowerCase().includes(term));
    });
    const shownIcons = filteredIcons.slice(page * pageSize, (page + 1) * pageSize);

    return (
    <div style={{ fontFamily: 'var(--ds-font-family-base)', width: '800px', maxWidth: '100%' }}>
      {feedback && <MessageBox variant={feedback.variant} message={feedback.message}
        onClose={() => setFeedback(null)}
        style={{ position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 10000, maxWidth: 'calc(100vw - 32px)' }} />}
      <Input
        type="search"
        label="Search icons"
        layout="vertical"
        width="100%"
        placeholder="Search icons by name or keyword"
        value={query}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => { setQuery(event.target.value); setPage(0); }}
      />
      <p role="status" style={{
        fontSize: 'var(--ds-font-size-base)',
        color: 'var(--ds-text-label)',
        marginBlock: 'var(--ds-line-height-base)',
      }}>
        {filteredIcons.length} of {galleryIcons.length} icons
      </p>
      {filteredIcons.length === 0 && (
        <p style={{ color: 'var(--ds-text-base)' }}>No icons found. Try another name.</p>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))',
        gap: '8px',
        width: '800px',
        maxWidth: '100%',
      }}>
        {shownIcons.map((name) => {
          const GalleryIcon = iconMap[name];
          const dimensions = crmIconMetadata[name];
          const scale = dimensions ? Math.min(1, 64 / Math.max(dimensions.width, dimensions.height)) : 1;
          return (
          <Tooltip key={name} content={industryIconMetadata[name]
            ? `${name} · Keywords: ${industryIconMetadata[name].keywords}`
            : name} variant="black" placement="top" followCursor wrapperStyle={{ display: 'block', minWidth: 0 }}>
          <div
            className="icon-gallery-tile"
            tabIndex={0}
            aria-label={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              width: '100%',
              aspectRatio: '1',
              boxSizing: 'border-box',
              padding: '8px',
              border: '1px solid var(--ds-components-input-default-outline)',
              borderRadius: '8px',
              background: 'var(--ds-bg-common-card)',
              color: 'var(--ds-text-base)',
              cursor: 'default',
              transition: 'background 120ms',
            }}
          >
            <GalleryIcon
              width={dimensions ? dimensions.width * scale : undefined}
              height={dimensions ? dimensions.height * scale : undefined}
              aria-hidden="true"
              style={{ flexShrink: 0, maxWidth: 64, maxHeight: 64, objectFit: 'contain' }}
            />
            <CopyIconId name={name} onFeedback={setFeedback} />
          </div>
          </Tooltip>
          );
        })}
      </div>
      <nav aria-label="Icon gallery pages" style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 16 }}>
        <button type="button" disabled={page === 0} onClick={() => setPage(value => value - 1)}>Previous</button>
        <span>Page {page + 1} of {Math.max(1, Math.ceil(filteredIcons.length / pageSize))}</span>
        <button type="button" disabled={(page + 1) * pageSize >= filteredIcons.length} onClick={() => setPage(value => value + 1)}>Next</button>
      </nav>
    </div>
    );
  },
};

/** Search checks run separately so browsing Gallery never types automatically. */
export const GallerySearch: Story = {
  ...Gallery,
  name: 'Gallery Search',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', { name: 'Search icons' });
    await userEvent.type(search, '  mObIlE  ');
    const mobileTile = canvas.getByLabelText('Mobile', { exact: true });
    const mobileCopy = within(mobileTile).getByRole('button', { name: 'Copy icon ID: Mobile' });
    await expect(mobileTile).toHaveTextContent('');
    await expect(mobileCopy).toHaveStyle({ opacity: '0' });
    const tileBounds = mobileTile.getBoundingClientRect();
    await expect(tileBounds.width).toBeCloseTo(tileBounds.height, 1);
    mobileTile.focus();
    await expect(mobileCopy).toHaveStyle({ opacity: '1' });
    await userEvent.click(search);
    await expect(mobileCopy).toHaveStyle({ opacity: '0' });
    await expect(canvas.queryByText('Email', { exact: true })).not.toBeInTheDocument();
    await userEvent.clear(search);
    await userEvent.type(search, 'no-matching-icon');
    await expect(canvas.getByText('No icons found. Try another name.')).toBeVisible();
    await userEvent.clear(search);
    await userEvent.type(search, 'CrmArrowBack');
    const nativeIcon = canvas.getByLabelText('CrmArrowBack', { exact: true }).querySelector('svg');
    await expect(nativeIcon).toHaveAttribute('width', String(crmIconMetadata.CrmArrowBack.width));
    await expect(nativeIcon).toHaveAttribute('height', String(crmIconMetadata.CrmArrowBack.height));
    const largeName = galleryIcons.find(name => {
      const dimensions = crmIconMetadata[name];
      return dimensions && Math.max(dimensions.width, dimensions.height) > 64;
    });
    if (largeName) {
      await userEvent.clear(search);
      await userEvent.type(search, largeName);
      const largeIcon = canvas.getByLabelText(largeName, { exact: true }).querySelector('svg')!;
      const bounds = largeIcon.getBoundingClientRect();
      await expect(Math.max(bounds.width, bounds.height)).toBeLessThanOrEqual(64);
      const dimensions = crmIconMetadata[largeName];
      await expect(bounds.width / bounds.height).toBeCloseTo(dimensions.width / dimensions.height, 1);
    }
    await userEvent.clear(search);
    await userEvent.type(search, 'arrow sort');
    const tile = canvas.getByLabelText('CrmArrowSort', { exact: true });
    await expect(tile).toHaveTextContent('');
    const copyButton = within(tile).getByRole('button', { name: 'Copy icon ID: CrmArrowSort' });
    await expect(copyButton).toHaveStyle({ opacity: '0' });
    await userEvent.hover(tile);
    tile.focus();
    await expect(copyButton).toHaveStyle({ opacity: '1' });
    const tooltip = await within(canvasElement.ownerDocument.body).findByRole('tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveTextContent('CrmArrowSort');
    await userEvent.unhover(tile);
    await userEvent.clear(search);
    await userEvent.type(search, 'Email');
    await expect(canvas.getByLabelText('Email', { exact: true })).toHaveTextContent('');
    await userEvent.clear(search);
    await userEvent.type(search, 'auscultation');
    const industryTile = canvas.getByLabelText('IndustryStethoscope', { exact: true });
    await expect(industryTile).toHaveTextContent('');
    await userEvent.hover(industryTile);
    const industryTooltip = await within(canvasElement.ownerDocument.body).findByRole('tooltip');
    await expect(industryTooltip).toHaveTextContent('Keywords:');
    await expect(industryTooltip).toHaveTextContent('auscultation');
    await userEvent.click(search);
    await userEvent.clear(search);
    await expect(canvas.getByRole('status')).toHaveTextContent(`${galleryIcons.length} of ${galleryIcons.length} icons`);
  },
};

export const GalleryCopy: Story = {
  ...Gallery,
  name: 'Gallery Copy',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', { name: 'Search icons' });
    await userEvent.type(search, 'Mobile');
    const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    let copied = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (value: string) => { copied = value; } },
    });
    try {
      const copyButton = canvas.getByRole('button', { name: 'Copy icon ID: Mobile', exact: true });
      const copyArtwork = copyButton.innerHTML;
      copyButton.focus();
      await userEvent.click(copyButton);
      await expect(copied).toBe('Mobile');
      await waitFor(() => expect(canvas.getByText('Copied', { exact: true })).toBeVisible());
      await expect(copyButton.innerHTML).toBe(copyArtwork);
      await userEvent.click(canvas.getByRole('button', { name: 'Dismiss', exact: true }));
      await expect(canvas.queryByText('Copied', { exact: true })).not.toBeInTheDocument();
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => { throw new Error('Clipboard denied'); } },
      });
      copyButton.focus();
      await userEvent.click(copyButton);
      await waitFor(() => expect(canvas.getByText('Could not copy Mobile. Please copy the ID below manually.')).toBeVisible());
    } finally {
      if (clipboardDescriptor) Object.defineProperty(navigator, 'clipboard', clipboardDescriptor);
      else Reflect.deleteProperty(navigator, 'clipboard');
    }
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Size scale
// ─────────────────────────────────────────────────────────────────────────────

/** Common size steps — 12 · 16 · 20 · 24 · 32 · 48. */
export const Sizes: Story = {
  name: 'Size Scale',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      color: 'var(--ds-text-base)',
      fontFamily: 'var(--ds-font-family-base)',
    }}>
      {([12, 16, 20, 24, 32, 48] as const).map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <Icon name="Info" size={size} />
          <span style={{ fontSize: '11px', color: 'var(--ds-text-label)' }}>{size}px</span>
        </div>
      ))}
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Color
// ─────────────────────────────────────────────────────────────────────────────

/** Icons inherit `currentColor` — wrap with any color to change them. */
export const Colors: Story = {
  name: 'Color Inheritance',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      fontFamily: 'var(--ds-font-family-base)',
    }}>
      {([
        ['var(--ds-text-base)',   'Base'],
        ['var(--ds-text-label)',  'Label'],
        ['#5464F2',               'Primary'],
        ['#FF5D5A',               'Error'],
        ['#F5A623',               'Warning'],
        ['#2ECC71',               'Success'],
      ] as const).map(([color, label]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color }}>
          <Icon name="Lock" size={20} />
          <span style={{ fontSize: '11px' }}>{label}</span>
        </div>
      ))}
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Alert icons — fixed Figma brand colors (not currentColor)
// ─────────────────────────────────────────────────────────────────────────────

/** Alert icons use hardcoded brand colors matching the Figma design. They cannot be recolored via CSS `color`. */
export const AlertIcons: Story = {
  name: 'Alert Icons',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      fontFamily: 'var(--ds-font-family-base)',
    }}>
      {([
        [AlertSuccess, 'AlertSuccess', '#12AA67'],
        [AlertError,   'AlertError',   '#FF5D5A'],
        [AlertWarning, 'AlertWarning', '#F18E0A'],
        [AlertInfo,    'AlertInfo',    '#24CBB7'],
      ] as const).map(([Comp, label, color]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <Comp />
          <span style={{ fontSize: '11px', color: 'var(--ds-text-label)', textAlign: 'center' }}>{label}</span>
          <span style={{ fontSize: '10px', color, fontWeight: 600 }}>{color}</span>
        </div>
      ))}
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// UI icons — currentColor (line icons)
// ─────────────────────────────────────────────────────────────────────────────

/** Small line icons that inherit color from `currentColor`. */
export const LineIcons: Story = {
  name: 'Line Icons',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      fontFamily: 'var(--ds-font-family-base)',
      color: 'var(--ds-text-base)',
    }}>
      {([
        [Check,             'Check',             11],
        [ChevronDownFilled, 'ChevronDownFilled',  10],
        [Close,             'Close',               8],
        [CloseSmall,        'CloseSmall',           8],
        [CriteriaMinus,     'CriteriaMinus',       16],
        [CriteriaPlus,      'CriteriaPlus',        16],
        [Edit,              'Edit',                12],
        [HelpCircle,        'HelpCircle',          16],
        [Info,              'Info',                18],
        [Lock,              'Lock',                16],
        [More,              'More',                16],
        [ResizeHandle,      'ResizeHandle',        10],
        [Search,            'Search',              14],
      ] as const).map(([Comp, label, size]) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <Comp width={size} height={size} />
          <span style={{ fontSize: '11px', color: 'var(--ds-text-label)', textAlign: 'center' }}>{label}</span>
        </div>
      ))}
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Avatar icons — fixed colors, 80×80
// ─────────────────────────────────────────────────────────────────────────────

/** Avatar placeholder icons — fixed Figma colors, not recolorable via currentColor. */
export const AvatarIcons: Story = {
  name: 'Avatar Icons',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ fontFamily: 'var(--ds-font-family-base)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {([
          [UserAvatar,    'UserAvatar'],
          [GroupAvatar,   'GroupAvatar'],
          [CompanyAvatar, 'CompanyAvatar'],
          [ImageAvatar,   'ImageAvatar'],
        ] as const).map(([Comp, label]) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <Comp width={48} height={48} />
            <span style={{ fontSize: '11px', color: 'var(--ds-text-label)', textAlign: 'center' }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {([
          [UserAvatarDark,    'UserAvatarDark'],
          [GroupAvatarDark,   'GroupAvatarDark'],
          [CompanyAvatarDark, 'CompanyAvatarDark'],
          [ImageAvatarDark,   'ImageAvatarDark'],
        ] as const).map(([Comp, label]) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <Comp width={48} height={48} />
            <span style={{ fontSize: '11px', color: 'var(--ds-text-label)', textAlign: 'center' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Accessibility
// ─────────────────────────────────────────────────────────────────────────────

/** Decorative icons get aria-hidden="true" automatically. Meaningful icons need a label. */
export const Accessibility: Story = {
  name: 'Accessibility',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      fontFamily: 'var(--ds-font-family-base)',
      fontSize: '14px',
      color: 'var(--ds-text-base)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon name="Info" size={16} />
        <span>Decorative — aria-hidden="true" applied automatically (no label needed)</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon name="Lock" size={16} aria-label="Locked" />
        <span>Meaningful — role="img" aria-label="Locked" (screen readers announce it)</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon name="Search" size={16} title="Search records" />
        <span>Meaningful via title — same effect as aria-label</span>
      </div>
    </div>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// Full icon gallery — every icon component, organized by category
// ─────────────────────────────────────────────────────────────────────────────

const CELL_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  padding: '18px 8px 12px',
  border: '1px solid var(--ds-components-input-default-outline)',
  borderRadius: '8px',
  background: 'var(--ds-bg-common-card)',
  cursor: 'default',
};

const LABEL_STYLE: React.CSSProperties = {
  fontSize: '10px',
  color: 'var(--ds-text-label)',
  textAlign: 'center',
  lineHeight: '13px',
  wordBreak: 'break-word',
  maxWidth: '80px',
};

const GRID_STYLE: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
  gap: '8px',
};

const SECTION_LABEL_STYLE: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  color: 'var(--ds-text-label)',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  marginBottom: '10px',
  marginTop: '28px',
};

function IconCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={CELL_STYLE} title={label}>
      {children}
      <span style={LABEL_STYLE}>{label}</span>
    </div>
  );
}

export const AllIcons: Story = {
  name: 'All Icons',
  parameters: { controls: { disable: true }, layout: 'padded' },
  render: () => (
    <div style={{ fontFamily: 'var(--ds-font-family-base)', maxWidth: '960px', color: 'var(--ds-text-base)' }}>

      {/* ── Utility ── */}
      <div style={SECTION_LABEL_STYLE}>Utility</div>
      <div style={GRID_STYLE}>
        {([
          ['Info',              <Info key="i" width={18} height={18} />],
          ['Lock',              <Lock key="l" width={16} height={16} />],
          ['Search',            <Search key="s" width={14} height={14} />],
          ['More',              <More key="m" width={16} height={16} />],
          ['Check',             <Check key="ch" width={11} height={8} />],
          ['ChevronDownFilled', <ChevronDownFilled key="cdf" width={10} height={5} />],
          ['ChevronUp',         <ChevronUp key="cu" width={10} height={5} />],
          ['Edit',              <Edit key="e" width={12} height={12} />],
          ['Close',             <Close key="cl" width={8} height={8} />],
          ['CloseSmall',        <CloseSmall key="cs" width={8} height={8} />],
          ['ResizeHandle',      <ResizeHandle key="r" width={10} height={10} />],
          ['CriteriaMinus',     <CriteriaMinus key="cm" width={16} height={16} />],
          ['CriteriaPlus',      <CriteriaPlus key="cp" width={16} height={16} />],
          ['HelpCircle',        <HelpCircle key="hc" width={16} height={16} />],
          ['Folder',            <Folder key="fo" width={16} height={14} />],
          ['SidebarCollapse',   <SidebarCollapse key="sc" width={16} height={16} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── Alert ── */}
      <div style={SECTION_LABEL_STYLE}>Alert</div>
      <div style={GRID_STYLE}>
        {([
          ['AlertSuccess', <AlertSuccess key="as" width={22} height={22} />],
          ['AlertError',   <AlertError   key="ae" width={22} height={22} />],
          ['AlertWarning', <AlertWarning key="aw" width={22} height={22} />],
          ['AlertInfo',    <AlertInfo    key="ai" width={22} height={22} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── Avatar ── */}
      <div style={SECTION_LABEL_STYLE}>Avatar</div>
      <div style={GRID_STYLE}>
        {([
          ['UserAvatar',        <UserAvatar        key="ua"  width={40} height={40} />],
          ['GroupAvatar',       <GroupAvatar       key="ga"  width={40} height={40} />],
          ['CompanyAvatar',     <CompanyAvatar     key="ca"  width={40} height={40} />],
          ['ImageAvatar',       <ImageAvatar       key="ima" width={40} height={40} />],
          ['UserAvatarDark',    <UserAvatarDark    key="uad" width={40} height={40} />],
          ['GroupAvatarDark',   <GroupAvatarDark   key="gad" width={40} height={40} />],
          ['CompanyAvatarDark', <CompanyAvatarDark key="cad" width={40} height={40} />],
          ['ImageAvatarDark',   <ImageAvatarDark   key="iad" width={40} height={40} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── Module ── */}
      <div style={SECTION_LABEL_STYLE}>Module</div>
      <div style={GRID_STYLE}>
        {([
          ['Home',       <ModuleHome       key="mh"  width={16} height={15} />],
          ['Analytics',  <ModuleAnalytics  key="man" width={17} height={16} />],
          ['Reports',    <ModuleReports    key="mr"  width={16} height={16} />],
          ['Leads',      <ModuleLeads      key="ml"  width={16} height={16} />],
          ['Contacts',   <ModuleContacts   key="mc"  width={16} height={16} />],
          ['Accounts',   <ModuleAccounts   key="mac" width={17} height={16} />],
          ['Deals',      <ModuleDeals      key="md"  width={16} height={16} />],
          ['Forecasts',  <ModuleForecasts  key="mf"  width={16} height={16} />],
          ['Products',   <ModuleProducts   key="mp"  width={16} height={16} />],
          ['Cases',      <ModuleCases      key="mca" width={18} height={16} />],
          ['Solutions',  <ModuleSolutions  key="ms"  width={17} height={16} />],
          ['Activities', <ModuleActivities key="ma"  width={16} height={16} />],
          ['Meeting',    <ModuleMeeting    key="mm"  width={16} height={18} />],
          ['Docs',       <ModuleDocs       key="mdo" width={16} height={16} />],
          ['Social',     <ModuleSocial     key="mso" width={16} height={16} />],
          ['Custom',     <ModuleCustom     key="mcu" width={16} height={16} />],
          ['My Jobs',    <ModuleMyJobs     key="mmj" width={16} height={16} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── Top Bar ── */}
      <div style={SECTION_LABEL_STYLE}>Top Bar</div>
      <div style={GRID_STYLE}>
        {([
          ['Bell',      <Bell      key="bl"  width={18} height={18} />],
          ['Calendar',  <CalendarIcon key="cl" width={18} height={18} />],
          ['Settings',  <Settings  key="sg"  width={18} height={18} />],
          ['BentoMenu', <BentoMenu key="bm"  width={16} height={16} />],
          ['ZiaAI',     <ZiaAI     key="za"  width={21} height={20} />],
          ['AppMarket', <AppMarket key="am"  width={18} height={17} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── WMS Bar ── */}
      <div style={SECTION_LABEL_STYLE}>WMS Bar</div>
      <div style={GRID_STYLE}>
        {([
          ['WmsMotivator',    <WmsMotivator    key="mo"  width={14} height={14} />],
          ['WmsReminder',     <WmsReminder     key="ac"  width={16} height={15} />],
          ['WmsZia',          <WmsZia          key="zi"  width={17} height={13} />],
          ['WmsComment',      <WmsComment      key="co"  width={14} height={14} />],
          ['WmsAnnouncements',<WmsAnnouncements key="an" width={13} height={17} />],
          ['WmsChat',      <WmsChat      key="wc"  width={14} height={14} />],
          ['WmsChannel',   <WmsChannel   key="wch" width={14} height={14} />],
          ['WmsNotes',     <WmsNotes     key="wn"  width={13} height={15} />],
          ['WmsUsers',     <WmsUsers     key="wu"  width={14} height={14} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

      {/* ── Rich Text Editor ── */}
      <div style={SECTION_LABEL_STYLE}>Rich Text Editor</div>
      <div style={GRID_STYLE}>
        {([
          ['RtBold',         <RtBold         key="rb"   width={16} height={16} />],
          ['RtItalic',       <RtItalic       key="ri"   width={16} height={16} />],
          ['RtUnderline',    <RtUnderline    key="ru"   width={16} height={16} />],
          ['RtStrikethrough',<RtStrikethrough key="rs"  width={16} height={16} />],
          ['RtSubscript',    <RtSubscript    key="rss"  width={16} height={16} />],
          ['RtFontColor',    <RtFontColor    key="rfc"  width={16} height={16} />],
          ['RtBgColor',      <RtBgColor      key="rbc"  width={16} height={16} />],
          ['RtAlignLeft',    <RtAlignLeft    key="ral"  width={16} height={16} />],
          ['RtAlignCenter',  <RtAlignCenter  key="rac"  width={16} height={16} />],
          ['RtAlignRight',   <RtAlignRight   key="rar"  width={16} height={16} />],
          ['RtAlignJustify', <RtAlignJustify key="raj"  width={16} height={16} />],
          ['RtBulletList',   <RtBulletList   key="rbl"  width={16} height={16} />],
          ['RtIndentRight',  <RtIndentRight  key="rir"  width={16} height={16} />],
          ['RtLineHeight',   <RtLineHeight   key="rlh"  width={16} height={16} />],
          ['RtImage',        <RtImage        key="rim"  width={16} height={16} />],
          ['RtUnlink',       <RtUnlink       key="run"  width={16} height={16} />],
          ['RtTable',        <RtTable        key="rt"   width={16} height={16} />],
          ['RtEvenHeight',   <RtEvenHeight   key="reh"  width={16} height={16} />],
          ['RtBlockquote',   <RtBlockquote   key="rbq"  width={16} height={16} />],
          ['RtCode',         <RtCode         key="rc"   width={16} height={16} />],
          ['RtSpellCheck',   <RtSpellCheck   key="rsc"  width={16} height={16} />],
          ['RtQuote',        <RtQuote        key="rq"   width={16} height={16} />],
          ['RtChecklist',    <RtChecklist    key="rcl"  width={16} height={16} />],
          ['RtCopyright',    <RtCopyright    key="rco"  width={16} height={16} />],
          ['RtClearFormat',  <RtClearFormat  key="rcf"  width={16} height={16} />],
          ['RtExpand',       <RtExpand       key="re"   width={12} height={12} />],
          ['RtEmoji',        <RtEmoji        key="rem"  width={16} height={16} />],
        ] as [string, React.ReactNode][]).map(([label, el]) => (
          <IconCell key={label} label={label}>{el}</IconCell>
        ))}
      </div>

    </div>
  ),
};
