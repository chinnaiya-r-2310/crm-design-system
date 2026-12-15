import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,t as r}from"./iframe-j-ehzLKj.js";import{r as i,t as a}from"./Button-C7jU_kLM.js";import{n as o,t as s}from"./Tooltip-B1NtMFKs.js";import{n as c,t as l}from"./Icon-BvV3_HTX.js";import{n as u,t as d}from"./Tabs-qcfjgp4q.js";import{n as f,t as p}from"./Modal-BnPdbkMU.js";import{n as m,t as h}from"./Radio-B8-uzgU4.js";import{n as g,t as _}from"./Table-HcWrLpAm.js";import{t as v}from"./CrmFonts-CF6NSUVL.js";var y=e((()=>{}));function b({name:e,label:t,selected:n,onSelect:r,wide:i,children:a}){return(0,j.jsxs)(`div`,{className:`tp-card`,"data-selected":n||void 0,"data-wide-surface":i&&!n?``:void 0,onClick:e=>{e.currentTarget.closest(`fieldset:disabled`)||r()},children:[(0,j.jsxs)(`div`,{className:`tp-card-head`,children:[(0,j.jsx)(h,{name:e,label:t,checked:n,onChange:r}),a.criteria]}),a.body]})}function x({title:e,subtitle:t,target:n,children:r}){return(0,j.jsxs)(`section`,{className:`tp-section`,"data-target":n,children:[(0,j.jsxs)(`h3`,{className:`tp-section-title`,children:[(0,j.jsxs)(`span`,{children:[e,` `,(0,j.jsxs)(`span`,{className:`tp-section-subtitle`,children:[`- `,t]})]}),(0,j.jsx)(s,{content:`Locate in preview`,placement:`top`,followCursor:!0,delay:0,wrapperStyle:{display:`flex`,flexShrink:0},children:(0,j.jsx)(`button`,{type:`button`,className:`tp-section-trigger`,"aria-label":`Show ${e} - ${t} in preview`,onClick:e=>{e.detail>0&&e.currentTarget.blur()},children:(0,j.jsx)(l,{name:`RtExpand`,size:16,className:`tp-section-preview-icon`})})})]}),r]})}function S({name:e,subtitle:t,boxed:n,wide:r,showField:i,fallbackField:a,parentUnavailable:o=!1}){let[c,l]=(0,M.useState)(`c1`);return(0,j.jsx)(x,{title:`Merge Field`,subtitle:t,target:e,children:(0,j.jsx)(s,{content:`Conditions for the merge field cannot be edited as the parent component "Text component 1" is not available.`,disabled:!o,variant:`white`,placement:`top`,followCursor:!0,delay:0,wrapperClassName:`tp-merge-field-tooltip`,children:(0,j.jsxs)(`fieldset`,{className:`tp-cards tp-merge-field-cards`,disabled:o,"data-boxed":n||void 0,"data-wide":r||void 0,children:[(0,j.jsx)(b,{name:e,label:`Condition 1`,selected:c===`c1`,onSelect:()=>l(`c1`),children:{criteria:(0,j.jsx)(G,{field:`Lead Status`,operator:`IS`,value:`Qualified`}),body:(0,j.jsx)(K,{label:`Show Field`,children:i})}}),(0,j.jsx)(b,{name:e,label:H,selected:c===`fallback`,onSelect:()=>l(`fallback`),wide:r,children:{criteria:null,body:(0,j.jsx)(K,{label:`Show Field`,children:a})}})]})})})}function C({left:e,right:t,mobileRight:n,surface:r,isOpen:i,onClose:a}){let[o,s]=(0,M.useState)(`condition`),[c,l]=(0,M.useState)(`desktop`),[u,f]=(0,M.useState)(null),m=(0,M.useRef)(null),h=(0,M.useRef)([]);(0,M.useEffect)(()=>()=>h.current.forEach(e=>e.cancel()),[]),(0,M.useEffect)(()=>{let e=m.current;if(!e)return;let t=e.querySelector(`.tp-right`),n=new Map,r=()=>{e.querySelectorAll(`.tp-section`).forEach(e=>{let t=[...n].some(([t,n])=>n&&t.isConnected&&t.dataset.target===e.dataset.target);e.toggleAttribute(`data-preview-visible`,t)})},i=new IntersectionObserver(e=>{e.forEach(({target:e,isIntersecting:t,intersectionRect:r})=>{n.set(e,t&&r.width>0&&r.height>0)}),r()},{root:t}),a=()=>{for(let e of n.keys())t.contains(e)||(i.unobserve(e),n.delete(e));t.querySelectorAll(`.tp-target[data-target]`).forEach(e=>{n.has(e)||(n.set(e,!1),i.observe(e))}),r()};a();let o=new MutationObserver(a);return o.observe(t,{childList:!0,subtree:!0}),()=>{i.disconnect(),o.disconnect()}},[i,c]);let g=e=>{let t=e.target.closest(`.tp-card`);return t&&!t.disabled&&!t.closest(`fieldset:disabled`)?t.dataset.target??t.closest(`.tp-section`)?.dataset.target??null:null},_=e=>f(g(e)),v=e=>{let t=e.target.closest(`.tp-section-trigger`),n=t?.closest(`.tp-section`);if(n?.querySelector(`fieldset:disabled`))return;let r=t?n?.dataset.target:g(e);if(!r)return;f(null);let i=m.current?.querySelectorAll(`.tp-right .tp-target[data-target="${r}"]`),a=i?.[0];if(!a)return;h.current.forEach(e=>e.cancel());let o=[`component`,`table`,`table-row`,`table-column`].includes(r),s=getComputedStyle(m.current).getPropertyValue(o?`--tp-success-border`:`--ds-text-link`).trim();h.current=Array.from(i,e=>e.animate([{backgroundColor:`color-mix(in srgb, ${s} 12%, transparent)`,outlineColor:s,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:0},{backgroundColor:`color-mix(in srgb, ${s} 12%, transparent)`,outlineColor:s,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:.5},{backgroundColor:`transparent`,outlineColor:`transparent`,outlineStyle:`solid`,outlineWidth:`1px`,outlineOffset:`-1px`,offset:1}],{duration:4e3,easing:`ease-out`}));let c=a.parentElement;for(;c&&![`auto`,`scroll`].includes(getComputedStyle(c).overflowY);)c=c.parentElement;if(!c)return;let l=a.getBoundingClientRect(),u=c.getBoundingClientRect();c.scrollTo({top:c.scrollTop+l.top-u.top-c.clientTop-(c.clientHeight-l.height)/2,behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`})},y=(0,M.useId)();return(0,j.jsx)(p,{isOpen:i,onClose:a,title:z,description:B,width:1213,className:`tp-modal tp-root`,showFooter:!1,showClose:!0,disableAutoFocus:!0,children:(0,j.jsx)(`div`,{className:`tp-workspace`,children:(0,j.jsxs)(`div`,{className:`tp-panels`,ref:m,"data-highlight":u,children:[(0,j.jsxs)(`div`,{className:`tp-left`,onClick:v,onMouseOver:_,onMouseOut:e=>{e.target.closest(`.tp-card`)?.contains(e.relatedTarget)||f(null)},onMouseLeave:()=>f(null),onFocus:_,onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||f(null)},children:[(0,j.jsx)(d,{tabs:V,activeTab:o,onChange:s}),(0,j.jsx)(`div`,{className:`tp-sections`,children:e})]}),(0,j.jsxs)(`div`,{className:`tp-right`,"data-surface":r,children:[(0,j.jsxs)(`div`,{className:`tp-device-tabs`,"data-device":c,role:`tablist`,"aria-label":`Preview device`,onKeyDown:e=>{if([`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key)){e.preventDefault();let t=e.key===`Home`?`desktop`:e.key===`End`||c===`desktop`?`mobile`:`desktop`;l(t),e.currentTarget.querySelector(`[data-device="${t}"]`).focus()}},children:[(0,j.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`desktop`,id:`${y}-desktop`,"aria-controls":`${y}-panel`,tabIndex:c===`desktop`?0:-1,"aria-selected":c===`desktop`,onClick:()=>l(`desktop`),children:[(0,j.jsx)(`img`,{src:R(`monitor.svg`),alt:``,width:`12`,height:`12`}),`Desktop`]}),(0,j.jsxs)(`button`,{type:`button`,role:`tab`,className:`tp-device-tab`,"data-device":`mobile`,id:`${y}-mobile`,"aria-controls":`${y}-panel`,tabIndex:c===`mobile`?0:-1,"aria-selected":c===`mobile`,onClick:()=>l(`mobile`),children:[(0,j.jsx)(`img`,{src:R(`mobile.svg`),alt:``,width:`9.5`,height:`13.5`}),`Mobile`]})]}),(0,j.jsx)(`div`,{className:`tp-device-panel`,role:`tabpanel`,id:`${y}-panel`,"aria-labelledby":`${y}-${c}`,"data-device":c,children:(0,j.jsx)(`div`,{className:`tp-device-content`,children:c===`desktop`?t:n},c)})]})]})})})}function w({children:e}){let[t,n]=(0,M.useState)(!0);return(0,j.jsxs)(`div`,{className:`tp-trigger-page`,children:[(0,j.jsx)(a,{variant:`primary`,onClick:()=>n(!0),children:`Open Template Preview`}),e({isOpen:t,onClose:()=>n(!1)})]})}function T(e){let[t,n]=(0,M.useState)(!0),[r,i]=(0,M.useState)({table:!0,row:!0,column:!0}),a=e=>{i(t=>e!==`table`&&!t.table?t:{...t,[e]:!t[e]})},o=(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(S,{name:`last-name`,parentUnavailable:!t,subtitle:"Last Name (${leads.lastname})",boxed:!0,showField:"Last Name (${leads.lastname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,j.jsx)(x,{title:`Components`,subtitle:`Text Component 1`,target:`component`,children:(0,j.jsx)(`div`,{className:`tp-cards`,"data-wide":!0,children:(0,j.jsxs)(`div`,{className:`tp-card`,"data-success":t||void 0,role:`button`,tabIndex:0,"aria-label":`Text Component 1 condition`,"aria-pressed":t,onClick:()=>n(e=>!e),onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())},children:[t&&(0,j.jsx)(X,{}),(0,j.jsxs)(`div`,{className:`tp-card-head`,children:[(0,j.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,j.jsx)(G,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`})]})]})})}),(0,j.jsx)(S,{name:`company-name`,subtitle:"Company Name (${leads.companyname})",boxed:!0,showField:"Lead Name (${leads.leadname})",fallbackField:"Lead Name (${leads.leadname})"}),(0,j.jsx)(x,{title:`Table Component`,subtitle:`Holiday offers`,target:`table`,children:(0,j.jsxs)(`div`,{className:`tp-cards`,children:[(0,j.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-success":r.table||void 0,"aria-label":`Table Component condition`,"aria-pressed":r.table,onClick:()=>a(`table`),children:[r.table&&(0,j.jsx)(X,{}),(0,j.jsxs)(`span`,{className:`tp-card-head`,children:[(0,j.jsx)(`span`,{className:`tp-card-title`,children:`Condition`}),(0,j.jsx)(G,{field:`Lead Status`,operator:`IS`,value:`Qualified`})]})]}),(0,j.jsx)(`div`,{className:`tp-table-secondary`,role:`group`,"aria-label":`Table Component options`,"aria-disabled":!r.table,children:[{part:`row`,label:`Row`,field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`},{part:`column`,label:`Column`,field:`Type`,operator:`IS`,value:`Premium`}].map(({part:e,label:t,field:n,operator:i,value:o})=>(0,j.jsx)(s,{content:`Conditions for the ${e} cannot be edited as the parent component "Table component name 1" is not available.`,disabled:r.table,variant:`white`,placement:`top`,followCursor:!0,delay:0,wrapperClassName:`tp-disabled-card-tooltip`,children:(0,j.jsxs)(`button`,{type:`button`,className:`tp-card`,"data-target":`table-${e}`,"data-success":r[e]||void 0,disabled:!r.table,"aria-label":`Table ${t} condition`,"aria-pressed":r[e],onClick:()=>a(e),children:[r[e]&&(0,j.jsx)(X,{}),(0,j.jsxs)(`span`,{className:`tp-card-head`,children:[(0,j.jsx)(`span`,{className:`tp-card-title`,children:t}),(0,j.jsx)(G,{field:n,operator:i,value:o})]})]})},e))})]})}),(0,j.jsx)(E,{})]}),c=(0,j.jsxs)(`div`,{className:`tp-preview`,"data-designed":!0,children:[(0,j.jsx)(`div`,{className:`tp-email-artwork`,children:(0,j.jsx)(`img`,{className:`tp-preview-image`,src:R(`holidays-email.png`),alt:`Happy Holidays email template`})}),(0,j.jsx)(A,{componentSelected:t,tableSelection:r}),(0,j.jsx)(D,{})]});return(0,j.jsx)(C,{...e,left:o,right:c,mobileRight:(0,j.jsx)(k,{componentSelected:t,tableSelection:r}),surface:`muted`})}function E(){let[e,t]=(0,M.useState)(`c1`);return(0,j.jsx)(x,{title:`Attachments`,subtitle:`5 Files`,target:`attachments`,children:(0,j.jsxs)(`div`,{className:`tp-cards`,"data-wide":!0,children:[(0,j.jsx)(b,{name:`attachments`,label:`Condition 1`,selected:e===`c1`,onSelect:()=>t(`c1`),children:{criteria:(0,j.jsx)(G,{field:`Type`,operator:`IS`,value:`Premium`}),body:(0,j.jsxs)(`div`,{className:`tp-attach`,children:[(0,j.jsx)(`span`,{className:`tp-field-label`,children:`Send Attachments`}),(0,j.jsxs)(`div`,{className:`tp-attach-list`,children:[(0,j.jsxs)(`div`,{className:`tp-file`,children:[(0,j.jsx)(q,{}),(0,j.jsxs)(`span`,{children:[`My Docs.doc - `,(0,j.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,j.jsx)(Y,{})]})]})}}),(0,j.jsx)(b,{name:`attachments`,label:`Condition 2`,selected:e===`c2`,onSelect:()=>t(`c2`),children:{criteria:(0,j.jsx)(G,{field:`Annual Revenue`,operator:`IS GREATER THAN`,value:`$1000`}),body:(0,j.jsxs)(K,{label:`Attach`,children:[`2 Files from `,(0,j.jsx)(`span`,{className:`tp-field-strong`,children:`Personal data`}),` field`]})}})]})})}function D(){return(0,j.jsxs)(`section`,{className:`tp-preview-attachments tp-target`,"data-target":`attachments`,"aria-label":`Email attachments`,children:[(0,j.jsx)(`h3`,{children:`Attachments`}),(0,j.jsxs)(`div`,{className:`tp-file`,children:[(0,j.jsx)(q,{}),(0,j.jsxs)(`span`,{children:[`My Docs.doc `,(0,j.jsx)(`span`,{className:`tp-file-size`,children:`(1.02 MB)`})]})]}),(0,j.jsx)(Y,{})]})}function O({row:e,column:t}){let n=(0,M.useRef)(null),[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{let e=n.current,t=()=>{let t=e.getBoundingClientRect(),n=e=>{let n=Array.from(e,e=>e.getBoundingClientRect());if(!n.length)return null;let r=Math.min(...n.map(e=>e.left)),i=Math.min(...n.map(e=>e.top));return{left:r-t.left,top:i-t.top,width:Math.max(...n.map(e=>e.right))-r,height:Math.max(...n.map(e=>e.bottom))-i}};i({"table-row":n(e.querySelectorAll(`tr:has([data-table-row]) > td`)),"table-column":n(e.querySelectorAll(`:is(th, td):has([data-table-column])`))})},r=new ResizeObserver(t);return r.observe(e),e.querySelectorAll(`th, td`).forEach(e=>r.observe(e)),t(),()=>r.disconnect()},[e,t]),(0,j.jsx)(`section`,{className:`tp-preview-table tp-target`,"data-target":`table`,"aria-label":`Email table`,children:(0,j.jsxs)(`div`,{className:`tp-table-highlight-frame`,ref:n,children:[(0,j.jsx)(_,{variant:`report`,width:`100%`,resizable:!1,columns:[{key:`offer`,label:`Offer`,render:(e,t)=>(0,j.jsx)(`span`,{"data-table-row":t.id===`new-year`?``:void 0,children:e})},{key:`savings`,label:`Savings`},...t?[{key:`benefit`,label:(0,j.jsx)(`span`,{"data-table-column":!0,children:`Premium benefit`}),render:e=>(0,j.jsx)(`span`,{"data-table-column":!0,children:e})}]:[]],rows:[{id:`holiday`,offer:`Holiday essentials`,savings:`15%`,benefit:`Free delivery`},...e?[{id:`new-year`,offer:`New Year collection`,savings:`20%`,benefit:`Early access`}]:[]]}),Object.entries(r).map(([e,t])=>t&&(0,j.jsx)(`div`,{className:`tp-target`,"data-target":e,style:t,"aria-hidden":`true`},e))]})})}function k({componentSelected:e,tableSelection:t}){return(0,j.jsxs)(`article`,{className:`tp-mobile-email`,children:[(0,j.jsx)(`div`,{className:`tp-mobile-art`,children:(0,j.jsx)(`img`,{src:R(`holidays-email.png`),alt:`Snowman in a winter landscape`})}),(0,j.jsx)(A,{mobile:!0,componentSelected:e,tableSelection:t}),(0,j.jsx)(D,{})]})}function A({mobile:e=!1,componentSelected:t,tableSelection:n}){return(0,j.jsxs)(`div`,{className:`tp-mobile-content tp-email-content`,children:[e&&(0,j.jsx)(`h2`,{children:`Happy Holidays`}),t&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{className:`tp-target`,"data-target":`last-name`,children:"Dear ${leads.lastname},"}),(0,j.jsx)(`p`,{className:`tp-target`,"data-target":`component`,children:`During this holiday season, our thoughts turn gratefully to those who have made our success possible. It is in this spirit that we say thank you and best wishes for the holidays and New Year.`})]}),(0,j.jsx)(`p`,{children:`As a special thank you, we’ve attached a coupon for a Christmas present from us. Happy Holidays!`}),n.table&&(0,j.jsx)(O,{row:n.row,column:n.column}),(0,j.jsx)(`div`,{className:`tp-email-cta`,role:`img`,"aria-label":`More Offers button in email template`}),W]})}var j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;e((()=>{j=r(),M=t(n(),1),f(),u(),m(),i(),g(),o(),c(),v(),y(),{expect:N,userEvent:P,waitFor:F,within:I}=__STORYBOOK_MODULE_TEST__,L={title:`Work Items/Template Preview`,parameters:{layout:`fullscreen`,docs:{description:{component:`Modal that previews a conditional email template. The left panel lists each merge field, component or attachment block with its conditions (Condition View); the right panel shows the rendered template for Desktop or Mobile.`}}},play:void 0},R=e=>`/crm-design-system/images/template-preview/${e}`,z=`Holiday Wishes 2023`,B=`Greatings! Wishing you a Happy Holidays and Happy New Year!`,V=[{id:`condition`,label:`Condition View`},{id:`record`,label:`Record View`}],H=`If none of the above conditions matches,`,U=`Northstar & Co.`,W=(0,j.jsxs)(`header`,{className:`tp-email-brand tp-target`,"data-target":`company-name`,children:[(0,j.jsx)(`span`,{className:`tp-email-logo`,role:`img`,"aria-label":`${U} logo`,children:`N`}),(0,j.jsx)(`strong`,{children:U})]}),G=({index:e=1,field:t,operator:n,value:r})=>(0,j.jsxs)(`div`,{className:`tp-criteria`,children:[(0,j.jsx)(`span`,{className:`tp-criteria-index`,children:e}),(0,j.jsxs)(`span`,{children:[t,`  `,(0,j.jsx)(`span`,{className:`tp-criteria-op`,children:n}),`  `,r]})]}),K=({label:e,children:t})=>(0,j.jsxs)(`div`,{className:`tp-field`,children:[(0,j.jsx)(`span`,{className:`tp-field-label`,children:e}),(0,j.jsx)(`span`,{children:t})]}),q=()=>(0,j.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,j.jsx)(`path`,{d:`M3.5 1h6.2L13 4.3V15H3.5z`,fill:`#fff`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,j.jsx)(`path`,{d:`M9.5 1v3.5H13`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinejoin:`round`}),(0,j.jsx)(`path`,{d:`M5.6 7.2h5M5.6 9.4h5M5.6 11.6h3`,stroke:`#4a8de9`,strokeWidth:`1.2`,strokeLinecap:`round`}),(0,j.jsx)(`rect`,{x:`0.8`,y:`3.6`,width:`6.4`,height:`5.6`,rx:`0.8`,fill:`#4a8de9`}),(0,j.jsx)(`path`,{d:`M2 4.9l.9 2.6.8-2 .8 2 .9-2.6`,stroke:`#fff`,strokeWidth:`0.8`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`})]}),J=({children:e})=>(0,j.jsxs)(`div`,{className:`tp-source`,children:[(0,j.jsx)(`img`,{className:`tp-source-icon`,src:R(`link-chain.svg`),alt:``}),(0,j.jsx)(`span`,{children:e}),(0,j.jsx)(`img`,{className:`tp-info`,src:R(`info-small.svg`),alt:``})]}),Y=()=>(0,j.jsx)(J,{children:`2 Files from “Personal Data” field `}),X=()=>(0,j.jsx)(`span`,{className:`tp-success-badge`,"aria-hidden":`true`,children:(0,j.jsx)(`svg`,{width:`9`,height:`7`,viewBox:`0 0 9 7`,fill:`none`,children:(0,j.jsx)(`path`,{d:`M1 3.6L3.2 5.8 8 1`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`})})}),Z={name:`Template preview`,render:()=>(0,j.jsx)(w,{children:e=>(0,j.jsx)(T,{...e})}),play:async({canvasElement:e})=>{let t=I(e.ownerDocument.body);await F(()=>N(t.getByRole(`dialog`)).toBeVisible()),await F(()=>N(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let n=t.getByRole(`dialog`);await F(()=>N(Math.abs(n.getBoundingClientRect().height-window.innerHeight*.9)).toBeLessThan(2)),await e.ownerDocument.fonts.ready;let r=n.querySelector(`.tp-email-content [data-target="component"]`);await N(r.tagName).toBe(`P`),await N(r).toHaveTextContent(`During this holiday season`);let i=async()=>{await N(t.getByRole(`img`,{name:`${U} logo`})).toBeVisible();let e=n.querySelector(`.tp-email-brand`);await N(n.querySelectorAll(`.tp-email-brand`)).toHaveLength(1),await N(e.previousElementSibling).toHaveClass(`tp-email-cta`),await N(e.getBoundingClientRect().top).toBeGreaterThanOrEqual(n.querySelector(`.tp-email-cta`).getBoundingClientRect().bottom);for(let e of[`.tp-email-content`,`.tp-preview-table .table-report`,`.tp-preview-attachments`,`.tp-email-brand`])await N(getComputedStyle(n.querySelector(e)).fontFamily.split(`,`)[0].replaceAll(`"`,``)).toBe(`Tahoma`);let r=n.querySelector(`.tp-preview-table .table-report`);await N(getComputedStyle(r).borderRadius).toBe(`0px`);for(let e of r.querySelectorAll(`tbody tr:last-child > td`))await N(getComputedStyle(e).borderBottomWidth).toBe(`0px`);let i=n.querySelector(`.tp-preview-table`),a=n.querySelector(`.tp-email-cta`);await N(i.nextElementSibling).toBe(a),await N(i.getBoundingClientRect().bottom).toBeLessThanOrEqual(a.getBoundingClientRect().top),await N(getComputedStyle(i).borderTopWidth).toBe(`0px`),await N(getComputedStyle(e).justifyContent).toBe(`center`);let o=[...e.children].map(e=>e.getBoundingClientRect());await N(Math.abs((o[0].left+o.at(-1).right)/2-(e.getBoundingClientRect().left+e.getBoundingClientRect().right)/2)).toBeLessThan(1),await N(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderTopWidth).toBe(`1px`),await N(i.querySelector(`h3, .tp-table-description`)).toBeNull(),await N(getComputedStyle(n.querySelector(`.tp-preview-attachments`)).borderRadius).toBe(`0px`)};await i();let a=n.querySelector(`.tp-left .tabs-tab-bar`);await N(parseFloat(getComputedStyle(a).columnGap)).toBeGreaterThanOrEqual(30),await N(Math.abs(a.querySelector(`.tabs-tab`).getBoundingClientRect().left-n.querySelector(`.modal-title`).getBoundingClientRect().left)).toBeLessThan(1);for(let e of a.querySelectorAll(`.tabs-tab`))await P.click(e),await F(()=>N(Math.abs(a.querySelector(`.tabs-indicator`).getBoundingClientRect().width-e.querySelector(`.tabs-label`).getBoundingClientRect().width)).toBeLessThan(1));await P.click(t.getByRole(`tab`,{name:`Condition View`,exact:!0}));let o=t.getByRole(`button`,{name:`Close modal`,exact:!0});await N(getComputedStyle(o).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await N(getComputedStyle(o).borderRadius).toBe(`50%`),await N(n.querySelector(`.tp-preview-table .table-report`)).toBeInTheDocument();let s=n.querySelector(`.tp-sections`),c=s.querySelector(`.tp-section-title`);for(let e of s.querySelectorAll(`.tp-section-title, .tp-section-subtitle`))await N(getComputedStyle(e).fontFamily).toBe(getComputedStyle(e).getPropertyValue(`--crm-font-semibold`).trim()),await N(getComputedStyle(e).fontWeight).toBe(`400`);s.scrollTop=70,await F(()=>N(Math.abs(c.getBoundingClientRect().top-s.getBoundingClientRect().top)).toBeLessThan(1)),await N(s.scrollTop).toBeGreaterThan(0);for(let e of s.querySelectorAll(`.tp-section-title`)){let t=e.getBoundingClientRect();await N(Math.abs(t.left-s.getBoundingClientRect().left)).toBeLessThan(1),await N(getComputedStyle(e).backgroundColor).toBe(`rgb(255, 255, 255)`),await N(t.right).toBeGreaterThanOrEqual(e.parentElement.querySelector(`.tp-cards`).getBoundingClientRect().right)}for(let e of s.querySelectorAll(`.tp-card`)){let t=getComputedStyle(e);await N(parseFloat(t.paddingRight)+parseFloat(t.borderRightWidth)).toBe(21);let n=e.parentElement,r=getComputedStyle(n),i=parseFloat(r.paddingRight)+parseFloat(r.borderRightWidth);await N(Math.abs(n.getBoundingClientRect().right-e.getBoundingClientRect().right-i)).toBeLessThan(1)}s.scrollTop=0,await N(t.queryByRole(`navigation`,{name:`Template`})).not.toBeInTheDocument(),await N(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument();let l=t.getByRole(`button`,{name:`Text Component 1 condition`});await N(l).toHaveAttribute(`aria-pressed`,`true`);let u=l.querySelector(`.tp-success-badge`);await N(getComputedStyle(u).boxShadow).toBe(`rgb(255, 255, 255) 0px 0px 0px 2px`),await N(u.getBoundingClientRect().width).toBe(16);for(let e of[!1,!0,!1,!0]){await P.click(l),await N(l).toHaveAttribute(`aria-pressed`,String(e)),await N(l.hasAttribute(`data-success`)).toBe(e),await N(!!l.querySelector(`.tp-success-badge`)).toBe(e),await N(!!n.querySelector(`.tp-right [data-target="component"]`)).toBe(e);let r=n.querySelector(`.tp-section[data-target="last-name"]`),i=I(r).getAllByRole(`radio`),a=I(n.querySelector(`.tp-section[data-target="company-name"]`)).getAllByRole(`radio`);for(let e of a)await N(e).toBeEnabled();for(let t of i)e?await N(t).toBeEnabled():await N(t).toBeDisabled();if(!e){let e=i.map(e=>e.checked);for(let t of r.querySelectorAll(`.tp-card`))await N(getComputedStyle(t).pointerEvents).toBe(`none`),await N(getComputedStyle(t).backgroundColor).toBe(`rgb(245, 246, 248)`),await N(getComputedStyle(t).borderColor).toBe(`rgb(210, 217, 241)`),await N(getComputedStyle(t).borderWidth).toBe(`1px`),t.click(),await N(i.map(e=>e.checked)).toEqual(e);await P.hover(r.querySelector(`.tp-merge-field-tooltip`)),await N(t.getByRole(`tooltip`)).toHaveTextContent(`Conditions for the merge field cannot be edited as the parent component "Text component 1" is not available.`),await N(t.getByRole(`tooltip`)).toHaveClass(`tooltip-white`),await N(n.querySelector(`.tp-panels`)).not.toHaveAttribute(`data-highlight`,`last-name`),await N(n.querySelector(`.tp-right [data-target="last-name"]`)).toBeNull(),await P.unhover(r.querySelector(`.tp-merge-field-tooltip`))}}l.focus(),await P.keyboard(`{Enter}`),await N(l).toHaveAttribute(`aria-pressed`,`false`),await P.keyboard(` `),await N(l).toHaveAttribute(`aria-pressed`,`true`);let d=t.getByRole(`button`,{name:`Table Component condition`}),f=t.getByRole(`button`,{name:`Table Row condition`}),p=t.getByRole(`button`,{name:`Table Column condition`});await N(d).toHaveAttribute(`aria-pressed`,`true`),await P.click(f),await N(f).toHaveAttribute(`aria-pressed`,`false`);let m=[f,p].map(e=>[e,...e.querySelectorAll(`*`)].map(e=>getComputedStyle(e).color));await P.click(d),await N(d).toHaveAttribute(`aria-pressed`,`false`);for(let[e,r]of[f,p].entries()){await N(r).toBeDisabled(),await N(getComputedStyle(r).opacity).toBe(`1`),await N(getComputedStyle(r.querySelector(`.tp-card-head`)).opacity).toBe(`0.65`),await N(getComputedStyle(r).backgroundColor).toBe(`rgb(245, 246, 248)`),await N(getComputedStyle(r).borderColor).toBe(`rgb(210, 217, 241)`),await N(getComputedStyle(r).borderWidth).toBe(`1px`),await N([r,...r.querySelectorAll(`*`)].map(e=>getComputedStyle(e).color)).toEqual(m[e]);let i=getComputedStyle(r).borderColor,a=getComputedStyle(r).backgroundColor,o=r.getAttribute(`aria-pressed`);await P.click(r.parentElement),r.focus(),await N(r).not.toHaveFocus(),await N(r).toHaveAttribute(`aria-pressed`,o),await P.hover(r.parentElement),await N(t.getByRole(`tooltip`)).toHaveTextContent(`Conditions for the ${e===0?`row`:`column`} cannot be edited as the parent component "Table component name 1" is not available.`),await N(t.getByRole(`tooltip`)).toHaveClass(`tooltip-white`),await N(getComputedStyle(r).borderColor).toBe(i),await N(getComputedStyle(r).backgroundColor).toBe(a),await N(n.querySelector(`.tp-panels`)).not.toHaveAttribute(`data-highlight`,r.dataset.target),await N(n.querySelector(`.tp-right [data-target="table"]`)).toBeNull(),await N(r).toHaveAttribute(`aria-pressed`,o),await P.unhover(r.parentElement)}d.focus(),await P.keyboard(`{Enter}`);for(let e of[f,p])await N(e).toBeEnabled();await N(f).toHaveAttribute(`aria-pressed`,`false`),await N(p).toHaveAttribute(`aria-pressed`,`true`),await N(n.querySelector(`.tp-right [data-table-row]`)).toBeNull(),await P.click(f),await N(n.querySelector(`.tp-right [data-table-row]`)).not.toBeNull(),p.focus(),await P.keyboard(` `),await N(p).toHaveAttribute(`aria-pressed`,`false`),await N(n.querySelector(`.tp-right [data-table-column]`)).toBeNull(),await P.click(p);let h=p.getBoundingClientRect().top-f.getBoundingClientRect().bottom;await N(h).toBeGreaterThanOrEqual(16);for(let e of[f,p])await N(Math.abs(e.getBoundingClientRect().width-d.getBoundingClientRect().width)).toBeLessThan(1),await N(Math.abs(e.getBoundingClientRect().left-d.getBoundingClientRect().left)).toBeLessThan(1);for(let[e,t,r]of[[f,`table-row`,`tr:has([data-table-row]) > td`],[p,`table-column`,`:is(th, td):has([data-table-column])`]]){await P.hover(e);let i=n.querySelectorAll(`.tp-target[data-target="${t}"]`);await N(i).toHaveLength(1);let a=i[0];await N(getComputedStyle(a).outlineStyle).toBe(`solid`),await N(n.querySelectorAll(`.table-report .tp-target`)).toHaveLength(0),await F(()=>{let e=Array.from(n.querySelectorAll(`.tp-preview-table ${r}`),e=>e.getBoundingClientRect()),t=a.getBoundingClientRect();N(Math.abs(t.left-Math.min(...e.map(e=>e.left)))).toBeLessThan(1),N(Math.abs(t.right-Math.max(...e.map(e=>e.right)))).toBeLessThan(1),N(Math.abs(t.top-Math.min(...e.map(e=>e.top)))).toBeLessThan(1),N(Math.abs(t.bottom-Math.max(...e.map(e=>e.bottom)))).toBeLessThan(1)}),await P.unhover(e)}s.scrollTop=0;let g=n.querySelector(`.tp-section[data-target="last-name"] .tp-card[data-selected]`),_=n.querySelector(`.tp-section[data-target="last-name"] .tp-card:not([data-selected])`),v=n.querySelector(`.tp-target[data-target="last-name"]`),y=getComputedStyle(g).borderColor,b=getComputedStyle(g).backgroundColor;await P.hover(g),await N(getComputedStyle(g).borderColor).toBe(y),await N(getComputedStyle(g).backgroundColor).toBe(b),await N(getComputedStyle(v).outlineStyle).toBe(`solid`),await P.hover(_),await N(getComputedStyle(v).outlineStyle).toBe(`solid`);let x=getComputedStyle(n.querySelector(`.tp-section[data-target="company-name"] .tp-card:not([data-selected])`)).borderColor;await P.click(I(_).getByRole(`radio`)),await P.click(I(g).getByRole(`radio`)),I(_).getByRole(`radio`).focus(),await P.hover(_),await P.unhover(_),await N(getComputedStyle(_).borderColor).toBe(x),v.getAnimations().forEach(e=>e.finish()),await N(getComputedStyle(v).outlineStyle).toBe(`none`),await P.hover(l);let S=n.querySelector(`.tp-target[data-target="component"]`);await N(getComputedStyle(S).outlineColor).toBe(getComputedStyle(l.querySelector(`.tp-success-badge`)).backgroundColor),await N(getComputedStyle(S).backgroundColor).not.toBe(`rgba(0, 0, 0, 0)`),await P.unhover(l),await P.click(t.getByRole(`tab`,{name:`Mobile`,exact:!0})),await F(()=>N(t.getByRole(`heading`,{name:`Happy Holidays`})).toBeVisible()),await i(),await N(t.getByRole(`region`,{name:`Email attachments`})).toBeInTheDocument(),await N(t.getByRole(`img`,{name:`More Offers button in email template`})).toBeInTheDocument(),await N(t.getByRole(`tabpanel`)).toHaveAttribute(`data-device`,`mobile`);for(let e of[`last-name`,`component`,`company-name`,`attachments`]){let t=n.querySelector(`.tp-section[data-target="${e}"] .tp-card:not([data-selected])`),r=n.querySelector(`.tp-target[data-target="${e}"]`);await P.hover(t),await N(getComputedStyle(r).outlineStyle).toBe(`solid`),await P.unhover(t)}await P.click(t.getByRole(`tab`,{name:`Desktop`,exact:!0})),await F(()=>N(t.getByAltText(`Happy Holidays email template`)).toBeVisible());let C=n.querySelector(`.tp-right`);for(let e of[`Desktop`,`Mobile`]){await P.click(t.getByRole(`tab`,{name:e,exact:!0})),await F(()=>N(n.querySelector(`.tp-device-panel`).getAnimations({subtree:!0}).some(e=>e.playState===`running`)).toBe(!1)),await P.click(l),await N(n.querySelector(`.tp-right [data-target="component"]`)).toBeNull(),await P.click(l),await N(n.querySelector(`.tp-right [data-target="component"]`)).not.toBeNull(),await P.click(d),await N(n.querySelector(`.tp-right [data-target="table"]`)).toBeNull(),await N(f).toBeDisabled(),await N(p).toBeDisabled(),await P.click(d),await N(n.querySelector(`.tp-right [data-target="table"]`)).not.toBeNull();let r=[...n.querySelectorAll(`.tp-card[data-selected]`)];for(let e of n.querySelectorAll(`.tp-section`)){let r=e.querySelector(`.tp-section-trigger`),i=n.querySelector(`.tp-right .tp-target[data-target="${e.dataset.target}"]`),a=r.querySelector(`.tp-section-preview-icon`),o=e.querySelector(`.tp-section-title > span`);await N(r.contains(o)).toBe(!1),i.getAnimations().forEach(e=>e.cancel()),await P.click(o),await N(i.getAnimations()).toHaveLength(0),await N(getComputedStyle(o).cursor).not.toBe(`pointer`),await N(a).toHaveAttribute(`aria-hidden`,`true`),i.scrollIntoView({block:`center`,behavior:`instant`}),await F(()=>N(e).toHaveAttribute(`data-preview-visible`)),r.focus(),await N(getComputedStyle(a).visibility).toBe(`visible`),await P.hover(r),await N(t.getByRole(`tooltip`)).toHaveTextContent(`Locate in preview`),await P.unhover(r),await P.click(r),await N(i.getAnimations().some(e=>e.effect.getTiming().duration===4e3)).toBe(!0),await P.unhover(r),await P.hover(n.querySelector(`.tp-right`)),await N(getComputedStyle(a).visibility).toBe(`hidden`)}let i=n.querySelector(`.tp-section[data-target="attachments"] .tp-section-trigger`);i.focus(),await P.keyboard(`{Enter}`),await N(document.activeElement).toBe(i),await N([...n.querySelectorAll(`.tp-card[data-selected]`)]).toEqual(r);let a=n.querySelector(`.tp-section[data-target="attachments"] .tp-card[data-selected]`);await P.hover(a),await N(getComputedStyle(n.querySelector(`.tp-target[data-target="attachments"]`)).outlineStyle).toBe(`solid`),await P.click(a),await N(a).toHaveAttribute(`data-selected`),await F(()=>{let e=C.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="attachments"]`).getBoundingClientRect();N(t.top).toBeGreaterThanOrEqual(e.top),N(t.bottom).toBeLessThanOrEqual(e.bottom+1)}),await P.click(g),await F(()=>{let e=C.getBoundingClientRect(),t=n.querySelector(`.tp-target[data-target="last-name"]`).getBoundingClientRect();N(t.top).toBeGreaterThanOrEqual(e.top),N(t.bottom).toBeLessThanOrEqual(e.bottom+1)});let o=n.querySelector(`.tp-target[data-target="last-name"]`),s=o.getAnimations().find(e=>e.effect.getTiming().duration===4e3);await N(s).toBeTruthy(),await N(s.effect.getTiming().easing).toBe(`ease-out`),await s.finished,await N(getComputedStyle(o).outlineStyle).toBe(`none`)}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Z.play=void 0,Q=[`DesignedTemplatePreview`]}))();export{Z as DesignedTemplatePreview,Q as __namedExportsOrder,L as default};