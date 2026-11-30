import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{N as n}from"./iframe-B4eewg4l.js";import{t as r}from"./jsx-runtime-D-I7Lrue.js";import{A as i,At as a,B as o,Bt as s,Ct as c,D as l,Dt as u,E as ee,F as te,Ft as ne,G as re,Gt as ie,H as ae,Ht as oe,I as se,J as ce,Jt as le,K as ue,Kt as de,L as fe,Lt as d,M as f,N as p,O as m,Ot as pe,Q as h,R as me,Rt as g,St as he,Tt as ge,U as _e,Ut as ve,V as ye,Vt as be,W as xe,Wt as Se,X as Ce,Y as we,Yt as Te,Z as Ee,_,_t as De,a as Oe,at as ke,bt as Ae,c as je,ct as Me,d as Ne,dt as Pe,et as v,f as y,ft as Fe,g as b,gt as Ie,h as Le,ht as Re,i as ze,it as Be,j as Ve,jt as He,k as x,kt as Ue,l as S,lt as We,m as C,mt as Ge,n as w,nt as Ke,o as qe,ot as Je,p as T,pt as Ye,q as Xe,qt as Ze,r as E,rt as Qe,s as $e,st as et,t as D,tt,u as O,ut as nt,w as k,wt as rt,xt as it,yt as at,z as ot,zt as st}from"./Icons-BWE_fX_4.js";import{n as ct,t as lt}from"./Tooltip-IbuF4DKk.js";import{n as A,r as ut}from"./CrmCatalog-DmEfLl6k.js";import{i as dt,n as ft,r as j,t as M}from"./Icon-CayH-oLA.js";import{n as pt,t as mt}from"./Input-2fRGUyMs.js";import{n as ht,t as gt}from"./MessageBox-BjRzsQQZ.js";var _t=e((()=>{}));function vt({name:e,onFeedback:t}){async function n(){try{await navigator.clipboard.writeText(e),t({message:`Copied`,variant:`success`})}catch{t({message:`Could not copy ${e}. Please copy the ID below manually.`,variant:`error`})}}return(0,F.jsx)(`button`,{type:`button`,"aria-label":`Copy icon ID: ${e}`,className:`icon-gallery-copy`,title:`Copy icon ID`,onClick:n,style:{position:`absolute`,top:4,right:4,padding:5,display:`flex`,alignItems:`center`,justifyContent:`center`,border:`1px solid var(--ds-components-input-default-outline)`,borderRadius:4,background:`var(--ds-bg-common-card)`,color:`var(--ds-text-label)`,cursor:`pointer`},children:(0,F.jsxs)(`svg`,{width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,"aria-hidden":`true`,children:[(0,F.jsx)(`rect`,{x:`5.5`,y:`5.5`,width:`8`,height:`8`,rx:`1.5`}),(0,F.jsx)(`path`,{d:`M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2`})]})})}function N({label:e,children:t}){return(0,F.jsxs)(`div`,{style:bt,title:e,children:[t,(0,F.jsx)(`span`,{style:xt,children:e})]})}var P,F,I,L,R,z,yt,B,V,H,U,W,G,K,q,J,Y,X,bt,xt,Z,Q,$,St;e((()=>{P=t(n(),1),ht(),pt(),ft(),_t(),dt(),ut(),ct(),Te(),F=r(),{expect:I,userEvent:L,within:R}=__STORYBOOK_MODULE_TEST__,z=Object.keys(j).sort(),yt={title:`Design System/Foundations/Icons`,component:M,parameters:{layout:`centered`,docs:{description:{component:["Renders a design-system icon from the central registry (`iconMap.ts`).",`Source: crm-icon-library Figma file (node 91-19).`,`Icons: AlertError · AlertInfo · AlertSuccess · AlertWarning · Check · ChevronDownFilled · Close · CloseSmall · CompanyAvatar · CriteriaMinus · CriteriaPlus · Edit · GroupAvatar · HelpCircle · ImageAvatar · Info · Lock · More · ResizeHandle · Search · UserAvatar.`,"Line icons use `currentColor`. Alert icons use fixed Figma brand colors."].join(` `)}}},argTypes:{name:{control:`select`,options:z,description:"Icon to render — must match a key in `iconMap`",table:{category:`Core`}},size:{control:{type:`number`,min:12,max:64,step:4},description:`Width and height in px — icon scales proportionally`,table:{category:`Core`,defaultValue:{summary:`16`}}},className:{control:`text`,description:`CSS class applied to the SVG element (use for color via currentColor)`,table:{category:`Styling`}},title:{control:`text`,description:`Accessible label — applied as aria-label; turns the icon into role="img"`,table:{category:`Accessibility`}},"aria-label":{control:`text`,description:`Explicit aria-label — overrides title`,table:{category:`Accessibility`}},"aria-hidden":{control:`boolean`,description:`Override auto aria-hidden (true by default for decorative icons)`,table:{category:`Accessibility`}}},play:void 0},B={name:`Playground`,args:{name:`Info`,size:24},render:e=>(0,F.jsx)(`div`,{style:{color:`var(--ds-text-base)`},children:(0,F.jsx)(M,{...e})})},V={name:`Mobile and Email`,parameters:{controls:{disable:!0},docs:{description:{story:`Mobile and Email imported from the CRM Icon Help document (zcicn-mobile and zcicn-emails). Assets are bundled locally; no internal server is required at runtime. Shown at 16, 20, and 24px.`}}},render:()=>(0,F.jsx)(`div`,{style:{display:`flex`,gap:`var(--ds-line-height-base)`,color:`var(--ds-text-base)`,fontFamily:`var(--ds-font-family-base)`},children:[`Mobile`,`Email`].map(e=>(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`p`,{children:e}),(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--ds-line-height-base)`},children:[16,20,24].map(t=>(0,F.jsx)(M,{name:e,size:t,"aria-label":`${e} ${t}px`},t))}),(0,F.jsx)(M,{name:e,size:16})]},e))}),play:async({canvasElement:e})=>{let t=R(e);for(let e of[`Mobile`,`Email`])for(let n of[16,20,24]){let r=t.getByRole(`img`,{name:`${e} ${n}px`});await I(r).toHaveAttribute(`width`,String(n)),await I(r).toHaveAttribute(`height`,String(n)),await I(r.querySelector(`path`)).not.toBeNull(),await I(r.querySelector(`use`)).toBeNull()}await I(e.querySelectorAll(`svg[aria-hidden="true"]`)).toHaveLength(2)}},H={name:`Gallery`,parameters:{controls:{disable:!0}},render:function(){let[e,t]=(0,P.useState)(``),[n,r]=(0,P.useState)(0),[i,a]=(0,P.useState)(null);(0,P.useEffect)(()=>{if(!i)return;let e=window.setTimeout(()=>a(null),3e3);return()=>window.clearTimeout(e)},[i]);let o=e.trim().toLowerCase().split(/\s+/).filter(Boolean),s=z.filter(e=>{let t=A[e]?.keywords??``;return o.every(n=>`${e} ${t}`.toLowerCase().includes(n))}),c=s.slice(n*120,(n+1)*120);return(0,F.jsxs)(`div`,{style:{fontFamily:`var(--ds-font-family-base)`,width:`800px`,maxWidth:`100%`},children:[i&&(0,F.jsx)(gt,{variant:i.variant,message:i.message,onClose:()=>a(null),style:{position:`fixed`,top:20,left:`50%`,transform:`translateX(-50%)`,zIndex:1e4,maxWidth:`calc(100vw - 32px)`}}),(0,F.jsx)(mt,{type:`search`,label:`Search icons`,layout:`vertical`,width:`100%`,placeholder:`Search icons by name or keyword`,value:e,onChange:e=>{t(e.target.value),r(0)}}),(0,F.jsxs)(`p`,{role:`status`,style:{fontSize:`var(--ds-font-size-base)`,color:`var(--ds-text-label)`,marginBlock:`var(--ds-line-height-base)`},children:[s.length,` of `,z.length,` icons`]}),s.length===0&&(0,F.jsx)(`p`,{style:{color:`var(--ds-text-base)`},children:`No icons found. Try another name.`}),(0,F.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(88px, 1fr))`,gap:`8px`,width:`800px`,maxWidth:`100%`},children:c.map(e=>{let t=j[e],n=A[e],r=n?Math.min(1,64/Math.max(n.width,n.height)):1;return(0,F.jsx)(lt,{content:e,variant:`black`,wrapperStyle:{display:`block`,minWidth:0},children:(0,F.jsxs)(`div`,{className:`icon-gallery-tile`,tabIndex:0,"aria-label":e,style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,position:`relative`,width:`100%`,aspectRatio:`1`,boxSizing:`border-box`,padding:`8px`,border:`1px solid var(--ds-components-input-default-outline)`,borderRadius:`8px`,background:`var(--ds-bg-common-card)`,color:`var(--ds-text-base)`,cursor:`default`,transition:`background 120ms`},children:[(0,F.jsx)(t,{width:n?n.width*r:void 0,height:n?n.height*r:void 0,"aria-hidden":`true`,style:{flexShrink:0,maxWidth:64,maxHeight:64,objectFit:`contain`}}),(0,F.jsx)(vt,{name:e,onFeedback:a})]})},e)})}),(0,F.jsxs)(`nav`,{"aria-label":`Icon gallery pages`,style:{display:`flex`,gap:16,alignItems:`center`,marginTop:16},children:[(0,F.jsx)(`button`,{type:`button`,disabled:n===0,onClick:()=>r(e=>e-1),children:`Previous`}),(0,F.jsxs)(`span`,{children:[`Page `,n+1,` of `,Math.max(1,Math.ceil(s.length/120))]}),(0,F.jsx)(`button`,{type:`button`,disabled:(n+1)*120>=s.length,onClick:()=>r(e=>e+1),children:`Next`})]})]})}},U={...H,name:`Gallery Search`,play:async({canvasElement:e})=>{let t=R(e),n=t.getByRole(`searchbox`,{name:`Search icons`});await L.type(n,`  mObIlE  `);let r=t.getByLabelText(`Mobile`,{exact:!0}),i=R(r).getByRole(`button`,{name:`Copy icon ID: Mobile`});await I(r).toHaveTextContent(``),await I(i).toHaveStyle({opacity:`0`});let a=r.getBoundingClientRect();await I(a.width).toBeCloseTo(a.height,1),r.focus(),await I(i).toHaveStyle({opacity:`1`}),await L.click(n),await I(i).toHaveStyle({opacity:`0`}),await I(t.queryByText(`Email`,{exact:!0})).not.toBeInTheDocument(),await L.clear(n),await L.type(n,`no-matching-icon`),await I(t.getByText(`No icons found. Try another name.`)).toBeVisible(),await L.clear(n),await L.type(n,`CrmArrowBack`);let o=t.getByLabelText(`CrmArrowBack`,{exact:!0}).querySelector(`svg`);await I(o).toHaveAttribute(`width`,String(A.CrmArrowBack.width)),await I(o).toHaveAttribute(`height`,String(A.CrmArrowBack.height));let s=z.find(e=>{let t=A[e];return t&&Math.max(t.width,t.height)>64});if(s){await L.clear(n),await L.type(n,s);let e=t.getByLabelText(s,{exact:!0}).querySelector(`svg`).getBoundingClientRect();await I(Math.max(e.width,e.height)).toBeLessThanOrEqual(64);let r=A[s];await I(e.width/e.height).toBeCloseTo(r.width/r.height,1)}await L.clear(n),await L.type(n,`arrow sort`);let c=t.getByLabelText(`CrmArrowSort`,{exact:!0});await I(c).toHaveTextContent(``);let l=R(c).getByRole(`button`,{name:`Copy icon ID: CrmArrowSort`});await I(l).toHaveStyle({opacity:`0`}),await L.hover(c),c.focus(),await I(l).toHaveStyle({opacity:`1`});let u=await R(e.ownerDocument.body).findByRole(`tooltip`);await I(u).toBeVisible(),await I(u).toHaveTextContent(`CrmArrowSort`),await L.unhover(c),await L.clear(n),await L.type(n,`Email`),await I(t.getByLabelText(`Email`,{exact:!0})).toHaveTextContent(``),await L.clear(n),await I(t.getByRole(`status`)).toHaveTextContent(`${z.length} of ${z.length} icons`)}},W={...H,name:`Gallery Copy`,play:async({canvasElement:e})=>{let t=R(e),n=t.getByRole(`searchbox`,{name:`Search icons`});await L.type(n,`Mobile`);let r=Object.getOwnPropertyDescriptor(navigator,`clipboard`),i=``;Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:async e=>{i=e}}});try{let e=t.getByRole(`button`,{name:`Copy icon ID: Mobile`,exact:!0}),n=e.innerHTML;e.focus(),await L.click(e),await I(i).toBe(`Mobile`),await I(t.getByText(`Copied`,{exact:!0})).toBeVisible(),await I(e.innerHTML).toBe(n),await L.click(t.getByRole(`button`,{name:`Dismiss`,exact:!0})),await I(t.queryByText(`Copied`,{exact:!0})).not.toBeInTheDocument(),Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:async()=>{throw Error(`Clipboard denied`)}}}),e.focus(),await L.click(e),await I(t.getByText(`Could not copy Mobile. Please copy the ID below manually.`)).toBeVisible()}finally{r?Object.defineProperty(navigator,"clipboard",r):Reflect.deleteProperty(navigator,`clipboard`)}}},G={name:`Size Scale`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`24px`,color:`var(--ds-text-base)`,fontFamily:`var(--ds-font-family-base)`},children:[12,16,20,24,32,48].map(e=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(M,{name:`Info`,size:e}),(0,F.jsxs)(`span`,{style:{fontSize:`11px`,color:`var(--ds-text-label)`},children:[e,`px`]})]},e))})},K={name:`Color Inheritance`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`20px`,fontFamily:`var(--ds-font-family-base)`},children:[[`var(--ds-text-base)`,`Base`],[`var(--ds-text-label)`,`Label`],[`#5464F2`,`Primary`],[`#FF5D5A`,`Error`],[`#F5A623`,`Warning`],[`#2ECC71`,`Success`]].map(([e,t])=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`,color:e},children:[(0,F.jsx)(M,{name:`Lock`,size:20}),(0,F.jsx)(`span`,{style:{fontSize:`11px`},children:t})]},t))})},q={name:`Alert Icons`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`24px`,fontFamily:`var(--ds-font-family-base)`},children:[[E,`AlertSuccess`,`#12AA67`],[D,`AlertError`,`#FF5D5A`],[ze,`AlertWarning`,`#F18E0A`],[w,`AlertInfo`,`#24CBB7`]].map(([e,t,n])=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(e,{}),(0,F.jsx)(`span`,{style:{fontSize:`11px`,color:`var(--ds-text-label)`,textAlign:`center`},children:t}),(0,F.jsx)(`span`,{style:{fontSize:`10px`,color:n,fontWeight:600},children:n})]},t))})},J={name:`Line Icons`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`24px`,fontFamily:`var(--ds-font-family-base)`,color:`var(--ds-text-base)`},children:[[S,`Check`,11],[O,`ChevronDownFilled`,10],[y,`Close`,8],[T,`CloseSmall`,8],[b,`CriteriaMinus`,16],[_,`CriteriaPlus`,16],[k,`Edit`,12],[x,`HelpCircle`,16],[f,`Info`,18],[p,`Lock`,16],[h,`More`,16],[v,`ResizeHandle`,10],[a,`Search`,14]].map(([e,t,n])=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(e,{width:n,height:n}),(0,F.jsx)(`span`,{style:{fontSize:`11px`,color:`var(--ds-text-label)`,textAlign:`center`},children:t})]},t))})},Y={name:`Avatar Icons`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(`div`,{style:{fontFamily:`var(--ds-font-family-base)`,display:`flex`,flexDirection:`column`,gap:`20px`},children:[(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`24px`},children:[[d,`UserAvatar`],[l,`GroupAvatar`],[C,`CompanyAvatar`],[i,`ImageAvatar`]].map(([e,t])=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(e,{width:48,height:48}),(0,F.jsx)(`span`,{style:{fontSize:`11px`,color:`var(--ds-text-label)`,textAlign:`center`},children:t})]},t))}),(0,F.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`24px`},children:[[g,`UserAvatarDark`],[m,`GroupAvatarDark`],[Le,`CompanyAvatarDark`],[Ve,`ImageAvatarDark`]].map(([e,t])=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(e,{width:48,height:48}),(0,F.jsx)(`span`,{style:{fontSize:`11px`,color:`var(--ds-text-label)`,textAlign:`center`},children:t})]},t))})]})},X={name:`Accessibility`,parameters:{controls:{disable:!0}},render:()=>(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,fontFamily:`var(--ds-font-family-base)`,fontSize:`14px`,color:`var(--ds-text-base)`},children:[(0,F.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(M,{name:`Info`,size:16}),(0,F.jsx)(`span`,{children:`Decorative — aria-hidden="true" applied automatically (no label needed)`})]}),(0,F.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(M,{name:`Lock`,size:16,"aria-label":`Locked`}),(0,F.jsx)(`span`,{children:`Meaningful — role="img" aria-label="Locked" (screen readers announce it)`})]}),(0,F.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,F.jsx)(M,{name:`Search`,size:16,title:`Search records`}),(0,F.jsx)(`span`,{children:`Meaningful via title — same effect as aria-label`})]})]})},bt={display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,gap:`10px`,padding:`18px 8px 12px`,border:`1px solid var(--ds-components-input-default-outline)`,borderRadius:`8px`,background:`var(--ds-bg-common-card)`,cursor:`default`},xt={fontSize:`10px`,color:`var(--ds-text-label)`,textAlign:`center`,lineHeight:`13px`,wordBreak:`break-word`,maxWidth:`80px`},Z={display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(96px, 1fr))`,gap:`8px`},Q={fontSize:`11px`,fontWeight:600,color:`var(--ds-text-label)`,letterSpacing:`0.06em`,textTransform:`uppercase`,marginBottom:`10px`,marginTop:`28px`},$={name:`All Icons`,parameters:{controls:{disable:!0},layout:`padded`},render:()=>(0,F.jsxs)(`div`,{style:{fontFamily:`var(--ds-font-family-base)`,maxWidth:`960px`,color:`var(--ds-text-base)`},children:[(0,F.jsx)(`div`,{style:Q,children:`Utility`}),(0,F.jsx)(`div`,{style:Z,children:[[`Info`,(0,F.jsx)(f,{width:18,height:18},`i`)],[`Lock`,(0,F.jsx)(p,{width:16,height:16},`l`)],[`Search`,(0,F.jsx)(a,{width:14,height:14},`s`)],[`More`,(0,F.jsx)(h,{width:16,height:16},`m`)],[`Check`,(0,F.jsx)(S,{width:11,height:8},`ch`)],[`ChevronDownFilled`,(0,F.jsx)(O,{width:10,height:5},`cdf`)],[`ChevronUp`,(0,F.jsx)(Ne,{width:10,height:5},`cu`)],[`Edit`,(0,F.jsx)(k,{width:12,height:12},`e`)],[`Close`,(0,F.jsx)(y,{width:8,height:8},`cl`)],[`CloseSmall`,(0,F.jsx)(T,{width:8,height:8},`cs`)],[`ResizeHandle`,(0,F.jsx)(v,{width:10,height:10},`r`)],[`CriteriaMinus`,(0,F.jsx)(b,{width:16,height:16},`cm`)],[`CriteriaPlus`,(0,F.jsx)(_,{width:16,height:16},`cp`)],[`HelpCircle`,(0,F.jsx)(x,{width:16,height:16},`hc`)],[`Folder`,(0,F.jsx)(ee,{width:16,height:14},`fo`)],[`SidebarCollapse`,(0,F.jsx)(ne,{width:16,height:16},`sc`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`Alert`}),(0,F.jsx)(`div`,{style:Z,children:[[`AlertSuccess`,(0,F.jsx)(E,{width:22,height:22},`as`)],[`AlertError`,(0,F.jsx)(D,{width:22,height:22},`ae`)],[`AlertWarning`,(0,F.jsx)(ze,{width:22,height:22},`aw`)],[`AlertInfo`,(0,F.jsx)(w,{width:22,height:22},`ai`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`Avatar`}),(0,F.jsx)(`div`,{style:Z,children:[[`UserAvatar`,(0,F.jsx)(d,{width:40,height:40},`ua`)],[`GroupAvatar`,(0,F.jsx)(l,{width:40,height:40},`ga`)],[`CompanyAvatar`,(0,F.jsx)(C,{width:40,height:40},`ca`)],[`ImageAvatar`,(0,F.jsx)(i,{width:40,height:40},`ima`)],[`UserAvatarDark`,(0,F.jsx)(g,{width:40,height:40},`uad`)],[`GroupAvatarDark`,(0,F.jsx)(m,{width:40,height:40},`gad`)],[`CompanyAvatarDark`,(0,F.jsx)(Le,{width:40,height:40},`cad`)],[`ImageAvatarDark`,(0,F.jsx)(Ve,{width:40,height:40},`iad`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`Module`}),(0,F.jsx)(`div`,{style:Z,children:[[`Home`,(0,F.jsx)(xe,{width:16,height:15},`mh`)],[`Analytics`,(0,F.jsx)(fe,{width:17,height:16},`man`)],[`Reports`,(0,F.jsx)(we,{width:16,height:16},`mr`)],[`Leads`,(0,F.jsx)(re,{width:16,height:16},`ml`)],[`Contacts`,(0,F.jsx)(ot,{width:16,height:16},`mc`)],[`Accounts`,(0,F.jsx)(te,{width:17,height:16},`mac`)],[`Deals`,(0,F.jsx)(ye,{width:16,height:16},`md`)],[`Forecasts`,(0,F.jsx)(_e,{width:16,height:16},`mf`)],[`Products`,(0,F.jsx)(ce,{width:16,height:16},`mp`)],[`Cases`,(0,F.jsx)(me,{width:18,height:16},`mca`)],[`Solutions`,(0,F.jsx)(Ee,{width:17,height:16},`ms`)],[`Activities`,(0,F.jsx)(se,{width:16,height:16},`ma`)],[`Meeting`,(0,F.jsx)(ue,{width:16,height:18},`mm`)],[`Docs`,(0,F.jsx)(ae,{width:16,height:16},`mdo`)],[`Social`,(0,F.jsx)(Ce,{width:16,height:16},`mso`)],[`Custom`,(0,F.jsx)(o,{width:16,height:16},`mcu`)],[`My Jobs`,(0,F.jsx)(Xe,{width:16,height:16},`mmj`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`Top Bar`}),(0,F.jsx)(`div`,{style:Z,children:[[`Bell`,(0,F.jsx)(qe,{width:18,height:18},`bl`)],[`Calendar`,(0,F.jsx)(je,{width:18,height:18},`cl`)],[`Settings`,(0,F.jsx)(He,{width:18,height:18},`sg`)],[`BentoMenu`,(0,F.jsx)($e,{width:16,height:16},`bm`)],[`ZiaAI`,(0,F.jsx)(le,{width:21,height:20},`za`)],[`AppMarket`,(0,F.jsx)(Oe,{width:18,height:17},`am`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`WMS Bar`}),(0,F.jsx)(`div`,{style:Z,children:[[`WmsMotivator`,(0,F.jsx)(ve,{width:14,height:14},`mo`)],[`WmsReminder`,(0,F.jsx)(ie,{width:16,height:15},`ac`)],[`WmsZia`,(0,F.jsx)(Ze,{width:17,height:13},`zi`)],[`WmsComment`,(0,F.jsx)(oe,{width:14,height:14},`co`)],[`WmsAnnouncements`,(0,F.jsx)(st,{width:13,height:17},`an`)],[`WmsChat`,(0,F.jsx)(be,{width:14,height:14},`wc`)],[`WmsChannel`,(0,F.jsx)(s,{width:14,height:14},`wch`)],[`WmsNotes`,(0,F.jsx)(Se,{width:13,height:15},`wn`)],[`WmsUsers`,(0,F.jsx)(de,{width:14,height:14},`wu`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))}),(0,F.jsx)(`div`,{style:Q,children:`Rich Text Editor`}),(0,F.jsx)(`div`,{style:Z,children:[[`RtBold`,(0,F.jsx)(et,{width:16,height:16},`rb`)],[`RtItalic`,(0,F.jsx)(Ae,{width:16,height:16},`ri`)],[`RtUnderline`,(0,F.jsx)(pe,{width:16,height:16},`ru`)],[`RtStrikethrough`,(0,F.jsx)(rt,{width:16,height:16},`rs`)],[`RtSubscript`,(0,F.jsx)(ge,{width:16,height:16},`rss`)],[`RtFontColor`,(0,F.jsx)(Ie,{width:16,height:16},`rfc`)],[`RtBgColor`,(0,F.jsx)(ke,{width:16,height:16},`rbc`)],[`RtAlignLeft`,(0,F.jsx)(Qe,{width:16,height:16},`ral`)],[`RtAlignCenter`,(0,F.jsx)(tt,{width:16,height:16},`rac`)],[`RtAlignRight`,(0,F.jsx)(Be,{width:16,height:16},`rar`)],[`RtAlignJustify`,(0,F.jsx)(Ke,{width:16,height:16},`raj`)],[`RtBulletList`,(0,F.jsx)(Me,{width:16,height:16},`rbl`)],[`RtIndentRight`,(0,F.jsx)(at,{width:16,height:16},`rir`)],[`RtLineHeight`,(0,F.jsx)(it,{width:16,height:16},`rlh`)],[`RtImage`,(0,F.jsx)(De,{width:16,height:16},`rim`)],[`RtUnlink`,(0,F.jsx)(Ue,{width:16,height:16},`run`)],[`RtTable`,(0,F.jsx)(u,{width:16,height:16},`rt`)],[`RtEvenHeight`,(0,F.jsx)(Ge,{width:16,height:16},`reh`)],[`RtBlockquote`,(0,F.jsx)(Je,{width:16,height:16},`rbq`)],[`RtCode`,(0,F.jsx)(Pe,{width:16,height:16},`rc`)],[`RtSpellCheck`,(0,F.jsx)(c,{width:16,height:16},`rsc`)],[`RtQuote`,(0,F.jsx)(he,{width:16,height:16},`rq`)],[`RtChecklist`,(0,F.jsx)(We,{width:16,height:16},`rcl`)],[`RtCopyright`,(0,F.jsx)(Fe,{width:16,height:16},`rco`)],[`RtClearFormat`,(0,F.jsx)(nt,{width:16,height:16},`rcf`)],[`RtExpand`,(0,F.jsx)(Re,{width:12,height:12},`re`)],[`RtEmoji`,(0,F.jsx)(Ye,{width:16,height:16},`rem`)]].map(([e,t])=>(0,F.jsx)(N,{label:e,children:t},e))})]})},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  args: {
    name: 'Info',
    size: 24
  },
  render: args => <div style={{
    color: 'var(--ds-text-base)'
  }}>
      <Icon {...args} />
    </div>
}`,...B.parameters?.docs?.source},description:{story:`Interactive playground — use the controls panel to change the icon name and size.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Mobile and Email',
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: 'Mobile and Email imported from the CRM Icon Help document (zcicn-mobile and zcicn-emails). Assets are bundled locally; no internal server is required at runtime. Shown at 16, 20, and 24px.'
      }
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--ds-line-height-base)',
    color: 'var(--ds-text-base)',
    fontFamily: 'var(--ds-font-family-base)'
  }}>
      {(['Mobile', 'Email'] as const).map(name => <div key={name}>
          <p>{name}</p>
          <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--ds-line-height-base)'
      }}>
            {[16, 20, 24].map(size => <Icon key={size} name={name} size={size} aria-label={\`\${name} \${size}px\`} />)}
          </div>
          <Icon name={name} size={16} />
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const name of ['Mobile', 'Email']) {
      for (const size of [16, 20, 24]) {
        const icon = canvas.getByRole('img', {
          name: \`\${name} \${size}px\`
        });
        await expect(icon).toHaveAttribute('width', String(size));
        await expect(icon).toHaveAttribute('height', String(size));
        await expect(icon.querySelector('path')).not.toBeNull();
        await expect(icon.querySelector('use')).toBeNull();
      }
    }
    await expect(canvasElement.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
  }
}`,...V.parameters?.docs?.source},description:{story:`Only the two requested icons from the CRM Icon Help document.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Gallery',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function GalleryRender() {
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(0);
    const [feedback, setFeedback] = useState<CopyFeedback | null>(null);
    useEffect(() => {
      if (!feedback) return;
      const timeout = window.setTimeout(() => setFeedback(null), 3000);
      return () => window.clearTimeout(timeout);
    }, [feedback]);
    const pageSize = 120;
    const terms = query.trim().toLowerCase().split(/\\s+/).filter(Boolean);
    const filteredIcons = galleryIcons.filter(name => {
      const keywords = crmIconMetadata[name]?.keywords ?? '';
      return terms.every(term => \`\${name} \${keywords}\`.toLowerCase().includes(term));
    });
    const shownIcons = filteredIcons.slice(page * pageSize, (page + 1) * pageSize);
    return <div style={{
      fontFamily: 'var(--ds-font-family-base)',
      width: '800px',
      maxWidth: '100%'
    }}>
      {feedback && <MessageBox variant={feedback.variant} message={feedback.message} onClose={() => setFeedback(null)} style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10000,
        maxWidth: 'calc(100vw - 32px)'
      }} />}
      <Input type="search" label="Search icons" layout="vertical" width="100%" placeholder="Search icons by name or keyword" value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(event.target.value);
        setPage(0);
      }} />
      <p role="status" style={{
        fontSize: 'var(--ds-font-size-base)',
        color: 'var(--ds-text-label)',
        marginBlock: 'var(--ds-line-height-base)'
      }}>
        {filteredIcons.length} of {galleryIcons.length} icons
      </p>
      {filteredIcons.length === 0 && <p style={{
        color: 'var(--ds-text-base)'
      }}>No icons found. Try another name.</p>}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))',
        gap: '8px',
        width: '800px',
        maxWidth: '100%'
      }}>
        {shownIcons.map(name => {
          const GalleryIcon = iconMap[name];
          const dimensions = crmIconMetadata[name];
          const scale = dimensions ? Math.min(1, 64 / Math.max(dimensions.width, dimensions.height)) : 1;
          return <Tooltip key={name} content={name} variant="black" wrapperStyle={{
            display: 'block',
            minWidth: 0
          }}>
          <div className="icon-gallery-tile" tabIndex={0} aria-label={name} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              width: '100%',
              aspectRatio: '1',
              boxSizing: 'border-box',
              padding: '8px',
              border: '1px solid var(--ds-components-input-default-outline)',
              borderRadius: '8px',
              background: 'var(--ds-bg-common-card)',
              color: 'var(--ds-text-base)',
              cursor: 'default',
              transition: 'background 120ms'
            }}>
            <GalleryIcon width={dimensions ? dimensions.width * scale : undefined} height={dimensions ? dimensions.height * scale : undefined} aria-hidden="true" style={{
                flexShrink: 0,
                maxWidth: 64,
                maxHeight: 64,
                objectFit: 'contain'
              }} />
            <CopyIconId name={name} onFeedback={setFeedback} />
          </div>
          </Tooltip>;
        })}
      </div>
      <nav aria-label="Icon gallery pages" style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        marginTop: 16
      }}>
        <button type="button" disabled={page === 0} onClick={() => setPage(value => value - 1)}>Previous</button>
        <span>Page {page + 1} of {Math.max(1, Math.ceil(filteredIcons.length / pageSize))}</span>
        <button type="button" disabled={(page + 1) * pageSize >= filteredIcons.length} onClick={() => setPage(value => value + 1)}>Next</button>
      </nav>
    </div>;
  }
}`,...H.parameters?.docs?.source},description:{story:`All registered icons displayed in a responsive grid.
Automatically reflects iconMap — add a new entry there and it appears here.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...Gallery,
  name: 'Gallery Search',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', {
      name: 'Search icons'
    });
    await userEvent.type(search, '  mObIlE  ');
    const mobileTile = canvas.getByLabelText('Mobile', {
      exact: true
    });
    const mobileCopy = within(mobileTile).getByRole('button', {
      name: 'Copy icon ID: Mobile'
    });
    await expect(mobileTile).toHaveTextContent('');
    await expect(mobileCopy).toHaveStyle({
      opacity: '0'
    });
    const tileBounds = mobileTile.getBoundingClientRect();
    await expect(tileBounds.width).toBeCloseTo(tileBounds.height, 1);
    mobileTile.focus();
    await expect(mobileCopy).toHaveStyle({
      opacity: '1'
    });
    await userEvent.click(search);
    await expect(mobileCopy).toHaveStyle({
      opacity: '0'
    });
    await expect(canvas.queryByText('Email', {
      exact: true
    })).not.toBeInTheDocument();
    await userEvent.clear(search);
    await userEvent.type(search, 'no-matching-icon');
    await expect(canvas.getByText('No icons found. Try another name.')).toBeVisible();
    await userEvent.clear(search);
    await userEvent.type(search, 'CrmArrowBack');
    const nativeIcon = canvas.getByLabelText('CrmArrowBack', {
      exact: true
    }).querySelector('svg');
    await expect(nativeIcon).toHaveAttribute('width', String(crmIconMetadata.CrmArrowBack.width));
    await expect(nativeIcon).toHaveAttribute('height', String(crmIconMetadata.CrmArrowBack.height));
    const largeName = galleryIcons.find(name => {
      const dimensions = crmIconMetadata[name];
      return dimensions && Math.max(dimensions.width, dimensions.height) > 64;
    });
    if (largeName) {
      await userEvent.clear(search);
      await userEvent.type(search, largeName);
      const largeIcon = canvas.getByLabelText(largeName, {
        exact: true
      }).querySelector('svg')!;
      const bounds = largeIcon.getBoundingClientRect();
      await expect(Math.max(bounds.width, bounds.height)).toBeLessThanOrEqual(64);
      const dimensions = crmIconMetadata[largeName];
      await expect(bounds.width / bounds.height).toBeCloseTo(dimensions.width / dimensions.height, 1);
    }
    await userEvent.clear(search);
    await userEvent.type(search, 'arrow sort');
    const tile = canvas.getByLabelText('CrmArrowSort', {
      exact: true
    });
    await expect(tile).toHaveTextContent('');
    const copyButton = within(tile).getByRole('button', {
      name: 'Copy icon ID: CrmArrowSort'
    });
    await expect(copyButton).toHaveStyle({
      opacity: '0'
    });
    await userEvent.hover(tile);
    tile.focus();
    await expect(copyButton).toHaveStyle({
      opacity: '1'
    });
    const tooltip = await within(canvasElement.ownerDocument.body).findByRole('tooltip');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveTextContent('CrmArrowSort');
    await userEvent.unhover(tile);
    await userEvent.clear(search);
    await userEvent.type(search, 'Email');
    await expect(canvas.getByLabelText('Email', {
      exact: true
    })).toHaveTextContent('');
    await userEvent.clear(search);
    await expect(canvas.getByRole('status')).toHaveTextContent(\`\${galleryIcons.length} of \${galleryIcons.length} icons\`);
  }
}`,...U.parameters?.docs?.source},description:{story:`Search checks run separately so browsing Gallery never types automatically.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...Gallery,
  name: 'Gallery Copy',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByRole('searchbox', {
      name: 'Search icons'
    });
    await userEvent.type(search, 'Mobile');
    const clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    let copied = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          copied = value;
        }
      }
    });
    try {
      const copyButton = canvas.getByRole('button', {
        name: 'Copy icon ID: Mobile',
        exact: true
      });
      const copyArtwork = copyButton.innerHTML;
      copyButton.focus();
      await userEvent.click(copyButton);
      await expect(copied).toBe('Mobile');
      await expect(canvas.getByText('Copied', {
        exact: true
      })).toBeVisible();
      await expect(copyButton.innerHTML).toBe(copyArtwork);
      await userEvent.click(canvas.getByRole('button', {
        name: 'Dismiss',
        exact: true
      }));
      await expect(canvas.queryByText('Copied', {
        exact: true
      })).not.toBeInTheDocument();
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw new Error('Clipboard denied');
          }
        }
      });
      copyButton.focus();
      await userEvent.click(copyButton);
      await expect(canvas.getByText('Could not copy Mobile. Please copy the ID below manually.')).toBeVisible();
    } finally {
      if (clipboardDescriptor) Object.defineProperty(navigator, 'clipboard', clipboardDescriptor);else Reflect.deleteProperty(navigator, 'clipboard');
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Size Scale',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    color: 'var(--ds-text-base)',
    fontFamily: 'var(--ds-font-family-base)'
  }}>
      {([12, 16, 20, 24, 32, 48] as const).map(size => <div key={size} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px'
    }}>
          <Icon name="Info" size={size} />
          <span style={{
        fontSize: '11px',
        color: 'var(--ds-text-label)'
      }}>{size}px</span>
        </div>)}
    </div>
}`,...G.parameters?.docs?.source},description:{story:`Common size steps — 12 · 16 · 20 · 24 · 32 · 48.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Color Inheritance',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    fontFamily: 'var(--ds-font-family-base)'
  }}>
      {([['var(--ds-text-base)', 'Base'], ['var(--ds-text-label)', 'Label'], ['#5464F2', 'Primary'], ['#FF5D5A', 'Error'], ['#F5A623', 'Warning'], ['#2ECC71', 'Success']] as const).map(([color, label]) => <div key={label} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
      color
    }}>
          <Icon name="Lock" size={20} />
          <span style={{
        fontSize: '11px'
      }}>{label}</span>
        </div>)}
    </div>
}`,...K.parameters?.docs?.source},description:{story:"Icons inherit `currentColor` — wrap with any color to change them.",...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Alert Icons',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    fontFamily: 'var(--ds-font-family-base)'
  }}>
      {([[AlertSuccess, 'AlertSuccess', '#12AA67'], [AlertError, 'AlertError', '#FF5D5A'], [AlertWarning, 'AlertWarning', '#F18E0A'], [AlertInfo, 'AlertInfo', '#24CBB7']] as const).map(([Comp, label, color]) => <div key={label} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px'
    }}>
          <Comp />
          <span style={{
        fontSize: '11px',
        color: 'var(--ds-text-label)',
        textAlign: 'center'
      }}>{label}</span>
          <span style={{
        fontSize: '10px',
        color,
        fontWeight: 600
      }}>{color}</span>
        </div>)}
    </div>
}`,...q.parameters?.docs?.source},description:{story:"Alert icons use hardcoded brand colors matching the Figma design. They cannot be recolored via CSS `color`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Line Icons',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    fontFamily: 'var(--ds-font-family-base)',
    color: 'var(--ds-text-base)'
  }}>
      {([[Check, 'Check', 11], [ChevronDownFilled, 'ChevronDownFilled', 10], [Close, 'Close', 8], [CloseSmall, 'CloseSmall', 8], [CriteriaMinus, 'CriteriaMinus', 16], [CriteriaPlus, 'CriteriaPlus', 16], [Edit, 'Edit', 12], [HelpCircle, 'HelpCircle', 16], [Info, 'Info', 18], [Lock, 'Lock', 16], [More, 'More', 16], [ResizeHandle, 'ResizeHandle', 10], [Search, 'Search', 14]] as const).map(([Comp, label, size]) => <div key={label} style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px'
    }}>
          <Comp width={size} height={size} />
          <span style={{
        fontSize: '11px',
        color: 'var(--ds-text-label)',
        textAlign: 'center'
      }}>{label}</span>
        </div>)}
    </div>
}`,...J.parameters?.docs?.source},description:{story:"Small line icons that inherit color from `currentColor`.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Avatar Icons',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    fontFamily: 'var(--ds-font-family-base)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px'
    }}>
        {([[UserAvatar, 'UserAvatar'], [GroupAvatar, 'GroupAvatar'], [CompanyAvatar, 'CompanyAvatar'], [ImageAvatar, 'ImageAvatar']] as const).map(([Comp, label]) => <div key={label} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px'
      }}>
            <Comp width={48} height={48} />
            <span style={{
          fontSize: '11px',
          color: 'var(--ds-text-label)',
          textAlign: 'center'
        }}>{label}</span>
          </div>)}
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '24px'
    }}>
        {([[UserAvatarDark, 'UserAvatarDark'], [GroupAvatarDark, 'GroupAvatarDark'], [CompanyAvatarDark, 'CompanyAvatarDark'], [ImageAvatarDark, 'ImageAvatarDark']] as const).map(([Comp, label]) => <div key={label} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px'
      }}>
            <Comp width={48} height={48} />
            <span style={{
          fontSize: '11px',
          color: 'var(--ds-text-label)',
          textAlign: 'center'
        }}>{label}</span>
          </div>)}
      </div>
    </div>
}`,...Y.parameters?.docs?.source},description:{story:`Avatar placeholder icons — fixed Figma colors, not recolorable via currentColor.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Accessibility',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    fontFamily: 'var(--ds-font-family-base)',
    fontSize: '14px',
    color: 'var(--ds-text-base)'
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
        <Icon name="Info" size={16} />
        <span>Decorative — aria-hidden="true" applied automatically (no label needed)</span>
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
        <Icon name="Lock" size={16} aria-label="Locked" />
        <span>Meaningful — role="img" aria-label="Locked" (screen readers announce it)</span>
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
        <Icon name="Search" size={16} title="Search records" />
        <span>Meaningful via title — same effect as aria-label</span>
      </div>
    </div>
}`,...X.parameters?.docs?.source},description:{story:`Decorative icons get aria-hidden="true" automatically. Meaningful icons need a label.`,...X.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'All Icons',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'padded'
  },
  render: () => <div style={{
    fontFamily: 'var(--ds-font-family-base)',
    maxWidth: '960px',
    color: 'var(--ds-text-base)'
  }}>

      {/* ── Utility ── */}
      <div style={SECTION_LABEL_STYLE}>Utility</div>
      <div style={GRID_STYLE}>
        {([['Info', <Info key="i" width={18} height={18} />], ['Lock', <Lock key="l" width={16} height={16} />], ['Search', <Search key="s" width={14} height={14} />], ['More', <More key="m" width={16} height={16} />], ['Check', <Check key="ch" width={11} height={8} />], ['ChevronDownFilled', <ChevronDownFilled key="cdf" width={10} height={5} />], ['ChevronUp', <ChevronUp key="cu" width={10} height={5} />], ['Edit', <Edit key="e" width={12} height={12} />], ['Close', <Close key="cl" width={8} height={8} />], ['CloseSmall', <CloseSmall key="cs" width={8} height={8} />], ['ResizeHandle', <ResizeHandle key="r" width={10} height={10} />], ['CriteriaMinus', <CriteriaMinus key="cm" width={16} height={16} />], ['CriteriaPlus', <CriteriaPlus key="cp" width={16} height={16} />], ['HelpCircle', <HelpCircle key="hc" width={16} height={16} />], ['Folder', <Folder key="fo" width={16} height={14} />], ['SidebarCollapse', <SidebarCollapse key="sc" width={16} height={16} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── Alert ── */}
      <div style={SECTION_LABEL_STYLE}>Alert</div>
      <div style={GRID_STYLE}>
        {([['AlertSuccess', <AlertSuccess key="as" width={22} height={22} />], ['AlertError', <AlertError key="ae" width={22} height={22} />], ['AlertWarning', <AlertWarning key="aw" width={22} height={22} />], ['AlertInfo', <AlertInfo key="ai" width={22} height={22} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── Avatar ── */}
      <div style={SECTION_LABEL_STYLE}>Avatar</div>
      <div style={GRID_STYLE}>
        {([['UserAvatar', <UserAvatar key="ua" width={40} height={40} />], ['GroupAvatar', <GroupAvatar key="ga" width={40} height={40} />], ['CompanyAvatar', <CompanyAvatar key="ca" width={40} height={40} />], ['ImageAvatar', <ImageAvatar key="ima" width={40} height={40} />], ['UserAvatarDark', <UserAvatarDark key="uad" width={40} height={40} />], ['GroupAvatarDark', <GroupAvatarDark key="gad" width={40} height={40} />], ['CompanyAvatarDark', <CompanyAvatarDark key="cad" width={40} height={40} />], ['ImageAvatarDark', <ImageAvatarDark key="iad" width={40} height={40} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── Module ── */}
      <div style={SECTION_LABEL_STYLE}>Module</div>
      <div style={GRID_STYLE}>
        {([['Home', <ModuleHome key="mh" width={16} height={15} />], ['Analytics', <ModuleAnalytics key="man" width={17} height={16} />], ['Reports', <ModuleReports key="mr" width={16} height={16} />], ['Leads', <ModuleLeads key="ml" width={16} height={16} />], ['Contacts', <ModuleContacts key="mc" width={16} height={16} />], ['Accounts', <ModuleAccounts key="mac" width={17} height={16} />], ['Deals', <ModuleDeals key="md" width={16} height={16} />], ['Forecasts', <ModuleForecasts key="mf" width={16} height={16} />], ['Products', <ModuleProducts key="mp" width={16} height={16} />], ['Cases', <ModuleCases key="mca" width={18} height={16} />], ['Solutions', <ModuleSolutions key="ms" width={17} height={16} />], ['Activities', <ModuleActivities key="ma" width={16} height={16} />], ['Meeting', <ModuleMeeting key="mm" width={16} height={18} />], ['Docs', <ModuleDocs key="mdo" width={16} height={16} />], ['Social', <ModuleSocial key="mso" width={16} height={16} />], ['Custom', <ModuleCustom key="mcu" width={16} height={16} />], ['My Jobs', <ModuleMyJobs key="mmj" width={16} height={16} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── Top Bar ── */}
      <div style={SECTION_LABEL_STYLE}>Top Bar</div>
      <div style={GRID_STYLE}>
        {([['Bell', <Bell key="bl" width={18} height={18} />], ['Calendar', <CalendarIcon key="cl" width={18} height={18} />], ['Settings', <Settings key="sg" width={18} height={18} />], ['BentoMenu', <BentoMenu key="bm" width={16} height={16} />], ['ZiaAI', <ZiaAI key="za" width={21} height={20} />], ['AppMarket', <AppMarket key="am" width={18} height={17} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── WMS Bar ── */}
      <div style={SECTION_LABEL_STYLE}>WMS Bar</div>
      <div style={GRID_STYLE}>
        {([['WmsMotivator', <WmsMotivator key="mo" width={14} height={14} />], ['WmsReminder', <WmsReminder key="ac" width={16} height={15} />], ['WmsZia', <WmsZia key="zi" width={17} height={13} />], ['WmsComment', <WmsComment key="co" width={14} height={14} />], ['WmsAnnouncements', <WmsAnnouncements key="an" width={13} height={17} />], ['WmsChat', <WmsChat key="wc" width={14} height={14} />], ['WmsChannel', <WmsChannel key="wch" width={14} height={14} />], ['WmsNotes', <WmsNotes key="wn" width={13} height={15} />], ['WmsUsers', <WmsUsers key="wu" width={14} height={14} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

      {/* ── Rich Text Editor ── */}
      <div style={SECTION_LABEL_STYLE}>Rich Text Editor</div>
      <div style={GRID_STYLE}>
        {([['RtBold', <RtBold key="rb" width={16} height={16} />], ['RtItalic', <RtItalic key="ri" width={16} height={16} />], ['RtUnderline', <RtUnderline key="ru" width={16} height={16} />], ['RtStrikethrough', <RtStrikethrough key="rs" width={16} height={16} />], ['RtSubscript', <RtSubscript key="rss" width={16} height={16} />], ['RtFontColor', <RtFontColor key="rfc" width={16} height={16} />], ['RtBgColor', <RtBgColor key="rbc" width={16} height={16} />], ['RtAlignLeft', <RtAlignLeft key="ral" width={16} height={16} />], ['RtAlignCenter', <RtAlignCenter key="rac" width={16} height={16} />], ['RtAlignRight', <RtAlignRight key="rar" width={16} height={16} />], ['RtAlignJustify', <RtAlignJustify key="raj" width={16} height={16} />], ['RtBulletList', <RtBulletList key="rbl" width={16} height={16} />], ['RtIndentRight', <RtIndentRight key="rir" width={16} height={16} />], ['RtLineHeight', <RtLineHeight key="rlh" width={16} height={16} />], ['RtImage', <RtImage key="rim" width={16} height={16} />], ['RtUnlink', <RtUnlink key="run" width={16} height={16} />], ['RtTable', <RtTable key="rt" width={16} height={16} />], ['RtEvenHeight', <RtEvenHeight key="reh" width={16} height={16} />], ['RtBlockquote', <RtBlockquote key="rbq" width={16} height={16} />], ['RtCode', <RtCode key="rc" width={16} height={16} />], ['RtSpellCheck', <RtSpellCheck key="rsc" width={16} height={16} />], ['RtQuote', <RtQuote key="rq" width={16} height={16} />], ['RtChecklist', <RtChecklist key="rcl" width={16} height={16} />], ['RtCopyright', <RtCopyright key="rco" width={16} height={16} />], ['RtClearFormat', <RtClearFormat key="rcf" width={16} height={16} />], ['RtExpand', <RtExpand key="re" width={12} height={12} />], ['RtEmoji', <RtEmoji key="rem" width={16} height={16} />]] as [string, React.ReactNode][]).map(([label, el]) => <IconCell key={label} label={label}>{el}</IconCell>)}
      </div>

    </div>
}`,...$.parameters?.docs?.source}}},B.play=void 0,V.play=void 0,H.play=void 0,U.play=void 0,W.play=void 0,G.play=void 0,K.play=void 0,q.play=void 0,J.play=void 0,Y.play=void 0,X.play=void 0,$.play=void 0,St=[`Playground`,`MobileAndEmail`,`Gallery`,`GallerySearch`,`GalleryCopy`,`Sizes`,`Colors`,`AlertIcons`,`LineIcons`,`AvatarIcons`,`Accessibility`,`AllIcons`]}))();export{X as Accessibility,q as AlertIcons,$ as AllIcons,Y as AvatarIcons,K as Colors,H as Gallery,W as GalleryCopy,U as GallerySearch,J as LineIcons,V as MobileAndEmail,B as Playground,G as Sizes,St as __namedExportsOrder,yt as default};