import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,a as r,i,n as a,r as o,t as s}from"./iframe-qztDXC40.js";import{r as c,t as l}from"./Button-DjSc-bkU.js";import{n as u,t as d}from"./Dropdown-C46CvbgP.js";import{n as f,t as p}from"./Input-CHiQeCe2.js";import{t as m}from"./ReferenceFoundations-6nNCifBY.js";import{n as h,t as g}from"./reference-foundation-issues-DwzhzI93.js";function _(){let[e,t]=(0,v.useState)(`default`),[n,r]=(0,v.useState)(`default`);(0,v.useEffect)(()=>a(e,n),[e,n]);let i=C.themes.findIndex(t=>t.id===e),o=C.modes.indexOf(n);return(0,y.jsxs)(`main`,{className:`reference-foundations`,children:[(0,y.jsx)(`h1`,{children:w.title}),(0,y.jsx)(`p`,{children:w.lead}),(0,y.jsx)(`p`,{children:`Theme and mode are independent attributes on the root html element. Source theme files map to data-theme; modes are default, lite, and dark. This preview changes the actual document attributes and restores them on leaving the story.`}),(0,y.jsxs)(`div`,{className:`reference-foundations__grid reference-foundations__controls`,children:[(0,y.jsx)(d,{label:`Theme`,layout:`vertical`,width:`100%`,value:e,options:C.themes.map(e=>({value:e.id,label:e.name})),onChange:t}),(0,y.jsx)(d,{label:`Mode`,layout:`vertical`,width:`100%`,value:n,options:C.modes.map(e=>({value:e,label:e})),onChange:r})]}),(0,y.jsx)(`code`,{children:`<html data-theme="${e}" data-mode="${n}">`}),(0,y.jsxs)(`section`,{className:`reference-foundations__preview reference-foundations__theme-preview`,"aria-label":`Live theme preview`,children:[(0,y.jsx)(`h2`,{children:`Component preview`}),(0,y.jsxs)(`div`,{className:`reference-foundations__grid`,children:[(0,y.jsxs)(`div`,{className:`reference-foundations__theme-menu`,"aria-label":`Left menu theme sample`,children:[(0,y.jsx)(`h3`,{children:C.themes[i].name}),(0,y.jsxs)(`p`,{children:[n,` mode`]}),(0,y.jsx)(`p`,{className:`reference-foundations__theme-active`,children:`Shipments`})]}),(0,y.jsxs)(`div`,{className:`reference-foundations__theme-components`,children:[(0,y.jsx)(p,{label:`Shipment reference`,layout:`vertical`,value:`CSL-2026-0218`,readOnly:!0,width:`100%`}),(0,y.jsx)(l,{variant:`primary`,children:`Primary`}),` `,(0,y.jsx)(l,{variant:`default`,children:`Default`})]})]})]}),(0,y.jsx)(`h2`,{children:`Available Themes`}),(0,y.jsx)(`div`,{className:`reference-foundations__grid`,children:C.themes.map(e=>(0,y.jsxs)(`article`,{children:[(0,y.jsx)(`h3`,{children:e.name}),(0,y.jsx)(`p`,{children:(0,y.jsxs)(`code`,{children:[`data-theme="`,e.id,`"`]})}),(0,y.jsx)(`p`,{children:e.file}),(0,y.jsx)(`span`,{className:`reference-foundations__swatch`,style:{background:e.primary}}),(0,y.jsx)(`span`,{className:`reference-foundations__swatch`,style:{background:e.secondary}})]},e.id))}),(0,y.jsx)(`h2`,{children:`Resolved values for this selection`}),C.groups.map(e=>(0,y.jsxs)(`section`,{children:[(0,y.jsx)(`h3`,{children:e.name}),(0,y.jsx)(`div`,{className:`reference-foundations__table`,children:(0,y.jsxs)(`table`,{children:[(0,y.jsx)(`thead`,{children:(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`th`,{children:`Variable`}),(0,y.jsx)(`th`,{children:`Final value`})]})}),(0,y.jsx)(`tbody`,{children:e.items.map(e=>(0,y.jsxs)(`tr`,{children:[(0,y.jsx)(`td`,{children:(0,y.jsx)(`code`,{children:e.name})}),(0,y.jsx)(`td`,{children:(0,y.jsx)(`code`,{children:e.v[i][o]??`Not provided; inherits canonical default`})})]},e.name))})]})})]},e.name)),(0,y.jsx)(`h2`,{children:`Coverage and integration`}),(0,y.jsxs)(`p`,{children:[C.count,` documented theme variables across `,C.themes.length,` themes and `,C.modes.length,` modes. `,h.missingThemeValues.length,` cells lack source values and inherit the canonical default; no replacements are guessed.`]}),(0,y.jsx)(`p`,{children:`This imports the reference’s available scopes, not a claim that every existing component or hardcoded pattern is fully dark-mode compatible. The headless ThemeManager remains unchanged; use applyCrmTheme to bridge registered theme choices to these DOM attributes.`}),(0,y.jsx)(`p`,{children:`Reference package loading is handled upstream by crm-left-menu-util.js / CRM_THEME_COLORS. In this React library the generated CSS is bundled statically, with no dependency on that upstream runtime.`})]})}var v,y,b,x,S,C,w,T,E,D;e((()=>{v=t(n(),1),u(),c(),f(),i(),g(),o(),m(),y=s(),{expect:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,{themes:C,themeArchitecture:w}=r,T={title:`Design System/Foundations/Theme Architecture`,parameters:{layout:`fullscreen`},play:void 0},E={render:()=>(0,y.jsx)(_,{}),play:async({canvasElement:e})=>{let t=S(e),n=e.ownerDocument.documentElement,r=t.getByLabelText(`Left menu theme sample`),i=t.getByRole(`button`,{name:`Primary`,exact:!0}),a=getComputedStyle(r).backgroundColor,o=getComputedStyle(i).backgroundImage;await b(t.getByRole(`heading`,{name:`CRM Theme Architecture`})).toBeVisible(),await x.click(t.getByRole(`button`,{name:`Default Blue`}));let s=S(e.ownerDocument.body);await x.click(s.getByRole(`option`,{name:`Crimson`})),await b(n.getAttribute(`data-theme`)).toBe(`crimson`),await b(getComputedStyle(n).getPropertyValue(`--crm-left-primary-bg`).trim()).toBe(`#5F222B`),await b(getComputedStyle(r).backgroundColor).not.toBe(a),await b(getComputedStyle(i).backgroundImage).not.toBe(o),await x.click(t.getByRole(`button`,{name:`default`})),await x.click(s.getByRole(`option`,{name:`dark`})),await b(n.getAttribute(`data-mode`)).toBe(`dark`),await b(getComputedStyle(r).backgroundColor).toBe(`rgb(17, 18, 19)`),await x.click(t.getByRole(`button`,{name:`dark`,exact:!0})),await x.click(s.getByRole(`option`,{name:`lite`,exact:!0})),await b(getComputedStyle(r).backgroundColor).toBe(`rgb(169, 38, 58)`),await x.click(t.getByRole(`button`,{name:`Crimson`,exact:!0})),await x.click(s.getByRole(`option`,{name:`Default Blue`})),await x.click(t.getByRole(`button`,{name:`lite`,exact:!0})),await x.click(s.getByRole(`option`,{name:`default`,exact:!0})),await b(getComputedStyle(r).backgroundColor).toBe(a),await b(getComputedStyle(i).backgroundImage).toBe(o)}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeArchitecturePage />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.ownerDocument.documentElement;
    const menu = canvas.getByLabelText('Left menu theme sample');
    const primary = canvas.getByRole('button', {
      name: 'Primary',
      exact: true
    });
    const initialMenuColor = getComputedStyle(menu).backgroundColor;
    const initialPrimaryColor = getComputedStyle(primary).backgroundImage;
    await expect(canvas.getByRole('heading', {
      name: 'CRM Theme Architecture'
    })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Default Blue'
    }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(body.getByRole('option', {
      name: 'Crimson'
    }));
    await expect(root.getAttribute('data-theme')).toBe('crimson');
    await expect(getComputedStyle(root).getPropertyValue('--crm-left-primary-bg').trim()).toBe('#5F222B');
    await expect(getComputedStyle(menu).backgroundColor).not.toBe(initialMenuColor);
    await expect(getComputedStyle(primary).backgroundImage).not.toBe(initialPrimaryColor);
    await userEvent.click(canvas.getByRole('button', {
      name: 'default'
    }));
    await userEvent.click(body.getByRole('option', {
      name: 'dark'
    }));
    await expect(root.getAttribute('data-mode')).toBe('dark');
    await expect(getComputedStyle(menu).backgroundColor).toBe('rgb(17, 18, 19)');
    await userEvent.click(canvas.getByRole('button', {
      name: 'dark',
      exact: true
    }));
    await userEvent.click(body.getByRole('option', {
      name: 'lite',
      exact: true
    }));
    await expect(getComputedStyle(menu).backgroundColor).toBe('rgb(169, 38, 58)');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Crimson',
      exact: true
    }));
    await userEvent.click(body.getByRole('option', {
      name: 'Default Blue'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'lite',
      exact: true
    }));
    await userEvent.click(body.getByRole('option', {
      name: 'default',
      exact: true
    }));
    await expect(getComputedStyle(menu).backgroundColor).toBe(initialMenuColor);
    await expect(getComputedStyle(primary).backgroundImage).toBe(initialPrimaryColor);
  }
}`,...E.parameters?.docs?.source}}},E.play=void 0,D=[`ThemesAndModes`]}))();export{E as ThemesAndModes,D as __namedExportsOrder,T as default};