import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-C3XO-DN6.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./MessageBox-DCVgMXX0.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;e((()=>{o=t(n(),1),i(),s=r(),{expect:c,userEvent:l,waitFor:u,within:d}=__STORYBOOK_MODULE_TEST__,f={position:`fixed`,top:70,left:`50%`,transform:`translateX(-50%)`,width:`max-content`},p={title:`Design System/Components/Alert Box`,component:a,decorators:[e=>(0,s.jsx)(`div`,{style:f,children:(0,s.jsx)(e,{})})],parameters:{layout:`fullscreen`,docs:{description:{component:`Inline status message with icon, text, and optional close button. Figma: Chinnaiya Style Sheet node 31:9759. Four variants: Success, Error, Warning, Info. Supports compact (message only) and expanded (title + message) layouts.`}}},argTypes:{variant:{control:`radio`,options:[`success`,`error`,`warning`,`info`],table:{category:`Appearance`,defaultValue:{summary:`info`}}},message:{control:`text`,table:{category:`Content`}},title:{control:`text`,table:{category:`Content`}}},play:void 0},m={args:{variant:`success`,message:`You have successfully created the account.`,onClose:()=>{}}},h={args:{variant:`error`,message:`Something went wrong. Please try again.`,onClose:()=>{}}},g={args:{variant:`warning`,message:`Your session will expire in 5 minutes.`,onClose:()=>{}}},_={args:{variant:`info`,message:`This record was last modified 3 days ago.`,onClose:()=>{}}},v={name:`With close button`,render:()=>{let[e,t]=(0,o.useState)(!0);return e?(0,s.jsx)(a,{variant:`success`,message:`Lead saved successfully.`,onClose:()=>t(!1),style:{width:420}}):(0,s.jsx)(`span`,{style:{fontFamily:`var(--ds-font-family-base)`,fontSize:14,color:`#616E88`},children:`Message dismissed.`})}},y={name:`With title`,args:{variant:`error`,title:`Submission failed`,message:`Please fix the errors below and try again.`}},b={name:`All Variants`,play:async({canvasElement:e})=>{let t=d(e),n=e.ownerDocument.defaultView;for(let e of t.getAllByRole(`status`)){await c(n.getComputedStyle(e).animationName).toBe(n.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`none`:`message-box-enter`);let t=d(e).getByRole(`button`,{name:`Dismiss`}),r=t.getBoundingClientRect();await c(r.width).toBe(r.height),await l.hover(t),await c(n.getComputedStyle(t).borderRadius).toBe(`50%`),await l.unhover(t),t.focus(),await c(t).toHaveFocus(),await u(()=>c(n.getComputedStyle(t).backgroundColor).toBe(`rgb(237, 240, 249)`))}},render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,width:440},children:[(0,s.jsx)(a,{variant:`success`,message:`You have successfully created the account.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`error`,message:`Something went wrong. Please try again.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`warning`,message:`Your session will expire in 5 minutes.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`info`,message:`This record was last modified 3 days ago.`,onClose:()=>{}})]})},x={name:`All with title`,render:()=>(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16,width:440},children:[(0,s.jsx)(a,{variant:`success`,title:`Account created`,message:`You have successfully created the account.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`error`,title:`Submission failed`,message:`Please fix the errors and try again.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`warning`,title:`Session expiring`,message:`Your session will expire in 5 minutes.`,onClose:()=>{}}),(0,s.jsx)(a,{variant:`info`,title:`Note`,message:`This record was last modified 3 days ago.`,onClose:()=>{}})]})},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    message: 'You have successfully created the account.',
    onClose: () => {}
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    message: 'Something went wrong. Please try again.',
    onClose: () => {}
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    message: 'Your session will expire in 5 minutes.',
    onClose: () => {}
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    message: 'This record was last modified 3 days ago.',
    onClose: () => {}
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'With close button',
  render: () => {
    const [visible, setVisible] = useState(true);
    return visible ? <MessageBox variant="success" message="Lead saved successfully." onClose={() => setVisible(false)} style={{
      width: 420
    }} /> : <span style={{
      fontFamily: 'var(--ds-font-family-base)',
      fontSize: 14,
      color: '#616E88'
    }}>
        Message dismissed.
      </span>;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'With title',
  args: {
    variant: 'error',
    title: 'Submission failed',
    message: 'Please fix the errors below and try again.'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All Variants',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const view = canvasElement.ownerDocument.defaultView!;
    for (const alert of canvas.getAllByRole('status')) {
      await expect(view.getComputedStyle(alert).animationName).toBe(view.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'message-box-enter');
      const close = within(alert).getByRole('button', {
        name: 'Dismiss'
      });
      const bounds = close.getBoundingClientRect();
      await expect(bounds.width).toBe(bounds.height);
      await userEvent.hover(close);
      await expect(view.getComputedStyle(close).borderRadius).toBe('50%');
      await userEvent.unhover(close);
      close.focus();
      await expect(close).toHaveFocus();
      await waitFor(() => expect(view.getComputedStyle(close).backgroundColor).toBe('rgb(237, 240, 249)'));
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    width: 440
  }}>
      <MessageBox variant="success" message="You have successfully created the account." onClose={() => {}} />
      <MessageBox variant="error" message="Something went wrong. Please try again." onClose={() => {}} />
      <MessageBox variant="warning" message="Your session will expire in 5 minutes." onClose={() => {}} />
      <MessageBox variant="info" message="This record was last modified 3 days ago." onClose={() => {}} />
    </div>
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'All with title',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    width: 440
  }}>
      <MessageBox variant="success" title="Account created" message="You have successfully created the account." onClose={() => {}} />
      <MessageBox variant="error" title="Submission failed" message="Please fix the errors and try again." onClose={() => {}} />
      <MessageBox variant="warning" title="Session expiring" message="Your session will expire in 5 minutes." onClose={() => {}} />
      <MessageBox variant="info" title="Note" message="This record was last modified 3 days ago." onClose={() => {}} />
    </div>
}`,...x.parameters?.docs?.source}}},m.play=void 0,h.play=void 0,g.play=void 0,_.play=void 0,v.play=void 0,y.play=void 0,b.play=void 0,x.play=void 0,S=[`Success`,`Error`,`Warning`,`Info`,`WithCloseButton`,`WithTitle`,`AllVariants`,`AllWithTitle`]}))();export{b as AllVariants,x as AllWithTitle,h as Error,_ as Info,m as Success,g as Warning,v as WithCloseButton,y as WithTitle,S as __namedExportsOrder,p as default};