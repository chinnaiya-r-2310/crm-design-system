import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,a as r,i,t as a}from"./iframe-BWZc4kmh.js";import{n as o,t as s}from"./Input-TjpntcCg.js";import{t as c}from"./ReferenceFoundations-6nNCifBY.js";import{n as l,t as u}from"./reference-foundation-issues-DwzhzI93.js";function d({type:e}){let[t,n]=(0,f.useState)(``),i=r[e],a=e===`borders`?`Borders`:`Base Classes`;return(0,p.jsxs)(`main`,{className:`reference-foundations`,"data-crm-utilities":!0,children:[(0,p.jsx)(`h1`,{children:a}),(0,p.jsx)(`p`,{children:`Original CRM class names and final code values. Utilities are opt-in: place data-crm-utilities on a container or utility element. Source rem units are preserved; no root font-size reset is applied.`}),(0,p.jsx)(`div`,{className:`reference-foundations__controls`,children:(0,p.jsx)(s,{type:`search`,layout:`vertical`,width:`100%`,"aria-label":`Search ${a}`,value:t,onChange:e=>n(e.target.value),placeholder:`Search class, property or value`})}),i.map(n=>{let r=n.items.filter(e=>JSON.stringify([n.name,e]).toLowerCase().includes(t.toLowerCase()));return r.length?(0,p.jsxs)(`section`,{children:[(0,p.jsx)(`h2`,{children:n.name}),(0,p.jsx)(`div`,{className:`reference-foundations__grid`,children:r.map((t,n)=>(0,p.jsx)(`article`,{children:t.family?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`h3`,{children:t.family.patterns.join(`, `)}),(0,p.jsxs)(`p`,{children:[t.family.from,`–`,t.family.to,`, step `,t.family.step]}),(0,p.jsxs)(`code`,{children:[t.family.property,`: `,t.family.first.value,` → `,t.family.last.value]})]}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`h3`,{children:t.selectors?.join(`, `)}),t.declarations?.map(e=>(0,p.jsxs)(`p`,{children:[(0,p.jsxs)(`code`,{children:[e.property,`: `,e.raw.includes(`var(--`)?e.raw:e.value]}),(0,p.jsx)(`br`,{}),`Resolved: `,e.value]},e.property)),e===`borders`&&(0,p.jsx)(`div`,{className:t.selectors?.[0]?.slice(1),style:{padding:`var(--ds-line-height-base)`},children:`Border preview`})]})},n))})]},n.name):null}),(0,p.jsx)(`h2`,{children:`Source limitations`}),(0,p.jsx)(`p`,{children:`Unavailable font aliases and external sprite declarations are retained in the source snapshot but not emitted. See reference-foundation-issues.json for the complete list.`}),(0,p.jsxs)(`p`,{children:[l.excluded.length,` excluded declarations; existing application styles are not globally overridden by the utilities.`]})]})}var f,p,m,h,g,_,v,y,b;e((()=>{f=t(n(),1),o(),i(),u(),c(),p=a(),{expect:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Design System/Foundations/Reference Utilities`,parameters:{layout:`fullscreen`},play:void 0},v={render:()=>(0,p.jsx)(d,{type:`borders`}),play:async({canvasElement:e})=>{let t=g(e);await m(t.getByRole(`heading`,{name:`Borders`})).toBeVisible(),await h.type(t.getByRole(`searchbox`),`br_border1`),await m(t.getByRole(`heading`,{name:`.br_border1`})).toBeVisible();let n=e.querySelector(`.br_border1`);await m(getComputedStyle(n).borderTopWidth).toBe(`1px`)}},y={render:()=>(0,p.jsx)(d,{type:`baseClasses`}),play:async({canvasElement:e})=>{let t=g(e);await h.type(t.getByRole(`searchbox`),`flexAlignCenter`),await m(t.getByRole(`heading`,{name:`.flexAlignCenter`})).toBeVisible()}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <UtilityCatalog type="borders" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Borders'
    })).toBeVisible();
    await userEvent.type(canvas.getByRole('searchbox'), 'br_border1');
    await expect(canvas.getByRole('heading', {
      name: '.br_border1'
    })).toBeVisible();
    const preview = canvasElement.querySelector<HTMLElement>('.br_border1');
    await expect(getComputedStyle(preview!).borderTopWidth).toBe('1px');
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <UtilityCatalog type="baseClasses" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('searchbox'), 'flexAlignCenter');
    await expect(canvas.getByRole('heading', {
      name: '.flexAlignCenter'
    })).toBeVisible();
  }
}`,...y.parameters?.docs?.source}}},v.play=void 0,y.play=void 0,b=[`Borders`,`BaseClasses`]}))();export{y as BaseClasses,v as Borders,b as __namedExportsOrder,_ as default};