import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-Va0sEO-K.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{Xt as i,y as a}from"./Icons-D7axdarU.js";import{r as o,t as s}from"./Button-BM8Faxla.js";import{n as c,t as l}from"./Icon-PWcrAyEx.js";import{n as u,t as d}from"./ProgressBar-DRkcb2p4.js";var f=e((()=>{}));function p({variant:e=`success`,title:t,children:n,actions:r,indeterminate:i=!1,defaultMinimized:o=!1,minimized:c,onMinimizedChange:u,onClose:f}){let[p,_]=(0,h.useState)(o),[v,y]=(0,h.useState)(!0),b=(0,h.useId)(),x=c??p,S=g[e]??g.info;return v?(0,m.jsxs)(`section`,{className:`wmst-root wmst-${e}${x?` wmst-minimized`:``}`,role:e===`error`?`alert`:`status`,"aria-labelledby":b,children:[(0,m.jsxs)(`header`,{className:`wmst-header`,children:[(0,m.jsxs)(`div`,{className:`wmst-title-group`,children:[(0,m.jsx)(`span`,{className:`wmst-status-badge`,"aria-hidden":`true`,children:e===`info`?(0,m.jsx)(a,{width:16,height:16}):(0,m.jsx)(l,{name:S,size:16})}),(0,m.jsx)(`h3`,{id:b,className:`wmst-title`,children:t})]}),(0,m.jsxs)(`div`,{className:`wmst-controls`,children:[(0,m.jsx)(`button`,{type:`button`,className:`wmst-icon-btn`,"aria-label":x?`Expand notification`:`Minimize notification`,"aria-expanded":!x,onClick:()=>{let e=!x;_(e),u?.(e)},children:x?(0,m.jsx)(l,{name:`RtExpand`,size:8}):(0,m.jsx)(`span`,{className:`wmst-minus`,"aria-hidden":`true`})}),(0,m.jsx)(`button`,{type:`button`,className:`wmst-icon-btn`,"aria-label":`Close notification`,onClick:()=>{y(!1),f?.()},children:(0,m.jsx)(l,{name:`CloseSmall`,size:8})})]})]}),!x&&(n||r?.length>0||i)&&(0,m.jsxs)(`div`,{className:`wmst-body`,children:[n&&(0,m.jsx)(`div`,{className:`wmst-message`,children:n}),i&&(0,m.jsx)(`div`,{className:`wmst-progress`,role:`progressbar`,"aria-label":`Action in progress`,"aria-valuetext":`In progress`,children:(0,m.jsx)(d,{color:`green`,indeterminate:!0})}),r?.length>0&&(0,m.jsx)(`div`,{className:`wmst-actions`,children:r.map(({label:e,onClick:t,variant:n=`default`})=>(0,m.jsx)(s,{variant:n,size:`sm`,onClick:t,children:e},e))})]})]}):null}var m,h,g,_=e((()=>{m=r(),h=t(n(),1),f(),c(),o(),u(),i(),g={success:`AlertSuccess`,error:`AlertError`,info:`AlertInfo`,warning:`AlertWarning`},p.__docgenInfo={description:``,methods:[],displayName:`WMSToaster`,props:{variant:{defaultValue:{value:`'success'`,computed:!1},required:!1},indeterminate:{defaultValue:{value:`false`,computed:!1},required:!1},defaultMinimized:{defaultValue:{value:`false`,computed:!1},required:!1}}}})),v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{_(),u(),v=r(),{expect:y,userEvent:b,within:x}=__STORYBOOK_MODULE_TEST__,S={title:`Design System/Components/WMSToaster`,component:p,parameters:{layout:`padded`,docs:{description:{component:`WMS toast notification card for Zoho CRM. Shows a status badge (success, error, info, warning), a title, minimize and close controls, and an optional body with action buttons. Minimized state collapses the card to its header. Figma: Chinnaiya-Style-Sheet node 93780-156008 ("Toast Message").`}}},argTypes:{variant:{control:`select`,options:[`success`,`error`,`info`,`warning`]},title:{control:`text`}},args:{variant:`success`,title:`Imported successfully`},play:void 0},C={render:()=>(0,v.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--ds-line-height-base)`,alignItems:`flex-start`},children:[w,T,E,D,O,k].map((e,t)=>(0,v.jsx)(p,{...S.args,...e.args},t))}),play:async({canvasElement:e})=>{let t=x(e);for(let e of[`Imported successfully`,`Import failed`,`Mass Action Status`,`Your CRM data storage is 90% full`,`Report update status`,`VoC - Computation completed`])await y(t.getByText(e)).toBeVisible();await y(t.getByRole(`progressbar`,{name:`Action in progress`})).toBeVisible(),await b.click(t.getByRole(`button`,{name:`Expand notification`})),await y(t.getByText(`Results are ready to view.`)).toBeVisible()}},w={args:{variant:`success`,title:`Imported successfully`,children:(0,v.jsxs)(v.Fragment,{children:[`Notes imported successfully from `,(0,v.jsx)(`a`,{href:`#sample`,children:`Sample File.csv`}),`. Please refresh the browser to access it.`]})}},T={args:{variant:`error`,title:`Import failed`,children:`The file could not be processed. Check the format and try again.`}},E={args:{variant:`info`,title:`Mass Action Status`,indeterminate:!0,children:(0,v.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:6},children:[(0,v.jsx)(`span`,{children:`0 out of 98 leads deleted.`}),(0,v.jsx)(`span`,{children:`Module - Leads`}),(0,v.jsx)(`span`,{children:`Custom View - Junk Leads`})]})}},E.play=async({canvasElement:e})=>{let t=x(e),n=t.getByRole(`progressbar`,{name:`Action in progress`});await y(n).toBeVisible(),await y(n.querySelector(`.pb-fill-indeterminate`)).not.toBeNull();let r=e.querySelector(`.wmst-status-badge svg circle`);await y(r).not.toBeNull(),await y(e.querySelector(`.wmst-minus`)).toBeVisible(),await b.click(t.getByRole(`button`,{name:`Minimize notification`})),await y(t.queryByRole(`progressbar`)).toBeNull(),await b.click(t.getByRole(`button`,{name:`Expand notification`})),await y(t.getByRole(`progressbar`)).toBeVisible(),await b.click(t.getByRole(`button`,{name:`Close notification`})),await y(t.queryByRole(`status`)).toBeNull()},D={args:{variant:`warning`,title:`Your CRM data storage is 90% full`,actions:[{label:`Manage your data storage`,variant:`outline-blue`}],children:(0,v.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,width:`100%`},children:[(0,v.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,fontSize:13},children:[(0,v.jsx)(`span`,{style:{fontWeight:600,color:`#313949`},children:`Storage`}),(0,v.jsx)(`span`,{style:{fontWeight:500,color:`#616E88`},children:`1.1 GB remaining of 12.9 GB`})]}),(0,v.jsx)(d,{value:90,color:`red`})]})}},O={args:{variant:`success`,title:`Report update status`,children:`Successfully updated to new reports version.`,actions:[{label:`Try now`,variant:`primary`},{label:`Close`,variant:`default`}]}},k={args:{variant:`info`,title:`VoC - Computation completed`,defaultMinimized:!0,children:`Results are ready to view.`}},A={render:()=>(0,v.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:10,alignItems:`flex-start`},children:[(0,v.jsx)(p,{variant:`warning`,title:`Your CRM data storage is 90% full`}),(0,v.jsx)(p,{variant:`success`,title:`Imported successfully`,children:`Notes imported successfully.`}),(0,v.jsx)(p,{variant:`success`,title:`Report update status`,children:`Successfully updated to new reports version.`,actions:[{label:`Close`,variant:`default`}]})]})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--ds-line-height-base)',
    alignItems: 'flex-start'
  }}>
      {[Success, ErrorState, Info, Warning, WithActions, Minimized].map((story, index) => <WMSToaster key={index} {...meta.args} {...story.args} />)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const title of ['Imported successfully', 'Import failed', 'Mass Action Status', 'Your CRM data storage is 90% full', 'Report update status', 'VoC - Computation completed']) {
      await expect(canvas.getByText(title)).toBeVisible();
    }
    await expect(canvas.getByRole('progressbar', {
      name: 'Action in progress'
    })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Expand notification'
    }));
    await expect(canvas.getByText('Results are ready to view.')).toBeVisible();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    title: 'Imported successfully',
    children: <>
        Notes imported successfully from <a href="#sample">Sample File.csv</a>. Please refresh the browser to access it.
      </>
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    title: 'Import failed',
    children: 'The file could not be processed. Check the format and try again.'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    title: 'Mass Action Status',
    indeterminate: true,
    children: <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }}>
        <span>0 out of 98 leads deleted.</span>
        <span>Module - Leads</span>
        <span>Custom View - Junk Leads</span>
      </div>
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    title: 'Your CRM data storage is 90% full',
    actions: [{
      label: 'Manage your data storage',
      variant: 'outline-blue'
    }],
    children: <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      width: '100%'
    }}>
        <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 13
      }}>
          <span style={{
          fontWeight: 600,
          color: '#313949'
        }}>Storage</span>
          <span style={{
          fontWeight: 500,
          color: '#616E88'
        }}>1.1 GB remaining of 12.9 GB</span>
        </div>
        <ProgressBar value={90} color="red" />
      </div>
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    title: 'Report update status',
    children: 'Successfully updated to new reports version.',
    actions: [{
      label: 'Try now',
      variant: 'primary'
    }, {
      label: 'Close',
      variant: 'default'
    }]
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    title: 'VoC - Computation completed',
    defaultMinimized: true,
    children: 'Results are ready to view.'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    alignItems: 'flex-start'
  }}>
      <WMSToaster variant="warning" title="Your CRM data storage is 90% full" />
      <WMSToaster variant="success" title="Imported successfully" children="Notes imported successfully." />
      <WMSToaster variant="success" title="Report update status" children="Successfully updated to new reports version." actions={[{
      label: 'Close',
      variant: 'default'
    }]} />
    </div>
}`,...A.parameters?.docs?.source}}},C.play=void 0,w.play=void 0,T.play=void 0,E.play=void 0,D.play=void 0,O.play=void 0,k.play=void 0,A.play=void 0,j=[`AllVariants`,`Success`,`ErrorState`,`Info`,`Warning`,`WithActions`,`Minimized`,`Stack`]}))();export{C as AllVariants,T as ErrorState,E as Info,k as Minimized,A as Stack,w as Success,D as Warning,O as WithActions,j as __namedExportsOrder,S as default};