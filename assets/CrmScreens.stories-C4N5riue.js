import{i as e}from"./preload-helper-BTXe9M7S.js";import{t}from"./jsx-runtime-D-I7Lrue.js";import{TlsBanner as n,t as r}from"./TlsBanner.stories-F6pJgGPV.js";import{i,n as a}from"./CrmScreens.page-T8f32Cwm.js";import{n as o,t as s}from"./CrmScreens.layoutEditor-BbfdgpuR.js";import{FieldHistorySection as c,t as l}from"./FieldHistoryTracking.stories-BWaoWI5O.js";var u,d,f,p,m,h,g,_,v,y;e((()=>{u=t(),r(),i(),l(),o(),{expect:d,userEvent:f,waitFor:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Design System/Patterns/CRM Screens`,parameters:{layout:`fullscreen`,docs:{description:{component:`CRM record screens built from existing components. The Detail Page variant shows a record header with actions, a related list, and related-record cards. The Layout Editor variant shows Setup › Modules › Leads › Layouts › Standard with the field palette and Create / Quick Create / Detail View canvases. The Homepage variant reuses the TLS Banner work item’s homepage content without the banner.`}}},play:void 0},g={name:`Homepage`,render:()=>(0,u.jsx)(n,{showBanner:!1}),play:async({canvasElement:e})=>{let t=m(e);await d(t.getByRole(`heading`,{name:`Welcome Particia Boyle`})).toBeVisible(),await d(t.getByRole(`region`,{name:`My open activities`})).toHaveTextContent(`CA Lead Follow up`),await d(t.getByRole(`region`,{name:`My next 7 days and overdue tasks`})).toHaveTextContent(`Product Demo`),await d(t.getByRole(`region`,{name:`My meetings today`})).toHaveTextContent(`No Meetings found.`),await d(t.getByRole(`region`,{name:`My today's appointments`})).toHaveTextContent(`No Appointments found.`),await d(t.queryByRole(`button`,{name:`Close banner`})).not.toBeInTheDocument(),await d(t.queryByText(/Zoho CRM is ending support/)).not.toBeInTheDocument()}},_={name:`Detail Page`,render:()=>(0,u.jsx)(a,{variant:`fieldHistory`,showContacts:!0,historySection:(0,u.jsx)(c,{plainFirstColumn:!0,rowLimit:2})}),play:async({canvasElement:e})=>{let t=m(e),n=m(e.ownerDocument.body);await d(t.getByRole(`heading`,{name:`HM Watches - $ 2,43,556.00`})).toBeVisible();let r=m(t.getByRole(`region`,{name:`Field History - Stage`}));await d(r.getByRole(`columnheader`,{name:/Deal Stage.*Moved To/})).toBeVisible(),await d(r.getAllByRole(`row`)).toHaveLength(3),await d(t.getByRole(`region`,{name:`Field History - Stage`})).toHaveTextContent(`Needs Analysis`),await d(r.queryByText(`Closed Won`,{exact:!1})).not.toBeInTheDocument();let i=m(t.getByRole(`region`,{name:`Contacts`,exact:!0}));await d(i.getAllByRole(`row`)).toHaveLength(6),await d(i.getByRole(`columnheader`,{name:`Email`})).toBeVisible(),await f.click(i.getByRole(`button`,{name:`Manage Contacts columns`}));let a=await n.findByRole(`dialog`,{name:`Manage Contacts columns`}),o=i.getByRole(`button`,{name:`Manage Contacts columns`});await d(o).toHaveAttribute(`aria-expanded`,`true`),await f.unhover(o),await d(getComputedStyle(o).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`);let s=t=>{let n=t.getBoundingClientRect(),r=e.ownerDocument.defaultView;d(n.left).toBeGreaterThanOrEqual(8),d(n.top).toBeGreaterThanOrEqual(8),d(n.right).toBeLessThanOrEqual(r.innerWidth-8),d(n.bottom).toBeLessThanOrEqual(r.innerHeight-8)};await p(()=>s(a));let c=(t,n)=>{let r=t.getBoundingClientRect(),i=n.getBoundingClientRect();d(r.bottom<=i.top||r.top>=i.bottom).toBe(!0);let a=t.querySelector(`.mc-apply-layouts`),o=e.ownerDocument.createElement(`span`);o.style.color=`var(--ds-border-lightest)`,t.appendChild(o),d(getComputedStyle(a).borderTopColor).toBe(getComputedStyle(o).color),o.remove()};await f.click(m(a).getByRole(`searchbox`)),await d(m(a).getByRole(`searchbox`)).toHaveFocus(),await p(()=>c(a,o)),await d(m(a).getAllByRole(`checkbox`).length).toBeGreaterThan(10),await d(m(a).getByRole(`checkbox`,{name:`Account Name`,exact:!0})).not.toBeChecked(),await f.type(m(a).getByRole(`searchbox`),`Account Name`),await f.click(m(a).getByRole(`checkbox`,{name:`Account Name`,exact:!0})),await f.click(m(a).getByRole(`button`,{name:`Clear search`})),await f.click(m(a).getByRole(`checkbox`,{name:`Phone`,exact:!0})),await f.click(m(a).getByRole(`button`,{name:`Done`,exact:!0})),await p(()=>d(a).not.toBeInTheDocument()),await d(i.queryByRole(`columnheader`,{name:`Phone`})).not.toBeInTheDocument(),await d(o).toHaveAttribute(`aria-expanded`,`false`),await d(getComputedStyle(o).backgroundColor).toBe(`rgba(0, 0, 0, 0)`),await d(i.getByRole(`columnheader`,{name:`Account Name`})).toBeVisible(),await d(i.getAllByRole(`cell`,{name:`HM Watches`,exact:!0})).toHaveLength(5),await f.click(i.getByRole(`button`,{name:`Expand Contacts`}));let l=await n.findByRole(`dialog`,{name:`Contacts`,exact:!0});await d(m(l).getAllByRole(`row`)).toHaveLength(6),await d(m(l).queryByRole(`columnheader`,{name:`Phone`})).not.toBeInTheDocument(),await f.keyboard(`{Escape}`),await p(()=>d(l).not.toBeInTheDocument()),await d(t.queryByRole(`button`,{name:`Try New UI`})).not.toBeInTheDocument(),await d(e.querySelector(`.crm-screens__transition`)).toBeNull(),await f.click(r.getByRole(`button`,{name:`Manage Column`,exact:!0}));let u=await n.findByRole(`dialog`,{name:`Manage columns`});await d(u).toBeVisible(),await p(()=>s(u)),await f.click(m(u).getByRole(`searchbox`)),await d(m(u).getByRole(`searchbox`)).toHaveFocus(),await p(()=>c(u,r.getByRole(`button`,{name:`Manage Column`,exact:!0}))),await f.click(m(u).getByRole(`button`,{name:`Cancel`,exact:!0})),await p(()=>d(u).not.toBeInTheDocument()),await f.click(r.getByRole(`button`,{name:`Expand Field History`}));let h=await n.findByRole(`dialog`,{name:`Field History - Stage`});await d(m(h).getByRole(`button`,{name:`Filter`,exact:!0})).toBeVisible(),await d(m(h).getByRole(`button`,{name:`Sort`,exact:!0})).toBeVisible(),await f.keyboard(`{Escape}`),await p(()=>d(h).not.toBeInTheDocument())}},v={name:`Layout Editor`,args:{initialView:`create`},argTypes:{initialView:{control:`inline-radio`,options:[`create`,`quickCreate`,`detailView`],description:`Canvas tab shown first.`}},render:e=>(0,u.jsx)(s,{...e})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Homepage',
  render: () => <TlsBanner showBanner={false} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Welcome Particia Boyle'
    })).toBeVisible();
    await expect(canvas.getByRole('region', {
      name: 'My open activities'
    })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.getByRole('region', {
      name: 'My next 7 days and overdue tasks'
    })).toHaveTextContent('Product Demo');
    await expect(canvas.getByRole('region', {
      name: 'My meetings today'
    })).toHaveTextContent('No Meetings found.');
    await expect(canvas.getByRole('region', {
      name: "My today's appointments"
    })).toHaveTextContent('No Appointments found.');
    await expect(canvas.queryByRole('button', {
      name: 'Close banner'
    })).not.toBeInTheDocument();
    await expect(canvas.queryByText(/Zoho CRM is ending support/)).not.toBeInTheDocument();
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Detail Page',
  render: () => <DetailPage variant="fieldHistory" showContacts historySection={<FieldHistorySection plainFirstColumn rowLimit={2} />} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByRole('heading', {
      name: 'HM Watches - $ 2,43,556.00'
    })).toBeVisible();
    const history = within(canvas.getByRole('region', {
      name: 'Field History - Stage'
    }));
    await expect(history.getByRole('columnheader', {
      name: /Deal Stage.*Moved To/
    })).toBeVisible();
    await expect(history.getAllByRole('row')).toHaveLength(3);
    await expect(canvas.getByRole('region', {
      name: 'Field History - Stage'
    })).toHaveTextContent('Needs Analysis');
    await expect(history.queryByText('Closed Won', {
      exact: false
    })).not.toBeInTheDocument();
    const contacts = within(canvas.getByRole('region', {
      name: 'Contacts',
      exact: true
    }));
    await expect(contacts.getAllByRole('row')).toHaveLength(6);
    await expect(contacts.getByRole('columnheader', {
      name: 'Email'
    })).toBeVisible();
    await userEvent.click(contacts.getByRole('button', {
      name: 'Manage Contacts columns'
    }));
    const contactColumns = await page.findByRole('dialog', {
      name: 'Manage Contacts columns'
    });
    const manageContactsButton = contacts.getByRole('button', {
      name: 'Manage Contacts columns'
    });
    await expect(manageContactsButton).toHaveAttribute('aria-expanded', 'true');
    await userEvent.unhover(manageContactsButton);
    await expect(getComputedStyle(manageContactsButton).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    const expectInsideViewport = panel => {
      const rect = panel.getBoundingClientRect();
      const view = canvasElement.ownerDocument.defaultView;
      expect(rect.left).toBeGreaterThanOrEqual(8);
      expect(rect.top).toBeGreaterThanOrEqual(8);
      expect(rect.right).toBeLessThanOrEqual(view.innerWidth - 8);
      expect(rect.bottom).toBeLessThanOrEqual(view.innerHeight - 8);
    };
    await waitFor(() => expectInsideViewport(contactColumns));
    const expectTriggerUncovered = (panel, trigger) => {
      const panelRect = panel.getBoundingClientRect();
      const triggerRect = trigger.getBoundingClientRect();
      expect(panelRect.bottom <= triggerRect.top || panelRect.top >= triggerRect.bottom).toBe(true);
      const separator = panel.querySelector('.mc-apply-layouts');
      const tokenColor = canvasElement.ownerDocument.createElement('span');
      tokenColor.style.color = 'var(--ds-border-lightest)';
      panel.appendChild(tokenColor);
      expect(getComputedStyle(separator).borderTopColor).toBe(getComputedStyle(tokenColor).color);
      tokenColor.remove();
    };
    await userEvent.click(within(contactColumns).getByRole('searchbox'));
    await expect(within(contactColumns).getByRole('searchbox')).toHaveFocus();
    await waitFor(() => expectTriggerUncovered(contactColumns, manageContactsButton));
    await expect(within(contactColumns).getAllByRole('checkbox').length).toBeGreaterThan(10);
    await expect(within(contactColumns).getByRole('checkbox', {
      name: 'Account Name',
      exact: true
    })).not.toBeChecked();
    await userEvent.type(within(contactColumns).getByRole('searchbox'), 'Account Name');
    await userEvent.click(within(contactColumns).getByRole('checkbox', {
      name: 'Account Name',
      exact: true
    }));
    await userEvent.click(within(contactColumns).getByRole('button', {
      name: 'Clear search'
    }));
    await userEvent.click(within(contactColumns).getByRole('checkbox', {
      name: 'Phone',
      exact: true
    }));
    await userEvent.click(within(contactColumns).getByRole('button', {
      name: 'Done',
      exact: true
    }));
    await waitFor(() => expect(contactColumns).not.toBeInTheDocument());
    await expect(contacts.queryByRole('columnheader', {
      name: 'Phone'
    })).not.toBeInTheDocument();
    await expect(manageContactsButton).toHaveAttribute('aria-expanded', 'false');
    await expect(getComputedStyle(manageContactsButton).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(contacts.getByRole('columnheader', {
      name: 'Account Name'
    })).toBeVisible();
    await expect(contacts.getAllByRole('cell', {
      name: 'HM Watches',
      exact: true
    })).toHaveLength(5);
    await userEvent.click(contacts.getByRole('button', {
      name: 'Expand Contacts'
    }));
    const expandedContacts = await page.findByRole('dialog', {
      name: 'Contacts',
      exact: true
    });
    await expect(within(expandedContacts).getAllByRole('row')).toHaveLength(6);
    await expect(within(expandedContacts).queryByRole('columnheader', {
      name: 'Phone'
    })).not.toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(expandedContacts).not.toBeInTheDocument());
    await expect(canvas.queryByRole('button', {
      name: 'Try New UI'
    })).not.toBeInTheDocument();
    await expect(canvasElement.querySelector('.crm-screens__transition')).toBeNull();
    await userEvent.click(history.getByRole('button', {
      name: 'Manage Column',
      exact: true
    }));
    const columns = await page.findByRole('dialog', {
      name: 'Manage columns'
    });
    await expect(columns).toBeVisible();
    await waitFor(() => expectInsideViewport(columns));
    await userEvent.click(within(columns).getByRole('searchbox'));
    await expect(within(columns).getByRole('searchbox')).toHaveFocus();
    await waitFor(() => expectTriggerUncovered(columns, history.getByRole('button', {
      name: 'Manage Column',
      exact: true
    })));
    await userEvent.click(within(columns).getByRole('button', {
      name: 'Cancel',
      exact: true
    }));
    await waitFor(() => expect(columns).not.toBeInTheDocument());
    await userEvent.click(history.getByRole('button', {
      name: 'Expand Field History'
    }));
    const expanded = await page.findByRole('dialog', {
      name: 'Field History - Stage'
    });
    await expect(within(expanded).getByRole('button', {
      name: 'Filter',
      exact: true
    })).toBeVisible();
    await expect(within(expanded).getByRole('button', {
      name: 'Sort',
      exact: true
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(expanded).not.toBeInTheDocument());
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Layout Editor',
  args: {
    initialView: 'create'
  },
  argTypes: {
    initialView: {
      control: 'inline-radio',
      options: ['create', 'quickCreate', 'detailView'],
      description: 'Canvas tab shown first.'
    }
  },
  render: args => <LayoutEditorPage {...args} />
}`,...v.parameters?.docs?.source}}},g.play=void 0,_.play=void 0,v.play=void 0,y=[`HomepageVariant`,`DetailPageVariant`,`LayoutEditorVariant`]}))();export{_ as DetailPageVariant,g as HomepageVariant,v as LayoutEditorVariant,y as __namedExportsOrder,h as default};