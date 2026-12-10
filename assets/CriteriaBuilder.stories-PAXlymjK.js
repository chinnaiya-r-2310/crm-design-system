import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-Cjri1FHs.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./CriteriaBuilder-BiGoXtDi.js";import{n as o,t as s}from"./CriteriaSummary-BEiVQZHa.js";import{n as c,t as l}from"./NestedCriteria-BkurW4R8.js";var u=e((()=>{}));function d(e){switch(e){case`number`:case`currency`:case`percentage`:case`date`:return C;default:return S}}function f(e){switch(e){case`number`:case`currency`:case`percentage`:case`date`:return`eq`;case`email`:case`phone`:case`lookup`:case`picklist`:return`is`;default:return`contains`}}function p({initialRows:e,initialPattern:t,reorderable:n=!1,patternReorderable:r=!1}){let[i,o]=(0,m.useState)(e),[s,c]=(0,m.useState)(t);return(0,h.jsx)(`div`,{className:`criteria-builder-story-interactive`,style:{width:760,padding:24,background:`#fff`},children:(0,h.jsx)(a,{rows:i,pattern:s,reorderable:n,patternReorderable:r,fieldOptions:x,getOperatorOptions:d,getDefaultOperator:f,onChange:o,onPatternChange:c})})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;e((()=>{m=t(n(),1),i(),o(),c(),u(),h=r(),{expect:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={title:`Design System/Components/CriteriaBuilder`,component:a,parameters:{layout:`padded`,docs:{description:{component:`Criteria Builder for constructing filter conditions. Supports text, date, and date-range (between) row types. Rows are connected by toggleable AND / OR operators. Maximum 25 criteria rows. Figma: Chinnaiya-Style-Sheet node 93656-149883.`}}},argTypes:{rows:{control:!1},pattern:{control:`text`},fieldOptions:{control:!1},operatorOptions:{control:!1},getOperatorOptions:{control:!1},getDefaultOperator:{control:!1},onChange:{control:!1},onPatternChange:{control:!1}},play:void 0},x=[{value:`first_name`,label:`First Name`,fieldType:`text`},{value:`last_name`,label:`Last Name`,fieldType:`text`},{value:`company`,label:`Company`,fieldType:`text`},{value:`job_title`,label:`Job Title`,fieldType:`text`},{value:`email`,label:`Email`,fieldType:`email`},{value:`phone`,label:`Phone`,fieldType:`phone`},{value:`mobile`,label:`Mobile`,fieldType:`phone`},{value:`fax`,label:`Fax`,fieldType:`phone`},{value:`website`,label:`Website`,fieldType:`url`},{value:`lead_source`,label:`Lead Source`,fieldType:`picklist`},{value:`lead_status`,label:`Lead Status`,fieldType:`picklist`},{value:`industry`,label:`Industry`,fieldType:`picklist`},{value:`rating`,label:`Rating`,fieldType:`picklist`},{value:`country`,label:`Country`,fieldType:`picklist`},{value:`annual_revenue`,label:`Annual Revenue`,fieldType:`currency`},{value:`no_of_employees`,label:`No. of Employees`,fieldType:`number`},{value:`score`,label:`Score`,fieldType:`number`},{value:`commission_rate`,label:`Commission Rate`,fieldType:`percentage`},{value:`expected_revenue`,label:`Expected Revenue`,fieldType:`currency`},{value:`deal_value`,label:`Deal Value`,fieldType:`currency`},{value:`created_date`,label:`Created Date`,fieldType:`date`},{value:`modified_date`,label:`Modified Date`,fieldType:`date`},{value:`converted_date`,label:`Converted Date`,fieldType:`date`},{value:`lead_owner`,label:`Lead Owner`,fieldType:`lookup`},{value:`campaign_source`,label:`Campaign Source`,fieldType:`lookup`},{value:`street`,label:`Street`,fieldType:`text`},{value:`city`,label:`City`,fieldType:`text`},{value:`state`,label:`State`,fieldType:`text`},{value:`zip_code`,label:`Zip Code`,fieldType:`text`},{value:`description`,label:`Description`,fieldType:`text`}],S=[{value:`is`,label:`is`},{value:`isnt`,label:`isn't`},{value:`contains`,label:`contains`},{value:`doesnt_contain`,label:`doesn't contain`},{value:`starts_with`,label:`starts with`},{value:`ends_with`,label:`ends with`},{value:`is_empty`,label:`is empty`},{value:`is_not_empty`,label:`is not empty`}],C=[{value:`eq`,label:`=`},{value:`neq`,label:`!=`},{value:`lt`,label:`<`},{value:`lte`,label:`<=`},{value:`gt`,label:`>`},{value:`gte`,label:`>=`},{value:`between`,label:`between`},{value:`not_between`,label:`not between`},{value:`is_empty`,label:`is empty`},{value:`is_not_empty`,label:`is not empty`}],w=[{id:`r1`,field:`first_name`,operator:`contains`,value:`Saravanan Selvaraj`,type:`text`,connector:`AND`},{id:`r2`,field:`created_date`,operator:`between`,value:`22/04/2022`,valueTime:`09:00 AM`,valueTo:`23/04/2022`,valueToTime:`06:00 PM`,type:`date-range`,connector:`OR`},{id:`r3`,field:`lead_status`,operator:`is_not_empty`,value:"${NOTEMPTY}",type:`text`,connector:`AND`},{id:`r4`,field:`deal_value`,operator:`eq`,value:``,type:`text`,connector:`AND`}],T=[{id:`e1`,field:``,operator:`eq`,value:`Saravanan Selvaraj`,type:`text`,connector:`AND`,errors:{field:`Please select a field.`}},{id:`e2`,field:`created_date`,operator:`between`,value:``,valueTime:``,valueTo:`23/04/2022`,valueToTime:``,type:`date-range`,connector:`OR`,errors:{value:`Please enter a valid Date/Time.`,valueTo:`From Date should be less than or equal to To Date.`}},{id:`e3`,field:`lead_status`,operator:`is_empty`,value:"${EMPTY}",type:`text`,connector:`AND`},{id:`e4`,field:`deal_value`,operator:``,value:``,type:`text`,connector:`AND`,errors:{operator:`Please specify a condition.`}}],E=Array.from({length:25},(e,t)=>({id:`limit-${t}`,field:`first_name`,operator:`eq`,value:`Value ${t+1}`,type:`text`,connector:`AND`})),D={name:`Default`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(p,{initialRows:w,initialPattern:`( ( ( 1 and 2 ) or 3 ) and 4 )`}),play:async({canvasElement:e})=>{let t=y(e),n=y(e.ownerDocument.body),r=`Save the pattern before changing criteria.`,i=t.getByRole(`button`,{name:`Add row`}),a=()=>t.getAllByRole(`button`,{name:`Remove row`}),o=async()=>{await _.click(i),await g(n.getByRole(`status`)).toHaveTextContent(r),await g(a()).toHaveLength(4),await _.click(n.getByRole(`button`,{name:`Dismiss`})),await _.click(a()[0]),await g(n.getByRole(`status`)).toHaveTextContent(r),await g(a()).toHaveLength(4)},s=async()=>{await g(n.queryByText(r)).not.toBeInTheDocument(),await g(i).toBeEnabled();for(let e of a())await g(e).toBeEnabled()};await _.click(t.getByRole(`button`,{name:`Edit Pattern`})),await g(n.queryByText(r)).not.toBeInTheDocument(),await o(),await _.click(n.getByRole(`button`,{name:`Dismiss`})),await g(n.queryByText(r)).not.toBeInTheDocument(),await o(),await _.click(t.getByRole(`button`,{name:`Cancel`})),await _.click(t.getByRole(`button`,{name:`Edit Pattern`})),await g(n.queryByText(r)).not.toBeInTheDocument(),await o(),await v(()=>g(n.queryByText(r)).not.toBeInTheDocument(),{timeout:3500}),await o();let c=t.getByRole(`textbox`,{name:`Criteria pattern`});await _.clear(c),await _.type(c,`1 and`),await _.click(t.getByRole(`button`,{name:`Save pattern`})),await o(),await _.click(t.getByRole(`button`,{name:`Cancel`})),await s(),await _.click(t.getByRole(`button`,{name:`Edit Pattern`})),await o(),await _.click(t.getByRole(`button`,{name:`Save pattern`})),await s(),await _.click(i),await g(a()).toHaveLength(5),await _.click(a()[4]),await g(a()).toHaveLength(4)}},O={name:`With reorder`,parameters:{layout:`fullscreen`,controls:{disable:!0}},decorators:[e=>(0,h.jsxs)(`main`,{className:`criteria-reorder-showcase`,children:[(0,h.jsx)(`div`,{className:`criteria-reorder-showcase__accent criteria-reorder-showcase__accent--primary`,"aria-hidden":`true`}),(0,h.jsx)(`div`,{className:`criteria-reorder-showcase__accent criteria-reorder-showcase__accent--success`,"aria-hidden":`true`}),(0,h.jsx)(`div`,{className:`criteria-reorder-showcase__accent criteria-reorder-showcase__accent--warning`,"aria-hidden":`true`}),(0,h.jsxs)(`section`,{className:`criteria-reorder-showcase__content`,"aria-labelledby":`criteria-reorder-title`,children:[(0,h.jsxs)(`h1`,{id:`criteria-reorder-title`,children:[`Criteria Builder with `,(0,h.jsx)(`span`,{className:`criteria-reorder-showcase__title-accent`,children:`Reorder`})]}),(0,h.jsx)(e,{})]})]})],render:()=>(0,h.jsx)(p,{reorderable:!0,patternReorderable:!0,initialRows:[...w,{id:`r5`,field:`company`,operator:`contains`,value:`Zylker`,type:`text`,connector:`AND`},{id:`r6`,field:`city`,operator:`is`,value:`Chennai`,type:`text`,connector:`AND`},{id:`r7`,field:`lead_source`,operator:`is`,value:`Website`,type:`text`,connector:`AND`}],initialPattern:`( ( ( 1 and 2 ) or 3 ) and 4 ) and 5 and 6 and 7`}),play:async({canvasElement:e})=>{}},k={name:`With Errors`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(p,{initialRows:T,initialPattern:`( ( ( 1 and 2 ) or 3 ) and 4 )`})},A={name:`Single Row`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(p,{initialRows:[{id:`s1`,field:`first_name`,operator:`eq`,value:``,type:`text`,connector:`AND`}],initialPattern:`1`})},j={name:`Date Row`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(p,{initialRows:[{id:`d1`,field:`created_date`,operator:`eq`,value:`22/04/2022`,valueTime:`12:00 PM`,type:`date`,connector:`AND`}],initialPattern:`1`})},M={name:`Limit Reached`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(p,{initialRows:E,initialPattern:`1 and 2 and 3 and 4 and 5`})},N=[{id:`s1`,field:`Contact Owner`,operator:`IS`,value:`Patricia Boyle`},{id:`s2`,field:`City`,operator:`CONTAINS`,value:`Chennai, Pune, Bengaluru`},{id:`s3`,field:`Lead Status`,operator:`IS`,value:"${EMPTY}"}],P=[{id:`n1`,module:`Accounts`,relation:`WITH`,relatedModule:`Deals`,pattern:`(1 and 2)`,criteria:[{id:`n1a`,field:`Amount`,operator:`IS GREATER THAN`,value:`$1000`},{id:`n1b`,field:`Contact Owner`,operator:`IS`,value:`Hongkong Bank Corporation`}]},{id:`n2`,module:`Accounts`,relation:`WITHOUT`,relatedModule:`Vendors`,pattern:`(1 and 2)`,criteria:[{id:`n2a`,field:`Offer value`,operator:`IS`,value:`$1000`},{id:`n2b`,field:`City`,operator:`CONTAINS`,value:`Chennai, Bengaluru, Kochi`}]}],F=[{title:`Primary Module`,pattern:`(1 and 2)`,rows:[{id:`p1`,module:`Accounts`,field:`Contact Owner`,operator:`IS`,value:`Patricia Boyle`},{id:`p2`,module:`Accounts`,field:`Billing City`,operator:`IS`,valueModule:`Vendors`,value:`Billing City`}]},{title:`Related Module`,pattern:`(1 and 2)`,rows:P}],I={display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:60,padding:24,background:`#fff`},L={margin:`0 0 12px`,fontFamily:`var(--ds-font-family-base)`,fontSize:12,color:`#616E88`},R={name:`Criteria Summary · Standard`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{style:I,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:L,children:`Card · hover for Edit / Delete`}),(0,h.jsx)(s,{variant:`standard`,rows:N,pattern:`(1 and 2)`,onEdit:()=>{},onDelete:()=>{}})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:L,children:`Plain`}),(0,h.jsx)(s,{variant:`standard`,appearance:`plain`,rows:N,pattern:`(1 and 2)`})]})]}),play:async({canvasElement:e})=>{let t=y(e);await g(t.getAllByText(`Contact Owner`)).toHaveLength(2),await g(t.getAllByText(`EMPTY`)).toHaveLength(2),await g(t.getAllByText(`Criteria Pattern`)).toHaveLength(2),await g(t.getAllByRole(`button`,{name:`Edit criteria`})).toHaveLength(1)}},z={name:`Criteria Summary · Nested Criteria`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsxs)(`div`,{style:I,children:[(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:L,children:`Card · hover for Edit / Delete`}),(0,h.jsx)(s,{variant:`nested`,rows:P,pattern:`(1 and 2)`,onEdit:()=>{},onDelete:()=>{}})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:L,children:`Plain`}),(0,h.jsx)(s,{variant:`nested`,appearance:`plain`,rows:P,pattern:`(1 and 2)`})]}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`p`,{style:L,children:`Outline · Primary and Related Module`}),(0,h.jsx)(s,{variant:`nested`,appearance:`outline`,sections:F})]})]}),play:async({canvasElement:e})=>{let t=y(e);await g(t.getAllByText(`WITHOUT`)).toHaveLength(3),await g(t.getByText(`Primary Module`)).toBeVisible(),await g(t.getByRole(`separator`)).toHaveTextContent(`AND`);let n=t.getByRole(`button`,{name:`Delete criteria`});n.focus(),await v(()=>g(getComputedStyle(n.closest(`.criteria-summary__actions`)).opacity).toBe(`1`))}},B=[{value:`contacts`,label:`Contact`},{value:`accounts`,label:`Account`}],V=[{value:`with`,label:`with`},{value:`without`,label:`without`}],H=[{value:`accounts`,label:`Accounts`},{value:`deals`,label:`Deals`},{value:`tasks`,label:`Tasks`},{value:`calls`,label:`Calls`}],U={name:`Nested Criteria`,parameters:{controls:{disable:!0}},render:()=>(0,h.jsx)(`div`,{style:{width:1020,padding:24,background:`#fff`},children:(0,h.jsx)(l,{moduleLabel:`Contact`,moduleOptions:B,relatedConditions:V,relatedModules:H,fieldOptions:x,getOperatorOptions:d,getDefaultOperator:f})}),play:async({canvasElement:e})=>{let t=y(e);await g(t.getByText(`Specify Criteria`)).toBeVisible(),await g(t.getByText(`It helps to filter record based on related module values.`)).toBeVisible(),await _.click(t.getByRole(`switch`,{name:`Enable Related Modules Criteria`})),await g(t.getByRole(`checkbox`,{name:`Specify Criteria`})).toBeDisabled(),await _.click(t.getByRole(`button`,{name:`Add Condition`}));let n=t.getByRole(`button`,{name:/Toggle related connector 1/});await g(n).toHaveTextContent(`AND`),await _.click(n),await g(t.getByRole(`button`,{name:/Toggle related connector 1/})).toHaveTextContent(`OR`),await g(t.getAllByRole(`button`,{name:/Remove related module/})).toHaveLength(2)}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={DEFAULT_ROWS} initialPattern="( ( ( 1 and 2 ) or 3 ) and 4 )" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const message = 'Save the pattern before changing criteria.';
    const add = canvas.getByRole('button', {
      name: 'Add row'
    });
    const remove = () => canvas.getAllByRole('button', {
      name: 'Remove row'
    });
    const expectLocked = async () => {
      await userEvent.click(add);
      await expect(page.getByRole('status')).toHaveTextContent(message);
      await expect(remove()).toHaveLength(4);
      await userEvent.click(page.getByRole('button', {
        name: 'Dismiss'
      }));
      await userEvent.click(remove()[0]);
      await expect(page.getByRole('status')).toHaveTextContent(message);
      await expect(remove()).toHaveLength(4);
    };
    const expectUnlocked = async () => {
      await expect(page.queryByText(message)).not.toBeInTheDocument();
      await expect(add).toBeEnabled();
      for (const button of remove()) await expect(button).toBeEnabled();
    };
    await userEvent.click(canvas.getByRole('button', {
      name: 'Edit Pattern'
    }));
    await expect(page.queryByText(message)).not.toBeInTheDocument();
    await expectLocked();
    await userEvent.click(page.getByRole('button', {
      name: 'Dismiss'
    }));
    await expect(page.queryByText(message)).not.toBeInTheDocument();
    await expectLocked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Cancel'
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Edit Pattern'
    }));
    await expect(page.queryByText(message)).not.toBeInTheDocument();
    await expectLocked();
    await waitFor(() => expect(page.queryByText(message)).not.toBeInTheDocument(), {
      timeout: 3500
    });
    await expectLocked();
    const input = canvas.getByRole('textbox', {
      name: 'Criteria pattern'
    });
    await userEvent.clear(input);
    await userEvent.type(input, '1 and');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save pattern'
    }));
    await expectLocked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Cancel'
    }));
    await expectUnlocked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Edit Pattern'
    }));
    await expectLocked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save pattern'
    }));
    await expectUnlocked();
    await userEvent.click(add);
    await expect(remove()).toHaveLength(5);
    await userEvent.click(remove()[4]);
    await expect(remove()).toHaveLength(4);
  }
}`,...D.parameters?.docs?.source},description:{story:`Default state — four criteria rows including a date-range row.
 Selecting a number / currency / percentage field auto-sets the operator to "=".
 Toggling AND / OR regenerates the Criteria Pattern.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'With reorder',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  decorators: [Story => <main className="criteria-reorder-showcase">
        <div className="criteria-reorder-showcase__accent criteria-reorder-showcase__accent--primary" aria-hidden="true" />
        <div className="criteria-reorder-showcase__accent criteria-reorder-showcase__accent--success" aria-hidden="true" />
        <div className="criteria-reorder-showcase__accent criteria-reorder-showcase__accent--warning" aria-hidden="true" />
        <section className="criteria-reorder-showcase__content" aria-labelledby="criteria-reorder-title">
          <h1 id="criteria-reorder-title">
            Criteria Builder with <span className="criteria-reorder-showcase__title-accent">Reorder</span>
          </h1>
          <Story />
        </section>
      </main>],
  render: () => <Interactive reorderable patternReorderable initialRows={[...DEFAULT_ROWS, {
    id: 'r5',
    field: 'company',
    operator: 'contains',
    value: 'Zylker',
    type: 'text',
    connector: 'AND'
  }, {
    id: 'r6',
    field: 'city',
    operator: 'is',
    value: 'Chennai',
    type: 'text',
    connector: 'AND'
  }, {
    id: 'r7',
    field: 'lead_source',
    operator: 'is',
    value: 'Website',
    type: 'text',
    connector: 'AND'
  }]} initialPattern="( ( ( 1 and 2 ) or 3 ) and 4 ) and 5 and 6 and 7" />,
  play: async ({
    canvasElement
  }) => {
    // Exercise reordering in automated tests, not when someone opens the demo.
    if (import.meta.env.MODE !== 'test') return;
    const canvas = within(canvasElement);
    const pattern = () => canvasElement.querySelector('.criteria-builder-pattern-text');
    const fields = () => Array.from(canvasElement.querySelectorAll('.criteria-builder-row .dropdown-root')).map(element => element.textContent);
    const connectors = () => Array.from(canvasElement.querySelectorAll('.criteria-builder-conn-btn'));
    const initialConnectors = connectors();
    const initialOperators = initialConnectors.map(element => element.textContent);
    const initialFields = fields();
    await expect(canvas.getAllByRole('button', {
      name: /Reorder criterion/
    })).toHaveLength(7);
    const root = canvasElement.querySelector('.criteria-builder-root')!;
    const initialTop = root.getBoundingClientRect().top;
    const heading = canvas.getByRole('heading', {
      name: 'Criteria Builder with Reorder'
    });
    await expect(heading.querySelector('.criteria-reorder-showcase__title-accent')).toHaveTextContent('Reorder');
    const headingTop = heading.getBoundingClientRect().top;
    const initialHeight = root.getBoundingClientRect().height;
    const initialPatternTop = pattern()!.getBoundingClientRect().top;
    const rowGeometry = () => Array.from(canvasElement.querySelectorAll('.dragger .criteria-builder-row')).map(row => {
      const rect = row.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        height: rect.height
      };
    });
    const initialRows = rowGeometry();
    const rowGaps = (rects: ReturnType<typeof rowGeometry>) => rects.slice(1).map((rect, index) => rect.top - rects[index].bottom);
    const dragHandle = canvas.getByRole('button', {
      name: 'Reorder criterion 1'
    });
    const dragBox = dragHandle.getBoundingClientRect();
    const view = canvasElement.ownerDocument.defaultView!;
    dragHandle.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true,
      button: 0,
      clientX: dragBox.x + 14,
      clientY: dragBox.y + 17
    }));
    view.dispatchEvent(new PointerEvent('pointermove', {
      clientY: dragBox.y + 25
    }));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).not.toBeNull());
    await expect(root.getBoundingClientRect().height).toBe(initialHeight);
    await expect(pattern()!.getBoundingClientRect().top).toBe(initialPatternTop);
    await expect(rowGeometry()).toEqual(initialRows);
    await expect(rowGaps(rowGeometry())).toEqual(rowGaps(initialRows));
    const list = canvasElement.querySelector('.criteria-builder-reorder-layout > .dragger')!;
    await expect(view.getComputedStyle(list).overflowX).toBe('visible');
    for (const row of list.querySelectorAll('.criteria-builder-row')) {
      await expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right);
      for (const fields of row.querySelectorAll('.criteria-builder-fields')) {
        await expect(fields.getBoundingClientRect().right).toBeLessThanOrEqual(list.getBoundingClientRect().right);
      }
    }
    for (const action of canvasElement.querySelectorAll('.criteria-builder-actions button')) {
      await expect(action).not.toBeVisible();
    }
    for (const connector of connectors()) {
      await expect(connector).not.toBeVisible();
    }
    // Focus/hover must not reveal another row's handle during an active drag.
    const otherHandle = canvas.getByRole('button', {
      name: 'Reorder criterion 2'
    });
    otherHandle.focus();
    await userEvent.hover(otherHandle);
    for (const grip of canvasElement.querySelectorAll('.criteria-builder-reorder-grip')) {
      await expect(grip).not.toBeVisible();
    }
    await userEvent.unhover(otherHandle);
    for (const line of canvasElement.querySelectorAll('.criteria-builder-reorder-rail .criteria-builder-circle-conn-line')) {
      await expect(line).toBeVisible();
      await expect(view.getComputedStyle(line).top).toBe('31px');
    }
    for (const number of canvasElement.querySelectorAll('.criteria-builder-reorder-number')) {
      // Only the floating copy displays the picked criterion's number.
      await expect(view.getComputedStyle(number).visibility).toBe(number.closest('.dragger-item--placeholder') ? 'hidden' : 'visible');
    }
    const ghostNumber = canvasElement.ownerDocument.querySelector('.dragger-ghost .criteria-builder-reorder-number');
    await expect(ghostNumber).toBeVisible();
    await expect(ghostNumber).toHaveTextContent('1');
    const ghostGrip = canvasElement.ownerDocument.querySelector('.dragger-ghost .criteria-builder-reorder-grip')!;
    await expect(ghostGrip).toBeVisible();
    const ghost = ghostGrip.closest('.dragger-ghost')!;
    const ghostBox = ghost.getBoundingClientRect();
    const pickedBox = ghost.querySelector('.dragger-item')!.getBoundingClientRect();
    await expect(pickedBox.top - ghostBox.top).toBe(6);
    await expect(ghostBox.bottom - pickedBox.bottom).toBe(6);
    await expect(ghostBox.right - pickedBox.right).toBe(6);
    const gripBox = ghostGrip.getBoundingClientRect();
    await expect(gripBox.left - ghostBox.left).toBeCloseTo(6, 1);
    await expect(gripBox.right).toBeLessThan(ghostBox.right);
    const pickedFields = ghost.querySelector('.criteria-builder-fields')!;
    await expect(pickedFields.getBoundingClientRect().right).toBeLessThanOrEqual(pickedBox.right);
    await expect(view.getComputedStyle(ghost.querySelector('.criteria-builder-actions')!).display).toBe('none');
    const pickedValue = pickedFields.children[pickedFields.children.length - 2];
    await expect(ghostBox.right - pickedValue.getBoundingClientRect().right).toBe(6);
    const placeholder = list.querySelector('.dragger-item--placeholder')!;
    const slotStyle = view.getComputedStyle(placeholder, '::before');
    await expect(parseFloat(slotStyle.left)).toBe(-24);
    await expect(parseFloat(slotStyle.width)).toBeCloseTo(ghostBox.width, 1);
    await expect(parseFloat(slotStyle.height)).toBeCloseTo(ghostBox.height, 1);
    const connectorLine = canvasElement.querySelector('.criteria-builder-reorder-rail .criteria-builder-circle-conn-line')!;
    await expect(connectorLine.getBoundingClientRect().left).toBeGreaterThan(placeholder.getBoundingClientRect().left);
    await expect(parseFloat(slotStyle.top)).toBe(-6);
    const rail = canvasElement.querySelector('.criteria-builder-reorder-rail')!;
    await expect(view.getComputedStyle(rail).zIndex).toBe('0');
    await expect(view.getComputedStyle(list).zIndex).toBe('1');
    const railCircles = rail.querySelectorAll('.criteria-builder-circle');
    for (const circle of railCircles) {
      const bridge = view.getComputedStyle(circle, '::before');
      await expect(bridge.content).toBe('""');
      await expect(bridge.width).toBe('1px');
      await expect(view.getComputedStyle(circle).visibility).toBe('visible');
    }
    for (const action of ghost.querySelectorAll('.criteria-builder-actions button')) {
      await expect(action).not.toBeVisible();
    }
    await expect(ghostNumber!.getBoundingClientRect().left - ghostGrip.getBoundingClientRect().right).toBe(6);
    view.dispatchEvent(new PointerEvent('pointerup'));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).toBeNull());
    for (const connector of connectors()) {
      await expect(connector).toBeVisible();
    }
    for (const action of canvasElement.querySelectorAll('.criteria-builder-actions button')) {
      await expect(action).toBeVisible();
    }
    for (const line of canvasElement.querySelectorAll('.criteria-builder-reorder-rail .criteria-builder-circle-conn-line')) {
      await expect(view.getComputedStyle(line).top).toBe('61px');
    }
    (view.document.activeElement as HTMLElement)?.blur();
    await expect(root.getBoundingClientRect().height).toBe(initialHeight);
    const lastActions = canvasElement.querySelector('.dragger-item:last-child .criteria-builder-actions')!;
    const [minus, plus] = Array.from(lastActions.children).map(element => element.getBoundingClientRect());
    await expect(plus.left - minus.right).toBe(10);
    const firstHandle = canvas.getByRole('button', {
      name: 'Reorder criterion 1'
    });
    const handleBox = firstHandle.getBoundingClientRect();
    const number = firstHandle.querySelector('.criteria-builder-reorder-number')!;
    const grip = firstHandle.querySelector('.criteria-builder-reorder-grip')!;
    const fieldBox = canvasElement.querySelector('.criteria-builder-fields')!.getBoundingClientRect();
    await expect(number).toBeVisible();
    await expect(grip).not.toBeVisible();
    await expect(fieldBox.left - handleBox.right).toBe(6);
    firstHandle.focus();
    await expect(number).toBeVisible();
    await expect(grip).toBeVisible();
    await expect(number.getBoundingClientRect().left - grip.getBoundingClientRect().right).toBe(6);
    const railBox = canvasElement.querySelector('.criteria-builder-reorder-rail')!.getBoundingClientRect();
    await expect(railBox.left).toBe(number.getBoundingClientRect().left);
    const patternLabel = canvasElement.querySelector('.criteria-builder-pattern-label')!;
    await expect(number.getBoundingClientRect().left).toBe(patternLabel.getBoundingClientRect().left);
    await expect(grip.getBoundingClientRect().right).toBeLessThan(root.getBoundingClientRect().left);
    await expect(firstHandle.getBoundingClientRect().width).toBe(handleBox.width);
    firstHandle.blur();
    await expect(number).toBeVisible();
    await expect(grip).not.toBeVisible();
    firstHandle.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(pattern()).toHaveTextContent('( ( ( 1 and 2 ) or 3 ) and 4 ) and 5 and 6 and 7');
    await expect(fields().slice(0, 4)).toEqual([...initialFields.slice(2, 4), ...initialFields.slice(0, 2)]);
    await expect(connectors()).toEqual(initialConnectors);
    await expect(connectors().map(element => element.textContent)).toEqual(initialOperators);
    await expect(canvasElement.querySelector('.dragger .criteria-builder-conn-btn')).toBeNull();
    await userEvent.keyboard('{ArrowUp}');
    await expect(pattern()).toHaveTextContent('( ( ( 1 and 2 ) or 3 ) and 4 ) and 5 and 6 and 7');
    // Boundary moves are no-ops.
    await userEvent.keyboard('{ArrowUp}');
    await expect(fields()).toEqual(initialFields);
    // The picked number follows the live position; drop does not animate it again.
    const fourthHandle = canvas.getByRole('button', {
      name: 'Reorder criterion 4'
    });
    const fourthBox = fourthHandle.getBoundingClientRect();
    fourthHandle.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true,
      button: 0,
      clientX: fourthBox.x + 6,
      clientY: fourthBox.y + 17
    }));
    view.dispatchEvent(new PointerEvent('pointermove', {
      clientY: fourthBox.y + 25
    }));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).not.toBeNull());
    // Rail slots must follow variable-height rows, not retain the old range-row
    // position when a move changes the order without changing element sizes.
    const expectRailAligned = async () => {
      await waitFor(async () => {
        const slots = Array.from(rail.children);
        const items = Array.from(list.children) as HTMLElement[];
        for (let index = 0; index < items.length; index++) {
          const slot = slots[index] as HTMLElement;
          await expect(slot.offsetTop).toBe(items[index].offsetTop);
          await expect(slot.offsetHeight).toBe(items[index].offsetHeight + (index < items.length - 1 ? 38 : 0));
        }
      });
    };
    const liveNumber = canvasElement.ownerDocument.querySelector('.dragger-ghost .criteria-builder-reorder-number')!;
    await expect(liveNumber).toHaveTextContent('4');
    const secondRow = canvasElement.querySelectorAll('.dragger > .dragger-item')[1] as HTMLElement;
    const listTop = list.getBoundingClientRect().top;
    view.dispatchEvent(new PointerEvent('pointermove', {
      clientY: listTop + secondRow.offsetTop - 1
    }));
    await waitFor(() => expect(liveNumber).toHaveTextContent('2'));
    await expectRailAligned();
    view.dispatchEvent(new PointerEvent('pointermove', {
      clientY: dragBox.y
    }));
    await waitFor(() => expect(pattern()).toHaveTextContent('( ( ( 1 and 2 ) or 3 ) and 4 ) and 5 and 6 and 7'));
    await expect(liveNumber).toHaveTextContent('1');
    await expect(list.querySelector('.dragger-item--placeholder .criteria-builder-reorder-number')).not.toBeVisible();
    view.dispatchEvent(new PointerEvent('pointerup'));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).toBeNull());
    await expect(canvasElement.querySelector('.criteria-builder-number-transition')).toBeNull();
    const droppedNumber = list.querySelector('.dragger-item:first-child .criteria-builder-reorder-number')!;
    await expect(droppedNumber).toHaveTextContent('1');
    const highlightedRow = list.querySelector('.dragger-item--highlight')!;
    await expect(highlightedRow).not.toBeNull();
    // After drop, connectors paint above the yellow feedback, unlike the gray
    // placeholder during dragging. Match the picked surface width and offset.
    await expect(view.getComputedStyle(rail).zIndex).toBe('1');
    await expect(view.getComputedStyle(list).zIndex).toBe('auto');
    await expect(connectorLine).toBeVisible();
    const highlightStyle = () => view.getComputedStyle(highlightedRow, '::after');
    await expect(parseFloat(highlightStyle().width)).toBeCloseTo(ghostBox.width, 1);
    await expect(highlightedRow.getBoundingClientRect().left + parseFloat(highlightStyle().left)).toBeCloseTo(ghostBox.left, 1);
    const highlightShadows = highlightStyle().boxShadow;
    await expect(highlightShadows).toContain('0px -10px 0px 0px');
    await expect(highlightShadows).toContain('0px 10px 0px 0px');
    const highlightFade = highlightedRow.getAnimations({
      subtree: true
    }).find(animation => (animation as CSSAnimation).animationName === 'criteria-drop-highlight-fade')!;
    await expect(highlightFade).toBeDefined();
    await expect(highlightStyle().animationTimingFunction).toBe('ease-out');
    highlightFade.pause();
    highlightFade.currentTime = 800;
    const initialHighlight = highlightStyle().backgroundColor;
    highlightFade.currentTime = 1400;
    await expect(highlightStyle().backgroundColor).not.toBe(initialHighlight);
    highlightFade.currentTime = 2000;
    await expect(highlightStyle().backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(highlightStyle().boxShadow).toContain('rgba(0, 0, 0, 0)');
    await expect(connectorLine).toBeVisible();
    // Re-pick the row while its yellow feedback is still fading.
    highlightFade.currentTime = 1400;
    const repickHandle = canvas.getByRole('button', {
      name: 'Reorder criterion 1'
    });
    const repickBox = repickHandle.getBoundingClientRect();
    repickHandle.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true,
      button: 0,
      clientX: repickBox.x + 6,
      clientY: repickBox.y + 17
    }));
    await waitFor(() => expect(highlightedRow).not.toHaveClass('dragger-item--highlight'));
    view.dispatchEvent(new PointerEvent('pointermove', {
      clientY: repickBox.y + 25
    }));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).not.toBeNull());
    const repickedGhost = canvasElement.ownerDocument.querySelector('.dragger-ghost')!;
    await expect(repickedGhost.querySelector('.dragger-item--highlight')).toBeNull();
    await expect(repickedGhost.querySelector('.dragger-item')!.getAnimations().some(animation => (animation as CSSAnimation).animationName === 'criteria-drop-highlight-fade')).toBe(false);
    view.dispatchEvent(new PointerEvent('pointerup'));
    await waitFor(() => expect(canvasElement.querySelector('[data-dragging]')).toBeNull());
    await expect(list.querySelector('.dragger-item--highlight')).toBeNull();
    await expect(view.getComputedStyle(droppedNumber.firstElementChild!).animationName).toBe('none');
    await expect(root.getBoundingClientRect().height).toBe(initialHeight);
    canvas.getByRole('button', {
      name: 'Reorder criterion 1'
    }).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    await expect(fields()).toEqual(initialFields);
    await checkPatternReorder(canvasElement);
    // Row reordering resumes after saving without rewriting the saved pattern.
    const savedPattern = pattern()!.textContent!;
    canvas.getByRole('button', {
      name: 'Reorder criterion 4'
    }).focus();
    await userEvent.keyboard('{ArrowUp}');
    await expect(pattern()!.textContent).toBe(savedPattern);
    await expect(fields()).not.toEqual(initialFields);
    await userEvent.click(canvas.getAllByRole('button', {
      name: 'Remove row'
    })[3]);
    await expect(canvas.getAllByRole('button', {
      name: /Reorder criterion/
    })).toHaveLength(6);
    await expect(root.getBoundingClientRect().top).toBe(initialTop);
    await expect(heading.getBoundingClientRect().top).toBe(headingTop);
    const shorterHeight = root.getBoundingClientRect().height;
    await userEvent.click(canvas.getByRole('button', {
      name: 'Add row'
    }));
    await expect(canvas.getAllByRole('button', {
      name: /Reorder criterion/
    })).toHaveLength(7);
    await expect(root.getBoundingClientRect().height).toBeGreaterThan(shorterHeight);
    await expect(root.getBoundingClientRect().top).toBe(initialTop);
    await expect(heading.getBoundingClientRect().top).toBe(headingTop);
  }
}`,...O.parameters?.docs?.source},description:{story:`Reorder rows while preserving custom pattern grouping and criterion references.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'With Errors',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={ERROR_ROWS} initialPattern="( ( ( 1 and 2 ) or 3 ) and 4 )" />
}`,...k.parameters?.docs?.source},description:{story:`Error state — field-level validation messages visible on multiple rows.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Single Row',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={[{
    id: 's1',
    field: 'first_name',
    operator: 'eq',
    value: '',
    type: 'text',
    connector: 'AND'
  }]} initialPattern="1" />
}`,...A.parameters?.docs?.source},description:{story:`Single row — remove button hidden; Criteria Pattern not yet shown.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Date Row',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={[{
    id: 'd1',
    field: 'created_date',
    operator: 'eq',
    value: '22/04/2022',
    valueTime: '12:00 PM',
    type: 'date',
    connector: 'AND'
  }]} initialPattern="1" />
}`,...j.parameters?.docs?.source},description:{story:`Date row — single date + time field using the DateTimeInput component.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Limit Reached',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Interactive initialRows={LIMIT_ROWS} initialPattern="1 and 2 and 3 and 4 and 5" />
}`,...M.parameters?.docs?.source},description:{story:`Limit reached — 25 rows filled; clicking + shows the info toast.`,...M.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Criteria Summary · Standard',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={summaryCanvas}>
      <div>
        <p style={summaryCaption}>Card · hover for Edit / Delete</p>
        <CriteriaSummary variant="standard" rows={SUMMARY_STANDARD_ROWS} pattern="(1 and 2)" onEdit={() => {}} onDelete={() => {}} />
      </div>
      <div>
        <p style={summaryCaption}>Plain</p>
        <CriteriaSummary variant="standard" appearance="plain" rows={SUMMARY_STANDARD_ROWS} pattern="(1 and 2)" />
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText('Contact Owner')).toHaveLength(2);
    await expect(canvas.getAllByText('EMPTY')).toHaveLength(2);
    await expect(canvas.getAllByText('Criteria Pattern')).toHaveLength(2);
    await expect(canvas.getAllByRole('button', {
      name: 'Edit criteria'
    })).toHaveLength(1);
  }
}`,...R.parameters?.docs?.source},description:{story:`Criteria Summary · Standard — numbered "Field OPERATOR Value" rows and the
 Criteria Pattern. Shown as a card (with hover Edit / Delete) and plain.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Criteria Summary · Nested Criteria',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={summaryCanvas}>
      <div>
        <p style={summaryCaption}>Card · hover for Edit / Delete</p>
        <CriteriaSummary variant="nested" rows={SUMMARY_RELATION_ROWS} pattern="(1 and 2)" onEdit={() => {}} onDelete={() => {}} />
      </div>
      <div>
        <p style={summaryCaption}>Plain</p>
        <CriteriaSummary variant="nested" appearance="plain" rows={SUMMARY_RELATION_ROWS} pattern="(1 and 2)" />
      </div>
      <div>
        <p style={summaryCaption}>Outline · Primary and Related Module</p>
        <CriteriaSummary variant="nested" appearance="outline" sections={SUMMARY_SECTIONS} />
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText('WITHOUT')).toHaveLength(3);
    await expect(canvas.getByText('Primary Module')).toBeVisible();
    await expect(canvas.getByRole('separator')).toHaveTextContent('AND');
    const del = canvas.getByRole('button', {
      name: 'Delete criteria'
    });
    // Keyboard focus reveals the pill (:focus-within), same as mouse hover.
    del.focus();
    await waitFor(() => expect(getComputedStyle(del.closest('.criteria-summary__actions') as HTMLElement).opacity).toBe('1'));
  }
}`,...z.parameters?.docs?.source},description:{story:`Criteria Summary · Nested Criteria — module relations ("Accounts WITH Deals")
 each holding their own numbered criteria and pattern under a guide line.
 Also shown with Primary / Related Module sections joined by AND.`,...z.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Nested Criteria',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    width: 1020,
    padding: 24,
    background: '#fff'
  }}>
      <NestedCriteria moduleLabel="Contact" moduleOptions={NESTED_MODULE_OPTIONS} relatedConditions={NESTED_RELATED_CONDITIONS} relatedModules={NESTED_RELATED_MODULES} fieldOptions={FIELD_OPTIONS} getOperatorOptions={getOperatorOptions} getDefaultOperator={getDefaultOperator} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Specify Criteria')).toBeVisible();
    await expect(canvas.getByText('It helps to filter record based on related module values.')).toBeVisible();
    await userEvent.click(canvas.getByRole('switch', {
      name: 'Enable Related Modules Criteria'
    }));
    await expect(canvas.getByRole('checkbox', {
      name: 'Specify Criteria'
    })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Add Condition'
    }));
    const toggle = canvas.getByRole('button', {
      name: /Toggle related connector 1/
    });
    await expect(toggle).toHaveTextContent('AND');
    await userEvent.click(toggle);
    await expect(canvas.getByRole('button', {
      name: /Toggle related connector 1/
    })).toHaveTextContent('OR');
    await expect(canvas.getAllByRole('button', {
      name: /Remove related module/
    })).toHaveLength(2);
  }
}`,...U.parameters?.docs?.source},description:{story:`Nested Criteria — Specify Criteria (with module picker), AND, then
 Related Modules Criteria (switch off by default; with / without + module,
 "Specify Criteria - <Module>" checkbox, AND / OR between rows, Add Condition).`,...U.parameters?.docs?.description}}},D.play=void 0,O.play=void 0,k.play=void 0,A.play=void 0,j.play=void 0,M.play=void 0,R.play=void 0,z.play=void 0,U.play=void 0,W=[`Default`,`WithReorder`,`WithErrors`,`SingleRow`,`DateRow`,`LimitReached`,`CriteriaSummaryStandard`,`CriteriaSummaryNested`,`NestedCriteriaStory`]}))();export{z as CriteriaSummaryNested,R as CriteriaSummaryStandard,j as DateRow,D as Default,M as LimitReached,U as NestedCriteriaStory,A as SingleRow,k as WithErrors,O as WithReorder,W as __namedExportsOrder,b as default};