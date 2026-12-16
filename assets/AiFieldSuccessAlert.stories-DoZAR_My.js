import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,t as r}from"./iframe-CmIw4GE9.js";import{n as i,t as a}from"./MessageBox-8zjnFckb.js";import{i as o,n as s}from"./CrmScreens.page-CnAmkvzI.js";import{FieldHistorySection as c,t as l}from"./FieldHistoryTracking.stories-BVQkLFfk.js";var u=e((()=>{})),d,f,p,m,h,g,_,v,y,b;e((()=>{d=t(n(),1),i(),o(),l(),u(),f=r(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`AI summary field from IBM Enterprises updated successfully.`,v={title:`Work Items/AI field Success alert`,parameters:{layout:`fullscreen`,docs:{description:{component:`A dismissible floating success alert over the existing CRM detail page. This demo shows a completed AI summary update; it does not perform an AI request or update a CRM record.`}}},play:void 0},y={name:`Detail page`,render:function(){let[e,t]=(0,d.useState)(!0);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{variant:`fieldHistory`,showContacts:!0,historySection:(0,f.jsx)(c,{plainFirstColumn:!0,rowLimit:2})}),e&&(0,f.jsx)(`div`,{className:`ai-field-success-alert`,children:(0,f.jsx)(a,{variant:`success`,message:_,onClose:()=>t(!1)})})]})},play:async({canvasElement:e})=>{let t=g(e);await p(t.getByRole(`heading`,{name:`HM Watches - $ 2,43,556.00`})).toBeVisible();let n=t.getByRole(`status`);await p(n).toHaveTextContent(_),await p(n).toHaveClass(`message-box-success`),await h(()=>p(n).toBeVisible());let r=n.parentElement;await p(getComputedStyle(r).position).toBe(`fixed`);let i=r.getBoundingClientRect();await p(i.top).toBeGreaterThanOrEqual(0),await p(i.top).toBeLessThan(100),await p(i.left).toBeGreaterThanOrEqual(0),await p(i.right).toBeLessThanOrEqual(e.ownerDocument.defaultView.innerWidth),await m.click(g(n).getByRole(`button`,{name:`Dismiss`})),await p(t.queryByText(_)).not.toBeInTheDocument(),await p(t.getByRole(`heading`,{name:`HM Watches - $ 2,43,556.00`})).toBeVisible()}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Detail page',
  render: function AiFieldSuccessAlertStory() {
    const [visible, setVisible] = useState(true);
    return <>
        <DetailPage variant="fieldHistory" showContacts historySection={<FieldHistorySection plainFirstColumn rowLimit={2} />} />
        {visible && <div className="ai-field-success-alert">
            <MessageBox variant="success" message={message} onClose={() => setVisible(false)} />
          </div>}
      </>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'HM Watches - $ 2,43,556.00'
    })).toBeVisible();
    const alert = canvas.getByRole('status');
    await expect(alert).toHaveTextContent(message);
    await expect(alert).toHaveClass('message-box-success');
    await waitFor(() => expect(alert).toBeVisible());
    const floating = alert.parentElement!;
    await expect(getComputedStyle(floating).position).toBe('fixed');
    const bounds = floating.getBoundingClientRect();
    await expect(bounds.top).toBeGreaterThanOrEqual(0);
    await expect(bounds.top).toBeLessThan(100);
    await expect(bounds.left).toBeGreaterThanOrEqual(0);
    await expect(bounds.right).toBeLessThanOrEqual(canvasElement.ownerDocument.defaultView!.innerWidth);
    await userEvent.click(within(alert).getByRole('button', {
      name: 'Dismiss'
    }));
    await expect(canvas.queryByText(message)).not.toBeInTheDocument();
    await expect(canvas.getByRole('heading', {
      name: 'HM Watches - $ 2,43,556.00'
    })).toBeVisible();
  }
}`,...y.parameters?.docs?.source}}},y.play=void 0,b=[`DetailPageSuccess`]}))();export{y as DetailPageSuccess,b as __namedExportsOrder,v as default};