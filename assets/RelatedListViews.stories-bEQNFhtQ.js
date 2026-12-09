import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-ButuxMkH.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{r as i,t as a}from"./Button-fEa_oagt.js";import{n as o,t as s}from"./Tooltip-DwHHOdFp.js";import{n as c,t as l}from"./Dropdown-HJ-0ubWC.js";import{n as u,t as d}from"./Icon-8g7LPHZ-.js";import{n as f,t as p}from"./Input-Dkn8JJWk.js";import{n as m,t as h}from"./Tabs-DF0l5qJ4.js";import{n as g,t as _}from"./Modal-CSvh7SWx.js";import{n as v,t as y}from"./Table-CVEriEz3.js";import{r as b,t as x}from"./CrmScreens.page-pMEhyCSY.js";var S=e((()=>{})),C,w,T,E,D,O,k,A,j,M,N;e((()=>{C=t(n(),1),b(),g(),m(),f(),v(),c(),i(),u(),o(),S(),w=r(),{expect:T,userEvent:E,within:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=[{id:`all-tasks`,activity:`tasks`,name:`All Closed Tasks`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`delivery-tasks`,activity:`tasks`,name:`Completed Delivery Follow-ups`,layouts:`Standard, Enterprise Sales`,modified:`Dec 7, 2026`,owner:`Ananya Sharma`,photo:`user_02.jpg`},{id:`customs-tasks`,activity:`tasks`,name:`Closed Customs Documentation`,layouts:`Inside Sales, Channel Sales, Strategic Accounts`,modified:`Dec 6, 2026`,owner:`Patricia Lewis`,photo:`user_03.jpg`},{id:`all-meetings`,activity:`meetings`,name:`All Closed Meetings`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`carrier-meetings`,activity:`meetings`,name:`Completed Carrier Reviews`,layouts:`Standard, Strategic Accounts`,modified:`Dec 7, 2026`,owner:`Ananya Sharma`,photo:`user_02.jpg`},{id:`all-calls`,activity:`calls`,name:`All Closed Calls`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`consignee-calls`,activity:`calls`,name:`Completed Consignee Calls`,layouts:`Inside Sales, Enterprise Sales`,modified:`Dec 5, 2026`,owner:`Patricia Lewis`,photo:`user_03.jpg`}],A=[{id:`tasks`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmTaskssm`}),`Tasks`]})},{id:`meetings`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmCalendarEvent`}),`Meetings`]})},{id:`calls`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmCallssm`}),`Calls`]})}],j={title:`Work Items/Related List Views`,parameters:{layout:`fullscreen`,docs:{description:{component:`Manage closed-activity views in a right-side panel over the CRM detail page. Create, edit, and clone are visual entry points only. Delete uses local demo state.`}}},play:void 0},M={render:function(){let[e,t]=(0,C.useState)(!0),[n,r]=(0,C.useState)(`tasks`),[i,o]=(0,C.useState)(``),[c,u]=(0,C.useState)(k),[f,m]=(0,C.useState)(null),g=c.filter(e=>e.activity===n&&e.name.toLowerCase().includes(i.trim().toLowerCase())),v=(e,t)=>{e===`delete`&&m({kind:e,view:t})};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(x,{}),(0,w.jsx)(`div`,{className:`related-views__launcher`,children:(0,w.jsx)(a,{variant:`default`,onClick:()=>t(!0),children:`Manage Views`})}),(0,w.jsxs)(_,{isOpen:e,title:`Manage View - Closed Activities`,titleAs:`h1`,className:`related-views`,width:`min(1120px, calc(100vw - 48px))`,showFooter:!1,showClose:!0,closeLabel:`Close Manage Views`,closeOnEscape:!1,onClose:()=>{},children:[(0,w.jsx)(h,{tabs:A,activeTab:n,variant:`primary`,onChange:e=>{r(e),o(``)}}),(0,w.jsxs)(`section`,{className:`related-views__listing`,"aria-label":`${n} views`,children:[(0,w.jsxs)(`div`,{className:`related-views__toolbar`,children:[(0,w.jsx)(`div`,{className:`related-views__search`,children:(0,w.jsx)(p,{variant:`search`,"aria-label":`Search views`,placeholder:`Search`,value:i,width:`100%`,onClear:()=>o(``),onChange:e=>o(e.target.value)})}),(0,w.jsx)(a,{variant:`outline-blue`,onClick:()=>v(`create`),children:`Create View`})]}),(0,w.jsx)(`div`,{className:`related-views__table`,children:(0,w.jsx)(y,{resizable:!1,emptyMessage:`No views found`,rows:g,columns:[{key:`name`,label:`View Name`,width:310,render:(e,t)=>(0,w.jsxs)(`div`,{className:`related-views__name`,children:[(0,w.jsx)(l,{width:`auto`,triggerIcon:(0,w.jsx)(d,{name:`More`}),triggerAriaLabel:`More options for ${t.name}`,showSelectionIndicator:!1,options:[{value:`edit`,label:`Edit`},{value:`clone`,label:`Clone`},{value:`delete`,label:`Delete`}],panelClassName:`related-views__row-menu`,panelStyle:{width:`max-content`,minWidth:140},onChange:e=>v(e,t)}),(0,w.jsx)(`span`,{children:e})]})},{key:`layouts`,label:`Used Layouts`,width:375,render:e=>{let t=e.split(`,`).map(e=>e.trim()).filter(Boolean),n=t.slice(0,2).join(`, `),r=t.slice(2);return(0,w.jsxs)(`span`,{className:`related-views__layouts`,children:[(0,w.jsx)(`span`,{className:`related-views__layout-label`,title:n,children:n||`-`}),r.length>0&&(0,w.jsxs)(`span`,{className:`related-views__layouts-more`,children:[` and `,(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsx)(`span`,{className:`related-views__layout-list`,children:r.map(e=>(0,w.jsx)(`span`,{children:e},e))}),children:(0,w.jsxs)(`button`,{type:`button`,className:`related-views__layouts-trigger`,"aria-label":`Show ${r.length} more layouts: ${r.join(`, `)}`,children:[r.length,` more`]})})]})]})}},{key:`owner`,label:`Created By`,width:165,render:(e,t)=>t.owner===`System`?`-`:(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsxs)(`span`,{children:[(0,w.jsx)(`strong`,{children:`Created By`}),(0,w.jsx)(`br`,{}),t.owner,` on Dec 1, 2026 at 9:00 AM`]}),children:(0,w.jsxs)(`span`,{className:`related-views__creator`,tabIndex:0,"aria-label":`Created by ${t.owner}, Dec 1, 2026 at 9:00 AM`,children:[(0,w.jsx)(`img`,{src:`/crm-design-system/images/avatars/${t.photo}`,alt:``}),`Dec 1, 2026`]})})},{key:`modified`,label:`Last Modified`,width:165,render:(e,t)=>(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsxs)(`span`,{children:[(0,w.jsx)(`strong`,{children:`Last Modified`}),(0,w.jsx)(`br`,{}),t.owner,` on `,e||`Dec 1, 2026`,` at 10:30 AM`]}),children:(0,w.jsxs)(`span`,{className:`related-views__creator`,tabIndex:0,"aria-label":`Last modified by ${t.owner}, ${e||`Dec 1, 2026`} at 10:30 AM`,children:[(0,w.jsx)(`img`,{src:`/crm-design-system/images/avatars/${t.photo||`user_01.jpg`}`,alt:``}),e||`Dec 1, 2026`]})})}]})})]})]}),(0,w.jsx)(_,{type:`alert`,variant:`error`,isOpen:!!f,title:`Delete View`,description:`Delete “${f?.view?.name??``}”? This removes the view from this local demo.`,width:`min(480px, calc(100vw - 32px))`,showClose:!0,onClose:()=>m(null),onSave:()=>{f&&(u(e=>e.filter(e=>e.id!==f.view?.id)),m(null))},confirmLabel:`Delete`})]})},play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body),n=await t.findByRole(`dialog`,{name:`Manage View - Closed Activities`}),r=D(n);await T(r.getByRole(`heading`,{level:1,name:`Manage View - Closed Activities`})).toBeInTheDocument(),await O(()=>T(r.getByText(`All Closed Tasks`)).toBeVisible()),await T(r.queryByText(`All Status`)).not.toBeInTheDocument(),await T(r.queryByRole(`switch`)).not.toBeInTheDocument(),await T(r.getByRole(`columnheader`,{name:`Created By`})).toBeVisible(),await T(r.getByRole(`button`,{name:`Create View`})).toHaveAttribute(`data-variant`,`outline-blue`);let i=r.getByLabelText(`Created by Ananya Sharma, Dec 1, 2026 at 9:00 AM`),a=r.getByText(`Completed Delivery Follow-ups`).closest(`tr`);await T(D(a).getByText(`Standard, Enterprise Sales`)).toBeVisible(),await T(D(a).queryByRole(`button`,{name:/more layouts/})).not.toBeInTheDocument();let o=r.getByText(`Closed Customs Documentation`).closest(`tr`);await T(D(o).getByText(`Inside Sales, Channel Sales`)).toBeVisible();let s=D(o).getByRole(`button`,{name:`Show 1 more layouts: Strategic Accounts`});await T(s).toHaveTextContent(`1 more`),await E.hover(s),await T(await t.findByRole(`tooltip`)).toHaveTextContent(`Strategic Accounts`),await E.unhover(s),await O(()=>T(t.queryByRole(`tooltip`)).not.toBeInTheDocument()),await T(i.querySelector(`img`)).toBeInTheDocument(),await E.hover(i),await T(await t.findByRole(`tooltip`)).toHaveTextContent(`Ananya Sharma on Dec 1, 2026 at 9:00 AM`),await E.unhover(i),await E.type(r.getByRole(`searchbox`,{name:`Search views`}),`no matching view`),await T(r.getByText(`No views found`)).toBeVisible(),await E.click(r.getByRole(`tab`,{name:`Meetings`})),await T(r.getByText(`All Closed Meetings`)).toBeVisible(),await E.click(r.getByRole(`tab`,{name:`Tasks`}));let c=r.getByText(`All Closed Tasks`).closest(`tr`);await T(D(c).getAllByRole(`cell`)[2]).toHaveTextContent(`-`);let l=r.getByRole(`button`,{name:`More options for Completed Delivery Follow-ups`}),u=l.getBoundingClientRect();await T(u.width).toBe(u.height);for(let e of[`Edit`,`Clone`]){await E.click(l);let n=await t.findByRole(`option`,{name:e,exact:!0});await T(n.closest(`.dropdown-panel`).getBoundingClientRect().width).toBeGreaterThanOrEqual(140),await E.click(n),await T(t.queryByRole(`dialog`,{name:`${e} View`})).not.toBeInTheDocument(),await T(r.getByText(`Completed Delivery Follow-ups`)).toBeVisible()}await E.click(r.getByRole(`button`,{name:`Create View`})),await T(t.queryByRole(`dialog`,{name:`Create View`})).not.toBeInTheDocument(),await E.click(l),await E.click(await t.findByRole(`option`,{name:`Delete`,exact:!0}));let d=await t.findByRole(`alertdialog`,{name:`Delete View`}),f=D(d);await T(d.querySelector(`.modal-header-icon svg`)).toBeInTheDocument(),await O(()=>T(f.getByRole(`button`,{name:`Cancel`})).toBeVisible()),await E.click(f.getByRole(`button`,{name:`Cancel`})),await O(()=>T(t.queryByRole(`alertdialog`,{name:`Delete View`})).not.toBeInTheDocument()),await T(r.getByText(`Completed Delivery Follow-ups`)).toBeVisible(),await E.click(l),await E.click(await t.findByRole(`option`,{name:`Delete`,exact:!0}));let p=D(await t.findByRole(`alertdialog`,{name:`Delete View`}));await O(()=>T(p.getByRole(`button`,{name:`Delete`})).toBeVisible()),await T(p.getByRole(`button`,{name:`Delete`})).toHaveAttribute(`data-variant`,`negative`),await E.click(p.getByRole(`button`,{name:`Delete`})),await O(()=>T(r.queryByText(`Completed Delivery Follow-ups`)).not.toBeInTheDocument()),await O(()=>T(t.queryByRole(`alertdialog`,{name:`Delete View`})).not.toBeInTheDocument()),await E.click(r.getByRole(`tab`,{name:`Calls`})),await T(r.getByText(`All Closed Calls`)).toBeVisible(),await E.click(r.getByRole(`button`,{name:`Close Manage Views`})),await T(n).toBeVisible(),await E.keyboard(`{Escape}`),await T(n).toBeVisible(),await T(r.getByText(`All Closed Calls`)).toBeVisible()}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function ManageViewsStory() {
    const [open, setOpen] = useState(true);
    const [activity, setActivity] = useState<Activity>('tasks');
    const [query, setQuery] = useState('');
    const [items, setItems] = useState(views);
    const [action, setAction] = useState<ViewAction | null>(null);
    const shown = items.filter(item => item.activity === activity && item.name.toLowerCase().includes(query.trim().toLowerCase()));
    const beginAction = (kind: ViewAction['kind'], view?: View) => {
      if (kind === 'delete') setAction({
        kind,
        view
      });
    };
    const save = () => {
      if (!action) return;
      setItems(current => current.filter(item => item.id !== action.view?.id));
      setAction(null);
    };
    return <>
      <DetailPage />
      <div className="related-views__launcher"><Button variant="default" onClick={() => setOpen(true)}>Manage Views</Button></div>
      <Modal isOpen={open} title="Manage View - Closed Activities" titleAs="h1" className="related-views" width="min(1120px, calc(100vw - 48px))" showFooter={false} showClose closeLabel="Close Manage Views" closeOnEscape={false} onClose={() => {}}>
        <Tabs tabs={tabs} activeTab={activity} variant="primary" onChange={(value: Activity) => {
          setActivity(value);
          setQuery('');
        }} />
        <section className="related-views__listing" aria-label={\`\${activity} views\`}>
          <div className="related-views__toolbar">
            <div className="related-views__search"><Input variant="search" aria-label="Search views" placeholder="Search" value={query} width="100%" onClear={() => setQuery('')} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} /></div>
            <Button variant="outline-blue" onClick={() => beginAction('create')}>Create View</Button>
          </div>
          <div className="related-views__table">
            <SetupTable resizable={false} emptyMessage="No views found" rows={shown} columns={[{
              key: 'name',
              label: 'View Name',
              width: 310,
              render: (value: string, row: View) => <div className="related-views__name">
                <Dropdown width="auto" triggerIcon={<Icon name="More" />} triggerAriaLabel={\`More options for \${row.name}\`} showSelectionIndicator={false} options={[{
                  value: 'edit',
                  label: 'Edit'
                }, {
                  value: 'clone',
                  label: 'Clone'
                }, {
                  value: 'delete',
                  label: 'Delete'
                }]} panelClassName="related-views__row-menu" panelStyle={{
                  width: 'max-content',
                  minWidth: 140
                }} onChange={(kind: ViewAction['kind']) => beginAction(kind, row)} />
                <span>{value}</span>
              </div>
            }, {
              key: 'layouts',
              label: 'Used Layouts',
              width: 375,
              render: (value: string) => {
                const layouts = value.split(',').map(layout => layout.trim()).filter(Boolean);
                const visibleLayouts = layouts.slice(0, 2).join(', ');
                const remaining = layouts.slice(2);
                return <span className="related-views__layouts">
                  <span className="related-views__layout-label" title={visibleLayouts}>{visibleLayouts || '-'}</span>
                  {remaining.length > 0 && <span className="related-views__layouts-more"> and <Tooltip variant="white" placement="top" followCursor content={<span className="related-views__layout-list">{remaining.map(layout => <span key={layout}>{layout}</span>)}</span>}>
                    <button type="button" className="related-views__layouts-trigger" aria-label={\`Show \${remaining.length} more layouts: \${remaining.join(', ')}\`}>{remaining.length} more</button>
                  </Tooltip></span>}
                </span>;
              }
            }, {
              key: 'owner',
              label: 'Created By',
              width: 165,
              render: (_value: string, row: View) => row.owner === 'System' ? '-' : <Tooltip variant="white" placement="top" followCursor content={<span><strong>Created By</strong><br />{row.owner} on Dec 1, 2026 at 9:00 AM</span>}>
                <span className="related-views__creator" tabIndex={0} aria-label={\`Created by \${row.owner}, Dec 1, 2026 at 9:00 AM\`}><img src={\`\${import.meta.env.BASE_URL}images/avatars/\${row.photo}\`} alt="" />Dec 1, 2026</span>
              </Tooltip>
            }, {
              key: 'modified',
              label: 'Last Modified',
              width: 165,
              render: (value: string, row: View) => <Tooltip variant="white" placement="top" followCursor content={<span><strong>Last Modified</strong><br />{row.owner} on {value || 'Dec 1, 2026'} at 10:30 AM</span>}>
                <span className="related-views__creator" tabIndex={0} aria-label={\`Last modified by \${row.owner}, \${value || 'Dec 1, 2026'} at 10:30 AM\`}><img src={\`\${import.meta.env.BASE_URL}images/avatars/\${row.photo || 'user_01.jpg'}\`} alt="" />{value || 'Dec 1, 2026'}</span>
              </Tooltip>
            }]} />
          </div>
        </section>
      </Modal>
      <Modal type="alert" variant="error" isOpen={Boolean(action)} title="Delete View" description={\`Delete “\${action?.view?.name ?? ''}”? This removes the view from this local demo.\`} width="min(480px, calc(100vw - 32px))" showClose onClose={() => setAction(null)} onSave={save} confirmLabel="Delete" />
    </>;
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const dialog = await page.findByRole('dialog', {
      name: 'Manage View - Closed Activities'
    });
    const panel = within(dialog);
    await expect(panel.getByRole('heading', {
      level: 1,
      name: 'Manage View - Closed Activities'
    })).toBeInTheDocument();
    await waitFor(() => expect(panel.getByText('All Closed Tasks')).toBeVisible());
    await expect(panel.queryByText('All Status')).not.toBeInTheDocument();
    await expect(panel.queryByRole('switch')).not.toBeInTheDocument();
    await expect(panel.getByRole('columnheader', {
      name: 'Created By'
    })).toBeVisible();
    await expect(panel.getByRole('button', {
      name: 'Create View'
    })).toHaveAttribute('data-variant', 'outline-blue');
    const creator = panel.getByLabelText('Created by Ananya Sharma, Dec 1, 2026 at 9:00 AM');
    const deliveryRow = panel.getByText('Completed Delivery Follow-ups').closest('tr')!;
    await expect(within(deliveryRow).getByText('Standard, Enterprise Sales')).toBeVisible();
    await expect(within(deliveryRow).queryByRole('button', {
      name: /more layouts/
    })).not.toBeInTheDocument();
    const customsRow = panel.getByText('Closed Customs Documentation').closest('tr')!;
    await expect(within(customsRow).getByText('Inside Sales, Channel Sales')).toBeVisible();
    const layouts = within(customsRow).getByRole('button', {
      name: 'Show 1 more layouts: Strategic Accounts'
    });
    await expect(layouts).toHaveTextContent('1 more');
    await userEvent.hover(layouts);
    await expect(await page.findByRole('tooltip')).toHaveTextContent('Strategic Accounts');
    await userEvent.unhover(layouts);
    await waitFor(() => expect(page.queryByRole('tooltip')).not.toBeInTheDocument());
    await expect(creator.querySelector('img')).toBeInTheDocument();
    await userEvent.hover(creator);
    await expect(await page.findByRole('tooltip')).toHaveTextContent('Ananya Sharma on Dec 1, 2026 at 9:00 AM');
    await userEvent.unhover(creator);
    await userEvent.type(panel.getByRole('searchbox', {
      name: 'Search views'
    }), 'no matching view');
    await expect(panel.getByText('No views found')).toBeVisible();
    await userEvent.click(panel.getByRole('tab', {
      name: 'Meetings'
    }));
    await expect(panel.getByText('All Closed Meetings')).toBeVisible();
    await userEvent.click(panel.getByRole('tab', {
      name: 'Tasks'
    }));
    const systemRow = panel.getByText('All Closed Tasks').closest('tr')!;
    await expect(within(systemRow).getAllByRole('cell')[2]).toHaveTextContent('-');
    const more = panel.getByRole('button', {
      name: 'More options for Completed Delivery Follow-ups'
    });
    const moreBounds = more.getBoundingClientRect();
    await expect(moreBounds.width).toBe(moreBounds.height);
    for (const option of ['Edit', 'Clone']) {
      await userEvent.click(more);
      const item = await page.findByRole('option', {
        name: option,
        exact: true
      });
      await expect(item.closest('.dropdown-panel')!.getBoundingClientRect().width).toBeGreaterThanOrEqual(140);
      await userEvent.click(item);
      await expect(page.queryByRole('dialog', {
        name: \`\${option} View\`
      })).not.toBeInTheDocument();
      await expect(panel.getByText('Completed Delivery Follow-ups')).toBeVisible();
    }
    await userEvent.click(panel.getByRole('button', {
      name: 'Create View'
    }));
    await expect(page.queryByRole('dialog', {
      name: 'Create View'
    })).not.toBeInTheDocument();
    await userEvent.click(more);
    await userEvent.click(await page.findByRole('option', {
      name: 'Delete',
      exact: true
    }));
    const alert = await page.findByRole('alertdialog', {
      name: 'Delete View'
    });
    const deletion = within(alert);
    await expect(alert.querySelector('.modal-header-icon svg')).toBeInTheDocument();
    await waitFor(() => expect(deletion.getByRole('button', {
      name: 'Cancel'
    })).toBeVisible());
    await userEvent.click(deletion.getByRole('button', {
      name: 'Cancel'
    }));
    await waitFor(() => expect(page.queryByRole('alertdialog', {
      name: 'Delete View'
    })).not.toBeInTheDocument());
    await expect(panel.getByText('Completed Delivery Follow-ups')).toBeVisible();
    await userEvent.click(more);
    await userEvent.click(await page.findByRole('option', {
      name: 'Delete',
      exact: true
    }));
    const confirmation = within(await page.findByRole('alertdialog', {
      name: 'Delete View'
    }));
    await waitFor(() => expect(confirmation.getByRole('button', {
      name: 'Delete'
    })).toBeVisible());
    await expect(confirmation.getByRole('button', {
      name: 'Delete'
    })).toHaveAttribute('data-variant', 'negative');
    await userEvent.click(confirmation.getByRole('button', {
      name: 'Delete'
    }));
    await waitFor(() => expect(panel.queryByText('Completed Delivery Follow-ups')).not.toBeInTheDocument());
    await waitFor(() => expect(page.queryByRole('alertdialog', {
      name: 'Delete View'
    })).not.toBeInTheDocument());
    await userEvent.click(panel.getByRole('tab', {
      name: 'Calls'
    }));
    await expect(panel.getByText('All Closed Calls')).toBeVisible();
    await userEvent.click(panel.getByRole('button', {
      name: 'Close Manage Views'
    }));
    await expect(dialog).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(dialog).toBeVisible();
    await expect(panel.getByText('All Closed Calls')).toBeVisible();
  }
}`,...M.parameters?.docs?.source}}},M.play=void 0,N=[`ManageViews`]}))();export{M as ManageViews,N as __namedExportsOrder,j as default};