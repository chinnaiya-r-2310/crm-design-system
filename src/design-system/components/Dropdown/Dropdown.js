import { useState, useRef, useEffect, useId } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDownFilled, Check, Search as SearchIcon } from '../../foundations/icons/Icons';
import { Tooltip } from '../Tooltip/Tooltip.js';
import { Button } from '../Button/Button.js';
import './Dropdown.css';

// ─────────────────────────────────────────────────────────────────────────────
// Icons
// ─────────────────────────────────────────────────────────────────────────────

const CloseIcon = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
    <path d="M1 1L7 7M7 1L1 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M10.5 6a4.5 4.5 0 1 1-1.32-3.18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M9.5 1.5v2.5H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PlusIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

// Shows a black tooltip only when the text is actually truncated (scrollWidth > clientWidth).
// Checks on mouseEnter so the first hover already shows the tooltip when truncated.
function TruncatedLabel({
  text,
  className,
  wrapperStyle,
  spanProps,
  tooltipVariant = 'black',
  tooltipMaxWidth,
}) {
  const ref = useRef(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const handleMouseEnter = (e) => {
    if (ref.current) setIsTruncated(ref.current.scrollWidth > ref.current.clientWidth);
    spanProps?.onMouseEnter?.(e);
  };

  return (
    <Tooltip
      content={text}
      variant={tooltipVariant}
      maxWidth={tooltipMaxWidth}
      placement="top"
      disabled={!isTruncated}
      wrapperStyle={wrapperStyle}
    >
      <span ref={ref} {...spanProps} className={className} onMouseEnter={handleMouseEnter}>
        {text}
      </span>
    </Tooltip>
  );
}

function groupOptions(options) {
  const groups = new Map();
  for (const opt of options) {
    const key = opt.group;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(opt);
  }
  return groups;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function Dropdown({
  label,
  placeholder = 'Select',
  value,
  selectedValues = [],
  options = [],
  helperText,
  width = 670,
  layout = 'horizontal',
  required,
  disabled,
  error,
  searchable = false,
  /** Automatic search threshold; Infinity disables automatic search for compact lists. */
  searchThreshold = 10,
  multiSelect = false,
  /** Hide the reserved tick slot for action menus that do not represent a selection. */
  showSelectionIndicator = true,
  lockScroll = true,
  showBackdrop = true,
  centerSelected = false,
  /**
   * Footer action button. Pass `submenu: [{ label, onClick }]` to make it a
   * flyout button (e.g. "New Custom View ›") whose items each run their own onClick.
   */
  footerAction,
  /** Shows a Refresh button at the top of the panel; called when it is clicked. */
  onRefresh,
  refreshLabel = 'Refresh',
  /** 'label' (default) shows text + icon; 'icon' shows the icon only. */
  refreshVariant = 'label',
  onChange,
  onMultiChange,
  id: idProp,
  style,
  panelStyle,
  columns,
  triggerIcon,
  leadingIcon,
  triggerAriaLabel,
  triggerButtonVariant,
  tooltipVariant = 'black',
  tooltipMaxWidth,
  /** 'md' (default) or 'sm': small is 27px tall with 13px text. */
  size = 'md',
  /** Single-select only: shows a ✕ inside the trigger once a value is picked; clicking it calls onChange(''). */
  clearable = false,
  clearAriaLabel = 'Clear selection',
  /**
   * Module-filter variant: string[] of module names. Shows a module trigger
   * joined to the search box, and limits options to the selected module
   * (options without a `module` always show). Default module: "Leads" if listed, else the first.
   */
  moduleFilter,
  /** Controlled selected module (pair with onModuleChange). Uncontrolled when omitted. */
  moduleValue,
  onModuleChange,
  moduleFilterAriaLabel = 'Module',
}) {
  const autoId = useId();
  const triggerId = idProp ?? autoId;
  const listId = `${triggerId}-list`;

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  // Internal single-select state (uncontrolled mode — when no onChange is provided)
  const [internalSingleValue, setInternalSingleValue] = useState(value);
  // Internal multi-select state (uncontrolled mode)
  const [internalSelected, setInternalSelected] = useState(selectedValues);

  const rootRef    = useRef(null);
  const triggerRef = useRef(null);
  const panelRef   = useRef(null);
  const submenuRef = useRef(null);
  const searchRef  = useRef(null);
  const listRef    = useRef(null);

  const [activeIndex, setActiveIndex] = useState(-1);
  const [submenuState, setSubmenuState] = useState(null);
  // Footer action submenu (footerAction.submenu): { top, left } of its flyout, or null.
  const [footerSubmenu, setFooterSubmenu] = useState(null);
  const footerFlyoutRef = useRef(null);
  const PANEL_MAX_WIDTH = 390;
  const [panelPos, setPanelPos] = useState(null);
  const justOpenedRef  = useRef(false); // true only on the render cycle when panel first appears
  const isKeyNavRef    = useRef(false); // true when activeIndex changed via keyboard — gates scrollIntoView
  const scrollInitRef  = useRef(false); // gates the scroll-to-selected on open to run only once per open

  const updatePanelPos = () => {
    if (!triggerRef.current) return;
    const r = triggerRef.current.getBoundingClientRect();
    setPanelPos({ top: r.bottom - 1, left: r.left, width: r.width });
  };

  const activeValues = onMultiChange ? selectedValues : internalSelected;

  // Resolved single value: controlled when onChange provided, otherwise internal
  const resolvedValue = onChange ? value : internalSingleValue;
  const selectedOption = options.find(o => o.value === resolvedValue);
  const displayValue = multiSelect
    ? (activeValues.length === 0 ? placeholder : `${activeValues.length} selected`)
    : (selectedOption?.triggerLabel ?? selectedOption?.label ?? placeholder);
  const isPlaceholder = multiSelect ? activeValues.length === 0 : !selectedOption;

  // Module filter (variant): the selected module scopes the options.
  const hasModuleFilter = Array.isArray(moduleFilter) && moduleFilter.length > 0;
  const [internalModule, setInternalModule] = useState(() =>
    hasModuleFilter ? (moduleFilter.includes('Leads') ? 'Leads' : moduleFilter[0]) : undefined
  );
  const [moduleOpen, setModuleOpen] = useState(false);
  const moduleRef = useRef(null);
  const activeModule = moduleValue ?? internalModule;

  const selectModule = (m) => {
    if (onModuleChange) onModuleChange(m);
    else setInternalModule(m);
    setModuleOpen(false);
  };

  // Close the module list on any press outside it.
  useEffect(() => {
    if (!moduleOpen) return;
    const onDown = (e) => {
      if (!moduleRef.current?.contains(e.target)) setModuleOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [moduleOpen]);

  // Auto-enable search when there are 10 or more options (or a module filter is shown)
  const isSearchable = searchable || options.length >= searchThreshold || hasModuleFilter;

  const scopedOptions = hasModuleFilter
    ? options.filter(o => !o.module || o.module === activeModule)
    : options;

  const filtered = isSearchable && search
    ? scopedOptions.filter(o => o.label.toLowerCase().includes(search.toLowerCase()))
    : scopedOptions;

  // O(1) index lookup for grouped rendering
  const filteredIndexMap = new Map(filtered.map((o, i) => [o.value, i]));

  const toggle = () => {
    if (disabled) return;
    setOpen(prev => {
      if (!prev) setSearch('');
      return !prev;
    });
  };

  const openSubmenu = (opt, idx, element, focus = false) => {
    if (opt.disabled || (!opt.submenu && !opt.submenuContent) || !element) return;
    const rect = element.getBoundingClientRect();
    setFooterSubmenu(null);
    setSubmenuState({ idx, top: rect.top, left: rect.right, anchorLeft: rect.left });
    if (focus) requestAnimationFrame(() => submenuRef.current?.querySelector('button, [tabindex="0"]')?.focus());
  };

  const openFooterSubmenu = (element) => {
    const rect = element.getBoundingClientRect();
    const panelRect = panelRef.current?.getBoundingClientRect();
    setSubmenuState(null);
    setFooterSubmenu({ top: rect.top, left: panelRect ? panelRect.right + 2 : rect.right });
  };

  const selectSingle = (opt) => {
    if (opt.disabled) return;
    if (onChange) {
      onChange(opt.value);
    } else {
      setInternalSingleValue(opt.value);
    }
    setOpen(false);
    setSearch('');
  };

  const toggleMulti = (opt) => {
    if (opt.disabled) return;
    const next = activeValues.includes(opt.value)
      ? activeValues.filter(v => v !== opt.value)
      : [...activeValues, opt.value];
    if (onMultiChange) {
      onMultiChange(next);
    } else {
      setInternalSelected(next);
    }
  };

  const handleDone = () => {
    onMultiChange?.(activeValues);
    setOpen(false);
    setSearch('');
  };

  // Close on outside click — check both trigger wrapper and portal panel
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      const t = e.target;
      if (!rootRef.current?.contains(t) && !panelRef.current?.contains(t) && !submenuRef.current?.contains(t) && !footerFlyoutRef.current?.contains(t)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Compute panel position on open; track scroll/resize while open
  useEffect(() => {
    if (open) {
      justOpenedRef.current = isSearchable; // signal: focus search on next panelPos render
      scrollInitRef.current = false;        // reset so scroll-to-selected runs on next panelPos render
      updatePanelPos();
    } else {
      setPanelPos(null);
      setSubmenuState(null);
      setFooterSubmenu(null);
      justOpenedRef.current = false;
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    window.addEventListener('resize', updatePanelPos);
    return () => {
      window.removeEventListener('resize', updatePanelPos);
    };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lock scroll on the nearest scrollable ancestor while panel is open
  useEffect(() => {
    if (!open || !rootRef.current || !lockScroll) return;
    let el = rootRef.current.parentElement;
    while (el && el !== document.body) {
      const { overflowY } = window.getComputedStyle(el);
      if (overflowY === 'auto' || overflowY === 'scroll') break;
      el = el.parentElement;
    }
    const target = (el && el !== document.body) ? el : document.body;
    const prev = target.style.overflowY;
    target.style.overflowY = 'hidden';
    return () => { target.style.overflowY = prev; };
  }, [open, lockScroll]);

  // Focus search input + scroll selected option to display position 2 on first render
  useEffect(() => {
    if (!panelPos) return;
    if (justOpenedRef.current) {
      justOpenedRef.current = false;
      searchRef.current?.focus();
    }
    if (!scrollInitRef.current && listRef.current) {
      scrollInitRef.current = true;
      const selectedEl = listRef.current.querySelector('[data-selected]');
      if (selectedEl) {
        const itemHeight = selectedEl.offsetHeight;
        const scroller = centerSelected && getComputedStyle(panelRef.current).overflowY === 'auto' ? panelRef.current : listRef.current;
        if (centerSelected) {
          scroller.scrollTop += selectedEl.getBoundingClientRect().top - scroller.getBoundingClientRect().top - (scroller.clientHeight - itemHeight) / 2;
        } else {
          scroller.scrollTop = Math.max(0, selectedEl.offsetTop - itemHeight * 3);
        }
      }
    }
  }, [panelPos]);

  // Initialize activeIndex when panel opens: selected option index, or -1 if nothing selected
  useEffect(() => {
    if (open) {
      const selIdx = filtered.findIndex(o => o.value === resolvedValue && !o.disabled);
      setActiveIndex(selIdx >= 0 ? selIdx : -1);
    } else {
      setActiveIndex(-1);
    }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reset to first enabled option when search filter or module changes
  useEffect(() => {
    if (!open) return;
    const first = filtered.findIndex(o => !o.disabled);
    setActiveIndex(first >= 0 ? first : 0);
  }, [search, activeModule]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll active option into view — only for keyboard navigation, not mouse hover
  useEffect(() => {
    if (!isKeyNavRef.current || activeIndex < 0 || !listRef.current) return;
    isKeyNavRef.current = false;
    const el = listRef.current.querySelector(`[data-option-index="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); triggerRef.current?.focus(); return; }
    if (!open) return;
    if (e.key === 'ArrowRight' && filtered[activeIndex]?.actions?.length) {
      e.preventDefault();
      listRef.current?.querySelector(`[data-option-index="${activeIndex}"] button`)?.focus();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      isKeyNavRef.current = true;
      setActiveIndex(prev => {
        let next = prev + 1;
        while (next < filtered.length && filtered[next]?.disabled) next++;
        return next < filtered.length ? next : prev;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      isKeyNavRef.current = true;
      setActiveIndex(prev => {
        let next = prev - 1;
        while (next >= 0 && filtered[next]?.disabled) next--;
        return next >= 0 ? next : prev;
      });
    } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      const opt = filtered[activeIndex];
      if (opt && !opt.disabled) {
        if (opt.submenu || opt.submenuContent) {
          e.preventDefault();
          openSubmenu(opt, activeIndex, listRef.current?.querySelector(`[data-option-index="${activeIndex}"]`), true);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          multiSelect ? toggleMulti(opt) : selectSingle(opt);
        }
      }
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────

  const rootVariant = disabled ? 'disabled' : error ? 'error' : undefined;
  const rootStyle = {
    width: typeof width === 'number' ? `${width}px` : width,
    ...style,
  };

  const grouped = groupOptions(filtered);
  const hasGroups = filtered.some(o => o.group);

  const renderOption = (opt, idx) => {
    const isSelected = multiSelect
      ? activeValues.includes(opt.value)
      : opt.value === resolvedValue;

    const option = (
      <div
        key={opt.value}
        className='dropdown-option'
        data-description={!!opt.description || undefined}
        role="option"
        aria-selected={isSelected}
        aria-disabled={opt.disabled}
        data-selected={isSelected || undefined}
        data-disabled={opt.disabled || undefined}
        data-active={activeIndex === idx || undefined}
        data-option-index={idx}
        data-submenu={(opt.submenu || opt.submenuContent) ? true : undefined}
        aria-haspopup={opt.submenuContent ? 'dialog' : opt.submenu ? 'menu' : undefined}
        aria-expanded={(opt.submenu || opt.submenuContent) ? submenuState?.idx === idx : undefined}
        onMouseEnter={event => {
          setActiveIndex(idx);
          if (opt.submenu || opt.submenuContent) {
            openSubmenu(opt, idx, event.currentTarget);
          } else {
            setSubmenuState(null);
          }
        }}
        onClick={event => (opt.submenu || opt.submenuContent)
          ? openSubmenu(opt, idx, event.currentTarget, true)
          : multiSelect ? toggleMulti(opt) : selectSingle(opt)}
      >
        {multiSelect ? (
          <span className='dropdown-option-check' aria-hidden="true">
            <span className={isSelected ? 'dropdown-multi-check-on' : 'dropdown-multi-check-off'} />
          </span>
        ) : showSelectionIndicator ? (
          <span className='dropdown-option-check'>
            {isSelected && <Check aria-hidden="true" />}
          </span>
        ) : null}
        {opt.icon && <span className='dropdown-option-icon' aria-hidden="true">{opt.icon}</span>}
        {(opt.submenu || opt.submenuContent) && <ChevronDownFilled className='dropdown-submenu-chevron' aria-hidden="true" />}
        {opt.description ? <span className='dropdown-option-content'>
          <span className='dropdown-option-label'>{opt.label}</span>
          <span className='dropdown-option-description'>{opt.description}</span>
        </span> : <TruncatedLabel text={opt.label} className='dropdown-option-label' wrapperStyle={{ flex: 1, minWidth: 0 }} tooltipVariant={tooltipVariant} tooltipMaxWidth={tooltipMaxWidth} />}
        {opt.actions?.length > 0 && <span className='dropdown-option-actions'>
          {opt.actions.map(action => <button type="button" key={action.label} aria-label={action.label}
            className={action.destructive ? 'dropdown-option-action dropdown-option-action--danger' : 'dropdown-option-action'}
            onKeyDown={event => {
              if (event.key === 'Escape') { event.preventDefault(); setOpen(false); triggerRef.current?.focus(); }
              if (event.key === 'ArrowLeft') { event.preventDefault(); triggerRef.current?.focus(); }
              event.stopPropagation();
            }}
            onClick={event => { event.stopPropagation(); action.onClick?.(); setOpen(false); }}>
            {action.icon}
          </button>)}
        </span>}
        {opt.trailingIcon && <span style={{ display: 'inline-flex', flexShrink: 0, marginRight: 'var(--ds-space-2, 8px)' }}>{opt.trailingIcon}</span>}
      </div>
    );
    return opt.disabled && opt.disabledTooltip ? (
      <Tooltip key={opt.value} content={opt.disabledTooltip} placement="top" followCursor maxWidth={600}
        wrapperStyle={{ display: 'block' }}>
        {option}
      </Tooltip>
    ) : option;
  };

  const submenuOption = submenuState ? filtered[submenuState.idx] : null;
  const submenuFlyout = open && submenuOption && (submenuOption.submenu || submenuOption.submenuContent) && createPortal(
    <div
      ref={element => {
        submenuRef.current = element;
        if (!element) return;
        const rect = element.getBoundingClientRect();
        const inset = parseFloat(getComputedStyle(element).paddingTop) || 0;
        const left = rect.right > window.innerWidth
          ? Math.max(inset, submenuState.anchorLeft - rect.width)
          : submenuState.left;
        element.style.left = `${left}px`;
        element.style.top = `${Math.max(inset, Math.min(submenuState.top, window.innerHeight - rect.height - inset))}px`;
      }}
      className='dropdown-submenu-flyout'
      style={{ top: submenuState.top, left: submenuState.left }}
      role={submenuOption.submenuContent ? 'dialog' : 'menu'}
      aria-label={submenuOption.label}
      onKeyDown={event => {
        if (event.key === 'Escape' || (event.key === 'ArrowLeft' && !submenuOption.submenuContent)) {
          event.preventDefault();
          event.stopPropagation();
          setSubmenuState(null);
          triggerRef.current?.focus();
        }
      }}
      onMouseLeave={() => { if (!submenuOption.submenuContent) setSubmenuState(null); }}
    >
      {submenuOption.submenuContent ? submenuOption.submenuContent({ close: () => { setOpen(false); triggerRef.current?.focus(); } }) : submenuOption.submenu.map(sub => (
        <div
          key={sub.value}
          className='dropdown-submenu-item'
          role="menuitem"
          data-selected={sub.value === resolvedValue || undefined}
          onClick={() => selectSingle(sub)}
        >
          {sub.label}
        </div>
      ))}
    </div>,
    document.body,
  );

  const optionListEl = (
    <div
      className='dropdown-option-list'
      ref={listRef}
      onMouseLeave={() => setActiveIndex(-1)}
    >
      {filtered.length === 0 ? (
        <div className='dropdown-no-results'>No results found</div>
      ) : hasGroups ? (
        Array.from(grouped.entries()).map(([groupKey, groupOpts]) => (
          <div key={groupKey ?? '__ungrouped'} className='dropdown-option-group'>
            {groupKey && (
              <div className='dropdown-group-heading'>{groupKey}</div>
            )}
            {groupOpts.map(opt => renderOption(opt, filteredIndexMap.get(opt.value) ?? 0))}
          </div>
        ))
      ) : (
        filtered.map((opt, idx) => renderOption(opt, idx))
      )}
    </div>
  );

  const panelContent = open && panelPos ? createPortal(
    <>
    {/* Transparent layer under the panel: swallows clicks and hover on the page behind it. */}
    {showBackdrop && <div className='dropdown-backdrop' aria-hidden="true" onMouseDown={() => setOpen(false)} />}
    <div
      ref={panelRef}
      id={listId}
      className='dropdown-panel'
      data-size={size === 'md' ? undefined : size}
      style={{
          top: panelPos.top,
          left: panelPos.left,
          width: panelPos.width,
          ...(typeof panelStyle === 'function' ? panelStyle(panelPos) : panelStyle),
        }}
      role="listbox"
      aria-label={label}
      aria-multiselectable={multiSelect}
      onKeyDown={handleKeyDown}
    >
      {isSearchable && (
        <div className={hasModuleFilter ? 'dropdown-search-row dropdown-search-row--filter' : 'dropdown-search-row'}>
          {hasModuleFilter && (
            <div className='dropdown-filter-module' ref={moduleRef}>
              <button
                type="button"
                className='dropdown-filter-module-trigger'
                aria-label={moduleFilterAriaLabel}
                aria-haspopup="listbox"
                aria-expanded={moduleOpen}
                onClick={() => setModuleOpen(o => !o)}
              >
                <span>{activeModule}</span>
                <ChevronDownFilled aria-hidden="true" />
              </button>
              {moduleOpen && (
                <div className='dropdown-filter-module-list' role="listbox" aria-label={moduleFilterAriaLabel}>
                  {moduleFilter.map(m => (
                    <div
                      key={m}
                      role="option"
                      aria-selected={m === activeModule}
                      data-active={m === activeModule || undefined}
                      className='dropdown-filter-module-option'
                      onClick={() => selectModule(m)}
                    >
                      <span className='dropdown-filter-module-check' aria-hidden="true">
                        {m === activeModule && <Check />}
                      </span>
                      {m}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          <div className={hasModuleFilter ? 'dropdown-search-box dropdown-search-box--joined' : 'dropdown-search-box'}>
            <span className='dropdown-search-icon'><SearchIcon /></span>
            <input
              ref={searchRef}
              className='dropdown-search-input'
              type="text"
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search options"
            />
            {search && (
              <button
                type="button"
                className='dropdown-clear-btn'
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>
      )}

      {onRefresh && (
        <div className='dropdown-refresh-row'>
          <button
            type="button"
            className='dropdown-refresh-btn'
            data-variant={refreshVariant}
            aria-label={refreshLabel}
            title={refreshLabel}
            onClick={() => onRefresh()}
          >
            <RefreshIcon />
            {refreshVariant === 'label' && <span>{refreshLabel}</span>}
          </button>
        </div>
      )}

      {optionListEl}
      {submenuFlyout}

      {open && footerAction?.submenu && footerSubmenu && createPortal(
        <div
          ref={footerFlyoutRef}
          className='dropdown-submenu-flyout'
          role="menu"
          aria-label={footerAction.label}
          style={{ top: footerSubmenu.top, left: footerSubmenu.left }}
          onMouseLeave={() => setFooterSubmenu(null)}
        >
          {footerAction.submenu.map(item => (
            <div
              key={item.label}
              className='dropdown-submenu-item'
              role="menuitem"
              tabIndex={0}
              onClick={() => { item.onClick?.(); setOpen(false); }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  item.onClick?.();
                  setOpen(false);
                }
              }}
            >
              {item.label}
            </div>
          ))}
        </div>,
        document.body,
      )}

      {(multiSelect || footerAction) && (
        <div className='dropdown-panel-footer'>
          {multiSelect && (
            <button type="button" className='dropdown-done-btn' onClick={handleDone}>
              Done
            </button>
          )}
          {footerAction?.submenu && (
            <button
              type="button"
              className='dropdown-footer-action-btn'
              aria-haspopup="menu"
              aria-expanded={!!footerSubmenu}
              onMouseEnter={e => openFooterSubmenu(e.currentTarget)}
              onClick={e => (footerSubmenu ? setFooterSubmenu(null) : openFooterSubmenu(e.currentTarget))}
            >
              <span className='dropdown-footer-action-icon' aria-hidden="true">
                {footerAction.icon ?? <PlusIcon />}
              </span>
              <span className='dropdown-footer-action-label'>{footerAction.label}</span>
              <ChevronDownFilled className='dropdown-submenu-chevron' aria-hidden="true" />
            </button>
          )}
          {footerAction && !footerAction.submenu && (
            <button
              type="button"
              className='dropdown-footer-action-btn'
              onClick={() => { footerAction.onClick(); setOpen(false); }}
            >
              <span className='dropdown-footer-action-icon' aria-hidden="true">
                {footerAction.icon ?? <PlusIcon />}
              </span>
              {footerAction.label}
            </button>
          )}
        </div>
      )}
    </div>
    </>,
    document.body
  ) : null;

  const Trigger = triggerButtonVariant ? Button : 'button';
  const dropdownEl = (
    <div ref={rootRef} className='dropdown-dropdown-wrapper' data-size={size === 'md' ? undefined : size} data-clearable={(clearable && selectedOption) || undefined} onKeyDown={handleKeyDown}>
      <Trigger
        ref={triggerRef}
        id={triggerId}
        type="button"
        {...(triggerButtonVariant
          ? { variant: triggerButtonVariant, size: 'md', arrow: !triggerIcon, split: false, isOpen: open }
          : { className: 'dropdown-trigger' })}
        disabled={disabled}
        aria-label={triggerAriaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-required={required}
        data-required={required || undefined}
        data-open={open || undefined}
        onClick={toggle}
      >
        {triggerIcon ? (
          <span className='dropdown-trigger-icon' aria-hidden="true">{triggerIcon}</span>
        ) : triggerButtonVariant ? (
          displayValue
        ) : (
          <>
            {leadingIcon && <span className="dropdown-leading-icon" aria-hidden="true">{leadingIcon}</span>}
            <TruncatedLabel
              text={displayValue}
              tooltipVariant={tooltipVariant}
              tooltipMaxWidth={tooltipMaxWidth}
              className='dropdown-trigger-value'
              wrapperStyle={{ flex: 1, minWidth: 0 }}
              spanProps={{ 'data-placeholder': isPlaceholder || undefined }}
            />
            <span className='dropdown-chevron' aria-hidden="true">
              <ChevronDownFilled aria-hidden="true" />
            </span>
          </>
        )}
      </Trigger>
      {clearable && !multiSelect && !triggerButtonVariant && !disabled && selectedOption && (
        <button
          type="button"
          className='dropdown-trigger-clear'
          aria-label={clearAriaLabel}
          onClick={(e) => {
            e.stopPropagation();
            setOpen(false);
            if (onChange) onChange('');
            else setInternalSingleValue('');
            triggerRef.current?.focus();
          }}
        >
          <CloseIcon />
        </button>
      )}
      {panelContent}
    </div>
  );

  const helperEl = helperText
    ? <span className='dropdown-helper-text'>{helperText}</span>
    : null;

  const labelEl = label
    ? <span className='dropdown-label'>{label}</span>
    : null;

  if (layout === 'horizontal' && label) {
    const formRowStyle = columns ? { gridTemplateColumns: columns } : undefined;
    return (
      <div className='dropdown-root' style={rootStyle} data-variant={rootVariant}>
        <div className='dropdown-form-row' style={formRowStyle}>
          {labelEl}
          <div className='dropdown-field-column'>
            {dropdownEl}
            {helperEl}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`dropdown-root dropdown-vertical`} style={rootStyle} data-variant={rootVariant}>
      {labelEl}
      {dropdownEl}
      {helperEl}
    </div>
  );
}

export default Dropdown;
