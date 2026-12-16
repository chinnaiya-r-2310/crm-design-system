import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,t as r}from"./iframe-CmIw4GE9.js";import{r as i,t as a}from"./Button-9SxZ2RGg.js";import{n as o,t as s}from"./Tooltip-BiUR-Exn.js";import{n as c,t as l}from"./Tabs-Bi0OVNfI.js";import{n as u,t as d}from"./Modal-CtBbt57W.js";import{n as f,t as p}from"./Radio-3Mq0hTKG.js";import{n as m,t as h}from"./Table-DNNN5iFP.js";import{t as g}from"./CrmFonts-CF6NSUVL.js";var _=e((()=>{}));function v({name:e,label:t,selected:n,onSelect:r,wide:i,children:a}){return(0,k.jsxs)(`div`,{className:`tp-card`,"data-selected":n||void 0,"data-wide-surface":i&&!n?``:void 0,onClick:e=>{e.currentTarget.closest(`fieldset:disabled`)||r()},children:[(0,k.jsxs)(`div`,{className:`tp-card-head`,children:[(0,k.jsx)(p,{name:e,label:t,checked:n,onChange:r}),a.criteria]}),a.body]})}function y({title:e,subtitle:t,target:n,children:r}){return(0,k.jsxs)(`section`,{className:`tp-section`,"data-target":n,children:[(0,k.jsxs)(`h3`,{className:`tp-section-title`,children:[(0,k.jsxs)(`span`,{children:[e,` `,(0,k.jsxs)(`span`,{className:`tp-section-subtitle`,children:[`- `,t]})]}),(0,k.jsx)(s,{content:`Locate in preview`,placement:`top`,followCursor:!0,delay:0,wrapperStyle:{display:`flex`,flexShrink:0},children:(0,k.jsx)(`button`,{type:`button`,className:`tp-section-trigger`,"aria-label":`Show ${e} - ${t} in preview`,onClick:e=>{e.detail>0&&e.currentTarget.blur()},children:(0,k.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`tp-section-preview-icon`,"aria-hidden":`true`,focusable:`false`,children:[(0,k.jsx)(`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}),(0,k.jsx)(`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}),(0,k.jsx)(`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}),(0,k.jsx)(`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}),(0,k.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3`}),(0,k.jsx)(`path`,{d:`m16 16-1.9-1.9`})]})})})]}),r]})}function b({name:e,subtitle:t,boxed:n,wide:r,showField:i,fallbackField:a,parentUnavailable:o=!1}){let[c,l]=(0,A.useState)(`c1`);return(0,k.jsx)(y,{title:`Merge Field`,subtitle:t,target:e,children:(0,k.jsx)(s,{content:`Conditions for the merge field cannot be edited as the parent component "Text component 1" is not available.`,disabled:!o,variant:`white`,placement:`top`,followCursor:!0,delay:0,wrapperClassName:`tp-merge-field-tooltip`,children:(0,k.jsxs)(`fieldset`,{className:`tp-cards tp-merge-field-cards`,disabled:o,"data-boxed":n||void 0,"data-wide":r||void 0,children:[(0,k.jsx)(v,{name:e,label:`Condition 1`,selected:c===`c1`,onSelect:()=>l(`c1`),children:{criteria:(0,k.jsx)(U,{field:`Lead Status`,operator:`IS`,value:`Qualified`}),body:(0,k.jsx)(W,{label:`Show Field`,children:i})}}),(0,k.jsx)(v,{name:e,label:B,selected:c===`fallback`,onSelect:()=>l(`fallback`),wide:r,children:{criteria:null,body:(0,k.jsx)(W,{label:`Show Field`,children:a})}})]})})})}function x({left:e,right:t,mobileRight:n,surface:r,isOpen:i,onClose:a}){let[o,s]=(0,A.useState)(`condition`),[c,u]=(0,A.useState)(`desktop`),[f,p]=(0,A.useState)(null),m=(0,A.useRef)(null),h=(0,A.useRef)([]);(0,A.useEffect)(()=>()=>h.current.forEach(e=>e.cancel()),[]),(0,A.useEffect)(()=>{let e=m.current;if(!e)return;let t=e.querySelector(`.tp-right`),n=new Map,r=()=>{e.querySelectorAll(`.tp-section`).forEach(e=>{let t=[...n].some(([t,n])=>n&&t.isConnected&&t.dataset.target===e.dataset.target);e.toggleAttribute(`data-preview-visible`,t)})},i=new IntersectionObserver(e=>{e.forEach(({target:e,isIntersecting:t,intersectionRect:r})=>{n.set(e,t&&r.width>0&&r.height>0)}),r()},{root:t}),a=()=>{for(let e of n.keys())t.contains(e)||(i.unobserve(e),n.delete(e));t.querySelectorAll(`.tp-target[data-target]`).forEach(e=>{n.has(e)||(n.set(e,!1),i.observe(e))}),r()};a();let o=new MutationObserver(a);return o.observe(t,{childList:!0,subtree:!0}),()=>{i.disconnect(),o.disconnect()}},[i,c]);let g=e=>{let t=e.target.closest(`.tp-card`);return t&&!t.disabled&&!t.closest(`fieldset:disabled`)?t.dataset.target??t.closest(`.tp-section`)?.dataset.target??null:null},_=e=>p(g(e)),v=e=>{let t=e.target.closest(`.tp-section-trigger`),n=t?.closest(`.tp-section`);if(n?.querySelector(`fieldset:disabled`))return;let r=t?n?.dataset.target:g(e);if(!r)return;p(null);let i=m.current?.querySelectorAll(`.tp-right .tp-target[data-target="${r}"]`),a=i?.[0];if(!a)return;h.current.forEach(e=>e.cancel());let o=[`component`,`table`,`table-row`,`table-column`].includes(r),s=getComputedStyle(m.current).getPropertyValue(o?`--tp-success-border`:`--ds-text-link`).trim();h.current=Array.from(i,e=>e.animate([{backgroundColor:`color-mix(in srgb, ${s} 12%, transparent)`,outlineColor:s,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:0},{backgroundColor:`color-mix(in srgb, ${s} 12%, transparent)`,outlineColor:s,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:.5},{backgroundColor:`transparent`,outlineColor:`transparent`,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:1}],{duration:4e3,easing:`ease-out`}));let c=a.parentElement;for(;c&&![`auto`,`scroll`].includes(getComputedStyle(c).overflowY);)c=c.parentElement;if(!c)return;let l=a.getBoundingClientRect(),u=c.getBoundingClientRect();c.scrollTo({top:c.scrollTop+l.top-u.top-c.clientTop-(c.clientHeight-l.height)/2,behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`})},y=(0,A.useId)();return(0,k.jsx)(d,{isOpen:i,onClose:a,title:L,description:R,width:1213,className:`tp-modal tp-root`,showFooter:!1,showClose:!0,disableAutoFocus:!0,children:(0,k.jsx)(`div`,{className:`tp-workspace`,children:(0,k.jsxs)(`div`,{className:`tp-panels`,ref:m,"data-highlight":f,children:[(0,k.jsxs)(`div`,{className:`tp-left`,onClick:v,onMouseOver:_,onMouseOut:e=>{e.target.closest(`.tp-card`)?.contains(e.relatedTarget)||p(null)},onMouseLeave:()=>p(null),onFocus:_,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||p(null)},children:[(0,k.jsx)(l,{tabs:z,activeTab:o,onChange:s}),(0,k.jsx)(`div`,{className:`tp-sections`,children:e})]}),(0,k.jsxs)(`div`,{className:`tp-right`,"data-surface":r,children:[(0,k.jsxs)(`div`,{className:`tp-device-tabs`,"data-device":c,role:`tablist`,"aria-label":`Preview device`,onKeyDown:e=>{if([`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)){e.preventDefault();let t=e.key===`Home`?`desktop`:e.key===`End`||c===`desktop`?`mobile`:`desktop`;u(t),e.currentTarget.querySelector(`[data-device="${t}"]`).focus()}},children:[(0,k.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`desktop`,id:`${y}-desktop`,"aria-controls":`${y}-panel`,tabIndex:c===`desktop`?0:-1,"aria-selected":c===`desktop`,onClick:()=>u(`desktop`),children:[(0,k.jsx)(`img`,{src:I(`monitor.svg`),alt:``,width:`12`,height:`12`}),`Desktop`]}),(0,k.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`mobile`,id:`${y}-mobile`,"aria-controls":`${y}-panel`,tabIndex:c===`mobile`?0:-1,"aria-selected":c===`mobile`,onClick:()=>u(`mobile`),children:[(0,k.jsx)(`img`,{src:I(`mobile.svg`),alt:``,width:`9.5`,height:`13.5`}),`Mobile`]})]}),(0,k.jsx)(`div`,{className:`tp-device-panel`,role:`tabpanel`,id:`${y}-panel`,"aria-labelledby":`${y}-${c}`,"data-device":c,children:(0,k.jsx)(`div`,{className:`tp-device-content`,children:c===`desktop`?t:n},c)})]})]})})})}function S({children:e}){let[t,n]=(0,A.useState)(!0);return(0,k.jsxs)(`div`,{className:`tp-trigger-page`,children:[(0,k.jsx)(a,{variant:`primary`,onClick:()=>n(!0),children:`Open Template Preview`}),e({isOpen:t,onClose:()=>n(!1)})]})}function C(e){let[t,n]=(0,A.useState)(!0),[r,i]=(0,A.useState)({table:!0,row:!0,column:!0}),a=e=>{i(t=>e!==`table`&&!t.table?t:{...t,[e]:!t[e]})},o=(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(y,{title:`Components`,subtitle:`Text Component 1`,target:`component`,children:(0,k.jsx)(`div`,{className:`tp-cards`,"data-wide":!0,children:(0,k.jsxs)(`div`,{className:`tp-card`,"data-success":t||void 0,role:`button`,tabIndex:0,"aria-label":`Text Component 1 condition`,"aria-pressed":t,onClick:()=>n(e=>!e),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())},children:[t&&(0,k.jsx)(J,{}),(0,k.jsxs)(`div`,{className:`tp-card-head`,children:[(0,k.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,k.jsx)(U,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`})]})]})})}),(0,k.jsx)(b,{name:`last-name`,parentUnavailable:!t,subtitle:"Last Name (${leads.lastname})",boxed:!0,showField:"Last Name (${leads.lastname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,k.jsx)(b,{name:`company-name`,subtitle:"Company Name (${leads.companyname})",boxed:!0,showField:"Lead Name (${leads.leadname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,k.jsx)(y,{title:`Table Component`,subtitle:`Holiday offers`,target:`table`,children:(0,k.jsxs)(`div`,{className:`tp-cards`,children:[(0,k.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-success":r.table||void 0,"aria-label":`Table Component condition`,"aria-pressed":r.table,onClick:()=>a(`table`),children:[r.table&&(0,k.jsx)(J,{}),(0,k.jsxs)(`span`,{className:`tp-card-head`,children:[(0,k.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,k.jsx)(U,{field:`Lead Status`,operator:`IS`,value:`Qualified`})]})]}),(0,k.jsx)(`div`,{className:`tp-table-secondary`,role:`group`,"aria-label":`Table Component options`,"aria-disabled":!r.table,children:[{part:`row`,label:`Row`,field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`},{part:`column`,label:`Column`,field:`Type`,operator:`IS`,value:`Premium`}].map(({part:e,label:t,field:n,operator:i,value:o})=>(0,k.jsx)(s,{content:`Conditions for the ${e} cannot be edited as the parent component "Table component name 1" is not available.`,disabled:r.table,variant:`white`,placement:`top`,followCursor:!0,delay:0,wrapperClassName:`tp-disabled-card-tooltip`,children:(0,k.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-target":`table-${e}`,"data-success":r[e]||void 0,disabled:!r.table,"aria-label":`Table ${t} condition`,"aria-pressed":r[e],onClick:()=>a(e),children:[r[e]&&(0,k.jsx)(J,{}),(0,k.jsxs)(`span`,{className:`tp-card-head`,children:[(0,k.jsx)(`span`,{className:`tp-card-title`,children:t}),(0,k.jsx)(U,{field:n,operator:i,value:o})]})]})},e))})]})}),(0,k.jsx)(w,{})]}),c=(0,k.jsxs)(`div`,{className:`tp-preview`,"data-designed":!0,children:[(0,k.jsx)(`div`,{className:`tp-email-artwork`,children:(0,k.jsx)(`img`,{className:`tp-preview-image`,src:I(`holidays-email.png`),alt:`Happy Holidays email template`})}),(0,k.jsx)(O,{componentSelected:t,tableSelection:r}),(0,k.jsx)(T,{})]});return(0,k.jsx)(x,{...e,left:o,right:c,mobileRight:(0,k.jsx)(D,{componentSelected:t,tableSelection:r}),surface:`muted`})}function w(){let[e,t]=(0,A.useState)(`c1`);return(0,k.jsx)(y,{title:`Attachments`,subtitle:`5 Files`,target:`attachments`,children:(0,k.jsxs)(`div`,{className:`tp-cards`,"data-wide":!0,children:[(0,k.jsx)(v,{name:`attachments`,label:`Condition 1`,selected:e===`c1`,onSelect:()=>t(`c1`),children:{criteria:(0,k.jsx)(U,{field:`Type`,operator:`IS`,value:`Premium`}),body:(0,k.jsxs)(`div`,{className:`tp-attach`,children:[(0,k.jsx)(`span`,{className:`tp-field-label`,children:`Send Attachments`}),(0,k.jsxs)(`div`,{className:`tp-attach-list`,children:[(0,k.jsxs)(`div`,{className:`tp-file`,children:[(0,k.jsx)(G,{}),(0,k.jsxs)(`span`,{children:[`My Docs.doc - `,(0,k.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,k.jsx)(q,{})]})]})}}),(0,k.jsx)(v,{name:`attachments`,label:`Condition 2`,selected:e===`c2`,onSelect:()=>t(`c2`),children:{criteria:(0,k.jsx)(U,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`}),body:(0,k.jsxs)(W,{label:`Attach`,children:[`2 Files from `,(0,k.jsx)(`span`,{className:`tp-field-strong`,children:`Personal data`}),` field`]})}})]})})}function T(){return(0,k.jsxs)(`section`,{className:`tp-preview-attachments tp-target`,"data-target":`attachments`,"aria-label":`Email attachments`,children:[(0,k.jsx)(`h3`,{children:`Attachments`}),(0,k.jsxs)(`div`,{className:`tp-file`,children:[(0,k.jsx)(G,{}),(0,k.jsxs)(`span`,{children:[`My Docs.doc `,(0,k.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,k.jsx)(q,{})]})}function E({row:e,column:t}){let n=(0,A.useRef)(null),[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{let e=n.current,t=()=>{let t=e.getBoundingClientRect(),n=e=>{let n=Array.from(e,e=>e.getBoundingClientRect());if(!n.length)return null;let r=Math.min(...n.map(e=>e.left)),i=Math.min(...n.map(e=>e.top));return{left:r-t.left,top:i-t.top,width:Math.max(...n.map(e=>e.right))-r,height:Math.max(...n.map(e=>e.bottom))-i}};i({"table-row":n(e.querySelectorAll(`tr:has([data-table-row]) > td`)),"table-column":n(e.querySelectorAll(`:is(th, td):has([data-table-column])`))})},r=new ResizeObserver(t);return r.observe(e),e.querySelectorAll(`th, td`).forEach(e=>r.observe(e)),t(),()=>r.disconnect()},[e,t]),(0,k.jsx)(`section`,{className:`tp-preview-table tp-target`,"data-target":`table`,"aria-label":`Email table`,children:(0,k.jsxs)(`div`,{className:`tp-table-highlight-frame`,ref:n,children:[(0,k.jsx)(h,{variant:`report`,width:`100%`,resizable:!1,columns:[{key:`offer`,label:`Offer`,render:(e,t)=>(0,k.jsx)(`span`,{"data-table-row":t.id===`new-year`?``:void 0,children:e})},{key:`savings`,label:`Savings`},...t?[{key:`benefit`,label:(0,k.jsx)(`span`,{"data-table-column":!0,children:`Premium benefit`}),render:e=>(0,k.jsx)(`span`,{"data-table-column":!0,children:e})}]:[]],rows:[{id:`holiday`,offer:`Holiday essentials`,savings:`15%`,benefit:`Free delivery`},...e?[{id:`new-year`,offer:`New Year collection`,savings:`20%`,benefit:`Early access`}]:[]]}),Object.entries(r).map(([e,t])=>t&&(0,k.jsx)(`div`,{className:`tp-target`,"data-target":e,style:t,"aria-hidden":`true`},e))]})})}function D({componentSelected:e,tableSelection:t}){return(0,k.jsxs)(`article`,{className:`tp-mobile-email`,children:[(0,k.jsx)(`div`,{className:`tp-mobile-art`,children:(0,k.jsx)(`img`,{src:I(`holidays-email.png`),alt:`Snowman in a winter landscape`})}),(0,k.jsx)(O,{mobile:!0,componentSelected:e,tableSelection:t}),(0,k.jsx)(T,{})]})}function O({mobile:e=!1,componentSelected:t,tableSelection:n}){return(0,k.jsxs)(`div`,{className:`tp-mobile-content tp-email-content`,children:[e&&(0,k.jsx)(`h2`,{children:`Happy Holidays`}),t&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{className:`tp-target`,"data-target":`last-name`,children:"Dear ${leads.lastname},"}),(0,k.jsx)(`p`,{className:`tp-target`,"data-target":`component`,children:`During this holiday season, our thoughts turn gratefully to those who have made our success possible. It is in this spirit that we say thank you and best wishes for the holidays and New Year.`})]}),(0,k.jsx)(`p`,{children:`As a special thank you, we’ve attached a coupon for a Christmas present from us. Happy Holidays!`}),n.table&&(0,k.jsx)(E,{row:n.row,column:n.column}),(0,k.jsx)(`div`,{className:`tp-email-cta`,role:`img`,"aria-label":`More Offers button in email template`}),H]})}var k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{k=r(),A=t(n(),1),u(),c(),f(),i(),m(),o(),g(),_(),{expect:j,userEvent:M,waitFor:N,within:P}=__STORYBOOK_MODULE_TEST__,F={title:`Work Items/Template Preview`,parameters:{layout:`fullscreen`,docs:{description:{component:`Modal that previews a conditional email template. The left panel lists each merge field, component or attachment block with its conditions (Condition View); the right panel shows the rendered template for Desktop or Mobile.`}}},play:void 0},I=e=>`/crm-design-system/images/template-preview/${e}`,L=`Holiday Wishes 2023`,R=`Greatings! Wishing you a Happy Holidays and Happy New Year!`,z=[{id:`condition`,label:`Condition View`},{id:`record`,label:`Record View`}],B=`If none of the above conditions matches,`,V=`Northstar & Co.`,H=(0,k.jsxs)(`header`,{className:`tp-email-brand tp-target`,"data-target":`company-name`,children:[(0,k.jsx)(`span`,{className:`tp-email-logo`,role:`img`,"aria-label":`${V} logo`,children:`N`}),(0,k.jsx)(`strong`,{children:V})]}),U=({index:e=1,field:t,operator:n,value:r})=>(0,k.jsxs)(`div`,{className:`tp-criteria`,children:[(0,k.jsx)(`span`,{className:`tp-criteria-index`,children:e}),(0,k.jsxs)(`span`,{children:[t,`  `,(0,k.jsx)(`span`,{className:`tp-criteria-op`,children:n}),`  `,r]})]}),W=({label:e,children:t})=>(0,k.jsxs)(`div`,{className:`tp-field`,children:[(0,k.jsx)(`span`,{className:`tp-field-label`,children:e}),(0,k.jsx)(`span`,{children:t})]}),G=()=>(0,k.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,k.jsx)(`path`,{d:`M3.5 1h6.2L13 4.3V15H3.5z`,fill:`#fff`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,k.jsx)(`path`,{d:`M9.5 1v3.5H13`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,k.jsx)(`path`,{d:`M5.6 7.2h5M5.6 9.4h5M5.6 11.6h3`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinecap:`round`}),(0,k.jsx)(`rect`,{x:`0.8`,y:`3.6`,width:`6.4`,height:`5.6`,rx:`0.8`,fill:`#4a8de9`}),(0,k.jsx)(`path`,{d:`M2 4.9l.9 2.6.8-2 .8 2 .9-2.6`,stroke:`#fff`,strokeWidth:`0.8`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`})]}),K=({children:e})=>(0,k.jsxs)(`div`,{className:`tp-source`,children:[(0,k.jsx)(`img`,{className:`tp-source-icon`,src:I(`link-chain.svg`),alt:``}),(0,k.jsx)(`span`,{children:e}),(0,k.jsx)(`img`,{className:`tp-info`,src:I(`info-small.svg`),alt:``})]}),q=()=>(0,k.jsx)(K,{children:`2 Files from “Personal Data” field `}),J=()=>(0,k.jsx)(`span`,{className:`tp-success-badge`,"aria-hidden":`true`,children:(0,k.jsx)(`svg`,{width:`9`,height:`7`,viewBox:`0 0 9 7`,fill:`none`,children:(0,k.jsx)(`path`,{d:`M1 3.6L3.2 5.8 8 1`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}),Y={name:`Template preview`,render:()=>(0,k.jsx)(S,{children:e=>(0,k.jsx)(C,{...e})}),play:async({canvasElement:e})=>{let t=P(e.ownerDocument.body);await N(()=>j(t.getByRole(`dialog`)).toBeVisible()),await N(()=>j(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let n=t.getByRole(`dialog`);await N(()=>j(Math.abs(n.getBoundingClientRect().height-window.innerHeight*.9)).toBeLessThan(2)),await e.ownerDocument.fonts.ready;let r=n.querySelector(`.tp-email-content [data-target="component"]`);await j(r.tagName).toBe(`P`),await j(r).toHaveTextContent(`During this holiday season`);let i=async()=>{await j(t.getByRole(`img`,{name:`${V} logo`})).toBeVisible();let e=n.querySelector(`.tp-email-brand`);await j(n.querySelectorAll(`.tp-email-brand`)).toHaveLength(1),await j(e.previousElementSibling).toHaveClass(`tp-email-cta`),await j(e.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.querySelector(`.tp-email-cta`).getBoundingClientRect().bottom);for(let e of[`.tp-email-content`,`.tp-preview-table .table-report`,`.tp-preview-attachments`,`.tp-email-brand`])await j(getComputedStyle(n.querySelector(e)).fontFamily.split(`,`)[0].replaceAll(`"`,``)).toBe(`Tahoma`);let r=n.querySelector(`.tp-preview-table .table-report`);await j(getComputedStyle(r).borderRadius).toBe(`0px`);for(let e of r.querySelectorAll(`tbody tr:last-child > td`))await j(getComputedStyle(e).borderBottomWidth).toBe(`0px`);let i=n.querySelector(`.tp-preview-table`),a=n.querySelector(`.tp-email-cta`);await j(i.nextElementSibling).toBe(a),await j(i.getBoundingClientRect().bottom).toBeLessThanOrEqual(a.getBoundingClientRect().top),await j(getComputedStyle(i).borderTopWidth).toBe(`0px`),await j(getComputedStyle(e).justifyContent).toBe(`center`);let o=[...e.children].map(e=>e.getBoundingClientRect());await j(Math.abs((o[0].left+o.at(-1).right)/2-(e.getBoundingClientRect().left+e.getBoundingClientRect().right)/2)).toBeLessThan(1),await j(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderTopWidth).toBe(`1px`),await j(i.querySelector(`h3, .tp-table-description`)).toBeNull(),await j(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderRadius).toBe(`0px`)};await i();let a=n.querySelector(`.tp-left .tabs-tab-bar`);await j(parseFloat(getComputedStyle(a).columnGap)).toBeGreaterThanOrEqual(30),await j(Math.abs(a.querySelector(`.tabs-tab`).getBoundingClientRect().left-n.querySelector(`.modal-title`).getBoundingClientRect().left)).toBeLessThan(1);for(let e of a.querySelectorAll(`.tabs-tab`))await M.click(e),await N(()=>j(Math.abs(a.querySelector(`.tabs-indicator`).getBoundingClientRect().width-e.querySelector(`.tabs-label`).getBoundingClientRect().width)).toBeLessThan(1));await M.click(t.getByRole(`tab`,{name:`Condition View`,exact:!0}));let o=t.getByRole(`button`,{name:`Close modal`,exact:!0});await j(getComputedStyle(o).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await j(getComputedStyle(o).borderRadius).toBe(`50%`),await j(n.querySelector(`.tp-preview-table .table-report`)).toBeInTheDocument();let s=n.querySelector(`.tp-sections`),c=s.querySelector(`.tp-section[data-target="component"]`);await j(s.querySelector(`.tp-section`)).toBe(c),await j(c.nextElementSibling).toHaveAttribute(`data-target`,`last-name`),await j(c.nextElementSibling.nextElementSibling).toHaveAttribute(`data-target`,`company-name`);let l=s.querySelector(`.tp-section-title`);for(let e of s.querySelectorAll(`.tp-section-title, .tp-section-subtitle`))await j(getComputedStyle(e).fontFamily).toBe(getComputedStyle(e).getPropertyValue(`--crm-font-semibold`).trim()),await j(getComputedStyle(e).fontWeight).toBe(`400`);s.scrollTop=70,await N(()=>j(Math.abs(l.getBoundingClientRect().top-s.getBoundingClientRect().top)).toBeLessThan(1)),await j(s.scrollTop).toBeGreaterThan(0);for(let e of s.querySelectorAll(`.tp-section-title`)){let t=e.getBoundingClientRect();await j(Math.abs(t.left-s.getBoundingClientRect().left)).toBeLessThan(1),await j(getComputedStyle(e).backgroundColor).toBe(`rgb(255, 255, 255)`),await j(t.right).toBeGreaterThanOrEqual(e.parentElement.querySelector(`.tp-cards`).getBoundingClientRect().right)}for(let e of s.querySelectorAll(`.tp-card`)){let t=getComputedStyle(e);await j(parseFloat(t.paddingRight)+parseFloat(t.borderRightWidth)).toBe(21);let n=e.parentElement,r=getComputedStyle(n),i=parseFloat(r.paddingRight)+parseFloat(r.borderRightWidth);await j(Math.abs(n.getBoundingClientRect().right-e.getBoundingClientRect().right-i)).toBeLessThan(1)}s.scrollTop=0,await j(t.queryByRole(`navigation`,{name:`Template`})).not.toBeInTheDocument(),await j(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument();let u=t.getByRole(`button`,{name:`Text Component 1 condition`});await j(u).toHaveAttribute(`aria-pressed`,`true`);let d=u.querySelector(`.tp-success-badge`);await j(getComputedStyle(d).boxShadow).toBe(`rgb(255, 255, 255) 0px 0px 0px 2px`),await j(d.getBoundingClientRect().width).toBe(16);for(let e of[!1,!0,!1,!0]){await M.click(u),await j(u).toHaveAttribute(`aria-pressed`,String(e)),await j(u.hasAttribute(`data-success`)).toBe(e),await j(!!u.querySelector(`.tp-success-badge`)).toBe(e),await j(!!n.querySelector(`.tp-right [data-target="component"]`)).toBe(e);let r=n.querySelector(`.tp-section[data-target="last-name"]`),i=P(r).getAllByRole(`radio`),a=P(n.querySelector(`.tp-section[data-target="company-name"]`)).getAllByRole(`radio`);for(let e of a)await j(e).toBeEnabled();for(let t of i)e?await j(t).toBeEnabled():await j(t).toBeDisabled();if(!e){let e=i.map(e=>e.checked);for(let t of r.querySelectorAll(`.tp-card`))await j(getComputedStyle(t).pointerEvents).toBe(`none`),await j(getComputedStyle(t).backgroundColor).toBe(`rgb(245, 246, 248)`),await j(getComputedStyle(t).borderColor).toBe(`rgb(210, 217, 241)`),await j(getComputedStyle(t).borderWidth).toBe(`1px`),t.click(),await j(i.map(e=>e.checked)).toEqual(e);await M.hover(r.querySelector(`.tp-merge-field-tooltip`)),await j(t.getByRole(`tooltip`)).toHaveTextContent(`Conditions for the merge field cannot be edited as the parent component "Text component 1" is not available.`),await j(t.getByRole(`tooltip`)).toHaveClass(`tooltip-white`),await j(n.querySelector(`.tp-panels`)).not.toHaveAttribute(`data-highlight`,`last-name`),await j(n.querySelector(`.tp-right [data-target="last-name"]`)).toBeNull(),await M.unhover(r.querySelector(`.tp-merge-field-tooltip`))}}u.focus(),await M.keyboard(`{Enter}`),await j(u).toHaveAttribute(`aria-pressed`,`false`),await M.keyboard(` `),await j(u).toHaveAttribute(`aria-pressed`,`true`);let f=t.getByRole(`button`,{name:`Table Component condition`}),p=t.getByRole(`button`,{name:`Table Row condition`}),m=t.getByRole(`button`,{name:`Table Column condition`});await j(f).toHaveAttribute(`aria-pressed`,`true`),await M.click(p),await j(p).toHaveAttribute(`aria-pressed`,`false`);let h=[p,m].map(e=>[e,...e.querySelectorAll(`*`)].map(e=>getComputedStyle(e).color));await M.click(f),await j(f).toHaveAttribute(`aria-pressed`,`false`);for(let[e,r]of[p,m].entries()){await j(r).toBeDisabled(),await j(getComputedStyle(r).opacity).toBe(`1`),await j(getComputedStyle(r.querySelector(`.tp-card-head`)).opacity).toBe(`0.65`),await j(getComputedStyle(r).backgroundColor).toBe(`rgb(245, 246, 248)`),await j(getComputedStyle(r).borderColor).toBe(`rgb(210, 217, 241)`),await j(getComputedStyle(r).borderWidth).toBe(`1px`),await j([r,...r.querySelectorAll(`*`)].map(e=>getComputedStyle(e).color)).toEqual(h[e]);let i=getComputedStyle(r).borderColor,a=getComputedStyle(r).backgroundColor,o=r.getAttribute(`aria-pressed`);await M.click(r.parentElement),r.focus(),await j(r).not.toHaveFocus(),await j(r).toHaveAttribute(`aria-pressed`,o),await M.hover(r.parentElement),await j(t.getByRole(`tooltip`)).toHaveTextContent(`Conditions for the ${e===0?`row`:`column`} cannot be edited as the parent component "Table component name 1" is not available.`),await j(t.getByRole(`tooltip`)).toHaveClass(`tooltip-white`),await j(getComputedStyle(r).borderColor).toBe(i),await j(getComputedStyle(r).backgroundColor).toBe(a),await j(n.querySelector(`.tp-panels`)).not.toHaveAttribute(`data-highlight`,r.dataset.target),await j(n.querySelector(`.tp-right [data-target="table"]`)).toBeNull(),await j(r).toHaveAttribute(`aria-pressed`,o),await M.unhover(r.parentElement)}f.focus(),await M.keyboard(`{Enter}`);for(let e of[p,m])await j(e).toBeEnabled();await j(p).toHaveAttribute(`aria-pressed`,`false`),await j(m).toHaveAttribute(`aria-pressed`,`true`),await j(n.querySelector(`.tp-right [data-table-row]`)).toBeNull(),await M.click(p),await j(n.querySelector(`.tp-right [data-table-row]`)).not.toBeNull(),m.focus(),await M.keyboard(` `),await j(m).toHaveAttribute(`aria-pressed`,`false`),await j(n.querySelector(`.tp-right [data-table-column]`)).toBeNull(),await M.click(m);let g=m.getBoundingClientRect().top-p.getBoundingClientRect().bottom;await j(g).toBeGreaterThanOrEqual(16);for(let e of[p,m])await j(Math.abs(e.getBoundingClientRect().width-f.getBoundingClientRect().width)).toBeLessThan(1),await j(Math.abs(e.getBoundingClientRect().left-f.getBoundingClientRect().left)).toBeLessThan(1);for(let[e,t,r]of[[p,`table-row`,`tr:has([data-table-row]) > td`],[m,`table-column`,`:is(th, td):has([data-table-column])`]]){await M.hover(e);let i=n.querySelectorAll(`.tp-target[data-target="${t}"]`);await j(i).toHaveLength(1);let a=i[0];await j(getComputedStyle(a).outlineStyle).toBe(`solid`),await j(n.querySelectorAll(`.table-report .tp-target`)).toHaveLength(0),await N(()=>{let e=Array.from(n.querySelectorAll(`.tp-preview-table ${r}`),e=>e.getBoundingClientRect()),t=a.getBoundingClientRect();j(Math.abs(t.left-Math.min(...e.map(e=>e.left)))).toBeLessThan(1),j(Math.abs(t.right-Math.max(...e.map(e=>e.right)))).toBeLessThan(1),j(Math.abs(t.top-Math.min(...e.map(e=>e.top)))).toBeLessThan(1),j(Math.abs(t.bottom-Math.max(...e.map(e=>e.bottom)))).toBeLessThan(1)}),await M.unhover(e)}s.scrollTop=0;let _=n.querySelector(`.tp-section[data-target="last-name"] .tp-card[data-selected]`),v=n.querySelector(`.tp-section[data-target="last-name"] .tp-card:not([data-selected])`),y=n.querySelector(`.tp-target[data-target="last-name"]`);for(let e of n.querySelectorAll(`.tp-card:has(.radio-circle)`))await j(getComputedStyle(e.querySelector(`.radio-circle`)).visibility).toBe(e.hasAttribute(`data-selected`)?`visible`:`hidden`);let b=getComputedStyle(_).borderColor,x=getComputedStyle(_).backgroundColor;await M.hover(_),await j(getComputedStyle(_).borderColor).toBe(b),await j(getComputedStyle(_).backgroundColor).toBe(x),await j(getComputedStyle(y).outlineStyle).toBe(`solid`),await M.hover(v),await j(getComputedStyle(y).outlineStyle).toBe(`solid`);let S=getComputedStyle(n.querySelector(`.tp-section[data-target="company-name"] .tp-card:not([data-selected])`)).borderColor;await M.click(P(v).getByRole(`radio`)),await M.click(P(_).getByRole(`radio`)),P(v).getByRole(`radio`).focus(),await M.hover(v),await M.unhover(v),await j(getComputedStyle(v).borderColor).toBe(S),y.getAnimations().forEach(e=>e.finish()),await j(getComputedStyle(y).outlineStyle).toBe(`none`),await M.hover(u);let C=n.querySelector(`.tp-target[data-target="component"]`);await j(getComputedStyle(C).outlineColor).toBe(getComputedStyle(u.querySelector(`.tp-success-badge`)).backgroundColor),await j(getComputedStyle(C).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await M.unhover(u),await M.click(t.getByRole(`tab`,{name:`Mobile`,exact:!0})),await N(()=>j(t.getByRole(`heading`,{name:`Happy Holidays`})).toBeVisible()),await i(),await j(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument(),await j(t.getByRole(`img`,{name:`More Offers button in email template`})).toBeInTheDocument(),await j(t.getByRole(`tabpanel`)).toHaveAttribute(`data-device`,`mobile`);for(let e of[`last-name`,`component`,`company-name`,`attachments`]){let t=n.querySelector(`.tp-section[data-target="${e}"] .tp-card:not([data-selected])`),r=n.querySelector(`.tp-target[data-target="${e}"]`);await M.hover(t),await j(getComputedStyle(r).outlineStyle).toBe(`solid`),await M.unhover(t)}await M.click(t.getByRole(`tab`,{name:`Desktop`,exact:!0})),await N(()=>j(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let w=n.querySelector(`.tp-right`);for(let e of[`Desktop`,`Mobile`]){await M.click(t.getByRole(`tab`,{name:e,exact:!0})),await N(()=>j(n.querySelector(`.tp-device-panel`).getAnimations({subtree:!0}).some(e=>e.playState===`running`)).toBe(!1)),await M.click(u),await j(n.querySelector(`.tp-right [data-target="component"]`)).toBeNull(),await M.click(u),await j(n.querySelector(`.tp-right [data-target="component"]`)).not.toBeNull(),await M.click(f),await j(n.querySelector(`.tp-right [data-target="table"]`)).toBeNull(),await j(p).toBeDisabled(),await j(m).toBeDisabled(),await M.click(f),await j(n.querySelector(`.tp-right [data-target="table"]`)).not.toBeNull();let r=[...n.querySelectorAll(`.tp-card[data-selected]`)];for(let e of n.querySelectorAll(`.tp-section`)){let r=e.querySelector(`.tp-section-trigger`),i=n.querySelector(`.tp-right .tp-target[data-target="${e.dataset.target}"]`),a=r.querySelector(`.tp-section-preview-icon`),o=e.querySelector(`.tp-section-title > span`);await j(r.contains(o)).toBe(!1),i.getAnimations().forEach(e=>e.cancel()),await M.click(o),await j(i.getAnimations()).toHaveLength(0),await j(getComputedStyle(o).cursor).not.toBe(`pointer`),await j(a).toHaveAttribute(`aria-hidden`,`true`),await j(a.getBoundingClientRect().width).toBe(16),await j(a.getBoundingClientRect().height).toBe(16);for(let e of a.children)await j(getComputedStyle(e).strokeWidth).toBe(`1.5px`),await j(getComputedStyle(e).vectorEffect).toBe(`non-scaling-stroke`);i.scrollIntoView({block:`center`,behavior:`instant`}),await N(()=>j(e).toHaveAttribute(`data-preview-visible`)),r.focus(),await j(getComputedStyle(a).visibility).toBe(`visible`),await M.hover(r),await j(t.getByRole(`tooltip`)).toHaveTextContent(`Locate in preview`),await M.unhover(r),await M.click(r),await j(i.getAnimations().some(e=>e.effect.getTiming().duration===4e3)).toBe(!0),await M.unhover(r),await M.hover(n.querySelector(`.tp-right`)),await j(getComputedStyle(a).visibility).toBe(`hidden`)}let i=n.querySelector(`.tp-section[data-target="attachments"] .tp-section-trigger`);i.focus(),await M.keyboard(`{Enter}`),await j(document.activeElement).toBe(i),await j([...n.querySelectorAll(`.tp-card[data-selected]`)]).toEqual(r);let a=n.querySelector(`.tp-section[data-target="attachments"] .tp-card[data-selected]`);await M.hover(a),await j(getComputedStyle(n.querySelector(`.tp-target[data-target="attachments"]`)).outlineStyle).toBe(`solid`),await M.click(a),await j(a).toHaveAttribute(`data-selected`),await N(()=>{let e=w.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="attachments"]`).getBoundingClientRect();j(t.top).toBeGreaterThanOrEqual(e.top),j(t.bottom).toBeLessThanOrEqual(e.bottom+1)}),await M.click(_),await N(()=>{let e=w.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="last-name"]`).getBoundingClientRect();j(t.top).toBeGreaterThanOrEqual(e.top),j(t.bottom).toBeLessThanOrEqual(e.bottom+1)});let o=n.querySelector(`.tp-target[data-target="last-name"]`),s=o.getAnimations().find(e=>e.effect.getTiming().duration===4e3);await j(s).toBeTruthy(),await j(s.effect.getTiming().easing).toBe(`ease-out`),await s.finished,await j(getComputedStyle(o).outlineStyle).toBe(`none`)}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
    const componentSection = sections.querySelector('.tp-section[data-target="component"]');
    await expect(sections.querySelector('.tp-section')).toBe(componentSection);
    await expect(componentSection.nextElementSibling).toHaveAttribute('data-target', 'last-name');
    await expect(componentSection.nextElementSibling.nextElementSibling).toHaveAttribute('data-target', 'company-name');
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
      await expect(Boolean(dialog.querySelector('.tp-right [data-target="component"]'))).toBe(selected);
      const mergeSection = dialog.querySelector('.tp-section[data-target="last-name"]');
      const radios = within(mergeSection).getAllByRole('radio');
      const unrelatedRadios = within(dialog.querySelector('.tp-section[data-target="company-name"]')).getAllByRole('radio');
      for (const radio of unrelatedRadios) await expect(radio).toBeEnabled();
      for (const radio of radios) {
        if (selected) await expect(radio).toBeEnabled();else await expect(radio).toBeDisabled();
      }
      if (!selected) {
        const selection = radios.map(radio => radio.checked);
        for (const card of mergeSection.querySelectorAll('.tp-card')) {
          await expect(getComputedStyle(card).pointerEvents).toBe('none');
          await expect(getComputedStyle(card).backgroundColor).toBe('rgb(245, 246, 248)');
          await expect(getComputedStyle(card).borderColor).toBe('rgb(210, 217, 241)');
          await expect(getComputedStyle(card).borderWidth).toBe('1px');
          card.click();
          await expect(radios.map(radio => radio.checked)).toEqual(selection);
        }
        await userEvent.hover(mergeSection.querySelector('.tp-merge-field-tooltip'));
        await expect(page.getByRole('tooltip')).toHaveTextContent('Conditions for the merge field cannot be edited as the parent component "Text component 1" is not available.');
        await expect(page.getByRole('tooltip')).toHaveClass('tooltip-white');
        await expect(dialog.querySelector('.tp-panels')).not.toHaveAttribute('data-highlight', 'last-name');
        await expect(dialog.querySelector('.tp-right [data-target="last-name"]')).toBeNull();
        await userEvent.unhover(mergeSection.querySelector('.tp-merge-field-tooltip'));
      }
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
    const secondaryColors = [rowCard, columnCard].map(card => [card, ...card.querySelectorAll('*')].map(element => getComputedStyle(element).color));
    await userEvent.click(tableCard);
    await expect(tableCard).toHaveAttribute('aria-pressed', 'false');
    for (const [index, secondary] of [rowCard, columnCard].entries()) {
      await expect(secondary).toBeDisabled();
      await expect(getComputedStyle(secondary).opacity).toBe('1');
      await expect(getComputedStyle(secondary.querySelector('.tp-card-head')).opacity).toBe('0.65');
      await expect(getComputedStyle(secondary).backgroundColor).toBe('rgb(245, 246, 248)');
      await expect(getComputedStyle(secondary).borderColor).toBe('rgb(210, 217, 241)');
      await expect(getComputedStyle(secondary).borderWidth).toBe('1px');
      await expect([secondary, ...secondary.querySelectorAll('*')].map(element => getComputedStyle(element).color)).toEqual(secondaryColors[index]);
      const border = getComputedStyle(secondary).borderColor;
      const background = getComputedStyle(secondary).backgroundColor;
      const selected = secondary.getAttribute('aria-pressed');
      await userEvent.click(secondary.parentElement);
      secondary.focus();
      await expect(secondary).not.toHaveFocus();
      await expect(secondary).toHaveAttribute('aria-pressed', selected);
      await userEvent.hover(secondary.parentElement);
      await expect(page.getByRole('tooltip')).toHaveTextContent(\`Conditions for the \${index === 0 ? 'row' : 'column'} cannot be edited as the parent component "Table component name 1" is not available.\`);
      await expect(page.getByRole('tooltip')).toHaveClass('tooltip-white');
      await expect(getComputedStyle(secondary).borderColor).toBe(border);
      await expect(getComputedStyle(secondary).backgroundColor).toBe(background);
      await expect(dialog.querySelector('.tp-panels')).not.toHaveAttribute('data-highlight', secondary.dataset.target);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).toBeNull();
      await expect(secondary).toHaveAttribute('aria-pressed', selected);
      await userEvent.unhover(secondary.parentElement);
    }
    tableCard.focus();
    await userEvent.keyboard('{Enter}');
    for (const secondary of [rowCard, columnCard]) await expect(secondary).toBeEnabled();
    await expect(rowCard).toHaveAttribute('aria-pressed', 'false');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'true');
    await expect(dialog.querySelector('.tp-right [data-table-row]')).toBeNull();
    await userEvent.click(rowCard);
    await expect(dialog.querySelector('.tp-right [data-table-row]')).not.toBeNull();
    columnCard.focus();
    await userEvent.keyboard(' ');
    await expect(columnCard).toHaveAttribute('aria-pressed', 'false');
    await expect(dialog.querySelector('.tp-right [data-table-column]')).toBeNull();
    await userEvent.click(columnCard);
    const secondaryGap = columnCard.getBoundingClientRect().top - rowCard.getBoundingClientRect().bottom;
    await expect(secondaryGap).toBeGreaterThanOrEqual(16);
    for (const card of [rowCard, columnCard]) {
      await expect(Math.abs(card.getBoundingClientRect().width - tableCard.getBoundingClientRect().width)).toBeLessThan(1);
      await expect(Math.abs(card.getBoundingClientRect().left - tableCard.getBoundingClientRect().left)).toBeLessThan(1);
    }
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
    for (const condition of dialog.querySelectorAll('.tp-card:has(.radio-circle)')) {
      await expect(getComputedStyle(condition.querySelector('.radio-circle')).visibility).toBe(condition.hasAttribute('data-selected') ? 'visible' : 'hidden');
    }
    const selectedBorder = getComputedStyle(selectedCard).borderColor;
    const selectedBackground = getComputedStyle(selectedCard).backgroundColor;
    await userEvent.hover(selectedCard);
    await expect(getComputedStyle(selectedCard).borderColor).toBe(selectedBorder);
    await expect(getComputedStyle(selectedCard).backgroundColor).toBe(selectedBackground);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    await userEvent.hover(card);
    await expect(getComputedStyle(target).outlineStyle).toBe('solid');
    const idleBorder = getComputedStyle(dialog.querySelector('.tp-section[data-target="company-name"] .tp-card:not([data-selected])')).borderColor;
    await userEvent.click(within(card).getByRole('radio'));
    await userEvent.click(within(selectedCard).getByRole('radio'));
    within(card).getByRole('radio').focus();
    await userEvent.hover(card);
    await userEvent.unhover(card);
    await expect(getComputedStyle(card).borderColor).toBe(idleBorder);
    // Click feedback fades independently of the card's hover styling.
    target.getAnimations().forEach(animation => animation.finish());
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
      // Green-card visibility stays synchronized across both device previews.
      await userEvent.click(componentCard);
      await expect(dialog.querySelector('.tp-right [data-target="component"]')).toBeNull();
      await userEvent.click(componentCard);
      await expect(dialog.querySelector('.tp-right [data-target="component"]')).not.toBeNull();
      await userEvent.click(tableCard);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).toBeNull();
      await expect(rowCard).toBeDisabled();
      await expect(columnCard).toBeDisabled();
      await userEvent.click(tableCard);
      await expect(dialog.querySelector('.tp-right [data-target="table"]')).not.toBeNull();
      // Section navigation uses the same reveal feedback without selecting cards.
      const selectedCards = [...dialog.querySelectorAll('.tp-card[data-selected]')];
      for (const section of dialog.querySelectorAll('.tp-section')) {
        const heading = section.querySelector('.tp-section-trigger');
        const destination = dialog.querySelector(\`.tp-right .tp-target[data-target="\${section.dataset.target}"]\`);
        const previewIcon = heading.querySelector('.tp-section-preview-icon');
        const headingText = section.querySelector('.tp-section-title > span');
        await expect(heading.contains(headingText)).toBe(false);
        destination.getAnimations().forEach(animation => animation.cancel());
        await userEvent.click(headingText);
        await expect(destination.getAnimations()).toHaveLength(0);
        await expect(getComputedStyle(headingText).cursor).not.toBe('pointer');
        await expect(previewIcon).toHaveAttribute('aria-hidden', 'true');
        await expect(previewIcon.getBoundingClientRect().width).toBe(16);
        await expect(previewIcon.getBoundingClientRect().height).toBe(16);
        for (const shape of previewIcon.children) {
          await expect(getComputedStyle(shape).strokeWidth).toBe('1.5px');
          await expect(getComputedStyle(shape).vectorEffect).toBe('non-scaling-stroke');
        }
        destination.scrollIntoView({
          block: 'center',
          behavior: 'instant'
        });
        await waitFor(() => expect(section).toHaveAttribute('data-preview-visible'));
        heading.focus();
        await expect(getComputedStyle(previewIcon).visibility).toBe('visible');
        await userEvent.hover(heading);
        await expect(page.getByRole('tooltip')).toHaveTextContent('Locate in preview');
        await userEvent.unhover(heading);
        await userEvent.click(heading);
        await expect(destination.getAnimations().some(animation => animation.effect.getTiming().duration === 4000)).toBe(true);
        await userEvent.unhover(heading);
        await userEvent.hover(dialog.querySelector('.tp-right'));
        await expect(getComputedStyle(previewIcon).visibility).toBe('hidden');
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
}`,...Y.parameters?.docs?.source}}},Y.play=void 0,X=[`DesignedTemplatePreview`]}))();export{Y as DesignedTemplatePreview,X as __namedExportsOrder,F as default};