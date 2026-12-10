import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-Cjri1FHs.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{r as i,t as a}from"./Button-CffSD3XL.js";import{n as o,t as s}from"./Tooltip-yd8ru5xl.js";import{n as c,t as l}from"./Dropdown-5wwy4H69.js";import{n as u,t as d}from"./Icon-CuMhT6RO.js";import{n as f,t as p}from"./Input-Bby-pIl8.js";import{n as m,t as h}from"./FormTable-BFHW1Jyc.js";import{n as g,t as _}from"./Tabs-ChLfFCK7.js";import{n as v,t as y}from"./Modal-NMt2v0hN.js";import{i as b,n as x}from"./CrmScreens.page-T8f32Cwm.js";var S=e((()=>{})),C,w,T,E,D,O,k,A,j,M,N,P;e((()=>{C=t(n(),1),b(),v(),g(),f(),m(),c(),i(),u(),o(),S(),w=r(),{expect:T,fireEvent:E,userEvent:D,within:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=[{id:`all-tasks`,activity:`tasks`,name:`All Closed Tasks`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`delivery-tasks`,activity:`tasks`,name:`Completed Delivery Follow-ups`,layouts:`Standard, Enterprise Sales`,modified:`Dec 7, 2026`,owner:`Ananya Sharma`,photo:`user_02.jpg`},{id:`customs-tasks`,activity:`tasks`,name:`Closed Customs Documentation`,layouts:`Inside Sales, Channel Sales, Strategic Accounts`,modified:`Dec 6, 2026`,owner:`Patricia Lewis`,photo:`user_03.jpg`},{id:`all-meetings`,activity:`meetings`,name:`All Closed Meetings`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`carrier-meetings`,activity:`meetings`,name:`Completed Carrier Reviews`,layouts:`Standard, Strategic Accounts`,modified:`Dec 7, 2026`,owner:`Ananya Sharma`,photo:`user_02.jpg`},{id:`all-calls`,activity:`calls`,name:`All Closed Calls`,layouts:`Standard`,modified:``,owner:`System`,photo:``},{id:`consignee-calls`,activity:`calls`,name:`Completed Consignee Calls`,layouts:`Inside Sales, Enterprise Sales`,modified:`Dec 5, 2026`,owner:`Patricia Lewis`,photo:`user_03.jpg`}],j=[{id:`tasks`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmTaskssm`}),`Tasks`]})},{id:`meetings`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmCalendarEvent`}),`Meetings`]})},{id:`calls`,label:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(d,{name:`CrmCallssm`}),`Calls`]})}],M={title:`Work Items/Related List Views`,parameters:{layout:`fullscreen`,docs:{description:{component:`Manage closed-activity views in a right-side panel over the CRM detail page. Create, edit, and clone are visual entry points only. Delete uses local demo state.`}}},play:void 0},N={render:function(){let[e,t]=(0,C.useState)(!0),[n,r]=(0,C.useState)(`tasks`),[i,o]=(0,C.useState)(``),[c,u]=(0,C.useState)(A),[f,m]=(0,C.useState)(null),[g,v]=(0,C.useState)(``),b=(e,t)=>{let n=c.find(t=>t.id===e),r=c.find(e=>e.id===t);if(!n||!r||n.activity!==r.activity||e===t)return;let i=c.filter(e=>e.activity===n.activity),a=i.findIndex(t=>t.id===e),o=i.findIndex(e=>e.id===t);i.splice(o,0,i.splice(a,1)[0]);let s=0;u(e=>e.map(e=>e.activity===n.activity?i[s++]:e)),v(`${n.name} moved to position ${o+1}`)},S=c.filter(e=>e.activity===n&&e.name.toLowerCase().includes(i.trim().toLowerCase())),T=(e,t)=>{e===`delete`&&m({kind:e,view:t})};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(x,{}),(0,w.jsx)(`div`,{className:`related-views__launcher`,children:(0,w.jsx)(a,{variant:`default`,onClick:()=>t(!0),children:`Manage Views`})}),(0,w.jsxs)(y,{isOpen:e,title:`Manage Views - Closed Activities`,titleAs:`h1`,className:`related-views`,width:`min(1120px, calc(100vw - 48px))`,showFooter:!1,showClose:!0,closeLabel:`Close Manage Views`,closeOnEscape:!1,onClose:()=>{},children:[(0,w.jsx)(_,{tabs:j,activeTab:n,variant:`primary`,onChange:e=>{r(e),o(``)}}),(0,w.jsxs)(`section`,{className:`related-views__listing`,"aria-label":`${n} views`,children:[(0,w.jsxs)(`div`,{className:`related-views__toolbar`,children:[(0,w.jsx)(`div`,{className:`related-views__search`,children:(0,w.jsx)(p,{variant:`search`,"aria-label":`Search views`,placeholder:`Search`,value:i,width:`100%`,onClear:()=>o(``),onChange:e=>o(e.target.value)})}),(0,w.jsx)(a,{variant:`outline-blue`,onClick:()=>T(`create`),children:`Create View`})]}),(0,w.jsxs)(`div`,{className:`related-views__table`,children:[(0,w.jsx)(`span`,{className:`related-views__announcement`,role:`status`,children:g}),(0,w.jsx)(h,{ariaLabel:`${n} views`,rows:S,headers:[`View Name`,`Used Layouts`,`Created By`,`Last Modified`],canReorder:S.length>1,onMove:b,renderGrip:e=>(0,w.jsx)(`button`,{type:`button`,className:`related-views__grip`,disabled:S.length<2,"aria-label":`Reorder ${e.name}`,title:`Drag to reorder, or use Arrow Up and Arrow Down`,onKeyDown:t=>{if(t.key!==`ArrowUp`&&t.key!==`ArrowDown`)return;t.preventDefault();let n=S.findIndex(t=>t.id===e.id),r=S[n+(t.key===`ArrowUp`?-1:1)];r&&b(e.id,r.id)},children:(0,w.jsx)(d,{name:`CrmMaskDrag`,size:12})}),renderCells:e=>[{key:`name`,render:(e,t)=>(0,w.jsxs)(`div`,{className:`related-views__name`,children:[(0,w.jsx)(l,{width:`auto`,triggerIcon:(0,w.jsx)(d,{name:`More`}),triggerAriaLabel:`More options for ${t.name}`,showSelectionIndicator:!1,options:[{value:`edit`,label:`Edit`},{value:`clone`,label:`Clone`},{value:`delete`,label:`Delete`}],panelClassName:`related-views__row-menu`,panelStyle:{width:`max-content`,minWidth:140},onChange:e=>T(e,t)}),(0,w.jsx)(`span`,{children:e})]})},{key:`layouts`,label:`Used Layouts`,width:375,render:e=>{let t=e.split(`,`).map(e=>e.trim()).filter(Boolean),n=t.slice(0,2).join(`, `),r=t.slice(2);return(0,w.jsxs)(`span`,{className:`related-views__layouts`,children:[(0,w.jsx)(`span`,{className:`related-views__layout-label`,title:n,children:n||`-`}),r.length>0&&(0,w.jsxs)(`span`,{className:`related-views__layouts-more`,children:[` and `,(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsx)(`span`,{className:`related-views__layout-list`,children:r.map(e=>(0,w.jsx)(`span`,{children:e},e))}),children:(0,w.jsxs)(`button`,{type:`button`,className:`related-views__layouts-trigger`,"aria-label":`Show ${r.length} more layouts: ${r.join(`, `)}`,children:[r.length,` more`]})})]})]})}},{key:`owner`,label:`Created By`,width:165,render:(e,t)=>t.owner===`System`?`-`:(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsxs)(`span`,{children:[(0,w.jsx)(`strong`,{children:`Created By`}),(0,w.jsx)(`br`,{}),t.owner,` on Dec 1, 2026 at 9:00 AM`]}),children:(0,w.jsxs)(`span`,{className:`related-views__creator`,tabIndex:0,"aria-label":`Created by ${t.owner}, Dec 1, 2026 at 9:00 AM`,children:[(0,w.jsx)(`img`,{src:`/crm-design-system/images/avatars/${t.photo}`,alt:``}),`Dec 1, 2026`]})})},{key:`modified`,label:`Last Modified`,width:165,render:(e,t)=>(0,w.jsx)(s,{variant:`white`,placement:`top`,followCursor:!0,content:(0,w.jsxs)(`span`,{children:[(0,w.jsx)(`strong`,{children:`Last Modified`}),(0,w.jsx)(`br`,{}),t.owner,` on `,e||`Dec 1, 2026`,` at 10:30 AM`]}),children:(0,w.jsxs)(`span`,{className:`related-views__creator`,tabIndex:0,"aria-label":`Last modified by ${t.owner}, ${e||`Dec 1, 2026`} at 10:30 AM`,children:[(0,w.jsx)(`img`,{src:`/crm-design-system/images/avatars/${t.photo||`user_01.jpg`}`,alt:``}),e||`Dec 1, 2026`]})})}].map(t=>t.render(e[t.key],e))}),S.length===0&&(0,w.jsx)(`div`,{className:`related-views__empty`,children:`No views found`})]})]})]}),(0,w.jsx)(y,{type:`alert`,variant:`error`,isOpen:!!f,title:`Delete View`,description:`Delete “${f?.view?.name??``}”? This removes the view from this local demo.`,width:`min(480px, calc(100vw - 32px))`,showClose:!0,onClose:()=>m(null),onSave:()=>{f&&(u(e=>e.filter(e=>e.id!==f.view?.id)),m(null))},confirmLabel:`Delete`})]})},play:async({canvasElement:e})=>{let t=O(e.ownerDocument.body),n=await t.findByRole(`dialog`,{name:`Manage Views - Closed Activities`}),r=O(n);await T(r.getByRole(`heading`,{level:1,name:`Manage Views - Closed Activities`})).toBeInTheDocument(),await k(()=>T(r.getByText(`All Closed Tasks`)).toBeVisible()),await T(r.queryByText(`All Status`)).not.toBeInTheDocument(),await T(r.queryByRole(`switch`)).not.toBeInTheDocument(),await T(r.getByRole(`columnheader`,{name:`Created By`})).toBeVisible(),await T(r.getByRole(`button`,{name:`Create View`})).toHaveAttribute(`data-variant`,`outline-blue`);let i=Number.parseFloat(getComputedStyle(n).getPropertyValue(`--ds-line-height-base`))*2;for(let e of n.querySelectorAll(`.related-views__table tr`))await T(e.getBoundingClientRect().height).toBe(i);let a=()=>Array.from(n.querySelectorAll(`tbody tr`)).map(e=>e.querySelector(`.related-views__name > span`)?.textContent),o=r.getByRole(`button`,{name:`Reorder Closed Customs Documentation`}),s=async(t,n)=>{let i=o.getBoundingClientRect(),a=r.getByText(t,{exact:!0}).closest(`tr`),s=a.closest(`table`).getBoundingClientRect().top+a.offsetTop;await E.pointerDown(o,{button:0,clientX:i.x+i.width/2,clientY:i.y+i.height/2}),await E.pointerMove(window,{clientX:i.x+i.width/2,clientY:n?s-8:s+a.offsetHeight+8}),await T(e.ownerDocument.querySelector(`.ft-drag-ghost`)).toBeInTheDocument(),await E.pointerUp(window),await k(()=>T(e.ownerDocument.querySelector(`.ft-drag-ghost`)).not.toBeInTheDocument())};await s(`All Closed Tasks`,!0),await T(a()).toEqual([`Closed Customs Documentation`,`All Closed Tasks`,`Completed Delivery Follow-ups`]),await s(`Completed Delivery Follow-ups`,!1),await T(a()).toEqual([`All Closed Tasks`,`Completed Delivery Follow-ups`,`Closed Customs Documentation`]),o.focus(),await D.keyboard(`{ArrowUp}`),await T(a()).toEqual([`All Closed Tasks`,`Closed Customs Documentation`,`Completed Delivery Follow-ups`]),await T(o).toHaveFocus(),await D.click(r.getByRole(`tab`,{name:`Meetings`})),await D.click(r.getByRole(`tab`,{name:`Tasks`})),await T(a()).toEqual([`All Closed Tasks`,`Closed Customs Documentation`,`Completed Delivery Follow-ups`]),r.getByRole(`button`,{name:`Reorder Closed Customs Documentation`}).focus(),await D.keyboard(`{ArrowDown}`),await T(a()).toEqual([`All Closed Tasks`,`Completed Delivery Follow-ups`,`Closed Customs Documentation`]);let c=r.getByLabelText(`Created by Ananya Sharma, Dec 1, 2026 at 9:00 AM`),l=r.getByText(`Completed Delivery Follow-ups`).closest(`tr`);await T(O(l).getByText(`Standard, Enterprise Sales`)).toBeVisible(),await T(O(l).queryByRole(`button`,{name:/more layouts/})).not.toBeInTheDocument();let u=r.getByText(`Closed Customs Documentation`).closest(`tr`);await T(O(u).getByText(`Inside Sales, Channel Sales`)).toBeVisible();let d=O(u).getByRole(`button`,{name:`Show 1 more layouts: Strategic Accounts`});await T(d).toHaveTextContent(`1 more`),await D.hover(d),await T(await t.findByRole(`tooltip`)).toHaveTextContent(`Strategic Accounts`),await D.unhover(d),await k(()=>T(t.queryByRole(`tooltip`)).not.toBeInTheDocument()),await T(c.querySelector(`img`)).toBeInTheDocument(),await D.hover(c),await T(await t.findByRole(`tooltip`)).toHaveTextContent(`Ananya Sharma on Dec 1, 2026 at 9:00 AM`),await D.unhover(c),await D.type(r.getByRole(`searchbox`,{name:`Search views`}),`no matching view`),await T(r.getByText(`No views found`)).toBeVisible(),await D.click(r.getByRole(`tab`,{name:`Meetings`})),await T(r.getByText(`All Closed Meetings`)).toBeVisible(),await D.click(r.getByRole(`tab`,{name:`Tasks`}));let f=r.getByText(`All Closed Tasks`).closest(`tr`);await T(O(f).getAllByRole(`cell`)[3]).toHaveTextContent(`-`);let p=r.getByRole(`button`,{name:`More options for Completed Delivery Follow-ups`}),m=p.getBoundingClientRect();await T(m.width).toBe(m.height);let h=p.querySelector(`svg`).getBoundingClientRect();await T(Math.abs(h.x+h.width/2-m.x-m.width/2)).toBeLessThan(1),await T(Math.abs(h.y+h.height/2-m.y-m.height/2)).toBeLessThan(1);for(let e of[`Edit`,`Clone`]){await D.click(p);let n=await t.findByRole(`option`,{name:e,exact:!0});await T(n.closest(`.dropdown-panel`).getBoundingClientRect().width).toBeGreaterThanOrEqual(140),await D.click(n),await T(t.queryByRole(`dialog`,{name:`${e} View`})).not.toBeInTheDocument(),await T(r.getByText(`Completed Delivery Follow-ups`)).toBeVisible()}await D.click(r.getByRole(`button`,{name:`Create View`})),await T(t.queryByRole(`dialog`,{name:`Create View`})).not.toBeInTheDocument(),await D.click(p),await D.click(await t.findByRole(`option`,{name:`Delete`,exact:!0}));let g=await t.findByRole(`alertdialog`,{name:`Delete View`}),_=O(g);await T(g.querySelector(`.modal-header-icon svg`)).toBeInTheDocument(),await k(()=>T(_.getByRole(`button`,{name:`Cancel`})).toBeVisible()),await D.click(_.getByRole(`button`,{name:`Cancel`})),await k(()=>T(t.queryByRole(`alertdialog`,{name:`Delete View`})).not.toBeInTheDocument()),await T(r.getByText(`Completed Delivery Follow-ups`)).toBeVisible(),await D.click(p),await D.click(await t.findByRole(`option`,{name:`Delete`,exact:!0}));let v=O(await t.findByRole(`alertdialog`,{name:`Delete View`}));await k(()=>T(v.getByRole(`button`,{name:`Delete`})).toBeVisible()),await T(v.getByRole(`button`,{name:`Delete`})).toHaveAttribute(`data-variant`,`negative`),await D.click(v.getByRole(`button`,{name:`Delete`})),await k(()=>T(r.queryByText(`Completed Delivery Follow-ups`)).not.toBeInTheDocument()),await k(()=>T(t.queryByRole(`alertdialog`,{name:`Delete View`})).not.toBeInTheDocument()),await D.click(r.getByRole(`tab`,{name:`Calls`})),await T(r.getByText(`All Closed Calls`)).toBeVisible(),await D.click(r.getByRole(`button`,{name:`Close Manage Views`})),await T(n).toBeVisible(),await D.keyboard(`{Escape}`),await T(n).toBeVisible(),await T(r.getByText(`All Closed Calls`)).toBeVisible()}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function ManageViewsStory() {
    const [open, setOpen] = useState(true);
    const [activity, setActivity] = useState<Activity>('tasks');
    const [query, setQuery] = useState('');
    const [items, setItems] = useState(views);
    const [action, setAction] = useState<ViewAction | null>(null);
    const [announcement, setAnnouncement] = useState('');
    const reorder = (sourceId: string, targetId: string) => {
      const source = items.find(item => item.id === sourceId);
      const target = items.find(item => item.id === targetId);
      if (!source || !target || source.activity !== target.activity || sourceId === targetId) return;
      const ordered = items.filter(item => item.activity === source.activity);
      const from = ordered.findIndex(item => item.id === sourceId);
      const to = ordered.findIndex(item => item.id === targetId);
      ordered.splice(to, 0, ordered.splice(from, 1)[0]);
      let index = 0;
      setItems(current => current.map(item => item.activity === source.activity ? ordered[index++] : item));
      setAnnouncement(\`\${source.name} moved to position \${to + 1}\`);
    };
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
      <Modal isOpen={open} title="Manage Views - Closed Activities" titleAs="h1" className="related-views" width="min(1120px, calc(100vw - 48px))" showFooter={false} showClose closeLabel="Close Manage Views" closeOnEscape={false} onClose={() => {}}>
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
            <span className="related-views__announcement" role="status">{announcement}</span>
            <FormTable ariaLabel={\`\${activity} views\`} rows={shown} headers={['View Name', 'Used Layouts', 'Created By', 'Last Modified']} canReorder={shown.length > 1} onMove={reorder} renderGrip={(row: View) => <button type="button" className="related-views__grip" disabled={shown.length < 2} aria-label={\`Reorder \${row.name}\`} title="Drag to reorder, or use Arrow Up and Arrow Down" onKeyDown={event => {
              if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
              event.preventDefault();
              const index = shown.findIndex(item => item.id === row.id);
              const target = shown[index + (event.key === 'ArrowUp' ? -1 : 1)];
              if (target) reorder(row.id, target.id);
            }}><Icon name="CrmMaskDrag" size={12} /></button>} renderCells={(row: View) => [{
              key: 'name',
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
            }].map(column => column.render(row[column.key as keyof View], row))} />
            {shown.length === 0 && <div className="related-views__empty">No views found</div>}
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
      name: 'Manage Views - Closed Activities'
    });
    const panel = within(dialog);
    await expect(panel.getByRole('heading', {
      level: 1,
      name: 'Manage Views - Closed Activities'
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
    // Match the 40px header and data rows in Usage Limit's Add External Apps table.
    const rowHeight = Number.parseFloat(getComputedStyle(dialog).getPropertyValue('--ds-line-height-base')) * 2;
    for (const row of dialog.querySelectorAll('.related-views__table tr')) {
      await expect(row.getBoundingClientRect().height).toBe(rowHeight);
    }
    const order = () => Array.from(dialog.querySelectorAll('tbody tr')).map(row => row.querySelector('.related-views__name > span')?.textContent);
    const grip = panel.getByRole('button', {
      name: 'Reorder Closed Customs Documentation'
    });
    const dragToRow = async (targetName: string, before: boolean) => {
      const start = grip.getBoundingClientRect();
      const target = panel.getByText(targetName, {
        exact: true
      }).closest('tr')!;
      const targetTop = target.closest('table')!.getBoundingClientRect().top + target.offsetTop;
      await fireEvent.pointerDown(grip, {
        button: 0,
        clientX: start.x + start.width / 2,
        clientY: start.y + start.height / 2
      });
      await fireEvent.pointerMove(window, {
        clientX: start.x + start.width / 2,
        clientY: before ? targetTop - 8 : targetTop + target.offsetHeight + 8
      });
      await expect(canvasElement.ownerDocument.querySelector('.ft-drag-ghost')).toBeInTheDocument();
      await fireEvent.pointerUp(window);
      await waitFor(() => expect(canvasElement.ownerDocument.querySelector('.ft-drag-ghost')).not.toBeInTheDocument());
    };
    await dragToRow('All Closed Tasks', true);
    await expect(order()).toEqual(['Closed Customs Documentation', 'All Closed Tasks', 'Completed Delivery Follow-ups']);
    await dragToRow('Completed Delivery Follow-ups', false);
    await expect(order()).toEqual(['All Closed Tasks', 'Completed Delivery Follow-ups', 'Closed Customs Documentation']);
    grip.focus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(order()).toEqual(['All Closed Tasks', 'Closed Customs Documentation', 'Completed Delivery Follow-ups']);
    await expect(grip).toHaveFocus();
    await userEvent.click(panel.getByRole('tab', {
      name: 'Meetings'
    }));
    await userEvent.click(panel.getByRole('tab', {
      name: 'Tasks'
    }));
    await expect(order()).toEqual(['All Closed Tasks', 'Closed Customs Documentation', 'Completed Delivery Follow-ups']);
    panel.getByRole('button', {
      name: 'Reorder Closed Customs Documentation'
    }).focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(order()).toEqual(['All Closed Tasks', 'Completed Delivery Follow-ups', 'Closed Customs Documentation']);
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
    await expect(within(systemRow).getAllByRole('cell')[3]).toHaveTextContent('-');
    const more = panel.getByRole('button', {
      name: 'More options for Completed Delivery Follow-ups'
    });
    const moreBounds = more.getBoundingClientRect();
    await expect(moreBounds.width).toBe(moreBounds.height);
    const iconBounds = more.querySelector('svg')!.getBoundingClientRect();
    await expect(Math.abs(iconBounds.x + iconBounds.width / 2 - moreBounds.x - moreBounds.width / 2)).toBeLessThan(1);
    await expect(Math.abs(iconBounds.y + iconBounds.height / 2 - moreBounds.y - moreBounds.height / 2)).toBeLessThan(1);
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
}`,...N.parameters?.docs?.source}}},N.play=void 0,P=[`ManageViews`]}))();export{N as ManageViews,P as __namedExportsOrder,M as default};