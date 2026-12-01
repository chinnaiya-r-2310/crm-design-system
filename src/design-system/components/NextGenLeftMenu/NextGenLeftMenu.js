import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import homeSvg from './animated/home.svg?raw';
import animateHome from './animated/home.js';
import workqueueSvg from './animated/workqueue.svg?raw';
import animateWorkqueue from './animated/workqueue.js';
import reportsSvg from './animated/reports.svg?raw';
import animateReports from './animated/reports.js';
import agentsSvg from './animated/agents.svg?raw';
import animateAgents from './animated/agents.js';
import mcpSvg from './animated/mcp.svg?raw';
import animateMCP from './animated/mcp.js';
import './NextGenLeftMenu.css';
import noSearchResults from '../../foundations/illustrations/no-search-results-inverse.svg';
import {
  Search, More, Check, Settings, ChevronDownFilled, ChevronUp, Folder, SidebarCollapse,
  ModuleMyJobs,
  ModuleContacts, ModuleLeads, ModuleDeals, ModuleAccounts,
  ModuleForecasts, ModuleSolutions, ModuleProducts, ModuleCases,
  ModuleActivities, ModuleMeeting, ModuleDocs, ModuleSocial, ModuleCustom,
} from '../../foundations/icons/Icons';
import { Icon } from '../Icon/Icon';
import { Dropdown } from '../Dropdown/Dropdown';
import { Tooltip } from '../Tooltip/Tooltip';
import { Modal } from '../Modal/Modal';

const PlusIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

// ─────────────────────────────────────────────────────────────────────────────
// Default data
// ─────────────────────────────────────────────────────────────────────────────

// Both panel states share the same navigation so collapsing preserves every item.
const DEFAULT_TOP_NAV = [
  { id: 'home', label: 'Home', iconName: 'CrmNewhome', color: 'var(--ds-icon-primary-link-blue)' },
  { id: 'workqueue', label: 'Workqueue', iconName: 'CrmNewworkqueue', color: 'var(--ds-icon-primary-orange)' },
  { id: 'analytics', label: 'Analytics', iconName: 'CrmNewDashboard', color: 'var(--ds-icon-primary-purple)' },
  { id: 'reports', label: 'Reports', iconName: 'CrmNewReport', color: 'var(--ds-icon-primary-pink)' },
  { id: 'my-requests', label: 'My Requests', iconName: 'CrmNewworkqueue', color: 'var(--ds-icon-primary-green)' },
  { id: 'agents', label: 'Agents', iconName: 'CrmZiaNewAgent', color: 'var(--ds-icon-primary-orange-yellow)' },
  { id: 'mcp', label: 'MCP', iconName: 'CrmCpq', color: 'var(--ds-icon-primary-greenish-cyan)' },
];

// Only these supplied assets animate; all other navigation icons stay static.
const ANIMATED_ICONS = {
  home: { iconName: 'CrmNewhome', svg: homeSvg, bind: animateHome },
  workqueue: { iconName: 'CrmNewworkqueue', svg: workqueueSvg, bind: animateWorkqueue },
  reports: { iconName: 'CrmNewReport', svg: reportsSvg, bind: animateReports },
  agents: { iconName: 'CrmZiaNewAgent', svg: agentsSvg, bind: animateAgents },
  mcp: { iconName: 'CrmCpq', svg: mcpSvg, bind: animateMCP },
};

function animatedIconFor(item) {
  const asset = ANIMATED_ICONS[item.id];
  return asset?.iconName === item.iconName ? asset : undefined;
}

const DEFAULT_MODULES = [
  { id: 'contacts',   label: 'Contacts',   icon: ModuleContacts },
  { id: 'leads',      label: 'Leads',      icon: ModuleLeads },
  { id: 'deals',      label: 'Deals',      icon: ModuleDeals },
  { id: 'accounts',   label: 'Accounts',   icon: ModuleAccounts },
  { id: 'forecasts',  label: 'Forecasts',  icon: ModuleForecasts },
  { id: 'solutions',  label: 'Solutions',  icon: ModuleSolutions },
  { id: 'products',   label: 'Products',   icon: ModuleProducts },
  { id: 'case-study', label: 'Case Study', icon: ModuleCases },
  {
    id: 'activity', label: 'Activity', type: 'folder',
    children: [
      { id: 'calls',    label: 'Calls',    icon: ModuleActivities },
      { id: 'meetings', label: 'Meetings', icon: ModuleMeeting },
      { id: 'tasks',    label: 'Tasks',    icon: ModuleMyJobs },
    ],
  },
  { id: 'demo-request',           label: 'Demo Request',           icon: ModuleCustom },
  { id: 'expanse-tracking',       label: 'Expanse Tracking',       icon: ModuleCustom },
  { id: 'social-media-strategy',  label: 'Social Media Strategy',  icon: ModuleSocial },
  { id: 'influencer-outreach',    label: 'Influencer Outreach',    icon: ModuleCustom },
  { id: 'budget-allocation',      label: 'Budget Allocation S...',  icon: ModuleCustom },
  { id: 'brand-voice',            label: 'Brand Voice and Gui...', icon: ModuleDocs },
  { id: 'bugs-ideas',             label: 'Bugs and Ideas',         icon: ModuleCustom },
  { id: 'strategy-presentation',  label: 'Strategy Presentation',  icon: ModuleDocs },
];

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export function NextGenLeftMenu({
  appName = 'Zoho CRM',
  teamspaceName = 'CRM Teamspace',
  topNavItems,
  modules = DEFAULT_MODULES,
  activeId,
  onItemClick,
  defaultOpenFolders = ['activity'],
  width = 240,
  defaultCollapsed = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  teamspaces: teamspaceItems,
  onTeamspaceChange,
  hasTeamspaces = true,
  teamspacesSupported = true,
  freeEdition = false,
  permissionsEnabled = true,
  canManageTeamspaces = false,
  currentUserId,
  mobile = false,
  newPanel = true,
  teamspaceLimitReached = false,
  onEditTeamspace,
  onDeleteTeamspace,
  onCreateTeamspace,
  onManageTeamspaces,
}) {
  const [selectedTeamspace, setSelectedTeamspace] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  // Cache demo ordering per Teamspace; never shuffle during rendering.
  const teamspaceModuleOrders = useRef(new Map());
  const defaultTeamspaceNames = [...new Set([teamspaceName, 'Zoho Notebook For Zoho CRM', 'MyDocSafe Plugin For Zoho CRM', 'New Teamspace', 'Manoj Teamspace', 'PixelPerfect', 'Sales Team', 'Design Team1', 'UX Teamspace', 'Pascal Stone'])];
  const teamspaces = teamspaceItems ?? defaultTeamspaceNames.map((name, index) => ({ id: name, name, category: index === 0 ? 0 : 1 }));
  const selectedSpace = teamspaces.find(space => space.id === selectedTeamspace) ?? teamspaces.find(space => space.name === teamspaceName) ?? teamspaces[0];
  const currentTeamspace = selectedSpace?.name ?? teamspaceName;
  const teamspaceColor = space => space?.color ?? `var(--ds-icon-primary-${['pink', 'pinkish-red', 'pink', 'cyan-blue', 'base', 'orange', 'pinkish-red', 'greenish-cyan', 'greenish-cyan', 'purple'][Math.max(0, teamspaces.indexOf(space)) % 10]})`;
  const selectedTeamspaceStyle = { background: teamspaceColor(selectedSpace) };
  const switcherEnabled = hasTeamspaces && teamspacesSupported && !freeEdition && teamspaces.length > 0;
  const switchTeamspace = id => {
    if (id === selectedSpace?.id) return;
    if (selectedSpace && !teamspaceModuleOrders.current.has(selectedSpace.id)) {
      teamspaceModuleOrders.current.set(selectedSpace.id, modules.map(item => item.id));
    }
    if (!teamspaceModuleOrders.current.has(id)) {
      const order = modules.map(item => item.id);
      for (let index = order.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
      }
      const previous = teamspaceModuleOrders.current.get(selectedSpace?.id);
      if (order.length > 1 && order.every((item, index) => item === previous?.[index])) {
        order.push(order.shift());
      }
      teamspaceModuleOrders.current.set(id, order);
    }
    setSearch('');
    setOpenFolders(new Set(defaultOpenFolders));
    setSelectedTeamspace(id);
    onTeamspaceChange?.(id);
  };
  const managementOptions = [
    { value: 'create', label: 'New Teamspace', icon: <PlusIcon />, disabled: teamspaceLimitReached || !onCreateTeamspace, disabledTooltip: teamspaceLimitReached ? 'Teamspace limit reached' : undefined },
    { value: 'manage', label: 'Manage Teamspaces', icon: <Settings />, disabled: !onManageTeamspaces },
  ];
  const manageTeamspace = value => {
    if (value === 'create' && !teamspaceLimitReached) onCreateTeamspace?.();
    if (value === 'manage') onManageTeamspaces?.();
  };

  const navigationRef = useRef(null);
  const teamspaceTriggerRef = useRef(null);
  const teamspaceMenuRef = useRef(null);
  const closeTimerRef = useRef(null);
  const teamspaceMenuId = useId();
  const [teamspacePosition, setTeamspacePosition] = useState(null);
  const teamspaceOpen = teamspacePosition !== null;
  const isInsideTeamspace = target => {
    const flyout = teamspaceMenuRef.current;
    const listId = flyout?.querySelector('.dropdown-trigger')?.getAttribute('aria-controls');
    return flyout?.contains(target) || (listId && document.getElementById(listId)?.contains(target));
  };
  const cancelTeamspaceClose = () => clearTimeout(closeTimerRef.current);
  const closeTeamspace = () => {
    cancelTeamspaceClose();
    setTeamspacePosition(null);
  };
  const scheduleTeamspaceClose = () => {
    cancelTeamspaceClose();
    closeTimerRef.current = setTimeout(() => {
      if (!isInsideTeamspace(document.activeElement) && !teamspaceMenuRef.current?.querySelector('.dropdown-trigger[aria-expanded="true"]')) setTeamspacePosition(null);
    }, 150);
  };
  const openTeamspace = () => {
    cancelTeamspaceClose();
    const rect = teamspaceTriggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const height = Math.min(520, window.innerHeight - 16);
    const width = Math.min(260, window.innerWidth - rect.right - 16);
    setTeamspacePosition({
      top: Math.max(8, Math.min(rect.top, window.innerHeight - height - 8)),
      left: rect.right,
      width: Math.max(0, width),
      maxHeight: height,
    });
  };
  useEffect(() => () => clearTimeout(closeTimerRef.current), []);
  useEffect(() => {
    if (!teamspaceOpen) return;
    teamspaceMenuRef.current?.querySelector('.nglm-search-input')?.focus({ preventScroll: true });
    const onPointerDown = event => {
      if (!isInsideTeamspace(event.target) && !teamspaceTriggerRef.current?.contains(event.target)) {
        setTeamspacePosition(null);
      }
    };
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        if (teamspaceMenuRef.current?.querySelector('.dropdown-trigger[aria-expanded="true"]')) return;
        event.preventDefault();
        teamspaceTriggerRef.current?.focus();
        setTeamspacePosition(null);
      }
    };
    const onResize = () => setTeamspacePosition(null);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [teamspaceOpen]);
  useEffect(() => {
    const disposers = [...navigationRef.current.querySelectorAll('[data-nglm-animation]')].map(host => {
      const svg = host.querySelector('svg');
      const trigger = host.closest('button');
      return ANIMATED_ICONS[host.dataset.nglmAnimation].bind(trigger, svg);
    });
    return () => disposers.forEach(dispose => dispose());
  });

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const collapsed = controlledCollapsed ?? internalCollapsed;
  const navigationItems = topNavItems ?? DEFAULT_TOP_NAV;
  const toggleCollapsed = () => {
    closeTeamspace();
    if (controlledCollapsed === undefined) setInternalCollapsed(!collapsed);
    onCollapsedChange?.(!collapsed);
  };
  const [openFolders, setOpenFolders] = useState(() => new Set(defaultOpenFolders));
  const [search, setSearch] = useState('');

  const toggleFolder = (id) => {
    setOpenFolders(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const q = search.toLowerCase();
  const filterModules = (items) => items.reduce((acc, item) => {
    if (item.type === 'folder') {
      const children = item.children || [];
      const matchesFolder = item.label.toLowerCase().includes(q);
      const kids = matchesFolder ? children : children.filter(child => child.label.toLowerCase().includes(q));
      // Never show empty folders, including in search results and custom Teamspaces.
      if (kids.length) acc.push({ ...item, children: kids });
    } else if (item.label.toLowerCase().includes(q)) {
      acc.push(item);
    }
    return acc;
  }, []);

  const moduleOrder = teamspaceModuleOrders.current.get(selectedSpace?.id);
  // Explicit Teamspace modules take precedence over the demo ordering.
  const teamspaceModules = selectedSpace?.modules ?? (moduleOrder
    ? [...modules].sort((a, b) => {
      const rank = id => {
        const index = moduleOrder.indexOf(id);
        return index < 0 ? moduleOrder.length : index;
      };
      return rank(a.id) - rank(b.id);
    })
    : modules);
  const visibleModules = filterModules(teamspaceModules);

  const renderItem = (item) => {
    const IconComp = item.icon;
    const isActive = activeId === item.id;
    return (
      <div key={item.id} style={{ display: 'block', width: '100%' }}>
        <button
          type="button"
          className={`nglm-item nglm-module-item${isActive ? ' nglm-active' : ''}`}
          onClick={() => onItemClick?.(item.id)}
        >
          {IconComp && <span className="nglm-item-icon"><IconComp /></span>}
          <span className="nglm-item-label">{item.label}</span>
          <button
            type="button"
            className="nglm-item-action"
            aria-label={`More options for ${item.label}`}
            onClick={e => { e.stopPropagation(); }}
          >
            <More />
          </button>
        </button>
      </div>
    );
  };

  const renderFolder = (item) => {
    const isOpen = openFolders.has(item.id) || (q && (item.children || []).length > 0);
    const hasChildren = (item.children || []).length > 0;
    return (
      <div key={item.id} className="nglm-folder">
        <div style={{ display: 'block', width: '100%' }}>
          <button
            type="button"
            className="nglm-item nglm-module-item nglm-folder-trigger"
            aria-expanded={Boolean(isOpen)}
            onClick={() => toggleFolder(item.id)}
          >
            <span className="nglm-item-icon nglm-folder-icon"><Folder /></span>
            <span className="nglm-item-label">{item.label}</span>
            <button
              type="button"
              className="nglm-item-action"
              aria-label={`More options for ${item.label}`}
              onClick={e => { e.stopPropagation(); }}
            >
              <More />
            </button>
            <span className="nglm-folder-chevron">
              {isOpen ? <ChevronUp /> : <ChevronDownFilled />}
            </span>
          </button>
        </div>
        {hasChildren && (
          <div className="nglm-folder-panel" data-open={Boolean(isOpen)} inert={!isOpen}>
            <div className="nglm-folder-children">
              {(item.children || []).map(child => renderItem(child))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const deleteConfirmation = <Modal isOpen={Boolean(pendingDelete)} type="alert" variant="warning"
    title="Delete Teamspace?" description={`Delete ${pendingDelete?.name ?? 'this Teamspace'}? This action cannot be undone.`}
    confirmLabel="Delete" onClose={() => setPendingDelete(null)}
    onSave={() => { onDeleteTeamspace?.(pendingDelete.id); setPendingDelete(null); }} />;

  const teamspaceSelector = (
    <Dropdown
      width="100%"
      value={selectedSpace?.id}
      disabled={!switcherEnabled}
      lockScroll={false}
      showBackdrop={false}
      centerSelected
      triggerAriaLabel="Switch Teamspace"
      placeholder="Change Teamspace"
      leadingIcon={<span className="nglm-ts-badge nglm-teamspace-option" style={selectedTeamspaceStyle} aria-hidden="true">{selectedSpace?.image ? <img src={selectedSpace.image} alt="" /> : currentTeamspace.split(' ').map(word => word[0]).slice(0, 2).join('')}</span>}
      searchThreshold={Infinity}
      options={[
        ...teamspaces.map(space => {
          const mayManage = !mobile && permissionsEnabled && (canManageTeamspaces || (currentUserId != null && space.adminId === currentUserId));
          return {
            value: space.id,
            label: space.name,
            icon: <span className="nglm-ts-badge nglm-teamspace-option" style={{ background: teamspaceColor(space) }} aria-hidden="true">{space.image ? <img src={space.image} alt="" /> : space.name.split(' ').map(word => word[0]).slice(0, 2).join('')}</span>,
            trailingIcon: space.id === selectedSpace?.id ? <span className="nglm-teamspace-selected" aria-hidden="true"><Check /></span> : undefined,
            actions: mayManage ? [
              ...(onEditTeamspace ? [{ label: `Edit ${space.name}`, icon: <Icon name="CrmEditFilledMd" size={12} />, onClick: () => onEditTeamspace(space.id) }] : []),
              ...(space.category !== 0 && onDeleteTeamspace ? [{ label: `Delete ${space.name}`, icon: <Icon name="Delete" size={12} />, destructive: true, onClick: () => setPendingDelete(space) }] : []),
            ] : [],
          };
        }),
        ...(!newPanel && canManageTeamspaces && permissionsEnabled && !mobile ? managementOptions.map(option => ({ ...option, group: 'Teamspace actions' })) : []),
      ]}
      showSelectionIndicator={false}
      panelStyle={position => ({ width: 270, maxWidth: 'calc(100vw - 16px)', maxHeight: Math.max(0, window.innerHeight - position.top - 28), left: Math.max(8, Math.min(position.left, window.innerWidth - 278)) })}
      onChange={value => managementOptions.some(option => option.value === value) ? manageTeamspace(value) : switchTeamspace(value)}
    />
  );

  if (collapsed) {
    return (
      <nav ref={navigationRef} className="nglm-root nglm-root--collapsed" aria-label={`${appName} navigation`}>
        <button
          type="button"
          className="nglm-compact-logo"
          aria-label="Expand sidebar from logo"
          aria-expanded={false}
          onClick={toggleCollapsed}
        >
          <Icon name="CrmLogoZohocrm" size={24} />
          <SidebarCollapse className="nglm-logo-toggle" aria-hidden="true" />
        </button>
        <div className="nglm-compact-items">
          {navigationItems.map(item => {
            const IconComp = item.icon;
            return (
              <div key={item.id} style={{ display: 'block', width: '100%' }}>
                <button
                  type="button"
                  className={`nglm-compact-item${activeId === item.id ? ' nglm-active' : ''}`}
                  aria-current={activeId === item.id ? 'page' : undefined}
                  onClick={() => onItemClick?.(item.id)}
                >
                  <span className="nglm-item-icon" style={{ color: item.color }}>
                    {animatedIconFor(item) ? (
                      <span className="nglm-animated-icon" data-nglm-animation={item.id} aria-hidden="true" dangerouslySetInnerHTML={{ __html: animatedIconFor(item).svg }} />
                    ) : item.iconName ? <Icon name={item.iconName} size={16} /> : IconComp && <IconComp />}
                  </span>
                  <span>{item.label}</span>
                </button>
              </div>
            );
          })}
          <button
            ref={teamspaceTriggerRef}
            type="button"
            className={`nglm-compact-item nglm-compact-teamspace${teamspaceOpen ? ' nglm-active' : ''}`}
            aria-label={currentTeamspace}
            aria-expanded={teamspaceOpen}
            aria-controls={teamspaceOpen ? teamspaceMenuId : undefined}
            onPointerEnter={openTeamspace}
            onPointerLeave={scheduleTeamspaceClose}
            onFocus={cancelTeamspaceClose}
            onBlur={event => {
              if (!isInsideTeamspace(event.relatedTarget)) scheduleTeamspaceClose();
            }}
            onClick={openTeamspace}
            onKeyDown={event => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                openTeamspace();
                requestAnimationFrame(() => teamspaceMenuRef.current?.querySelector('input')?.focus());
              }
            }}
          >
            <span className="nglm-ts-badge" style={selectedTeamspaceStyle} aria-hidden="true">{selectedSpace?.image ? <img src={selectedSpace.image} alt="" /> : currentTeamspace.charAt(0)}</span>
            <Tooltip content={currentTeamspace} placement="top" followCursor overflowSelector=".nglm-compact-teamspace-name" wrapperClassName="nglm-compact-teamspace-tooltip">
              <span className="nglm-compact-teamspace-name">{currentTeamspace}</span>
            </Tooltip>
          </button>
        </div>
        {teamspaceOpen && createPortal(
          <section
            ref={teamspaceMenuRef}
            id={teamspaceMenuId}
            className="nglm-teamspace-flyout"
            aria-label={`${currentTeamspace} modules`}
            style={teamspacePosition}
            onPointerEnter={cancelTeamspaceClose}
            onPointerLeave={scheduleTeamspaceClose}
            onBlur={event => {
              if (!isInsideTeamspace(event.relatedTarget) && event.relatedTarget !== teamspaceTriggerRef.current) scheduleTeamspaceClose();
            }}
          >
            <div className="nglm-teamspace nglm-teamspace-flyout-selector">
              <span className="nglm-ts-badge" style={selectedTeamspaceStyle} aria-hidden="true">{selectedSpace?.image ? <img src={selectedSpace.image} alt="" /> : currentTeamspace.charAt(0)}</span>
              {teamspaceSelector}
            </div>
            <div className="nglm-search-wrap">
              <span className="nglm-search-icon"><Search /></span>
              <input className="nglm-search-input" aria-label="Search Teamspace modules" placeholder="Search Modules" value={search} onChange={event => setSearch(event.target.value)} />
              {search && <button type="button" className="nglm-search-clear" aria-label="Clear module search" onClick={() => {
                setSearch('');
                teamspaceMenuRef.current?.querySelector('.nglm-search-input')?.focus({ preventScroll: true });
              }}><Icon name="CrmMaskCloseEditor" size={12} /></button>}
            </div>
            <div className="nglm-module-list">
              {visibleModules.map(item => {
                const children = item.children || [];
                const expanded = openFolders.has(item.id) || Boolean(q && children.length);
                const ItemIcon = item.type === 'folder' ? Folder : item.icon;
                return (
                  <div key={item.id}>
                    <button type="button" className={`nglm-item nglm-module-item${activeId === item.id ? ' nglm-active' : ''}`} aria-expanded={item.type === 'folder' ? expanded : undefined} aria-current={activeId === item.id ? 'page' : undefined} onClick={() => {
                      if (item.type === 'folder') toggleFolder(item.id);
                      else { onItemClick?.(item.id); closeTeamspace(); }
                    }}>
                      {ItemIcon && <span className="nglm-item-icon"><ItemIcon /></span>}
                      <span className="nglm-item-label">{item.label}</span>
                      {item.type === 'folder' && (expanded ? <ChevronUp /> : <ChevronDownFilled />)}
                    </button>
                    {item.type === 'folder' && <div className="nglm-folder-panel" data-open={expanded} inert={!expanded}><div className="nglm-folder-children">
                      {children.map(child => {
                        const ChildIcon = child.icon;
                        return <button type="button" key={child.id} className={`nglm-item nglm-module-item${activeId === child.id ? ' nglm-active' : ''}`} onClick={() => { onItemClick?.(child.id); closeTeamspace(); }}>
                          {ChildIcon && <span className="nglm-item-icon"><ChildIcon /></span>}
                          <span className="nglm-item-label">{child.label}</span>
                        </button>;
                      })}
                    </div></div>}
                  </div>
                );
              })}
              {visibleModules.length === 0 && <div className="nglm-teamspace-empty" role="status">
                <img src={noSearchResults} alt="" />
                <p>No Module(s) Found</p>
              </div>}
            </div>
          </section>, document.body,
        )}
        {deleteConfirmation}
      </nav>
    );
  }

  return (
    <nav ref={navigationRef} className="nglm-root" aria-label={`${appName} navigation`} style={{ width: typeof width === 'number' ? `${width}px` : width }}>
      {/* App header */}
      <div className="nglm-header">
        <div className="nglm-app-badge" aria-hidden="true"><Icon name="CrmLogoZohocrm" size={24} /></div>
        <span className="nglm-app-name">{appName}</span>
        <ChevronDownFilled className="nglm-header-chevron" />
        <button type="button" className="nglm-icon-btn" aria-label="Collapse sidebar" aria-expanded={true} onClick={toggleCollapsed}>
          <SidebarCollapse />
        </button>
      </div>

      {/* Top navigation */}
      <div className="nglm-top-nav">
        {navigationItems.map(item => {
          const IconComp = item.icon;
          const isActive = activeId === item.id;
          return (
            <div key={item.id} style={{ display: 'block', width: '100%' }}>
              <button
                type="button"
                className={`nglm-item${isActive ? ' nglm-active' : ''}`}
                onClick={() => onItemClick?.(item.id)}
              >
                <span className="nglm-item-icon" style={{ color: item.color }}>
                  {animatedIconFor(item) ? (
                    <span className="nglm-animated-icon" data-nglm-animation={item.id} aria-hidden="true" dangerouslySetInnerHTML={{ __html: animatedIconFor(item).svg }} />
                  ) : item.iconName ? <Icon name={item.iconName} size={16} /> : IconComp && <IconComp />}
                </span>
                <span className="nglm-item-label">{item.label}</span>
                <button
                  type="button"
                  className="nglm-item-action"
                  aria-label={`Add to ${item.label}`}
                  onClick={e => { e.stopPropagation(); }}
                >
                  <PlusIcon />
                </button>
              </button>
            </div>
          );
        })}
      </div>

      {/* Teamspace row */}
      <div className="nglm-teamspace">
        <span className="nglm-ts-badge" style={selectedTeamspaceStyle} aria-hidden="true">{selectedSpace?.image ? <img src={selectedSpace.image} alt="" /> : currentTeamspace.charAt(0)}</span>
        {teamspaceSelector}
        {newPanel && canManageTeamspaces && permissionsEnabled && !mobile && <div className="nglm-ts-more">
          <Dropdown width="100%" triggerIcon={<More />} triggerAriaLabel="More Teamspace options"
            options={managementOptions} showSelectionIndicator={false} lockScroll={false} showBackdrop={false}
            panelStyle={{ width: 'max-content', minWidth: 190 }} onChange={manageTeamspace} />
        </div>}
      </div>

      {deleteConfirmation}
      {/* Module section */}
      <div className="nglm-modules">
        <div className="nglm-search-wrap">
          <span className="nglm-search-icon"><Search /></span>
          <input
            className="nglm-search-input"
            placeholder="Search Modules"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="nglm-module-list">
          {visibleModules.map(item =>
            item.type === 'folder' ? renderFolder(item) : renderItem(item)
          )}
        </div>
      </div>
    </nav>
  );
}

export default NextGenLeftMenu;
