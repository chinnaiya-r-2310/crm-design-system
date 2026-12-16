import{i as e,s as t}from"./preload-helper-BTXe9M7S.js";import{R as n,t as r}from"./iframe-CmIw4GE9.js";import{n as i,t as a}from"./Dropdown-ro5NIp5Q.js";import{n as o,t as s}from"./Textarea-BPVzo6Jd.js";import{o as c,t as l}from"./MergeField-DT_h6I07.js";var u=e((()=>{i()})),d=e((()=>{o()}));async function f(e){let t=document.querySelector(`.mergefield-popup`);await h(t).toBeVisible();let n=t.getBoundingClientRect(),r=`recordname`.repeat(8);await _.type(e,r,{skipClick:!0}),await h(g(t).getByText(`No results found`)).toBeVisible(),h(t.getBoundingClientRect().left).toBeCloseTo(n.left,1),h(t.getBoundingClientRect().top).toBeCloseTo(n.top,1),await _.keyboard(`{Backspace}`.repeat(r.length)),h(t.getBoundingClientRect().left).toBeCloseTo(n.left,1),h(t.getBoundingClientRect().top).toBeCloseTo(n.top,1)}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{p=t(n(),1),u(),d(),c(),m=r(),{expect:h,within:g,userEvent:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=[{value:`recordname`,label:`Record Name`},{value:`queuename`,label:`Queue Name`},{value:`user`,label:`User`},{value:`dateandtime`,label:`Date & Time`}],b=[{value:`FirstName`,label:`First Name`},{value:`LastName`,label:`Last Name`},{value:`Email`,label:`Email`},{value:`SecondaryEmail`,label:`Secondary Email`},{value:`Phone`,label:`Phone`},{value:`Mobile`,label:`Mobile`},{value:`Fax`,label:`Fax`},{value:`Company`,label:`Company`},{value:`Title`,label:`Title`},{value:`LeadSource`,label:`Lead Source`},{value:`LeadStatus`,label:`Lead Status`},{value:`Industry`,label:`Industry`},{value:`AnnualRevenue`,label:`Annual Revenue`},{value:`NumberOfEmployees`,label:`No. of Employees`},{value:`Rating`,label:`Rating`},{value:`LeadOwner`,label:`Lead Owner`},{value:`Website`,label:`Website`},{value:`City`,label:`City`},{value:`State`,label:`State`},{value:`ZipCode`,label:`Zip Code`}].map(e=>({...e,module:`Leads`})),x=[{value:`AccountName`,label:`Account Name`},{value:`AccountOwner`,label:`Account Owner`},{value:`AccountNumber`,label:`Account Number`},{value:`AccountSite`,label:`Account Site`},{value:`ParentAccount`,label:`Parent Account`},{value:`AccountWebsite`,label:`Website`},{value:`AccountIndustry`,label:`Industry`},{value:`Employees`,label:`Employees`},{value:`AccountAnnualRevenue`,label:`Annual Revenue`},{value:`AccountRating`,label:`Rating`},{value:`Ownership`,label:`Ownership`},{value:`AccountPhone`,label:`Phone`},{value:`AccountFax`,label:`Fax`},{value:`BillingStreet`,label:`Billing Street`},{value:`BillingCity`,label:`Billing City`},{value:`BillingState`,label:`Billing State`},{value:`BillingCode`,label:`Billing Code`},{value:`BillingCountry`,label:`Billing Country`},{value:`ShippingCity`,label:`Shipping City`},{value:`AccountDescription`,label:`Description`}].map(e=>({...e,module:`Accounts`})),S=[{value:`ContactFirstName`,label:`First Name`},{value:`ContactLastName`,label:`Last Name`},{value:`ContactEmail`,label:`Email`},{value:`ContactSecondaryEmail`,label:`Secondary Email`},{value:`ContactPhone`,label:`Phone`},{value:`ContactMobile`,label:`Mobile`},{value:`ContactFax`,label:`Fax`},{value:`ContactTitle`,label:`Title`},{value:`ContactDepartment`,label:`Department`},{value:`ContactLeadSource`,label:`Lead Source`},{value:`ContactAccountName`,label:`Account Name`},{value:`ContactVendorName`,label:`Vendor Name`},{value:`ContactEmailOptOut`,label:`Email Opt Out`},{value:`ContactReportingTo`,label:`Reporting To`},{value:`ContactDateOfBirth`,label:`Date of Birth`},{value:`ContactAssistant`,label:`Assistant`},{value:`ContactAsstPhone`,label:`Asst Phone`},{value:`ContactMailingStreet`,label:`Mailing Street`},{value:`ContactMailingCity`,label:`Mailing City`},{value:`ContactMailingState`,label:`Mailing State`}].map(e=>({...e,module:`Contacts`})),C=[{value:`DealName`,label:`Deal Name`},{value:`DealOwner`,label:`Deal Owner`},{value:`DealAmount`,label:`Amount`},{value:`DealStage`,label:`Stage`},{value:`DealProbability`,label:`Probability`},{value:`DealClosingDate`,label:`Closing Date`},{value:`DealType`,label:`Type`},{value:`DealNextStep`,label:`Next Step`},{value:`DealLeadSource`,label:`Lead Source`},{value:`DealContactName`,label:`Contact Name`},{value:`DealAccountName`,label:`Account Name`},{value:`DealCampaignSource`,label:`Campaign Source`},{value:`DealExpectedRevenue`,label:`Expected Revenue`},{value:`DealReasonForLoss`,label:`Reason for Loss`},{value:`DealOverallSalesDuration`,label:`Overall Sales Duration`},{value:`DealLastActivityTime`,label:`Last Activity Time`},{value:`DealDescription`,label:`Description`},{value:`DealCreatedTime`,label:`Created Time`},{value:`DealModifiedTime`,label:`Modified Time`},{value:`DealTag`,label:`Tag`}].map(e=>({...e,module:`Deals`})),w=[{value:`NoteTitle`,label:`Note Title`},{value:`NoteContent`,label:`Note Content`},{value:`NoteCreatedBy`,label:`Created By`},{value:`NoteCreatedTime`,label:`Created Time`},{value:`NoteModifiedTime`,label:`Modified Time`}].map(e=>({...e,module:`Notes`})),T=[{value:`VendorName`,label:`Vendor Name`},{value:`VendorEmail`,label:`Email`},{value:`VendorPhone`,label:`Phone`},{value:`VendorWebsite`,label:`Website`},{value:`VendorCategory`,label:`Category`}].map(e=>({...e,module:`Vendors`})),E=[{value:`LineItemProduct`,label:`Product Name`},{value:`LineItemQuantity`,label:`Quantity`},{value:`LineItemUnitPrice`,label:`Unit Price`},{value:`LineItemDiscount`,label:`Discount`},{value:`LineItemTotal`,label:`Total`}].map(e=>({...e,module:`Product Line Items`})),D=[{value:`QuotedItemProduct`,label:`Product Name`},{value:`QuotedItemQuantity`,label:`Quantity`},{value:`QuotedItemAmount`,label:`Amount`}].map(e=>({...e,module:`Quoted Items`})),O=[...b,...x,...S,...C,...w,...T,...E,...D],k=[{module:`Deals`,items:[{value:`Deals`,label:`Deals`,source:`Deals`},{value:`Lookup1Contacts`,label:`Lookup 1 (Contacts)`,source:`Contacts`},{value:`AccountNameAccounts`,label:`Account Name (Accounts)`,source:`Accounts`},{value:`DealProductLineItems`,label:`Product Line Items (Subform)`,source:`Product Line Items`},{value:`DealQuotedItems`,label:`Quoted Items (Subform)`,source:`Quoted Items`}]},{module:`Related Modules`,items:[{value:`Notes`,label:`Notes`,source:`Notes`},{value:`PrimaryAccountName`,label:`Primary Account Name (Accounts)`,source:`Accounts`},{value:`SecondaryAccountName`,label:`Secondary Account Name (Accounts)`,source:`Accounts`},{value:`VendorName`,label:`Vendor Name (Vendors)`,source:`Vendors`}]}],A={title:`Design System/Components/MergeField`,component:l,parameters:{layout:`padded`,docs:{description:{component:'Text field that inserts a merge token when the user types "#". Multiline renders the selected field as an inline chip inside a contentEditable surface; singleline inserts it as literal `${value}` text, matching the existing merge-code syntax.'}}},argTypes:{variant:{control:`radio`,options:[`multiline`,`singleline`],table:{category:`Layout`,defaultValue:{summary:`multiline`}}},error:{control:`boolean`,table:{category:`State`}},disabled:{control:`boolean`,table:{category:`State`}},required:{control:`boolean`,table:{category:`State`}},filter:{name:`Filter`,control:`boolean`,description:`Show the module filter. When false, search and select fields across all modules.`,table:{category:`Behavior`,defaultValue:{summary:`true`}}}},play:void 0},j=[`Welcome to #Company, #FirstName!`,`Your #DealName - Action Required by #DealClosingDate`,`Account Update: #AccountName - #AccountOwner`,`Follow-up: #FirstName #LastName from #LeadSource`],M=[`Generate a personalized email for #FirstName from #Company.

Context: Lead source is #LeadSource.

Tone: Professional and friendly.

Call to action: Schedule a demo call.`,`Create an AI-generated summary for #DealName.

Deal details:
- Stage: #DealStage
- Amount: #DealAmount
- Owner: #DealOwner

Highlight key risks and next steps.`,`Draft a follow-up message for #ContactFirstName.

Account: #AccountName (#AccountOwner)

Focus on recent activity and upcoming renewal. Keep it concise and actionable.`],N=e=>e[Math.floor(Math.random()*e.length)],P=()=>({single:N(j),multi:N(M)}),F=()=>(0,m.jsxs)(`svg`,{width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,"aria-hidden":`true`,children:[(0,m.jsx)(`path`,{d:`M13.5 8a5.5 5.5 0 1 1-1.6-3.9`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`}),(0,m.jsx)(`path`,{d:`M12.5 1.8v2.6H9.9`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`})]}),I={name:`Default`,parameters:{layout:`fullscreen`},render:e=>{let[t,n]=(0,p.useState)({single:``,multi:``}),[r,i]=(0,p.useState)(0),[o,s]=(0,p.useState)(`edit`);return(0,m.jsxs)(`div`,{style:{position:`relative`,display:`flex`,flexDirection:`column`,alignItems:`center`,minHeight:`100vh`,background:`var(--ds-bg-common-card, #fff)`,fontFamily:`var(--ds-font-family-base)`,boxSizing:`border-box`,padding:`48px 24px`,overflow:`hidden`,paddingTop:`18vh`},children:[(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,top:-120,left:-100,width:360,height:360,borderRadius:`50%`,background:`var(--ds-brand-primary, #5464F2)`,opacity:.35,filter:`blur(70px)`,pointerEvents:`none`}}),(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,bottom:-140,right:-120,width:420,height:420,borderRadius:`50%`,background:`#1FB97A`,opacity:.35,filter:`blur(80px)`,pointerEvents:`none`}}),(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,top:`30%`,right:`12%`,width:220,height:220,borderRadius:`50%`,background:`#E8A23A`,opacity:.3,filter:`blur(60px)`,pointerEvents:`none`}}),(0,m.jsxs)(`div`,{style:{position:`absolute`,top:20,right:20,zIndex:1,display:`flex`,alignItems:`center`,gap:8},children:[(0,m.jsx)(`button`,{type:`button`,onClick:()=>{n({single:``,multi:``}),i(e=>e+1)},style:{background:`none`,border:`none`,padding:0,color:`var(--ds-text-label, #616E88)`,textDecoration:`underline`,fontFamily:`var(--ds-font-family-base)`,fontSize:`var(--ds-font-size-base)`,cursor:`pointer`},children:`Clear`}),(0,m.jsx)(a,{layout:`vertical`,width:150,options:[{value:`edit`,label:`Default`},{value:`readonly`,label:`Read only`}],value:o,onChange:s,triggerAriaLabel:`Field mode`}),(0,m.jsx)(`button`,{type:`button`,onClick:()=>{n(P()),i(e=>e+1)},"aria-label":`Generate new AI prompts`,title:`Generate new AI prompts`,style:{width:32,height:32,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:0,background:`var(--ds-bg-common-card, #fff)`,border:`1px solid var(--ds-components-input-default-outline)`,borderRadius:6,color:`var(--ds-text-label, #616E88)`,cursor:`pointer`},children:(0,m.jsx)(F,{})})]}),(0,m.jsx)(`h1`,{style:{position:`relative`,fontSize:28,fontWeight:600,color:`var(--ds-text-base)`,margin:`0 0 48px`},children:`Merge Field`}),(0,m.jsxs)(`div`,{style:{position:`relative`,display:`flex`,flexDirection:`column`,gap:32,width:440},children:[(0,m.jsx)(l,{label:`Singleline`,layout:`vertical`,variant:`singleline`,width:440,mergeFields:O,moduleEntries:k,readOnly:o===`readonly`,defaultValue:t.single,style:e.style},`single-${r}`),(0,m.jsx)(l,{label:`Multiline`,layout:`vertical`,width:440,mergeFields:O,moduleEntries:k,readOnly:o===`readonly`,defaultValue:t.multi,style:e.style},`multi-${r}`)]})]})}},L={...I,name:`With multi-line`,args:{style:{"--mf-token-height":`calc(var(--ds-line-height-base) - 2px)`,"--mf-token-align":`top`}},play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`textbox`,{name:`Multiline`});await _.click(n),await _.type(n,`#DealName`,{skipClick:!0}),await v(()=>h(document.querySelector(`.mergefield-popup-option[data-active]`)).not.toBeNull()),await _.keyboard(`{Enter}{Enter}`),await _.type(n,`#DealStage`,{skipClick:!0}),await v(()=>h(document.querySelector(`.mergefield-popup-option[data-active]`)).not.toBeNull()),await _.keyboard(`{Enter}`),await v(()=>h(n.querySelectorAll(`.mergefield-token`)).toHaveLength(2));let r=parseFloat(getComputedStyle(n).getPropertyValue(`--ds-line-height-base`));h(parseFloat(getComputedStyle(n).lineHeight)).toBe(r);let[i,a]=Array.from(n.querySelectorAll(`.mergefield-token`),e=>e.getBoundingClientRect());h(i.height).toBe(r-2),h(a.top-i.bottom).toBeCloseTo(2,0);let o=t.getByRole(`textbox`,{name:`Singleline`});h(getComputedStyle(o).lineHeight).toBe(`32px`),await _.click(o),await _.type(o,`#DealName`,{skipClick:!0}),await v(()=>h(document.querySelector(`.mergefield-popup-option[data-active]`)).not.toBeNull()),await _.keyboard(`{Enter}`),await v(()=>h(o.querySelectorAll(`.mergefield-token`)).toHaveLength(1));let s=o.querySelector(`.mergefield-token`),c=s.getBoundingClientRect(),l=o.getBoundingClientRect();h(c.height).toBe(i.height),h(c.top+c.height/2).toBeCloseTo(l.top+l.height/2,0);for(let e of[`backgroundColor`,`borderRadius`,`fontSize`,`padding`])h(getComputedStyle(s)[e]).toBe(getComputedStyle(n.querySelector(`.mergefield-token`))[e])}},R=({title:e,children:t,controls:n,horizontal:r=!1})=>(0,m.jsxs)(`div`,{style:{position:`relative`,display:`flex`,flexDirection:`column`,alignItems:`center`,minHeight:`100vh`,background:`var(--ds-bg-common-card, #fff)`,fontFamily:`var(--ds-font-family-base)`,boxSizing:`border-box`,padding:`48px 24px`,paddingTop:`18vh`,overflow:`hidden`},children:[(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,top:-120,left:-100,width:360,height:360,borderRadius:`50%`,background:`var(--ds-brand-primary, #5464F2)`,opacity:.35,filter:`blur(70px)`,pointerEvents:`none`}}),(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,bottom:-140,right:-120,width:420,height:420,borderRadius:`50%`,background:`#1FB97A`,opacity:.35,filter:`blur(80px)`,pointerEvents:`none`}}),(0,m.jsx)(`div`,{"aria-hidden":`true`,style:{position:`absolute`,top:`30%`,right:`12%`,width:220,height:220,borderRadius:`50%`,background:`#E8A23A`,opacity:.3,filter:`blur(60px)`,pointerEvents:`none`}}),n&&(0,m.jsx)(`div`,{style:{position:`absolute`,top:20,right:20,zIndex:1,display:`flex`,alignItems:`center`,gap:8},children:n}),(0,m.jsx)(`h1`,{style:{position:`relative`,fontSize:28,fontWeight:600,color:`var(--ds-text-base)`,margin:`0 0 48px`},children:e}),(0,m.jsx)(`div`,{style:{position:`relative`,display:r?`grid`:`flex`,flexDirection:`column`,gridTemplateColumns:r?`repeat(auto-fit, minmax(min(100%, 280px), 1fr))`:void 0,alignItems:r?`start`:void 0,gap:32,width:r?`100%`:440,maxWidth:r?1384:`100%`},children:t})]}),z={name:`Multiline comparison`,parameters:{layout:`fullscreen`},args:L.args,render:e=>{let t=[`#FirstName, here is your CRM usage summary.`,`#Company has reached the configured limit.`,`Please review the recent account activity.`,`#LeadSource identifies the original lead source.`,`#DealName needs your attention this week.`,`Review the details before taking action.`,`#DealStage reflects the latest sales progress.`,`#DealOwner can help with the next steps.`].join(`
`),n=t.replace(/#(\w+)/g,(e,t)=>O.find(e=>e.value===t)?.label??e);return(0,m.jsxs)(R,{title:`Multiline comparison`,horizontal:!0,children:[(0,m.jsx)(s,{label:`Textarea`,layout:`vertical`,width:`100%`,minHeight:100,autoGrow:!0,defaultValue:n}),(0,m.jsx)(l,{label:`Multiline with tags`,layout:`vertical`,width:`100%`,minHeight:100,autoGrow:!0,mergeFields:O,moduleEntries:k,defaultValue:t,style:e.style}),(0,m.jsx)(l,{label:`Multiline without tags`,layout:`vertical`,width:`100%`,minHeight:100,autoGrow:!0,mergeFields:O,moduleEntries:k,defaultValue:n,style:e.style})]})},play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`textbox`,{name:`Textarea`,exact:!0}),r=t.getByRole(`textbox`,{name:`Multiline with tags`,exact:!0}),i=t.getByRole(`textbox`,{name:`Multiline without tags`,exact:!0});await v(()=>h(r.querySelectorAll(`.mergefield-token`)).toHaveLength(6)),h(i.querySelector(`.mergefield-token`)).toBeNull(),h(i.textContent?.replace(/\u200B/g,``)).toBe(n.value),h(n.value.split(`
`)).toHaveLength(8),h(n.value).not.toMatch(/\n\s*\n/);for(let e of[n,r,i])await v(()=>h(e.scrollHeight).toBeLessThanOrEqual(e.clientHeight)),h(e.getBoundingClientRect().height).toBeGreaterThan(100);let a=r.getBoundingClientRect().left+parseFloat(getComputedStyle(r).borderLeftWidth)+parseFloat(getComputedStyle(r).paddingLeft);for(let e of r.querySelectorAll(`.mergefield-token`))h(e.getBoundingClientRect().left).toBeCloseTo(a,0);let o=[n,r,i].map(e=>e.closest(`.textarea-root, .mergefield-root`)??e).map(e=>e.getBoundingClientRect());e.getBoundingClientRect().width>=952&&(h(o[1].left).toBeGreaterThan(o[0].left),h(o[2].left).toBeGreaterThan(o[1].left),h(Math.abs(o[1].top-o[0].top)).toBeLessThanOrEqual(1),h(Math.abs(o[2].top-o[0].top)).toBeLessThanOrEqual(1)),h(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth);let s=getComputedStyle(n).lineHeight;for(let e of[r,i])h(getComputedStyle(e).lineHeight).toBe(s),h(e.getBoundingClientRect().width).toBeCloseTo(n.closest(`.textarea-textarea-wrapper`).getBoundingClientRect().width,0);for(let e of r.querySelectorAll(`.mergefield-token`))h(e.getBoundingClientRect().height).toBe(parseFloat(s)-2);await _.click(i),await _.keyboard(`{Control>}{End}{/Control}{Enter}#DealName`),await v(()=>h(document.querySelector(`.mergefield-popup-option[data-active]`)).not.toBeNull()),await _.keyboard(`{Enter}`),await v(()=>h(i.querySelectorAll(`.mergefield-token`)).toHaveLength(1)),h(r.querySelectorAll(`.mergefield-token`)).toHaveLength(6);let c=Array.from(r.childNodes),l=r.querySelector(`.mergefield-token`).cloneNode(!0);l.querySelector(`.mergefield-token-label`).textContent=`Remove All Filters`,r.replaceChildren(document.createTextNode(`Before `),l,document.createTextNode(` after`));let u=l.getBoundingClientRect(),d=l.querySelector(`.mergefield-token-label`).getBoundingClientRect();h(d.top).toBeGreaterThanOrEqual(u.top),h(d.bottom).toBeLessThanOrEqual(u.bottom);let f=document.createRange();f.selectNodeContents(r.firstChild);let p=f.getBoundingClientRect();h(Math.abs(d.top+d.height/2-p.top-p.height/2)).toBeLessThanOrEqual(1),r.append(document.createElement(`br`),document.createTextNode(`Next line`)),f.selectNodeContents(r.lastChild),h(f.getBoundingClientRect().top-p.top).toBeCloseTo(parseFloat(s),0),h(r.querySelector(`br + br`)).toBeNull(),r.replaceChildren(...c);for(let e of[n,i]){let t=e===n?n.value:i.textContent,r=e.getBoundingClientRect().height,a=`${t}\n${Array(12).fill(`Additional usage details.`).join(`
`)}`;e===n?n.value=a:i.textContent=a,e.dispatchEvent(new Event(`input`,{bubbles:!0})),await v(()=>h(e.getBoundingClientRect().height).toBeGreaterThan(r)),h(e.scrollHeight).toBeLessThanOrEqual(e.clientHeight);let o=n.defaultValue;e===n?n.value=o:i.textContent=o,e.dispatchEvent(new Event(`input`,{bubbles:!0})),await v(()=>h(e.getBoundingClientRect().height).toBeLessThan(r+1))}}},B={single:j[0],multi:M[0]},V={name:`Read only`,parameters:{layout:`fullscreen`},render:()=>{let[e,t]=(0,p.useState)(`readonly`);return(0,m.jsxs)(R,{title:`Merge Field - Read Only`,controls:(0,m.jsx)(a,{layout:`vertical`,width:150,options:[{value:`edit`,label:`Default`},{value:`readonly`,label:`Read only`}],value:e,onChange:t,triggerAriaLabel:`Field mode`}),children:[(0,m.jsx)(l,{label:`Singleline`,layout:`vertical`,variant:`singleline`,width:440,mergeFields:O,moduleEntries:k,defaultValue:B.single,readOnly:e===`readonly`}),(0,m.jsx)(l,{label:`Multiline`,layout:`vertical`,width:440,mergeFields:O,moduleEntries:k,defaultValue:B.multi,readOnly:e===`readonly`})]})}},H={name:`Multiline / Adding tag`,args:{layout:`vertical`,width:440,mergeFields:y},play:async({canvasElement:e})=>{let t=g(e).getByRole(`textbox`);await _.click(t),await _.type(t,`#`,{skipClick:!0}),await f(t),await _.type(t,`recordname`,{skipClick:!0}),await v(()=>document.querySelector(`.mergefield-popup-option[data-active]`)),await _.keyboard(`{Enter}`),await _.type(t,` added to #queu`,{skipClick:!0})}},U={name:`Multiline / Adding tag (completed)`,render:()=>(0,m.jsx)(l,{layout:`vertical`,width:440,defaultValue:`#recordname added to #queuename Please handle with high priority #user at #dateandtime`,mergeFields:y})},W={name:`Multiline / Tag spacing`,args:{layout:`vertical`,width:240,defaultValue:`#recordname
#queuename
#user #dateandtime #recordname #queuename`,mergeFields:y},play:async({canvasElement:e})=>{let t=g(e).getByRole(`textbox`);await v(()=>h(t.querySelectorAll(`.mergefield-token`)).toHaveLength(6));let n=()=>{let e=Array.from(t.querySelectorAll(`.mergefield-token`),e=>e.getBoundingClientRect()),n=0;for(let t=1;t<e.length;t+=1)e[t].top>e[t-1].top+1&&(h(e[t].top-e[t-1].bottom).toBeGreaterThanOrEqual(2),n+=1);h(n).toBeGreaterThanOrEqual(2)};n();let r=t.style.width;t.style.width=`170px`;try{n()}finally{t.style.width=r}}},G={name:`Multiline / Error`,args:{layout:`vertical`,width:320,error:!0,helperText:`Cannot be Empty`,mergeFields:O,moduleEntries:k}},K={args:{layout:`vertical`,width:390,filter:!1,mergeFields:O,moduleEntries:k},play:async({canvasElement:e})=>{let t=g(e).getByRole(`textbox`);await _.click(t),await _.type(t,`#`,{skipClick:!0});let n=g(e.ownerDocument.body);await h(n.queryByRole(`button`,{name:`Leads`,exact:!0})).not.toBeInTheDocument(),await h(n.getAllByRole(`option`,{name:`First Name`,exact:!0})[0]).toBeVisible(),await h(n.getByRole(`option`,{name:`Deal Name`,exact:!0})).toBeVisible(),await _.keyboard(`{Escape}`),await _.type(t,`#DealName`,{skipClick:!0}),await _.keyboard(`{Enter}`),await h(e.querySelector(`.mergefield-token`)).toHaveAttribute(`data-value`,`DealName`)}},q={name:`Singleline / Default`,args:{variant:`singleline`,layout:`vertical`,width:320,defaultValue:"${FirstName}",mergeFields:O,moduleEntries:k}},J={name:`Singleline / Adding tag`,args:{variant:`singleline`,layout:`vertical`,width:320,defaultValue:"${FirstName} ",mergeFields:O,moduleEntries:k},play:async({canvasElement:e})=>{let t=g(e).getByRole(`textbox`);await _.click(t),await _.type(t,`#`,{skipClick:!0}),await f(t);let n=g(e.ownerDocument.body);for(let[t,r]of[[`Primary Account Name (Accounts)`,`Account Owner`],[`Notes`,`Note Title`],[`Secondary Account Name (Accounts)`,`Account Owner`],[`Vendor Name (Vendors)`,`Email`]]){await _.click(n.getByRole(`button`,{name:/Deals|Notes|Primary Account Name|Secondary Account Name/}));let i=n.getByRole(`listbox`,{name:`Module`}),a=g(i),o=a.getByRole(`option`,{name:`Secondary Account Name (Accounts)`,exact:!0}),s=e.ownerDocument.createRange();s.selectNodeContents(o.lastChild),await h(s.getClientRects()).toHaveLength(1),await h(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth);let c=a.getByText(`Related Modules`,{exact:!0});await h(c).toBeVisible();let l=a.getByRole(`option`,{name:`Notes`,exact:!0}),u=a.getByRole(`option`,{name:`Primary Account Name (Accounts)`,exact:!0});await h(a.getAllByRole(`option`)[5]).toBe(l),await h(c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await h(l.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy(),await h(a.queryByText(`Accounts`,{exact:!0})).not.toBeInTheDocument(),await h(a.queryByText(`Vendors`,{exact:!0})).not.toBeInTheDocument(),await _.click(a.getByRole(`option`,{name:t,exact:!0})),await h(n.getByRole(`button`,{name:t,exact:!0})).toBeVisible(),await h(n.getByRole(`option`,{name:r,exact:!0})).toBeVisible()}}},Y={name:`All States`,render:()=>(0,m.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24,width:440},children:[(0,m.jsx)(l,{layout:`vertical`,label:`Multiline`,width:440,mergeFields:O,moduleEntries:k}),(0,m.jsx)(l,{layout:`vertical`,label:`Multiline — error`,width:440,error:!0,helperText:`Cannot be Empty`,mergeFields:O,moduleEntries:k}),(0,m.jsx)(l,{layout:`vertical`,label:`Singleline`,variant:`singleline`,width:440,defaultValue:"${FirstName}",mergeFields:O,moduleEntries:k}),(0,m.jsx)(l,{layout:`vertical`,label:`Singleline — disabled`,variant:`singleline`,width:440,defaultValue:"${FirstName}",mergeFields:O,moduleEntries:k,disabled:!0})]})},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  parameters: {
    layout: 'fullscreen'
  },
  render: args => {
    // Starts empty; the refresh button fills both fields with generated prompts.
    const [prompts, setPrompts] = useState({
      single: '',
      multi: ''
    });
    const [seed, setSeed] = useState(0);
    const [mode, setMode] = useState('edit');
    const clearAll = () => {
      setPrompts({
        single: '',
        multi: ''
      });
      setSeed(s => s + 1); // remounts both fields empty
    };
    const regenerate = () => {
      setPrompts(generatePrompts());
      setSeed(s => s + 1); // remounts both fields so they pick up the new defaults
    };
    return <div style={{
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'var(--ds-bg-common-card, #fff)',
      fontFamily: 'var(--ds-font-family-base)',
      boxSizing: 'border-box',
      padding: '48px 24px',
      overflow: 'hidden',
      // Fixed, viewport-relative offset — not flex "justify-content: center" —
      // so the block's vertical position never recomputes as the Multiline
      // field grows taller (which would otherwise shift it upward and make
      // the field look like it's growing from its middle instead of its
      // bottom edge).
      paddingTop: '18vh'
    }}>
      {/* Decorative background accents — purely visual, never intercept clicks */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: -120,
        left: -100,
        width: 360,
        height: 360,
        borderRadius: '50%',
        background: 'var(--ds-brand-primary, #5464F2)',
        opacity: 0.35,
        filter: 'blur(70px)',
        pointerEvents: 'none'
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: -140,
        right: -120,
        width: 420,
        height: 420,
        borderRadius: '50%',
        background: '#1FB97A',
        opacity: 0.35,
        filter: 'blur(80px)',
        pointerEvents: 'none'
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '30%',
        right: '12%',
        width: 220,
        height: 220,
        borderRadius: '50%',
        background: '#E8A23A',
        opacity: 0.3,
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute',
        top: 20,
        right: 20,
        zIndex: 1,
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }}>
      <button type="button" onClick={clearAll} style={{
          background: 'none',
          border: 'none',
          padding: 0,
          color: 'var(--ds-text-label, #616E88)',
          textDecoration: 'underline',
          fontFamily: 'var(--ds-font-family-base)',
          fontSize: 'var(--ds-font-size-base)',
          cursor: 'pointer'
        }}>
        Clear
      </button>
      <Dropdown layout="vertical" width={150} options={[{
          value: 'edit',
          label: 'Default'
        }, {
          value: 'readonly',
          label: 'Read only'
        }]} value={mode} onChange={setMode} triggerAriaLabel="Field mode" />
      <button type="button" onClick={regenerate} aria-label="Generate new AI prompts" title="Generate new AI prompts" style={{
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 0,
          background: 'var(--ds-bg-common-card, #fff)',
          border: '1px solid var(--ds-components-input-default-outline)',
          borderRadius: 6,
          color: 'var(--ds-text-label, #616E88)',
          cursor: 'pointer'
        }}>
        <RefreshGlyph />
      </button>
      </div>

      <h1 style={{
        position: 'relative',
        fontSize: 28,
        fontWeight: 600,
        color: 'var(--ds-text-base)',
        margin: '0 0 48px'
      }}>
        Merge Field
      </h1>
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 32,
        width: 440
      }}>
        <MergeField label="Singleline" layout="vertical" variant="singleline" width={440} mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} key={\`single-\${seed}\`} readOnly={mode === 'readonly'} defaultValue={prompts.single} style={args.style} />
        <MergeField label="Multiline" layout="vertical" width={440} mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} key={\`multi-\${seed}\`} readOnly={mode === 'readonly'} defaultValue={prompts.multi} style={args.style} />
      </div>
    </div>;
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Default,
  name: 'With multi-line',
  args: {
    style: {
      '--mf-token-height': 'calc(var(--ds-line-height-base) - 2px)',
      '--mf-token-align': 'top'
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox', {
      name: 'Multiline'
    });
    await userEvent.click(field);
    await userEvent.type(field, '#DealName', {
      skipClick: true
    });
    await waitFor(() => expect(document.querySelector('.mergefield-popup-option[data-active]')).not.toBeNull());
    await userEvent.keyboard('{Enter}{Enter}');
    await userEvent.type(field, '#DealStage', {
      skipClick: true
    });
    await waitFor(() => expect(document.querySelector('.mergefield-popup-option[data-active]')).not.toBeNull());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(field.querySelectorAll('.mergefield-token')).toHaveLength(2));
    const lineHeight = parseFloat(getComputedStyle(field).getPropertyValue('--ds-line-height-base'));
    expect(parseFloat(getComputedStyle(field).lineHeight)).toBe(lineHeight);
    const [first, second] = Array.from(field.querySelectorAll('.mergefield-token'), tag => tag.getBoundingClientRect());
    expect(first.height).toBe(lineHeight - 2);
    expect(second.top - first.bottom).toBeCloseTo(2, 0);
    const singleline = canvas.getByRole('textbox', {
      name: 'Singleline'
    });
    expect(getComputedStyle(singleline).lineHeight).toBe('32px');
    await userEvent.click(singleline);
    await userEvent.type(singleline, '#DealName', {
      skipClick: true
    });
    await waitFor(() => expect(document.querySelector('.mergefield-popup-option[data-active]')).not.toBeNull());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(singleline.querySelectorAll('.mergefield-token')).toHaveLength(1));
    const singleTag = singleline.querySelector('.mergefield-token')!;
    const tagRect = singleTag.getBoundingClientRect();
    const fieldRect = singleline.getBoundingClientRect();
    expect(tagRect.height).toBe(first.height);
    expect(tagRect.top + tagRect.height / 2).toBeCloseTo(fieldRect.top + fieldRect.height / 2, 0);
    for (const property of ['backgroundColor', 'borderRadius', 'fontSize', 'padding']) {
      expect(getComputedStyle(singleTag)[property]).toBe(getComputedStyle(field.querySelector('.mergefield-token')!)[property]);
    }
  }
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Multiline comparison',
  parameters: {
    layout: 'fullscreen'
  },
  args: WithMultiLine.args,
  render: args => {
    const taggedText = ['#FirstName, here is your CRM usage summary.', '#Company has reached the configured limit.', 'Please review the recent account activity.', '#LeadSource identifies the original lead source.', '#DealName needs your attention this week.', 'Review the details before taking action.', '#DealStage reflects the latest sales progress.', '#DealOwner can help with the next steps.'].join('\\n');
    const plainText = taggedText.replace(/#(\\w+)/g, (token, value) => CRM_FIELDS.find(field => field.value === value)?.label ?? token);
    return <SlideFrame title="Multiline comparison" horizontal>
        <Textarea label="Textarea" layout="vertical" width="100%" minHeight={100} autoGrow defaultValue={plainText} />
        <MergeField label="Multiline with tags" layout="vertical" width="100%" minHeight={100} autoGrow mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} defaultValue={taggedText} style={args.style} />
        <MergeField label="Multiline without tags" layout="vertical" width="100%" minHeight={100} autoGrow mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} defaultValue={plainText} style={args.style} />
      </SlideFrame>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole('textbox', {
      name: 'Textarea',
      exact: true
    });
    const tagged = canvas.getByRole('textbox', {
      name: 'Multiline with tags',
      exact: true
    });
    const plain = canvas.getByRole('textbox', {
      name: 'Multiline without tags',
      exact: true
    });
    await waitFor(() => expect(tagged.querySelectorAll('.mergefield-token')).toHaveLength(6));
    expect(plain.querySelector('.mergefield-token')).toBeNull();
    expect(plain.textContent?.replace(/\\u200B/g, '')).toBe((textarea as HTMLTextAreaElement).value);
    expect((textarea as HTMLTextAreaElement).value.split('\\n')).toHaveLength(8);
    expect((textarea as HTMLTextAreaElement).value).not.toMatch(/\\n\\s*\\n/);
    for (const field of [textarea, tagged, plain]) {
      await waitFor(() => expect(field.scrollHeight).toBeLessThanOrEqual(field.clientHeight));
      expect(field.getBoundingClientRect().height).toBeGreaterThan(100);
    }
    const contentLeft = tagged.getBoundingClientRect().left + parseFloat(getComputedStyle(tagged).borderLeftWidth) + parseFloat(getComputedStyle(tagged).paddingLeft);
    for (const tag of tagged.querySelectorAll('.mergefield-token')) {
      expect(tag.getBoundingClientRect().left).toBeCloseTo(contentLeft, 0);
    }
    const fields = [textarea, tagged, plain];
    const columns = fields.map(field => field.closest('.textarea-root, .mergefield-root') ?? field);
    const boxes = columns.map(column => column.getBoundingClientRect());
    if (canvasElement.getBoundingClientRect().width >= 952) {
      expect(boxes[1].left).toBeGreaterThan(boxes[0].left);
      expect(boxes[2].left).toBeGreaterThan(boxes[1].left);
      expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThanOrEqual(1);
      expect(Math.abs(boxes[2].top - boxes[0].top)).toBeLessThanOrEqual(1);
    }
    expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
    const lineHeight = getComputedStyle(textarea).lineHeight;
    for (const field of [tagged, plain]) {
      expect(getComputedStyle(field).lineHeight).toBe(lineHeight);
      expect(field.getBoundingClientRect().width).toBeCloseTo(textarea.closest('.textarea-textarea-wrapper')!.getBoundingClientRect().width, 0);
    }
    for (const tag of tagged.querySelectorAll('.mergefield-token')) {
      expect(tag.getBoundingClientRect().height).toBe(parseFloat(lineHeight) - 2);
    }
    await userEvent.click(plain);
    await userEvent.keyboard('{Control>}{End}{/Control}{Enter}#DealName');
    await waitFor(() => expect(document.querySelector('.mergefield-popup-option[data-active]')).not.toBeNull());
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(plain.querySelectorAll('.mergefield-token')).toHaveLength(1));
    expect(tagged.querySelectorAll('.mergefield-token')).toHaveLength(6);

    // A compact tag's label stays inside its border and shares the text line.
    // Restore the comparison sample after measuring the temporary fixture.
    const originalNodes = Array.from(tagged.childNodes);
    const sample = tagged.querySelector('.mergefield-token')!.cloneNode(true) as HTMLElement;
    sample.querySelector('.mergefield-token-label')!.textContent = 'Remove All Filters';
    tagged.replaceChildren(document.createTextNode('Before '), sample, document.createTextNode(' after'));
    const tagBox = sample.getBoundingClientRect();
    const labelBox = sample.querySelector('.mergefield-token-label')!.getBoundingClientRect();
    expect(labelBox.top).toBeGreaterThanOrEqual(tagBox.top);
    expect(labelBox.bottom).toBeLessThanOrEqual(tagBox.bottom);
    const textRange = document.createRange();
    textRange.selectNodeContents(tagged.firstChild!);
    const textBox = textRange.getBoundingClientRect();
    expect(Math.abs(labelBox.top + labelBox.height / 2 - textBox.top - textBox.height / 2)).toBeLessThanOrEqual(1);
    tagged.append(document.createElement('br'), document.createTextNode('Next line'));
    textRange.selectNodeContents(tagged.lastChild!);
    expect(textRange.getBoundingClientRect().top - textBox.top).toBeCloseTo(parseFloat(lineHeight), 0);
    expect(tagged.querySelector('br + br')).toBeNull();
    tagged.replaceChildren(...originalNodes);

    // Both surfaces grow for added lines, then return to the comparison sample.
    for (const field of [textarea, plain]) {
      const original = field === textarea ? (textarea as HTMLTextAreaElement).value : plain.textContent!;
      const initialHeight = field.getBoundingClientRect().height;
      const expanded = \`\${original}\\n\${Array(12).fill('Additional usage details.').join('\\n')}\`;
      if (field === textarea) (textarea as HTMLTextAreaElement).value = expanded;else plain.textContent = expanded;
      field.dispatchEvent(new Event('input', {
        bubbles: true
      }));
      await waitFor(() => expect(field.getBoundingClientRect().height).toBeGreaterThan(initialHeight));
      expect(field.scrollHeight).toBeLessThanOrEqual(field.clientHeight);
      const restored = (textarea as HTMLTextAreaElement).defaultValue;
      if (field === textarea) (textarea as HTMLTextAreaElement).value = restored;else plain.textContent = restored;
      field.dispatchEvent(new Event('input', {
        bubbles: true
      }));
      await waitFor(() => expect(field.getBoundingClientRect().height).toBeLessThan(initialHeight + 1));
    }
  }
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Read only',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => {
    const [mode, setMode] = useState('readonly');
    return <SlideFrame title="Merge Field - Read Only" controls={<Dropdown layout="vertical" width={150} options={[{
      value: 'edit',
      label: 'Default'
    }, {
      value: 'readonly',
      label: 'Read only'
    }]} value={mode} onChange={setMode} triggerAriaLabel="Field mode" />}>
      <MergeField label="Singleline" layout="vertical" variant="singleline" width={440} mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} defaultValue={READ_ONLY_SAMPLE.single} readOnly={mode === 'readonly'} />
      <MergeField label="Multiline" layout="vertical" width={440} mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} defaultValue={READ_ONLY_SAMPLE.multi} readOnly={mode === 'readonly'} />
    </SlideFrame>;
  }
}`,...V.parameters?.docs?.source},description:{story:`Read-only: the same sample content in both variants, shown as plain, non-editable text.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Multiline / Adding tag',
  args: {
    layout: 'vertical',
    width: 440,
    mergeFields: NOTIFICATION_FIELDS
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');
    await userEvent.click(field);
    await userEvent.type(field, '#', {
      skipClick: true
    });
    await expectStablePopupWhileTyping(field);
    await userEvent.type(field, 'recordname', {
      skipClick: true
    });
    await waitFor(() => document.querySelector('.mergefield-popup-option[data-active]'));
    await userEvent.keyboard('{Enter}');
    await userEvent.type(field, ' added to #queu', {
      skipClick: true
    });
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Multiline / Adding tag (completed)',
  render: () => <MergeField layout="vertical" width={440} defaultValue="#recordname added to #queuename Please handle with high priority #user at #dateandtime" mergeFields={NOTIFICATION_FIELDS} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Multiline / Tag spacing',
  args: {
    layout: 'vertical',
    width: 240,
    defaultValue: '#recordname\\n#queuename\\n#user #dateandtime #recordname #queuename',
    mergeFields: NOTIFICATION_FIELDS
  },
  play: async ({
    canvasElement
  }) => {
    const field = within(canvasElement).getByRole('textbox');
    await waitFor(() => expect(field.querySelectorAll('.mergefield-token')).toHaveLength(6));
    const assertSpacing = () => {
      const rects = Array.from(field.querySelectorAll('.mergefield-token'), tag => tag.getBoundingClientRect());
      let checked = 0;
      for (let i = 1; i < rects.length; i += 1) {
        if (rects[i].top > rects[i - 1].top + 1) {
          expect(rects[i].top - rects[i - 1].bottom).toBeGreaterThanOrEqual(2);
          checked += 1;
        }
      }
      expect(checked).toBeGreaterThanOrEqual(2);
    };
    assertSpacing();
    // Also cover narrow editors, where adjacent tokens wrap without a newline.
    const originalWidth = field.style.width;
    field.style.width = '170px';
    try {
      assertSpacing();
    } finally {
      field.style.width = originalWidth;
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Multiline / Error',
  args: {
    layout: 'vertical',
    width: 320,
    error: true,
    helperText: 'Cannot be Empty',
    mergeFields: CRM_FIELDS,
    moduleEntries: CRM_MODULE_ENTRIES
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'vertical',
    width: 390,
    filter: false,
    mergeFields: CRM_FIELDS,
    moduleEntries: CRM_MODULE_ENTRIES
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');
    await userEvent.click(field);
    await userEvent.type(field, '#', {
      skipClick: true
    });
    const page = within(canvasElement.ownerDocument.body);
    await expect(page.queryByRole('button', {
      name: 'Leads',
      exact: true
    })).not.toBeInTheDocument();
    await expect(page.getAllByRole('option', {
      name: 'First Name',
      exact: true
    })[0]).toBeVisible();
    await expect(page.getByRole('option', {
      name: 'Deal Name',
      exact: true
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await userEvent.type(field, '#DealName', {
      skipClick: true
    });
    await userEvent.keyboard('{Enter}');
    await expect(canvasElement.querySelector('.mergefield-token')).toHaveAttribute('data-value', 'DealName');
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Singleline / Default',
  args: {
    variant: 'singleline',
    layout: 'vertical',
    width: 320,
    defaultValue: '\${FirstName}',
    mergeFields: CRM_FIELDS,
    moduleEntries: CRM_MODULE_ENTRIES
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Singleline / Adding tag',
  args: {
    variant: 'singleline',
    layout: 'vertical',
    width: 320,
    defaultValue: '\${FirstName} ',
    mergeFields: CRM_FIELDS,
    moduleEntries: CRM_MODULE_ENTRIES
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole('textbox');
    await userEvent.click(field);
    await userEvent.type(field, '#', {
      skipClick: true
    });
    await expectStablePopupWhileTyping(field);
    const page = within(canvasElement.ownerDocument.body);
    for (const [label, expectedField] of [['Primary Account Name (Accounts)', 'Account Owner'], ['Notes', 'Note Title'], ['Secondary Account Name (Accounts)', 'Account Owner'], ['Vendor Name (Vendors)', 'Email']]) {
      await userEvent.click(page.getByRole('button', {
        name: /Deals|Notes|Primary Account Name|Secondary Account Name/
      }));
      const moduleList = page.getByRole('listbox', {
        name: 'Module'
      });
      const modules = within(moduleList);
      // The filter menu fits the longest label, rather than wrapping at 260px.
      const longestOption = modules.getByRole('option', {
        name: 'Secondary Account Name (Accounts)',
        exact: true
      });
      const labelRange = canvasElement.ownerDocument.createRange();
      labelRange.selectNodeContents(longestOption.lastChild!);
      await expect(labelRange.getClientRects()).toHaveLength(1);
      await expect(moduleList.scrollWidth).toBeLessThanOrEqual(moduleList.clientWidth);
      const relatedHeader = modules.getByText('Related Modules', {
        exact: true
      });
      await expect(relatedHeader).toBeVisible();
      const notesOption = modules.getByRole('option', {
        name: 'Notes',
        exact: true
      });
      const primaryAccountOption = modules.getByRole('option', {
        name: 'Primary Account Name (Accounts)',
        exact: true
      });
      await expect(modules.getAllByRole('option')[5]).toBe(notesOption);
      await expect(relatedHeader.compareDocumentPosition(notesOption) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      await expect(notesOption.compareDocumentPosition(primaryAccountOption) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      await expect(modules.queryByText('Accounts', {
        exact: true
      })).not.toBeInTheDocument();
      await expect(modules.queryByText('Vendors', {
        exact: true
      })).not.toBeInTheDocument();
      await userEvent.click(modules.getByRole('option', {
        name: label,
        exact: true
      }));
      await expect(page.getByRole('button', {
        name: label,
        exact: true
      })).toBeVisible();
      await expect(page.getByRole('option', {
        name: expectedField,
        exact: true
      })).toBeVisible();
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'All States',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    width: 440
  }}>
      <MergeField layout="vertical" label="Multiline" width={440} mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} />
      <MergeField layout="vertical" label="Multiline — error" width={440} error helperText="Cannot be Empty" mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} />
      <MergeField layout="vertical" label="Singleline" variant="singleline" width={440} defaultValue="\${FirstName}" mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} />
      <MergeField layout="vertical" label="Singleline — disabled" variant="singleline" width={440} defaultValue="\${FirstName}" mergeFields={CRM_FIELDS} moduleEntries={CRM_MODULE_ENTRIES} disabled />
    </div>
}`,...Y.parameters?.docs?.source}}},I.play=void 0,L.play=void 0,z.play=void 0,V.play=void 0,H.play=void 0,U.play=void 0,W.play=void 0,G.play=void 0,K.play=void 0,q.play=void 0,J.play=void 0,Y.play=void 0,X=[`Default`,`WithMultiLine`,`MultilineComparison`,`ReadOnly`,`MultilineAddingTag`,`MultilineAddingTagComplete`,`MultilineTagSpacing`,`MultilineError`,`FilterDisabled`,`SinglelineDefault`,`SinglelineAddingTag`,`AllStates`]}))();export{Y as AllStates,I as Default,K as FilterDisabled,H as MultilineAddingTag,U as MultilineAddingTagComplete,z as MultilineComparison,G as MultilineError,W as MultilineTagSpacing,V as ReadOnly,J as SinglelineAddingTag,q as SinglelineDefault,L as WithMultiLine,X as __namedExportsOrder,A as default};