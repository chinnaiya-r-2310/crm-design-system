import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-Cjri1FHs.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./ManageColumns-BDe2cjtV.js";import{n as o,t as s}from"./crm-sample-data-Br4BFhgU.js";function c({variant:e,title:t}){let[n,r]=(0,l.useState)(v);return(0,u.jsx)(a,{variant:e,title:t,fields:e===`withTitle`?_:h,selected:n,onChange:r,saveLabel:e===`modal`?`Done`:`Save`,onSave:()=>{},onCancel:()=>{},onOpenPage:()=>{}})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{l=t(n(),1),i(),o(),u=r(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=(e,t,n)=>s(e).map(e=>({key:e.key,label:e.label,scope:n,module:t})),h=m(`Leads`,`Leads`,`lead`),g=[...m(`Quotes`,`Quotes`,`quote`),...m(`Products`,`Products`,`quote`)],_=[...h,...g],v=[`Last_Name`,`First_Name`,`Annual_Revenue`,`Lead_Status`,`Lead_Source`,`Discount`,`Unit_Price`],y={title:`Design System/Components/Manage Columns`,component:a,parameters:{layout:`centered`,docs:{description:{component:`Choose and order the columns shown in a list or report. Variants: popover (search, Cancel/Done), reorder (drag handles), withTitle (scope dropdown, selected count, module groups) and page (no footer, open-in-page icon).`}}},argTypes:{variant:{control:`inline-radio`,options:[`modal`,`reorder`,`withTitle`,`page`]},title:{control:`text`}},args:{variant:`modal`,title:`Manage Columns`},render:e=>(0,u.jsx)(c,{...e}),play:void 0},b={args:{variant:`modal`},play:async({canvasElement:e})=>{let t=p(e);await d(t.queryByRole(`heading`)).not.toBeInTheDocument(),await d(t.getByRole(`searchbox`)).toBeVisible(),await d(t.getByRole(`button`,{name:`Done`})).toBeVisible();let n=e.querySelector(`.mc--modal`);await d(getComputedStyle(n).boxShadow).not.toBe(`none`);let r=e.querySelector(`.mc-selected .dragger-item`),i=r.querySelector(`.dragger-grip`);await d(getComputedStyle(i).opacity).toBe(`0`),await f.tab(),await f.tab(),await d(r).toContainElement(document.activeElement),await d(getComputedStyle(i).opacity).toBe(`1`);let a=t.getByRole(`checkbox`,{name:`Apply changes to all layouts in this module`});await d(a).toBeChecked();let o=e.querySelector(`.mc-apply-layouts`),s=o.querySelector(`.checkbox-label-text`);await d(getComputedStyle(s).whiteSpace).toBe(`nowrap`);let c=n.getBoundingClientRect(),l=o.getBoundingClientRect();await d(Math.abs(l.left-c.left-1)).toBeLessThan(1),await d(Math.abs(c.right-l.right-1)).toBeLessThan(1),await d(s.getBoundingClientRect().right).toBeLessThan(c.right),await f.click(a),await d(a).not.toBeChecked(),await f.click(a),await d(a).toBeChecked();let u=p(e.querySelector(`.mc-list`)).getAllByRole(`checkbox`),m=u[0].closest(`.checkbox-root`).getBoundingClientRect().left;for(let e of u){let t=e.closest(`.checkbox-root`).getBoundingClientRect().left;await d(Math.abs(t-m)).toBeLessThan(1)}}},x={args:{variant:`reorder`}},S={args:{variant:`withTitle`}},C={args:{variant:`page`}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'modal'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('heading')).not.toBeInTheDocument();
    await expect(canvas.getByRole('searchbox')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Done'
    })).toBeVisible();
    const popover = canvasElement.querySelector('.mc--modal')!;
    await expect(getComputedStyle(popover).boxShadow).not.toBe('none');
    const row = canvasElement.querySelector('.mc-selected .dragger-item')!;
    const grip = row.querySelector('.dragger-grip')!;
    await expect(getComputedStyle(grip).opacity).toBe('0');
    await userEvent.tab();
    await userEvent.tab();
    await expect(row).toContainElement(document.activeElement as HTMLElement);
    await expect(getComputedStyle(grip).opacity).toBe('1');
    const applyToLayouts = canvas.getByRole('checkbox', {
      name: 'Apply changes to all layouts in this module'
    });
    await expect(applyToLayouts).toBeChecked();
    const footerOption = canvasElement.querySelector('.mc-apply-layouts')!;
    const footerLabel = footerOption.querySelector('.checkbox-label-text')!;
    await expect(getComputedStyle(footerLabel).whiteSpace).toBe('nowrap');
    const panelBounds = popover.getBoundingClientRect();
    const separatorBounds = footerOption.getBoundingClientRect();
    await expect(Math.abs(separatorBounds.left - panelBounds.left - 1)).toBeLessThan(1);
    await expect(Math.abs(panelBounds.right - separatorBounds.right - 1)).toBeLessThan(1);
    await expect(footerLabel.getBoundingClientRect().right).toBeLessThan(panelBounds.right);
    await userEvent.click(applyToLayouts);
    await expect(applyToLayouts).not.toBeChecked();
    await userEvent.click(applyToLayouts);
    await expect(applyToLayouts).toBeChecked();
    const checkboxes = within(canvasElement.querySelector('.mc-list') as HTMLElement).getAllByRole('checkbox');
    const firstLeft = checkboxes[0].closest('.checkbox-root')!.getBoundingClientRect().left;
    for (const checkbox of checkboxes) {
      const left = checkbox.closest('.checkbox-root')!.getBoundingClientRect().left;
      await expect(Math.abs(left - firstLeft)).toBeLessThan(1);
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'reorder'
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'withTitle'
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'page'
  }
}`,...C.parameters?.docs?.source}}},b.play=void 0,x.play=void 0,S.play=void 0,C.play=void 0,w=[`Popover`,`FieldReorder`,`WithTitle`,`Page`]}))();export{x as FieldReorder,C as Page,b as Popover,S as WithTitle,w as __namedExportsOrder,y as default};