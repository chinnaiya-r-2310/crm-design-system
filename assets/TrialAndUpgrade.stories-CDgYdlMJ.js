import{i as e}from"./preload-helper-BTXe9M7S.js";import{t}from"./jsx-runtime-D-I7Lrue.js";import{r as n,t as r}from"./Button-B6cu0kZa.js";import{n as i,t as a}from"./Tooltip-qRGFBdDF.js";import{n as o,t as s}from"./Icon-BrGQOVxs.js";import{n as c,t as l}from"./NextGenTopBand-C_3TIVYc.js";import{TlsBanner as u,t as d}from"./TlsBanner.stories-BagYZamP.js";var f=e((()=>{})),p,m,h,g,_,v,y,b,x;e((()=>{d(),c(),n(),o(),i(),f(),p=t(),{expect:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Work Items/Trial and Upgrade`,decorators:[e=>(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(e,{}),(0,p.jsx)(`div`,{className:`trial-upgrade__watermark`,"aria-hidden":`true`,children:`Visual Not Approved`})]})],parameters:{layout:`fullscreen`,docs:{description:{component:`V1 reuses the CRM Screens Homepage with a rocket entry point before top-band search. This visual entry point does not initiate a purchase or change a subscription.`}}},play:void 0},v=[{id:`stacked`,name:`Upgrade-first stack`,description:`An upgrade-first headline with a quiet edition caption below.`,action:`UPGRADE ↗`},{id:`inline`,name:`Accent rail`,description:`A slim blue rail groups the edition with an underlined upgrade action.`,action:`Upgrade`},{id:`directional`,name:`Arrow-led invitation`,description:`A prominent arrow leads into an upgrade link beside the edition.`,action:`Upgrade`},{id:`small-button`,name:`Small upgrade button`,description:`A compact blue outlined button emphasizes Upgrade beside the trial status.`,action:`Upgrade`},{id:`outline-arrow`,name:`Outline with trailing arrow`,description:`The fourth treatment with a directional arrow inside the Upgrade action.`,action:`Upgrade`,outlined:!0,trailingArrow:!0},{id:`outline-pill`,name:`Rounded outline`,description:`The same small outlined action with pill-shaped corners.`,action:`Upgrade`,outlined:!0},{id:`outline-tint`,name:`Soft-tinted outline`,description:`A quiet blue tint adds emphasis within the small outlined action.`,action:`Upgrade`,outlined:!0},{id:`outline-leading`,name:`Outline with leading arrow`,description:`A leading upward arrow emphasizes the upgrade action without changing the trial status.`,action:`Upgrade`,outlined:!0,leadingArrow:!0}],y={parameters:{docs:{description:{story:`Top-band-only comparisons. Upgrade and onboarding are visual entry points, not connected subscription flows. Search remains functional in each example.`}}},render:()=>(0,p.jsxs)(`main`,{className:`trial-upgrade__gallery`,"aria-label":`Trial and upgrade topband variations`,children:[(0,p.jsxs)(`header`,{children:[(0,p.jsx)(`h1`,{children:`Trial and Upgrade`}),(0,p.jsx)(`p`,{children:`Topband variations · Enterprise - Trial`})]}),v.map((e,t)=>{let{id:n,name:i,action:o}=e,c=n===`small-button`||`outlined`in e&&e.outlined;return(0,p.jsxs)(`section`,{className:`trial-upgrade__example`,"aria-labelledby":`trial-topband-${n}`,children:[(0,p.jsx)(`header`,{className:`trial-upgrade__example-heading`,children:(0,p.jsxs)(`h2`,{id:`trial-topband-${n}`,children:[t+1,`. `,i]})}),(0,p.jsx)(`div`,{className:`trial-upgrade__preview`,role:`region`,"aria-label":`${i} topband`,tabIndex:0,children:(0,p.jsx)(l,{moduleLabel:`Home`,showTerritory:!1,beforeSearch:(0,p.jsxs)(`div`,{className:`trial-upgrade__topband`,"data-treatment":n,children:[(0,p.jsxs)(`div`,{className:`trial-upgrade__subscription`,children:[(0,p.jsx)(`span`,{className:`trial-upgrade__edition`,children:`Enterprise - Trial`}),(0,p.jsxs)(r,{variant:c?`outline-blue`:`link-primary`,size:c?`sm`:`md`,className:c?`trial-upgrade__outline-action`:`trial-upgrade__text-action`,"aria-label":`Upgrade subscription`,children:[n===`directional`&&(0,p.jsx)(`span`,{className:`trial-upgrade__action-arrow`,"aria-hidden":`true`,children:`↗`}),`leadingArrow`in e&&(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`↑ `}),o,`trailingArrow`in e&&(0,p.jsx)(`span`,{"aria-hidden":`true`,children:` ↗`})]})]}),(0,p.jsx)(`span`,{className:`trial-upgrade__divider`,"aria-hidden":`true`}),(0,p.jsx)(a,{content:`CRM Onboarding`,placement:`top`,followCursor:!0,children:(0,p.jsx)(r,{variant:`ghost-blue`,size:`md`,className:`trial-upgrade__entry`,"aria-label":`CRM Onboarding`,children:(0,p.jsx)(s,{name:`CrmRocketFlow`})})})]})})})]},n)})]}),play:async({canvasElement:e})=>{let t=g(e);await m(t.getAllByRole(`region`,{name:/topband$/})).toHaveLength(8);for(let e of v){let{id:n,name:r}=e,i=g(t.getByRole(`region`,{name:`${r} topband`}));await m(i.getByText(`Enterprise - Trial`)).toBeVisible();let a=i.getByRole(`button`,{name:`Upgrade subscription`});await m(a).toBeVisible(),n===`small-button`||`outlined`in e&&e.outlined?(await m(a).toHaveAttribute(`data-variant`,`outline-blue`),await m(a).toHaveAttribute(`data-size`,`sm`),await m(a).not.toHaveClass(`trial-upgrade__text-action`)):(await m(a).toHaveAttribute(`data-variant`,`link-primary`),await m(a).toHaveClass(`trial-upgrade__text-action`),await m(a).toHaveStyle({backgroundColor:`rgba(0, 0, 0, 0)`,borderStyle:`none`}));let o=i.getByRole(`button`,{name:`CRM Onboarding`}),s=i.getByRole(`button`,{name:`Open search`});await m(!!(o.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await h.click(s),await m(g(document.body).getByPlaceholderText(`Press # for specific search`)).toBeVisible(),await h.keyboard(`{Escape}`),await m(g(document.body).queryByPlaceholderText(`Press # for specific search`)).not.toBeInTheDocument()}await m(t.queryByRole(`heading`,{name:`Welcome Particia Boyle`})).not.toBeInTheDocument()}},b={render:()=>(0,p.jsx)(u,{showBanner:!1,topBandBeforeSearch:(0,p.jsxs)(`div`,{className:`trial-upgrade__topband`,"data-treatment":`outline-pill`,children:[(0,p.jsxs)(`div`,{className:`trial-upgrade__subscription`,children:[(0,p.jsx)(`span`,{className:`trial-upgrade__edition`,children:`Enterprise - Trial`}),(0,p.jsx)(r,{variant:`outline-blue`,size:`sm`,className:`trial-upgrade__outline-action`,"aria-label":`Upgrade subscription`,children:`Upgrade`})]}),(0,p.jsx)(`span`,{className:`trial-upgrade__divider`,"aria-hidden":`true`}),(0,p.jsx)(a,{content:`CRM Onboarding`,placement:`top`,followCursor:!0,children:(0,p.jsx)(r,{variant:`ghost-blue`,size:`md`,className:`trial-upgrade__entry`,"aria-label":`CRM Onboarding`,children:(0,p.jsx)(s,{name:`CrmRocketFlow`})})})]})}),play:async({canvasElement:e})=>{let t=g(e);await m(t.getByRole(`heading`,{name:`Welcome Particia Boyle`})).toBeVisible(),await m(t.getByRole(`region`,{name:`My open activities`})).toHaveTextContent(`CA Lead Follow up`),await m(t.queryByRole(`button`,{name:`Close banner`})).not.toBeInTheDocument();let n=t.getByRole(`button`,{name:`CRM Onboarding`});await m(n).toBeVisible(),await m(t.getByText(`Enterprise - Trial`)).toBeVisible();let r=t.getByRole(`button`,{name:`Upgrade subscription`});await m(r).toHaveTextContent(`Upgrade`),await m(r).toHaveAttribute(`data-variant`,`outline-blue`),await m(r).toHaveAttribute(`data-size`,`sm`),await m(r.closest(`[data-treatment]`)).toHaveAttribute(`data-treatment`,`outline-pill`),await m(r).toBeVisible(),await m(!!(r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0);let i=t.getByRole(`button`,{name:`Open search`});await m(!!(r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await m(!!(n.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0),await h.click(i),await m(g(document.body).getByPlaceholderText(`Press # for specific search`)).toBeVisible(),await h.keyboard(`{Escape}`),await m(n).toBeVisible()}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
        name,
        action
      } = treatment;
      const outlined = id === 'small-button' || 'outlined' in treatment && treatment.outlined;
      return <section key={id} className="trial-upgrade__example" aria-labelledby={\`trial-topband-\${id}\`}>
          <header className="trial-upgrade__example-heading">
            <h2 id={\`trial-topband-\${id}\`}>{index + 1}. {name}</h2>
          </header>
          <div className="trial-upgrade__preview" role="region" aria-label={\`\${name} topband\`} tabIndex={0}>
            <NextGenTopBand moduleLabel="Home" showTerritory={false} beforeSearch={<div className="trial-upgrade__topband" data-treatment={id}>
                <div className="trial-upgrade__subscription">
                  <span className="trial-upgrade__edition">Enterprise - Trial</span>
                  <Button variant={outlined ? 'outline-blue' : 'link-primary'} size={outlined ? 'sm' : 'md'} className={outlined ? 'trial-upgrade__outline-action' : 'trial-upgrade__text-action'} aria-label="Upgrade subscription">
                    {id === 'directional' && <span className="trial-upgrade__action-arrow" aria-hidden="true">↗</span>}
                    {'leadingArrow' in treatment && <span aria-hidden="true">↑ </span>}
                    {action}
                    {'trailingArrow' in treatment && <span aria-hidden="true"> ↗</span>}
                  </Button>
                </div>
                <span className="trial-upgrade__divider" aria-hidden="true" />
                <Tooltip content="CRM Onboarding" placement="top" followCursor>
                  <Button variant="ghost-blue" size="md" className="trial-upgrade__entry" aria-label="CRM Onboarding">
                    <Icon name="CrmRocketFlow" />
                  </Button>
                </Tooltip>
              </div>} />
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
      const upgrade = preview.getByRole('button', {
        name: 'Upgrade subscription'
      });
      await expect(upgrade).toBeVisible();
      if (id === 'small-button' || 'outlined' in treatment && treatment.outlined) {
        await expect(upgrade).toHaveAttribute('data-variant', 'outline-blue');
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <TlsBanner showBanner={false} topBandBeforeSearch={<div className="trial-upgrade__topband" data-treatment="outline-pill">
      <div className="trial-upgrade__subscription">
        <span className="trial-upgrade__edition">Enterprise - Trial</span>
        <Button variant="outline-blue" size="sm" className="trial-upgrade__outline-action" aria-label="Upgrade subscription">Upgrade</Button>
      </div>
      <span className="trial-upgrade__divider" aria-hidden="true" />
      <Tooltip content="CRM Onboarding" placement="top" followCursor>
        <Button variant="ghost-blue" size="md" className="trial-upgrade__entry" aria-label="CRM Onboarding">
          <Icon name="CrmRocketFlow" />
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
    await expect(canvas.getByText('Enterprise - Trial')).toBeVisible();
    const upgrade = canvas.getByRole('button', {
      name: 'Upgrade subscription'
    });
    await expect(upgrade).toHaveTextContent('Upgrade');
    await expect(upgrade).toHaveAttribute('data-variant', 'outline-blue');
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
}`,...b.parameters?.docs?.source}}},y.play=void 0,b.play=void 0,x=[`TopbandVariations`,`V1`]}))();export{y as TopbandVariations,b as V1,x as __namedExportsOrder,_ as default};