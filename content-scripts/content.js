var content=(function(){function e(e){return e}var t=globalThis.browser?.runtime?.id?globalThis.browser:globalThis.chrome,n=[`input#email`,`input[name="email"]`,`input[type="email"]`,`input[autocomplete="email"]`],r=[`button[type="submit"]`,`form button:not([type="button"])`];function i(){return location.hostname===`chatgpt.com`&&location.pathname.startsWith(`/auth/login`)}async function a(e){let t=s(n);if(!t)return f(`没有找到邮箱输入框`);c(t,e),t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.dispatchEvent(new Event(`change`,{bubbles:!0})),await l();let r=o();return r?(r.disabled&&await u(r,2500),r.disabled?f(`继续按钮仍然不可点击`):(r.click(),d(`已填入邮箱并点击继续`))):f(`没有找到继续按钮`)}function o(){for(let e of r){let t=document.querySelector(e);if(t)return t}return Array.from(document.querySelectorAll(`button`)).find(e=>{let t=(e.textContent||``).trim();return t===`继续`||t.toLowerCase()===`continue`})??null}function s(e){for(let t of e){let e=document.querySelector(t);if(e)return e}return null}function c(e,t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,t)}function l(){return new Promise(e=>window.setTimeout(e,60))}function u(e,t){let n=Date.now();return new Promise(r=>{let i=()=>{if(!e.disabled||Date.now()-n>=t){r();return}window.setTimeout(i,100)};i()})}function d(e){return{ok:!0,message:e}}function f(e){return{ok:!1,message:e}}var p=[`input[name="code"]`,`input[name="otp"]`,`input[autocomplete="one-time-code"]`,`input[inputmode="numeric"]`,`input[type="text"]`];function m(){return location.hostname===`auth.openai.com`&&location.pathname.startsWith(`/email-verification`)}async function h(e){let t=e.replace(/\D/g,``);if(!t)return S(`验证码不能为空`);let n=g();if(!n)return S(`没有找到验证码输入框`);v(n,t),n.dispatchEvent(new Event(`input`,{bubbles:!0})),n.dispatchEvent(new Event(`change`,{bubbles:!0})),await y();let r=_();return r?(r.disabled&&await b(r,2500),r.disabled?S(`验证码继续按钮仍然不可点击`):(r.click(),x(`已填入验证码并点击继续`))):S(`没有找到验证码继续按钮`)}function g(){for(let e of p){let t=document.querySelector(e);if(t)return t}return Array.from(document.querySelectorAll(`input`)).find(e=>{let t=[e.placeholder,e.ariaLabel,e.name,e.id].join(` `).toLowerCase();return t.includes(`code`)||t.includes(`otp`)||t.includes(`验证`)})??null}function _(){return document.querySelector(`button[type="submit"]`)||(Array.from(document.querySelectorAll(`button`)).find(e=>{let t=(e.textContent||``).trim();return t===`继续`||t.toLowerCase()===`continue`})??null)}function v(e,t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,t)}function y(){return new Promise(e=>window.setTimeout(e,60))}function b(e,t){let n=Date.now();return new Promise(r=>{let i=()=>{if(!e.disabled||Date.now()-n>=t){r();return}window.setTimeout(i,100)};i()})}function x(e){return{ok:!0,message:e}}function S(e){return{ok:!1,message:e}}var C=[`input[name="name"]`,`input[name="fullName"]`,`input[autocomplete="name"]`,`input[type="text"]`],w=[`input[name="age"]`,`input[inputmode="numeric"]`,`input[type="number"]`,`input[type="text"]`],T=[`Arlen`,`Brennan`,`Calvin`,`Darian`,`Elliot`,`Finley`,`Gavin`,`Harlan`,`Jasper`,`Kieran`,`Landon`,`Morgan`,`Nolan`,`Parker`,`Rowan`,`Sawyer`,`Tristan`,`Warren`];function E(){return location.hostname===`auth.openai.com`&&location.pathname.startsWith(`/about-you`)}async function D(){let e=ee(),t=O(e);if(!e)return ue(`没有找到全名输入框`);if(!t)return ue(`没有找到年龄输入框`);let n=se(),r=String(ce(25,55));ie(e,n),e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})),ie(t,r),t.dispatchEvent(new Event(`input`,{bubbles:!0})),t.dispatchEvent(new Event(`change`,{bubbles:!0})),await ae();let i=re();return i?(i.disabled&&await oe(i,2500),i.disabled?ue(`完成账户创建按钮仍然不可点击`):(i.click(),le(`已填写 ${n} / ${r} 并点击创建`))):ue(`没有找到完成账户创建按钮`)}function ee(){let e=k([`全名`,`名字`,`name`,`full name`]);if(e)return e;for(let e of C){let t=document.querySelector(e);if(t&&!ne(t))return t}return A().find(e=>!ne(e))??null}function O(e){let t=k([`年龄`,`age`]);if(t&&t!==e)return t;for(let t of w){let n=Array.from(document.querySelectorAll(t)).find(t=>t!==e&&ne(t));if(n)return n}return A().find(t=>t!==e)??null}function k(e){let t=A();for(let n of t){let t=[n.name,n.id,n.placeholder,n.ariaLabel,n.getAttribute(`aria-labelledby`)?te(n.getAttribute(`aria-labelledby`)||``):``,n.closest(`label`)?.textContent||``,n.parentElement?.textContent||``].join(` `).toLowerCase();if(e.some(e=>t.includes(e.toLowerCase())))return n}return null}function te(e){return e.split(/\s+/).map(e=>document.getElementById(e)?.textContent||``).join(` `)}function A(){return Array.from(document.querySelectorAll(`input`)).filter(e=>{let t=(e.type||`text`).toLowerCase();return[`text`,`number`,`tel`,``].includes(t)})}function ne(e){let t=[e.name,e.id,e.placeholder,e.ariaLabel,e.inputMode,e.type,e.parentElement?.textContent||``].join(` `).toLowerCase();return t.includes(`age`)||t.includes(`年龄`)||t.includes(`numeric`)||e.type===`number`}function re(){return document.querySelector(`button[type="submit"]`)||(Array.from(document.querySelectorAll(`button`)).find(e=>{let t=(e.textContent||``).trim().toLowerCase();return t.includes(`完成帐户创建`)||t.includes(`完成账户创建`)||t.includes(`create account`)||t.includes(`continue`)})??null)}function ie(e,t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,t)}function ae(){return new Promise(e=>window.setTimeout(e,80))}function oe(e,t){let n=Date.now();return new Promise(r=>{let i=()=>{if(!e.disabled||Date.now()-n>=t){r();return}window.setTimeout(i,100)};i()})}function se(){return T[ce(0,T.length-1)]}function ce(e,t){return Math.floor(Math.random()*(t-e+1))+e}function le(e){return{ok:!0,message:e}}function ue(e){return{ok:!1,message:e}}var de=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function fe(e){let t=e.trim();if(!t)return pe(`empty`,`请输入邮箱地址`);let n=t.split(/\r?\n/).map(e=>e.trim()).find(Boolean)||``;return n.includes(`----`)?pe(`invalid`,`已改为手动模式，请只输入邮箱地址，不要输入 ---- 或接码 key`):de.test(n)?{ok:!0,mode:`email`,email:n,message:n.toLowerCase().endsWith(`@duck.com`)?`Duck 邮箱手动验证码`:`单邮箱模式，验证码手动输入`}:pe(`invalid`,`邮箱格式不正确`)}function pe(e,t){return{ok:!1,mode:e,email:``,message:t}}var me=/"accessToken"\s*:\s*"([^"]+)"/,he=/"accessToken"\s*:\s*"?([A-Za-z0-9_.-]+)/,ge=/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/,j={planName:`chatgptplusplan`,uiMode:`custom`,region:`US`,workspaceName:`MyTeam`,seatQuantity:5};function _e(e){let t=String(e||``).trim();if(!t)throw Error(`请输入包含 accessToken 的 JSON 或字符串`);let n=Ce(t)||Te(t)||Ee(t);if(!n)throw Error(`未找到 accessToken`);if(n.split(`.`).length!==3)throw Error(`accessToken 格式不正确`);return n}function ve(e){let t=De(e)?e:{};return{planName:ye(t.planName),uiMode:be(t.uiMode),region:xe(t.region||t.country),workspaceName:String(t.workspaceName||t.workspace_name||j.workspaceName).trim()||j.workspaceName,seatQuantity:Se(t.seatQuantity)}}function ye(e){return e===`chatgptplusplan`||e===`chatgptteamplan`?e:j.planName}function be(e){return e===`hosted`?`hosted`:`custom`}function xe(e){let t=String(e||j.region).trim().toUpperCase();return t===`ID`||t===`DE`||t===`JP`||t===`US`?t:j.region}function Se(e){let t=Number(e||j.seatQuantity);if(!Number.isInteger(t)||t<1)throw Error(`team_plan_data.seat_quantity 必须是大于 0 的整数`);return t}function Ce(e){try{return we(JSON.parse(e))}catch{return``}}function we(e,t=0){if(!De(e)||t>4)return``;if(typeof e.accessToken==`string`)return e.accessToken.trim();for(let n of Object.values(e)){let e=we(n,t+1);if(e)return e}return``}function Te(e){let t=me.exec(e);if(t?.[1])return t[1].trim();let n=he.exec(e);if(!n?.[1])return``;let r=n[1].trim().replace(/[",}\]\s]+$/,``);return ge.exec(r)?.[0]?.trim()||r}function Ee(e){return ge.exec(e)?.[0]?.trim()||``}function De(e){return!!(e&&typeof e==`object`)}var M=`opx.registerAssist.state`,Oe={rawInput:``,email:``,inputMode:`empty`,webmailUrl:``,otpRequestedAt:0,updatedAt:0},ke={checkoutOptions:j,updatedAt:0},Ae={rawInput:``,history:[],updatedAt:0},je={activeTab:`register`,panelCollapsed:!1,panelWidth:320,register:Oe,linkExtractor:ke,smsRelay:Ae};async function N(){return P((await t.storage.local.get(M))[M])}async function Me(e){let n=P({...await N(),activeTab:e});return await t.storage.local.set({[M]:n}),n}async function Ne(e){let n=P({...await N(),panelCollapsed:e});return await t.storage.local.set({[M]:n}),n}async function Pe(e){let n=P({...await N(),panelWidth:e});return await t.storage.local.set({[M]:n}),n}async function Fe(){return(await N()).register}async function Ie(e){let n=await N(),r=Ue({...n.register,...e,updatedAt:Date.now()}),i=P({...n,register:r});return await t.storage.local.set({[M]:i}),i.register}async function Le(){return(await N()).linkExtractor}async function Re(e){let n=await N(),r=We({...n.linkExtractor,...e,updatedAt:Date.now()}),i=P({...n,linkExtractor:r});return await t.storage.local.set({[M]:i}),i.linkExtractor}async function ze(){return(await N()).smsRelay}async function Be(e){let n=await N(),r=Ge({...n.smsRelay,...e,updatedAt:Date.now()}),i=P({...n,smsRelay:r});return await t.storage.local.set({[M]:i}),i.smsRelay}function Ve(e){return e===`register`||e===`link`||e===`address`||e===`sms`}function P(e){let t=F(e)?e:{},n=F(t.register)?t.register:t,r=F(t.linkExtractor)?t.linkExtractor:t,i=F(t.smsRelay)?t.smsRelay:Ae;return{activeTab:Ve(String(t.activeTab||``))?t.activeTab:je.activeTab,panelCollapsed:!!t.panelCollapsed,panelWidth:He(t.panelWidth),register:Ue(n),linkExtractor:We(r),smsRelay:Ge(i)}}function He(e){let t=Number(e||320);return Number.isFinite(t)?Math.min(620,Math.max(280,Math.round(t))):320}function Ue(e){let t=F(e)?e:{};return{rawInput:String(t.rawInput||Oe.rawInput),email:String(t.email||Oe.email),inputMode:qe(t.inputMode),webmailUrl:String(t.webmailUrl||Oe.webmailUrl),otpRequestedAt:Number(t.otpRequestedAt||Oe.otpRequestedAt),updatedAt:Number(t.updatedAt||Oe.updatedAt)}}function We(e){let t=F(e)?e:{};return{checkoutOptions:ve(t.checkoutOptions||ke.checkoutOptions),updatedAt:Number(t.updatedAt||ke.updatedAt)}}function Ge(e){let t=F(e)?e:{},n=Array.isArray(t.history)?t.history.map(Ke).filter(e=>!!e):Ae.history;return{rawInput:String(t.rawInput||Ae.rawInput),history:n,updatedAt:Number(t.updatedAt||Ae.updatedAt)}}function Ke(e){if(!F(e))return null;let t=String(e.phone||``).trim(),n=String(e.code||``).trim();if(!t||!n)return null;let r=Number(e.receivedAt||0)||Date.now();return{id:String(e.id||`${t}-${n}-${r}`),phone:t,code:n,message:String(e.message||``).trim(),receivedAt:r}}function qe(e){return e===`email`||e===`invalid`?e:`empty`}function F(e){return!!(e&&typeof e==`object`)}var Je=`https://duckduckgo.com/email/settings/autofill`,Ye=`opx.duckAutofill.state`,Xe=/\b[A-Z0-9._%+-]+@duck\.com\b/gi,Ze=9e4,Qe=600,$e=!1,et=!1,tt=!1,nt=new Set;function rt(e){let t=new Set,n=[];for(let r of e.matchAll(Xe)){let e=r[0].toLowerCase();t.has(e)||(t.add(e),n.push(e))}return n}function it(e,t){let n=new Set(e.map(e=>e.toLowerCase()));return t.map(e=>e.toLowerCase()).find(e=>!n.has(e))||``}function at(e,t){return it(e,t)}async function ot(){return Ot((await t.storage.local.get(Ye))[Ye])}async function I(e){let n=Ot({...await ot(),...e,updatedAt:Date.now()});return await t.storage.local.set({[Ye]:n}),n}async function st(){let e=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`;if(await I({requestId:e,status:`pending`,email:``,message:`已打开 Duck 页面，正在等待生成私密邮箱`,startedAt:Date.now()}),Et())return lt(),Nt(`正在当前 Duck 页面生成/读取私密邮箱`);let n;try{n=await t.runtime.sendMessage({type:`opx:open-duck-autofill`,url:Je})}catch(t){return await I({requestId:e,status:`error`,message:`无法打开 Duck 页面：${Ft(t)}`}),Pt(`无法打开 Duck 页面：${Ft(t)}`)}if(!At(n)||!n.ok){let t=At(n)?n.message:`打开 Duck 页面失败`;return await I({requestId:e,status:`error`,message:t}),Pt(t)}return Nt(`已打开 Duck 生成页，请等待插件自动生成邮箱`)}function ct(){if(Et()){if(et){ut();return}et=!0,bt(),t.storage.onChanged.addListener((e,t)=>{t===`local`&&e[Ye]&&ut()}),lt()}}async function lt(){await St(),await ut()}async function ut(){if($e)return;let e=await ot();if(!(e.status!==`pending`||!e.requestId)){$e=!0;try{await dt(e)}finally{$e=!1}}}async function dt(e){let t=mt();nt=new Set(t.map(e=>e.toLowerCase())),tt=!1,await I({requestId:e.requestId,status:`pending`,message:`Duck 页面已打开，正在寻找生成按钮`});let n=await _t(),r=!!n;t=gt(t,n||mt()),nt=new Set(t.map(e=>e.toLowerCase())),tt=!0,await I({requestId:e.requestId,status:`pending`,message:r?`已点击 Duck 生成按钮，正在读取新邮箱`:`没有自动找到生成按钮，请在 Duck 页面手动点击生成，插件会继续监听`});let i=await pt(t,r?12e3:Ze);if(!i){let n=at(t,mt());if(n){await ft(e.requestId,n);return}tt=!1,await I({requestId:e.requestId,status:`error`,message:`没有读取到新的 Duck 私密邮箱，请在 Duck 页面手动生成后复制`});return}await ft(e.requestId,i)}async function ft(e,t){let n=t.toLowerCase();if(!n||nt.has(n))return;let r=fe(n);if(!r.ok){await I({requestId:e,status:`error`,message:r.message});return}await Ie({rawInput:n,email:n,inputMode:r.mode}),nt.add(n),tt=!1,await I({requestId:e,status:`done`,email:n,message:`已生成并保存 Duck 邮箱：${n}`})}async function pt(e,t){let n=Date.now()+t;for(;Date.now()<=n;){let t=it(e,mt());if(t)return t;await It(Qe)}return``}function mt(){return rt(ht())}function ht(){return[document.body?.innerText||``,...wt(`input, textarea`).map(e=>e.value||e.placeholder||``),...wt(`[aria-label], [title], [data-testid], [data-test-id]`).map(e=>`${e.getAttribute(`aria-label`)||``} ${e.getAttribute(`title`)||``}`)].join(`
`)}function gt(e,t){let n=new Set,r=[];for(let i of[...e,...t]){let e=String(i||``).trim().toLowerCase();!e||n.has(e)||(n.add(e),r.push(e))}return r}async function _t(){let e=Date.now()+15e3;for(;Date.now()<=e;){let e=vt();if(e)return e;await It(350)}return null}function vt(){let e=wt(`button, [role="button"], a, input[type="button"], input[type="submit"], [data-testid], [data-test-id]`).filter(Dt).map(e=>({element:e,score:yt(e)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score)[0]?.element;if(!e)return null;let t=mt();return e.scrollIntoView({block:`center`,inline:`center`}),Ct(e),t}function yt(e){let t=Mt([e.innerText,e.textContent,e.getAttribute(`aria-label`),e.getAttribute(`title`),e.getAttribute(`data-testid`),e.getAttribute(`data-test-id`),e.className,e instanceof HTMLInputElement?e.value:``].join(` `));if(!t||t.includes(`copy`)||t.includes(`复制`))return 0;let n=0;return t.includes(`generate private duck address`)&&(n+=100),(t.includes(`create private duck address`)||t.includes(`create new duck address`))&&(n+=90),t.includes(`generate private address`)&&(n+=80),t.includes(`private duck address`)&&(n+=50),t.includes(`generate`)&&(n+=35),(t.includes(`create`)||t.includes(`new duck`))&&(n+=30),(t.includes(`new address`)||t.includes(`private address`))&&(n+=25),(t.includes(`生成`)||t.includes(`新建`))&&(n+=35),n}function bt(){window.addEventListener(`message`,e=>{e.source!==window||!Tt(e.data)||xt(e.data.emails)})}async function xt(e){if(!tt||!e.length)return;let t=await ot();if(t.status!==`pending`||!t.requestId)return;let n=at(Array.from(nt),e);n&&await ft(t.requestId,n)}async function St(){try{await t.runtime.sendMessage({type:`opx:install-duck-autofill-bridge`})}catch(e){console.debug(`[OPX] Duck bridge install skipped`,e)}}function Ct(e){for(let t of[`pointerdown`,`mousedown`,`pointerup`,`mouseup`,`click`]){let n=t.startsWith(`pointer`)?PointerEvent:MouseEvent;e.dispatchEvent(new n(t,{bubbles:!0,cancelable:!0,composed:!0,button:0,buttons:+!!t.endsWith(`down`),pointerId:1,pointerType:`mouse`}))}e.click()}function wt(e){let t=[],n=new Set;return r(document),t;function r(i){n.has(i)||(n.add(i),i.querySelectorAll(e).forEach(e=>t.push(e)),i.querySelectorAll(`*`).forEach(e=>{e.shadowRoot&&r(e.shadowRoot)}))}}function Tt(e){return!!(e&&typeof e==`object`&&e.type===`opx:duck-email-candidate`&&Array.isArray(e.emails))}function Et(){return location.hostname===`duckduckgo.com`&&location.pathname.startsWith(`/email/settings/autofill`)}function Dt(e){let t=window.getComputedStyle(e),n=e.getBoundingClientRect();return t.display!==`none`&&t.visibility!==`hidden`&&n.width>0&&n.height>0}function Ot(e){let t=jt(e)?e:{},n=kt(t.status);return{requestId:String(t.requestId||``),status:n,email:String(t.email||``),message:String(t.message||``),startedAt:Number(t.startedAt||0),updatedAt:Number(t.updatedAt||0)}}function kt(e){return e===`pending`||e===`done`||e===`error`?e:`idle`}function At(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function jt(e){return!!(e&&typeof e==`object`)}function Mt(e){return String(e||``).replace(/\s+/g,` `).trim().toLowerCase()}function Nt(e){return{ok:!0,message:e}}function Pt(e){return{ok:!1,message:e}}function Ft(e){return e instanceof Error?e.message:String(e)}function It(e){return new Promise(t=>window.setTimeout(t,e))}var Lt=!1;function Rt(){return{getPageState:zt,loadState:Fe,loadDuckAutofillState:ot,saveInput:async(e,t)=>{let n=fe(e);return Ie({rawInput:e,email:n.email,inputMode:n.mode,...t===void 0?{}:{webmailUrl:t}})},generateDuckEmail:st,fetchWebmailOtp:async e=>{let n=e.trim();if(!n)return{ok:!1,message:`请先粘贴已登录状态的网页邮箱地址`};let r=await Fe();if(!r.otpRequestedAt)return{ok:!1,message:`请先点击“填入邮箱并继续”，插件需要用发送验证码的时间过滤旧邮件`};await Ie({webmailUrl:n});let i=Vt(r.email),a=await t.runtime.sendMessage({type:`opx:fetch-webmail-otp`,url:n,sinceMs:r.otpRequestedAt,...i?{expectedRecipient:i}:{}});return Ht(a)?a:{ok:!1,message:`网页邮箱验证码读取返回结果无效`}},fillEmailFromInput:async()=>{let e=fe((await Fe()).rawInput);return e.ok?i()?(await Ie({email:e.email,inputMode:e.mode,otpRequestedAt:Date.now()}),a(e.email)):Bt(`当前页面不是 ChatGPT 登录页`):Bt(e.message)},fillOtp:async e=>m()?h(e):Bt(`当前页面不是邮箱验证码页`),fillProfileAndCreate:async()=>E()?D():Bt(`当前页面不是资料填写页`),autoRunForCurrentPage:async()=>{!E()||Lt||(Lt=!0,await Ut(),await D())}}}function zt(){return i()?{kind:`login`,label:`ChatGPT 登录页`,canFillEmail:!0,canFillOtp:!1,canFillProfile:!1}:m()?{kind:`email-verification`,label:`邮箱验证码页`,canFillEmail:!1,canFillOtp:!0,canFillProfile:!1}:E()?{kind:`about-you`,label:`资料填写页`,canFillEmail:!1,canFillOtp:!1,canFillProfile:!0}:Et()?{kind:`duck-autofill`,label:`Duck 生成页`,canFillEmail:!1,canFillOtp:!1,canFillProfile:!1}:{kind:`unknown`,label:`未识别页面`,canFillEmail:!1,canFillOtp:!1,canFillProfile:!1}}function Bt(e){return{ok:!1,message:e}}function Vt(e){let t=String(e||``).trim().toLowerCase();return t.endsWith(`@duck.com`)?t:``}function Ht(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function Ut(){return new Promise(e=>window.setTimeout(e,800))}var Wt=`opx.extension.settings`,L={payOpenAiEnabled:!0,payPalSignupEnabled:!0,countryCode:`US`,city:``,lastAddress:null,updatedAt:0},Gt={addressAutofill:L,updatedAt:0},Kt=new Set([`RANDOM`,`US`,`CA`,`AU`,`JP`,`TW`,`KR`,`HK`,`GB`,`DE`,`SG`,`FR`,`IT`,`ES`,`NL`,`MY`,`RU`,`CN`,`TH`,`PH`,`AR`,`TR`,`VN`]);async function qt(){return Jt((await t.storage.local.get(Wt))[Wt])}async function R(e){let n=await qt(),r=Yt({...n.addressAutofill,...e,updatedAt:Date.now()}),i=Jt({...n,addressAutofill:r,updatedAt:Date.now()});return await t.storage.local.set({[Wt]:i}),i.addressAutofill}async function z(){return(await qt()).addressAutofill}function Jt(e){let t=en(e)?e:{};return{addressAutofill:Yt(t.addressAutofill),updatedAt:Number(t.updatedAt||Gt.updatedAt)}}function Yt(e){let t=en(e)?e:{};return{payOpenAiEnabled:t.payOpenAiEnabled===void 0?L.payOpenAiEnabled:!!t.payOpenAiEnabled,payPalSignupEnabled:t.payPalSignupEnabled===void 0?L.payPalSignupEnabled:!!t.payPalSignupEnabled,countryCode:tn(t.countryCode||t.country),city:String(t.city||t.region||L.city),lastAddress:Xt(t.lastAddress),updatedAt:Number(t.updatedAt||L.updatedAt)}}function Xt(e){if(!en(e))return null;let t=String(e.line1||``).trim(),n=String(e.city||``).trim(),r=String(e.countryCode||e.country||`US`).trim().toUpperCase(),i=String(e.state||``).trim(),a=r===`US`?i.toUpperCase():i,o=String(e.postalCode||``).trim();return!t||!n||!a||!o?null:{id:String(e.id||`${Date.now()}`),fullName:String(e.fullName||``).trim(),line1:t,line2:String(e.line2||``).trim(),city:n,state:a,stateFull:String(e.stateFull||``).trim(),postalCode:o,countryCode:r,countryLabel:String(e.countryLabel||``).trim(),countryPath:String(e.countryPath||``).trim(),phone:String(e.phone||``).trim(),identity:Zt(e.identity),employment:Qt(e.employment),creditCard:$t(e.creditCard),source:e.source===`fallback`?`fallback`:`meiguodizhi`,fetchedAt:Number(e.fetchedAt||0)}}function Zt(e){let t=en(e)?e:{};return{gender:String(t.gender||``).trim(),title:String(t.title||``).trim(),birthday:String(t.birthday||``).trim(),username:String(t.username||``).trim(),password:String(t.password||``).trim(),temporaryMail:String(t.temporaryMail||``).trim(),system:String(t.system||``).trim(),userAgent:String(t.userAgent||``).trim(),website:String(t.website||``).trim(),securityQuestion:String(t.securityQuestion||``).trim(),securityAnswer:String(t.securityAnswer||``).trim()}}function Qt(e){let t=en(e)?e:{};return{educationalBackground:String(t.educationalBackground||``).trim(),occupation:String(t.occupation||``).trim(),employmentStatus:String(t.employmentStatus||``).trim(),monthlySalary:String(t.monthlySalary||``).trim(),companySize:String(t.companySize||``).trim(),companyName:String(t.companyName||``).trim()}}function $t(e){let t=en(e)?e:{},n=String(t.number||``).replace(/\D/g,``),r=String(t.last4||n.slice(-4)||``).replace(/\D/g,``).slice(-4);return{type:String(t.type||``).trim(),number:n,cvv:String(t.cvv||``).trim(),expires:String(t.expires||``).trim(),last4:r,maskedNumber:String(t.maskedNumber||(r?`**** **** **** ${r}`:``)).trim()}}function en(e){return!!(e&&typeof e==`object`)}function tn(e){let t=String(e||L.countryCode).trim().toUpperCase();return Kt.has(t)?t:L.countryCode}var nn=[{code:`US`,label:`美国`,path:`/`},{code:`CA`,label:`加拿大`,path:`/ca-address`},{code:`AU`,label:`澳大利亚`,path:`/au-address`},{code:`JP`,label:`日本`,path:`/jp-address`},{code:`TW`,label:`台湾`,path:`/tw-address`},{code:`KR`,label:`韩国`,path:`/kr-address`},{code:`HK`,label:`香港`,path:`/hk-address`},{code:`GB`,label:`英国`,path:`/uk-address`},{code:`DE`,label:`德国`,path:`/de-address`},{code:`SG`,label:`新加坡`,path:`/sg-address`},{code:`FR`,label:`法国`,path:`/fr-address`},{code:`IT`,label:`意大利`,path:`/it-address`},{code:`ES`,label:`西班牙`,path:`/es-address`},{code:`NL`,label:`荷兰`,path:`/nl-address`},{code:`MY`,label:`马来西亚`,path:`/my-address`},{code:`RU`,label:`俄罗斯`,path:`/ru-address`},{code:`CN`,label:`中国`,path:`/cn-address`},{code:`TH`,label:`泰国`,path:`/th-address`},{code:`PH`,label:`菲律宾`,path:`/ph-address`},{code:`AR`,label:`阿根廷`,path:`/ar-address`},{code:`TR`,label:`土耳其`,path:`/tr-address`},{code:`VN`,label:`越南`,path:`/vn-address`}],rn=8,an=4,on=new Set([`data`,`message`,`msg`,`content`,`text`,`body`,`sms`,`otp`,`code`,`verifycode`,`verificationcode`,`captcha`,`result`,`value`]),sn=new Set([`status`,`statuscode`,`httpstatus`,`ret`,`errno`,`errorcode`]),cn=/^(no\s*message|no\s*sms|empty|none|null|暂无|没有|未收到)$/i,ln=/^(ok|success|successful|true|请求成功|成功)$/i;function un(e){let t=[],n=[],r=new Set;return e.split(/\r?\n/).map(e=>e.trim()).filter(Boolean).forEach((e,i)=>{let a=e.indexOf(`----`);if(a<0){n.push(`第 ${i+1} 行缺少 ---- 分隔符`);return}let o=e.slice(0,a).trim(),s=e.slice(a+4).trim();if(!o||!s){n.push(`第 ${i+1} 行号码或 API 链接为空`);return}if(!En(s)){n.push(`第 ${i+1} 行 API 链接不是 http/https 地址`);return}let c=`${o}\n${s}`;r.has(c)||(r.add(c),t.push({id:Dn(o,s),phone:o,url:s}))}),{targets:t,errors:n}}function dn(e){let t=e.trim();if(!t||cn.test(t))return``;let n=[],r=RegExp(`(^|\\D)(\\d{${an},${rn}})(?!\\d)`,`g`);for(let e of t.matchAll(r)){let r=e[2],i=(e.index||0)+e[1].length,a=gn(r,t.slice(Math.max(0,i-80),Math.min(t.length,i+r.length+80)));a>0&&n.push({code:r,score:a})}return n.sort((e,t)=>t.score-e.score),n[0]?.code||``}function fn(e){let t=pn(e),n=t.map(e=>({...e,code:dn(e.text)})).filter(e=>e.text&&!vn(e.text)&&!yn(e.text)).sort((e,t)=>mn(t)-mn(e))[0];return n?.code?{code:n.code,message:n.text}:{code:``,message:t.map(e=>e.text).find(e=>e&&!vn(e)&&!yn(e))||``}}function pn(e){let t=[],n=new WeakSet;return r(e,``,0),t;function r(e,t,o){if(!(e==null||o>6)){if(typeof e==`string`){i(e,t,o),a(e,t,o);return}if(typeof e==`number`){(Cn(t)||wn(t,e))&&i(String(e),t,o);return}if(typeof e==`object`&&!n.has(e)){if(n.add(e),Array.isArray(e)){e.forEach((e,n)=>r(e,t||String(n),o+1));return}for(let[t,n]of Object.entries(e))Sn(t)||r(n,t,o+1)}}}function i(e,n,r){let i=e.trim();!i||i.length>600||Sn(n)||t.push({text:i,key:n,depth:r,fromPreferredField:xn(n)})}function a(e,t,n){let i=e.trim();if(!(!i||!/^[{[]/.test(i)))try{r(JSON.parse(i),t,n+1)}catch{}}}function mn(e){let t=0;return e.code&&(t+=100),e.fromPreferredField&&(t+=30),hn(e.text)&&(t+=20),Cn(e.key)&&(t+=10),bn(e.text)&&(t-=8),t-=e.depth,t}function hn(e){return/code|验证码|驗證碼|verify|verification|security|otp|paypal|openai|chatgpt/i.test(e)}function gn(e,t){let n=0;return e.length===6?n+=80:e.length>=an&&e.length<=rn&&(n+=35),hn(t)&&(n+=25),/captcha|passcode|pin|校验|验证|驗證/i.test(t)&&(n+=15),_n(e)&&(n-=90),/order|invoice|receipt|total|amount|账单|订单|发票/i.test(t)&&(n-=20),n}function _n(e){if(!/^20\d{6}$/.test(e))return!1;let t=Number(e.slice(4,6)),n=Number(e.slice(6,8));return t>=1&&t<=12&&n>=1&&n<=31}function vn(e){return cn.test(e.trim())}function yn(e){return ln.test(e.trim())}function bn(e){return/^[{[]/.test(e.trim())}function xn(e){return on.has(Tn(e))}function Sn(e){return sn.has(Tn(e))}function Cn(e){let t=Tn(e);return t===`otp`||t===`smscode`||t===`verifycode`||t===`verificationcode`||t===`captcha`}function wn(e,t){return Tn(e)!==`code`||!Number.isInteger(t)?!1:String(Math.abs(t)).length>=6&&String(Math.abs(t)).length<=rn}function Tn(e){return e.toLowerCase().replace(/[^a-z0-9]/g,``)}function En(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}function Dn(e,t){return`${e}|${t}`}function On(e,t){let n=un(e).targets[0]?.phone.trim();return kn(n)||t}function kn(e){let t=String(e||``).trim();if(!t)return``;let n=t.replace(/\D+/g,``);return n.length===11&&n.startsWith(`1`)?n.slice(1):n||t}var An=`[OPX Pay Autofill]`,jn=[`[data-testid="paypal-accordion-item"]`,`#payment-method-accordion-item-title-paypal`,`button[data-testid="paypal-accordion-item-button"]`,`button[aria-label*="PayPal"]`,`button[aria-label*="paypal" i]`],Mn=`opx-pay-checkout-warning`,Nn=!1,Pn=!1,Fn=null,In=null,Ln=``;function Rn(){Nn||location.hostname!==`pay.openai.com`||(Nn=!0,lr(),cr(),ur(800))}async function zn(){if(!Pn){Pn=!0;try{let e=await z();if(!e.payOpenAiEnabled){console.info(`${An} disabled`);return}let t=await Jn(e);if(!t){console.info(`${An} no address available`);return}let n=await Bn(t);console.info(`${An} ${n.message}`,{city:t.city,state:t.state,postalCode:t.postalCode,country:t.countryCode,source:t.source})}catch(e){console.warn(`${An} failed`,e)}finally{Pn=!1}}}async function Bn(e){if(location.hostname!==`pay.openai.com`)return{ok:!1,filled:0,message:`当前不是 pay.openai.com 页面`};let t=Vn();if(Kn(t),t.hasTodayDue&&!t.isZero)return{ok:!1,filled:0,message:`检测到今日应付金额不是 0（${t.rawAmount||(t.amount===null?`未知金额`:String(t.amount))}），当前 checkout session 没有免费试用资格`};Zn(),await hr(450);let n=await Xn(e);return{ok:n>0,filled:n,message:n>0?`已填写 OpenAI 支付页 ${n} 项`:`未找到可填写的 OpenAI 支付字段`}}function Vn(){return Gn()||Hn(Array.from(document.querySelectorAll(`div, span, p, strong, b`)).filter(V).map(e=>H(e.innerText||e.textContent)).filter(Boolean))}function Hn(e){let t=/今日应付金额|今日应付|今天应付|amount\s*due\s*today|due\s*today|today'?s\s*total|total\s*due\s*today/i;for(let n of e){if(!t.test(n))continue;let e=Un(Wn(n)||n);return e?{hasTodayDue:!0,amount:e.amount,isZero:Math.abs(e.amount)<.005,rawAmount:e.raw,labelText:n.slice(0,160)}:{hasTodayDue:!0,amount:null,isZero:!1,rawAmount:``,labelText:n.slice(0,160)}}return qn()}function Un(e){let t=H(e).match(/(?:[$€£¥]\s*)?([+-]?\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,2})|[+-]?\d+(?:[.,]\d{1,2})?)(?:\s*[$€£¥])?/);if(!t)return null;let n=String(t[1]||``).trim(),r=n.lastIndexOf(`,`),i=n.lastIndexOf(`.`);if(r>-1&&i>-1){let e=r>i?`,`:`.`,t=e===`,`?`.`:`,`;n=n.replace(RegExp(`\\${t}`,`g`),``).replace(e,`.`)}else r>-1&&(n=n.replace(`,`,`.`));let a=Number(n.replace(/[^\d.+-]/g,``));return Number.isFinite(a)?{amount:a,raw:t[0]}:null}function Wn(e){let t=H(e),n=t.match(/(?:今日应付金额|今日应付|今天应付|amount\s*due\s*today|due\s*today|today'?s\s*total|total\s*due\s*today)/i);return n?t.slice((n.index||0)+n[0].length).trim():``}function Gn(){let e=[`#OrderDetails-TotalAmount .CurrencyAmount`,`#OrderDetails-TotalAmount`,`#ProductSummary-totalAmount .CurrencyAmount`,`#ProductSummary-totalAmount`],t=[],n=new Set;for(let r of e){let e=document.querySelector(r);if(!e||n.has(e)||!V(e))continue;n.add(e);let i=H(e.innerText||e.textContent),a=Un(i);a&&t.push({amount:a.amount,rawAmount:i})}if(!t.length)return null;let r=t.find(e=>Math.abs(e.amount)>=.005)||t[0];return{hasTodayDue:!0,amount:r.amount,isZero:t.every(e=>Math.abs(e.amount)<.005),rawAmount:r.rawAmount,labelText:`hosted checkout total amount`}}function Kn(e){let t=document.getElementById(Mn);if(!e.hasTodayDue||e.isZero){t?.remove();return}let n=e.rawAmount||(e.amount===null?`未知金额`:String(e.amount)),r=t||document.createElement(`div`);r.id=Mn,r.textContent=`OPX：今日应付金额不是 0（${n}）。这通常表示当前账号或 checkout 转换链路没有免费试用资格。`,r.style.cssText=[`position:fixed`,`left:50%`,`top:14px`,`transform:translateX(-50%)`,`z-index:2147483647`,`max-width:min(720px,calc(100vw - 32px))`,`padding:10px 14px`,`border:1px solid rgba(248,113,113,.65)`,`border-radius:8px`,`background:#111827`,`color:#fecaca`,`font:13px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif`,`box-shadow:0 12px 32px rgba(0,0,0,.32)`].join(`;`),t||document.documentElement.append(r)}function qn(){return{hasTodayDue:!1,amount:null,isZero:!1,rawAmount:``,labelText:``}}async function Jn(e){let t=`${e.countryCode}|${e.city}`;return In&&Ln===t?In:(In=await Yn(e),Ln=t,In)}async function Yn(e){let n=await t.runtime.sendMessage({type:`opx:fetch-random-address`,countryCode:e.countryCode,city:e.city});return!gr(n)||!n.ok||!n.address?(console.warn(`${An} address fetch failed`,n),null):(await R({lastAddress:n.address}),n.address)}async function Xn(e){let t=0,n=On((await ze()).rawInput,e.phone),r=n!==e.phone;return t+=B(`#billingName`,e.fullName,!0),t+=$n(`#billingCountry`,e.countryCode,[e.countryLabel,e.countryCode]),document.querySelector(`#billingCountry`)&&await hr(550),t+=B(`#billingAddressLine1`,e.line1,!0),t+=B(`#billingAddressLine2`,e.line2,!0),t+=B(`#billingLocality`,e.city,!0),t+=tr(`#billingAdministrativeArea`,e.state,[e.stateFull,e.state]),t+=B(`#billingPostalCode`,e.postalCode,!0),t+=B(`#phoneNumber`,n,r),t+=Qn(`billing address-line1`,e.line1),t+=Qn(`billing address-line2`,e.line2),t+=Qn(`billing address-level2`,e.city),t+=Qn(`billing postal-code`,e.postalCode),t+=nr(`billing address-level1`,e.state,[e.stateFull,e.state]),t+=er(`billing country`,e.countryCode,[e.countryLabel,e.countryCode]),t+=ar(),t}function Zn(){if(document.querySelector(`#payment-method-accordion-item-title-paypal`)?.checked)return!0;for(let e of jn){let t=document.querySelector(e);if(!(!t||!V(t)))return sr(t),!0}let e=Array.from(document.querySelectorAll(`button, label, [role="button"], [role="radio"], [data-testid], div`)).filter(V).find(e=>H(e.innerText||e.textContent).includes(`paypal`));return e?(sr(e),!0):!1}function B(e,t,n){if(!t)return 0;let r=document.querySelector(e);return!fr(r)||!V(r)||dr(r)||!n&&r.value.trim()||r.value===t?0:(ir(r,t),1)}function Qn(e,t){let n=`input[autocomplete="${mr(e)}"], textarea[autocomplete="${mr(e)}"]`,r=document.querySelector(n);return!fr(r)||!V(r)||r.value===t||dr(r)?0:(ir(r,t),1)}function $n(e,t,n){let r=document.querySelector(e);return!pr(r)||!V(r)?0:rr(r,t,n)}function er(e,t,n){let r=document.querySelector(`select[autocomplete="${mr(e)}"]`);return!pr(r)||!V(r)?0:rr(r,t,n)}function tr(e,t,n){let r=document.querySelector(e);return pr(r)?V(r)?rr(r,t,n):0:fr(r)?B(e,t,!0):0}function nr(e,t,n){let r=document.querySelector(`select[autocomplete="${mr(e)}"]`);return pr(r)?V(r)?rr(r,t,n):0:Qn(e,t||n[0]||``)}function rr(e,t,n){let r=Array.from(e.options).filter(e=>!e.disabled&&e.value),i=H(t),a=n.map(e=>H(e)).filter(Boolean),o=r.find(e=>H(e.value)===i)||r.find(e=>a.some(t=>H(`${e.text} ${e.value}`).includes(t)));return!o||e.value===o.value?0:(e.value=o.value,or(e),1)}function ir(e,t){let n=e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,r=Object.getOwnPropertyDescriptor(n,`value`);r?.set?r.set.call(e,t):e.value=t,or(e)}function ar(){let e=0,t=Array.from(document.querySelectorAll(`input[type="checkbox"]`)).filter(V).filter(e=>!e.checked).filter(e=>{let t=H([e.id,e.name,e.getAttribute(`aria-label`),e.closest(`label`)?.textContent,e.parentElement?.textContent].join(` `));return t.includes(`terms`)||t.includes(`consent`)||t.includes(`使用条款`)||t.includes(`隐私政策`)||t.includes(`取消`)||e.id===`termsOfServiceConsentCheckbox`});for(let n of t)n.click(),e+=1;return e}function or(e){e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})),e.dispatchEvent(new Event(`blur`,{bubbles:!0}))}function sr(e){e.scrollIntoView({block:`center`,inline:`center`});for(let t of[`pointerdown`,`mousedown`,`pointerup`,`mouseup`,`click`]){let n=t.startsWith(`pointer`)?PointerEvent:MouseEvent;e.dispatchEvent(new n(t,{bubbles:!0,cancelable:!0,composed:!0,button:0,buttons:+!!t.endsWith(`down`),pointerId:1,pointerType:`mouse`}))}e.click()}function cr(){new MutationObserver(()=>ur(250)).observe(document.documentElement,{childList:!0,subtree:!0})}function lr(){t.storage.onChanged.addListener((e,t)=>{t===`local`&&Object.keys(e).some(e=>e.includes(`settings`))&&(In=null,Ln=``,ur(100))})}function ur(e){Fn&&window.clearTimeout(Fn),Fn=window.setTimeout(()=>{Fn=null,zn()},e)}function V(e){let t=e;if(`disabled`in t&&t.disabled)return!1;let n=window.getComputedStyle(t),r=t.getBoundingClientRect();return n.visibility!==`hidden`&&n.display!==`none`&&r.width>0&&r.height>0}function dr(e){let t=H([e.getAttribute(`aria-label`),e.getAttribute(`placeholder`),e.getAttribute(`autocomplete`),e.getAttribute(`name`),e.getAttribute(`id`)].join(` `));return[`cc-number`,`card number`,`credit card`,`security code`,`cvc`,`cvv`,`expiry`,`expiration`].some(e=>t.includes(e))}function fr(e){return!!(e&&(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement))}function pr(e){return!!(e&&e instanceof HTMLSelectElement)}function H(e){return String(e||``).replace(/\s+/g,` `).trim().toLowerCase()}function mr(e){return typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e.replace(/"/g,`\\"`)}function hr(e){return new Promise(t=>window.setTimeout(t,e))}function gr(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}var _r=`[OPX PayPal Autofill]`,vr=`opx.paypal.autofill.address`,yr=`opx.paypal.autofill.pendingManual`,br=`opx.paypal.autofill.password`,xr=`data-opx-paypal-filled`,Sr=`opx-paypal-random-fill`,Cr=3,wr={AR:`Argentina`,AU:`Australia`,CA:`Canada`,CN:`China`,DE:`Germany`,ES:`Spain`,FR:`France`,GB:`United Kingdom`,HK:`Hong Kong`,IT:`Italy`,JP:`Japan`,KR:`South Korea`,MY:`Malaysia`,NL:`Netherlands`,PH:`Philippines`,RU:`Russia`,SG:`Singapore`,TH:`Thailand`,TR:`Turkey`,TW:`Taiwan`,US:`United States`,VN:`Vietnam`},Tr=!1,Er=!1,Dr=null,U=null,Or=null,kr=``,Ar=0,jr=``;function Mr(){Tr||!Gi()||(Tr=!0,wi(),Mi(),Ci(),Ri()?Fi(900):Ni(800))}async function Nr(e,t=!1,n=!0){if(!Gi())return{ok:!1,filled:0,message:`当前不是 PayPal 注册支付页`,countryChanged:!1};let r=qi();if(r===`verification`)return pi(),Ni(1e3),{ok:!0,filled:0,message:`检测到 PayPal 手机验证码页，请手动输入验证码；插件会继续监听下一页`,countryChanged:!1};if(r===`review_consent`){pi();let e=Si();return e||Ni(1e3),{ok:!0,filled:e,message:e?`已点击 PayPal Agree and Continue`:`检测到 PayPal 确认页，正在等待 Agree and Continue 按钮`,countryChanged:!1}}let i=await z(),a=e||await Fr(i);if(!a)return{ok:!1,filled:0,message:`没有可用地址资料`,countryChanged:!1};Bi(a),t&&!n&&Pi(),t&&(ui(),pi());let o=await Ir(a,n);return di(a,o.countryChanged,n),t&&!n&&(jr=mi(a),o.countryChanged?(Li(),Fi(1600)):zi()),{ok:o.filled>0||o.countryChanged,filled:o.filled,countryChanged:o.countryChanged,message:o.countryChanged?`已选择 PayPal 国家：${a.countryCode}，等待页面重新加载`:o.filled>0?`已填写 PayPal ${o.filled} 项`:`未找到可填写的 PayPal 字段`}}async function Pr(){if(!Er&&!(jr&&kr===jr)){Er=!0;try{if(!(await z()).payPalSignupEnabled){console.info(`${_r} disabled`);return}let e=await Nr();console.info(`${_r} ${e.message}`),(!e.ok||fi())&&(Or?.disconnect(),Or=null)}catch(e){console.warn(`${_r} failed`,e)}finally{Er=!1}}}async function Fr(e){if(U&&Vi(U,e))return U;let n=Ii();if(n&&Vi(n,e))return U=n,U;let r=await t.runtime.sendMessage({type:`opx:fetch-random-address`,countryCode:e.countryCode,city:e.city});return!la(r)||!r.ok||!r.address?(console.warn(`${_r} address fetch failed`,r),null):(U=r.address,Bi(r.address),await R({lastAddress:r.address}),U)}async function Ir(e,t){let n=0,r=qi();if(Lr(e))return t&&Ni(1500),{filled:1,countryChanged:!0};let i=await Rr(e),a=await zr(e),o=Br(i),s=Ui(e.fullName),c=Hi(e.creditCard.expires);return console.info(`${_r} filling ${r}`,{email:sa(i),phone:oa(a),passwordLength:o.length,cardLast4:e.creditCard.last4||e.creditCard.number.slice(-4),country:e.countryCode,city:e.city,state:e.state,source:e.source}),n+=W(q.email,i,!0),n+=Ur(o),Wr(o),n+=W(q.phone,a,!0),n+=W(q.cardNumber,e.creditCard.number,!0),n+=W(q.expiry,c.short,!0),n+=W(q.csc,e.creditCard.cvv,!0),n+=W(q.fullName,e.fullName,!0),n+=W(q.firstName,s.first,!0),n+=W(q.lastName,s.last,!0),n+=W(q.address1,e.line1,!0),n+=W(q.address2,e.line2,!0),n+=W(q.city,e.city,!0),n+=Yr(q.state,e.state,[e.stateFull,e.state]),n+=W(q.postalCode,e.postalCode,!0),n+=Xr(e,s),n+=Yr(q.expiryMonth,c.month,[c.month]),n+=Yr(q.expiryYear,c.year4,[c.year4,c.year2]),{filled:n,countryChanged:!1}}function Lr(e){let t=ni(q.country);return!t||!G(t)?!1:vi(t,e.countryCode,[e.countryCode,wr[e.countryCode]||``,e.countryLabel])}async function Rr(e){let t=await Fe(),n=fe(t.rawInput);return n.ok&&aa(n.email)?n.email:aa(t.email)?t.email:aa(e.identity.temporaryMail)?e.identity.temporaryMail:Wi(e)}async function zr(e){return On((await ze()).rawInput,e.phone)}function Br(e){let t=`${br}:${e.toLowerCase()||`default`}`;try{let e=sessionStorage.getItem(t)||``;if(Kr(e))return e;let n=Gr();return sessionStorage.setItem(t,n),n}catch{return Gr()}}function W(e,t,n){if(!t)return 0;let r=ti(e);return!r||!G(r)?0:Vr(r,t,n)}function Vr(e,t,n){if(!t||!G(e))return 0;let r=e.value.trim();return Hr(r,t,e.getAttribute(xr)===`1`,n)?!n&&r?0:(yi(e,t),e.setAttribute(xr,`1`),1):(e.setAttribute(xr,`1`),0)}function Hr(e,t,n,r){return!(!t||hi(e.trim(),t.trim())||n&&!r||e.trim()&&!r)}function Ur(e){if(!e)return 0;let t=document.querySelector(`input#password`)||ti(q.password);return!t||!G(t)||hi(t.value.trim(),e)?0:(yi(t,e),1)}function Wr(e){let t=ki();if(!t)return;Ur(e);let n=`opx-paypal-password-note`,r=`随机密码：${e}`,i=document.getElementById(n);i||(i=document.createElement(`div`),i.id=n,Object.assign(i.style,{color:`#93e4bd`,fontSize:`12px`,lineHeight:`18px`,margin:`4px 0 10px`,padding:`6px 10px`,border:`1px solid rgba(47, 209, 124, 0.36)`,borderRadius:`6px`,background:`rgba(15, 23, 42, 0.82)`,display:`block`}));let a=t.parentElement;a&&(a.insertBefore(i,t),i.textContent=r)}function Gr(e=Jr){let t=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`,n=`0123456789`,r=`${t}${n}`,i=[qr(t,e),qr(n,e)];for(;i.length<12;)i.push(qr(r,e));return i.join(``)}function Kr(e){return/^[A-Za-z0-9]{12}$/.test(e)&&/[A-Za-z]/.test(e)&&/\d/.test(e)}function qr(e,t){return e[Math.min(e.length-1,Math.floor(Math.max(0,t())*e.length))]||e[0]}function Jr(){let e=globalThis.crypto;if(e?.getRandomValues){let t=new Uint32Array(1);return e.getRandomValues(t),t[0]/4294967296}return Math.random()}function Yr(e,t,n){if(!t&&!n.some(Boolean))return 0;let r=ni(e);return r&&G(r)?+!!vi(r,t,n):W(e,t||n.find(Boolean)||``,!0)}function Xr(e,t){let n=$r();if(!n)return 0;let r=Array.from(n.querySelectorAll(`input, textarea, select`)).filter(e=>(ra(e)||ia(e))&&G(e)&&!ta(e)&&!na(e)),i=0;return i+=Zr(n,[`first name`,`given name`],t.first,r[0]),i+=Zr(n,[`last name`,`family name`,`surname`],t.last,r[1]),i+=Zr(n,[`street address`,`address line 1`,`address 1`],e.line1,r[2]),i+=Zr(n,[`apt`,`ste`,`bldg`,`address line 2`,`address 2`],e.line2,r[3]),i+=Zr(n,[`city`,`locality`],e.city,r[4]),i+=Qr(n,[`state`,`province`,`region`],e.state,[e.stateFull,e.state],r[5]),i+=Zr(n,[`zip`,`postal code`,`postcode`],e.postalCode,r[6]),i}function Zr(e,t,n,r){let i=r&&ra(r)?r:null,a=ei(e,t,ra)||i;return a?Vr(a,n,!0):0}function Qr(e,t,n,r,i){let a=i&&ia(i)?i:null,o=ei(e,t,ia)||a;if(o)return+!!vi(o,n,r);let s=i&&ra(i)?i:null,c=ei(e,t,ra)||s;return c?Vr(c,n||r.find(Boolean)||``,!0):0}function $r(){return Array.from(document.querySelectorAll(`fieldset, [role="group"], section, form > div`)).find(e=>{let t=K(e.textContent||``);return t.includes(`billing address`)&&(t.includes(`street address`)||t.includes(`address`))&&(t.includes(`first name`)||t.includes(`last name`))})||null}function ei(e,t,n){let r=t.map(K).filter(Boolean);return Array.from(e.querySelectorAll(`input, textarea, select`)).filter(n).map(e=>({control:e,score:oi(e,r)})).filter(e=>e.score>0&&G(e.control)&&!ta(e.control)).sort((e,t)=>t.score-e.score)[0]?.control||null}function ti(e){for(let t of e){let e=ri(t);if(ra(e))return e}return ai(e,ra)}function ni(e){for(let t of e){let e=ri(t);if(ia(e))return e}return ai(e,ia)}function ri(e){if(!ii(e))return null;try{return document.querySelector(e)}catch{return null}}function ii(e){let t=e.trim();return/^[.#[]/.test(t)||/^(input|select|textarea|button|label|form|fieldset|section|div)([#.[\s:]|$)/i.test(t)}function ai(e,t){let n=e.filter(e=>!e.includes(`[`)&&!e.includes(`#`)&&!e.includes(`.`)).map(K).filter(Boolean);return n.length&&Array.from(document.querySelectorAll(`input, textarea, select`)).filter(t).map(e=>({control:e,score:oi(e,n)})).filter(e=>e.score>0&&G(e.control)&&!ta(e.control)).sort((e,t)=>t.score-e.score)[0]?.control||null}function oi(e,t){if(!G(e)||ta(e))return 0;let n=K([e.id,e.name,`placeholder`in e?e.placeholder:``,`autocomplete`in e?e.autocomplete:``,e.getAttribute(`aria-label`),si(e),ci(e)].join(` `)),r=K([e.previousElementSibling?.textContent,e.nextElementSibling?.textContent,li(e)].join(` `)),i=K(e.parentElement?.textContent||``);return t.some(e=>n.includes(e))?30:t.some(e=>r.includes(e))?20:i.length<=120&&t.some(e=>i.includes(e))?5:0}function si(e){let t=[],n=e.getAttribute(`aria-labelledby`);if(n)for(let e of n.split(/\s+/)){let n=document.getElementById(e);n?.textContent&&t.push(n.textContent)}let r=e.id;if(r)for(let e of Array.from(document.querySelectorAll(`label[for="${_i(r)}"]`)))t.push(e.textContent||``);return t.join(` `)}function ci(e){return e.closest(`label`)?.textContent||``}function li(e){let t=e.closest(`div, label, section`)?.textContent||``;return t.length<=160?t:``}function ui(){for(let e of Array.from(document.querySelectorAll(`[${xr}]`)))e.removeAttribute(xr)}function di(e,t,n){let r=mi(e);kr!==r&&(kr=r,Ar=0),Ar+=1,n&&!t&&Ar<Cr&&Ni(1200)}function fi(){return!!(kr&&Ar>=Cr)}function pi(){kr=``,Ar=0,jr=``}function mi(e){return[location.origin,location.pathname,new URLSearchParams(location.search).get(`token`)||``,e.id].join(`|`)}function hi(e,t){return!e||!t?!1:e===t?!0:gi(e)===gi(t)}function gi(e){return e.toLowerCase().replace(/[^a-z0-9]/g,``)}function _i(e){return typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e.replace(/"/g,`\\"`)}function vi(e,t,n){let r=K(t),i=n.map(K).filter(Boolean),a=Array.from(e.options).filter(e=>!e.disabled&&e.value),o=a.find(e=>K(e.value)===r)||a.find(e=>i.some(t=>K(`${e.text} ${e.value}`).includes(t)));return!o||e.value===o.value?!1:(e.value=o.value,bi(e),!0)}function yi(e,t){e.focus();let n=e instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,r=Object.getOwnPropertyDescriptor(n,`value`);r?.set?r.set.call(e,t):e.value=t,bi(e)}function bi(e){e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0})),e.dispatchEvent(new Event(`blur`,{bubbles:!0}))}function xi(e){e.scrollIntoView({block:`center`,inline:`center`});for(let t of[`pointerdown`,`mousedown`,`pointerup`,`mouseup`,`click`]){let n=t.startsWith(`pointer`)?PointerEvent:MouseEvent;e.dispatchEvent(new n(t,{bubbles:!0,cancelable:!0,composed:!0,button:0,buttons:+!!t.endsWith(`down`),pointerId:1,pointerType:`mouse`}))}e.click()}function Si(){let e=Xi();return e?(console.info(`${_r} clicking PayPal review consent`,{url:location.href,buttonText:ea(e)}),xi(e),1):0}function Ci(){Or?.disconnect(),Or=new MutationObserver(()=>{wi(),!(jr&&kr===jr)&&(fi()||Ni(350))}),Or.observe(document.documentElement,{childList:!0,subtree:!0})}function wi(){if(!Gi()||document.getElementById(Sr))return;let e=Oi(),t=Di(),n=Ti();if(e?.parentElement){n.style.marginTop=`8px`,n.style.marginBottom=`12px`,e.parentElement.insertBefore(n,e.nextSibling);return}t?.parentElement&&t.parentElement.insertBefore(n,t)}function Ti(){let e=document.createElement(`div`);e.id=Sr,e.setAttribute(`data-opx-paypal-random-fill`,`1`),Object.assign(e.style,{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`8px`,margin:`10px 0 14px`,minHeight:`32px`});let t=document.createElement(`button`);t.type=`button`,t.textContent=`随机输入`,Object.assign(t.style,{appearance:`none`,border:`0`,borderRadius:`6px`,background:`#10b981`,color:`#ffffff`,cursor:`pointer`,fontSize:`13px`,fontWeight:`700`,lineHeight:`1`,minHeight:`32px`,padding:`0 14px`,whiteSpace:`nowrap`});let n=document.createElement(`span`);return Object.assign(n.style,{color:`#64748b`,fontSize:`12px`,lineHeight:`16px`,minWidth:`0`}),t.addEventListener(`click`,()=>{Ei(t,n)}),e.append(t,n),e}async function Ei(e,n){e.disabled=!0,e.textContent=`获取中...`,Object.assign(e.style,{cursor:`wait`,opacity:`0.72`}),n.textContent=`正在获取新资料`;try{let e=await z(),r=await t.runtime.sendMessage({type:`opx:fetch-random-address`,countryCode:e.countryCode,city:e.city});if(!la(r)||!r.ok||!r.address){n.textContent=r?.message||`获取失败`;return}U=r.address,Bi(r.address),await R({lastAddress:r.address});let i=await Nr(r.address,!0,!1);n.textContent=i.countryChanged?`已切换国家，刷新后继续填写`:i.ok?`已随机输入 ${i.filled} 项`:i.message}catch(e){n.textContent=`失败：${ca(e)}`}finally{e.disabled=!1,e.textContent=`随机输入`,Object.assign(e.style,{cursor:`pointer`,opacity:`1`})}}function Di(){let e=ti(q.cardNumber);return e?.closest(`div, label, section`)||e}function Oi(){let e=document.querySelector(`div.css-ltr-cssveg > form > section.css-ltr-4jicje:nth-of-type(1) > p.css-ltr-6pd54h.css-ltr-16jt5za-text_body`);return e&&G(e)?e:Array.from(document.querySelectorAll(`form section p, form p`)).filter(e=>G(e)).map(e=>({element:e,score:ji(e)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score)[0]?.element||null}function ki(){let e=document.querySelector(`section.css-ltr-h5yxuz:nth-of-type(3) > div.css-ltr-h5yxuz:nth-of-type(2) > div.css-ltr-1lvkl1r:nth-of-type(2) > p.css-ltr-abbmt5:nth-of-type(1)`);if(e&&G(e))return e;let t=document.querySelector(`input#password`)||ti(q.password),n=t?.closest(`section`)||document;return Array.from(n.querySelectorAll(`p`)).filter(e=>G(e)).map(e=>({element:e,score:Ai(e,t)})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score)[0]?.element||null}function Ai(e,t){let n=K(e.textContent||``);return!n||![`by creating an account`,`confirm you’re at least 18 years old`,`confirm you're at least 18 years old`,`agree to the`,`privacy statement`].some(e=>n.includes(K(e)))?0:t&&t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING?20:10}function ji(e){let t=K(e.textContent||``);return t&&[`we don’t share your financial details with the merchant`,`we don't share your financial details with the merchant`,`financial details`,`merchant`].some(e=>t.includes(K(e)))?10:0}function Mi(){t.storage.onChanged.addListener((e,t)=>{t===`local`&&Object.keys(e).some(e=>e.includes(`settings`))&&(U=null,pi(),Ni(100))})}function Ni(e){Pi(),Dr=window.setTimeout(()=>{Dr=null,Pr()},e)}function Pi(){Dr&&=(window.clearTimeout(Dr),null)}function Fi(e){window.setTimeout(()=>{let e=Ii();if(!e){zi();return}Nr(e,!0,!1)},e)}function Ii(){try{let e=sessionStorage.getItem(vr);return e?JSON.parse(e):null}catch{return null}}function Li(){try{sessionStorage.setItem(yr,`1`)}catch{}}function Ri(){try{let e=sessionStorage.getItem(yr)===`1`;return e&&sessionStorage.removeItem(yr),e}catch{return!1}}function zi(){try{sessionStorage.removeItem(yr)}catch{}}function Bi(e){try{sessionStorage.setItem(vr,JSON.stringify(e))}catch{}}function Vi(e,t){let n=t.countryCode===`RANDOM`||e.countryCode===t.countryCode,r=!t.city.trim()||K(e.city)===K(t.city);return n&&r}function Hi(e){let t=e.match(/\d+/g)||[],n=(t[0]||``).padStart(2,`0`).slice(0,2),r=t[1]||``,i=r.length===2?`20${r}`:r.slice(0,4),a=i.slice(-2);return{month:n,year2:a,year4:i,short:n&&a?`${n}/${a}`:e}}function Ui(e){let t=e.replace(/[^a-zA-Z]/g,``);if(t&&!e.includes(` `))return{first:t.slice(0,Math.max(1,Math.floor(t.length/2))),last:t.slice(Math.max(1,Math.floor(t.length/2)))||t};let n=e.split(/\s+/).map(e=>e.trim()).filter(Boolean);return{first:n[0]||t||`Alex`,last:n.slice(1).join(` `)||`Walker`}}function Wi(e){return`${(e.identity.username||e.fullName||`duckuser`).toLowerCase().replace(/[^a-z0-9]/g,``).slice(0,18)||`duckuser`}${(e.id+e.fetchedAt).replace(/\D/g,``).slice(-6)||String(Date.now()).slice(-6)}@duck.com`}function Gi(e=location.hostname,t=location.pathname){return e.endsWith(`paypal.com`)?/^\/(?:pay|checkoutweb\/signup|checkoutnow|webapps\/hermes)(?:[/?#]|$)/i.test(t):!1}function Ki(e,t,n={}){if(!String(e||``).toLowerCase().endsWith(`paypal.com`))return`outside_paypal`;let r=String(t||``).trim();return n.hasVerificationInputs?`verification`:/^\/webapps\/hermes(?:[/?#]|$)/i.test(r)?`review_consent`:n.hasGuestCheckoutFields||/^\/(?:checkoutweb\/signup|checkoutnow)(?:[/?#]|$)/i.test(r)?`guest_checkout`:n.hasLoginEmail||/^\/pay(?:[/?#]|$)/i.test(r)?`pay_login`:n.hasApprovalButton?`approval`:`unknown`}function qi(){return Ki(location.hostname,location.pathname,{hasVerificationInputs:Ji(),hasGuestCheckoutFields:Yi(),hasReviewConsentButton:!!Xi(),hasLoginEmail:!!(document.getElementById(`email`)||ti(q.email)),hasApprovalButton:!!Zi()})}function Ji(){return Array.from({length:6},(e,t)=>document.getElementById(`ci-ciBasic-${t}`)).filter(e=>!!(e instanceof HTMLElement&&G(e))).length>=6}function Yi(){return!!(document.getElementById(`cardNumber`)||document.getElementById(`billingLine1`)||ti(q.cardNumber))}function Xi(){let e=document.getElementById(`consentButton`)||document.querySelector(`button[data-testid="consentButton"]`);return $i(e)?e:Qi([/agree\s*(?:and)?\s*continue/i,/accept|authorize|continue|pay\s*now/i,/同意|继续|授權|授权|確認|确认/i])}function Zi(){return Qi([/agree\s*(?:and)?\s*continue/i,/accept|authorize|continue|pay\s*now/i,/同意|继续|授權|授权|確認|确认/i])}function Qi(e){return Array.from(document.querySelectorAll(`button, a, [role="button"], input[type="button"], input[type="submit"]`)).find(t=>{if(!$i(t))return!1;let n=ea(t);return e.some(e=>e.test(n))})||null}function $i(e){return!!(e instanceof HTMLElement&&G(e)&&!(`disabled`in e&&e.disabled)&&e.getAttribute(`aria-disabled`)!==`true`)}function ea(e){return[e.textContent,`value`in e?String(e.value||``):``,e.getAttribute(`aria-label`),e.getAttribute(`title`),e.getAttribute(`name`),e.id].filter(Boolean).join(` `).replace(/\s+/g,` `).trim()}function ta(e){return e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement?!1:[`hidden`,`radio`,`checkbox`,`submit`,`button`].includes((e.type||``).toLowerCase())}function na(e){let t=K([e.id,e.name,`placeholder`in e?e.placeholder:``,`autocomplete`in e?e.autocomplete:``,e.getAttribute(`aria-label`),si(e)].join(` `));return[`email`,`phone`,`mobile`,`card`,`credit`,`expiry`,`expiration`,`cvv`,`csc`,`security code`].some(e=>t.includes(e))}function G(e){let t=e;if(`disabled`in t&&t.disabled)return!1;let n=window.getComputedStyle(t),r=t.getBoundingClientRect();return n.visibility!==`hidden`&&n.display!==`none`&&r.width>0&&r.height>0}function ra(e){return!!(e&&(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement))}function ia(e){return!!(e&&e instanceof HTMLSelectElement)}function aa(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}function K(e){return String(e||``).replace(/\s+/g,` `).trim().toLowerCase()}function oa(e){let t=e.replace(/\D/g,``);return t.length<=4?t?`****${t}`:``:`${`*`.repeat(Math.max(0,t.length-4))}${t.slice(-4)}`}function sa(e){let[t,n]=e.split(`@`);return!t||!n?e?`(invalid email)`:``:`${t.slice(0,2)}***@${n}`}function ca(e){return e instanceof Error?e.message:String(e)}function la(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}var q={country:[`select#country`,`select[name="country"]`,`select[name="country.x"]`,`country`,`country or region`],email:[`input#email`,`input[name="email"]`,`input[type="email"]`,`input[autocomplete="email"]`,`email`],password:[`input#password`,`input[name="password"]`,`input[type="password"]`,`input[autocomplete="new-password"]`,`create password`,`password`],phone:[`input#phone`,`input#phoneNumber`,`input[name="phone"]`,`input[name="phoneNumber"]`,`input[type="tel"]`,`phone number`,`mobile`],cardNumber:[`input#cardNumber`,`input#card_number`,`input[name="cardNumber"]`,`input[name="card_number"]`,`input[autocomplete="cc-number"]`,`card number`,`credit card number`],expiry:[`input#expiryDate`,`input#expirationDate`,`input#cardExpiry`,`input[name="expiryDate"]`,`input[name="expirationDate"]`,`input[name="cardExpiry"]`,`input[autocomplete="cc-exp"]`,`expiration`,`expiry`,`有效期限`],expiryMonth:[`select#expMonth`,`select#expiryMonth`,`select[name="expMonth"]`,`select[name="expiryMonth"]`,`expiration month`,`expiry month`],expiryYear:[`select#expYear`,`select#expiryYear`,`select[name="expYear"]`,`select[name="expiryYear"]`,`expiration year`,`expiry year`],csc:[`input#cvv`,`input#csc`,`input#cardCvv`,`input#securityCode`,`input[name="cvv"]`,`input[name="csc"]`,`input[name="securityCode"]`,`input[autocomplete="cc-csc"]`,`csc`,`cvv`,`security code`],fullName:[`input#cardholderName`,`input#nameOnCard`,`input#fullName`,`input[name="cardholderName"]`,`input[name="nameOnCard"]`,`input[name="fullName"]`,`input[autocomplete="cc-name"]`,`name on card`,`full name`],firstName:[`input#firstName`,`input#billingFirstName`,`input[name="firstName"]`,`input[name="billingFirstName"]`,`input[autocomplete="given-name"]`,`first name`],lastName:[`input#lastName`,`input#billingLastName`,`input[name="lastName"]`,`input[name="billingLastName"]`,`input[autocomplete="family-name"]`,`last name`],address1:[`input#address1`,`input#addressLine1`,`input#billingAddressLine1`,`input#billingLine1`,`input[name="address1"]`,`input[name="addressLine1"]`,`input[name="billingLine1"]`,`input[autocomplete="address-line1"]`,`address line 1`,`street address`],address2:[`input#address2`,`input#addressLine2`,`input#billingAddressLine2`,`input#billingLine2`,`input[name="address2"]`,`input[name="addressLine2"]`,`input[name="billingLine2"]`,`input[autocomplete="address-line2"]`,`address line 2`],city:[`input#city`,`input#billingLocality`,`input#billingCity`,`input[name="city"]`,`input[name="billingCity"]`,`input[autocomplete="address-level2"]`,`city`],state:[`select#state`,`input#state`,`select#billingAdministrativeArea`,`input#billingAdministrativeArea`,`select#billingState`,`input#billingState`,`select[name="state"]`,`input[name="state"]`,`select[name="billingState"]`,`input[name="billingState"]`,`select[autocomplete="address-level1"]`,`input[autocomplete="address-level1"]`,`state`,`province`],postalCode:[`input#zip`,`input#postalCode`,`input#billingPostalCode`,`input#billingZip`,`input[name="zip"]`,`input[name="postalCode"]`,`input[name="billingPostalCode"]`,`input[name="billingZip"]`,`input[autocomplete="postal-code"]`,`zip code`,`postal code`]};function ua(e){let n=document.createElement(`div`);n.className=`opx-summary`;let r=fa(),i=document.createElement(`input`);i.className=`opx-input`,i.type=`text`,i.placeholder=`城市留空即随机，例如 Tokyo / Berlin / New York`,i.autocomplete=`off`;let a=document.createElement(`div`);a.className=`opx-grid`,a.append(pa(`地址国家`,r),pa(`指定城市`,i));let o=document.createElement(`div`);o.className=`opx-button-row opx-address-actions`;let s=ma(`获取地址`);o.append(s);let c=document.createElement(`div`);c.className=`opx-copy-list`;let l=document.createElement(`div`);l.className=`opx-status`,e.append(n,a,o,c,l),r.addEventListener(`change`,()=>void d(`国家已保存`)),i.addEventListener(`change`,()=>void d(`城市已保存`)),s.addEventListener(`click`,()=>void f());let u=async()=>{m(await z())};return u(),{update:u};async function d(e){let t=await z(),n=r.value,a=i.value.trim();m(await R({countryCode:n,city:a,lastAddress:t.countryCode!==n||t.city.trim()!==a?null:t.lastAddress})),ga(l,e,`ok`)}async function f(){s.disabled=!0,ga(l,`正在获取随机地址...`,`pending`);try{let e=await t.runtime.sendMessage({type:`opx:fetch-random-address`,countryCode:r.value,city:i.value.trim()});if(!va(e)||!e.ok||!e.address){ga(l,e?.message||`获取地址失败`,`error`);return}m(await R({countryCode:r.value,city:i.value.trim(),lastAddress:e.address}));let n=await p(e.address);ga(l,n?`${e.message}；${n}`:e.message,`ok`)}catch(e){ga(l,`获取地址失败：${_a(e)}`,`error`)}finally{s.disabled=!1}}async function p(e){return location.hostname===`pay.openai.com`?(await Bn(e)).message:location.hostname.endsWith(`paypal.com`)?(await Nr(e,!0,!1)).message:``}function m(e){r.value=e.countryCode,i.value=e.city,h(e),g(e.lastAddress)}function h(e){n.textContent=`${r.selectedOptions[0]?.textContent||e.countryCode} · ${e.city||`随机城市`}`}function g(e){if(c.textContent=``,!e){c.append(ha(`暂无地址，点击“获取地址”。`));return}for(let t of da(e))c.append(v(t))}function _(e,t){let n=document.createElement(`button`);n.className=`opx-copy-row`,n.type=`button`,n.title=`点击复制`;let r=document.createElement(`span`);r.className=`opx-copy-label`,r.textContent=`${e}：`;let i=document.createElement(`strong`);i.textContent=t;let a=document.createElement(`span`);a.className=`opx-copy-feedback`,a.textContent=`已复制`,a.hidden=!0;let o=null;return n.append(r,i,a),n.addEventListener(`click`,async()=>{await navigator.clipboard.writeText(t),o&&window.clearTimeout(o),n.classList.add(`is-copied`),a.hidden=!1,o=window.setTimeout(()=>{n.classList.remove(`is-copied`),a.hidden=!0,o=null},1400)}),n}function v(e){let t=document.createElement(`div`);t.className=`opx-copy-section-body`;for(let n of e.items)n.value&&t.append(_(n.label,n.value));if(e.collapsed){let n=document.createElement(`details`);n.className=`opx-accordion-section`;let r=document.createElement(`summary`);return r.textContent=e.title,n.append(r,t),n}let n=document.createElement(`section`);n.className=`opx-copy-section`;let r=document.createElement(`div`);return r.className=`opx-copy-section-title`,r.textContent=e.title,n.append(r,t),n}}function da(e){return[{title:`地址资料`,items:[{label:`国家`,value:`${e.countryLabel||e.countryCode} / ${e.countryCode}`},{label:`姓名`,value:e.fullName},{label:`电话`,value:e.phone},{label:`地址1`,value:e.line1},{label:`地址2`,value:e.line2},{label:`城市`,value:e.city},{label:`州/省`,value:e.stateFull?`${e.stateFull} / ${e.state}`:e.state},{label:`邮编`,value:e.postalCode}]},{title:`信用卡资料`,items:[{label:`卡类型`,value:e.creditCard.type},{label:`卡号`,value:e.creditCard.number},{label:`CVV`,value:e.creditCard.cvv},{label:`有效期`,value:e.creditCard.expires},{label:`后四位`,value:e.creditCard.last4}]},{title:`身份资料`,collapsed:!0,items:[{label:`性别`,value:e.identity.gender},{label:`称谓`,value:e.identity.title},{label:`生日`,value:e.identity.birthday},{label:`用户名`,value:e.identity.username},{label:`密码`,value:e.identity.password},{label:`临时邮箱`,value:e.identity.temporaryMail},{label:`系统`,value:e.identity.system},{label:`网站`,value:e.identity.website},{label:`安全问题`,value:e.identity.securityQuestion},{label:`安全答案`,value:e.identity.securityAnswer}]},{title:`就业资料`,collapsed:!0,items:[{label:`公司`,value:e.employment.companyName},{label:`职业`,value:e.employment.occupation},{label:`就业状态`,value:e.employment.employmentStatus},{label:`月薪`,value:e.employment.monthlySalary},{label:`公司规模`,value:e.employment.companySize},{label:`教育背景`,value:e.employment.educationalBackground}]}]}function fa(){let e=document.createElement(`select`);e.className=`opx-select`;let t=document.createElement(`option`);t.value=`RANDOM`,t.textContent=`随机国家`,e.append(t);for(let t of nn){let n=document.createElement(`option`);n.value=t.code,n.textContent=`${t.label} / ${t.code}`,e.append(n)}return e}function pa(e,t){let n=document.createElement(`label`);n.className=`opx-field`;let r=document.createElement(`span`);return r.className=`opx-label`,r.textContent=e,n.append(r,t),n}function ma(e,t=`opx-button`){let n=document.createElement(`button`);return n.className=t,n.type=`button`,n.textContent=e,n}function ha(e){let t=document.createElement(`div`);return t.className=`opx-empty-inline`,t.textContent=e,t}function ga(e,t,n){e.textContent=t,e.dataset.type=n}function _a(e){return e instanceof Error?e.message:String(e)}function va(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function ya(e,t=new Date){let n=Pa(e)?e:{},r=J(n.accessToken,n.access_token,Y(n,[`token`,`accessToken`]),Y(n,[`token`,`access_token`]),Y(n,[`credentials`,`accessToken`]),Y(n,[`credentials`,`access_token`]));if(!r)throw Error(`缺少 accessToken，无法生成 CPA JSON`);let i=J(n.sessionToken,n.session_token,Y(n,[`token`,`sessionToken`]),Y(n,[`token`,`session_token`]),Y(n,[`credentials`,`session_token`])),a=J(n.refreshToken,n.refresh_token,Y(n,[`token`,`refreshToken`]),Y(n,[`token`,`refresh_token`]),Y(n,[`credentials`,`refresh_token`])),o=J(n.idToken,n.id_token,Y(n,[`token`,`idToken`]),Y(n,[`token`,`id_token`]),Y(n,[`credentials`,`id_token`])),s=Sa(r),c=Sa(o),l=Ca(s),u=Ca(c),d=wa(s),f=J(s?Oa(Y(s,[`exp`])):void 0,Da(n.expires),Da(n.expiresAt),Da(n.expired),Da(n.expires_at)),p=J(Y(n,[`user`,`email`]),n.email,Y(n,[`credentials`,`email`]),Y(n,[`providerSpecificData`,`email`]),Y(d,[`email`]),Y(c,[`email`]),Y(s,[`email`])),m=J(Y(n,[`account`,`id`]),n.account_id,n.chatgptAccountId,Y(n,[`providerSpecificData`,`chatgptAccountId`]),Y(n,[`providerSpecificData`,`chatgpt_account_id`]),Y(n,[`credentials`,`chatgpt_account_id`]),Y(l,[`chatgpt_account_id`]),Y(u,[`chatgpt_account_id`]),n.provider===`codex`?n.id:void 0),h=J(Y(n,[`user`,`id`]),n.user_id,n.chatgptUserId,Y(n,[`providerSpecificData`,`chatgptUserId`]),Y(n,[`providerSpecificData`,`chatgpt_user_id`]),Y(l,[`chatgpt_user_id`]),Y(l,[`user_id`]),Y(u,[`chatgpt_user_id`]),Y(u,[`user_id`])),g=J(Y(n,[`account`,`planType`]),Y(n,[`account`,`plan_type`]),n.planType,n.plan_type,Y(n,[`providerSpecificData`,`chatgptPlanType`]),Y(n,[`providerSpecificData`,`chatgpt_plan_type`]),Y(n,[`credentials`,`plan_type`]),Y(l,[`chatgpt_plan_type`]),Y(u,[`chatgpt_plan_type`])),_=o?void 0:xa(p,m,g,h,f),v=J(o,_);return Aa({type:`codex`,account_id:m,chatgpt_account_id:m,email:p,name:J(p,`ChatGPT Account`),plan_type:g,chatgpt_plan_type:g,id_token:v,id_token_synthetic:_?!0:void 0,access_token:r,refresh_token:a||``,session_token:i,last_refresh:Da(t)||new Date().toISOString(),expired:f,disabled:n.disabled?!0:void 0})}function ba(e,t=new Date){return`${Ma(ja(e),`chatgpt-session`)}.cpa.${Na(t)}.json`}function xa(e,t,n,r,i){if(!t)return;let a=Math.trunc(Date.now()/1e3),o=ka(i)||a+2160*60*60,s={chatgpt_account_id:t};n&&(s.chatgpt_plan_type=n),r&&(s.chatgpt_user_id=r,s.user_id=r);let c={iat:a,exp:o,"https://api.openai.com/auth":s};return e&&(c.email=e),`${Ea({alg:`none`,typ:`JWT`,cpa_synthetic:!0})}.${Ea(c)}.synthetic`}function Sa(e){if(typeof e!=`string`||!e.trim())return;let t=e.split(`.`);if(!(t.length<2))try{let e=JSON.parse(Ta(t[1]));return Pa(e)?e:void 0}catch{return}}function Ca(e){let t=Pa(e)?e[`https://api.openai.com/auth`]:void 0;return Pa(t)?t:{}}function wa(e){let t=Pa(e)?e[`https://api.openai.com/profile`]:void 0;return Pa(t)?t:{}}function Ta(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=t.padEnd(Math.ceil(t.length/4)*4,`=`),r=atob(n),i=Uint8Array.from(r,e=>e.charCodeAt(0));return new TextDecoder().decode(i)}function Ea(e){let t=new TextEncoder().encode(JSON.stringify(e)),n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)}function J(...e){for(let t of e)if(typeof t==`string`&&t.trim())return t.trim()}function Da(e){if(e instanceof Date&&!Number.isNaN(e.getTime()))return e.toISOString();if(typeof e==`number`&&Number.isFinite(e)){let t=e>1e11?e:e*1e3,n=new Date(t);return Number.isNaN(n.getTime())?void 0:n.toISOString()}if(typeof e!=`string`||!e.trim())return;let t=new Date(e);return Number.isNaN(t.getTime())?void 0:t.toISOString()}function Oa(e){let t=Number(e);if(!Number.isFinite(t))return;let n=new Date(t*1e3);return Number.isNaN(n.getTime())?void 0:n.toISOString()}function ka(e){if(e==null||e===``)return 0;let t=Number(e);if(Number.isFinite(t))return Math.trunc(t>1e11?t/1e3:t);let n=Date.parse(String(e));return Number.isFinite(n)?Math.trunc(n/1e3):0}function Y(e,t){let n=e;for(let e of t){if(!Pa(n))return;n=n[e]}return n}function Aa(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!=null))}function ja(e){if(typeof e==`string`)return e.trim().toLowerCase().replace(/[^a-z0-9]+/g,`_`).replace(/^_+|_+$/g,``)||void 0}function Ma(e,t){return String(e||t).replace(/\.[^.]+$/u,``).replace(/[\\/:*?"<>|]+/g,`-`).replace(/\s+/g,`-`).replace(/-+/g,`-`).replace(/^-+|-+$/g,``).toLowerCase().slice(0,80)||t}function Na(e){let t=e=>String(e).padStart(2,`0`);return[e.getFullYear(),t(e.getMonth()+1),t(e.getDate())].join(`-`)+`_`+[t(e.getHours()),t(e.getMinutes()),t(e.getSeconds())].join(`-`)}function Pa(e){return!!(e&&typeof e==`object`&&!Array.isArray(e))}var Fa=[[`ID`,`印尼 / IDR`],[`DE`,`德国 / EUR`],[`JP`,`日本 / JPY`],[`US`,`美国 / USD`]];function Ia(e){let n=document.createElement(`div`);n.className=`opx-summary`;let r=document.createElement(`div`);r.className=`opx-session-card`;let i=La(`邮箱`,`未读取`),a=La(`套餐`,`未读取`),o=La(`Token`,`未读取`);r.append(i.row,a.row,o.row);let s=Ra(`读取 ChatGPT session`,`opx-button opx-button-secondary`),c=Ba([[`chatgptplusplan`,`ChatGPT Plus`],[`chatgptteamplan`,`ChatGPT Team`]]),l=Ba([[`custom`,`短链接 / custom`],[`hosted`,`长链接 / hosted`]]),u=Ba(Fa),d=za(`Workspace 名称`,`text`),f=za(`席位数量`,`number`);f.min=`2`,f.step=`1`;let p=document.createElement(`div`);p.className=`opx-grid`;let m=Va(`套餐类型`,c),h=Va(`链接形式`,l),g=Va(`计费区域`,u);p.append(m,h,g);let _=document.createElement(`div`);_.className=`opx-hint`,_.textContent=`环境提示：注册和提取长链接阶段请先确认是日本环境；打开支付页后再切到美国环境。参考 GuJumpgate：PayPal hosted 建议 Plus + 长链接 + US/USD；0 元仍由账号资格和 checkout 转换链路决定。`;let v=document.createElement(`div`);v.className=`opx-team-options`;let y=document.createElement(`div`);y.className=`opx-grid`,y.append(Va(`Workspace`,d),Va(`席位`,f)),v.append(y);let b=document.createElement(`textarea`);b.className=`opx-textarea opx-token-textarea`,b.placeholder=`自动读取或手动粘贴 ChatGPT session JSON / Access Token`,b.autocomplete=`off`,b.spellcheck=!1;let x=document.createElement(`div`);x.className=`opx-hint`,x.textContent=`切到提链接 tab 会读取 /api/auth/session；token 只在当前页面内使用。`;let S=Ra(`生成订阅链接`),C=document.createElement(`textarea`);C.className=`opx-textarea opx-output`,C.placeholder=`生成后的订阅链接`,C.readOnly=!0,C.spellcheck=!1;let w=document.createElement(`div`);w.className=`opx-button-row`;let T=Ra(`复制链接`,`opx-button opx-button-secondary`),E=Ra(`打开链接`,`opx-button opx-button-secondary`),D=Ra(`清空`,`opx-button opx-button-secondary`);w.append(T,E,D);let ee=document.createElement(`div`);ee.className=`opx-button-row`;let O=Ra(`获取新状态并下载 CPA JSON`,`opx-button opx-button-secondary`);ee.append(O);let k=document.createElement(`div`);k.className=`opx-status`,k.textContent=`等待读取 ChatGPT session。`;let te=document.createElement(`pre`);te.className=`opx-diagnostics`,te.hidden=!0;let A=``,ne=``,re=!1,ie=!1,ae=async()=>{ue((await Le()).checkoutOptions)},oe=async()=>{await ce()},se=async()=>{try{let e=de();await Re({checkoutOptions:e}),pe(e),X(k,`本地参数已更新`,`ok`)}catch(e){X(k,Wa(e),`error`)}};for(let e of[c,l,u,d,f])e.addEventListener(`change`,()=>void se()),e.addEventListener(`input`,()=>void se());return s.addEventListener(`click`,()=>void ce()),b.addEventListener(`paste`,()=>window.setTimeout(()=>me(!1),0)),b.addEventListener(`input`,()=>{ne=``,(b.value.includes(`accessToken`)||b.value.length>900)&&me(!1)}),S.addEventListener(`click`,async()=>{X(k,`正在生成订阅链接...`,`pending`),ge(null);let e=b.value.trim()?me(!0):ne;if(!e){X(k,`没有 accessToken，请先读取 session 或手动粘贴。`,`error`);return}let t;try{t=de(),await Re({checkoutOptions:t})}catch(e){X(k,Wa(e),`error`);return}let n;try{n=await fe(e,t)}catch(e){X(k,`生成失败：${String(e)}`,`error`);return}let r=n?.link||n?.url||``;if(!Ga(n)||!n.ok||!r){X(k,n?.message||`生成失败：返回结果无效`,`error`),he(``),ge(null);return}he(r),ge(n),X(k,`${n.message}（${qa(n.source)}）`,`ok`)}),T.addEventListener(`click`,async()=>{A&&(await navigator.clipboard.writeText(A),X(k,`已复制链接`,`ok`))}),E.addEventListener(`click`,()=>{A&&window.open(A,`_blank`,`noopener,noreferrer`)}),D.addEventListener(`click`,()=>{b.value=``,ne=``,x.textContent=`切到提链接 tab 会读取 /api/auth/session；token 只在当前页面内使用。`,x.classList.remove(`is-ok`),he(``),ge(null),j(``,``,``),X(k,`已清空`,`ok`),b.focus()}),O.addEventListener(`click`,()=>void le()),e.append(n,r,s,p,_,v,b,x,S,Va(`订阅链接`,C),w,te,ee,k),ae(),he(``),{update:ae,onShow:oe};async function ce(){if(!re){re=!0,s.disabled=!0,X(k,`正在读取 https://chatgpt.com/api/auth/session ...`,`pending`);try{let e=await t.runtime.sendMessage({type:`opx:fetch-chatgpt-session`});if(ie=!0,!Ka(e)){X(k,`session 返回结果无效`,`error`);return}let n=e.session;j(n?.email||``,n?.planType||``,n?.accessToken||``),n?.accessToken&&(ne=n.accessToken,b.value=n.accessToken,x.textContent=`已从 ChatGPT session 读取 accessToken。`,x.classList.add(`is-ok`)),X(k,e.message,e.ok?`ok`:`error`)}catch(e){X(k,`读取 session 失败：${String(e)}`,`error`)}finally{s.disabled=!1,re=!1}}}async function le(){O.disabled=!0,X(k,`正在读取新状态并生成 CPA JSON...`,`pending`);try{let e=await t.runtime.sendMessage({type:`opx:fetch-chatgpt-session`});if(!Ka(e)||!e.ok||!e.session?.accessToken){X(k,e?.message||`未读取到可转换的 ChatGPT session`,`error`);return}let n=ya(e.session.raw||Ha(e.session)),r=ba(n.email||e.session.email);Ua(n,r),X(k,`已下载 CPA JSON：${r}`,`ok`)}catch(e){X(k,`CPA JSON 下载失败：${Wa(e)}`,`error`)}finally{O.disabled=!1}}function ue(e){let t=ve(e);c.value=t.planName,l.value=t.uiMode,u.value=t.region,d.value=t.workspaceName,f.value=String(t.seatQuantity),pe(t)}function de(){return ve({planName:c.value,uiMode:l.value,region:u.value,workspaceName:d.value,seatQuantity:Number(f.value||5)})}async function fe(e,n){return t.runtime.sendMessage({type:`opx:create-checkout-link`,raw:e,options:n})}function pe(e){let t=e.planName===`chatgptteamplan`?`Team · ${e.seatQuantity} seats`:`Plus`,r=e.uiMode===`hosted`?`长链接 hosted`:`短链接 custom`,i=ie?`session 已请求`:`session 待读取`;n.textContent=`${t} · ${r} · ${e.region} · ${i}`,v.hidden=e.planName!==`chatgptteamplan`,g.hidden=e.planName===`chatgptteamplan`}function me(e){try{let e=_e(b.value);return b.value.trim()!==e&&(b.value=e),x.textContent=`已本地提取 accessToken。`,x.classList.add(`is-ok`),e}catch(t){return x.classList.remove(`is-ok`),e&&X(k,Wa(t),`error`),``}}function he(e){A=e,C.value=e,T.disabled=!e,E.disabled=!e}function ge(e){let t=e?.ok?Ja(e):``;te.textContent=t,te.hidden=!t}function j(e,t,n){i.value.textContent=e||`未读取`,a.value.textContent=t||`未读取`,o.value.textContent=n?`已获取`:`未获取`}}function La(e,t){let n=document.createElement(`div`);n.className=`opx-session-row`;let r=document.createElement(`span`);r.textContent=e;let i=document.createElement(`strong`);return i.textContent=t,n.append(r,i),{row:n,value:i}}function Ra(e,t=`opx-button`){let n=document.createElement(`button`);return n.className=t,n.type=`button`,n.textContent=e,n}function za(e,t){let n=document.createElement(`input`);return n.className=`opx-input`,n.type=t,n.placeholder=e,n}function Ba(e){let t=document.createElement(`select`);t.className=`opx-select`;for(let[n,r]of e){let e=document.createElement(`option`);e.value=n,e.textContent=r,t.append(e)}return t}function Va(e,t){let n=document.createElement(`label`);n.className=`opx-field`;let r=document.createElement(`span`);return r.className=`opx-label`,r.textContent=e,n.append(r,t),n}function Ha(e){return{user:{id:e?.userId,email:e?.email},account:{id:e?.accountId,planType:e?.planType},expires:e?.expires,accessToken:e?.accessToken,sessionToken:e?.sessionToken}}function Ua(e,t){let n=JSON.stringify(e,null,2),r=new Blob([n],{type:`application/json;charset=utf-8`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,a.style.display=`none`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)}function X(e,t,n){e.textContent=t,e.dataset.type=n}function Wa(e){return e instanceof Error?e.message:String(e)}function Ga(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function Ka(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function qa(e){return e===`chatgpt_main_world_checkout`?`ChatGPT 页面环境`:e===`background_checkout_with_cookies`?`后台携带 Cookie 兜底`:`后台 Token 请求`}function Ja(e){let t=e.requestSummary,n=e.billingDetails,r=t?`${t.planName} / ${t.uiMode} / ${t.country}/${t.currency} / ${t.promoCampaignId}`:`${e.planName||`-`} / ${e.uiMode||`-`} / ${n?.country||`-`}/${n?.currency||`-`}`,i=e.link&&e.providerUrl&&e.link===e.providerUrl?`provider 长链接`:`ChatGPT checkout 链接`,a=e.hostedUrlFound?`已返回 pay.openai.com/checkout.stripe.com 长链接`:`未返回 hosted 长链接，已回退 ChatGPT checkout 链接`;return[`Checkout 诊断`,`来源：${qa(e.source)}`,`请求：${r}`,`entry_point：${t?.entryPoint||`-`}`,`session：${e.checkoutSessionId||`-`}`,`processor：${e.processorEntity||`-`}`,`hosted：${a}`,`输出：${i}`,`提示：如果打开后今日应付金额不是 0，说明这次官方 checkout session 没有拿到免费试用价格；插件会停止后续填充，避免继续提交非 0 元订单。`].join(`
`)}var Ya=/openai|chatgpt|auth\.openai\.com|duckduckgo|duck\s+email|duck\s+address|email\s+protection|验证码|驗證碼|校验码|驗證|验证|verification|verify|security\s+code|one[-\s]?time\s+code|login\s+code|sign[-\s]?up\s+code/i,Xa=/openai|chatgpt|验证码|驗證碼|verification\s+code|security\s+code|one[-\s]?time\s+code|login\s+code|sign[-\s]?up\s+code/i,Za=/\b(\d{6})\b/g;function Qa(e){let t=$a([{text:e,priority:3}],{nowMs:Date.now()});if(t.code)return t;let n=io(e),r=Array.from(new Set((n.match(Za)||[]).filter(e=>!ro(e))));return r.length===1?{code:r[0],score:10,priority:1,receivedAt:0,context:so(n)}:co()}function $a(e,t={}){let n=Math.max(0,Number(t.sinceMs||0)),r=Math.max(0,Number(t.nowMs||Date.now())),i=Math.max(0,Number(t.toleranceMs||12e4)),a=Math.max(0,Number(t.maxFutureMs||5*6e4)),o=ao(t.expectedRecipient),s=e.flatMap(e=>{let t=io(e.text);if(o&&oo(t,o)||!Ya.test(t))return[];let s=Math.max(0,Number(e.priority||0)),c=Math.max(0,Number(e.receivedAt||0))||to(t,r);return n&&(!c||c<n-i||c>r+a)?[]:eo(t).filter(e=>e.score>=35).map(e=>({...e,receivedAt:c,priority:s}))});if(!s.length)return co();s.sort((e,t)=>t.priority===e.priority?t.score-e.score:t.priority-e.priority);let c=s[0];return s.filter(e=>e.priority===c.priority&&e.score===c.score&&e.code!==c.code).length?co():{code:c.code,score:c.score,priority:c.priority,receivedAt:c.receivedAt,context:c.context}}function eo(e){let t=io(e),n=[];for(let e of t.matchAll(Za)){let r=e[1],i=e.index||0,a=t.slice(Math.max(0,i-180),Math.min(t.length,i+180)),o=no(r,a);n.push({code:r,score:o,receivedAt:0,context:so(a)})}return n}function to(e,t=Date.now()){let n=io(e),r=new Date(t);if(/(刚刚|刚才|just\s+now)/i.test(n))return t;let i=/(\d{1,3})\s*(?:分钟前|分钟以前|分钟之前|mins?\s+ago|minutes?\s+ago)/i.exec(n);if(i)return t-Number(i[1])*6e4;let a=/((?:20)\d{2})[-/.年]\s*(\d{1,2})[-/.月]\s*(\d{1,2})(?:日|号)?\s*(上午|下午|AM|PM)?\s*(\d{1,2}):(\d{2})(?::(\d{2}))?/i.exec(n);if(a)return lo(Number(a[1]),Number(a[2]),Number(a[3]),Number(a[5]),Number(a[6]),Number(a[7]||0),a[4]);let o=/(\d{1,2})\s*月\s*(\d{1,2})\s*(?:日|号)?\s*(上午|下午|AM|PM)?\s*(\d{1,2}):(\d{2})(?::(\d{2}))?/i.exec(n);if(o)return lo(r.getFullYear(),Number(o[1]),Number(o[2]),Number(o[4]),Number(o[5]),Number(o[6]||0),o[3]);let s=/(今天|今日|昨天|昨日|前天)\s*(上午|下午|AM|PM)?\s*(\d{1,2}):(\d{2})(?::(\d{2}))?/i.exec(n);if(s){let e=s[1]===`昨天`||s[1]===`昨日`?-1:s[1]===`前天`?-2:0,t=new Date(r.getFullYear(),r.getMonth(),r.getDate()+e);return lo(t.getFullYear(),t.getMonth()+1,t.getDate(),Number(s[3]),Number(s[4]),Number(s[5]||0),s[2])}let c=/(?:^|[^\d])\s*(上午|下午|AM|PM)?\s*(\d{1,2}):(\d{2})(?::(\d{2}))?(?:[^\d]|$)/i.exec(n);return c?lo(r.getFullYear(),r.getMonth()+1,r.getDate(),Number(c[2]),Number(c[3]),Number(c[4]||0),c[1]):0}function no(e,t){let n=0;return Xa.test(t)&&(n+=55),/openai|chatgpt/i.test(t)&&(n+=35),/验证码|驗證碼|verification|security|one[-\s]?time|login|sign[-\s]?up|code/i.test(t)&&(n+=30),/duckduckgo|duck\s+email|email\s+protection|duck\s+address/i.test(t)&&(n+=10),/unsubscribe|newsletter|receipt|invoice|order|账单|发票/i.test(t)&&(n-=15),/^\d{6}$/.test(e)&&!ro(e)&&(n+=10),n}function ro(e){let t=Number(e);if(!Number.isFinite(t))return!1;let n=Math.floor(t/100),r=t%1e4,i=Math.floor(r/100),a=r%100;return n>=2020&&n<=2099&&i>=1&&i<=12&&a>=1&&a<=31}function io(e){return String(e||``).replace(/\s+/g,` `).trim()}function ao(e){return String(e||``).trim().toLowerCase()}function oo(e,t){let n=e.toLowerCase().match(/[a-z0-9._%+-]+@duck\.com/g)??[];return n.length>0&&!n.includes(t)}function so(e,t=240){return io(e).slice(0,t)}function co(){return{code:``,score:0,priority:0,receivedAt:0,context:``}}function lo(e,t,n,r,i,a,o){let s=uo(r,o),c=new Date(e,t-1,n,s,i,a||0).getTime();return Number.isFinite(c)?c:0}function uo(e,t){let n=String(t||``).trim().toLowerCase();return(n===`下午`||n===`pm`)&&e<12?e+12:(n===`上午`||n===`am`)&&e===12?0:e}function fo(e,t){let n=document.createElement(`textarea`);n.className=`opx-textarea`,n.placeholder=`粘贴你手动生成的 Duck 邮箱或其他邮箱`,n.autocomplete=`off`,n.spellcheck=!1;let r=document.createElement(`div`);r.className=`opx-hint`,r.textContent=`手动模式：只输入邮箱地址，验证码从邮箱里复制后再填到下面`;let i=document.createElement(`div`);i.className=`opx-hint`,i.textContent=`环境提示：注册和提取长链接阶段请先确认是日本环境；打开支付页后再切到美国环境。插件只提示，不会自动切换代理。`;let a=po(`自动生成 Duck 邮箱`,`opx-button opx-button-secondary`),o=po(`填入邮箱并继续`),s=document.createElement(`textarea`);s.className=`opx-textarea opx-webmail-url`,s.placeholder=`粘贴已登录状态的网页邮箱地址，例如：https://wx.mail.qq.com/home/index?...`,s.autocomplete=`off`,s.spellcheck=!1;let c=document.createElement(`div`);c.className=`opx-hint`,c.textContent=`优先自动读取网页邮箱；如果 QQ 邮箱页面读不到，请复制邮件列表那一行或正文，再点“从剪贴板识别验证码”。`;let l=document.createElement(`input`);l.className=`opx-input`,l.type=`text`,l.inputMode=`numeric`,l.placeholder=`粘贴邮箱验证码`,l.autocomplete=`one-time-code`;let u=po(`填入验证码并继续`),d=po(`从网页邮箱获取验证码`,`opx-button opx-button-secondary`),f=po(`从剪贴板识别验证码`,`opx-button opx-button-secondary`),p=po(`填写资料并创建`),m=document.createElement(`div`);m.className=`opx-status`,m.textContent=`等待操作`;let h=!1,g=!1,_=null,v=async()=>{let e=t.getPageState(),r=await t.loadState();!h&&n.value!==r.rawInput&&(n.value=r.rawInput),!g&&s.value!==r.webmailUrl&&(s.value=r.webmailUrl),o.disabled=!e.canFillEmail,u.disabled=!e.canFillOtp,p.disabled=!e.canFillProfile};return n.addEventListener(`input`,async()=>{r.textContent=(await t.saveInput(n.value,s.value)).inputMode===`invalid`?`邮箱格式不正确，请只粘贴邮箱地址`:`手动模式：验证码从邮箱里复制后再填到下面`}),n.addEventListener(`focus`,()=>{h=!0}),n.addEventListener(`blur`,()=>{h=!1}),s.addEventListener(`input`,async()=>{await t.saveInput(n.value,s.value)}),s.addEventListener(`focus`,()=>{g=!0}),s.addEventListener(`blur`,()=>{g=!1}),o.addEventListener(`click`,async()=>{Z(m,`正在提交邮箱...`,`pending`),await t.saveInput(n.value,s.value),mo(m,await t.fillEmailFromInput()),await v()}),a.addEventListener(`click`,async()=>{Z(m,`正在打开 Duck 生成页...`,`pending`);let e=await t.generateDuckEmail();Z(m,e.message,e.ok?`pending`:`error`),e.ok&&y()}),u.addEventListener(`click`,async()=>{Z(m,`正在提交验证码...`,`pending`),mo(m,await t.fillOtp(l.value)),await v()}),d.addEventListener(`click`,async()=>{Z(m,`正在打开网页邮箱并读取验证码...`,`pending`),await t.saveInput(n.value,s.value);let e=await t.fetchWebmailOtp(s.value);if(!e.ok||!e.code){Z(m,e.message,`error`);return}l.value=e.code,Z(m,`${e.message}；请核对后点击“填入验证码并继续”`,`ok`)}),f.addEventListener(`click`,async()=>{Z(m,`正在读取剪贴板验证码...`,`pending`);let e=``;try{e=await navigator.clipboard.readText()}catch(e){Z(m,`无法读取剪贴板：${String(e)}。请先复制邮件列表那一行或 6 位验证码后重试`,`error`);return}let t=Qa(e);if(!t.code){Z(m,`剪贴板里没有识别到唯一的 6 位验证码；请复制 QQ 邮箱里 ChatGPT 那封邮件的整行摘要或正文`,`error`);return}l.value=t.code,Z(m,`已从剪贴板识别验证码：${t.code}；请核对后点击“填入验证码并继续”`,`ok`)}),p.addEventListener(`click`,async()=>{Z(m,`正在填写资料...`,`pending`),mo(m,await t.fillProfileAndCreate()),await v()}),e.append(i,n,r,a,o,s,c,d,f,l,u,p,m),v(),{update:v};function y(){b(),_=window.setInterval(()=>{x()},1e3),x()}function b(){_&&=(window.clearInterval(_),null)}async function x(){let e=await t.loadDuckAutofillState();if(e.status===`done`&&e.email){n.value=e.email,await t.saveInput(e.email),Z(m,e.message||`已生成 Duck 邮箱：${e.email}`,`ok`),b(),await v();return}if(e.status===`error`){Z(m,e.message||`Duck 邮箱生成失败`,`error`),b();return}e.status===`pending`&&Z(m,e.message||`正在等待 Duck 生成邮箱...`,`pending`)}}function po(e,t=`opx-button`){let n=document.createElement(`button`);return n.className=t,n.type=`button`,n.textContent=e,n}function mo(e,t){Z(e,t.message,t.ok?`ok`:`error`)}function Z(e,t,n){e.textContent=t,e.dataset.type=n}var ho=`opx.versionCheck.state`,go={ignoredVersion:``,lastCheckedAt:0,latest:null};async function _o(){return bo((await t.storage.local.get(ho))[ho])}async function vo(e){let n=bo({...await _o(),...e});return await t.storage.local.set({[ho]:n}),n}async function yo(e){return vo({ignoredVersion:So(e)})}function bo(e){let t=Co(e)?e:{};return{ignoredVersion:So(t.ignoredVersion),lastCheckedAt:Number(t.lastCheckedAt||go.lastCheckedAt),latest:xo(t.latest)}}function xo(e){if(!Co(e))return null;let t=So(e.version),n=String(e.htmlUrl||``).trim();return!t||!n?null:{version:t,tagName:String(e.tagName||t).trim(),name:String(e.name||e.tagName||t).trim(),body:String(e.body||``).trim(),htmlUrl:n,downloadUrl:String(e.downloadUrl||n).trim(),publishedAt:String(e.publishedAt||``).trim()}}function So(e){return String(e||``).trim().replace(/^v/i,``)}function Co(e){return!!(e&&typeof e==`object`)}var wo=`https://api.github.com/repos/suyancc/openai-plus-vxt/releases/latest`,To=1800*1e3;async function Eo(e=!1){let n=Ao(t.runtime.getManifest().version),r=await _o();if(!e&&r.latest&&Date.now()-r.lastCheckedAt<To)return Oo(n,r.latest,r.ignoredVersion);try{let e=await fetch(wo,{headers:{Accept:`application/vnd.github+json`},cache:`no-store`});if(e.status===404)return await vo({latest:null,lastCheckedAt:Date.now()}),{currentVersion:n,latest:null,updateAvailable:!1,ignored:!1,error:`当前仓库还没有 GitHub Release`};if(!e.ok)throw Error(`GitHub API ${e.status}`);let t=ko(await e.json());return await vo({latest:t,lastCheckedAt:Date.now()}),Oo(n,t,r.ignoredVersion)}catch(e){return{currentVersion:n,latest:r.latest,updateAvailable:!!(r.latest&&Do(r.latest.version,n)>0),ignored:!!(r.latest&&r.ignoredVersion===r.latest.version),error:e instanceof Error?e.message:String(e)}}}function Do(e,t){let n=Ao(e).split(`.`).map(jo),r=Ao(t).split(`.`).map(jo),i=Math.max(n.length,r.length);for(let e=0;e<i;e+=1){let t=(n[e]||0)-(r[e]||0);if(t!==0)return t>0?1:-1}return 0}function Oo(e,t,n){return{currentVersion:e,latest:t,updateAvailable:!!(t&&Do(t.version,e)>0),ignored:!!(t&&n===t.version)}}function ko(e){let t=String(e.tag_name||``).trim(),n=Ao(t),r=String(e.html_url||``).trim();if(!n||!r)return null;let i=e.assets?.find(e=>{let t=String(e.name||``).toLowerCase();return t.endsWith(`.zip`)&&t.includes(`chrome`)})?.browser_download_url||e.assets?.find(e=>String(e.name||``).toLowerCase().endsWith(`.zip`))?.browser_download_url;return{version:n,tagName:t,name:String(e.name||t).trim(),body:String(e.body||``).trim(),htmlUrl:r,downloadUrl:String(i||r).trim(),publishedAt:String(e.published_at||``).trim()}}function Ao(e){return e.trim().replace(/^v/i,``)}function jo(e){let t=Number.parseInt(e.replace(/\D.*$/,``),10);return Number.isFinite(t)?t:0}var Mo=`https://t.me/fuck_open`;function No(e={}){let n=document.createElement(`div`);n.className=`opx-settings-overlay`,n.hidden=!0;let r=document.createElement(`section`);r.className=`opx-settings-dialog`,r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-modal`,`true`),r.setAttribute(`aria-label`,`插件设置`);let i=document.createElement(`div`);i.className=`opx-settings-header`;let a=document.createElement(`div`);a.className=`opx-settings-title`;let o=document.createElement(`strong`);o.textContent=`设置`;let s=document.createElement(`span`);s.className=`opx-version-badge`,s.textContent=`v${t.runtime.getManifest().version}`;let c=Io(`×`,`关闭设置`);a.append(o,s),i.append(a,c);let l=document.createElement(`input`);l.type=`checkbox`,l.className=`opx-checkbox`;let u=document.createElement(`input`);u.type=`checkbox`,u.className=`opx-checkbox`;let d=Po(l,`OpenAI 支付页自动填写`,`用于 pay.openai.com/c/pay 页面，填写姓名、国家、地址、邮编、电话并勾选条款。`),f=Po(u,`PayPal 注册页自动填写`,`用于 paypal.com/checkoutweb/signup 页面，填写国家、邮箱、卡资料、姓名、地址和密码提示。`),p=document.createElement(`button`);p.className=`opx-external-link-button`,p.type=`button`,p.title=`立即检查 GitHub Release 最新版本`,p.textContent=`检测更新`;let m=document.createElement(`button`);m.className=`opx-external-link-button`,m.type=`button`,m.title=`打开 TG 群组`,m.append(Fo(),document.createTextNode(`TG 群组：t.me/fuck_open`));let h=document.createElement(`div`);h.className=`opx-hint`,h.textContent=`国家、城市和获取地址在“地址”tab 中操作。`;let g=document.createElement(`div`);g.className=`opx-status`,r.append(i,d,f,p,m,h,g),n.append(r),c.addEventListener(`click`,v),n.addEventListener(`click`,e=>{e.target===n&&v()}),l.addEventListener(`change`,async()=>{await R({payOpenAiEnabled:l.checked}),Q(g,`设置已保存`,`ok`)}),u.addEventListener(`change`,async()=>{await R({payPalSignupEnabled:u.checked}),Q(g,`设置已保存`,`ok`)}),m.addEventListener(`click`,()=>{window.open(Mo,`_blank`,`noopener,noreferrer`)}),p.addEventListener(`click`,async()=>{p.disabled=!0,Q(g,`正在检测 GitHub 最新版本...`,`pending`);try{let t=await Eo(!0);await e.onVersionChecked?.(),t.latest&&t.updateAvailable?Q(g,`发现新版本 v${t.latest.version}，顶部已显示更新提示`,`ok`):t.latest?Q(g,`当前已是最新版本 v${t.currentVersion}`,`ok`):Q(g,t.error||`暂未找到可用 Release`,`pending`)}catch(e){Q(g,e instanceof Error?e.message:String(e),`error`)}finally{p.disabled=!1}});let _=async()=>{let e=await z();l.checked=e.payOpenAiEnabled,u.checked=e.payPalSignupEnabled;let t=Number(e.payOpenAiEnabled)+Number(e.payPalSignupEnabled);Q(g,t>0?`已开启 ${t} 项自动填写`:`自动填写未开启`,t>0?`ok`:`pending`)};return{element:n,open:()=>{n.hidden=!1,_()},update:_};function v(){n.hidden=!0}}function Po(e,t,n){let r=document.createElement(`div`);r.className=`opx-setting-item`;let i=document.createElement(`label`);i.className=`opx-check-row`;let a=document.createElement(`span`);a.textContent=t,i.append(e,a);let o=document.createElement(`div`);return o.className=`opx-setting-description`,o.textContent=n,r.append(i,o),r}function Fo(){let e=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);e.classList.add(`opx-telegram-icon`),e.setAttribute(`viewBox`,`0 0 24 24`),e.setAttribute(`aria-hidden`,`true`);let t=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return t.setAttribute(`fill`,`currentColor`),t.setAttribute(`d`,`M21.9 4.3 18.7 19c-.2 1-.8 1.2-1.6.8l-4.6-3.4-2.2 2.1c-.2.2-.4.4-.9.4l.3-4.7 8.5-7.7c.4-.3-.1-.5-.6-.2L7.1 12.9 2.6 11.5c-1-.3-1-1 0-1.4L20.2 3.3c.8-.3 1.5.2 1.7 1Z`),e.append(t),e}function Io(e,t){let n=document.createElement(`button`);return n.className=`opx-icon-button`,n.type=`button`,n.textContent=e,n.title=t,n.setAttribute(`aria-label`,t),n}function Q(e,t,n){e.textContent=t,e.dataset.type=n}async function Lo(e){let n;try{n=await t.runtime.sendMessage({type:`opx:fetch-sms-relay`,url:e.url})}catch(t){return{kind:`error`,target:e,message:`请求失败：${zo(t)}`}}if(!Ro(n)||!n.ok)return{kind:`error`,target:e,message:n?.message||`API 返回结果无效`};let r=fn({raw:n.raw,data:n.data,text:n.text,message:n.message}),i=r.message,a=r.code;return a?{kind:`code`,target:e,code:a,message:i}:{kind:`empty`,target:e,message:i||n.data||n.message||`暂无短信`}}function Ro(e){return!!(e&&typeof e==`object`&&typeof e.ok==`boolean`&&typeof e.message==`string`)}function zo(e){return e instanceof Error?e.message:String(e)}var Bo=3e3;function Vo(e){let t=document.createElement(`div`);t.className=`opx-summary`;let n=document.createElement(`textarea`);n.className=`opx-textarea opx-sms-input`,n.placeholder=`+14642649811----https://xxxx.com/xxx
每行一个号码和 API 链接`,n.autocomplete=`off`,n.spellcheck=!1;let r=document.createElement(`div`);r.className=`opx-button-row opx-sms-actions`;let i=Uo(`保存并开始`),a=Uo(`立即获取`,`opx-button opx-button-secondary`),o=Uo(`清空历史`,`opx-button opx-button-secondary`);r.append(i,a,o);let s=Wo(`当前号码`),c=document.createElement(`div`);c.className=`opx-sms-targets`;let l=Wo(`验证码历史`),u=document.createElement(`div`);u.className=`opx-sms-table`;let d=document.createElement(`div`);d.className=`opx-status`;let f=new Map,p=null,m=null,h=``,g=null,_=!1;e.append(t,Ho(`接码信息`,n),r,s,c,l,u,d),n.addEventListener(`input`,()=>{y(),S()}),n.addEventListener(`focus`,()=>{_=!0}),n.addEventListener(`blur`,()=>{_=!1,b()}),i.addEventListener(`click`,async()=>{await b(),S(),await w()}),a.addEventListener(`click`,async()=>{await b(),S(),await w()}),o.addEventListener(`click`,async()=>{let e=await Be({history:[]});p=e,O(e.history),$(d,`验证码历史已清空，输入内容已保留。`,`ok`)});let v=async()=>{let e=await ze();p=e,!_&&n.value!==e.rawInput&&(n.value=e.rawInput,h=e.rawInput,S()),O(e.history),C()};return v(),{update:v,onShow:async()=>{await v(),x()}};function y(){g&&window.clearTimeout(g),g=window.setTimeout(()=>void b(),450)}async function b(){g&&=(window.clearTimeout(g),null);let e=n.value;e!==h&&(p=await Be({rawInput:e}),h=e,C())}function x(){m===null&&(m=window.setInterval(()=>void w(),Bo))}function S(){let e=un(n.value),t=new Set(e.targets.map(e=>e.id));for(let[e]of f)t.has(e)||f.delete(e);for(let t of e.targets){let e=f.get(t.id);e?e.target=t:f.set(t.id,{target:t,status:`waiting`,message:`等待获取`,code:``,lastCheckedAt:0,inFlight:!1})}if(c.textContent=``,!e.targets.length)c.append(Go(e.errors[0]||`暂无号码，按每行“号码----API链接”输入。`));else for(let t of e.targets){let e=f.get(t.id);e&&c.append(ee(e))}let r=e.targets.some(e=>{let t=f.get(e.id);return!!(t&&(t.lastCheckedAt||t.inFlight||t.code||t.status===`error`))});e.errors.length?$(d,e.errors.join(`；`),`error`):e.targets.length?r||$(d,`已加载 ${e.targets.length} 个接码链接，每 3 秒自动获取。`,`pending`):$(d,`输入内容会自动保存。`,`pending`),C()}function C(){let e=un(n.value),r=p?.history.length||0,i=[...f.values()].filter(e=>e.code).length;t.textContent=`${e.targets.length} 个接码链接 · ${i} 个当前验证码 · ${r} 条历史`}async function w(){let e=un(n.value);!e.targets.length||e.errors.length||(await b(),await Promise.all(e.targets.map(e=>T(e))),S(),O(p?.history||[]),E(e.targets))}async function T(e){let t=f.get(e.id);if(!t||t.inFlight)return;t.inFlight=!0,t.status=t.code?`found`:`waiting`,t.message=`正在获取...`,S();let n=await Lo(e);if(t.inFlight=!1,t.lastCheckedAt=Date.now(),n.kind===`code`){t.status=`found`,t.code=n.code,t.message=n.message,await D(e.phone,n.code,n.message),$(d,`${e.phone} 收到验证码 ${n.code}`,`ok`);return}if(n.kind===`error`){t.status=`error`,t.message=n.message,$(d,`${e.phone} 获取失败：${n.message}`,`error`);return}t.status=`waiting`,t.message=n.message}function E(e){let t=e.map(e=>f.get(e.id)).filter(e=>!!e),n=t.find(e=>e.code);if(n){$(d,`${n.target.phone} 收到验证码 ${n.code}`,`ok`);return}let r=t.find(e=>e.status===`error`);if(r){$(d,`${r.target.phone} 获取失败：${r.message}`,`error`);return}let i=t.find(e=>e.lastCheckedAt);i&&$(d,`${e.length} 个接码链接仍在等待；上次返回：${i.message||`暂无短信`}`,`pending`)}async function D(e,t,n){let r=p||await ze();if(r.history.some(r=>r.phone===e&&r.code===t&&r.message===n)){p=r;return}p=await Be({history:[{id:`${e}-${t}-${Date.now()}`,phone:e,code:t,message:n,receivedAt:Date.now()},...r.history].slice(0,80)})}function ee(e){let t=document.createElement(`div`);t.className=`opx-sms-target-row`,t.dataset.status=e.status;let n=document.createElement(`div`);n.className=`opx-sms-target-main`;let r=document.createElement(`strong`);r.textContent=e.target.phone;let i=document.createElement(`span`);i.textContent=e.code?e.message:e.message||`等待获取`,n.append(r,i);let a=document.createElement(`button`);return a.className=`opx-sms-code-chip`,a.type=`button`,a.textContent=e.code||(e.inFlight?`...`:`等待`),a.disabled=!e.code,a.title=e.code?`点击复制验证码`:`尚未收到验证码`,a.addEventListener(`click`,()=>void k(e.code,a)),t.append(n,a),t}function O(e){u.textContent=``;let t=document.createElement(`div`);if(t.className=`opx-sms-table-row opx-sms-table-head`,t.append(Ko(`号码`),Ko(`验证码`),Ko(`时间`)),u.append(t),!e.length){let e=document.createElement(`div`);e.className=`opx-empty-inline`,e.textContent=`暂无验证码历史。`,u.append(e);return}for(let t of e){let e=document.createElement(`div`);e.className=`opx-sms-table-row`;let n=document.createElement(`button`);n.className=`opx-sms-code-chip`,n.type=`button`,n.textContent=t.code,n.title=t.message||`点击复制验证码`,n.addEventListener(`click`,()=>void k(t.code,n)),e.append(Ko(t.phone),qo(n),Ko(Jo(t.receivedAt))),u.append(e)}}async function k(e,t){if(!e)return;await navigator.clipboard.writeText(e);let n=t.textContent||e;t.textContent=`已复制`,t.classList.add(`is-copied`),window.setTimeout(()=>{t.textContent=n,t.classList.remove(`is-copied`)},1200)}}function Ho(e,t){let n=document.createElement(`label`);n.className=`opx-field`;let r=document.createElement(`span`);return r.className=`opx-label`,r.textContent=e,n.append(r,t),n}function Uo(e,t=`opx-button`){let n=document.createElement(`button`);return n.className=t,n.type=`button`,n.textContent=e,n}function Wo(e){let t=document.createElement(`div`);return t.className=`opx-section-title`,t.textContent=e,t}function Go(e){let t=document.createElement(`div`);return t.className=`opx-empty-inline`,t.textContent=e,t}function Ko(e){let t=document.createElement(`div`);return t.className=`opx-sms-table-cell`,t.textContent=e,t}function qo(e){let t=document.createElement(`div`);return t.className=`opx-sms-table-cell`,t.append(e),t}function $(e,t,n){e.textContent=t,e.dataset.type=n}function Jo(e){return e?new Date(e).toLocaleTimeString(`zh-CN`,{hour12:!1,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}):`-`}function Yo(){let e=document.createElement(`section`);e.className=`opx-version-notice`,e.hidden=!0;let t=document.createElement(`div`);t.className=`opx-version-notice-title`;let n=document.createElement(`div`);n.className=`opx-version-notice-body`;let r=document.createElement(`div`);r.className=`opx-version-notice-actions`;let i=document.createElement(`button`);i.className=`opx-mini-button`,i.type=`button`,i.textContent=`下载更新`;let a=document.createElement(`button`);a.className=`opx-mini-button opx-mini-button-secondary`,a.type=`button`,a.textContent=`更新说明`;let o=document.createElement(`button`);o.className=`opx-mini-button opx-mini-button-secondary`,o.type=`button`,o.textContent=`忽略`,r.append(i,a,o),e.append(t,n,r);let s=null;return i.addEventListener(`click`,()=>{s?.downloadUrl&&window.open(s.downloadUrl,`_blank`,`noopener,noreferrer`)}),a.addEventListener(`click`,()=>{s?.htmlUrl&&window.open(s.htmlUrl,`_blank`,`noopener,noreferrer`)}),o.addEventListener(`click`,async()=>{s&&(await yo(s.version),e.hidden=!0)}),{element:e,update:async(r=!1)=>{let i=await Eo(r);s=i.latest,Xo(i,e,t,n)}}}function Xo(e,t,n,r){if(!e.latest||!e.updateAvailable||e.ignored){t.hidden=!0;return}n.textContent=`发现新版本 v${e.latest.version}`,r.textContent=Zo(e.currentVersion,e.latest),t.hidden=!1}function Zo(e,t){let n=t.body.split(/\r?\n/).map(e=>e.replace(/^#+\s*/,``).trim()).filter(Boolean).slice(0,2).join(` / `),r=`当前 v${e}，最新 ${t.tagName||`v${t.version}`}`;return n?`${r}。${n}`:r}var Qo=`
:host {
  all: initial;
  color-scheme: light dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.opx-shell {
  --opx-panel-width: 320px;
  position: fixed;
  top: 72px;
  right: 0;
  z-index: 2147483647;
  display: flex;
  align-items: flex-start;
  max-height: calc(100vh - 88px);
  pointer-events: auto;
}

.opx-panel {
  box-sizing: border-box;
  width: min(var(--opx-panel-width), calc(100vw - 52px));
  max-height: calc(100vh - 88px);
  margin-right: 18px;
  padding: 10px;
  border: 1px solid rgba(54, 211, 153, 0.28);
  border-radius: 8px;
  background: #0b1220;
  color: #e5f7ef;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.32);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-color: rgba(47, 209, 124, 0.55) rgba(15, 23, 42, 0.72);
  scrollbar-width: thin;
}

.opx-resize-handle {
  align-self: stretch;
  box-sizing: border-box;
  width: 10px;
  min-height: 76px;
  margin: 8px -1px 0 0;
  border-left: 1px solid rgba(47, 209, 124, 0.2);
  border-right: 1px solid rgba(47, 209, 124, 0.36);
  border-radius: 7px 0 0 7px;
  background:
    linear-gradient(180deg, rgba(47, 209, 124, 0.28), rgba(47, 209, 124, 0.06)),
    #0b1220;
  cursor: ew-resize;
  touch-action: none;
  opacity: 0.74;
}

.opx-resize-handle::before {
  content: "";
  display: block;
  width: 3px;
  height: 36px;
  margin: 18px auto 0;
  border-left: 1px solid rgba(187, 247, 208, 0.72);
  border-right: 1px solid rgba(187, 247, 208, 0.34);
}

.opx-resize-handle:hover,
.opx-shell.is-resizing .opx-resize-handle {
  border-color: rgba(47, 209, 124, 0.72);
  opacity: 1;
}

.opx-shell.is-resizing,
.opx-shell.is-resizing * {
  cursor: ew-resize !important;
  user-select: none;
}

.opx-panel::-webkit-scrollbar {
  width: 8px;
}

.opx-panel::-webkit-scrollbar-track {
  background: rgba(15, 23, 42, 0.72);
  border-radius: 999px;
}

.opx-panel::-webkit-scrollbar-thumb {
  background: rgba(47, 209, 124, 0.55);
  border-radius: 999px;
}

.opx-collapse-toggle {
  box-sizing: border-box;
  width: 32px;
  min-height: 64px;
  margin: 8px 0 0 0;
  padding: 8px 6px;
  border: 1px solid rgba(47, 209, 124, 0.36);
  border-right: 0;
  border-radius: 8px 0 0 8px;
  background: #0b1220;
  color: #93e4bd;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 14px;
  writing-mode: vertical-rl;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
}

.opx-shell.is-collapsed .opx-panel {
  display: none;
}

.opx-shell.is-collapsed .opx-resize-handle {
  display: none;
}

.opx-shell.is-collapsed .opx-collapse-toggle {
  margin-right: 0;
  border-radius: 8px 0 0 8px;
  background: #102019;
}

.opx-topbar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 34px;
  gap: 6px;
  align-items: stretch;
  margin-bottom: 8px;
}

.opx-tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  margin-bottom: 0;
  padding: 3px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.8);
}

.opx-tab {
  height: 30px;
  min-width: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 650;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.opx-tab.is-active {
  background: #2fd17c;
  color: #04130a;
}

.opx-icon-button {
  box-sizing: border-box;
  width: 34px;
  height: 36px;
  border: 1px solid rgba(47, 209, 124, 0.36);
  border-radius: 8px;
  background: #111827;
  color: #93e4bd;
  cursor: pointer;
  font: inherit;
  font-size: 17px;
  font-weight: 700;
  line-height: 1;
}

.opx-icon-button:hover {
  border-color: rgba(47, 209, 124, 0.74);
  color: #bbf7d0;
}

.opx-state {
  margin: 0 0 8px;
  color: #93e4bd;
  font-size: 12px;
  line-height: 16px;
}

.opx-version-notice {
  display: grid;
  gap: 7px;
  margin: 0 0 8px;
  padding: 8px;
  border: 1px solid rgba(47, 209, 124, 0.42);
  border-radius: 7px;
  background: rgba(47, 209, 124, 0.1);
  color: #dcfce7;
}

.opx-version-notice[hidden] {
  display: none;
}

.opx-version-notice-title {
  color: #bbf7d0;
  font-size: 12px;
  font-weight: 800;
  line-height: 16px;
}

.opx-version-notice-body {
  color: #cbd5e1;
  font-size: 11px;
  line-height: 15px;
  overflow-wrap: anywhere;
}

.opx-version-notice-actions {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 54px;
  gap: 5px;
}

.opx-mini-button {
  box-sizing: border-box;
  min-width: 0;
  height: 28px;
  border: 0;
  border-radius: 6px;
  background: #2fd17c;
  color: #04130a;
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 750;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.opx-mini-button-secondary {
  border: 1px solid rgba(47, 209, 124, 0.34);
  background: rgba(15, 23, 42, 0.72);
  color: #93e4bd;
}

.opx-view {
  display: block;
}

.opx-view[hidden] {
  display: none;
}

.opx-empty-view {
  min-height: 84px;
  display: grid;
  place-items: center;
  border: 1px dashed rgba(148, 163, 184, 0.28);
  border-radius: 8px;
  color: #94a3b8;
  font-size: 13px;
}

.opx-input,
.opx-select,
.opx-textarea {
  box-sizing: border-box;
  width: 100%;
  height: 36px;
  margin: 0 0 8px;
  padding: 0 10px;
  border: 1px solid rgba(148, 163, 184, 0.32);
  border-radius: 6px;
  background: #111827;
  color: #e5f7ef;
  font: inherit;
  font-size: 13px;
  outline: none;
}

.opx-select {
  appearance: none;
}

.opx-textarea {
  min-height: 72px;
  max-height: 140px;
  padding: 9px 10px;
  resize: vertical;
  line-height: 18px;
}

.opx-input:focus,
.opx-select:focus,
.opx-textarea:focus {
  border-color: #2fd17c;
}

.opx-hint {
  margin: -2px 0 8px;
  color: #94a3b8;
  font-size: 11px;
  line-height: 15px;
}

.opx-hint.is-ok {
  color: #86efac;
}

.opx-summary {
  margin: 0 0 8px;
  padding: 7px 8px;
  border: 1px solid rgba(47, 209, 124, 0.28);
  border-radius: 6px;
  background: rgba(47, 209, 124, 0.08);
  color: #bbf7d0;
  font-size: 11px;
  line-height: 15px;
  word-break: break-word;
  white-space: pre-line;
}

.opx-diagnostics {
  box-sizing: border-box;
  width: 100%;
  margin: 0 0 8px;
  padding: 8px;
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.74);
  color: #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace;
  font-size: 11px;
  line-height: 16px;
  white-space: pre-wrap;
  word-break: break-word;
}

.opx-diagnostics[hidden] {
  display: none;
}

.opx-session-card {
  display: grid;
  gap: 5px;
  margin: 0 0 8px;
  padding: 8px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
}

.opx-session-row {
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr);
  gap: 6px;
  color: #94a3b8;
  font-size: 11px;
  line-height: 15px;
}

.opx-session-row strong {
  min-width: 0;
  color: #e5f7ef;
  font-weight: 600;
  word-break: break-word;
}

.opx-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 8px;
}

.opx-team-options[hidden] {
  display: none;
}

.opx-field {
  display: block;
  min-width: 0;
}

.opx-label {
  display: block;
  margin: 0 0 4px;
  color: #94a3b8;
  font-size: 11px;
  line-height: 14px;
}

.opx-token-textarea {
  min-height: 92px;
}

.opx-webmail-url {
  min-height: 54px;
  max-height: 96px;
}

.opx-output {
  min-height: 58px;
  resize: vertical;
}

.opx-button-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.opx-address-actions {
  grid-template-columns: minmax(0, 1fr);
}

.opx-button {
  box-sizing: border-box;
  width: 100%;
  height: 34px;
  margin: 0 0 10px;
  border: 0;
  border-radius: 6px;
  background: #2fd17c;
  color: #04130a;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
}

.opx-button-secondary {
  background: #182235;
  color: #93e4bd;
  border: 1px solid rgba(47, 209, 124, 0.36);
}

.opx-button:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.opx-status {
  min-height: 18px;
  color: #cbd5e1;
  font-size: 12px;
  line-height: 18px;
  word-break: break-word;
}

.opx-status[data-type="ok"] {
  color: #86efac;
}

.opx-status[data-type="error"] {
  color: #fca5a5;
}

.opx-settings-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: grid;
  place-items: start center;
  padding: 22px 10px;
  background: rgba(2, 6, 23, 0.58);
}

.opx-settings-overlay[hidden] {
  display: none;
}

.opx-settings-dialog {
  box-sizing: border-box;
  width: min(300px, calc(100vw - 52px));
  max-height: calc(100vh - 44px);
  overflow-y: auto;
  padding: 10px;
  border: 1px solid rgba(47, 209, 124, 0.38);
  border-radius: 8px;
  background: #0b1220;
  color: #e5f7ef;
  box-shadow: 0 20px 52px rgba(0, 0, 0, 0.42);
}

.opx-settings-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 0 0 10px;
  color: #bbf7d0;
  font-size: 14px;
  line-height: 18px;
}

.opx-settings-title {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}

.opx-version-badge {
  padding: 1px 6px;
  border: 1px solid rgba(47, 209, 124, 0.34);
  border-radius: 999px;
  background: rgba(47, 209, 124, 0.08);
  color: #93e4bd;
  font-size: 11px;
  font-weight: 700;
  line-height: 16px;
}

.opx-settings-header .opx-icon-button {
  width: 28px;
  height: 28px;
  font-size: 18px;
}

.opx-settings-dialog .opx-grid {
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
}

.opx-setting-item {
  margin: 0 0 8px;
  padding: 8px;
  border: 1px solid rgba(47, 209, 124, 0.22);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.54);
}

.opx-setting-item .opx-check-row {
  margin-bottom: 4px;
}

.opx-setting-description {
  margin-left: 26px;
  color: #94a3b8;
  font-size: 11px;
  line-height: 15px;
}

.opx-external-link-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  min-height: 34px;
  margin: 0 0 8px;
  padding: 8px 10px;
  border: 1px solid rgba(47, 209, 124, 0.34);
  border-radius: 6px;
  background: rgba(47, 209, 124, 0.1);
  color: #bbf7d0;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  text-align: left;
}

.opx-telegram-icon {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
}

.opx-external-link-button:hover {
  border-color: rgba(47, 209, 124, 0.7);
  background: rgba(47, 209, 124, 0.16);
  color: #dcfce7;
}

.opx-external-link-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.opx-check-row {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  gap: 8px;
  align-items: center;
  margin: 0 0 10px;
  color: #e5f7ef;
  cursor: pointer;
  font-size: 12px;
  line-height: 16px;
}

.opx-checkbox {
  width: 16px;
  height: 16px;
  accent-color: #2fd17c;
}

.opx-address-summary {
  min-height: 68px;
}

.opx-settings-buttons {
  margin-top: 2px;
}

.opx-section-title {
  margin: 10px 0 6px;
  color: #bbf7d0;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
}

.opx-copy-list {
  display: grid;
  gap: 5px;
}

.opx-copy-section {
  display: grid;
  gap: 5px;
  margin: 5px 0 1px;
}

.opx-copy-section-title {
  color: #93e4bd;
  font-size: 11px;
  font-weight: 700;
  line-height: 15px;
}

.opx-copy-section-body {
  display: grid;
  gap: 5px;
}

.opx-accordion-section {
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.56);
}

.opx-accordion-section summary {
  padding: 7px 8px;
  color: #93e4bd;
  cursor: pointer;
  font-size: 11px;
  font-weight: 700;
  line-height: 15px;
  list-style-position: inside;
}

.opx-accordion-section .opx-copy-section-body {
  padding: 0 6px 6px;
}

.opx-copy-row,
.opx-empty-inline {
  box-sizing: border-box;
  width: 100%;
  min-height: 30px;
  padding: 7px 8px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
  color: #cbd5e1;
  font: inherit;
  font-size: 11px;
  line-height: 15px;
  text-align: left;
  word-break: break-word;
}

.opx-copy-row {
  cursor: pointer;
}

.opx-copy-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 4px;
  align-items: start;
}

.opx-copy-row:hover {
  border-color: rgba(47, 209, 124, 0.48);
  color: #e5f7ef;
}

.opx-copy-row.is-copied {
  border-color: rgba(47, 209, 124, 0.72);
  background: rgba(47, 209, 124, 0.12);
}

.opx-copy-label {
  color: #94a3b8;
  white-space: nowrap;
}

.opx-copy-row strong {
  min-width: 0;
  color: #e5f7ef;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.opx-copy-feedback {
  align-self: start;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(47, 209, 124, 0.16);
  color: #86efac !important;
  font-size: 10px;
  font-weight: 700;
  line-height: 14px;
  white-space: nowrap;
}

.opx-copy-feedback[hidden] {
  display: none;
}

.opx-empty-inline {
  color: #94a3b8;
  border-style: dashed;
}

.opx-sms-input {
  min-height: 88px;
}

.opx-sms-actions {
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.86fr) minmax(0, 0.86fr);
}

.opx-sms-targets {
  display: grid;
  gap: 6px;
}

.opx-sms-target-row {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
  min-height: 44px;
  padding: 7px 8px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
}

.opx-sms-target-row[data-status="found"] {
  border-color: rgba(47, 209, 124, 0.5);
  background: rgba(47, 209, 124, 0.1);
}

.opx-sms-target-row[data-status="error"] {
  border-color: rgba(248, 113, 113, 0.42);
  background: rgba(127, 29, 29, 0.2);
}

.opx-sms-target-main {
  min-width: 0;
  display: grid;
  gap: 2px;
}

.opx-sms-target-main strong,
.opx-sms-target-main span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.opx-sms-target-main strong {
  color: #e5f7ef;
  font-size: 12px;
  line-height: 16px;
}

.opx-sms-target-main span {
  color: #94a3b8;
  font-size: 11px;
  line-height: 15px;
}

.opx-sms-code-chip {
  box-sizing: border-box;
  min-width: 56px;
  max-width: 92px;
  min-height: 28px;
  padding: 4px 8px;
  border: 1px solid rgba(47, 209, 124, 0.44);
  border-radius: 999px;
  background: #182235;
  color: #bbf7d0;
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.opx-sms-code-chip:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.opx-sms-code-chip.is-copied {
  background: #2fd17c;
  color: #04130a;
}

.opx-sms-table {
  display: grid;
  gap: 5px;
}

.opx-sms-table-row {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(64px, 0.8fr) 62px;
  gap: 6px;
  align-items: center;
  min-height: 32px;
  padding: 5px 6px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.58);
}

.opx-sms-table-head {
  min-height: 24px;
  background: transparent;
  border-color: transparent;
  color: #93e4bd;
  font-weight: 700;
}

.opx-sms-table-cell {
  min-width: 0;
  color: #cbd5e1;
  font-size: 11px;
  line-height: 15px;
  overflow-wrap: anywhere;
}

@media (max-height: 640px) {
  .opx-shell {
    top: 12px;
    max-height: calc(100vh - 24px);
  }

  .opx-panel {
    max-height: calc(100vh - 24px);
  }
}
`;function $o(e,t){e.innerHTML=``,es(e);let n=document.createElement(`style`);n.textContent=Qo;let r=document.createElement(`div`);r.className=`opx-shell`;let i=document.createElement(`button`);i.className=`opx-collapse-toggle`,i.type=`button`,i.textContent=`收起`,i.title=`收起侧边栏`,i.setAttribute(`aria-expanded`,`true`);let a=document.createElement(`div`);a.className=`opx-resize-handle`,a.title=`拖动调整面板宽度，双击恢复默认宽度`,a.setAttribute(`role`,`separator`),a.setAttribute(`aria-orientation`,`vertical`),a.setAttribute(`aria-label`,`调整面板宽度`);let o=document.createElement(`aside`);o.className=`opx-panel`;let s=document.createElement(`div`);s.className=`opx-topbar`;let c=document.createElement(`div`);c.className=`opx-tabs`;let l=rs(`register`,`注册`),u=rs(`link`,`提链接`),d=rs(`address`,`地址`),f=rs(`sms`,`接码`);c.append(l,u,d,f);let p=document.createElement(`button`);p.className=`opx-icon-button`,p.type=`button`,p.textContent=`⚙`,p.title=`打开设置`,p.setAttribute(`aria-label`,`打开设置`);let m=document.createElement(`div`);m.className=`opx-state`;let h=ns(),g=ns(),_=ns(),v=ns(),y={register:fo(h,t),link:Ia(g),address:ua(_),sms:Vo(v)},b=Yo(),x=No({onVersionChecked:()=>b.update(!0)}),S=`register`,C=320,w=!1,T=e=>{C=He(e),r.style.setProperty(`--opx-panel-width`,`${C}px`)},E=e=>{r.classList.toggle(`is-collapsed`,e),i.textContent=e?`展开`:`收起`,i.title=e?`展开侧边栏`:`收起侧边栏`,i.setAttribute(`aria-expanded`,e?`false`:`true`)},D=async e=>{Ve(e)&&(S=e,await Me(e),ee(),await y[e].onShow?.(),await O())},ee=()=>{for(let e of[l,u,d,f])e.classList.toggle(`is-active`,e.dataset.tab===S);h.hidden=S!==`register`,g.hidden=S!==`link`,_.hidden=S!==`address`,v.hidden=S!==`sms`},O=async()=>{let e=await N();S=e.activeTab,E(e.panelCollapsed),w||T(e.panelWidth),ee(),m.textContent=ts(S,t),await y[S].update()};l.addEventListener(`click`,()=>void D(`register`)),u.addEventListener(`click`,()=>void D(`link`)),d.addEventListener(`click`,()=>void D(`address`)),f.addEventListener(`click`,()=>void D(`sms`)),p.addEventListener(`click`,()=>x.open()),i.addEventListener(`click`,()=>{let e=!r.classList.contains(`is-collapsed`);E(e),Ne(e)}),a.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation(),w=!0,r.classList.add(`is-resizing`),a.setPointerCapture(e.pointerId);let t=e.clientX,n=C,i=e=>{T(n-(e.clientX-t))},o=()=>{w=!1,r.classList.remove(`is-resizing`),window.removeEventListener(`pointermove`,i,!0),window.removeEventListener(`pointerup`,o,!0),Pe(C)};window.addEventListener(`pointermove`,i,!0),window.addEventListener(`pointerup`,o,!0)}),a.addEventListener(`dblclick`,()=>{T(320),Pe(320)}),s.append(c,p),o.append(s,b.element,m,h,g,_,v,x.element),r.append(i,a,o),e.append(n,r),window.setInterval(()=>void O(),1e3),window.setTimeout(()=>void b.update(),800),O().then(()=>{y[S].onShow?.()})}function es(e){for(let t of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`,`dblclick`,`keydown`,`keypress`,`keyup`,`beforeinput`,`input`,`compositionstart`,`compositionupdate`,`compositionend`,`paste`,`wheel`])e.addEventListener(t,e=>{e.stopPropagation()})}function ts(e,t){return e===`register`?t.getPageState().label:e===`link`?`提链接：ChatGPT session`:e===`address`?`地址：随机资料`:`接码：短信验证码`}function ns(){let e=document.createElement(`section`);return e.className=`opx-view`,e}function rs(e,t){let n=document.createElement(`button`);return n.className=`opx-tab`,n.type=`button`,n.dataset.tab=e,n.textContent=t,n}var is=`opx-assistant-root`;function as(){if(document.getElementById(is))return;let e=document.createElement(`div`);e.id=is,e.style.position=`fixed`,e.style.inset=`0`,e.style.zIndex=`2147483647`,e.style.pointerEvents=`none`,document.documentElement.append(e);let t=e.attachShadow({mode:`open`}),n=Rt();$o(t,n),n.autoRunForCurrentPage()}var os=`__opx_assistant_content_loaded__`,ss=e({matches:[`https://chatgpt.com/*`,`https://auth.openai.com/*`,`https://pay.openai.com/*`,`https://www.paypal.com/*`,`https://paypal.com/*`,`https://duckduckgo.com/email/settings/autofill*`],allFrames:!0,runAt:`document_idle`,registration:`manifest`,main(){let e=globalThis;if(as(),!e[os]){e[os]=!0,window.setInterval(()=>as(),1e3);try{Rn()}catch(e){console.warn(`[OPX] pay autofill init failed`,e)}try{Mr()}catch(e){console.warn(`[OPX] PayPal autofill init failed`,e)}try{ct()}catch(e){console.warn(`[OPX] Duck autofill init failed`,e)}}}}),cs={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)},ls=class e extends Event{static EVENT_NAME=us(`wxt:locationchange`);constructor(t,n){super(e.EVENT_NAME,{}),this.newUrl=t,this.oldUrl=n}};function us(e){return`${t?.runtime?.id}:content:${e}`}var ds=typeof globalThis.navigation?.addEventListener==`function`;function fs(e){let t,n=!1;return{run(){n||(n=!0,t=new URL(location.href),ds?globalThis.navigation.addEventListener(`navigate`,e=>{let n=new URL(e.destination.url);n.href!==t.href&&(window.dispatchEvent(new ls(n,t)),t=n)},{signal:e.signal}):e.setInterval(()=>{let e=new URL(location.href);e.href!==t.href&&(window.dispatchEvent(new ls(e,t)),t=e)},1e3))}}}var ps=class e{static SCRIPT_STARTED_MESSAGE_TYPE=us(`wxt:content-script-started`);id;abortController;locationWatcher=fs(this);constructor(e,t){this.contentScriptName=e,this.options=t,this.id=Math.random().toString(36).slice(2),this.abortController=new AbortController,this.stopOldScripts(),this.listenForNewerScripts()}get signal(){return this.abortController.signal}abort(e){return this.abortController.abort(e)}get isInvalid(){return t.runtime?.id??this.notifyInvalidated(),this.signal.aborted}get isValid(){return!this.isInvalid}onInvalidated(e){return this.signal.addEventListener(`abort`,e),()=>this.signal.removeEventListener(`abort`,e)}block(){return new Promise(()=>{})}setInterval(e,t){let n=setInterval(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearInterval(n)),n}setTimeout(e,t){let n=setTimeout(()=>{this.isValid&&e()},t);return this.onInvalidated(()=>clearTimeout(n)),n}requestAnimationFrame(e){let t=requestAnimationFrame((...t)=>{this.isValid&&e(...t)});return this.onInvalidated(()=>cancelAnimationFrame(t)),t}requestIdleCallback(e,t){let n=requestIdleCallback((...t)=>{this.signal.aborted||e(...t)},t);return this.onInvalidated(()=>cancelIdleCallback(n)),n}addEventListener(e,t,n,r){t===`wxt:locationchange`&&this.isValid&&this.locationWatcher.run(),e.addEventListener?.(t.startsWith(`wxt:`)?us(t):t,n,{...r,signal:this.signal})}notifyInvalidated(){this.abort(`Content script context invalidated`),cs.debug(`Content script "${this.contentScriptName}" context invalidated`)}stopOldScripts(){document.dispatchEvent(new CustomEvent(e.SCRIPT_STARTED_MESSAGE_TYPE,{detail:{contentScriptName:this.contentScriptName,messageId:this.id}})),this.options?.noScriptStartedPostMessage||window.postMessage({type:e.SCRIPT_STARTED_MESSAGE_TYPE,contentScriptName:this.contentScriptName,messageId:this.id},`*`)}verifyScriptStartedEvent(e){let t=e.detail?.contentScriptName===this.contentScriptName,n=e.detail?.messageId===this.id;return t&&!n}listenForNewerScripts(){let t=e=>{!(e instanceof CustomEvent)||!this.verifyScriptStartedEvent(e)||this.notifyInvalidated()};document.addEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t),this.onInvalidated(()=>document.removeEventListener(e.SCRIPT_STARTED_MESSAGE_TYPE,t))}},ms={debug:(...e)=>([...e],void 0),log:(...e)=>([...e],void 0),warn:(...e)=>([...e],void 0),error:(...e)=>([...e],void 0)};return(async()=>{try{let{main:e,...t}=ss;return await e(new ps(`content`,t))}catch(e){throw ms.error(`The content script "content" crashed on startup!`,e),e}})()})();
content;