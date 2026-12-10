import{i as e}from"./preload-helper-BTXe9M7S.js";import{t}from"./jsx-runtime-D-I7Lrue.js";import{r as n,t as r}from"./Button-CffSD3XL.js";import{n as i,t as a}from"./Tooltip-yd8ru5xl.js";import{n as o,t as s}from"./Icon-CuMhT6RO.js";import{n as c,t as l}from"./NextGenTopBand-CABxp8QM.js";import{TlsBanner as u,t as d}from"./TlsBanner.stories-F6pJgGPV.js";var f,p=e((()=>{f=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='22'%20height='22'%20viewBox='0%200%2088%2088'%20fill='none'%3e%3ccircle%20cx='44'%20cy='44'%20r='44'%20fill='%2343C632'/%3e%3ccircle%20cx='44'%20cy='44'%20r='37'%20fill='white'/%3e%3ccircle%20cx='44'%20cy='44'%20r='33'%20fill='%2343C632'/%3e%3cpath%20d='M44%2023V49'%20stroke='white'%20stroke-width='7'%20stroke-linecap='round'/%3e%3ccircle%20cx='44'%20cy='63'%20r='4'%20fill='white'/%3e%3c/svg%3e`})),m=e((()=>{}));function h(e){let{id:t,action:n}=e,i=t===`small-button`||`outlined`in e&&e.outlined;return(0,g.jsxs)(`div`,{className:`trial-upgrade__topband`,"data-treatment":t,children:[(0,g.jsxs)(`div`,{className:`trial-upgrade__subscription`,children:[(0,g.jsx)(`span`,{className:`trial-upgrade__edition`,children:`Enterprise - Trial`}),(0,g.jsxs)(r,{variant:i?`outline-green`:`link-primary`,size:i?`sm`:`md`,className:i?`trial-upgrade__outline-action`:`trial-upgrade__text-action`,"aria-label":`Upgrade subscription`,children:[t===`directional`&&(0,g.jsx)(`span`,{className:`trial-upgrade__action-arrow`,"aria-hidden":`true`,children:`↗`}),`leadingArrow`in e&&(0,g.jsx)(`span`,{"aria-hidden":`true`,children:`↑ `}),n,`trailingArrow`in e&&(0,g.jsx)(`span`,{"aria-hidden":`true`,children:` ↗`})]})]}),(0,g.jsx)(`span`,{className:`trial-upgrade__divider`,"aria-hidden":`true`}),(0,g.jsx)(a,{content:`CRM Onboarding`,placement:`top`,followCursor:!0,children:(0,g.jsx)(r,{variant:`ghost-blue`,size:`md`,className:`trial-upgrade__entry`,"aria-label":`CRM Onboarding`,children:(0,g.jsx)(s,{name:`CrmOnboarding`})})})]})}var g,_,v,y,b,x,S,C,w,T,E;e((()=>{d(),c(),n(),o(),i(),p(),m(),g=t(),{expect:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b=(0,g.jsx)(`img`,{className:`trial-upgrade__profile-badge`,src:f,alt:`Trial account attention`}),x={title:`Work Items/Trial and Upgrade`,decorators:[(e,t)=>(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(e,{}),t.parameters.showWatermark!==!1&&(0,g.jsx)(`div`,{className:`trial-upgrade__watermark`,"aria-hidden":`true`,children:`Visual Not Approved`})]})],parameters:{layout:`fullscreen`,docs:{description:{component:`V1 reuses the CRM Screens Homepage with a rocket entry point before top-band search. This visual entry point does not initiate a purchase or change a subscription.`}}},play:void 0},S=[{id:`stacked`,name:`Upgrade-first stack`,description:`An upgrade-first headline with a quiet edition caption below.`,action:`UPGRADE ↗`},{id:`inline`,name:`Accent rail`,description:`A slim blue rail groups the edition with an underlined upgrade action.`,action:`Upgrade`},{id:`directional`,name:`Arrow-led invitation`,description:`A prominent arrow leads into an upgrade link beside the edition.`,action:`Upgrade`},{id:`small-button`,name:`Small upgrade button`,description:`A compact blue outlined button emphasizes Upgrade beside the trial status.`,action:`Upgrade`},{id:`outline-arrow`,name:`Outline with trailing arrow`,description:`The fourth treatment with a directional arrow inside the Upgrade action.`,action:`Upgrade`,outlined:!0,trailingArrow:!0},{id:`outline-pill`,name:`Rounded outline`,description:`The same small outlined action with pill-shaped corners.`,action:`Upgrade`,outlined:!0},{id:`outline-tint`,name:`Soft-tinted outline`,description:`A quiet blue tint adds emphasis within the small outlined action.`,action:`Upgrade`,outlined:!0},{id:`outline-leading`,name:`Outline with leading arrow`,description:`A leading upward arrow emphasizes the upgrade action without changing the trial status.`,action:`Upgrade`,outlined:!0,leadingArrow:!0}],C={parameters:{showWatermark:!1,docs:{description:{story:`V2 shows the inline trial label and underlined upgrade action without a blue rail in the complete CRM homepage. Upgrade and onboarding are visual entry points only; search remains functional.`}}},render:()=>(0,g.jsx)(u,{showBanner:!1,topBandUserStatusIcon:b,topBandBeforeSearch:h({...S[1],id:`inline-no-rail`})}),play:async({canvasElement:e})=>{let t=y(e);await _(t.getByRole(`heading`,{name:`Welcome Particia Boyle`})).toBeVisible(),await _(t.getByRole(`region`,{name:`My open activities`})).toHaveTextContent(`CA Lead Follow up`),await _(t.queryByRole(`button`,{name:`Close banner`})).not.toBeInTheDocument(),await _(t.getByText(`Enterprise - Trial`)).toBeVisible(),await _(t.getByRole(`img`,{name:`Trial account attention`})).toBeVisible();let n=t.getByRole(`button`,{name:`Upgrade subscription`});await _(n).toHaveAttribute(`data-variant`,`link-primary`),await _(n.closest(`[data-treatment]`)).toHaveAttribute(`data-treatment`,`inline-no-rail`),await _(t.getByText(`Enterprise - Trial`).parentElement).toHaveStyle({borderInlineStartWidth:`0px`}),await _(n).toHaveStyle({textDecorationLine:`underline`});let r=t.getByRole(`button`,{name:`CRM Onboarding`}),i=t.getByRole(`button`,{name:`Open search`});await _(!!(n.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await _(!!(r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await v.click(i),await _(y(document.body).getByPlaceholderText(`Press # for specific search`)).toBeVisible(),await v.keyboard(`{Escape}`),await _(y(document.body).queryByPlaceholderText(`Press # for specific search`)).not.toBeInTheDocument(),await _(r).toBeVisible()}},w={parameters:{docs:{description:{story:`Top-band-only comparisons. Upgrade and onboarding are visual entry points, not connected subscription flows. Search remains functional in each example.`}}},render:()=>(0,g.jsxs)(`main`,{className:`trial-upgrade__gallery`,"aria-label":`Trial and upgrade topband variations`,children:[(0,g.jsxs)(`header`,{children:[(0,g.jsx)(`h1`,{children:`Trial and Upgrade`}),(0,g.jsx)(`p`,{children:`Topband variations · Enterprise - Trial`})]}),S.map((e,t)=>{let{id:n,name:r}=e;return(0,g.jsxs)(`section`,{className:`trial-upgrade__example`,"aria-labelledby":`trial-topband-${n}`,children:[(0,g.jsx)(`header`,{className:`trial-upgrade__example-heading`,children:(0,g.jsxs)(`h2`,{id:`trial-topband-${n}`,children:[t+1,`. `,r]})}),(0,g.jsx)(`div`,{className:`trial-upgrade__preview`,role:`region`,"aria-label":`${r} topband`,tabIndex:0,children:(0,g.jsx)(l,{moduleLabel:`Home`,showTerritory:!1,userStatusIcon:b,beforeSearch:h(e)})})]},n)})]}),play:async({canvasElement:e})=>{let t=y(e);await _(t.getAllByRole(`region`,{name:/topband$/})).toHaveLength(8);for(let e of S){let{id:n,name:r}=e,i=y(t.getByRole(`region`,{name:`${r} topband`}));await _(i.getByText(`Enterprise - Trial`)).toBeVisible(),await _(i.getByRole(`img`,{name:`Trial account attention`})).toBeVisible();let a=i.getByRole(`button`,{name:`Upgrade subscription`});await _(a).toBeVisible(),n===`small-button`||`outlined`in e&&e.outlined?(await _(a).toHaveAttribute(`data-variant`,`outline-green`),await _(a).toHaveAttribute(`data-size`,`sm`),await _(a).not.toHaveClass(`trial-upgrade__text-action`)):(await _(a).toHaveAttribute(`data-variant`,`link-primary`),await _(a).toHaveClass(`trial-upgrade__text-action`),await _(a).toHaveStyle({backgroundColor:`rgba(0, 0, 0, 0)`,borderStyle:`none`}));let o=i.getByRole(`button`,{name:`CRM Onboarding`}),s=i.getByRole(`button`,{name:`Open search`});await _(!!(o.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await v.click(s),await _(y(document.body).getByPlaceholderText(`Press # for specific search`)).toBeVisible(),await v.keyboard(`{Escape}`),await _(y(document.body).queryByPlaceholderText(`Press # for specific search`)).not.toBeInTheDocument()}await _(t.queryByRole(`heading`,{name:`Welcome Particia Boyle`})).not.toBeInTheDocument()}},T={render:()=>(0,g.jsx)(u,{showBanner:!1,topBandUserStatusIcon:b,topBandBeforeSearch:(0,g.jsxs)(`div`,{className:`trial-upgrade__topband`,"data-treatment":`outline-pill`,children:[(0,g.jsxs)(`div`,{className:`trial-upgrade__subscription`,children:[(0,g.jsx)(`span`,{className:`trial-upgrade__edition`,children:`Enterprise - Trial`}),(0,g.jsx)(r,{variant:`outline-green`,size:`sm`,className:`trial-upgrade__outline-action`,"aria-label":`Upgrade subscription`,children:`Upgrade`})]}),(0,g.jsx)(`span`,{className:`trial-upgrade__divider`,"aria-hidden":`true`}),(0,g.jsx)(a,{content:`CRM Onboarding`,placement:`top`,followCursor:!0,children:(0,g.jsx)(r,{variant:`ghost-blue`,size:`md`,className:`trial-upgrade__entry`,"aria-label":`CRM Onboarding`,children:(0,g.jsx)(s,{name:`CrmOnboarding`})})})]})}),play:async({canvasElement:e})=>{let t=y(e);await _(t.getByRole(`heading`,{name:`Welcome Particia Boyle`})).toBeVisible(),await _(t.getByRole(`region`,{name:`My open activities`})).toHaveTextContent(`CA Lead Follow up`),await _(t.queryByRole(`button`,{name:`Close banner`})).not.toBeInTheDocument();let n=t.getByRole(`button`,{name:`CRM Onboarding`});await _(n).toBeVisible(),await _(t.getByRole(`img`,{name:`Trial account attention`})).toBeVisible(),await _(t.getByText(`Enterprise - Trial`)).toBeVisible();let r=t.getByRole(`button`,{name:`Upgrade subscription`});await _(r).toHaveTextContent(`Upgrade`),await _(r).toHaveAttribute(`data-variant`,`outline-green`),await _(r).toHaveAttribute(`data-size`,`sm`),await _(r.closest(`[data-treatment]`)).toHaveAttribute(`data-treatment`,`outline-pill`),await _(r).toBeVisible(),await _(!!(r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0);let i=t.getByRole(`button`,{name:`Open search`});await _(!!(r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await _(!!(n.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await v.click(i),await _(y(document.body).getByPlaceholderText(`Press # for specific search`)).toBeVisible(),await v.keyboard(`{Escape}`),await _(n).toBeVisible()}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    showWatermark: false,
    docs: {
      description: {
        story: 'V2 shows the inline trial label and underlined upgrade action without a blue rail in the complete CRM homepage. Upgrade and onboarding are visual entry points only; search remains functional.'
      }
    }
  },
  render: () => <TlsBanner showBanner={false} topBandUserStatusIcon={profileStatus} topBandBeforeSearch={renderTopbandTreatment({
    ...topbandVariants[1],
    id: 'inline-no-rail'
  })} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Welcome Particia Boyle'
    })).toBeVisible();
    await expect(canvas.getByRole('region', {
      name: 'My open activities'
    })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.queryByRole('button', {
      name: 'Close banner'
    })).not.toBeInTheDocument();
    await expect(canvas.getByText('Enterprise - Trial')).toBeVisible();
    await expect(canvas.getByRole('img', {
      name: 'Trial account attention'
    })).toBeVisible();
    const upgrade = canvas.getByRole('button', {
      name: 'Upgrade subscription'
    });
    await expect(upgrade).toHaveAttribute('data-variant', 'link-primary');
    await expect(upgrade.closest('[data-treatment]')).toHaveAttribute('data-treatment', 'inline-no-rail');
    await expect(canvas.getByText('Enterprise - Trial').parentElement).toHaveStyle({
      borderInlineStartWidth: '0px'
    });
    await expect(upgrade).toHaveStyle({
      textDecorationLine: 'underline'
    });
    const onboarding = canvas.getByRole('button', {
      name: 'CRM Onboarding'
    });
    const search = canvas.getByRole('button', {
      name: 'Open search'
    });
    await expect(Boolean(upgrade.compareDocumentPosition(onboarding) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await expect(Boolean(onboarding.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await userEvent.click(search);
    await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(within(document.body).queryByPlaceholderText('Press # for specific search')).not.toBeInTheDocument();
    await expect(onboarding).toBeVisible();
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'Top-band-only comparisons. Upgrade and onboarding are visual entry points, not connected subscription flows. Search remains functional in each example.'
      }
    }
  },
  render: () => <main className="trial-upgrade__gallery" aria-label="Trial and upgrade topband variations">
      <header>
        <h1>Trial and Upgrade</h1>
        <p>Topband variations · Enterprise - Trial</p>
      </header>
      {topbandVariants.map((treatment, index) => {
      const {
        id,
        name
      } = treatment;
      return <section key={id} className="trial-upgrade__example" aria-labelledby={\`trial-topband-\${id}\`}>
          <header className="trial-upgrade__example-heading">
            <h2 id={\`trial-topband-\${id}\`}>{index + 1}. {name}</h2>
          </header>
          <div className="trial-upgrade__preview" role="region" aria-label={\`\${name} topband\`} tabIndex={0}>
            <NextGenTopBand moduleLabel="Home" showTerritory={false} userStatusIcon={profileStatus} beforeSearch={renderTopbandTreatment(treatment)} />
          </div>
        </section>;
    })}
    </main>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('region', {
      name: /topband$/
    })).toHaveLength(8);
    for (const treatment of topbandVariants) {
      const {
        id,
        name
      } = treatment;
      const preview = within(canvas.getByRole('region', {
        name: \`\${name} topband\`
      }));
      await expect(preview.getByText('Enterprise - Trial')).toBeVisible();
      await expect(preview.getByRole('img', {
        name: 'Trial account attention'
      })).toBeVisible();
      const upgrade = preview.getByRole('button', {
        name: 'Upgrade subscription'
      });
      await expect(upgrade).toBeVisible();
      if (id === 'small-button' || 'outlined' in treatment && treatment.outlined) {
        await expect(upgrade).toHaveAttribute('data-variant', 'outline-green');
        await expect(upgrade).toHaveAttribute('data-size', 'sm');
        await expect(upgrade).not.toHaveClass('trial-upgrade__text-action');
      } else {
        await expect(upgrade).toHaveAttribute('data-variant', 'link-primary');
        await expect(upgrade).toHaveClass('trial-upgrade__text-action');
        await expect(upgrade).toHaveStyle({
          backgroundColor: 'rgba(0, 0, 0, 0)',
          borderStyle: 'none'
        });
      }
      const onboarding = preview.getByRole('button', {
        name: 'CRM Onboarding'
      });
      const search = preview.getByRole('button', {
        name: 'Open search'
      });
      await expect(Boolean(onboarding.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
      await userEvent.click(search);
      await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
      await userEvent.keyboard('{Escape}');
      await expect(within(document.body).queryByPlaceholderText('Press # for specific search')).not.toBeInTheDocument();
    }
    await expect(canvas.queryByRole('heading', {
      name: 'Welcome Particia Boyle'
    })).not.toBeInTheDocument();
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <TlsBanner showBanner={false} topBandUserStatusIcon={profileStatus} topBandBeforeSearch={<div className="trial-upgrade__topband" data-treatment="outline-pill">
      <div className="trial-upgrade__subscription">
        <span className="trial-upgrade__edition">Enterprise - Trial</span>
        <Button variant="outline-green" size="sm" className="trial-upgrade__outline-action" aria-label="Upgrade subscription">Upgrade</Button>
      </div>
      <span className="trial-upgrade__divider" aria-hidden="true" />
      <Tooltip content="CRM Onboarding" placement="top" followCursor>
        <Button variant="ghost-blue" size="md" className="trial-upgrade__entry" aria-label="CRM Onboarding">
          <Icon name="CrmOnboarding" />
        </Button>
      </Tooltip>
    </div>} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Welcome Particia Boyle'
    })).toBeVisible();
    await expect(canvas.getByRole('region', {
      name: 'My open activities'
    })).toHaveTextContent('CA Lead Follow up');
    await expect(canvas.queryByRole('button', {
      name: 'Close banner'
    })).not.toBeInTheDocument();
    const entry = canvas.getByRole('button', {
      name: 'CRM Onboarding'
    });
    await expect(entry).toBeVisible();
    await expect(canvas.getByRole('img', {
      name: 'Trial account attention'
    })).toBeVisible();
    await expect(canvas.getByText('Enterprise - Trial')).toBeVisible();
    const upgrade = canvas.getByRole('button', {
      name: 'Upgrade subscription'
    });
    await expect(upgrade).toHaveTextContent('Upgrade');
    await expect(upgrade).toHaveAttribute('data-variant', 'outline-green');
    await expect(upgrade).toHaveAttribute('data-size', 'sm');
    await expect(upgrade.closest('[data-treatment]')).toHaveAttribute('data-treatment', 'outline-pill');
    await expect(upgrade).toBeVisible();
    await expect(Boolean(upgrade.compareDocumentPosition(entry) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    const search = canvas.getByRole('button', {
      name: 'Open search'
    });
    await expect(Boolean(upgrade.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await expect(Boolean(entry.compareDocumentPosition(search) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    await userEvent.click(search);
    await expect(within(document.body).getByPlaceholderText('Press # for specific search')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(entry).toBeVisible();
  }
}`,...T.parameters?.docs?.source}}},C.play=void 0,w.play=void 0,T.play=void 0,E=[`V2`,`TopbandVariations`,`V1`]}))();export{w as TopbandVariations,T as V1,C as V2,E as __namedExportsOrder,x as default};