import { useEffect, useId, useRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Modal } from '../components/Modal/Modal';
import { Tabs } from '../components/Tabs/Tabs';
import { Radio } from '../components/Radio/Radio';
import { Button } from '../components/Button/Button';
import { SetupTable } from '../components/Table/Table';
import { Tooltip } from '../components/Tooltip/Tooltip';
import { Icon } from '../components/Icon/Icon';
import './CrmFonts.css';
import './TemplatePreview.css';

// ─────────────────────────────────────────────────────────────────────────────
// Meta
// ─────────────────────────────────────────────────────────────────────────────

export default {
  title: 'Work Items/Template Preview',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Modal that previews a conditional email template. The left panel lists each merge field, ' +
          'component or attachment block with its conditions (Condition View); the right panel shows the ' +
          'rendered template for Desktop or Mobile.',
      },
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Assets and mock data
// ─────────────────────────────────────────────────────────────────────────────

const asset = (name) => `${import.meta.env.BASE_URL}images/template-preview/${name}`;

const MODAL_TITLE = 'Holiday Wishes 2023';
const MODAL_DESCRIPTION = 'Greatings! Wishing you a Happy Holidays and Happy New Year!';

const LEFT_TABS = [
  { id: 'condition', label: 'Condition View' },
  { id: 'record', label: 'Record View' },
];

const FALLBACK_LABEL = 'If none of the above conditions matches,';
const COMPANY_NAME = 'Northstar & Co.';
const EMAIL_BRAND = (
  <header className="tp-email-brand tp-target" data-target="company-name">
    <span className="tp-email-logo" role="img" aria-label={`${COMPANY_NAME} logo`}>N</span>
    <strong>{COMPANY_NAME}</strong>
  </header>
);

// ─────────────────────────────────────────────────────────────────────────────
// Small parts
// ─────────────────────────────────────────────────────────────────────────────

const Criteria = ({ index = 1, field, operator, value }) => (
  <div className="tp-criteria">
    <span className="tp-criteria-index">{index}</span>
    <span>
      {field}{'  '}<span className="tp-criteria-op">{operator}</span>{'  '}{value}
    </span>
  </div>
);

const Field = ({ label, children }) => (
  <div className="tp-field">
    <span className="tp-field-label">{label}</span>
    <span>{children}</span>
  </div>
);

const WordFileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 1h6.2L13 4.3V15H3.5z" fill="#fff" stroke="#4a8de9" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M9.5 1v3.5H13" stroke="#4a8de9" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M5.6 7.2h5M5.6 9.4h5M5.6 11.6h3" stroke="#4a8de9" strokeWidth="1.2" strokeLinecap="round" />
    <rect x="0.8" y="3.6" width="6.4" height="5.6" rx="0.8" fill="#4a8de9" />
    <path d="M2 4.9l.9 2.6.8-2 .8 2 .9-2.6" stroke="#fff" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const SourceFiles = ({ children }) => (
  <div className="tp-source">
    <img className="tp-source-icon" src={asset('link-chain.svg')} alt="" />
    <span>{children}</span>
    <img className="tp-info" src={asset('info-small.svg')} alt="" />
  </div>
);

const PersonalDataSource = () => <SourceFiles>2 Files from “Personal Data” field </SourceFiles>;

// A selectable condition card. The radio inside owns selection, so the whole card
// is a convenience click target and the radio stays keyboard-operable.
function ConditionCard({ name, label, selected, onSelect, wide, children }) {
  return (
    <div
      className="tp-card"
      data-selected={selected || undefined}
      data-wide-surface={wide && !selected ? '' : undefined}
      onClick={(event) => {
        if (!event.currentTarget.closest('fieldset:disabled')) onSelect();
      }}
    >
      <div className="tp-card-head">
        <Radio name={name} label={label} checked={selected} onChange={onSelect} />
        {children.criteria}
      </div>
      {children.body}
    </div>
  );
}

function Section({ title, subtitle, target, children }) {
  return (
    <section className="tp-section" data-target={target}>
      <h3 className="tp-section-title">
        <span>{title} <span className="tp-section-subtitle">- {subtitle}</span></span>
        <Tooltip content="Locate in preview" placement="top" followCursor delay={0} wrapperStyle={{ display: 'flex', flexShrink: 0 }}>
          <button
            type="button"
            className="tp-section-trigger"
            aria-label={`Show ${title} - ${subtitle} in preview`}
            onClick={(event) => { if (event.detail > 0) event.currentTarget.blur(); }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="tp-section-preview-icon"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3 7V5a2 2 0 0 1 2-2h2" />
              <path d="M17 3h2a2 2 0 0 1 2 2v2" />
              <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
              <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
              <circle cx="12" cy="12" r="3" />
              <path d="m16 16-1.9-1.9" />
            </svg>
          </button>
        </Tooltip>
      </h3>
      {children}
    </section>
  );
}

// Merge field block: one or more conditions plus the fallback.
function MergeFieldSection({ name, subtitle, boxed, wide, showField, fallbackField, parentUnavailable = false, parentName = 'Text component 1' }) {
  const [active, setActive] = useState('c1');
  return (
    <Section title="Merge Field" subtitle={subtitle} target={name}>
      <Tooltip
        content={`Conditions for the merge field cannot be edited as the parent component "${parentName}" is not available.`}
        disabled={!parentUnavailable}
        variant="white"
        placement="top"
        followCursor
        delay={0}
        wrapperClassName="tp-merge-field-tooltip"
      >
      <fieldset className="tp-cards tp-merge-field-cards" disabled={parentUnavailable} data-boxed={boxed || undefined} data-wide={wide || undefined}>
        <ConditionCard name={name} label="Condition 1" selected={active === 'c1'} onSelect={() => setActive('c1')}>
          {{
            criteria: <Criteria field="Lead Status" operator="IS" value="Qualified" />,
            body: <Field label="Show Field">{showField}</Field>,
          }}
        </ConditionCard>
        <ConditionCard name={name} label={FALLBACK_LABEL} selected={active === 'fallback'} onSelect={() => setActive('fallback')} wide={wide}>
          {{
            criteria: null,
            body: <Field label="Show Field">{fallbackField}</Field>,
          }}
        </ConditionCard>
      </fieldset>
      </Tooltip>
    </Section>
  );
}

const CheckBadge = () => (
  <span className="tp-success-badge" aria-hidden="true">
    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
      <path d="M1 3.6L3.2 5.8 8 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

// ─────────────────────────────────────────────────────────────────────────────
// Shared modal frame
// ─────────────────────────────────────────────────────────────────────────────

function PreviewFrame({ left, right, mobileRight, surface, isOpen, onClose }) {
  const [leftTab, setLeftTab] = useState('condition');
  const [device, setDevice] = useState('desktop');
  const [highlighted, setHighlighted] = useState(null);
  const panelsRef = useRef(null);
  const revealAnimations = useRef([]);
  useEffect(() => () => revealAnimations.current.forEach((animation) => animation.cancel()), []);
  useEffect(() => {
    const panels = panelsRef.current;
    if (!panels) return;
    const preview = panels.querySelector('.tp-right');
    // Locators must remain available for targets outside the scroll viewport.
    const syncHeadings = () => {
      const targets = new Set([...preview.querySelectorAll('.tp-target[data-target]')]
        .map((element) => element.dataset.target));
      panels.querySelectorAll('.tp-section').forEach((section) => {
        section.toggleAttribute('data-preview-visible', targets.has(section.dataset.target));
      });
    };
    syncHeadings();
    const mutations = new MutationObserver(syncHeadings);
    mutations.observe(preview, { childList: true, subtree: true });
    return () => mutations.disconnect();
  }, [isOpen, device]);
  const cardTarget = (event) => {
    const card = event.target.closest('.tp-card');
    return card && !card.disabled && !card.closest('fieldset:disabled') ? card.dataset.target ?? card.closest('.tp-section')?.dataset.target ?? null : null;
  };
  const highlightCard = (event) => setHighlighted(cardTarget(event));
  const revealCard = (event) => {
    const heading = event.target.closest('.tp-section-trigger');
    const section = heading?.closest('.tp-section');
    if (section?.querySelector('fieldset:disabled')) return;
    const name = heading ? section?.dataset.target : cardTarget(event);
    if (!name) return;
    setHighlighted(null);
    const targets = panelsRef.current?.querySelectorAll(`.tp-right .tp-target[data-target="${name}"]`);
    const target = targets?.[0];
    if (!target) return;
    revealAnimations.current.forEach((animation) => animation.cancel());
    const green = ['greeting', 'component', 'table', 'table-row', 'table-column'].includes(name);
    const styles = getComputedStyle(panelsRef.current);
    const color = styles.getPropertyValue(green ? '--tp-success-border' : '--ds-text-link').trim();
    revealAnimations.current = Array.from(targets, (element) => element.animate([
      { backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`, outlineColor: color, outlineStyle: 'solid', outlineWidth: '1px', outlineOffset: '-1px', offset: 0 },
      { backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`, outlineColor: color, outlineStyle: 'solid', outlineWidth: '1px', outlineOffset: '-1px', offset: 0.5 },
      { backgroundColor: 'transparent', outlineColor: 'transparent', outlineStyle: 'solid', outlineWidth: '1px', outlineOffset: '-1px', offset: 1 },
    ], { duration: 4000, easing: 'ease-out' }));

    // Scroll only the preview's owning scroller, not the independent card list.
    // On narrow screens the modal body owns scrolling instead of the right panel.
    let scroller = target.parentElement;
    while (scroller && !['auto', 'scroll'].includes(getComputedStyle(scroller).overflowY)) {
      scroller = scroller.parentElement;
    }
    if (!scroller) return;
    const targetRect = target.getBoundingClientRect();
    const scrollRect = scroller.getBoundingClientRect();
    scroller.scrollTo({
      top: scroller.scrollTop + targetRect.top - scrollRect.top - scroller.clientTop
        - (scroller.clientHeight - targetRect.height) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  const previewId = useId();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={MODAL_TITLE}
      description={MODAL_DESCRIPTION}
      width={1213}
      className="tp-modal tp-root"
      showFooter={false}
      showClose
      disableAutoFocus
    >
      <div className="tp-workspace">
        <div className="tp-panels" ref={panelsRef} data-highlight={highlighted}>
      <div className="tp-left" onClick={revealCard} onMouseOver={highlightCard} onMouseOut={(event) => { if (!event.target.closest('.tp-card')?.contains(event.relatedTarget)) setHighlighted(null); }} onMouseLeave={() => setHighlighted(null)} onFocus={highlightCard} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHighlighted(null); }}>
        <Tabs tabs={LEFT_TABS} activeTab={leftTab} onChange={setLeftTab} />
        <div className="tp-sections">{left}</div>
      </div>
      <div className="tp-right" data-surface={surface}>
        <div className="tp-device-tabs" data-device={device} role="tablist" aria-label="Preview device" onKeyDown={(event) => {
          if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
            event.preventDefault();
            const next = event.key === 'Home' ? 'desktop' : event.key === 'End' ? 'mobile' : device === 'desktop' ? 'mobile' : 'desktop';
            setDevice(next);
            event.currentTarget.querySelector(`[data-device="${next}"]`).focus();
          }
        }}>
          <button type="button" role="tab" className="tp-device-tab" data-device="desktop" id={`${previewId}-desktop`} aria-controls={`${previewId}-panel`} tabIndex={device === 'desktop' ? 0 : -1} aria-selected={device === 'desktop'} onClick={() => setDevice('desktop')}>
            <img src={asset('monitor.svg')} alt="" width="12" height="12" />
            Desktop
          </button>
          <button type="button" role="tab" className="tp-device-tab" data-device="mobile" id={`${previewId}-mobile`} aria-controls={`${previewId}-panel`} tabIndex={device === 'mobile' ? 0 : -1} aria-selected={device === 'mobile'} onClick={() => setDevice('mobile')}>
            <img src={asset('mobile.svg')} alt="" width="9.5" height="13.5" />
            Mobile
          </button>
        </div>
        <div className="tp-device-panel" role="tabpanel" id={`${previewId}-panel`} aria-labelledby={`${previewId}-${device}`} data-device={device}>
          <div className="tp-device-content" key={device}>
            {device === 'desktop' ? right : mobileRight}
          </div>
        </div>
      </div>
      </div>
      </div>
    </Modal>
  );
}

// The modal opens on load; closing it leaves a button to reopen it.
function PreviewStory({ children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="tp-trigger-page">
      <Button variant="primary" onClick={() => setOpen(true)}>Open Template Preview</Button>
      {children({ isOpen: open, onClose: () => setOpen(false) })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Story 1 — designed template (merge fields and components)
// ─────────────────────────────────────────────────────────────────────────────

function DesignedTemplate(props) {
  const [greetingSelected, setGreetingSelected] = useState(true);
  const [componentSelected, setComponentSelected] = useState(true);
  const [tableSelection, setTableSelection] = useState({ table: true, row: true, column: true });
  const toggleTableSelection = (part) => {
    setTableSelection((current) => {
      if (part !== 'table' && !current.table) return current;
      return { ...current, [part]: !current[part] };
    });
  };
  const left = (
    <>
      <Section title="Components" subtitle="Greeting" target="greeting">
        <div className="tp-cards" data-wide>
          <button
            type="button"
            className="tp-card"
            data-success={greetingSelected || undefined}
            aria-label="Greeting condition"
            aria-pressed={greetingSelected}
            onClick={() => setGreetingSelected((selected) => !selected)}
          >
            {greetingSelected && <CheckBadge />}
            <span className="tp-card-head">
              <span className="tp-card-title">Condition</span>
              <Criteria field="Annual Revenue" operator="IS GREATER THAN" value="$1000" />
            </span>
          </button>
        </div>
      </Section>
      <MergeFieldSection
        name="last-name"
        parentUnavailable={!greetingSelected}
        parentName="Greeting"
        subtitle="Last Name (${leads.lastname})"
        boxed
        showField="Last Name (${leads.lastname})"
        fallbackField="Lead Name (${leads.leadname})"
      />
      <Section title="Components" subtitle="Text Component 1" target="component">
        <div className="tp-cards" data-wide>
          <div
            className="tp-card"
            data-success={componentSelected || undefined}
            role="button"
            tabIndex={0}
            aria-label="Text Component 1 condition"
            aria-pressed={componentSelected}
            onClick={() => setComponentSelected((selected) => !selected)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                event.currentTarget.click();
              }
            }}
          >
            {componentSelected && <CheckBadge />}
            <div className="tp-card-head">
              <span className="tp-card-title">Condition</span>
              <Criteria field="Annual Revenue" operator="IS GREATER THAN" value="$1000" />
            </div>
          </div>
        </div>
      </Section>
      <Section title="Table Component" subtitle="Holiday offers" target="table">
        <div className="tp-cards">
          <button
            type="button"
            className="tp-card"
            data-success={tableSelection.table || undefined}
            aria-label="Table Component condition"
            aria-pressed={tableSelection.table}
            onClick={() => toggleTableSelection('table')}
          >
            {tableSelection.table && <CheckBadge />}
            <span className="tp-card-head">
              <span className="tp-card-title">Condition</span>
              <Criteria field="Lead Status" operator="IS" value="Qualified" />
            </span>
          </button>
          <div className="tp-table-secondary" role="group" aria-label="Table Component options" aria-disabled={!tableSelection.table}>
            {[
              { part: 'row', label: 'Row', field: 'Annual Revenue', operator: 'IS GREATER THAN', value: '$1000' },
              { part: 'column', label: 'Column', field: 'Type', operator: 'IS', value: 'Premium' },
            ].map(({ part, label, field, operator, value }) => (
              <Tooltip
                key={part}
                content={`Conditions for the ${part} cannot be edited as the parent component "Table component name 1" is not available.`}
                disabled={tableSelection.table}
                variant="white"
                placement="top"
                followCursor
                delay={0}
                wrapperClassName="tp-disabled-card-tooltip"
              >
              <button
                type="button"
                className="tp-card"
                data-target={`table-${part}`}
                data-success={tableSelection[part] || undefined}
                disabled={!tableSelection.table}
                aria-label={`Table ${label} condition`}
                aria-pressed={tableSelection[part]}
                onClick={() => toggleTableSelection(part)}
              >
                {tableSelection[part] && <CheckBadge />}
                <span className="tp-card-head">
                  <span className="tp-card-title">{label}</span>
                  <Criteria field={field} operator={operator} value={value} />
                </span>
              </button>
              </Tooltip>
            ))}
          </div>
        </div>
      </Section>
      <MergeFieldSection
        name="company-name"
        subtitle="Company Name (${leads.companyname})"
        boxed
        showField="Lead Name (${leads.leadname})"
        fallbackField="Lead Name (${leads.leadname})"
      />
      <AttachmentsSection />
    </>
  );

  const right = (
    <div className="tp-preview" data-designed>
      <div className="tp-email-artwork">
        <img className="tp-preview-image" src={asset('holidays-email.png')} alt="Happy Holidays email template" />
      </div>
      <EmailContent greetingSelected={greetingSelected} componentSelected={componentSelected} tableSelection={tableSelection} />
      <PreviewAttachments />
    </div>
  );

  return <PreviewFrame {...props} left={left} right={right} mobileRight={<MobilePreview greetingSelected={greetingSelected} componentSelected={componentSelected} tableSelection={tableSelection} />} surface="muted" />;
}

export const DesignedTemplatePreview = {
  name: 'Template preview',
  render: () => <PreviewStory>{(p) => <DesignedTemplate {...p} />}</PreviewStory>,
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(page.getByRole('dialog')).toBeVisible());
    await waitFor(() => expect(page.getByAltText('Happy Holidays email template')).toBeVisible());
    const dialog = page.getByRole('dialog');
    await waitFor(() => expect(Math.abs(dialog.getBoundingClientRect().height - window.innerHeight * 0.9)).toBeLessThan(2));
    await canvasElement.ownerDocument.fonts.ready;
    const emailText = dialog.querySelector('.tp-email-content [data-target="component"]');
    await expect(emailText.tagName).toBe('P');
    await expect(emailText).toHaveTextContent('During this holiday season');
    const checkEmailPresentation = async () => {
      await expect(page.getByRole('img', { name: `${COMPANY_NAME} logo` })).toBeVisible();
      const brand = dialog.querySelector('.tp-email-brand');
      await expect(dialog.querySelectorAll('.tp-email-brand')).toHaveLength(1);
      await expect(brand.previousElementSibling).toHaveClass('tp-email-cta');
      await expect(brand.getBoundingClientRect().top).toBeGreaterThanOrEqual(dialog.querySelector('.tp-email-cta').getBoundingClientRect().bottom);
      for (const selector of ['.tp-email-content', '.tp-preview-table .table-report', '.tp-preview-attachments', '.tp-email-brand']) {
        await expect(getComputedStyle(dialog.querySelector(selector)).fontFamily.split(',')[0].replaceAll('"', '')).toBe('Tahoma');
      }
      const table = dialog.querySelector('.tp-preview-table .table-report');
      await expect(getComputedStyle(table).borderRadius).toBe('0px');
      for (const cell of table.querySelectorAll('tbody tr:last-child > td')) {
        await expect(getComputedStyle(cell).borderBottomWidth).toBe('0px');
      }
      const tableSection = dialog.querySelector('.tp-preview-table');
      const cta = dialog.querySelector('.tp-email-cta');
      await expect(tableSection.nextElementSibling).toBe(cta);
      await expect(tableSection.getBoundingClientRect().bottom).toBeLessThanOrEqual(cta.getBoundingClientRect().top);
      await expect(getComputedStyle(tableSection).borderTopWidth).toBe('0px');
      await expect(getComputedStyle(brand).justifyContent).toBe('center');
      const brandItems = [...brand.children].map((item) => item.getBoundingClientRect());
      await expect(Math.abs((brandItems[0].left + brandItems.at(-1).right) / 2 - (brand.getBoundingClientRect().left + brand.getBoundingClientRect().right) / 2)).toBeLessThan(1);
      await expect(getComputedStyle(dialog.querySelector('.tp-preview-attachments')).borderTopWidth).toBe('1px');
      await expect(tableSection.querySelector('h3, .tp-table-description')).toBeNull();
      await expect(getComputedStyle(dialog.querySelector('.tp-preview-attachments')).borderRadius).toBe('0px');
    };
    await checkEmailPresentation();
    const primaryTabs = dialog.querySelector('.tp-left .tabs-tab-bar');
    await expect(parseFloat(getComputedStyle(primaryTabs).columnGap)).toBeGreaterThanOrEqual(30);
    await expect(Math.abs(primaryTabs.querySelector('.tabs-tab').getBoundingClientRect().left - dialog.querySelector('.modal-title').getBoundingClientRect().left)).toBeLessThan(1);
    for (const tab of primaryTabs.querySelectorAll('.tabs-tab')) {
      await userEvent.click(tab);
      await waitFor(() => expect(Math.abs(primaryTabs.querySelector('.tabs-indicator').getBoundingClientRect().width - tab.querySelector('.tabs-label').getBoundingClientRect().width)).toBeLessThan(1));
    }
    await userEvent.click(page.getByRole('tab', { name: 'Condition View', exact: true }));
    const close = page.getByRole('button', { name: 'Close modal', exact: true });
    await expect(getComputedStyle(close).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(close).borderRadius).toBe('50%');
    await expect(dialog.querySelector('.tp-preview-table .table-report')).toBeInTheDocument();
    const sections = dialog.querySelector('.tp-sections');
    await expect([...sections.querySelectorAll('.tp-section')].map((section) => section.dataset.target)).toEqual([
      'greeting', 'last-name', 'component', 'table', 'company-name', 'attachments',
    ]);
    const sectionHeading = sections.querySelector('.tp-section-title');
    for (const heading of sections.querySelectorAll('.tp-section-title, .tp-section-subtitle')) {
      await expect(getComputedStyle(heading).fontFamily).toBe(getComputedStyle(heading).getPropertyValue('--crm-font-semibold').trim());
      await expect(getComputedStyle(heading).fontWeight).toBe('400');
    }
    sections.scrollTop = 70;
    await waitFor(() => expect(Math.abs(sectionHeading.getBoundingClientRect().top - sections.getBoundingClientRect().top)).toBeLessThan(1));
    await expect(sections.scrollTop).toBeGreaterThan(0);
    for (const heading of sections.querySelectorAll('.tp-section-title')) {
      const rect = heading.getBoundingClientRect();
      await expect(Math.abs(rect.left - sections.getBoundingClientRect().left)).toBeLessThan(1);
      await expect(getComputedStyle(heading).backgroundColor).toBe('rgb(255, 255, 255)');
      await expect(rect.right).toBeGreaterThanOrEqual(heading.parentElement.querySelector('.tp-cards').getBoundingClientRect().right);
    }
    for (const card of sections.querySelectorAll('.tp-card')) {
      const style = getComputedStyle(card);
      await expect(parseFloat(style.paddingRight) + parseFloat(style.borderRightWidth)).toBe(21);
      const container = card.parentElement;
      const containerStyle = getComputedStyle(container);
      const expectedInset = parseFloat(containerStyle.paddingRight) + parseFloat(containerStyle.borderRightWidth);
      await expect(Math.abs(container.getBoundingClientRect().right - card.getBoundingClientRect().right - expectedInset)).toBeLessThan(1);
    }
    // A section's sticky heading must meet the next heading without a blank gap.
    const sectionList = [...sections.querySelectorAll('.tp-section')];
    for (let index = 0; index < sectionList.length - 1; index += 1) {
      const currentHeading = sectionList[index].querySelector('.tp-section-title');
      const nextHeading = sectionList[index + 1].querySelector('.tp-section-title');
      const nextTop = nextHeading.getBoundingClientRect().top - sections.getBoundingClientRect().top + sections.scrollTop;
      const transitionScrollTop = nextTop - currentHeading.getBoundingClientRect().height / 2;
      // The final sections may not reach the floating area before scroll ends.
      if (transitionScrollTop > sections.scrollHeight - sections.clientHeight) continue;
      sections.scrollTop = transitionScrollTop;
      await waitFor(() => expect(Math.abs(nextHeading.getBoundingClientRect().top - currentHeading.getBoundingClientRect().bottom)).toBeLessThan(1));
    }
    sections.scrollTop = 0;
    await expect(page.queryByRole('navigation', { name: 'Template' })).not.toBeInTheDocument();
    await expect(page.getByRole('region', { name: 'Email attachments' })).toBeInTheDocument();
    const componentCard = page.getByRole('button', { name: 'Text Component 1 condition' });
    await expect(componentCard).toHaveAttribute('aria-pressed', 'true');
    const badge = componentCard.querySelector('.tp-success-badge');
    await expect(getComputedStyle(badge).boxShadow).toBe('rgb(255, 255, 255) 0px 0px 0px 2px');
    await expect(badge.getBoundingClientRect().width).toBe(16);
    const greetingCard = page.getByRole('button', { name: 'Greeting condition' });
    for (const selected of [false, true, false, true]) {
      await userEvent.click(greetingCard);
      await expect(greetingCard).toHaveAttribute('aria-pressed', String(selected));
      await expect(greetingCard.hasAttribute('data-success')).toBe(selected);
      await expect(Boolean(greetingCard.querySelector('.tp-success-badge'))).toBe(selected);
      await expect(Boolean(dialog.querySelector('.tp-right [data-target="greeting"]'))).toBe(selected);
      await expect(dialog.querySelector('.tp-right [data-target="component"]')).not.toBeNull();
      const mergeSection = dialog.querySelector('.tp-section[data-target="last-name"]');
      const radios = within(mergeSection).getAllByRole('radio');
      const unrelatedRadios = within(dialog.querySelector('.tp-section[data-target="company-name"]')).getAllByRole('radio');
      for (const radio of unrelatedRadios) await expect(radio).toBeEnabled();
      for (const radio of radios) {
        if (selected) await expect(radio).toBeEnabled();
        else await expect(radio).toBeDisabled();
      }
      if (!selected) {
        const selection = radios.map((radio) => radio.checked);
        for (const card of mergeSection.querySelectorAll('.tp-card')) {
          await expect(getComputedStyle(card).pointerEvents).toBe('none');
          await expect(getComputedStyle(card).backgroundColor).toBe('rgb(245, 246, 248)');
          await expect(getComputedStyle(card).borderColor).toBe('rgb(210, 217, 241)');
          await expect(getComputedStyle(card).borderWidth).toBe('1px');
          card.click();
          await expect(radios.map((radio) => radio.checked)).toEqual(selection);
        }
        await userEvent.hover(mergeSection.querySelector('.tp-merge-field-tooltip'));
        await expect(page.getByRole('tooltip')).toHaveTextContent('Conditions for the merge field cannot be edited as the parent component "Greeting" is not available.');
        await expect(page.getByRole('tooltip')).toHaveClass('tooltip-white');
        await expect(dialog.querySelector('.tp-panels')).not.toHaveAttribute('data-highlight', 'last-name');
        await expect(dialog.querySelector('.tp-right [data-target="last-name"]')).toBeNull();
        await userEvent.unhover(mergeSection.querySelector('.tp-merge-field-tooltip'));
      }
    }
    componentCard.focus();
    await userEvent.keyboard('{Enter}');
    await expect(componentCard).toHaveAttribute('aria-pressed', 'false');
    await userEvent.keyboard(' ');
    await expect(componentCard).toHaveAttribute('aria-pressed', 'true');
    const tableCard = page.getByRole('button', { name: 'Table Component condition' });
    const rowCard = page.getByRole('button', { name: 'Table Row condition' });
    const columnCard = page.getByRole('button', { name: 'Table Column condition' });
    await expect(tableCard).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(rowCard);
    await expect(rowCard).toHaveAttribute('aria-pressed', 'false');
    const secondaryColors = [rowCard, columnCard].map((card) =>
      [card, ...card.querySelectorAll('*')].map((element) => getComputedStyle(element).color));
    await userEvent.click(tableCard);
    await expect(tableCard).toHaveAttribute('aria-pressed', 'false');
    for (const [index, secondary] of [rowCard, columnCard].entries()) {
      await expect(secondary).toBeDisabled();
      await expect(getComputedStyle(secondary).opacity).toBe('1');
      await expect(getComputedStyle(secondary.querySelector('.tp-card-head')).opacity).toBe('0.65');
      await expect(getComputedStyle(secondary).backgroundColor).toBe('rgb(245, 246, 248)');
      await expect(getComputedStyle(secondary).borderColor).toBe('rgb(210, 217, 241)');
      await expect(getComputedStyle(secondary).borderWidth).toBe('1px');
      await expect([secondary, ...secondary.querySelectorAll('*')].map((element) => getComputedStyle(element).color)).toEqual(secondaryColors[index]);
      const border = getComputedStyle(secondary).borderColor;
      const background = getComputedStyle(secondary).backgroundColor;
      const selected = secondary.getAttribute('aria-pressed');
      await userEvent.click(secondary.parentElement);
      secondary.focus();
      await expect(secondary).not.toHaveFocus();
      await expect(secondary).toHaveAttribute('aria-pressed', selected);
      await userEvent.hover(secondary.parentElement);
      await expect(page.getByRole('tooltip')).toHaveTextContent(`Conditions for the ${index === 0 ? 'row' : 'column'} cannot be edited as the parent component "Table component name 1" is not available.`);
      await expect(page.getByRole('tooltip')).toHaveClass('tooltip-white');
      await expect(getComputedStyle(secondary).borderColor).toBe(border);
      await expect(getComputedStyle(secondary).backgroundColor).toBe(background);
      await expect(dialog.querySelector('.tp-panels')).not.toHaveAttribute('data-highlight', secondary.dataset.target);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).toBeNull();
      await expect(secondary).toHaveAttribute('aria-pressed', selected);
      await userEvent.unhover(secondary.parentElement);
    }
    tableCard.focus();
    await userEvent.keyboard('{Enter}');
    for (const secondary of [rowCard, columnCard]) await expect(secondary).toBeEnabled();
    await expect(rowCard).toHaveAttribute('aria-pressed', 'false');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.querySelector('.tp-right [data-table-row]')).toBeNull();
    await userEvent.click(rowCard);
    await expect(dialog.querySelector('.tp-right [data-table-row]')).not.toBeNull();
    columnCard.focus();
    await userEvent.keyboard(' ');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'false');
    await expect(dialog.querySelector('.tp-right [data-table-column]')).toBeNull();
    await userEvent.click(columnCard);
    const secondaryGap = columnCard.getBoundingClientRect().top - rowCard.getBoundingClientRect().bottom;
    await expect(secondaryGap).toBeGreaterThanOrEqual(16);
    for (const card of [rowCard, columnCard]) {
      await expect(Math.abs(card.getBoundingClientRect().width - tableCard.getBoundingClientRect().width)).toBeLessThan(1);
      await expect(Math.abs(card.getBoundingClientRect().left - tableCard.getBoundingClientRect().left)).toBeLessThan(1);
    }
    for (const [source, name, selector] of [
      [rowCard, 'table-row', 'tr:has([data-table-row]) > td'],
      [columnCard, 'table-column', ':is(th, td):has([data-table-column])'],
    ]) {
      await userEvent.hover(source);
      const overlays = dialog.querySelectorAll(`.tp-target[data-target="${name}"]`);
      await expect(overlays).toHaveLength(1);
      const overlay = overlays[0];
      await expect(getComputedStyle(overlay).outlineStyle).toBe('solid');
      await expect(dialog.querySelectorAll('.table-report .tp-target')).toHaveLength(0);
      await waitFor(() => {
        const cells = Array.from(dialog.querySelectorAll(`.tp-preview-table ${selector}`), (cell) => cell.getBoundingClientRect());
        const rect = overlay.getBoundingClientRect();
        expect(Math.abs(rect.left - Math.min(...cells.map((cell) => cell.left)))).toBeLessThan(1);
        expect(Math.abs(rect.right - Math.max(...cells.map((cell) => cell.right)))).toBeLessThan(1);
        expect(Math.abs(rect.top - Math.min(...cells.map((cell) => cell.top)))).toBeLessThan(1);
        expect(Math.abs(rect.bottom - Math.max(...cells.map((cell) => cell.bottom)))).toBeLessThan(1);
      });
      await userEvent.unhover(source);
    }
    sections.scrollTop = 0;
    const selectedCard = dialog.querySelector('.tp-section[data-target="last-name"] .tp-card[data-selected]');
    const card = dialog.querySelector('.tp-section[data-target="last-name"] .tp-card:not([data-selected])');
    const target = dialog.querySelector('.tp-target[data-target="last-name"]');
    for (const condition of dialog.querySelectorAll('.tp-card:has(.radio-circle)')) {
      await expect(getComputedStyle(condition.querySelector('.radio-circle')).visibility).toBe('visible');
    }
    const selectedBorder = getComputedStyle(selectedCard).borderColor;
    const selectedBackground = getComputedStyle(selectedCard).backgroundColor;
    await userEvent.hover(selectedCard);
    await expect(getComputedStyle(selectedCard).borderColor).toBe(selectedBorder);
    await expect(getComputedStyle(selectedCard).backgroundColor).toBe(selectedBackground);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    await userEvent.hover(card);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    const idleBorder = getComputedStyle(dialog.querySelector('.tp-section[data-target="company-name"] .tp-card:not([data-selected])')).borderColor;
    await userEvent.click(within(card).getByRole('radio'));
    await userEvent.click(within(selectedCard).getByRole('radio'));
    within(card).getByRole('radio').focus();
    await userEvent.hover(card);
    await userEvent.unhover(card);
    await expect(getComputedStyle(card).borderColor).toBe(idleBorder);
    // Click feedback fades independently of the card's hover styling.
    target.getAnimations().forEach((animation) => animation.finish());
    await expect(getComputedStyle(target).outlineStyle).toBe('none');
    await userEvent.hover(componentCard);
    const componentTarget = dialog.querySelector('.tp-target[data-target="component"]');
    await expect(getComputedStyle(componentTarget).outlineColor).toBe(getComputedStyle(componentCard.querySelector('.tp-success-badge')).backgroundColor);
    await expect(getComputedStyle(componentTarget).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await userEvent.unhover(componentCard);
    await userEvent.click(page.getByRole('tab', { name: 'Mobile', exact: true }));
    await waitFor(() => expect(page.getByRole('heading', { name: 'Happy Holidays' })).toBeVisible());
    await checkEmailPresentation();
    await expect(page.getByRole('region', { name: 'Email attachments' })).toBeInTheDocument();
    await expect(page.getByRole('img', { name: 'More Offers button in email template' })).toBeInTheDocument();
    await expect(page.getByRole('tabpanel')).toHaveAttribute('data-device', 'mobile');
    for (const name of ['last-name', 'component', 'company-name', 'attachments']) {
      const source = dialog.querySelector(`.tp-section[data-target="${name}"] .tp-card:not([data-selected])`);
      const destination = dialog.querySelector(`.tp-target[data-target="${name}"]`);
      await userEvent.hover(source);
      await expect(getComputedStyle(destination).outlineStyle).toBe('solid');
      await userEvent.unhover(source);
    }
    await userEvent.click(page.getByRole('tab', { name: 'Desktop', exact: true }));
    await waitFor(() => expect(page.getByAltText('Happy Holidays email template')).toBeVisible());
    // Selected cards still reveal their preview content without changing their styling.
    // Clicking scrolls only the preview, and existing selection behavior is preserved.
    const rightPanel = dialog.querySelector('.tp-right');
    for (const device of ['Desktop', 'Mobile']) {
      await userEvent.click(page.getByRole('tab', { name: device, exact: true }));
      await waitFor(() => expect(dialog.querySelector('.tp-device-panel').getAnimations({ subtree: true }).some((animation) => animation.playState === 'running')).toBe(false));
      // Full-component highlights reach the email edges; merge fields stay inline.
      const emailBounds = dialog.querySelector('.tp-email-content').getBoundingClientRect();
      for (const name of ['greeting', 'component', 'table', 'company-name']) {
        const bounds = dialog.querySelector(`.tp-right .tp-target[data-target="${name}"]`).getBoundingClientRect();
        await expect(Math.abs(bounds.left - emailBounds.left)).toBeLessThan(1);
        await expect(Math.abs(bounds.right - emailBounds.right)).toBeLessThan(1);
      }
      const mergeBounds = dialog.querySelector('.tp-right [data-target="last-name"]').getBoundingClientRect();
      await expect(mergeBounds.width).toBeLessThan(emailBounds.width);
      await userEvent.click(greetingCard);
      await expect(dialog.querySelector('.tp-right [data-target="greeting"]')).toBeNull();
      await expect(dialog.querySelector('.tp-right [data-target="last-name"]')).toBeNull();
      await userEvent.click(greetingCard);
      // Green-card visibility stays synchronized across both device previews.
      await userEvent.click(componentCard);
      await expect(dialog.querySelector('.tp-right [data-target="component"]')).toBeNull();
      await userEvent.click(componentCard);
      await expect(dialog.querySelector('.tp-right [data-target="component"]')).not.toBeNull();
      await userEvent.click(tableCard);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).toBeNull();
      await expect(rowCard).toBeDisabled();
      await expect(columnCard).toBeDisabled();
      await userEvent.click(tableCard);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).not.toBeNull();
      // Section navigation uses the same reveal feedback without selecting cards.
      const selectedCards = [...dialog.querySelectorAll('.tp-card[data-selected]')];
      for (const section of dialog.querySelectorAll('.tp-section')) {
        const heading = section.querySelector('.tp-section-trigger');
        const destination = dialog.querySelector(`.tp-right .tp-target[data-target="${section.dataset.target}"]`);
        const previewIcon = heading.querySelector('.tp-section-preview-icon');
        const headingText = section.querySelector('.tp-section-title > span');
        await expect(heading.contains(headingText)).toBe(false);
        destination.getAnimations().forEach((animation) => animation.cancel());
        await userEvent.click(headingText);
        await expect(destination.getAnimations()).toHaveLength(0);
        await expect(getComputedStyle(headingText).cursor).not.toBe('pointer');
        await expect(previewIcon).toHaveAttribute('aria-hidden', 'true');
        await expect(previewIcon.getBoundingClientRect().width).toBe(16);
        await expect(previewIcon.getBoundingClientRect().height).toBe(16);
        for (const shape of previewIcon.children) {
          await expect(getComputedStyle(shape).strokeWidth).toBe('1.5px');
          await expect(getComputedStyle(shape).vectorEffect).toBe('non-scaling-stroke');
        }
        // Even off-screen destinations must keep their locator available.
        rightPanel.scrollTop = destination.offsetTop < rightPanel.scrollHeight / 2
          ? rightPanel.scrollHeight : 0;
        await waitFor(() => expect(section).toHaveAttribute('data-preview-visible'));
        heading.focus();
        await expect(getComputedStyle(previewIcon).visibility).toBe('visible');
        await userEvent.hover(heading);
        await expect(page.getByRole('tooltip')).toHaveTextContent('Locate in preview');
        await userEvent.unhover(heading);
        await userEvent.click(heading);
        await expect(destination.getAnimations().some((animation) => animation.effect.getTiming().duration === 4000)).toBe(true);
        await userEvent.unhover(heading);
        await userEvent.hover(dialog.querySelector('.tp-right'));
        await expect(getComputedStyle(previewIcon).visibility).toBe('hidden');
      }
      const attachmentHeading = dialog.querySelector('.tp-section[data-target="attachments"] .tp-section-trigger');
      attachmentHeading.focus();
      await userEvent.keyboard('{Enter}');
      await expect(document.activeElement).toBe(attachmentHeading);
      await expect([...dialog.querySelectorAll('.tp-card[data-selected]')]).toEqual(selectedCards);
      const attachmentCard = dialog.querySelector('.tp-section[data-target="attachments"] .tp-card[data-selected]');
      await userEvent.hover(attachmentCard);
      await expect(getComputedStyle(dialog.querySelector('.tp-target[data-target="attachments"]')).outlineStyle).toBe('solid');
      await userEvent.click(attachmentCard);
      await expect(attachmentCard).toHaveAttribute('data-selected');
      await waitFor(() => {
        const previewRect = rightPanel.getBoundingClientRect();
        const attachmentRect = dialog.querySelector('.tp-target[data-target="attachments"]').getBoundingClientRect();
        expect(attachmentRect.top).toBeGreaterThanOrEqual(previewRect.top);
        expect(attachmentRect.bottom).toBeLessThanOrEqual(previewRect.bottom + 1);
      });
      await userEvent.click(selectedCard);
      await waitFor(() => {
        const previewRect = rightPanel.getBoundingClientRect();
        const fieldRect = dialog.querySelector('.tp-target[data-target="last-name"]').getBoundingClientRect();
        expect(fieldRect.top).toBeGreaterThanOrEqual(previewRect.top);
        expect(fieldRect.bottom).toBeLessThanOrEqual(previewRect.bottom + 1);
      });
      const fieldTarget = dialog.querySelector('.tp-target[data-target="last-name"]');
      const feedback = fieldTarget.getAnimations().find((animation) => animation.effect.getTiming().duration === 4000);
      await expect(feedback).toBeTruthy();
      await expect(feedback.effect.getTiming().easing).toBe('ease-out');
      await feedback.finished;
      await expect(getComputedStyle(fieldTarget).outlineStyle).toBe('none');
    }
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Story 2 — plain template with attachments
// ─────────────────────────────────────────────────────────────────────────────

function AttachmentsSection() {
  const [active, setActive] = useState('c1');
  return (
    <Section title="Attachments" subtitle="5 Files" target="attachments">
      <div className="tp-cards" data-wide>
        <ConditionCard name="attachments" label="Condition 1" selected={active === 'c1'} onSelect={() => setActive('c1')}>
          {{
            criteria: <Criteria field="Type" operator="IS" value="Premium" />,
            body: (
              <div className="tp-attach">
                <span className="tp-field-label">Send Attachments</span>
                <div className="tp-attach-list">
                  <div className="tp-file">
                    <WordFileIcon />
                    <span>My Docs.doc - <span className="tp-file-size">(1.02 MB)</span></span>
                  </div>
                  <PersonalDataSource />
                </div>
              </div>
            ),
          }}
        </ConditionCard>
        <ConditionCard name="attachments" label="Condition 2" selected={active === 'c2'} onSelect={() => setActive('c2')}>
          {{
            criteria: <Criteria field="Annual Revenue" operator="IS GREATER THAN" value="$1000" />,
            body: (
              <Field label="Attach">
                2 Files from <span className="tp-field-strong">Personal data</span> field
              </Field>
            ),
          }}
        </ConditionCard>
      </div>
    </Section>
  );
}

function PreviewAttachments() {
  return (
    <section className="tp-preview-attachments tp-target" data-target="attachments" aria-label="Email attachments">
      <h3>Attachments</h3>
      <div className="tp-file"><WordFileIcon /><span>My Docs.doc <span className="tp-file-size">(1.02 MB)</span></span></div>
      <PersonalDataSource />
    </section>
  );
}

function PreviewTable({ row, column }) {
  const frameRef = useRef(null);
  const [regions, setRegions] = useState({});
  useEffect(() => {
    const frame = frameRef.current;
    const measure = () => {
      const origin = frame.getBoundingClientRect();
      const bounds = (elements) => {
        const rects = Array.from(elements, (element) => element.getBoundingClientRect());
        if (!rects.length) return null;
        const left = Math.min(...rects.map((rect) => rect.left));
        const top = Math.min(...rects.map((rect) => rect.top));
        return {
          left: left - origin.left,
          top: top - origin.top,
          width: Math.max(...rects.map((rect) => rect.right)) - left,
          height: Math.max(...rects.map((rect) => rect.bottom)) - top,
        };
      };
      setRegions({
        'table-row': bounds(frame.querySelectorAll('tr:has([data-table-row]) > td')),
        'table-column': bounds(frame.querySelectorAll(':is(th, td):has([data-table-column])')),
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    frame.querySelectorAll('th, td').forEach((cell) => observer.observe(cell));
    measure();
    return () => observer.disconnect();
  }, [row, column]);
  return (
    <section className="tp-preview-table tp-target" data-target="table" aria-label="Email table">
      <div className="tp-table-highlight-frame" ref={frameRef}>
      <SetupTable
        variant="report"
        width="100%"
        resizable={false}
        columns={[
          { key: 'offer', label: 'Offer', render: (value, row) => <span data-table-row={row.id === 'new-year' ? '' : undefined}>{value}</span> },
          { key: 'savings', label: 'Savings' },
          ...(column ? [{ key: 'benefit', label: <span data-table-column>Premium benefit</span>, render: (value) => <span data-table-column>{value}</span> }] : []),
        ]}
        rows={[
          { id: 'holiday', offer: 'Holiday essentials', savings: '15%', benefit: 'Free delivery' },
          ...(row ? [{ id: 'new-year', offer: 'New Year collection', savings: '20%', benefit: 'Early access' }] : []),
        ]}
      />
      {Object.entries(regions).map(([name, bounds]) => bounds && (
        <div key={name} className="tp-target" data-target={name} style={bounds} aria-hidden="true" />
      ))}
      </div>
    </section>
  );
}

// Mobile uses flowing email content rather than scaling down a desktop screenshot.
function MobilePreview({ greetingSelected, componentSelected, tableSelection }) {
  return (
    <article className="tp-mobile-email">
        <div className="tp-mobile-art"><img src={asset('holidays-email.png')} alt="Snowman in a winter landscape" /></div>
        <EmailContent mobile greetingSelected={greetingSelected} componentSelected={componentSelected} tableSelection={tableSelection} />
        <PreviewAttachments />
    </article>
  );
}

function EmailContent({ mobile = false, greetingSelected, componentSelected, tableSelection }) {
  return (
        <div className="tp-mobile-content tp-email-content">
          {mobile && <h2>Happy Holidays</h2>}
          {greetingSelected && <p className="tp-target tp-email-greeting" data-target="greeting">Dear <span className="tp-target" data-target="last-name">{'${leads.lastname}'}</span>,</p>}
          {componentSelected && <p className="tp-target" data-target="component">During this holiday season, our thoughts turn gratefully to those who have made our success possible. It is in this spirit that we say thank you and best wishes for the holidays and New Year.</p>}
          <p>As a special thank you, we’ve attached a coupon for a Christmas present from us. Happy Holidays!</p>
          {tableSelection.table && <PreviewTable row={tableSelection.row} column={tableSelection.column} />}
          <div className="tp-email-cta" role="img" aria-label="More Offers button in email template" />
          {EMAIL_BRAND}
        </div>
  );
}
