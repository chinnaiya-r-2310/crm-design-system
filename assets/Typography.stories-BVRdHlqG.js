import{i as e}from"./preload-helper-BTXe9M7S.js";import{a as t,i as n,t as r}from"./iframe-B3NKTi49.js";import{t as i}from"./ReferenceFoundations-6nNCifBY.js";var a,o,s,c,l,u,d;e((()=>{n(),i(),a=r(),{expect:o,within:s}=__STORYBOOK_MODULE_TEST__,{typography:c}=t,l={title:`Design System/Foundations/Typography`,parameters:{layout:`fullscreen`},play:void 0},u={render:()=>(0,a.jsxs)(`main`,{className:`reference-foundations`,"data-crm-utilities":!0,children:[(0,a.jsx)(`h1`,{children:`Typography`}),(0,a.jsx)(`p`,{children:`Exact CRM reference variables, utility names, and approved type styles. Code values take precedence over design-only annotations.`}),(0,a.jsx)(`h2`,{children:`Font families`}),(0,a.jsx)(`div`,{className:`reference-foundations__grid`,children:c.fontFamilies.map(e=>(0,a.jsxs)(`article`,{children:[(0,a.jsx)(`h3`,{children:e.weight}),(0,a.jsx)(`code`,{children:e.name}),(0,a.jsx)(`p`,{children:e.value}),(0,a.jsx)(`span`,{className:`reference-foundations__sample`,style:{fontFamily:`var(${e.name})`},children:c.design.sample})]},e.name))}),(0,a.jsx)(`p`,{children:`The historical variable “--crm-font-semibold” uses the Medium face; “--crm-font-bold” uses Semibold. Preserve these source names rather than inferring weight from the name.`}),c.design.groups.map(e=>(0,a.jsxs)(`section`,{children:[(0,a.jsx)(`h2`,{children:e.title}),`note`in e&&(0,a.jsx)(`p`,{children:e.note}),(0,a.jsx)(`div`,{className:`reference-foundations__grid`,children:e.styles.map(e=>(0,a.jsxs)(`article`,{children:[(0,a.jsxs)(`h3`,{children:[e.tag,` · `,e.name]}),(0,a.jsx)(`code`,{children:e.sizeVariable}),(0,a.jsxs)(`p`,{children:[e.sizeInCode,`px · line-height `,e.lineHeight,`px · `,e.weights.join(` / `)]}),(0,a.jsx)(`code`,{children:e.sizeClass}),e.weightVariables.map(t=>(0,a.jsxs)(`div`,{children:[(0,a.jsx)(`span`,{className:`reference-foundations__sample`,style:{fontSize:`var(${e.sizeVariable})`,lineHeight:`${e.lineHeight}px`,fontFamily:`var(${t.variable})`},children:c.design.sample}),(0,a.jsxs)(`code`,{children:[t.variable,` · `,t.className]})]},t.variable))]},e.tag))})]},e.id)),(0,a.jsx)(`h2`,{children:`Code font and special sizes`}),(0,a.jsx)(`p`,{children:`Roboto Mono is reserved for code editors. Roboto is documented as an alternative family, not a replacement for Puvi.`}),(0,a.jsx)(`p`,{children:c.design.specialSizes.map(e=>`${e.size}px: ${e.use}`).join(` · `)}),(0,a.jsx)(`h2`,{children:`Reference size variables`}),(0,a.jsx)(`div`,{className:`reference-foundations__table`,children:(0,a.jsxs)(`table`,{children:[(0,a.jsx)(`thead`,{children:(0,a.jsxs)(`tr`,{children:[(0,a.jsx)(`th`,{children:`Variable`}),(0,a.jsx)(`th`,{children:`Final value`}),(0,a.jsx)(`th`,{children:`Utility class`})]})}),(0,a.jsx)(`tbody`,{children:c.fontSizes.map(e=>(0,a.jsxs)(`tr`,{children:[(0,a.jsx)(`td`,{children:(0,a.jsx)(`code`,{children:e.name})}),(0,a.jsx)(`td`,{children:e.value}),(0,a.jsx)(`td`,{children:e.classes.join(`, `)})]},e.name))})]})}),(0,a.jsx)(`p`,{children:`Legacy .f{n} utilities preserve the reference’s rem values. They assume the upstream root size; this library does not change the host document’s root font size.`})]}),play:async({canvasElement:e})=>{let t=s(e);await o(t.getByRole(`heading`,{name:`Typography`})).toBeVisible(),await o(t.getAllByText(`--crm-base-font-size`,{exact:!0})[0]).toBeInTheDocument();let n=e.querySelector(`.reference-foundations__sample`);await o(n).not.toBeNull(),await o(getComputedStyle(n).fontFamily).toContain(`Zoho_Puvi_Regular`)}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <main className="reference-foundations" data-crm-utilities>
    <h1>Typography</h1>
    <p>Exact CRM reference variables, utility names, and approved type styles. Code values take precedence over design-only annotations.</p>
    <h2>Font families</h2>
    <div className="reference-foundations__grid">{typography.fontFamilies.map(font => <article key={font.name}>
      <h3>{font.weight}</h3><code>{font.name}</code><p>{font.value}</p>
      <span className="reference-foundations__sample" style={{
          fontFamily: \`var(\${font.name})\`
        }}>{typography.design.sample}</span>
    </article>)}</div>
    <p>The historical variable “--crm-font-semibold” uses the Medium face; “--crm-font-bold” uses Semibold. Preserve these source names rather than inferring weight from the name.</p>
    {typography.design.groups.map(group => <section key={group.id}>
      <h2>{group.title}</h2>
      {'note' in group && <p>{group.note}</p>}
      <div className="reference-foundations__grid">{group.styles.map(style => <article key={style.tag}>
        <h3>{style.tag} · {style.name}</h3><code>{style.sizeVariable}</code>
        <p>{style.sizeInCode}px · line-height {style.lineHeight}px · {style.weights.join(' / ')}</p>
        <code>{style.sizeClass}</code>
        {style.weightVariables.map(weight => <div key={weight.variable}>
          <span className="reference-foundations__sample" style={{
              fontSize: \`var(\${style.sizeVariable})\`,
              lineHeight: \`\${style.lineHeight}px\`,
              fontFamily: \`var(\${weight.variable})\`
            }}>{typography.design.sample}</span>
          <code>{weight.variable} · {weight.className}</code>
        </div>)}
      </article>)}</div>
    </section>)}
    <h2>Code font and special sizes</h2>
    <p>Roboto Mono is reserved for code editors. Roboto is documented as an alternative family, not a replacement for Puvi.</p>
    <p>{typography.design.specialSizes.map(item => \`\${item.size}px: \${item.use}\`).join(' · ')}</p>
    <h2>Reference size variables</h2>
    <div className="reference-foundations__table"><table><thead><tr><th>Variable</th><th>Final value</th><th>Utility class</th></tr></thead><tbody>
      {typography.fontSizes.map(item => <tr key={item.name}><td><code>{item.name}</code></td><td>{item.value}</td><td>{item.classes.join(', ')}</td></tr>)}
    </tbody></table></div>
    <p>Legacy .f&#123;n&#125; utilities preserve the reference’s rem values. They assume the upstream root size; this library does not change the host document’s root font size.</p>
  </main>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Typography'
    })).toBeVisible();
    await expect(canvas.getAllByText('--crm-base-font-size', {
      exact: true
    })[0]).toBeInTheDocument();
    const specimen = canvasElement.querySelector<HTMLElement>('.reference-foundations__sample');
    await expect(specimen).not.toBeNull();
    await expect(getComputedStyle(specimen!).fontFamily).toContain('Zoho_Puvi_Regular');
  }
}`,...u.parameters?.docs?.source}}},u.play=void 0,d=[`AllTypography`]}))();export{u as AllTypography,d as __namedExportsOrder,l as default};