import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-CdSBkslR.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./NextGenLeftMenu-Cj_q3hpD.js";function o({initialActiveId:e,defaultCollapsed:t=!1}){let[n,r]=(0,s.useState)(e);return(0,c.jsxs)(`div`,{style:{display:`flex`,height:`100vh`},children:[(0,c.jsx)(a,{activeId:n,defaultCollapsed:t,onItemClick:r}),(0,c.jsx)(`div`,{style:{flex:1,background:`#f0f2f7`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontFamily:`var(--ds-font-family-base, sans-serif)`,fontSize:14,color:`#616E88`},children:n?`Active: ${n}`:`Click a menu item`})]})}var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C;e((()=>{s=t(n(),1),i(),c=r(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Design System/Components/NextGenLeftMenu`,component:a,parameters:{layout:`fullscreen`,docs:{description:{component:`Next-generation left navigation menu for Zoho CRM. Dark navy sidebar with app header, top nav, teamspace section, and searchable module list. Supports expandable folder groups. Figma: Chinnaiya-Style-Sheet node 93673-150972.`}}},argTypes:{appName:{control:`text`},teamspaceName:{control:`text`},topNavItems:{control:!1},modules:{control:!1},activeId:{control:`text`},onItemClick:{control:!1},defaultOpenFolders:{control:!1}},play:void 0},p={render:()=>(0,c.jsx)(a,{defaultCollapsed:!0,teamspaces:[{id:`sales`,name:`Sales Team`,color:`var(--ds-icon-primary-orange)`},{id:`design`,name:`Design Team`,color:`var(--ds-icon-primary-purple)`}]}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Sales Team`,exact:!0});await u.hover(r);let i=await n.findByRole(`region`,{name:`Sales Team modules`});await u.click(d(i).getByRole(`button`,{name:`Switch Teamspace`}));let a=await n.findByRole(`option`,{name:`Design Team`}),o=getComputedStyle(a.querySelector(`.nglm-ts-badge`)).backgroundColor;await u.click(a);let s=t.getByRole(`button`,{name:`Design Team`,exact:!0});await l(getComputedStyle(s.querySelector(`.nglm-ts-badge`)).backgroundColor).toBe(o),await l(getComputedStyle(i.querySelector(`.dropdown-trigger .nglm-ts-badge`)).backgroundColor).toBe(o),await u.click(t.getByRole(`button`,{name:`Expand sidebar from logo`}));let c=t.getByRole(`button`,{name:`Switch Teamspace`});await l(getComputedStyle(c.querySelector(`.nglm-ts-badge`)).backgroundColor).toBe(o)}},m={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`reports`,defaultCollapsed:!0})},h={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`reports`,defaultCollapsed:!0}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body);await l(t.queryByRole(`button`,{name:`Expand sidebar`,exact:!0})).not.toBeInTheDocument(),await l(t.getByRole(`button`,{name:`Expand sidebar from logo`})).toBeInTheDocument();let r=t.getByRole(`button`,{name:`CRM Teamspace`});await u.hover(d(r).getByText(`CRM Teamspace`)),await l(await n.findByRole(`tooltip`)).toHaveTextContent(`CRM Teamspace`),await u.unhover(d(r).getByText(`CRM Teamspace`)),await u.hover(r);let i=await n.findByRole(`region`,{name:`CRM Teamspace modules`});await u.hover(i),await l(i).toBeVisible();let a=d(i).getByRole(`textbox`,{name:`Search Teamspace modules`});await l(a).toHaveFocus(),await u.type(a,`yhu`);let o=d(i).getByRole(`status`);await l(o).toHaveTextContent(`No Module(s) Found`),await l(o.querySelector(`img`)).toBeVisible(),await u.click(d(i).getByRole(`button`,{name:`Clear module search`})),await l(a).toHaveValue(``),await l(a).toHaveFocus(),await l(d(i).queryByRole(`status`)).not.toBeInTheDocument(),await l(i.querySelector(`.nglm-teamspace-flyout-title`)).toBeNull();let s=d(i).getByRole(`button`,{name:`Switch Teamspace`});await u.click(s),await u.click(await n.findByRole(`option`,{name:/Sales Team/})),await l(s).toHaveTextContent(`Sales Team`),await l(i).toBeVisible();let c=getComputedStyle(i);await l(c.paddingRight).toBe(`3px`);let f=d(i).getByRole(`button`,{name:`Activity`,exact:!0}),p=f.nextElementSibling;await l(p).toHaveAttribute(`data-open`,`true`),await u.click(f),await l(p).toHaveAttribute(`data-open`,`false`),await l(p).toHaveAttribute(`inert`),await u.click(f),await l(p).toHaveAttribute(`data-open`,`true`),await l(p).not.toHaveAttribute(`inert`);let m=i.querySelector(`.nglm-module-list`),h=getComputedStyle(m);await l(h.scrollbarGutter).toBe(`stable`),await l(parseFloat(h.paddingInlineEnd)).toBeGreaterThanOrEqual(8);let g=m.querySelector(`.nglm-item`);await l(g.getBoundingClientRect().right).toBeLessThanOrEqual(m.getBoundingClientRect().left+m.clientLeft+m.clientWidth-8),await l(m.scrollHeight).toBeGreaterThan(m.clientHeight);let _=d(i).getByRole(`textbox`,{name:`Search Teamspace modules`});await u.type(_,`meet`),await u.click(d(i).getByRole(`button`,{name:`Meetings`,exact:!0})),await l(t.getByText(`Active: meetings`)).toBeVisible(),await l(r).toHaveAttribute(`aria-expanded`,`false`),await u.click(r),await u.keyboard(`{Escape}`),await l(r).toHaveFocus(),await l(r).toHaveAttribute(`aria-expanded`,`false`),await u.keyboard(`{ArrowRight}`),await l(await n.findByRole(`textbox`,{name:`Search Teamspace modules`})).toHaveFocus(),await u.keyboard(`{Escape}`)}},g={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Switch Teamspace`}),i=r.querySelector(`.dropdown-leading-icon`),a=r.querySelector(`.dropdown-trigger-value`);await l(getComputedStyle(r).borderTopStyle).toBe(`solid`),await l(getComputedStyle(r).borderTopWidth).toBe(`1px`),await l(getComputedStyle(i).marginRight).toBe(`0px`),await l(getComputedStyle(a).paddingInlineStart).toBe(`0px`),await l(i.getBoundingClientRect().left).toBeGreaterThan(r.getBoundingClientRect().left),await u.click(r);let o=await n.findByRole(`option`,{name:/Sales Team/}),s=r.querySelector(`.dropdown-trigger-value`),c=r.querySelector(`.dropdown-chevron`),f=o.querySelector(`.dropdown-option-label`),p=o.querySelector(`.nglm-teamspace-option`),m=getComputedStyle(p).color;await l(getComputedStyle(s).color).toBe(m),await l(getComputedStyle(c).color).toBe(m),await l(getComputedStyle(f).color).not.toBe(m);let h=o.closest(`.dropdown-panel`);await l(getComputedStyle(h).backgroundColor).toBe(`rgb(255, 255, 255)`),await l(d(h).queryByRole(`textbox`)).not.toBeInTheDocument(),await l(h.querySelector(`.nglm-teamspace-selected`)).toBeInTheDocument(),await l(getComputedStyle(f).fontFamily).toContain(`Puvi`);let g=h.querySelectorAll(`.nglm-teamspace-option`);await l(getComputedStyle(g[0]).backgroundColor).not.toBe(getComputedStyle(g[1]).backgroundColor),await l(getComputedStyle(f).color).not.toBe(getComputedStyle(o.closest(`.dropdown-panel`)).backgroundColor);let _=()=>Array.from(e.querySelectorAll(`.nglm-module-list > div > .nglm-module-item, .nglm-module-list > .nglm-folder > div > .nglm-folder-trigger`)).map(e=>e.querySelector(`.nglm-item-label`)?.textContent),v=_();await u.click(o),await l(r).toHaveTextContent(`Sales Team`);let y=_();await l(y).toHaveLength(v.length),await l(y).not.toEqual(v),await u.click(r),await u.click(await n.findByRole(`option`,{name:/CRM Teamspace/})),await l(_()).toEqual(v),await u.click(r),await u.click(await n.findByRole(`option`,{name:/Sales Team/})),await l(_()).toEqual(y)}},_={name:`Default`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{})},v={name:`Active Item — Contacts`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`contacts`})},y={name:`Active Item — Analytics (top nav)`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`analytics`})},b={render:()=>(0,c.jsx)(a,{canManageTeamspaces:!0,onEditTeamspace:()=>{},onDeleteTeamspace:()=>{},onCreateTeamspace:()=>{},onManageTeamspaces:()=>{}}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Switch Teamspace`}),i=e.ownerDocument.body.style.overflowY;await u.click(r);let a=await n.findByRole(`option`,{name:/CRM Teamspace/}),o=a.closest(`.dropdown-panel`);await l(o.getBoundingClientRect().width).toBe(270),await l(r).toHaveFocus(),await l(e.ownerDocument.body.style.overflowY).toBe(i),await l(o.querySelector(`.dropdown-option:last-child`)).toHaveStyle({marginBottom:`0px`}),await u.hover(a),await l(n.getByRole(`button`,{name:`Edit CRM Teamspace`})).toBeVisible(),await l(n.queryByRole(`button`,{name:`Delete CRM Teamspace`})).not.toBeInTheDocument();let s=n.getByRole(`option`,{name:/Sales Team/});await u.hover(s),await u.click(n.getByRole(`button`,{name:`Delete Sales Team`}));let c=await n.findByRole(`alertdialog`);await l(c).toHaveTextContent(`Delete Sales Team?`),await u.click(d(c).getByRole(`button`,{name:`Cancel`}))}},x={args:{modules:[{id:`empty`,label:`Empty folder`,type:`folder`,children:[]},{id:`missing`,label:`Missing children`,type:`folder`},{id:`activity`,label:`Activity`,type:`folder`,children:[{id:`calls`,label:`Calls`}]}]},play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body);await l(t.queryByText(`Empty folder`)).not.toBeInTheDocument(),await l(t.queryByText(`Missing children`)).not.toBeInTheDocument(),await u.type(t.getByPlaceholderText(`Search Modules`),`Activity`),await l(t.getByText(`Calls`)).toBeVisible(),await u.click(t.getByRole(`button`,{name:`Collapse sidebar`})),await u.hover(t.getByRole(`button`,{name:`CRM Teamspace`}));let r=await n.findByRole(`region`,{name:`CRM Teamspace modules`});await l(d(r).getByText(`Calls`)).toBeVisible(),await u.clear(d(r).getByRole(`textbox`)),await l(d(r).queryByText(`Empty folder`)).not.toBeInTheDocument(),await l(d(r).queryByText(`Missing children`)).not.toBeInTheDocument()}},S={args:{freeEdition:!0},play:async({canvasElement:e})=>{await l(d(e).getByRole(`button`,{name:`Switch Teamspace`})).toBeDisabled()}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <NextGenLeftMenu defaultCollapsed teamspaces={[{
    id: 'sales',
    name: 'Sales Team',
    color: 'var(--ds-icon-primary-orange)'
  }, {
    id: 'design',
    name: 'Design Team',
    color: 'var(--ds-icon-primary-purple)'
  }]} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const rail = canvas.getByRole('button', {
      name: 'Sales Team',
      exact: true
    });
    await userEvent.hover(rail);
    const flyout = await body.findByRole('region', {
      name: 'Sales Team modules'
    });
    await userEvent.click(within(flyout).getByRole('button', {
      name: 'Switch Teamspace'
    }));
    const option = await body.findByRole('option', {
      name: 'Design Team'
    });
    const expected = getComputedStyle(option.querySelector('.nglm-ts-badge')!).backgroundColor;
    await userEvent.click(option);
    const selectedRail = canvas.getByRole('button', {
      name: 'Design Team',
      exact: true
    });
    await expect(getComputedStyle(selectedRail.querySelector('.nglm-ts-badge')!).backgroundColor).toBe(expected);
    await expect(getComputedStyle(flyout.querySelector('.dropdown-trigger .nglm-ts-badge')!).backgroundColor).toBe(expected);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Expand sidebar from logo'
    }));
    const expanded = canvas.getByRole('button', {
      name: 'Switch Teamspace'
    });
    await expect(getComputedStyle(expanded.querySelector('.nglm-ts-badge')!).backgroundColor).toBe(expected);
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="reports" defaultCollapsed />
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="reports" defaultCollapsed />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.queryByRole('button', {
      name: 'Expand sidebar',
      exact: true
    })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', {
      name: 'Expand sidebar from logo'
    })).toBeInTheDocument();
    const trigger = canvas.getByRole('button', {
      name: 'CRM Teamspace'
    });
    await userEvent.hover(within(trigger).getByText('CRM Teamspace'));
    await expect(await body.findByRole('tooltip')).toHaveTextContent('CRM Teamspace');
    await userEvent.unhover(within(trigger).getByText('CRM Teamspace'));
    await userEvent.hover(trigger);
    const flyout = await body.findByRole('region', {
      name: 'CRM Teamspace modules'
    });
    await userEvent.hover(flyout);
    await expect(flyout).toBeVisible();
    const autofocusSearch = within(flyout).getByRole('textbox', {
      name: 'Search Teamspace modules'
    });
    await expect(autofocusSearch).toHaveFocus();
    await userEvent.type(autofocusSearch, 'yhu');
    const emptyState = within(flyout).getByRole('status');
    await expect(emptyState).toHaveTextContent('No Module(s) Found');
    await expect(emptyState.querySelector('img')).toBeVisible();
    await userEvent.click(within(flyout).getByRole('button', {
      name: 'Clear module search'
    }));
    await expect(autofocusSearch).toHaveValue('');
    await expect(autofocusSearch).toHaveFocus();
    await expect(within(flyout).queryByRole('status')).not.toBeInTheDocument();
    await expect(flyout.querySelector('.nglm-teamspace-flyout-title')).toBeNull();
    const switcher = within(flyout).getByRole('button', {
      name: 'Switch Teamspace'
    });
    await userEvent.click(switcher);
    await userEvent.click(await body.findByRole('option', {
      name: /Sales Team/
    }));
    await expect(switcher).toHaveTextContent('Sales Team');
    await expect(flyout).toBeVisible();
    const flyoutStyle = getComputedStyle(flyout);
    await expect(flyoutStyle.paddingRight).toBe('3px');
    const activity = within(flyout).getByRole('button', {
      name: 'Activity',
      exact: true
    });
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
    await expect(firstRow.getBoundingClientRect().right).toBeLessThanOrEqual(moduleList.getBoundingClientRect().left + moduleList.clientLeft + moduleList.clientWidth - 8);
    await expect(moduleList.scrollHeight).toBeGreaterThan(moduleList.clientHeight);
    const search = within(flyout).getByRole('textbox', {
      name: 'Search Teamspace modules'
    });
    await userEvent.type(search, 'meet');
    await userEvent.click(within(flyout).getByRole('button', {
      name: 'Meetings',
      exact: true
    }));
    await expect(canvas.getByText('Active: meetings')).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowRight}');
    await expect(await body.findByRole('textbox', {
      name: 'Search Teamspace modules'
    })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: 'Switch Teamspace'
    });
    const triggerLogo = trigger.querySelector('.dropdown-leading-icon')!;
    const triggerText = trigger.querySelector('.dropdown-trigger-value')!;
    await expect(getComputedStyle(trigger).borderTopStyle).toBe('solid');
    await expect(getComputedStyle(trigger).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(triggerLogo).marginRight).toBe('0px');
    await expect(getComputedStyle(triggerText).paddingInlineStart).toBe('0px');
    await expect(triggerLogo.getBoundingClientRect().left).toBeGreaterThan(trigger.getBoundingClientRect().left);
    await userEvent.click(trigger);
    const option = await body.findByRole('option', {
      name: /Sales Team/
    });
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
    await expect(getComputedStyle(label).color).not.toBe(getComputedStyle(option.closest('.dropdown-panel')!).backgroundColor);
    const moduleIds = () => Array.from(canvasElement.querySelectorAll('.nglm-module-list > div > .nglm-module-item, .nglm-module-list > .nglm-folder > div > .nglm-folder-trigger')).map(row => row.querySelector('.nglm-item-label')?.textContent);
    const originalOrder = moduleIds();
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('Sales Team');
    const salesOrder = moduleIds();
    await expect(salesOrder).toHaveLength(originalOrder.length);
    await expect(salesOrder).not.toEqual(originalOrder);
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole('option', {
      name: /CRM Teamspace/
    }));
    await expect(moduleIds()).toEqual(originalOrder);
    await userEvent.click(trigger);
    await userEvent.click(await body.findByRole('option', {
      name: /Sales Team/
    }));
    await expect(moduleIds()).toEqual(salesOrder);
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Active Item — Contacts',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="contacts" />
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Active Item — Analytics (top nav)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="analytics" />
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <NextGenLeftMenu canManageTeamspaces onEditTeamspace={() => {}} onDeleteTeamspace={() => {}} onCreateTeamspace={() => {}} onManageTeamspaces={() => {}} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: 'Switch Teamspace'
    });
    const previousOverflow = canvasElement.ownerDocument.body.style.overflowY;
    await userEvent.click(trigger);
    const selected = await body.findByRole('option', {
      name: /CRM Teamspace/
    });
    const panel = selected.closest('.dropdown-panel')!;
    await expect(panel.getBoundingClientRect().width).toBe(270);
    await expect(trigger).toHaveFocus();
    await expect(canvasElement.ownerDocument.body.style.overflowY).toBe(previousOverflow);
    await expect(panel.querySelector('.dropdown-option:last-child')).toHaveStyle({
      marginBottom: '0px'
    });
    await userEvent.hover(selected);
    await expect(body.getByRole('button', {
      name: 'Edit CRM Teamspace'
    })).toBeVisible();
    await expect(body.queryByRole('button', {
      name: 'Delete CRM Teamspace'
    })).not.toBeInTheDocument();
    const sales = body.getByRole('option', {
      name: /Sales Team/
    });
    await userEvent.hover(sales);
    await userEvent.click(body.getByRole('button', {
      name: 'Delete Sales Team'
    }));
    const dialog = await body.findByRole('alertdialog');
    await expect(dialog).toHaveTextContent('Delete Sales Team?');
    await userEvent.click(within(dialog).getByRole('button', {
      name: 'Cancel'
    }));
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    modules: [{
      id: 'empty',
      label: 'Empty folder',
      type: 'folder',
      children: []
    }, {
      id: 'missing',
      label: 'Missing children',
      type: 'folder'
    }, {
      id: 'activity',
      label: 'Activity',
      type: 'folder',
      children: [{
        id: 'calls',
        label: 'Calls'
      }]
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await expect(canvas.queryByText('Empty folder')).not.toBeInTheDocument();
    await expect(canvas.queryByText('Missing children')).not.toBeInTheDocument();
    await userEvent.type(canvas.getByPlaceholderText('Search Modules'), 'Activity');
    await expect(canvas.getByText('Calls')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Collapse sidebar'
    }));
    await userEvent.hover(canvas.getByRole('button', {
      name: 'CRM Teamspace'
    }));
    const flyout = await body.findByRole('region', {
      name: 'CRM Teamspace modules'
    });
    await expect(within(flyout).getByText('Calls')).toBeVisible();
    await userEvent.clear(within(flyout).getByRole('textbox'));
    await expect(within(flyout).queryByText('Empty folder')).not.toBeInTheDocument();
    await expect(within(flyout).queryByText('Missing children')).not.toBeInTheDocument();
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    freeEdition: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole('button', {
      name: 'Switch Teamspace'
    })).toBeDisabled();
  }
}`,...S.parameters?.docs?.source}}},p.play=void 0,m.play=void 0,h.play=void 0,g.play=void 0,_.play=void 0,v.play=void 0,y.play=void 0,b.play=void 0,x.play=void 0,S.play=void 0,C=[`TeamspaceAvatarColors`,`CollapsedState`,`CollapsedTeamspaceInteractions`,`TeamspaceSelection`,`Default`,`WithActiveItem`,`ActiveTopNav`,`TeamspaceManagement`,`EmptyFoldersHidden`,`TeamspaceUnavailable`]}))();export{y as ActiveTopNav,m as CollapsedState,h as CollapsedTeamspaceInteractions,_ as Default,x as EmptyFoldersHidden,p as TeamspaceAvatarColors,b as TeamspaceManagement,g as TeamspaceSelection,S as TeamspaceUnavailable,v as WithActiveItem,C as __namedExportsOrder,f as default};