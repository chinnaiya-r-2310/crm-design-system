import{i as e}from"./preload-helper-BTXe9M7S.js";import{t}from"./jsx-runtime-D-I7Lrue.js";import{TlsBanner as n,t as r}from"./TlsBanner.stories-E5NYDKX3.js";import{r as i,t as a}from"./CrmScreens.page-BfK2NmwK.js";import{n as o,t as s}from"./CrmScreens.layoutEditor-Dm9I4kKg.js";var c,l,u,d,f,p,m,h;e((()=>{c=t(),r(),i(),o(),{expect:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Design System/Patterns/CRM Screens`,parameters:{layout:`fullscreen`,docs:{description:{component:`CRM record screens built from existing components. The Detail Page variant shows a record header with actions, a related list, and related-record cards. The Layout Editor variant shows Setup › Modules › Leads › Layouts › Standard with the field palette and Create / Quick Create / Detail View canvases. The Homepage variant reuses the TLS Banner work item’s homepage content without the banner.`}}},play:void 0},f={name:`Homepage`,render:()=>(0,c.jsx)(n,{showBanner:!1}),play:async({canvasElement:e})=>{let t=u(e);await l(t.getByRole(`heading`,{name:`Welcome Particia Boyle`})).toBeVisible(),await l(t.getByRole(`region`,{name:`My open activities`})).toHaveTextContent(`CA Lead Follow up`),await l(t.getByRole(`region`,{name:`My next 7 days and overdue tasks`})).toHaveTextContent(`Product Demo`),await l(t.getByRole(`region`,{name:`My meetings today`})).toHaveTextContent(`No Meetings found.`),await l(t.getByRole(`region`,{name:`My today's appointments`})).toHaveTextContent(`No Appointments found.`),await l(t.queryByRole(`button`,{name:`Close banner`})).not.toBeInTheDocument(),await l(t.queryByText(/Zoho CRM is ending support/)).not.toBeInTheDocument()}},p={name:`Detail Page`,render:()=>(0,c.jsx)(a,{})},m={name:`Layout Editor`,args:{initialView:`create`},argTypes:{initialView:{control:`inline-radio`,options:[`create`,`quickCreate`,`detailView`],description:`Canvas tab shown first.`}},render:e=>(0,c.jsx)(s,{...e})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Homepage',
  render: () => <TlsBanner showBanner={false} />,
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
    await expect(canvas.getByRole('region', {
      name: 'My next 7 days and overdue tasks'
    })).toHaveTextContent('Product Demo');
    await expect(canvas.getByRole('region', {
      name: 'My meetings today'
    })).toHaveTextContent('No Meetings found.');
    await expect(canvas.getByRole('region', {
      name: "My today's appointments"
    })).toHaveTextContent('No Appointments found.');
    await expect(canvas.queryByRole('button', {
      name: 'Close banner'
    })).not.toBeInTheDocument();
    await expect(canvas.queryByText(/Zoho CRM is ending support/)).not.toBeInTheDocument();
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Detail Page',
  render: () => <DetailPage />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Layout Editor',
  args: {
    initialView: 'create'
  },
  argTypes: {
    initialView: {
      control: 'inline-radio',
      options: ['create', 'quickCreate', 'detailView'],
      description: 'Canvas tab shown first.'
    }
  },
  render: args => <LayoutEditorPage {...args} />
}`,...m.parameters?.docs?.source}}},f.play=void 0,p.play=void 0,m.play=void 0,h=[`HomepageVariant`,`DetailPageVariant`,`LayoutEditorVariant`]}))();export{p as DetailPageVariant,f as HomepageVariant,m as LayoutEditorVariant,h as __namedExportsOrder,d as default};