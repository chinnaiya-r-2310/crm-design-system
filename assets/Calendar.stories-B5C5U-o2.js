import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-LUqS_qMk.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{n as i,t as a}from"./Calendar-PEWonQmU.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;e((()=>{o=t(n(),1),i(),s=r(),{expect:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Design System/Components/Calendar`,component:a,parameters:{layout:`centered`,docs:{description:{component:[`Calendar widget with single-select, range, and multi-select modes.`,`Figma: Chinnaiya Style Sheet node 88-19100.`,`Includes month/year picker overlay, weekend highlight, and Day/Week/Month view tabs.`].join(` `)}}},argTypes:{mode:{control:`radio`,options:[`single`,`range`,`multi`,`date-of-month`],table:{category:`Behaviour`,defaultValue:{summary:`single`}}},highlightWeekends:{control:`boolean`,table:{category:`Appearance`}},showViewTabs:{control:`boolean`,table:{category:`Appearance`}},width:{control:{type:`number`,min:240,max:400,step:8},table:{category:`Layout`}}},play:void 0},f={args:{mode:`single`,defaultMonth:new Date(2019,5,1)}},p={name:`Selected Date`,render:()=>{let[e,t]=(0,o.useState)(new Date(2019,5,24));return(0,s.jsx)(a,{mode:`single`,value:e,onChange:t,defaultMonth:new Date(2019,5,1)})}},m={name:`Date Range`,render:()=>{let[e,t]=(0,o.useState)(new Date(2019,5,10)),[n,r]=(0,o.useState)(new Date(2019,5,20));return(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,alignItems:`center`},children:[(0,s.jsx)(a,{mode:`range`,rangeStart:e,rangeEnd:n,onRangeChange:(e,n)=>{t(e),r(n)},defaultMonth:new Date(2019,5,1)}),(0,s.jsx)(`p`,{style:{fontFamily:`var(--ds-font-family-base)`,fontSize:12,color:`#616E88`,margin:0},children:e?`${e.toDateString()} → ${n?n.toDateString():`...`}`:`Click a date to start`})]})}},h={name:`Multi Date Select`,render:()=>{let[e,t]=(0,o.useState)([new Date(2019,5,3),new Date(2019,5,7),new Date(2019,5,14),new Date(2019,5,21)]);return(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,alignItems:`center`},children:[(0,s.jsx)(a,{mode:`multi`,selectedDates:e,onMultiChange:t,defaultMonth:new Date(2019,5,1)}),(0,s.jsxs)(`p`,{style:{fontFamily:`var(--ds-font-family-base)`,fontSize:12,color:`#616E88`,margin:0},children:[e.length,` date`,e.length===1?``:`s`,` selected`]})]})}},g={name:`Weekend Identifier`,args:{mode:`single`,highlightWeekends:!0,defaultMonth:new Date(2019,5,1)}},_={name:`Day, Week & Month Tabs`,args:{mode:`single`,showViewTabs:!0,defaultMonth:new Date(2019,5,1)}},v={name:`Month / Year Picker`,render:()=>{let[e,t]=(0,o.useState)(null);return(0,s.jsx)(a,{mode:`single`,value:e??void 0,onChange:t,defaultMonth:new Date(2019,5,1)})},parameters:{docs:{description:{story:`Click the month/year label in the header to toggle the year + month picker overlay.`}}}},y={name:`Dual Calendar Range`,render:()=>{let[e,t]=(0,o.useState)(new Date(2019,5,24)),[n,r]=(0,o.useState)(new Date(2019,6,15)),i=(e,n)=>{t(e),r(n)};return(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,alignItems:`center`},children:[(0,s.jsxs)(`div`,{style:{display:`flex`,gap:1,background:`#D6D6E2`,borderRadius:8,overflow:`hidden`},children:[(0,s.jsx)(a,{mode:`range`,rangeStart:e,rangeEnd:n,onRangeChange:i,defaultMonth:new Date(2019,5,1),width:270}),(0,s.jsx)(a,{mode:`range`,rangeStart:e,rangeEnd:n,onRangeChange:i,defaultMonth:new Date(2019,6,1),width:270})]}),(0,s.jsxs)(`p`,{style:{fontFamily:`var(--ds-font-family-base)`,fontSize:12,color:`#616E88`,margin:0},children:[e?.toDateString(),` → `,n?.toDateString()??`…`]})]})}},b={name:`Date of Month (1–31)`,play:async({canvasElement:e})=>{let t=u(e);await c(t.getAllByRole(`button`)).toHaveLength(31);let n=t.getByRole(`button`,{name:`2`,exact:!0}),r=t.getByRole(`button`,{name:`31`,exact:!0});await c(n).toHaveAttribute(`aria-pressed`,`true`),await l.click(n),await c(n).toHaveAttribute(`aria-pressed`,`false`),await l.click(r),await c(r).toHaveAttribute(`aria-pressed`,`true`),await c(t.getByText(`5, 16, 23, 31`)).toBeVisible(),r.focus(),await l.keyboard(`{Enter}`),await c(r).toHaveAttribute(`aria-pressed`,`false`),await c(t.getByText(`5, 16, 23`)).toBeVisible()},render:()=>{let[e,t]=(0,o.useState)([2,5,16,23]);return(0,s.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,alignItems:`center`},children:[(0,s.jsx)(a,{mode:`date-of-month`,selectedDayNumbers:e,onDayNumbersChange:t,width:284}),(0,s.jsx)(`p`,{style:{fontFamily:`var(--ds-font-family-base)`,fontSize:12,color:`#616E88`,margin:0},children:e.slice().sort((e,t)=>e-t).join(`, `)||`—`})]})}},x={name:`All Variants`,render:()=>{let[e,t]=(0,o.useState)(new Date(2019,5,24)),[n,r]=(0,o.useState)(new Date(2019,5,10)),[i,c]=(0,o.useState)(new Date(2019,5,20)),[l,u]=(0,o.useState)([new Date(2019,5,3),new Date(2019,5,7),new Date(2019,5,14)]),[d,f]=(0,o.useState)([2,5,16,23]),p=new Date(2019,5,1);return(0,s.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:24,alignItems:`flex-start`},children:[(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`Single Select`}),(0,s.jsx)(a,{mode:`single`,value:e,onChange:t,defaultMonth:p})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`Date Range`}),(0,s.jsx)(a,{mode:`range`,rangeStart:n,rangeEnd:i,onRangeChange:(e,t)=>{r(e),c(t)},defaultMonth:p})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`Multi Select`}),(0,s.jsx)(a,{mode:`multi`,selectedDates:l,onMultiChange:u,defaultMonth:p})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`Date of Month (1–31)`}),(0,s.jsx)(a,{mode:`date-of-month`,selectedDayNumbers:d,onDayNumbersChange:f,width:`fit-content`})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`Weekend Highlight`}),(0,s.jsx)(a,{mode:`single`,highlightWeekends:!0,defaultMonth:p})]}),(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`p`,{style:{margin:`0 0 6px`,fontSize:11,fontWeight:600,color:`#616E88`,fontFamily:`var(--ds-font-family-base)`,textTransform:`uppercase`,letterSpacing:`0.5px`},children:`With View Tabs`}),(0,s.jsx)(a,{mode:`single`,showViewTabs:!0,defaultMonth:p})]})]})}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'single',
    defaultMonth: new Date(2019, 5, 1)
  }
}`,...f.parameters?.docs?.source},description:{story:`Default calendar — single date selection. Click any date to select it.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Selected Date',
  render: () => {
    const [value, setValue] = useState<Date | null>(new Date(2019, 5, 24));
    return <Calendar mode="single" value={value} onChange={setValue} defaultMonth={new Date(2019, 5, 1)} />;
  }
}`,...p.parameters?.docs?.source},description:{story:`Single date selected — June 24, 2019.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Date Range',
  render: () => {
    const [start, setStart] = useState<Date | null>(new Date(2019, 5, 10));
    const [end, setEnd] = useState<Date | null>(new Date(2019, 5, 20));
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }}>
        <Calendar mode="range" rangeStart={start} rangeEnd={end} onRangeChange={(s, e) => {
        setStart(s);
        setEnd(e);
      }} defaultMonth={new Date(2019, 5, 1)} />
        <p style={{
        fontFamily: 'var(--ds-font-family-base)',
        fontSize: 12,
        color: '#616E88',
        margin: 0
      }}>
          {start ? \`\${start.toDateString()} → \${end ? end.toDateString() : '...'}\` : 'Click a date to start'}
        </p>
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:`Hover to preview; click to start a range, click again to end it.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Multi Date Select',
  render: () => {
    const [dates, setDates] = useState<Date[]>([new Date(2019, 5, 3), new Date(2019, 5, 7), new Date(2019, 5, 14), new Date(2019, 5, 21)]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }}>
        <Calendar mode="multi" selectedDates={dates} onMultiChange={setDates} defaultMonth={new Date(2019, 5, 1)} />
        <p style={{
        fontFamily: 'var(--ds-font-family-base)',
        fontSize: 12,
        color: '#616E88',
        margin: 0
      }}>
          {dates.length} date{dates.length !== 1 ? 's' : ''} selected
        </p>
      </div>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Multi date selection — toggle individual dates.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Weekend Identifier',
  args: {
    mode: 'single',
    highlightWeekends: true,
    defaultMonth: new Date(2019, 5, 1)
  }
}`,...g.parameters?.docs?.source},description:{story:`Weekends (Sa and Su) are highlighted in orange.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Day, Week & Month Tabs',
  args: {
    mode: 'single',
    showViewTabs: true,
    defaultMonth: new Date(2019, 5, 1)
  }
}`,..._.parameters?.docs?.source},description:{story:`Day / Week / Month view tabs shown at the bottom.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Month / Year Picker',
  render: () => {
    const [value, setValue] = useState<Date | null>(null);
    return <Calendar mode="single" value={value ?? undefined} onChange={setValue} defaultMonth={new Date(2019, 5, 1)} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Click the month/year label in the header to toggle the year + month picker overlay.'
      }
    }
  }
}`,...v.parameters?.docs?.source},description:{story:`Click the "June 2019" header to open the month/year picker, then select a month.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Dual Calendar Range',
  render: () => {
    const [start, setStart] = useState<Date | null>(new Date(2019, 5, 24));
    const [end, setEnd] = useState<Date | null>(new Date(2019, 6, 15));
    const handleRange = (s: Date | null, e: Date | null) => {
      setStart(s);
      setEnd(e);
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }}>
        <div style={{
        display: 'flex',
        gap: 1,
        background: '#D6D6E2',
        borderRadius: 8,
        overflow: 'hidden'
      }}>
          <Calendar mode="range" rangeStart={start} rangeEnd={end} onRangeChange={handleRange} defaultMonth={new Date(2019, 5, 1)} width={270} />
          <Calendar mode="range" rangeStart={start} rangeEnd={end} onRangeChange={handleRange} defaultMonth={new Date(2019, 6, 1)} width={270} />
        </div>
        <p style={{
        fontFamily: 'var(--ds-font-family-base)',
        fontSize: 12,
        color: '#616E88',
        margin: 0
      }}>
          {start?.toDateString()} → {end?.toDateString() ?? '…'}
        </p>
      </div>;
  }
}`,...y.parameters?.docs?.source},description:{story:`Two calendars side-by-side sharing the same range state — used for the Date Range preset.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Date of Month (1–31)',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('button')).toHaveLength(31);
    const second = canvas.getByRole('button', {
      name: '2',
      exact: true
    });
    const last = canvas.getByRole('button', {
      name: '31',
      exact: true
    });
    await expect(second).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(second);
    await expect(second).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(last);
    await expect(last).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByText('5, 16, 23, 31')).toBeVisible();
    last.focus();
    await userEvent.keyboard('{Enter}');
    await expect(last).toHaveAttribute('aria-pressed', 'false');
    await expect(canvas.getByText('5, 16, 23')).toBeVisible();
  },
  render: () => {
    const [selected, setSelected] = useState<number[]>([2, 5, 16, 23]);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }}>
        <Calendar mode="date-of-month" selectedDayNumbers={selected} onDayNumbersChange={setSelected} width={284} />
        <p style={{
        fontFamily: 'var(--ds-font-family-base)',
        fontSize: 12,
        color: '#616E88',
        margin: 0
      }}>
          {selected.slice().sort((a, b) => a - b).join(', ') || '—'}
        </p>
      </div>;
  }
}`,...b.parameters?.docs?.source},description:{story:`Date of Month picker — a 1–31 number grid for recurring monthly schedules.
No month/year header or navigation. Toggle individual day numbers.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'All Variants',
  render: () => {
    const [single, setSingle] = useState<Date | null>(new Date(2019, 5, 24));
    const [rStart, setRStart] = useState<Date | null>(new Date(2019, 5, 10));
    const [rEnd, setREnd] = useState<Date | null>(new Date(2019, 5, 20));
    const [multi, setMulti] = useState<Date[]>([new Date(2019, 5, 3), new Date(2019, 5, 7), new Date(2019, 5, 14)]);
    const [monthDays, setMonthDays] = useState<number[]>([2, 5, 16, 23]);
    const base = new Date(2019, 5, 1);
    return <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 24,
      alignItems: 'flex-start'
    }}>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>Single Select</p>
          <Calendar mode="single" value={single} onChange={setSingle} defaultMonth={base} />
        </div>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>Date Range</p>
          <Calendar mode="range" rangeStart={rStart} rangeEnd={rEnd} onRangeChange={(s, e) => {
          setRStart(s);
          setREnd(e);
        }} defaultMonth={base} />
        </div>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>Multi Select</p>
          <Calendar mode="multi" selectedDates={multi} onMultiChange={setMulti} defaultMonth={base} />
        </div>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>Date of Month (1–31)</p>
          <Calendar mode="date-of-month" selectedDayNumbers={monthDays} onDayNumbersChange={setMonthDays} width="fit-content" />
        </div>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>Weekend Highlight</p>
          <Calendar mode="single" highlightWeekends defaultMonth={base} />
        </div>
        <div>
          <p style={{
          margin: '0 0 6px',
          fontSize: 11,
          fontWeight: 600,
          color: '#616E88',
          fontFamily: 'var(--ds-font-family-base)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}>With View Tabs</p>
          <Calendar mode="single" showViewTabs defaultMonth={base} />
        </div>
      </div>;
  }
}`,...x.parameters?.docs?.source},description:{story:`All standalone variants side by side.`,...x.parameters?.docs?.description}}},f.play=void 0,p.play=void 0,m.play=void 0,h.play=void 0,g.play=void 0,_.play=void 0,v.play=void 0,y.play=void 0,b.play=void 0,x.play=void 0,S=[`Default`,`SelectedDate`,`DateRange`,`MultiDateSelect`,`WeekendIdentifier`,`WithViewTabs`,`MonthYearPicker`,`DualCalendarRange`,`DateOfMonthPicker`,`AllVariants`]}))();export{x as AllVariants,b as DateOfMonthPicker,m as DateRange,f as Default,y as DualCalendarRange,v as MonthYearPicker,h as MultiDateSelect,p as SelectedDate,g as WeekendIdentifier,_ as WithViewTabs,S as __namedExportsOrder,d as default};