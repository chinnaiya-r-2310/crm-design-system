import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-BXKFSEOv.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./NextGenLeftMenu-DGkFBQnk.js";function o({initialActiveId:e,defaultCollapsed:t=!1}){let[n,r]=(0,s.useState)(e);return(0,c.jsxs)(`div`,{style:{display:`flex`,height:`100vh`},children:[(0,c.jsx)(a,{activeId:n,defaultCollapsed:t,onItemClick:r}),(0,c.jsx)(`div`,{style:{flex:1,background:`#f0f2f7`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontFamily:`var(--ds-font-family-base, sans-serif)`,fontSize:14,color:`#616E88`},children:n?`Active: ${n}`:`Click a menu item`})]})}var s,c,l,u,d,f,p,m,h,g,_,v,y;e((()=>{s=t(n(),1),i(),c=r(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Design System/Components/NextGenLeftMenu`,component:a,parameters:{layout:`fullscreen`,docs:{description:{component:`Next-generation left navigation menu for Zoho CRM. Dark navy sidebar with app header, top nav, teamspace section, and searchable module list. Supports expandable folder groups. Figma: Chinnaiya-Style-Sheet node 93673-150972.`}}},argTypes:{appName:{control:`text`},teamspaceName:{control:`text`},topNavItems:{control:!1},modules:{control:!1},activeId:{control:`text`},onItemClick:{control:!1},defaultOpenFolders:{control:!1}},play:void 0},p={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`reports`,defaultCollapsed:!0})},m={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`reports`,defaultCollapsed:!0}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body),r=t.getByRole(`button`,{name:`CRM Teamspace`});await u.hover(r);let i=await n.findByRole(`region`,{name:`CRM Teamspace modules`});await u.hover(i),await l(i).toBeVisible();let a=getComputedStyle(i);await l(a.paddingRight).toBe(`3px`);let o=d(i).getByRole(`button`,{name:`Activity`,exact:!0}),s=o.nextElementSibling;await l(s).toHaveAttribute(`data-open`,`true`),await u.click(o),await l(s).toHaveAttribute(`data-open`,`false`),await l(s).toHaveAttribute(`inert`),await u.click(o),await l(s).toHaveAttribute(`data-open`,`true`),await l(s).not.toHaveAttribute(`inert`);let c=i.querySelector(`.nglm-module-list`),f=getComputedStyle(c);await l(f.scrollbarGutter).toBe(`stable`),await l(parseFloat(f.paddingInlineEnd)).toBeGreaterThanOrEqual(8);let p=c.querySelector(`.nglm-item`);await l(p.getBoundingClientRect().right).toBeLessThanOrEqual(c.getBoundingClientRect().left+c.clientLeft+c.clientWidth-8),await l(c.scrollHeight).toBeGreaterThan(c.clientHeight);let m=d(i).getByRole(`textbox`,{name:`Search Teamspace modules`});await u.type(m,`meet`),await u.click(d(i).getByRole(`button`,{name:`Meetings`,exact:!0})),await l(t.getByText(`Active: meetings`)).toBeVisible(),await l(r).toHaveAttribute(`aria-expanded`,`false`),await u.click(r),await u.keyboard(`{Escape}`),await l(r).toHaveFocus(),await l(r).toHaveAttribute(`aria-expanded`,`false`),await u.keyboard(`{ArrowRight}`),await l(await n.findByRole(`textbox`,{name:`Search Teamspace modules`})).toHaveFocus(),await u.keyboard(`{Escape}`)}},h={parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{}),play:async({canvasElement:e})=>{let t=d(e),n=d(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Switch Teamspace`});await u.click(r);let i=await n.findByRole(`option`,{name:/Sales Team/}),a=r.querySelector(`.dropdown-trigger-value`),o=r.querySelector(`.dropdown-chevron`),s=i.querySelector(`.dropdown-option-label`),c=i.querySelector(`.nglm-teamspace-option`),f=getComputedStyle(c).color;await l(getComputedStyle(a).color).toBe(f),await l(getComputedStyle(o).color).toBe(f),await l(getComputedStyle(s).color).not.toBe(f);let p=i.closest(`.dropdown-panel`);await l(getComputedStyle(p).backgroundColor).toBe(`rgb(255, 255, 255)`),await l(d(p).queryByRole(`textbox`)).not.toBeInTheDocument(),await l(p.querySelector(`.nglm-teamspace-selected`)).toBeInTheDocument(),await l(getComputedStyle(s).fontFamily).toContain(`Puvi`);let m=p.querySelectorAll(`.nglm-teamspace-option`);await l(getComputedStyle(m[0]).backgroundColor).not.toBe(getComputedStyle(m[1]).backgroundColor),await l(getComputedStyle(s).color).not.toBe(getComputedStyle(i.closest(`.dropdown-panel`)).backgroundColor),await u.click(i),await l(r).toHaveTextContent(`Sales Team`)}},g={name:`Default`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{})},_={name:`Active Item — Contacts`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`contacts`})},v={name:`Active Item — Analytics (top nav)`,parameters:{controls:{disable:!0}},render:()=>(0,c.jsx)(o,{initialActiveId:`analytics`})},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="reports" defaultCollapsed />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
    const trigger = canvas.getByRole('button', {
      name: 'CRM Teamspace'
    });
    await userEvent.hover(trigger);
    const flyout = await body.findByRole('region', {
      name: 'CRM Teamspace modules'
    });
    await userEvent.hover(flyout);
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('Sales Team');
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Active Item — Contacts',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="contacts" />
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Active Item — Analytics (top nav)',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Shell initialActiveId="analytics" />
}`,...v.parameters?.docs?.source}}},p.play=void 0,m.play=void 0,h.play=void 0,g.play=void 0,_.play=void 0,v.play=void 0,y=[`CollapsedState`,`CollapsedTeamspaceInteractions`,`TeamspaceSelection`,`Default`,`WithActiveItem`,`ActiveTopNav`]}))();export{v as ActiveTopNav,p as CollapsedState,m as CollapsedTeamspaceInteractions,g as Default,h as TeamspaceSelection,_ as WithActiveItem,y as __namedExportsOrder,f as default};