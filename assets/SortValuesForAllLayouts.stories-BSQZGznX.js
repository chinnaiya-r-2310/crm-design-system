import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-LUqS_qMk.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{r as i,t as a}from"./Button-jzqWib9_.js";import{n as o,t as s}from"./Dragger-CwPdHL-o.js";import{n as c,t as l}from"./Modal-DERMBu1s.js";import{n as u,t as d}from"./CrmScreens.layoutEditor-DX4bCoIx.js";var f=e((()=>{}));function p(){let[e,t]=(0,m.useState)(x),[n,r]=(0,m.useState)(x),[i,o]=(0,m.useState)(!0),[c,u]=(0,m.useState)(``),f=()=>{r([...e]),u(``),o(!0)},p=(e,t)=>{r(n=>{let r=n.indexOf(e),i=r+t;if(i<0||i>=n.length)return n;let a=[...n];return[a[r],a[i]]=[a[i],a[r]],a})};return(0,h.jsxs)(`div`,{className:`sort-layouts`,children:[(0,h.jsxs)(`div`,{className:`sort-layouts__builder`,inert:i,children:[(0,h.jsx)(d,{initialView:`create`}),(0,h.jsxs)(`div`,{className:`sort-layouts__actions`,children:[(0,h.jsx)(a,{variant:`default`,onClick:f,children:`Sort values for all layouts`}),(0,h.jsx)(`span`,{role:`status`,children:c||`Salutation order: ${e.join(`, `)}`})]})]}),(0,h.jsx)(l,{isOpen:i,title:`Sort values for all layouts - "Salutation"`,width:460,className:`sort-layouts__modal`,disableAutoFocus:!0,onClose:()=>o(!1),onSave:()=>{t([...n]),o(!1),u(`Salutation order saved for all layouts.`)},children:(0,h.jsx)(`div`,{className:`sort-layouts__sort-card`,"aria-label":`Salutation sorting`,children:(0,h.jsx)(s,{items:n,onChange:r,gripperOnHover:!0,dragPreviewClassName:`sort-layouts__drag-preview`,renderItem:e=>(0,h.jsx)(`button`,{type:`button`,className:`sort-layouts__value`,"aria-label":`Reorder ${e}`,title:`Drag the row or use Arrow Up and Arrow Down to reorder`,onKeyDown:t=>{(t.key===`ArrowUp`||t.key===`ArrowDown`)&&(t.preventDefault(),p(e,t.key===`ArrowUp`?-1:1))},children:e})})})})]})}var m,h,g,_,v,y,b,x,S,C;e((()=>{m=t(n(),1),i(),c(),o(),u(),f(),h=r(),{expect:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Work Items/Sort values for all layouts`,parameters:{layout:`fullscreen`,docs:{source:{type:`code`},description:{component:`Reorder Salutation values across layouts, with Module Builder as context. Save commits the order locally; Cancel discards the draft. Drag a value row or focus a value and use the arrow keys.`}}},play:void 0},x=[`Dr.`,`Mr.`,`Mrs.`,`Ms.`,`Prof.`,`tes`,`test`,`testing`],S={render:()=>(0,h.jsx)(p,{}),play:async({canvasElement:e})=>{let t=y(e.ownerDocument.body),n=await t.findByRole(`dialog`,{name:`Sort values for all layouts - "Salutation"`}),r=y(n);await g(r.getAllByRole(`button`,{name:/^Reorder/})).toHaveLength(8),await v(()=>{let e=r.getByRole(`heading`,{name:`Sort values for all layouts - "Salutation"`}),t=r.getByRole(`button`,{name:`Reorder Dr.`});g(Math.abs(e.getBoundingClientRect().left-t.getBoundingClientRect().left)).toBeLessThanOrEqual(1)}),await _.click(r.getByRole(`button`,{name:`Reorder Dr.`})),await _.keyboard(`{ArrowDown}`),await g(r.getAllByRole(`button`,{name:/^Reorder/})[0]).toHaveTextContent(`Mr.`),await _.click(r.getByRole(`button`,{name:`Cancel`,exact:!0})),await v(()=>g(t.queryByRole(`dialog`)).not.toBeInTheDocument()),await g(t.getByRole(`status`)).toHaveTextContent(`Salutation order: Dr., Mr.`),await g(t.getByRole(`button`,{name:`Layout: Standard. Switch layout`})).toBeVisible(),await _.click(t.getByRole(`button`,{name:`Sort values for all layouts`,exact:!0}));let i=y(await t.findByRole(`dialog`));await g(i.getAllByRole(`button`,{name:/^Reorder/})[0]).toHaveTextContent(`Dr.`),await _.click(i.getByRole(`button`,{name:`Reorder Dr.`})),await _.keyboard(`{ArrowDown}`),await _.click(i.getByRole(`button`,{name:`Save`,exact:!0})),await v(()=>g(t.queryByRole(`dialog`)).not.toBeInTheDocument()),await g(t.getByRole(`status`)).toHaveTextContent(`Salutation order saved for all layouts.`),await _.click(t.getByRole(`button`,{name:`Sort values for all layouts`,exact:!0}));let a=y(await t.findByRole(`dialog`));await g(a.getAllByRole(`button`,{name:/^Reorder/})[0]).toHaveTextContent(`Mr.`);let o=a.getByRole(`button`,{name:`Reorder Mr.`}),s=a.getByRole(`button`,{name:`Reorder Dr.`}),c=o.getBoundingClientRect(),l=s.getBoundingClientRect(),u=e.ownerDocument.defaultView,d={bubbles:!0,button:0,pointerId:1,clientX:c.left+c.width/2};o.dispatchEvent(new PointerEvent(`pointerdown`,{...d,clientY:c.top+c.height/2})),u.dispatchEvent(new PointerEvent(`pointermove`,{...d,clientY:l.bottom-1})),u.dispatchEvent(new PointerEvent(`pointermove`,{...d,clientY:l.bottom-1})),u.dispatchEvent(new PointerEvent(`pointerup`,d)),await v(()=>g(a.getAllByRole(`button`,{name:/^Reorder/})[0]).toHaveTextContent(`Dr.`))}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <SortValuesPage />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const dialog = await page.findByRole('dialog', {
      name: 'Sort values for all layouts - "Salutation"'
    });
    const modal = within(dialog);
    await expect(modal.getAllByRole('button', {
      name: /^Reorder/
    })).toHaveLength(8);
    await waitFor(() => {
      const title = modal.getByRole('heading', {
        name: 'Sort values for all layouts - "Salutation"'
      });
      const value = modal.getByRole('button', {
        name: 'Reorder Dr.'
      });
      expect(Math.abs(title.getBoundingClientRect().left - value.getBoundingClientRect().left)).toBeLessThanOrEqual(1);
    });
    await userEvent.click(modal.getByRole('button', {
      name: 'Reorder Dr.'
    }));
    await userEvent.keyboard('{ArrowDown}');
    await expect(modal.getAllByRole('button', {
      name: /^Reorder/
    })[0]).toHaveTextContent('Mr.');
    await userEvent.click(modal.getByRole('button', {
      name: 'Cancel',
      exact: true
    }));
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(page.getByRole('status')).toHaveTextContent('Salutation order: Dr., Mr.');
    await expect(page.getByRole('button', {
      name: 'Layout: Standard. Switch layout'
    })).toBeVisible();
    await userEvent.click(page.getByRole('button', {
      name: 'Sort values for all layouts',
      exact: true
    }));
    const reopened = within(await page.findByRole('dialog'));
    await expect(reopened.getAllByRole('button', {
      name: /^Reorder/
    })[0]).toHaveTextContent('Dr.');
    await userEvent.click(reopened.getByRole('button', {
      name: 'Reorder Dr.'
    }));
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.click(reopened.getByRole('button', {
      name: 'Save',
      exact: true
    }));
    await waitFor(() => expect(page.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(page.getByRole('status')).toHaveTextContent('Salutation order saved for all layouts.');
    await userEvent.click(page.getByRole('button', {
      name: 'Sort values for all layouts',
      exact: true
    }));
    const saved = within(await page.findByRole('dialog'));
    await expect(saved.getAllByRole('button', {
      name: /^Reorder/
    })[0]).toHaveTextContent('Mr.');
    const first = saved.getByRole('button', {
      name: 'Reorder Mr.'
    });
    const second = saved.getByRole('button', {
      name: 'Reorder Dr.'
    });
    const firstBox = first.getBoundingClientRect();
    const secondBox = second.getBoundingClientRect();
    const view = canvasElement.ownerDocument.defaultView!;
    const pointer = {
      bubbles: true,
      button: 0,
      pointerId: 1,
      clientX: firstBox.left + firstBox.width / 2
    };
    first.dispatchEvent(new PointerEvent('pointerdown', {
      ...pointer,
      clientY: firstBox.top + firstBox.height / 2
    }));
    view.dispatchEvent(new PointerEvent('pointermove', {
      ...pointer,
      clientY: secondBox.bottom - 1
    }));
    view.dispatchEvent(new PointerEvent('pointermove', {
      ...pointer,
      clientY: secondBox.bottom - 1
    }));
    view.dispatchEvent(new PointerEvent('pointerup', pointer));
    await waitFor(() => expect(saved.getAllByRole('button', {
      name: /^Reorder/
    })[0]).toHaveTextContent('Dr.'));
  }
}`,...S.parameters?.docs?.source}}},S.play=void 0,C=[`Default`]}))();export{S as Default,C as __namedExportsOrder,b as default};