import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-ButuxMkH.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./Tooltip-DwHHOdFp.js";import{n as o,t as s}from"./Switch-_FSE63Vo.js";import{n as c,t as l}from"./Table-CVEriEz3.js";function u({name:e,date:t,time:n}){let r=_[e]??`/images/avatars/user_01.jpg`;return(0,m.jsx)(a,{content:`${e}  ${t} ${n}`,variant:`white`,placement:`top`,children:(0,m.jsxs)(`div`,{className:`table-avatar-date-cell`,children:[(0,m.jsx)(`img`,{src:r,alt:``,"aria-hidden":`true`}),(0,m.jsx)(`span`,{children:t})]})})}function d(e){return[{key:`fieldLabel`,label:`Field Label`,width:160},{key:`fieldName`,label:`Field Name`,width:160},{key:`dataType`,label:`Data Type`,width:130,filterable:!0,filterOptions:[`Single Line`,`Email`,`Phone`,`Picklist`,`Currency`,`Number`,`Multi Line`,`Date/Time`,`Lookup`,`Percentage`]},{key:`mandatory`,label:`Mandatory`,width:100,render:e=>e?`Yes`:`No`},{key:`createdInfo`,label:`Created By`,width:170,render:e=>(0,m.jsx)(u,{name:e.name,date:e.date,time:e.time})},{key:`modifiedInfo`,label:`Modified By`,width:170,render:e=>(0,m.jsx)(u,{name:e.name,date:e.date,time:e.time})},{key:`active`,label:`Status`,width:90,render:(t,n)=>(0,m.jsx)(s,{checked:t,onChange:t=>e(n.id,t.target.checked)})}]}function f({initialRows:e,selectable:t,striped:n}){let[r,i]=(0,p.useState)(e),[a,o]=(0,p.useState)([]);return(0,m.jsx)(`div`,{style:{padding:24,minHeight:`100vh`},children:(0,m.jsx)(l,{columns:d((e,t)=>{i(n=>n.map(n=>n.id===e?{...n,active:t}:n))}),rows:r,selectable:t,selectedIds:a,onSelectionChange:o,onRowAction:e=>alert(`Actions for: ${e.fieldLabel}`),striped:n,width:1200,maxHeight:480})})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{p=t(n(),1),c(),o(),i(),m=r(),{expect:h}=__STORYBOOK_MODULE_TEST__,g={title:`Design System/Components/Table`,component:l,parameters:{layout:`padded`,docs:{description:{component:`Setup table with resizable columns, filter dropdowns on selected columns, avatar cells for user columns, and row selection. Figma: Chinnaiya-Style-Sheet node 93640-149179.`}}},argTypes:{columns:{control:!1},rows:{control:!1},selectedIds:{control:!1},onSelectionChange:{control:!1},onRowAction:{control:!1},selectable:{control:`boolean`},striped:{control:`boolean`},emptyMessage:{control:`text`}},play:void 0},_={Admin:`/images/avatars/user_01.jpg`,"Chinnaiya R":`/images/avatars/user_02.jpg`,"Saravanan S":`/images/avatars/user_03.jpg`,System:`/images/avatars/user_04.jpg`},v=[{id:`1`,fieldLabel:`First Name`,fieldName:`First_Name`,dataType:`Single Line`,mandatory:!0,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:14 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:30 AM`},active:!0},{id:`2`,fieldLabel:`Last Name`,fieldName:`Last_Name`,dataType:`Single Line`,mandatory:!0,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:15 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:31 AM`},active:!0},{id:`3`,fieldLabel:`Company`,fieldName:`Company`,dataType:`Single Line`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:16 AM`},modifiedInfo:{name:`Chinnaiya R`,date:`8 Mar 2025`,time:`02:45 PM`},active:!0},{id:`4`,fieldLabel:`Email`,fieldName:`Email`,dataType:`Email`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:18 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:32 AM`},active:!0},{id:`5`,fieldLabel:`Phone`,fieldName:`Phone`,dataType:`Phone`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:20 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:33 AM`},active:!0},{id:`6`,fieldLabel:`Lead Source`,fieldName:`Lead_Source`,dataType:`Picklist`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:22 AM`},modifiedInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:22 AM`},active:!0},{id:`7`,fieldLabel:`Annual Revenue`,fieldName:`Annual_Revenue`,dataType:`Currency`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:25 AM`},modifiedInfo:{name:`Saravanan S`,date:`11 Feb 2025`,time:`10:05 AM`},active:!0},{id:`8`,fieldLabel:`No. of Employees`,fieldName:`No_of_Employees`,dataType:`Number`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:27 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:34 AM`},active:!1},{id:`9`,fieldLabel:`Lead Status`,fieldName:`Lead_Status`,dataType:`Picklist`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:30 AM`},modifiedInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:30 AM`},active:!0},{id:`10`,fieldLabel:`Description`,fieldName:`Description`,dataType:`Multi Line`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:32 AM`},modifiedInfo:{name:`Chinnaiya R`,date:`19 Jun 2025`,time:`04:15 PM`},active:!0},{id:`11`,fieldLabel:`Rating`,fieldName:`Rating`,dataType:`Picklist`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:35 AM`},modifiedInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:35 AM`},active:!1},{id:`12`,fieldLabel:`Commission Rate`,fieldName:`Commission_Rate`,dataType:`Percentage`,mandatory:!1,createdInfo:{name:`Admin`,date:`15 Jun 2023`,time:`10:00 AM`},modifiedInfo:{name:`Admin`,date:`15 Jun 2023`,time:`10:00 AM`},active:!0},{id:`13`,fieldLabel:`Lead Owner`,fieldName:`Lead_Owner`,dataType:`Lookup`,mandatory:!0,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:40 AM`},modifiedInfo:{name:`Admin`,date:`14 Jan 2025`,time:`11:35 AM`},active:!0},{id:`14`,fieldLabel:`Created Date`,fieldName:`Created_Date`,dataType:`Date/Time`,mandatory:!1,createdInfo:{name:`System`,date:`22 Apr 2022`,time:`09:00 AM`},modifiedInfo:{name:`System`,date:`22 Apr 2022`,time:`09:00 AM`},active:!0},{id:`15`,fieldLabel:`Campaign Source`,fieldName:`Campaign_Source`,dataType:`Lookup`,mandatory:!1,createdInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:45 AM`},modifiedInfo:{name:`Admin`,date:`22 Apr 2022`,time:`09:45 AM`},active:!1}],y={name:`Default`,parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(f,{initialRows:v,selectable:!0})},b={name:`Striped`,parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(f,{initialRows:v,selectable:!0,striped:!0})},x={name:`Non-selectable`,parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(f,{initialRows:v})},S={name:`Empty State`,parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(`div`,{style:{padding:24},children:(0,m.jsx)(l,{columns:d(()=>{}),rows:[],selectable:!0,onRowAction:()=>{},emptyMessage:`No fields found. Add a field to get started.`,width:1200})})},C=[{key:`month`,label:`Month & Year`,merge:!0,width:130},{key:`module`,label:`Parent Module`,merge:!0,width:130},{key:`owner`,label:`Owner`,merge:!0,width:120},{key:`lookup`,label:`Lookup Field`,width:120},{key:`report1`,label:`Report 1 (Monthly Sales Pipeline)`,width:200},{key:`report2`,label:`Report 2 (Sales Pipeline by Region)`,width:200},{key:`report3`,label:`Report 3 (Won Deals This Quarter)`,width:200}],w=[{id:1,month:`Jan 2026`,module:`Deal`,owner:`Selvam`,lookup:`Deal 1`,report1:`Acme Corp renewal`,report2:`Globex upsell`,report3:`Initech expansion`},{id:2,month:``,module:``,owner:``,lookup:``,report1:`Count 2`,report2:`Count 1`,report3:`Count 1`},{id:3,month:`Feb 2026`,module:`Deal`,owner:`Maya`,lookup:`Deal 2`,report1:`-`,report2:`Umbrella renewal`,report3:`Hooli deal`},{id:4,month:``,module:``,owner:``,lookup:``,report1:`Count 0`,report2:`Count 1`,report3:`Count 1`},{id:5,month:`Mar 2026`,module:`Deal`,owner:`Priya`,lookup:`Deal 3`,report1:`Nova Labs demo`,report2:`-`,report3:`Vertex pilot`},{id:6,month:``,module:``,owner:``,lookup:``,report1:`Count 1`,report2:`Count 0`,report3:`Count 1`}],T={name:`Report Table`,parameters:{controls:{disable:!0}},render:()=>(0,m.jsx)(l,{variant:`report`,columns:C,rows:w,width:1100}),play:async({canvasElement:e})=>{for(let t of e.querySelectorAll(`thead th`))await h(t).toHaveStyle({borderBottomWidth:`2px`});await h(e.querySelector(`tbody td`)).toHaveStyle({borderBottomWidth:`1px`})}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={SAMPLE_ROWS} selectable />
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Striped',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={SAMPLE_ROWS} selectable striped />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Non-selectable',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={SAMPLE_ROWS} />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Empty State',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    padding: 24
  }}>
      <SetupTable columns={makeColumns(() => {})} rows={[]} selectable onRowAction={() => {}} emptyMessage="No fields found. Add a field to get started." width={1200} />
    </div>
}`,...S.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Report Table',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SetupTable variant="report" columns={REPORT_COLUMNS} rows={REPORT_ROWS} width={1100} />,
  play: async ({
    canvasElement
  }) => {
    for (const header of canvasElement.querySelectorAll('thead th')) {
      await expect(header).toHaveStyle({
        borderBottomWidth: '2px'
      });
    }
    await expect(canvasElement.querySelector('tbody td')).toHaveStyle({
      borderBottomWidth: '1px'
    });
  }
}`,...T.parameters?.docs?.source}}},y.play=void 0,b.play=void 0,x.play=void 0,S.play=void 0,T.play=void 0,E=[`Default`,`Striped`,`NonSelectable`,`Empty`,`ReportTable`]}))();export{y as Default,S as Empty,x as NonSelectable,T as ReportTable,b as Striped,E as __namedExportsOrder,g as default};