import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,t as r}from"./iframe-BWZc4kmh.js";import{r as i,t as a}from"./Button-SabLzntK.js";import{n as o,t as s}from"./Tabs-Du-czss8.js";import{n as c,t as l}from"./Modal-BpLYGipz.js";import{n as u,t as d}from"./Radio-YYq5E9U6.js";import{n as f,t as p}from"./Table-vEF5TDQH.js";import{t as m}from"./CrmFonts-CF6NSUVL.js";var h=e((()=>{}));function g({name:e,label:t,selected:n,onSelect:r,wide:i,children:a}){return(0,D.jsxs)(`div`,{className:`tp-card`,"data-selected":n||void 0,"data-wide-surface":i&&!n?``:void 0,onClick:r,children:[(0,D.jsxs)(`div`,{className:`tp-card-head`,children:[(0,D.jsx)(d,{name:e,label:t,checked:n,onChange:r}),a.criteria]}),a.body]})}function _({title:e,subtitle:t,target:n,children:r}){return(0,D.jsxs)(`section`,{className:`tp-section`,"data-target":n,children:[(0,D.jsx)(`h3`,{className:`tp-section-title`,children:(0,D.jsxs)(`button`,{type:`button`,className:`tp-section-trigger`,children:[e,` `,(0,D.jsxs)(`span`,{className:`tp-section-subtitle`,children:[`- `,t]})]})}),r]})}function v({name:e,subtitle:t,boxed:n,wide:r,showField:i,fallbackField:a}){let[o,s]=(0,O.useState)(`c1`);return(0,D.jsx)(_,{title:`Merge Field`,subtitle:t,target:e,children:(0,D.jsxs)(`div`,{className:`tp-cards`,"data-boxed":n||void 0,"data-wide":r||void 0,children:[(0,D.jsx)(g,{name:e,label:`Condition 1`,selected:o===`c1`,onSelect:()=>s(`c1`),children:{criteria:(0,D.jsx)(V,{field:`Lead Status`,operator:`IS`,value:`Qualified`}),body:(0,D.jsx)(H,{label:`Show Field`,children:i})}}),(0,D.jsx)(g,{name:e,label:R,selected:o===`fallback`,onSelect:()=>s(`fallback`),wide:r,children:{criteria:null,body:(0,D.jsx)(H,{label:`Show Field`,children:a})}})]})})}function y({left:e,right:t,surface:n,isOpen:r,onClose:i}){let[a,o]=(0,O.useState)(`condition`),[c,u]=(0,O.useState)(`desktop`),[d,f]=(0,O.useState)(null),p=(0,O.useRef)(null),m=(0,O.useRef)([]);(0,O.useEffect)(()=>()=>m.current.forEach(e=>e.cancel()),[]);let h=e=>{let t=e.target.closest(`.tp-card`);return t&&!t.disabled?t.dataset.target??t.closest(`.tp-section`)?.dataset.target??null:null},g=e=>f(h(e)),_=e=>{let t=e.target.closest(`.tp-section-trigger`),n=t?t.closest(`.tp-section`)?.dataset.target:h(e);if(!n)return;f(null);let r=p.current?.querySelectorAll(`.tp-right .tp-target[data-target="${n}"]`),i=r?.[0];if(!i)return;m.current.forEach(e=>e.cancel());let a=[`component`,`table`,`table-row`,`table-column`].includes(n),o=getComputedStyle(p.current).getPropertyValue(a?`--tp-success-border`:`--ds-text-link`).trim();m.current=Array.from(r,e=>e.animate([{backgroundColor:`color-mix(in srgb, ${o} 12%, transparent)`,outlineColor:o,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:0},{backgroundColor:`color-mix(in srgb, ${o} 12%, transparent)`,outlineColor:o,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:.5},{backgroundColor:`transparent`,outlineColor:`transparent`,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:1}],{duration:4e3,easing:`ease-out`}));let s=i.parentElement;for(;s&&![`auto`,`scroll`].includes(getComputedStyle(s).overflowY);)s=s.parentElement;if(!s)return;let c=i.getBoundingClientRect(),l=s.getBoundingClientRect();s.scrollTo({top:s.scrollTop+c.top-l.top-s.clientTop-(s.clientHeight-c.height)/2,behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`})},v=(0,O.useId)();return(0,D.jsx)(l,{isOpen:r,onClose:i,title:F,description:I,width:1213,className:`tp-modal tp-root`,showFooter:!1,showClose:!0,disableAutoFocus:!0,children:(0,D.jsx)(`div`,{className:`tp-workspace`,children:(0,D.jsxs)(`div`,{className:`tp-panels`,ref:p,"data-highlight":d,children:[(0,D.jsxs)(`div`,{className:`tp-left`,onClick:_,onMouseOver:g,onMouseOut:e=>{e.target.closest(`.tp-card`)?.contains(e.relatedTarget)||f(null)},onMouseLeave:()=>f(null),onFocus:g,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||f(null)},children:[(0,D.jsx)(s,{tabs:L,activeTab:a,onChange:o}),(0,D.jsx)(`div`,{className:`tp-sections`,children:e})]}),(0,D.jsxs)(`div`,{className:`tp-right`,"data-surface":n,children:[(0,D.jsxs)(`div`,{className:`tp-device-tabs`,"data-device":c,role:`tablist`,"aria-label":`Preview device`,onKeyDown:e=>{if([`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)){e.preventDefault();let t=e.key===`Home`?`desktop`:e.key===`End`||c===`desktop`?`mobile`:`desktop`;u(t),e.currentTarget.querySelector(`[data-device="${t}"]`).focus()}},children:[(0,D.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`desktop`,id:`${v}-desktop`,"aria-controls":`${v}-panel`,tabIndex:c===`desktop`?0:-1,"aria-selected":c===`desktop`,onClick:()=>u(`desktop`),children:[(0,D.jsx)(`img`,{src:P(`monitor.svg`),alt:``,width:`12`,height:`12`}),`Desktop`]}),(0,D.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`mobile`,id:`${v}-mobile`,"aria-controls":`${v}-panel`,tabIndex:c===`mobile`?0:-1,"aria-selected":c===`mobile`,onClick:()=>u(`mobile`),children:[(0,D.jsx)(`img`,{src:P(`mobile.svg`),alt:``,width:`9.5`,height:`13.5`}),`Mobile`]})]}),(0,D.jsx)(`div`,{className:`tp-device-panel`,role:`tabpanel`,id:`${v}-panel`,"aria-labelledby":`${v}-${c}`,"data-device":c,children:(0,D.jsx)(`div`,{className:`tp-device-content`,children:c===`desktop`?t:(0,D.jsx)(T,{})},c)})]})]})})})}function b({children:e}){let[t,n]=(0,O.useState)(!0);return(0,D.jsxs)(`div`,{className:`tp-trigger-page`,children:[(0,D.jsx)(a,{variant:`primary`,onClick:()=>n(!0),children:`Open Template Preview`}),e({isOpen:t,onClose:()=>n(!1)})]})}function x(e){let[t,n]=(0,O.useState)(!0),[r,i]=(0,O.useState)({table:!0,row:!0,column:!0}),a=e=>{i(t=>e!==`table`&&!t.table?t:{...t,[e]:!t[e]})},o=(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(v,{name:`last-name`,subtitle:"Last Name (${leads.lastname})",boxed:!0,showField:"Last Name (${leads.lastname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,D.jsx)(_,{title:`Components`,subtitle:`Text Component 1`,target:`component`,children:(0,D.jsx)(`div`,{className:`tp-cards`,"data-wide":!0,children:(0,D.jsxs)(`div`,{className:`tp-card`,"data-success":t||void 0,role:`button`,tabIndex:0,"aria-label":`Text Component 1 condition`,"aria-pressed":t,onClick:()=>n(e=>!e),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())},children:[t&&(0,D.jsx)(K,{}),(0,D.jsxs)(`div`,{className:`tp-card-head`,children:[(0,D.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,D.jsx)(V,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`})]})]})})}),(0,D.jsx)(v,{name:`company-name`,subtitle:"Company Name (${leads.companyname})",boxed:!0,showField:"Lead Name (${leads.leadname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,D.jsx)(_,{title:`Table Component`,subtitle:`Holiday offers`,target:`table`,children:(0,D.jsxs)(`div`,{className:`tp-cards`,children:[(0,D.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-success":r.table||void 0,"aria-label":`Table Component condition`,"aria-pressed":r.table,onClick:()=>a(`table`),children:[r.table&&(0,D.jsx)(K,{}),(0,D.jsxs)(`span`,{className:`tp-card-head`,children:[(0,D.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,D.jsx)(V,{field:`Lead Status`,operator:`IS`,value:`Qualified`})]})]}),(0,D.jsx)(`div`,{className:`tp-table-secondary`,role:`group`,"aria-label":`Table Component options`,"aria-disabled":!r.table,children:[{part:`row`,label:`Row`,field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`},{part:`column`,label:`Column`,field:`Type`,operator:`IS`,value:`Premium`}].map(({part:e,label:t,field:n,operator:i,value:o})=>(0,D.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-target":`table-${e}`,"data-success":r[e]||void 0,disabled:!r.table,"aria-label":`Table ${t} condition`,"aria-pressed":r[e],onClick:()=>a(e),children:[r[e]&&(0,D.jsx)(K,{}),(0,D.jsxs)(`span`,{className:`tp-card-head`,children:[(0,D.jsx)(`span`,{className:`tp-card-title`,children:t}),(0,D.jsx)(V,{field:n,operator:i,value:o})]})]},e))})]})}),(0,D.jsx)(S,{})]}),s=(0,D.jsxs)(`div`,{className:`tp-preview`,"data-designed":!0,children:[(0,D.jsx)(`div`,{className:`tp-email-artwork`,children:(0,D.jsx)(`img`,{className:`tp-preview-image`,src:P(`holidays-email.png`),alt:`Happy Holidays email template`})}),(0,D.jsx)(E,{}),(0,D.jsx)(C,{})]});return(0,D.jsx)(y,{...e,left:o,right:s,surface:`muted`})}function S(){let[e,t]=(0,O.useState)(`c1`);return(0,D.jsx)(_,{title:`Attachments`,subtitle:`5 Files`,target:`attachments`,children:(0,D.jsxs)(`div`,{className:`tp-cards`,"data-wide":!0,children:[(0,D.jsx)(g,{name:`attachments`,label:`Condition 1`,selected:e===`c1`,onSelect:()=>t(`c1`),children:{criteria:(0,D.jsx)(V,{field:`Type`,operator:`IS`,value:`Premium`}),body:(0,D.jsxs)(`div`,{className:`tp-attach`,children:[(0,D.jsx)(`span`,{className:`tp-field-label`,children:`Send Attachments`}),(0,D.jsxs)(`div`,{className:`tp-attach-list`,children:[(0,D.jsxs)(`div`,{className:`tp-file`,children:[(0,D.jsx)(U,{}),(0,D.jsxs)(`span`,{children:[`My Docs.doc - `,(0,D.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,D.jsx)(G,{})]})]})}}),(0,D.jsx)(g,{name:`attachments`,label:`Condition 2`,selected:e===`c2`,onSelect:()=>t(`c2`),children:{criteria:(0,D.jsx)(V,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`}),body:(0,D.jsxs)(H,{label:`Attach`,children:[`2 Files from `,(0,D.jsx)(`span`,{className:`tp-field-strong`,children:`Personal data`}),` field`]})}})]})})}function C(){return(0,D.jsxs)(`section`,{className:`tp-preview-attachments tp-target`,"data-target":`attachments`,"aria-label":`Email attachments`,children:[(0,D.jsx)(`h3`,{children:`Attachments`}),(0,D.jsxs)(`div`,{className:`tp-file`,children:[(0,D.jsx)(U,{}),(0,D.jsxs)(`span`,{children:[`My Docs.doc `,(0,D.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,D.jsx)(G,{})]})}function w(){let e=(0,O.useRef)(null),[t,n]=(0,O.useState)({});return(0,O.useEffect)(()=>{let t=e.current,r=()=>{let e=t.getBoundingClientRect(),r=t=>{let n=Array.from(t,e=>e.getBoundingClientRect());if(!n.length)return null;let r=Math.min(...n.map(e=>e.left)),i=Math.min(...n.map(e=>e.top));return{left:r-e.left,top:i-e.top,width:Math.max(...n.map(e=>e.right))-r,height:Math.max(...n.map(e=>e.bottom))-i}};n({"table-row":r(t.querySelectorAll(`tr:has([data-table-row]) > td`)),"table-column":r(t.querySelectorAll(`:is(th, td):has([data-table-column])`))})},i=new ResizeObserver(r);return i.observe(t),t.querySelectorAll(`th, td`).forEach(e=>i.observe(e)),r(),()=>i.disconnect()},[]),(0,D.jsx)(`section`,{className:`tp-preview-table tp-target`,"data-target":`table`,"aria-label":`Email table`,children:(0,D.jsxs)(`div`,{className:`tp-table-highlight-frame`,ref:e,children:[(0,D.jsx)(p,{variant:`report`,width:`100%`,resizable:!1,columns:[{key:`offer`,label:`Offer`,render:(e,t)=>(0,D.jsx)(`span`,{"data-table-row":t.id===`new-year`?``:void 0,children:e})},{key:`savings`,label:`Savings`},{key:`benefit`,label:(0,D.jsx)(`span`,{"data-table-column":!0,children:`Premium benefit`}),render:e=>(0,D.jsx)(`span`,{"data-table-column":!0,children:e})}],rows:[{id:`holiday`,offer:`Holiday essentials`,savings:`15%`,benefit:`Free delivery`},{id:`new-year`,offer:`New Year collection`,savings:`20%`,benefit:`Early access`}]}),Object.entries(t).map(([e,t])=>t&&(0,D.jsx)(`div`,{className:`tp-target`,"data-target":e,style:t,"aria-hidden":`true`},e))]})})}function T(){return(0,D.jsxs)(`article`,{className:`tp-mobile-email`,children:[(0,D.jsx)(`div`,{className:`tp-mobile-art`,children:(0,D.jsx)(`img`,{src:P(`holidays-email.png`),alt:`Snowman in a winter landscape`})}),(0,D.jsx)(E,{mobile:!0}),(0,D.jsx)(C,{})]})}function E({mobile:e=!1}){return(0,D.jsxs)(`div`,{className:`tp-mobile-content tp-email-content`,children:[e&&(0,D.jsx)(`h2`,{children:`Happy Holidays`}),(0,D.jsx)(`p`,{className:`tp-target`,"data-target":`last-name`,children:"Dear ${leads.lastname},"}),(0,D.jsx)(`p`,{className:`tp-target`,"data-target":`component`,children:`During this holiday season, our thoughts turn gratefully to those who have made our success possible. It is in this spirit that we say thank you and best wishes for the holidays and New Year.`}),(0,D.jsx)(`p`,{children:`As a special thank you, we’ve attached a coupon for a Christmas present from us. Happy Holidays!`}),(0,D.jsx)(w,{}),(0,D.jsx)(`div`,{className:`tp-email-cta`,role:`img`,"aria-label":`More Offers button in email template`}),B]})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;e((()=>{D=r(),O=t(n(),1),c(),o(),u(),i(),f(),m(),h(),{expect:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N={title:`Work Items/Template Preview`,parameters:{layout:`fullscreen`,docs:{description:{component:`Modal that previews a conditional email template. The left panel lists each merge field, component or attachment block with its conditions (Condition View); the right panel shows the rendered template for Desktop or Mobile.`}}},play:void 0},P=e=>`/crm-design-system/images/template-preview/${e}`,F=`Holiday Wishes 2023`,I=`Greatings! Wishing you a Happy Holidays and Happy New Year!`,L=[{id:`condition`,label:`Condition View`},{id:`record`,label:`Record View`}],R=`If none of the above conditions matches,`,z=`Northstar & Co.`,B=(0,D.jsxs)(`header`,{className:`tp-email-brand tp-target`,"data-target":`company-name`,children:[(0,D.jsx)(`span`,{className:`tp-email-logo`,role:`img`,"aria-label":`${z} logo`,children:`N`}),(0,D.jsx)(`strong`,{children:z})]}),V=({index:e=1,field:t,operator:n,value:r})=>(0,D.jsxs)(`div`,{className:`tp-criteria`,children:[(0,D.jsx)(`span`,{className:`tp-criteria-index`,children:e}),(0,D.jsxs)(`span`,{children:[t,`  `,(0,D.jsx)(`span`,{className:`tp-criteria-op`,children:n}),`  `,r]})]}),H=({label:e,children:t})=>(0,D.jsxs)(`div`,{className:`tp-field`,children:[(0,D.jsx)(`span`,{className:`tp-field-label`,children:e}),(0,D.jsx)(`span`,{children:t})]}),U=()=>(0,D.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,D.jsx)(`path`,{d:`M3.5 1h6.2L13 4.3V15H3.5z`,fill:`#fff`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,D.jsx)(`path`,{d:`M9.5 1v3.5H13`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,D.jsx)(`path`,{d:`M5.6 7.2h5M5.6 9.4h5M5.6 11.6h3`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinecap:`round`}),(0,D.jsx)(`rect`,{x:`0.8`,y:`3.6`,width:`6.4`,height:`5.6`,rx:`0.8`,fill:`#4a8de9`}),(0,D.jsx)(`path`,{d:`M2 4.9l.9 2.6.8-2 .8 2 .9-2.6`,stroke:`#fff`,strokeWidth:`0.8`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`})]}),W=({children:e})=>(0,D.jsxs)(`div`,{className:`tp-source`,children:[(0,D.jsx)(`img`,{className:`tp-source-icon`,src:P(`link-chain.svg`),alt:``}),(0,D.jsx)(`span`,{children:e}),(0,D.jsx)(`img`,{className:`tp-info`,src:P(`info-small.svg`),alt:``})]}),G=()=>(0,D.jsx)(W,{children:`2 Files from “Personal Data” field `}),K=()=>(0,D.jsx)(`span`,{className:`tp-success-badge`,"aria-hidden":`true`,children:(0,D.jsx)(`svg`,{width:`9`,height:`7`,viewBox:`0 0 9 7`,fill:`none`,children:(0,D.jsx)(`path`,{d:`M1 3.6L3.2 5.8 8 1`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}),q={name:`Template preview`,render:()=>(0,D.jsx)(b,{children:e=>(0,D.jsx)(x,{...e})}),play:async({canvasElement:e})=>{let t=M(e.ownerDocument.body);await j(()=>k(t.getByRole(`dialog`)).toBeVisible()),await j(()=>k(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let n=t.getByRole(`dialog`);await j(()=>k(Math.abs(n.getBoundingClientRect().height-window.innerHeight*.9)).toBeLessThan(2)),await e.ownerDocument.fonts.ready;let r=n.querySelector(`.tp-email-content [data-target="component"]`);await k(r.tagName).toBe(`P`),await k(r).toHaveTextContent(`During this holiday season`);let i=async()=>{await k(t.getByRole(`img`,{name:`${z} logo`})).toBeVisible();let e=n.querySelector(`.tp-email-brand`);await k(n.querySelectorAll(`.tp-email-brand`)).toHaveLength(1),await k(e.previousElementSibling).toHaveClass(`tp-email-cta`),await k(e.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.querySelector(`.tp-email-cta`).getBoundingClientRect().bottom);for(let e of[`.tp-email-content`,`.tp-preview-table .table-report`,`.tp-preview-attachments`,`.tp-email-brand`])await k(getComputedStyle(n.querySelector(e)).fontFamily.split(`,`)[0].replaceAll(`"`,``)).toBe(`Tahoma`);let r=n.querySelector(`.tp-preview-table .table-report`);await k(getComputedStyle(r).borderRadius).toBe(`0px`);for(let e of r.querySelectorAll(`tbody tr:last-child > td`))await k(getComputedStyle(e).borderBottomWidth).toBe(`0px`);let i=n.querySelector(`.tp-preview-table`),a=n.querySelector(`.tp-email-cta`);await k(i.nextElementSibling).toBe(a),await k(i.getBoundingClientRect().bottom).toBeLessThanOrEqual(a.getBoundingClientRect().top),await k(getComputedStyle(i).borderTopWidth).toBe(`0px`),await k(getComputedStyle(e).justifyContent).toBe(`center`);let o=[...e.children].map(e=>e.getBoundingClientRect());await k(Math.abs((o[0].left+o.at(-1).right)/2-(e.getBoundingClientRect().left+e.getBoundingClientRect().right)/2)).toBeLessThan(1),await k(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderTopWidth).toBe(`1px`),await k(i.querySelector(`h3, .tp-table-description`)).toBeNull(),await k(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderRadius).toBe(`0px`)};await i();let a=n.querySelector(`.tp-left .tabs-tab-bar`);await k(parseFloat(getComputedStyle(a).columnGap)).toBeGreaterThanOrEqual(30),await k(Math.abs(a.querySelector(`.tabs-tab`).getBoundingClientRect().left-n.querySelector(`.modal-title`).getBoundingClientRect().left)).toBeLessThan(1);for(let e of a.querySelectorAll(`.tabs-tab`))await A.click(e),await j(()=>k(Math.abs(a.querySelector(`.tabs-indicator`).getBoundingClientRect().width-e.querySelector(`.tabs-label`).getBoundingClientRect().width)).toBeLessThan(1));await A.click(t.getByRole(`tab`,{name:`Condition View`,exact:!0}));let o=t.getByRole(`button`,{name:`Close modal`,exact:!0});await k(getComputedStyle(o).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await k(getComputedStyle(o).borderRadius).toBe(`50%`),await k(n.querySelector(`.tp-preview-table .table-report`)).toBeInTheDocument();let s=n.querySelector(`.tp-sections`),c=s.querySelector(`.tp-section-title`);for(let e of s.querySelectorAll(`.tp-section-title, .tp-section-subtitle`))await k(getComputedStyle(e).fontFamily).toBe(getComputedStyle(e).getPropertyValue(`--crm-font-semibold`).trim()),await k(getComputedStyle(e).fontWeight).toBe(`400`);s.scrollTop=70,await j(()=>k(Math.abs(c.getBoundingClientRect().top-s.getBoundingClientRect().top)).toBeLessThan(1)),await k(s.scrollTop).toBeGreaterThan(0);for(let e of s.querySelectorAll(`.tp-section-title`)){let t=e.getBoundingClientRect();await k(Math.abs(t.left-s.getBoundingClientRect().left)).toBeLessThan(1),await k(getComputedStyle(e).backgroundColor).toBe(`rgb(255, 255, 255)`),await k(t.right).toBeGreaterThanOrEqual(e.parentElement.querySelector(`.tp-cards`).getBoundingClientRect().right)}for(let e of s.querySelectorAll(`.tp-card`)){let t=getComputedStyle(e);await k(parseFloat(t.paddingRight)+parseFloat(t.borderRightWidth)).toBe(21);let n=e.parentElement,r=getComputedStyle(n),i=parseFloat(r.paddingRight)+parseFloat(r.borderRightWidth);await k(Math.abs(n.getBoundingClientRect().right-e.getBoundingClientRect().right-i)).toBeLessThan(1)}s.scrollTop=0,await k(t.queryByRole(`navigation`,{name:`Template`})).not.toBeInTheDocument(),await k(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument();let l=t.getByRole(`button`,{name:`Text Component 1 condition`});await k(l).toHaveAttribute(`aria-pressed`,`true`);let u=l.querySelector(`.tp-success-badge`);await k(getComputedStyle(u).boxShadow).toBe(`rgb(255, 255, 255) 0px 0px 0px 2px`),await k(u.getBoundingClientRect().width).toBe(16);for(let e of[!1,!0,!1,!0])await A.click(l),await k(l).toHaveAttribute(`aria-pressed`,String(e)),await k(l.hasAttribute(`data-success`)).toBe(e),await k(!!l.querySelector(`.tp-success-badge`)).toBe(e);l.focus(),await A.keyboard(`{Enter}`),await k(l).toHaveAttribute(`aria-pressed`,`false`),await A.keyboard(` `),await k(l).toHaveAttribute(`aria-pressed`,`true`);let d=t.getByRole(`button`,{name:`Table Component condition`}),f=t.getByRole(`button`,{name:`Table Row condition`}),p=t.getByRole(`button`,{name:`Table Column condition`});await k(d).toHaveAttribute(`aria-pressed`,`true`),await A.click(f),await k(f).toHaveAttribute(`aria-pressed`,`false`),await A.click(d),await k(d).toHaveAttribute(`aria-pressed`,`false`);for(let e of[f,p]){await k(e).toBeDisabled();let t=e.getAttribute(`aria-pressed`);await A.click(e),e.focus(),await k(e).not.toHaveFocus(),await k(e).toHaveAttribute(`aria-pressed`,t),await A.hover(e),await k(n.querySelector(`.tp-panels`)).not.toHaveAttribute(`data-highlight`,e.dataset.target),await A.unhover(e)}d.focus(),await A.keyboard(`{Enter}`);for(let e of[f,p])await k(e).toBeEnabled();await k(f).toHaveAttribute(`aria-pressed`,`false`),await k(p).toHaveAttribute(`aria-pressed`,`true`),p.focus(),await A.keyboard(` `),await k(p).toHaveAttribute(`aria-pressed`,`false`),await A.click(p);let m=p.getBoundingClientRect().top-f.getBoundingClientRect().bottom;await k(m).toBeGreaterThanOrEqual(16);for(let[e,t,r]of[[f,`table-row`,`tr:has([data-table-row]) > td`],[p,`table-column`,`:is(th, td):has([data-table-column])`]]){await A.hover(e);let i=n.querySelectorAll(`.tp-target[data-target="${t}"]`);await k(i).toHaveLength(1);let a=i[0];await k(getComputedStyle(a).outlineStyle).toBe(`solid`),await k(n.querySelectorAll(`.table-report .tp-target`)).toHaveLength(0),await j(()=>{let e=Array.from(n.querySelectorAll(`.tp-preview-table ${r}`),e=>e.getBoundingClientRect()),t=a.getBoundingClientRect();k(Math.abs(t.left-Math.min(...e.map(e=>e.left)))).toBeLessThan(1),k(Math.abs(t.right-Math.max(...e.map(e=>e.right)))).toBeLessThan(1),k(Math.abs(t.top-Math.min(...e.map(e=>e.top)))).toBeLessThan(1),k(Math.abs(t.bottom-Math.max(...e.map(e=>e.bottom)))).toBeLessThan(1)}),await A.unhover(e)}s.scrollTop=0;let h=n.querySelector(`.tp-section[data-target="last-name"] .tp-card[data-selected]`),g=n.querySelector(`.tp-section[data-target="last-name"] .tp-card:not([data-selected])`),_=n.querySelector(`.tp-target[data-target="last-name"]`),v=getComputedStyle(h).borderColor,y=getComputedStyle(h).backgroundColor;await A.hover(h),await k(getComputedStyle(h).borderColor).toBe(v),await k(getComputedStyle(h).backgroundColor).toBe(y),await k(getComputedStyle(_).outlineStyle).toBe(`solid`),await A.hover(g),await k(getComputedStyle(_).outlineStyle).toBe(`solid`),await A.unhover(g),await k(getComputedStyle(_).outlineStyle).toBe(`none`),await A.hover(l);let b=n.querySelector(`.tp-target[data-target="component"]`);await k(getComputedStyle(b).outlineColor).toBe(getComputedStyle(l.querySelector(`.tp-success-badge`)).backgroundColor),await k(getComputedStyle(b).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await A.unhover(l),await A.click(t.getByRole(`tab`,{name:`Mobile`,exact:!0})),await j(()=>k(t.getByRole(`heading`,{name:`Happy Holidays`})).toBeVisible()),await i(),await k(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument(),await k(t.getByRole(`img`,{name:`More Offers button in email template`})).toBeInTheDocument(),await k(t.getByRole(`tabpanel`)).toHaveAttribute(`data-device`,`mobile`);for(let e of[`last-name`,`component`,`company-name`,`attachments`]){let t=n.querySelector(`.tp-section[data-target="${e}"] .tp-card:not([data-selected])`),r=n.querySelector(`.tp-target[data-target="${e}"]`);await A.hover(t),await k(getComputedStyle(r).outlineStyle).toBe(`solid`),await A.unhover(t)}await A.click(t.getByRole(`tab`,{name:`Desktop`,exact:!0})),await j(()=>k(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let x=n.querySelector(`.tp-right`);for(let e of[`Desktop`,`Mobile`]){await A.click(t.getByRole(`tab`,{name:e,exact:!0})),await j(()=>k(n.querySelector(`.tp-device-panel`).getAnimations({subtree:!0}).some(e=>e.playState===`running`)).toBe(!1));let r=[...n.querySelectorAll(`.tp-card[data-selected]`)];for(let e of n.querySelectorAll(`.tp-section`)){let t=e.querySelector(`.tp-section-trigger`),r=n.querySelector(`.tp-right .tp-target[data-target="${e.dataset.target}"]`);await A.click(t),await k(r.getAnimations().some(e=>e.effect.getTiming().duration===4e3)).toBe(!0)}let i=n.querySelector(`.tp-section[data-target="attachments"] .tp-section-trigger`);i.focus(),await A.keyboard(`{Enter}`),await k(document.activeElement).toBe(i),await k([...n.querySelectorAll(`.tp-card[data-selected]`)]).toEqual(r);let a=n.querySelector(`.tp-section[data-target="attachments"] .tp-card[data-selected]`);await A.hover(a),await k(getComputedStyle(n.querySelector(`.tp-target[data-target="attachments"]`)).outlineStyle).toBe(`solid`),await A.click(a),await k(a).toHaveAttribute(`data-selected`),await j(()=>{let e=x.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="attachments"]`).getBoundingClientRect();k(t.top).toBeGreaterThanOrEqual(e.top),k(t.bottom).toBeLessThanOrEqual(e.bottom+1)}),await A.click(h),await j(()=>{let e=x.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="last-name"]`).getBoundingClientRect();k(t.top).toBeGreaterThanOrEqual(e.top),k(t.bottom).toBeLessThanOrEqual(e.bottom+1)});let o=n.querySelector(`.tp-target[data-target="last-name"]`),s=o.getAnimations().find(e=>e.effect.getTiming().duration===4e3);await k(s).toBeTruthy(),await k(s.effect.getTiming().easing).toBe(`ease-out`),await s.finished,await k(getComputedStyle(o).outlineStyle).toBe(`none`)}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Template preview',
  render: () => <PreviewStory>{p => <DesignedTemplate {...p} />}</PreviewStory>,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(page.getByRole('dialog')).toBeVisible());
    await waitFor(() => expect(page.getByAltText('Happy Holidays email template')).toBeVisible());
    const dialog = page.getByRole('dialog');
    await waitFor(() => expect(Math.abs(dialog.getBoundingClientRect().height - window.innerHeight * 0.9)).toBeLessThan(2));
    await canvasElement.ownerDocument.fonts.ready;
    const emailText = dialog.querySelector('.tp-email-content [data-target="component"]');
    await expect(emailText.tagName).toBe('P');
    await expect(emailText).toHaveTextContent('During this holiday season');
    const checkEmailPresentation = async () => {
      await expect(page.getByRole('img', {
        name: \`\${COMPANY_NAME} logo\`
      })).toBeVisible();
      const brand = dialog.querySelector('.tp-email-brand');
      await expect(dialog.querySelectorAll('.tp-email-brand')).toHaveLength(1);
      await expect(brand.previousElementSibling).toHaveClass('tp-email-cta');
      await expect(brand.getBoundingClientRect().top).toBeGreaterThanOrEqual(dialog.querySelector('.tp-email-cta').getBoundingClientRect().bottom);
      for (const selector of ['.tp-email-content', '.tp-preview-table .table-report', '.tp-preview-attachments', '.tp-email-brand']) {
        await expect(getComputedStyle(dialog.querySelector(selector)).fontFamily.split(',')[0].replaceAll('"', '')).toBe('Tahoma');
      }
      const table = dialog.querySelector('.tp-preview-table .table-report');
      await expect(getComputedStyle(table).borderRadius).toBe('0px');
      for (const cell of table.querySelectorAll('tbody tr:last-child > td')) {
        await expect(getComputedStyle(cell).borderBottomWidth).toBe('0px');
      }
      const tableSection = dialog.querySelector('.tp-preview-table');
      const cta = dialog.querySelector('.tp-email-cta');
      await expect(tableSection.nextElementSibling).toBe(cta);
      await expect(tableSection.getBoundingClientRect().bottom).toBeLessThanOrEqual(cta.getBoundingClientRect().top);
      await expect(getComputedStyle(tableSection).borderTopWidth).toBe('0px');
      await expect(getComputedStyle(brand).justifyContent).toBe('center');
      const brandItems = [...brand.children].map(item => item.getBoundingClientRect());
      await expect(Math.abs((brandItems[0].left + brandItems.at(-1).right) / 2 - (brand.getBoundingClientRect().left + brand.getBoundingClientRect().right) / 2)).toBeLessThan(1);
      await expect(getComputedStyle(dialog.querySelector('.tp-preview-attachments')).borderTopWidth).toBe('1px');
      await expect(tableSection.querySelector('h3, .tp-table-description')).toBeNull();
      await expect(getComputedStyle(dialog.querySelector('.tp-preview-attachments')).borderRadius).toBe('0px');
    };
    await checkEmailPresentation();
    const primaryTabs = dialog.querySelector('.tp-left .tabs-tab-bar');
    await expect(parseFloat(getComputedStyle(primaryTabs).columnGap)).toBeGreaterThanOrEqual(30);
    await expect(Math.abs(primaryTabs.querySelector('.tabs-tab').getBoundingClientRect().left - dialog.querySelector('.modal-title').getBoundingClientRect().left)).toBeLessThan(1);
    for (const tab of primaryTabs.querySelectorAll('.tabs-tab')) {
      await userEvent.click(tab);
      await waitFor(() => expect(Math.abs(primaryTabs.querySelector('.tabs-indicator').getBoundingClientRect().width - tab.querySelector('.tabs-label').getBoundingClientRect().width)).toBeLessThan(1));
    }
    await userEvent.click(page.getByRole('tab', {
      name: 'Condition View',
      exact: true
    }));
    const close = page.getByRole('button', {
      name: 'Close modal',
      exact: true
    });
    await expect(getComputedStyle(close).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(close).borderRadius).toBe('50%');
    await expect(dialog.querySelector('.tp-preview-table .table-report')).toBeInTheDocument();
    const sections = dialog.querySelector('.tp-sections');
    const sectionHeading = sections.querySelector('.tp-section-title');
    for (const heading of sections.querySelectorAll('.tp-section-title, .tp-section-subtitle')) {
      await expect(getComputedStyle(heading).fontFamily).toBe(getComputedStyle(heading).getPropertyValue('--crm-font-semibold').trim());
      await expect(getComputedStyle(heading).fontWeight).toBe('400');
    }
    sections.scrollTop = 70;
    await waitFor(() => expect(Math.abs(sectionHeading.getBoundingClientRect().top - sections.getBoundingClientRect().top)).toBeLessThan(1));
    await expect(sections.scrollTop).toBeGreaterThan(0);
    for (const heading of sections.querySelectorAll('.tp-section-title')) {
      const rect = heading.getBoundingClientRect();
      await expect(Math.abs(rect.left - sections.getBoundingClientRect().left)).toBeLessThan(1);
      await expect(getComputedStyle(heading).backgroundColor).toBe('rgb(255, 255, 255)');
      await expect(rect.right).toBeGreaterThanOrEqual(heading.parentElement.querySelector('.tp-cards').getBoundingClientRect().right);
    }
    for (const card of sections.querySelectorAll('.tp-card')) {
      const style = getComputedStyle(card);
      await expect(parseFloat(style.paddingRight) + parseFloat(style.borderRightWidth)).toBe(21);
      const container = card.parentElement;
      const containerStyle = getComputedStyle(container);
      const expectedInset = parseFloat(containerStyle.paddingRight) + parseFloat(containerStyle.borderRightWidth);
      await expect(Math.abs(container.getBoundingClientRect().right - card.getBoundingClientRect().right - expectedInset)).toBeLessThan(1);
    }
    sections.scrollTop = 0;
    await expect(page.queryByRole('navigation', {
      name: 'Template'
    })).not.toBeInTheDocument();
    await expect(page.getByRole('region', {
      name: 'Email attachments'
    })).toBeInTheDocument();
    const componentCard = page.getByRole('button', {
      name: 'Text Component 1 condition'
    });
    await expect(componentCard).toHaveAttribute('aria-pressed', 'true');
    const badge = componentCard.querySelector('.tp-success-badge');
    await expect(getComputedStyle(badge).boxShadow).toBe('rgb(255, 255, 255) 0px 0px 0px 2px');
    await expect(badge.getBoundingClientRect().width).toBe(16);
    for (const selected of [false, true, false, true]) {
      await userEvent.click(componentCard);
      await expect(componentCard).toHaveAttribute('aria-pressed', String(selected));
      await expect(componentCard.hasAttribute('data-success')).toBe(selected);
      await expect(Boolean(componentCard.querySelector('.tp-success-badge'))).toBe(selected);
    }
    componentCard.focus();
    await userEvent.keyboard('{Enter}');
    await expect(componentCard).toHaveAttribute('aria-pressed', 'false');
    await userEvent.keyboard(' ');
    await expect(componentCard).toHaveAttribute('aria-pressed', 'true');
    const tableCard = page.getByRole('button', {
      name: 'Table Component condition'
    });
    const rowCard = page.getByRole('button', {
      name: 'Table Row condition'
    });
    const columnCard = page.getByRole('button', {
      name: 'Table Column condition'
    });
    await expect(tableCard).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(rowCard);
    await expect(rowCard).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(tableCard);
    await expect(tableCard).toHaveAttribute('aria-pressed', 'false');
    for (const secondary of [rowCard, columnCard]) {
      await expect(secondary).toBeDisabled();
      const selected = secondary.getAttribute('aria-pressed');
      await userEvent.click(secondary);
      secondary.focus();
      await expect(secondary).not.toHaveFocus();
      await expect(secondary).toHaveAttribute('aria-pressed', selected);
      await userEvent.hover(secondary);
      await expect(dialog.querySelector('.tp-panels')).not.toHaveAttribute('data-highlight', secondary.dataset.target);
      await userEvent.unhover(secondary);
    }
    tableCard.focus();
    await userEvent.keyboard('{Enter}');
    for (const secondary of [rowCard, columnCard]) await expect(secondary).toBeEnabled();
    await expect(rowCard).toHaveAttribute('aria-pressed', 'false');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'true');
    columnCard.focus();
    await userEvent.keyboard(' ');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(columnCard);
    const secondaryGap = columnCard.getBoundingClientRect().top - rowCard.getBoundingClientRect().bottom;
    await expect(secondaryGap).toBeGreaterThanOrEqual(16);
    for (const [source, name, selector] of [[rowCard, 'table-row', 'tr:has([data-table-row]) > td'], [columnCard, 'table-column', ':is(th, td):has([data-table-column])']]) {
      await userEvent.hover(source);
      const overlays = dialog.querySelectorAll(\`.tp-target[data-target="\${name}"]\`);
      await expect(overlays).toHaveLength(1);
      const overlay = overlays[0];
      await expect(getComputedStyle(overlay).outlineStyle).toBe('solid');
      await expect(dialog.querySelectorAll('.table-report .tp-target')).toHaveLength(0);
      await waitFor(() => {
        const cells = Array.from(dialog.querySelectorAll(\`.tp-preview-table \${selector}\`), cell => cell.getBoundingClientRect());
        const rect = overlay.getBoundingClientRect();
        expect(Math.abs(rect.left - Math.min(...cells.map(cell => cell.left)))).toBeLessThan(1);
        expect(Math.abs(rect.right - Math.max(...cells.map(cell => cell.right)))).toBeLessThan(1);
        expect(Math.abs(rect.top - Math.min(...cells.map(cell => cell.top)))).toBeLessThan(1);
        expect(Math.abs(rect.bottom - Math.max(...cells.map(cell => cell.bottom)))).toBeLessThan(1);
      });
      await userEvent.unhover(source);
    }
    sections.scrollTop = 0;
    const selectedCard = dialog.querySelector('.tp-section[data-target="last-name"] .tp-card[data-selected]');
    const card = dialog.querySelector('.tp-section[data-target="last-name"] .tp-card:not([data-selected])');
    const target = dialog.querySelector('.tp-target[data-target="last-name"]');
    const selectedBorder = getComputedStyle(selectedCard).borderColor;
    const selectedBackground = getComputedStyle(selectedCard).backgroundColor;
    await userEvent.hover(selectedCard);
    await expect(getComputedStyle(selectedCard).borderColor).toBe(selectedBorder);
    await expect(getComputedStyle(selectedCard).backgroundColor).toBe(selectedBackground);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    await userEvent.hover(card);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    await userEvent.unhover(card);
    await expect(getComputedStyle(target).outlineStyle).toBe('none');
    await userEvent.hover(componentCard);
    const componentTarget = dialog.querySelector('.tp-target[data-target="component"]');
    await expect(getComputedStyle(componentTarget).outlineColor).toBe(getComputedStyle(componentCard.querySelector('.tp-success-badge')).backgroundColor);
    await expect(getComputedStyle(componentTarget).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    await userEvent.unhover(componentCard);
    await userEvent.click(page.getByRole('tab', {
      name: 'Mobile',
      exact: true
    }));
    await waitFor(() => expect(page.getByRole('heading', {
      name: 'Happy Holidays'
    })).toBeVisible());
    await checkEmailPresentation();
    await expect(page.getByRole('region', {
      name: 'Email attachments'
    })).toBeInTheDocument();
    await expect(page.getByRole('img', {
      name: 'More Offers button in email template'
    })).toBeInTheDocument();
    await expect(page.getByRole('tabpanel')).toHaveAttribute('data-device', 'mobile');
    for (const name of ['last-name', 'component', 'company-name', 'attachments']) {
      const source = dialog.querySelector(\`.tp-section[data-target="\${name}"] .tp-card:not([data-selected])\`);
      const destination = dialog.querySelector(\`.tp-target[data-target="\${name}"]\`);
      await userEvent.hover(source);
      await expect(getComputedStyle(destination).outlineStyle).toBe('solid');
      await userEvent.unhover(source);
    }
    await userEvent.click(page.getByRole('tab', {
      name: 'Desktop',
      exact: true
    }));
    await waitFor(() => expect(page.getByAltText('Happy Holidays email template')).toBeVisible());
    // Selected cards still reveal their preview content without changing their styling.
    // Clicking scrolls only the preview, and existing selection behavior is preserved.
    const rightPanel = dialog.querySelector('.tp-right');
    for (const device of ['Desktop', 'Mobile']) {
      await userEvent.click(page.getByRole('tab', {
        name: device,
        exact: true
      }));
      await waitFor(() => expect(dialog.querySelector('.tp-device-panel').getAnimations({
        subtree: true
      }).some(animation => animation.playState === 'running')).toBe(false));
      // Section navigation uses the same reveal feedback without selecting cards.
      const selectedCards = [...dialog.querySelectorAll('.tp-card[data-selected]')];
      for (const section of dialog.querySelectorAll('.tp-section')) {
        const heading = section.querySelector('.tp-section-trigger');
        const destination = dialog.querySelector(\`.tp-right .tp-target[data-target="\${section.dataset.target}"]\`);
        await userEvent.click(heading);
        await expect(destination.getAnimations().some(animation => animation.effect.getTiming().duration === 4000)).toBe(true);
      }
      const attachmentHeading = dialog.querySelector('.tp-section[data-target="attachments"] .tp-section-trigger');
      attachmentHeading.focus();
      await userEvent.keyboard('{Enter}');
      await expect(document.activeElement).toBe(attachmentHeading);
      await expect([...dialog.querySelectorAll('.tp-card[data-selected]')]).toEqual(selectedCards);
      const attachmentCard = dialog.querySelector('.tp-section[data-target="attachments"] .tp-card[data-selected]');
      await userEvent.hover(attachmentCard);
      await expect(getComputedStyle(dialog.querySelector('.tp-target[data-target="attachments"]')).outlineStyle).toBe('solid');
      await userEvent.click(attachmentCard);
      await expect(attachmentCard).toHaveAttribute('data-selected');
      await waitFor(() => {
        const previewRect = rightPanel.getBoundingClientRect();
        const attachmentRect = dialog.querySelector('.tp-target[data-target="attachments"]').getBoundingClientRect();
        expect(attachmentRect.top).toBeGreaterThanOrEqual(previewRect.top);
        expect(attachmentRect.bottom).toBeLessThanOrEqual(previewRect.bottom + 1);
      });
      await userEvent.click(selectedCard);
      await waitFor(() => {
        const previewRect = rightPanel.getBoundingClientRect();
        const fieldRect = dialog.querySelector('.tp-target[data-target="last-name"]').getBoundingClientRect();
        expect(fieldRect.top).toBeGreaterThanOrEqual(previewRect.top);
        expect(fieldRect.bottom).toBeLessThanOrEqual(previewRect.bottom + 1);
      });
      const fieldTarget = dialog.querySelector('.tp-target[data-target="last-name"]');
      const feedback = fieldTarget.getAnimations().find(animation => animation.effect.getTiming().duration === 4000);
      await expect(feedback).toBeTruthy();
      await expect(feedback.effect.getTiming().easing).toBe('ease-out');
      await feedback.finished;
      await expect(getComputedStyle(fieldTarget).outlineStyle).toBe('none');
    }
  }
}`,...q.parameters?.docs?.source}}},q.play=void 0,J=[`DesignedTemplatePreview`]}))();export{q as DesignedTemplatePreview,J as __namedExportsOrder,N as default};