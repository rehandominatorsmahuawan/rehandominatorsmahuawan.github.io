(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const Q={versionName:"1.3.1",versionCode:6},gi="https://rehandominatorsmahuawan.github.io/metadata.json",yo="https://rehandominatorsmahuawan.github.io/version.json",go="https://rehandominatorsmahuawan.github.io/ota/manifest.json",vo=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],_a={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function vi(e=""){const t=String(e||"").trim();if(!t)return"";const n=t.toLowerCase();return Object.prototype.hasOwnProperty.call(_a,n)?_a[n]:t}function Jn(e="0.0.0",t="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(e),i=n(t),a=Math.max(r.length,i.length,3);for(let s=0;s<a;s++){const o=r[s]||0,l=i[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const O={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:Q.versionName,metadataUrl:gi,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},we={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Qn={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},Fe=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((e,t)=>{var n,r;return{id:e[0],name:e[1],role:e[2],detail:e[3],jersey:e[4],image:"",nick:((n=Qn[e[0]])==null?void 0:n.nick)||"",bio:((r=Qn[e[0]])==null?void 0:r.bio)||"",socials:[],order:t+1,_docId:e[0]}}),jt=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Gt=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function $(e=""){const t=String(e??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!t)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=t.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,i=>n[i]||i);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,s,o,l)=>{var u;const c=((u=l.slice(o).match(/^[a-z]+/i))==null?void 0:u[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function p(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function he(e=""){const t=String(e||"").trim();return/^https?:\/\//i.test(t)?t:""}function Lt(e=""){const t=String(e||"").trim();return!!(!t||/^data:image\/svg\+xml/i.test(t)||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(t))}function Pr(e,t=""){const n=String(e||"").trim();return Lt(n)?t&&!Lt(t)?t:O.logoPath:n}async function wo(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var ht;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(ht||(ht={}));class Fn extends Error{constructor(t,n,r){super(t),this.message=t,this.code=n,this.data=r}}const So=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},_o=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t!==null?t.name:So(e),a=()=>i()!=="web",s=d=>{const h=c.get(d);return!!(h!=null&&h.platforms.has(i())||o(d))},o=d=>{var h;return(h=n.PluginHeaders)===null||h===void 0?void 0:h.find(m=>m.name===d)},l=d=>e.console.error(d),c=new Map,u=(d,h={})=>{const m=c.get(d);if(m)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),m.proxy;const b=i(),S=o(d);let v;const y=async()=>(!v&&b in h?v=typeof h[b]=="function"?v=await h[b]():v=h[b]:t!==null&&!v&&"web"in h&&(v=typeof h.web=="function"?v=await h.web():v=h.web),v),_=(A,H)=>{var V,F;if(S){const E=S==null?void 0:S.methods.find(U=>H===U.name);if(E)return E.rtype==="promise"?U=>n.nativePromise(d,H.toString(),U):(U,W)=>n.nativeCallback(d,H.toString(),U,W);if(A)return(V=A[H])===null||V===void 0?void 0:V.bind(A)}else{if(A)return(F=A[H])===null||F===void 0?void 0:F.bind(A);throw new Fn(`"${d}" plugin is not implemented on ${b}`,ht.Unimplemented)}},k=A=>{let H;const V=(...F)=>{const E=y().then(U=>{const W=_(U,A);if(W){const P=W(...F);return H=P==null?void 0:P.remove,P}else throw new Fn(`"${d}.${A}()" is not implemented on ${b}`,ht.Unimplemented)});return A==="addListener"&&(E.remove=async()=>H()),E};return V.toString=()=>`${A.toString()}() { [capacitor code] }`,Object.defineProperty(V,"name",{value:A,writable:!1,configurable:!1}),V},x=k("addListener"),M=k("removeListener"),C=(A,H)=>{const V=x({eventName:A},H).then(U=>U),F=async()=>{const U=await V;await M({eventName:A,callbackId:U})},E=new Promise(U=>V.then(()=>U({remove:F})));return E.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await F()},E},N=new Proxy({},{get(A,H){switch(H){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return S?C:x;case"removeListener":return M;default:return k(H)}}});return r[d]=N,c.set(d,{name:d,proxy:N,platforms:new Set([...Object.keys(h),...S?[b]:[]])}),N};return n.convertFileSrc||(n.convertFileSrc=d=>d),n.getPlatform=i,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=s,n.registerPlugin=u,n.Exception=Fn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},$o=e=>e.Capacitor=_o(e),le=$o(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ne=le.registerPlugin;class Mr{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(n);const a=this.windowListeners[t];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,r){const i=this.listeners[t];if(!i){if(r){let a=this.retainedEventArguments[t];a||(a=[]),a.push(n),this.retainedEventArguments[t]=a}return}i.forEach(a=>a(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(t="not implemented"){return new le.Exception(t,ht.Unimplemented)}unavailable(t="not available"){return new le.Exception(t,ht.Unavailable)}async removeListener(t,n){const r=this.listeners[t];if(!r)return;const i=r.indexOf(n);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(r=>{this.notifyListeners(t,r)}))}}const $a=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ka=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ko extends Mr{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[i,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=ka(i).trim(),a=ka(a).trim(),n[i]=a}),n}async setCookie(t){try{const n=$a(t.key),r=$a(t.value),i=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",a=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${r||""}${i}; path=${a}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}Ne("CapacitorCookies",{web:()=>new ko});const xo=async e=>new Promise((t,n)=>{const r=new FileReader;r.onload=()=>{const i=r.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>n(i),r.readAsDataURL(e)}),Po=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,a,s)=>(i[a]=e[t[s]],i),{})},Mo=(e,t=!0)=>e?Object.entries(e).reduce((r,i)=>{const[a,s]=i;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${a}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(s):s,l=`${a}=${o}`),`${r}&${l}`},"").substr(1):null,Ao=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=Po(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[s,o]of Object.entries(e.data||{}))a.set(s,o);n.body=a.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const a=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{a.append(l,o)});else for(const o of Object.keys(e.data))a.append(o,e.data[o]);n.body=a;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class Co extends Mr{async request(t){const n=Ao(t,t.webFetchExtra),r=Mo(t.params,t.shouldEncodeUrlParams),i=r?`${t.url}?${r}`:t.url,a=await fetch(i,n),s=a.headers.get("content-type")||"";let{responseType:o="text"}=a.ok?t:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await a.blob(),l=await xo(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const u={};return a.headers.forEach((d,h)=>{u[h]=d}),{data:l,headers:u,status:a.status,url:a.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}Ne("CapacitorHttp",{web:()=>new Co});var xa;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(xa||(xa={}));var Pa;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(Pa||(Pa={}));class Ro extends Mr{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ne("SystemBars",{web:()=>new Ro});const Eo="modulepreload",To=function(e,t){return new URL(e,t).href},Ma={},Ar=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){let s=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=s(n.map(u=>{if(u=To(u,r),u in Ma)return;Ma[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!r)for(let S=o.length-1;S>=0;S--){const v=o[S];if(v.href===u&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const b=document.createElement("link");if(b.rel=d?"stylesheet":Eo,d||(b.as="script"),b.crossOrigin="",b.href=u,c&&b.setAttribute("nonce",c),document.head.appendChild(b),d)return new Promise((S,v)=>{b.addEventListener("load",S),b.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return i.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Cr=Ne("App",{web:()=>Ar(()=>import("./web-BZN11RGE.js"),[],import.meta.url).then(e=>new e.AppWeb)});var dn;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(dn||(dn={}));var Aa;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Aa||(Aa={}));const Hn=Ne("StatusBar"),Lo=Ne("SplashScreen",{web:()=>Ar(()=>import("./web-Dkx7SvvY.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Ca;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Ca||(Ca={}));var Ra;(function(e){e.Body="body",e.Ionic="ionic",e.Native="native",e.None="none"})(Ra||(Ra={}));const Ea=Ne("Keyboard"),wi=Ne("Browser",{web:()=>Ar(()=>import("./web-Bc9nwFPe.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),ue=le.isNativePlatform()?Ne("RdmUpdater"):null;let Ta=!1,st=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),st=e,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Se(){return le.isNativePlatform()&&le.getPlatform()==="android"}function He(){return le.isNativePlatform()}function Si(){return!le.isNativePlatform()&&!!st}async function No(){if(!st)return!1;try{await st.prompt();const e=await st.userChoice;if((e==null?void 0:e.outcome)==="accepted")return st=null,!0}catch{}return!1}async function _i(e="crimson"){const t=e==="night"||e==="carbon"||e==="floodlight"?"floodlight":e==="emerald"?"emerald":e==="royal"?"royal":"crimson",n={crimson:"#F6F5F0",floodlight:"#070A0F",royal:"#F4F6FA",emerald:"#F4F7F5"},r=n[t]||n.crimson,i=document.getElementById("rdmThemeMeta");if(i&&(i.content=r),!!le.isNativePlatform())try{await Hn.setOverlaysWebView({overlay:!1}),await Hn.setBackgroundColor({color:r}),await Hn.setStyle({style:t==="floodlight"?dn.Dark:dn.Light})}catch{}}async function Do(e){const t=localStorage.getItem("rdm-app-theme")||"crimson";if(await _i(t),le.isNativePlatform()){try{Ea.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Ea.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!Ta&&typeof e=="function"){Ta=!0;try{Cr.addListener("backButton",({canGoBack:n})=>{e({canGoBack:n})})}catch{}}}}async function Zt(){if(le.isNativePlatform())try{await Lo.hide({fadeOutDuration:220})}catch{}}async function Io(){if(le.isNativePlatform())try{await Cr.exitApp()}catch{}}async function $i(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(le.isNativePlatform())try{return await wi.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function ki(){if(!Se()||!ue)return null;try{return await ue.getVersionInfo()}catch{return null}}async function Oo(){if(!Se()||!ue)return!1;try{const e=await ue.canInstallPackages();return!!(e!=null&&e.allowed)}catch{return!1}}async function Bo(){if(!Se()||!ue)return!1;try{const e=await ue.openInstallPermissionSettings();return!!(e!=null&&e.opened)}catch{return!1}}async function Uo(e){if(!Se()||!ue)return{updated:!1};try{return await ue.checkAndApplyOta({manifestUrl:e})}catch(t){return{updated:!1,error:(t==null?void 0:t.message)||"OTA check failed"}}}async function Fo(e){const t=String(e).trim();if(!/^https:\/\//i.test(t))throw new Error("HTTPS APK download URL is required.");if(!Se()||!ue)throw new Error("Native APK updater is only available inside the Android app.");return await ue.downloadAndInstallApk({url:t})}function Ho(e){if(!Se()||!ue||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=ue.addListener("apkDownloadProgress",i=>{n||e(i||{})});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else t=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}function Vo(e){if(!le.isNativePlatform()||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=Cr.addListener("appStateChange",({isActive:i})=>{i&&!n&&e()});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else t=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}async function xi(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(Se()&&ue)return await ue.downloadAndInstallApk({url:t});if(le.isNativePlatform())try{return await wi.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}const Nt=gi;function Zn(e,t){const n=String(e||"").trim();return/^https?:\/\//i.test(n)?n:t}function Dt(e){const t=Number(e);return Number.isInteger(t)&&t>0?t:0}function qo(e,t){const n=String(e||"").trim()||"0.0.0",r=Dt(t);return`rdm-dismiss-update-${n}-${r}`}function Wo(e,t={}){var l,c;if(!e||typeof e!="object")return null;const n=e.versionCode??e.apkVersionCode??e.androidVersionCode??e.appVersionCode??((l=e.version)==null?void 0:l.versionCode),r=Dt(n),i=e.versionName??e.apkVersionName??e.appVersion??((c=e.version)==null?void 0:c.versionName),a=String(i||"").trim();if(!r&&!a)return null;const s=String(t.versionName||Q.versionName).trim(),o=Dt(t.versionCode)||Q.versionCode;return{versionCode:r||o,versionName:a||s,apkDownloadUrl:Zn(e.apkDownloadUrl||e.downloadUrl||e.apkUrl,t.apkDownloadUrl||O.apkDownloadUrl),apkReleasesUrl:Zn(e.apkReleasesUrl||e.releasesUrl,t.apkReleasesUrl||O.apkReleasesUrl),notes:String(e.notes||e.updateNotes||"").trim(),forceUpdate:!!e.forceUpdate,source:"metadata.json"}}function jo({metadataUrl:e=Nt,isNative:t=He(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:i=Date.now()}={}){const a=Zn(e,Nt),s=c=>`${c}${c.includes("?")?"&":"?"}t=${i}`,o=[];return!(t||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||t&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(a)),[...new Set(o)]}async function Pi({metadataUrl:e=Nt,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=He(),fallback:i=Q}={}){if(typeof t!="function")return null;const a=jo({metadataUrl:e,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of a)try{const c=await t(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const u=await c.json(),d=Wo(u,i);if(d)return{...d,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Mi({installedVersionCode:e=Q.versionCode,installedVersionName:t=Q.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const i=Number(e)||0,a=Number(n)||0;if(a>0&&i>0){if(a>i)return!0;if(a<i)return!1}return r&&t?Jn(t,r)<0:!1}async function Go({metadataUrl:e=Nt,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=ki,installedFallback:i=Q,isNative:a=He()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=Dt(s==null?void 0:s.versionCode)||Dt(i==null?void 0:i.versionCode)||Q.versionCode,l=String((s==null?void 0:s.versionName)||(i==null?void 0:i.versionName)||Q.versionName).trim(),c=await Pi({metadataUrl:e,fetchImpl:t,timeoutMs:n,isNative:a,fallback:{versionCode:o,versionName:l,apkDownloadUrl:O.apkDownloadUrl,apkReleasesUrl:O.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Mi({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Nt}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:O.apkDownloadUrl,releasesUrl:O.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function zo(e,t=typeof sessionStorage<"u"?sessionStorage:null){if(!e||!t)return!1;try{const n=qo(e.latestVersion||e.latestVersionName,e.latestCode||e.latestVersionCode),r=`rdm-dismiss-update-${e.latestVersion||e.latestVersionName}`;return t.getItem(n)==="1"||t.getItem(r)==="1"}catch{return!1}}async function Ko({checkResult:e=null,forcePrompt:t=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...i}={}){const a=e||await Go(i);return!a||!a.hasUpdate?{prompted:!1,result:a}:!t&&!a.forceUpdate&&zo(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Xo="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",er="rdm_apk_admin_unlocked_v1",tr="rdm_apk_player_unlocked_v1",Ai={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Yo(e){function t(d,h){return d>>>h|d<<32-h}const n=Math.pow,r=n(2,32);let i="";const a=[],s=e.length*8,o=[],l=[];let c=0;const u={};for(let d=2;c<64;d++)if(!u[d]){for(let h=0;h<313;h+=d)u[h]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let d=0;d<e.length;d++){const h=e.charCodeAt(d);a[d>>2]|=h<<(3-d)%4*8}a[a.length]=s/r|0,a[a.length]=s;for(let d=0;d<a.length;){const h=a.slice(d,d+=16),m=o.slice(0);for(let b=0;b<64;b++){const S=h[b-15],v=h[b-2],y=o[0],_=o[4],k=o[7]+(t(_,6)^t(_,11)^t(_,25))+(_&o[5]^~_&o[6])+l[b]+(h[b]=b<16?h[b]:h[b-16]+(t(S,7)^t(S,18)^S>>>3)+h[b-7]+(t(v,17)^t(v,19)^v>>>10)|0),x=(t(y,2)^t(y,13)^t(y,22))+(y&o[1]^y&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+k|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=k+x|0}for(let b=0;b<8;b++)o[b]=o[b]+m[b]|0}for(let d=0;d<8;d++)for(let h=3;h+1;h--){const m=o[d]>>h*8&255;i+=(m<16?0:"")+m.toString(16)}return i}async function nr(e){var r,i;const t=String(e??"");try{if((i=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&i.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(a),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return Yo(n)}function Jo(){try{return localStorage.getItem(er)==="1"}catch{return!1}}function Rr(e){try{e?localStorage.setItem(er,"1"):localStorage.removeItem(er)}catch{}}function Qo(){try{const e=String(localStorage.getItem(tr)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Ai,e)?e:null}catch{return null}}function zt(e){try{e?localStorage.setItem(tr,String(e).trim().toUpperCase()):localStorage.removeItem(tr)}catch{}}function qe(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function ye(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function fe(){var e,t,n,r;return((r=(n=(t=(e=window.firebase)==null?void 0:e.firestore)==null?void 0:t.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}function Re(e){const t={};if(!e||typeof e!="object")return t;for(const[n,r]of Object.entries(e))n==="_docId"||n==="_profileUid"||n==="_col"||r!=null&&(t[n]=r);return t}function ft(e){const t=String((e==null?void 0:e.code)||""),n=String((e==null?void 0:e.message)||"");return t==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function De(e){if(ft(e)){const t=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return t.code="permission-denied",t}return e instanceof Error?e:new Error(String((e==null?void 0:e.message)||"Sync failed"))}const oe=e=>({...e.data(),_docId:e.id}),f={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Jo(),apkPlayerId:Qo(),user:null,account:null,role:"guest",playerId:null,brandLogo:O.logoPath,apkDownloadUrl:O.apkDownloadUrl,apkReleasesUrl:O.apkReleasesUrl,appVersion:Q.versionName,appVersionCode:Q.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:Fe.map(e=>({...e})),matches:[],news:[],updates:[],honours:jt.map(e=>({...e})),gallery:[],socials:Gt.map(e=>({...e})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function Xe(){return!!(f.user&&f.account&&f.account.active===!0&&f.account.role==="admin"&&f.role==="admin")}function Z(){return!!(Xe()||f.apkAdminUnlocked)}function Er(e=""){return!(f.user&&f.account&&f.account.active===!0&&f.role==="player"&&f.playerId)?!1:e?f.playerId===e:!0}function We(){return Er()?f.playerId:f.apkPlayerId?f.apkPlayerId:null}function St(e=""){const t=We();return t?e?t===e:!0:!1}function Ci(){const e=We();return e&&f.players.find(t=>t.id===e)||null}function Zo(e,t,n){const r=new Map(Fe.map((l,c)=>[l.id,c+1])),i=new Map(Fe.map(l=>[l.id,l]));let a;e.length>0?(a=e.map(l=>{const c=i.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Lt(l.image)?"":l.image||"",nick:"",bio:"",socials:[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_docId:l._docId||l.id}}),Fe.forEach(l=>{a.some(c=>c.id===l.id)||a.push({...l})})):a=Fe.map(l=>({...l})),a.sort((l,c)=>(l.order||999)-(c.order||999));const s=l=>{var c,u;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((u=l==null?void 0:l.updatedAt)==null?void 0:u.seconds)=="number"?l.updatedAt.seconds*1e3:0};return[...t].sort((l,c)=>{const u=s(l)-s(c);if(u!==0)return u;const d=n&&l._docId===n?1:0,h=n&&c._docId===n?1:0;return d-h}).forEach(l=>{const c=a.find(u=>u.id===l.playerId);c&&("jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Lt(l.image)?"":String(l.image)),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId)}),a.forEach(l=>{const c=Qn[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),a.filter(l=>l.active!==!1)}let Tr=[],Lr=[],it=[];function rr(){var t,n;const e=((n=(t=qe())==null?void 0:t.currentUser)==null?void 0:n.uid)||"";f.players=Zo(Tr,Lr,e)}function el(e){const t=ye();if(!t)return()=>{};it.forEach(a=>{try{a()}catch{}}),it=[];let n=null;const r=()=>{typeof e=="function"&&(clearTimeout(n),n=setTimeout(()=>{f.ready=!0,e()},50))},i=(a,s)=>{try{const o=t.collection(a).onSnapshot(l=>{s(l.docs.map(oe)),r()},()=>{});it.push(o)}catch{}};i("TeamPlayers",a=>{Tr=a,rr()}),i("PlayerProfiles",a=>{Lr=a,rr()}),i("Matches",a=>{if(f.matches=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),i("News",a=>{f.news=a.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),i("Honours",a=>{f.honours=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):jt.map(s=>({...s}))}),i("Gallery",a=>{f.gallery=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Socials",a=>{f.socials=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):Gt.map(s=>({...s}))}),i("PlayerStats",a=>{f.stats=a}),i("Achievements",a=>{f.achievements=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Availability",a=>{f.availability=a}),i("PlayingXI",a=>{f.lineups=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("TeamRecords",a=>{f.records=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Tournaments",a=>{f.tournaments=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Opponents",a=>{f.opponents=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Updates",a=>{f.updates=a.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const a=t.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(Li(s.data()||{}),r())},()=>{});it.push(a)}catch{}return()=>{clearTimeout(n),it.forEach(a=>{try{a()}catch{}}),it=[]}}async function pe(){const e=ye();if(!e)return f.loadError="Firebase is unavailable. Check your internet connection and retry.",f.ready=!0,!1;f.loadingData=!0,f.loadError="";try{const[t,n,r,i,a,s,o,l,c,u,d,h,m,b,S]=await Promise.all([e.collection("TeamPlayers").get(),e.collection("Matches").get(),e.collection("News").get(),e.collection("Honours").get(),e.collection("Gallery").get(),e.collection("Socials").get(),e.collection("PlayerProfiles").get(),e.collection("PlayerStats").get(),e.collection("Achievements").get(),e.collection("Availability").get(),e.collection("PlayingXI").get(),e.collection("TeamRecords").get(),e.collection("Tournaments").get(),e.collection("Opponents").get(),e.collection("Updates").get()]);Tr=t.docs.map(oe),Lr=o.docs.map(oe),rr(),f.matches=n.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.news=r.docs.map(oe).sort((v,y)=>(y.pinned?1:0)-(v.pinned?1:0)||(y.createdMs||0)-(v.createdMs||0)),f.honours=i.empty?jt.map(v=>({...v})):i.docs.map(oe).sort((v,y)=>(v.order||999)-(y.order||999)),f.gallery=a.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.socials=s.empty?Gt.map(v=>({...v})):s.docs.map(oe).sort((v,y)=>(v.order||999)-(y.order||999)),f.stats=l.docs.map(oe),f.achievements=c.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.availability=u.docs.map(oe),f.lineups=d.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.records=h.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.tournaments=m.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.opponents=b.docs.map(oe).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),f.updates=S.docs.filter(v=>v.id!=="_news_updates_swap_v1").map(oe).sort((v,y)=>(y.pinned?1:0)-(v.pinned?1:0)||(y.createdMs||0)-(v.createdMs||0));try{const v=await e.collection("BrandSettings").doc("main").get();v.exists&&Li(v.data()||{})}catch{f.brandLogo=O.logoPath}return f.ready=!0,!0}catch(t){return console.error("Club data load failed",t),f.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",f.ready=!0,!1}finally{f.loadingData=!1}}async function Nr(e){var r,i,a,s;const t=qe(),n=ye();if(!e||!n)return f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(e.uid).get();if(!o.exists)return await((r=t==null?void 0:t.signOut)==null?void 0:r.call(t)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((i=t==null?void 0:t.signOut)==null?void 0:i.call(t)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return f.user=e,f.account=l,f.role="admin",f.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(f.players.some(d=>d.id===c)||Fe.some(d=>d.id===c))?(f.user=e,f.account=l,f.role="player",f.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=t==null?void 0:t.signOut)==null?void 0:a.call(t)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=t==null?void 0:t.signOut)==null?void 0:s.call(t)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function Dr(e,t){const n=qe();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=vi(e),i=String(t||"");if(!r||!i)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,i),s=await Nr(a.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await pe(),s}async function tl(e){const t=String(e||"");if(!t){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await nr(t);if(!(n?n===Xo:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}f.apkAdminUnlocked=!0,f.role="admin",Rr(!0);let i=Xe();const a=qe();if(a&&!i)for(const s of vo)try{const o=await a.signInWithEmailAndPassword(s,t),l=await Nr(o.user);if(l.ok&&l.role==="admin"){i=!0;break}}catch{}try{await pe()}catch{}return{ok:!0,role:"admin",cloudSynced:i}}async function nl(e,t){const n=String(e).trim().toUpperCase(),r=Ai[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const i=String(t||""),a=i.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await nr(i),o=a!==i?await nr(a):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}f.apkPlayerId=n,zt(n),Z()||(f.role="player",f.playerId=n);try{await pe()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:Er(n)}}async function rl(e,t){const n=await Dr(e,t);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const i=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw i.code="NOT_PLAYER_ACCOUNT",i}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return f.apkPlayerId=n.playerId,zt(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function al(e,t){const n=await Dr(e,t);if(n.role!=="admin"){await Ei();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return f.apkAdminUnlocked=!0,f.role="admin",Rr(!0),n}async function il(e){const t=qe();if(!t)throw new Error("FIREBASE_UNAVAILABLE");const n=vi(e);if(!n)throw new Error("EMAIL_REQUIRED");await t.sendPasswordResetEmail(n)}async function Ri(){if(f.apkPlayerId=null,zt(null),f.role==="player"||f.account&&f.account.role==="player"){const e=qe();if(e)try{await e.signOut()}catch{}f.user=null,f.account=null}f.apkAdminUnlocked?(f.role="admin",f.playerId=null):(f.role="guest",f.playerId=null)}async function Ei(){f.apkAdminUnlocked=!1,f.apkPlayerId=null,Rr(!1),zt(null);const e=qe();if(e)try{await e.signOut()}catch{}f.user=null,f.account=null,f.role="guest",f.playerId=null}function sl(e){const t=qe();return t?t.onAuthStateChanged(async n=>{if(!n){if(f.user=null,f.account=null,f.apkAdminUnlocked){f.role="admin",f.playerId=null,f.authChecked=!0,e({role:"admin",verified:!0});return}if(f.apkPlayerId){f.role="player",f.playerId=f.apkPlayerId,f.authChecked=!0,e({role:"player",playerId:f.apkPlayerId,verified:!0});return}f.role="guest",f.playerId=null,f.authChecked=!0,e({role:"guest",verified:!1});return}const r=await Nr(n);if(f.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(f.apkPlayerId=r.playerId,zt(r.playerId)),!r.ok&&f.apkAdminUnlocked){f.role="admin",e({role:"admin",verified:!0});return}if(!r.ok&&f.apkPlayerId){f.role="player",f.playerId=f.apkPlayerId,e({role:"player",playerId:f.apkPlayerId,verified:!0});return}e({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(f.authChecked=!0,f.apkAdminUnlocked?(f.role="admin",e({role:"admin",verified:!0})):f.apkPlayerId?(f.role="player",f.playerId=f.apkPlayerId,e({role:"player",playerId:f.apkPlayerId,verified:!0})):e({role:"guest",verified:!1}),()=>{})}function Ir(e){return e?Z()||We()===e?!0:!!(f.user&&f.account&&f.account.active===!0&&f.role==="player"&&f.playerId===e):!1}async function xt(e,t){const n=ye();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Ir(e))throw new Error("NOT_ALLOWED");const r=f.players.find(o=>o.id===e)||Fe.find(o=>o.id===e);if(!r)throw new Error("PLAYER_NOT_FOUND");const i=r._profileUid||`profile_${e}`,a=Array.isArray(t.socials)?t.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:e,jersey:String(t.jersey??r.jersey??"").trim(),nick:String(t.nick??r.nick??"").trim(),bio:String(t.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:fe()};"image"in t&&(s.image=String(t.image||""));try{if(await n.collection("PlayerProfiles").doc(i).set(Re(s),{merge:!0}),"jersey"in t||"image"in t){const o=Re({id:e,jersey:s.jersey,updatedMs:s.updatedMs,updatedAt:fe()});"image"in t&&(o.image=s.image);try{await n.collection("TeamPlayers").doc(e).set(o,{merge:!0})}catch{}}await pe()}catch(o){throw De(o)}}async function Ti(e,t){const n=ye();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(t||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Ir(e))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(e).set({playerId:e,status:r,updatedAt:fe()},{merge:!0}),await pe()}catch(i){throw De(i)}}async function re(e,t,n){const r=ye();if(!r||!Z())throw new Error("ADMIN_REQUIRED");const i=Re({...n,updatedAt:fe()}),a=t&&!String(t).startsWith("loc_")?String(t):"";try{if((e==="Honours"||e==="Socials")&&(await r.collection(e).limit(1).get()).empty){const o=e==="Honours"?jt:Gt,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:u,...d}=c;l.set(r.collection(e).doc(u),Re({...d,updatedAt:fe()}),{merge:!0})}}),await l.commit()}a?await r.collection(e).doc(a).set(i,{merge:!0}):await r.collection(e).add({...i,createdMs:i.createdMs||Date.now()}),await pe()}catch(s){throw De(s)}}async function La(e,t){const n=ye();if(!n||!Z())throw new Error("ADMIN_REQUIRED");const r=Re({...t,updatedAt:fe()}),i=e&&!String(e).startsWith("loc_")?String(e):"";try{let a=i;i?await n.collection("Matches").doc(i).set(r,{merge:!0}):a=(await n.collection("Matches").add({...r,createdMs:r.createdMs||Date.now()})).id;const s=f.matches.findIndex(o=>o._docId===a||e&&o._docId===e);if(s>=0?f.matches[s]={...f.matches[s],...t,_docId:a}:f.matches.unshift({...t,_docId:a,createdMs:t.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return a}catch(a){throw De(a)}}async function ol(e,t){const n=ye();if(!n||!Z())throw new Error("ADMIN_REQUIRED");const r=Re({id:e,name:String(t.name||"").trim(),role:String(t.role||"").trim(),detail:String(t.detail||"").trim(),jersey:String(t.jersey||"").trim(),active:!0,updatedAt:fe()});"image"in t&&t.image!==void 0&&t.image!==null&&(r.image=String(t.image));const i=f.players.find(o=>o.id===e),a=(i==null?void 0:i._profileUid)||`profile_${e}`,s=Re({playerId:e,jersey:r.jersey,nick:String(t.nick??(i==null?void 0:i.nick)??"").trim(),bio:String(t.bio??(i==null?void 0:i.bio)??"").trim(),updatedMs:Date.now(),updatedAt:fe()});"image"in t&&t.image!==void 0&&t.image!==null&&(s.image=String(t.image));try{await n.collection("TeamPlayers").doc(e).set(r,{merge:!0}),await n.collection("PlayerProfiles").doc(a).set(s,{merge:!0}),await pe()}catch(o){throw De(o)}}async function ll(e){const t=ye();if(!t||!Z())throw new Error("ADMIN_REQUIRED");const n=Number(e.appVersionCode),r=Re({appVersion:String(e.appVersion||O.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:f.appVersionCode||Q.versionCode,updateNotes:String(e.updateNotes??"").trim(),forceUpdate:!!e.forceUpdate,apkDownloadUrl:String(e.apkDownloadUrl||O.apkDownloadUrl).trim(),apkReleasesUrl:String(e.apkReleasesUrl||O.apkReleasesUrl).trim(),updatedMs:Date.now(),updatedAt:fe()});e.logo&&(r.logo=String(e.logo));try{await t.collection("BrandSettings").doc("main").set(r,{merge:!0}),await pe()}catch(i){throw De(i)}}function Li(e){e&&(e.logo&&!Lt(e.logo)&&(f.brandLogo=e.logo),e.apkDownloadUrl&&/^https?:\/\//i.test(String(e.apkDownloadUrl).trim())&&(f.apkDownloadUrl=String(e.apkDownloadUrl).trim()),e.apkReleasesUrl&&/^https?:\/\//i.test(String(e.apkReleasesUrl).trim())&&(f.apkReleasesUrl=String(e.apkReleasesUrl).trim()),e.appVersion&&(f.appVersion=String(e.appVersion).trim()),Number.isFinite(Number(e.appVersionCode))&&(f.appVersionCode=Number(e.appVersionCode)),"updateNotes"in e&&(f.updateNotes=String(e.updateNotes||"")),"forceUpdate"in e&&(f.forceUpdate=!!e.forceUpdate))}async function cl(){const e=await ki();return e&&(e.versionName||e.versionCode)&&(f.nativeVersionName=String(e.versionName||Q.versionName).trim(),f.nativeVersionCode=Number(e.versionCode)||Q.versionCode,f.otaBuild=Number(e.otaBuild)||0,f.otaVersion=String(e.otaVersion||""),f.canInstallPackages=!!e.canInstallPackages),e}function It(){var a;const e=f.nativeVersionName||Q.versionName,t=Number(f.nativeVersionCode)||Q.versionCode,n=[];(f.appVersion||f.appVersionCode)&&n.push({versionName:f.appVersion||e,versionCode:Number(f.appVersionCode)||t,apkDownloadUrl:f.apkDownloadUrl||O.apkDownloadUrl,apkReleasesUrl:f.apkReleasesUrl||O.apkReleasesUrl,notes:f.updateNotes||"",forceUpdate:!!f.forceUpdate}),f.remoteVersionInfo&&n.push(f.remoteVersionInfo);let r={versionName:e,versionCode:t,apkDownloadUrl:f.apkDownloadUrl||O.apkDownloadUrl,apkReleasesUrl:f.apkReleasesUrl||O.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Jn(r.versionName,o)<0,u=Jn(r.versionName,o)===0&&l>r.versionCode;(c||u||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:Mi({installedVersionCode:t,installedVersionName:e,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:e,currentCode:t,otaBuild:Number(f.otaBuild)||0,otaVersion:f.otaVersion||"",canInstallPackages:!!f.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=f.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function dl(){await cl().catch(()=>null);const e=await Pi({isNative:He()}).catch(()=>null);if(e)return f.remoteVersionInfo={versionName:e.versionName,versionCode:e.versionCode,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,notes:e.notes,forceUpdate:!!e.forceUpdate,source:"metadata.json"},It();const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),5e3):null,r=[];!He()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${yo}?t=${Date.now()}`);for(const i of r)try{const a=await fetch(i,{cache:"no-store",signal:t==null?void 0:t.signal});if(!a.ok)continue;const s=await a.json();if(s&&(s.versionName||s.versionCode)){f.remoteVersionInfo={versionName:String(s.versionName||Q.versionName).trim(),versionCode:Number(s.versionCode)||Q.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||O.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||O.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),It()}async function ar(){const e=await Uo(go).catch(()=>({updated:!1})),t=await dl();return{otaResult:e,apkUpdate:t}}async function ul(e,t){const n=ye();if(!n||!Z()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if((e==="Honours"||e==="Socials")&&(await n.collection(e).limit(1).get()).empty){const i=e==="Honours"?jt:Gt,a=n.batch();i.forEach(s=>{if(s._docId&&s._docId!==String(t)){const{_docId:o,...l}=s;a.set(n.collection(e).doc(o),Re({...l,updatedAt:fe()}),{merge:!0})}}),await a.commit(),await pe();return}await n.collection(e).doc(String(t)).delete(),await pe()}catch(r){throw De(r)}}async function pl(e){const t=ye();if(!t||!Z()||!e)throw new Error("ADMIN_REQUIRED");const n=Fe.some(r=>r.id===e);try{n?await t.collection("TeamPlayers").doc(e).set({id:e,active:!1,updatedAt:fe()},{merge:!0}):await t.collection("TeamPlayers").doc(e).delete(),await pe()}catch(r){throw De(r)}}async function hl(e,t,n){const r=ye();if(!r||!Z()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if(n){const i=await r.collection(e).where("pinned","==",!0).get();if(!i.empty){const a=r.batch();i.docs.forEach(s=>{s.id!==t&&a.set(s.ref,{pinned:!1,updatedAt:fe()},{merge:!0})}),await a.commit()}}await r.collection(e).doc(t).set({pinned:!!n,updatedAt:fe()},{merge:!0}),await pe()}catch(i){throw De(i)}}function Ye(e,t=960,n=.74){return new Promise((r,i)=>{if(!e)return r("");const a=new FileReader;a.onerror=()=>i(new Error("READ_FAILED")),a.onload=()=>{const s=new Image;s.onerror=()=>i(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,t/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return i(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=a.result},a.readAsDataURL(e)})}let Et=[];function D(e){const t=document.getElementById("rdmToast");t&&(t.textContent=String(e||""),t.classList.add("show"),clearTimeout(t._timer),t._timer=setTimeout(()=>t.classList.remove("show"),2200))}function ir(){return Et.length>0}function Ni(){const e=Et.pop();return e&&e.isConnected?(e.remove(),!0):!1}function at(e){return Et.push(e),()=>{Et=Et.filter(t=>t!==e),e.isConnected&&e.remove()}}function Di(e){return(e==null?void 0:e.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((e==null?void 0:e.message)||""))}function mt({title:e,message:t,confirmLabel:n="Confirm",danger:r=!1,onConfirm:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${p(e)}</h3>
      </div>
      <p class="confirmMessage">${p(t)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${p(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=at(s);s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await i(),o()}catch(u){if(Di(u)&&typeof a=="function"){o(),a(u);return}c.disabled=!1,D((u==null?void 0:u.message)||"Action failed")}}}function bt({title:e,subtitle:t="",fields:n,submitLabel:r="Save",onSubmit:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const u=c.required?"required":"",d=p(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${p(c.label)}</span>
          <textarea name="${p(c.name)}" rows="${c.rows||4}" placeholder="${p(c.placeholder||"")}" ${u}>${d}</textarea>
        </label>
      `;if(c.type==="select"){const h=(c.options||[]).map(m=>{const b=typeof m=="object"?m.value:m,S=typeof m=="object"?m.label:m,v=String(b)===String(c.value??"")?"selected":"";return`<option value="${p(b)}" ${v}>${p(S)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${p(c.label)}</span>
          <select name="${p(c.name)}">${h}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${p(c.name)}" ${c.checked?"checked":""}>
          <span>${p(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${p(c.label)}</span>
          <input type="file" name="${p(c.name)}" accept="image/*" ${u}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${p(c.label)}</span>
        <input type="${p(c.type||"text")}" name="${p(c.name)}" value="${d}" placeholder="${p(c.placeholder||"")}" ${u}>
      </label>
    `}).join("");s.innerHTML=`
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${p(e)}</h3>
          ${t?`<p class="sheetSub">${p(t)}</p>`:""}
        </div>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${p(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=at(s);s.querySelector("[data-cancel]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const u=c.currentTarget,d=u.querySelector('[type="submit"]');d.disabled=!0;try{const h={};n.forEach(m=>{var S;const b=u.elements[m.name];b&&(m.type==="checkbox"?h[m.name]=b.checked:m.type==="file"?h[m.name]=((S=b.files)==null?void 0:S[0])||null:m.type==="textarea"?h[m.name]=String(b.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):h[m.name]=String(b.value??"").trim())}),await i(h),l()}catch(h){if(Di(h)&&typeof a=="function"){l(),a(h);return}d.disabled=!1,D((h==null?void 0:h.message)||"Save failed")}}}function Vn({currentTheme:e,onSelectTheme:t}){const n=document.createElement("div");n.className="sheetOverlay show";const r=[{id:"crimson",name:"RDM Crimson",desc:"Official Mineral Chalk & RDM Crimson",swatches:["#F6F5F0","#FFFFFF","#C81E25"]},{id:"floodlight",name:"Floodlight Carbon",desc:"Stadium Night Carbon & Championship Gold",swatches:["#070A0F","#0F141D","#DC2626"]},{id:"royal",name:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"emerald",name:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]}];n.innerHTML=`
    <div class="sheetCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>App Appearance</h3>
          <p class="sheetSub">Tap a palette to apply immediately</p>
        </div>
      </div>
      <div class="themeChoiceList">
        ${r.map(a=>`
          <button type="button" class="themeChoiceRow ${e===a.id?"active":""}" data-pick-theme="${a.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${a.swatches.map(s=>`<span style="background:${s}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${p(a.name)}</strong>
              <span>${p(a.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${e===a.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const i=at(n);n.addEventListener("click",a=>{a.target===n&&i()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{t(a.dataset.pickTheme),i()})})}function sr(e,t=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${p(t||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${p(e)}" alt="${p(t||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=at(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",i=>{(i.target===n||i.target.classList.contains("lightboxCanvas"))&&r()})}function fl({onSaveDataUrl:e}){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
          <div class="sheetCard cropSheet" role="dialog" aria-modal="true">
            <div class="sheetHandle"></div>
            <div class="sheetHeader">
              <div>
                <h3>Adjust Profile Photo</h3>
                <p class="sheetSub">Drag to center and slide zoom</p>
              </div>
            </div>
            <div class="cropStageWrap">
              <canvas id="rdmCropCanvas" width="300" height="300"></canvas>
            </div>
            <label class="fieldBlock">
              <span>Zoom</span>
              <input id="rdmCropZoom" type="range" min="1" max="3" step="0.02" value="1">
            </label>
            <div class="sheetActions">
              <button type="button" class="btnSecondary" data-cancel>Cancel</button>
              <button type="button" class="btnPrimary" data-save>Save Photo</button>
            </div>
          </div>
        `,document.body.appendChild(s);const o=at(s),l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),u=l.getContext("2d"),d={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},h=()=>{u.clearRect(0,0,300,300);const b=Math.max(300/a.width,300/a.height)*d.scale,S=a.width*b,v=a.height*b,y=(300-S)/2+d.x,_=(300-v)/2+d.y;u.save(),u.beginPath(),u.arc(150,150,146,0,Math.PI*2),u.clip(),u.drawImage(a,y,_,S,v),u.restore()};h(),c.oninput=m=>{d.scale=Number(m.target.value)||1,h()},l.onpointerdown=m=>{d.drag=!0,d.lx=m.clientX,d.ly=m.clientY,l.setPointerCapture(m.pointerId)},l.onpointermove=m=>{d.drag&&(d.x+=m.clientX-d.lx,d.y+=m.clientY-d.ly,d.lx=m.clientX,d.ly=m.clientY,h())},l.onpointerup=()=>{d.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",m=>{m.target===s&&o()}),s.querySelector("[data-save]").onclick=async m=>{const b=m.currentTarget;b.disabled=!0;try{const S=document.createElement("canvas");S.width=320,S.height=320,S.getContext("2d").drawImage(l,0,0,320,320);const v=S.toDataURL("image/jpeg",.72);await e(v),o()}catch(S){b.disabled=!1,D((S==null?void 0:S.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},t.click()}async function Ii({player:e,brandLogo:t}){var S,v;const i=document.createElement("canvas");i.width=1080,i.height=1350;const a=i.getContext("2d"),s=y=>new Promise((_,k)=>{const x=new Image;x.crossOrigin="anonymous",x.onload=()=>_(x),x.onerror=k,x.src=y}),o=(y,_,k,x,M,C,N)=>{a.beginPath(),a.moveTo(y+M,_),a.arcTo(y+k,_,y+k,_+x,M),a.arcTo(y+k,_+x,y,_+x,M),a.arcTo(y,_+x,y,_,M),a.arcTo(y,_,y+k,_,M),a.closePath(),C&&(a.fillStyle=C,a.fill()),N&&(a.strokeStyle=N,a.lineWidth=2,a.stroke())},l=a.createLinearGradient(0,0,1080,1350);l.addColorStop(0,"#F6F5F0"),l.addColorStop(1,"#EBE9E1"),a.fillStyle=l,a.fillRect(0,0,1080,1350),o(40,40,1e3,1270,28,"#FFFFFF","#DFDDD3"),o(80,80,920,8,4,"#C81E25",null);let c=null;try{c=await s(t||O.logoPath)}catch{}c&&(a.save(),a.beginPath(),a.arc(121,157,37,0,Math.PI*2),a.fillStyle="#9E9E9E",a.fill(),a.clip(),a.drawImage(c,84,120,74,74),a.restore(),a.strokeStyle="#DFDDD3",a.lineWidth=2,a.beginPath(),a.arc(121,157,37,0,Math.PI*2),a.stroke()),a.textAlign="left",a.fillStyle="#0B0F17",a.font='700 34px "Barlow Condensed", "Plus Jakarta Sans", sans-serif',a.fillText("REHAN DOMINATORS MAHUAWAN",176,156),a.fillStyle="#5C6575",a.font='600 18px "Plus Jakarta Sans", sans-serif',a.fillText("MAHUAWAN · GOPALGANJ · BIHAR",176,186);let u=null;try{u=await s(Pr(e.image,t))}catch{u=c}if(u){a.save(),a.beginPath(),a.arc(1080/2,370,140,0,Math.PI*2),a.clip();const y=Math.max(280/u.width,280/u.height);a.drawImage(u,1080/2-u.width*y/2,370-u.height*y/2,u.width*y,u.height*y),a.restore(),a.strokeStyle="#C81E25",a.lineWidth=8,a.beginPath(),a.arc(1080/2,370,146,0,Math.PI*2),a.stroke()}a.textAlign="center",a.fillStyle="#0B0F17",a.font='700 58px "Barlow Condensed", "Plus Jakarta Sans", sans-serif',a.fillText($(e.name),1080/2,580),o(120,620,840,124,18,"#F6F5F0","#DFDDD3"),a.fillStyle="#B91C1C",a.font='700 16px "Plus Jakarta Sans", sans-serif',a.fillText("PLAYER CODE",330,662),a.fillText("JERSEY NUMBER",750,662),a.fillStyle="#0B0F17",a.font='700 30px "JetBrains Mono", monospace',a.fillText(we[e.id]||e.id,330,708),a.fillText(e.jersey?`#${e.jersey}`:"—",750,708),o(120,774,840,140,18,"#EBE9E1","#DFDDD3"),a.fillStyle="#B91C1C",a.font='700 24px "Plus Jakarta Sans", sans-serif',a.fillText($(e.role||""),1080/2,828),a.fillStyle="#343C4A",a.font='600 20px "Plus Jakarta Sans", sans-serif',a.fillText($(e.detail||"").slice(0,66),1080/2,872),a.fillStyle="#B45309",a.font='700 18px "Plus Jakarta Sans", sans-serif',a.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",1080/2,1234),a.fillStyle="#576780",a.font='600 15px "JetBrains Mono", monospace',a.fillText("RDM OFFICIAL · PLAYER IDENTITY CARD",1080/2,1266);const d=`${e.id}-${String(e.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`,h=await new Promise(y=>i.toBlob(y,"image/png"));if(h&&typeof navigator<"u"&&typeof navigator.share=="function"&&typeof File=="function")try{const y=new File([h],d,{type:"image/png"});if(typeof navigator.canShare=="function"?navigator.canShare({files:[y]}):!0){await navigator.share({files:[y],title:`${$(e.name)} · RDM Player Card`,text:`${$(e.name)} (${we[e.id]||e.id}) — Rehan Dominators Mahuawan`}),D("Player card ready to save or share");return}}catch(y){if(y&&y.name==="AbortError")return}const m=i.toDataURL("image/png");if(!!!((v=(S=window.Capacitor)==null?void 0:S.isNativePlatform)!=null&&v.call(S))){const y=document.createElement("a");y.href=m,y.download=d,document.body.appendChild(y),y.click(),y.remove(),D("Player card downloaded");return}sr(m,`${$(e.name)} · RDM Player Card`),D("Player card generated")}function ml({currentVersion:e,currentCode:t=0,latestVersion:n,latestCode:r=0,notes:i,forceUpdate:a=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:u}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const d=document.createElement("div");d.id="rdmUpdateSheetOverlay",d.className="sheetOverlay show";let h=!!(s&&o);const m=s?h?"Allow App Updates Setting":`Update App In-Place (v${p(n)})`:`Download APK v${p(n)}`,b=Number(t)>0?` (Code ${Number(t)})`:"",S=Number(r)>0?` (Code ${Number(r)})`:"",v=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};d.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${s?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${p(e)}${p(b)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${p(n)}${p(S)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${p(i||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${h?"":"display:none;"}">
        <strong>One-Time Android Permission Needed</strong>
        <span>Allow "Install unknown apps" for RDM Official so Android can update your app automatically in place without losing your login or data.</span>
      </div>
      <div class="updateProgressWrap" id="rdmUpdateProgressWrap" style="display:none;">
        <div class="updateProgressTop">
          <span id="rdmUpdateStatusText">Preparing update...</span>
          <span id="rdmUpdatePercentText" class="num">0%</span>
        </div>
        <div class="updateProgressTrack">
          <div class="updateProgressFill" id="rdmUpdateProgressFill" style="width:0%;"></div>
        </div>
      </div>
      <div class="errorBanner" id="rdmUpdateErrorBox" style="display:none;margin-bottom:12px;"></div>
      <div class="sheetActions"${a?' style="grid-template-columns:1fr;"':""}>
        ${a?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${m}</button>
      </div>
    </div>
  `,document.body.appendChild(d);const y=at(d),_=d.querySelector("#rdmUpdatePermBox"),k=d.querySelector("#rdmUpdateProgressWrap"),x=d.querySelector("#rdmUpdateStatusText"),M=d.querySelector("#rdmUpdatePercentText"),C=d.querySelector("#rdmUpdateProgressFill"),N=d.querySelector("#rdmUpdateErrorBox"),A=d.querySelector("[data-download]"),H=d.querySelector("[data-later]");let V=()=>{};const F=()=>{V(),y()};typeof u=="function"&&(V=u(({percent:E=0,downloadedBytes:U=0,totalBytes:W=0})=>{k.style.display="block",N.style.display="none";const P=Math.max(0,Math.min(100,Number(E)||0));C.style.width=`${P}%`,M.textContent=`${P}%`;const I=(U/(1024*1024)).toFixed(1);if(W>0){const T=(W/1048576).toFixed(1);x.textContent=P>=100?"Verifying & opening Android updater...":`Downloading ${I} / ${T} MB...`}else x.textContent=`Downloading ${I} MB...`})),H&&(H.onclick=()=>{v(),F()}),a||d.addEventListener("click",E=>{E.target===d&&(v(),F())}),A.onclick=async()=>{if(N.style.display="none",s&&h){h=!1,_.style.display="none",A.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),a||F();return}A.disabled=!0,A.textContent="Downloading Update...",k.style.display="block",x.textContent="Starting secure download...";try{const E=await(l==null?void 0:l());if(E&&E.needsPermission){h=!0,_.style.display="flex",k.style.display="none",A.disabled=!1,A.textContent="Allow App Updates Setting";return}x.textContent="Installer ready. Confirm Update on Android prompt.",M.textContent="100%",C.style.width="100%",A.disabled=!1,A.textContent=`Install Update v${n}`,a||setTimeout(()=>F(),900)}catch(E){A.disabled=!1,A.textContent=`Retry Update (v${n})`,N.textContent=(E==null?void 0:E.message)||"Unable to download update. Please check your connection and try again.",N.style.display="block"}}}function Or({title:e,subtitle:t="",bodyHtml:n="",wide:r=!1,onReady:i}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${p(e)}</h3>
          ${t?`<p class="sheetSub">${p(t)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close">×</button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(a);const s=at(a);return a.querySelector("[data-close-sheet]").onclick=s,a.addEventListener("click",o=>{o.target===a&&s()}),typeof i=="function"&&i(a,s),s}function Tt(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Oi(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Br(e){let t,n,r;e.length!==2?(t=Tt,n=(o,l)=>Tt(e(o),l),r=(o,l)=>e(o)-l):(t=e===Tt||e===Oi?e:bl,n=e,r=e);function i(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<0?c=d+1:u=d}while(c<u)}return c}function a(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<=0?c=d+1:u=d}while(c<u)}return c}function s(o,l,c=0,u=o.length){const d=i(o,l,c,u-1);return d>c&&r(o[d-1],l)>-r(o[d],l)?d-1:d}return{left:i,center:s,right:a}}function bl(){return 0}function yl(e){return e===null?NaN:+e}const gl=Br(Tt),or=gl.right;Br(yl).center;class lr extends Map{constructor(t,n=Sl){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,i]of t)this.set(r,i)}get(t){return super.get(Na(this,t))}has(t){return super.has(Na(this,t))}set(t,n){return super.set(vl(this,t),n)}delete(t){return super.delete(wl(this,t))}}function Na({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function vl({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function wl({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function Sl(e){return e!==null&&typeof e=="object"?e.valueOf():e}const _l=Math.sqrt(50),$l=Math.sqrt(10),kl=Math.sqrt(2);function un(e,t,n){const r=(t-e)/Math.max(0,n),i=Math.floor(Math.log10(r)),a=r/Math.pow(10,i),s=a>=_l?10:a>=$l?5:a>=kl?2:1;let o,l,c;return i<0?(c=Math.pow(10,-i)/s,o=Math.round(e*c),l=Math.round(t*c),o/c<e&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,i)*s,o=Math.round(e/c),l=Math.round(t/c),o*c<e&&++o,l*c>t&&--l),l<o&&.5<=n&&n<2?un(e,t,n*2):[o,l,c]}function Bi(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[i,a,s]=r?un(t,e,n):un(e,t,n);if(!(a>=i))return[];const o=a-i+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(a-c)/-s;else for(let c=0;c<o;++c)l[c]=(a-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(i+c)/-s;else for(let c=0;c<o;++c)l[c]=(i+c)*s;return l}function pn(e,t,n){return t=+t,e=+e,n=+n,un(e,t,n)[2]}function Ui(e,t,n){t=+t,e=+e,n=+n;const r=t<e,i=r?pn(t,e,n):pn(e,t,n);return(r?-1:1)*(i<0?1/-i:i)}function Fi(e,t,n){e=+e,t=+t,n=(i=arguments.length)<2?(t=e,e=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((t-e)/n))|0,a=new Array(i);++r<i;)a[r]=e+r*n;return a}function xl(e){return e}var Pl=4,Da=1e-6;function Ml(e){return"translate(0,"+e+")"}function Al(e){return t=>+e(t)}function Cl(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function Rl(){return!this.__axis}function El(e,t){var n=[],r=null,i=null,a=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,u="x",d=Ml;function h(m){var b=r??(t.ticks?t.ticks.apply(t,n):t.domain()),S=i??(t.tickFormat?t.tickFormat.apply(t,n):xl),v=Math.max(a,0)+o,y=t.range(),_=+y[0]+l,k=+y[y.length-1]+l,x=(t.bandwidth?Cl:Al)(t.copy(),l),M=m.selection?m.selection():m,C=M.selectAll(".domain").data([null]),N=M.selectAll(".tick").data(b,t).order(),A=N.exit(),H=N.enter().append("g").attr("class","tick"),V=N.select("line"),F=N.select("text");C=C.merge(C.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),N=N.merge(H),V=V.merge(H.append("line").attr("stroke","currentColor").attr(u+"2",c*a)),F=F.merge(H.append("text").attr("fill","currentColor").attr(u,c*v).attr("dy","0.32em")),m!==M&&(C=C.transition(m),N=N.transition(m),V=V.transition(m),F=F.transition(m),A=A.transition(m).attr("opacity",Da).attr("transform",function(E){return isFinite(E=x(E))?d(E+l):this.getAttribute("transform")}),H.attr("opacity",Da).attr("transform",function(E){var U=this.parentNode.__axis;return d((U&&isFinite(U=U(E))?U:x(E))+l)})),A.remove(),C.attr("d",s?"M"+c*s+","+_+"H"+l+"V"+k+"H"+c*s:"M"+l+","+_+"V"+k),N.attr("opacity",1).attr("transform",function(E){return d(x(E)+l)}),V.attr(u+"2",c*a),F.attr(u,c*v).text(S),M.filter(Rl).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),M.each(function(){this.__axis=x})}return h.scale=function(m){return arguments.length?(t=m,h):t},h.ticks=function(){return n=Array.from(arguments),h},h.tickArguments=function(m){return arguments.length?(n=m==null?[]:Array.from(m),h):n.slice()},h.tickValues=function(m){return arguments.length?(r=m==null?null:Array.from(m),h):r&&r.slice()},h.tickFormat=function(m){return arguments.length?(i=m,h):i},h.tickSize=function(m){return arguments.length?(a=s=+m,h):a},h.tickSizeInner=function(m){return arguments.length?(a=+m,h):a},h.tickSizeOuter=function(m){return arguments.length?(s=+m,h):s},h.tickPadding=function(m){return arguments.length?(o=+m,h):o},h.offset=function(m){return arguments.length?(l=+m,h):l},h}function Hi(e){return El(Pl,e)}var Tl={value:()=>{}};function Ur(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new sn(n)}function sn(e){this._=e}function Ll(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",i=n.indexOf(".");if(i>=0&&(r=n.slice(i+1),n=n.slice(0,i)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}sn.prototype=Ur.prototype={constructor:sn,on:function(e,t){var n=this._,r=Ll(e+"",n),i,a=-1,s=r.length;if(arguments.length<2){for(;++a<s;)if((i=(e=r[a]).type)&&(i=Nl(n[i],e.name)))return i;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++a<s;)if(i=(e=r[a]).type)n[i]=Ia(n[i],e.name,t);else if(t==null)for(i in n)n[i]=Ia(n[i],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new sn(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=new Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function Nl(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function Ia(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=Tl,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var cr="http://www.w3.org/1999/xhtml",dr={svg:"http://www.w3.org/2000/svg",xhtml:cr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Kt(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),dr.hasOwnProperty(t)?{space:dr[t],local:e}:e}function Dl(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===cr&&t.documentElement.namespaceURI===cr?t.createElement(e):t.createElementNS(n,e)}}function Il(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Fr(e){var t=Kt(e);return(t.local?Il:Dl)(t)}function Ol(){}function En(e){return e==null?Ol:function(){return this.querySelector(e)}}function Bl(e){typeof e!="function"&&(e=En(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=new Array(s),l,c,u=0;u<s;++u)(l=a[u])&&(c=e.call(l,l.__data__,u,a))&&("__data__"in l&&(c.__data__=l.__data__),o[u]=c);return new me(r,this._parents)}function Ul(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Fl(){return[]}function Hr(e){return e==null?Fl:function(){return this.querySelectorAll(e)}}function Hl(e){return function(){return Ul(e.apply(this,arguments))}}function Vl(e){typeof e=="function"?e=Hl(e):e=Hr(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var s=t[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(e.call(l,l.__data__,c,s)),i.push(l));return new me(r,i)}function Vr(e){return function(){return this.matches(e)}}function Vi(e){return function(t){return t.matches(e)}}var ql=Array.prototype.find;function Wl(e){return function(){return ql.call(this.children,e)}}function jl(){return this.firstElementChild}function Gl(e){return this.select(e==null?jl:Wl(typeof e=="function"?e:Vi(e)))}var zl=Array.prototype.filter;function Kl(){return Array.from(this.children)}function Xl(e){return function(){return zl.call(this.children,e)}}function Yl(e){return this.selectAll(e==null?Kl:Xl(typeof e=="function"?e:Vi(e)))}function Jl(e){typeof e!="function"&&(e=Vr(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&e.call(l,l.__data__,c,a)&&o.push(l);return new me(r,this._parents)}function qi(e){return new Array(e.length)}function Ql(){return new me(this._enter||this._groups.map(qi),this._parents)}function hn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}hn.prototype={constructor:hn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Zl(e){return function(){return e}}function ec(e,t,n,r,i,a){for(var s=0,o,l=t.length,c=a.length;s<c;++s)(o=t[s])?(o.__data__=a[s],r[s]=o):n[s]=new hn(e,a[s]);for(;s<l;++s)(o=t[s])&&(i[s]=o)}function tc(e,t,n,r,i,a,s){var o,l,c=new Map,u=t.length,d=a.length,h=new Array(u),m;for(o=0;o<u;++o)(l=t[o])&&(h[o]=m=s.call(l,l.__data__,o,t)+"",c.has(m)?i[o]=l:c.set(m,l));for(o=0;o<d;++o)m=s.call(e,a[o],o,a)+"",(l=c.get(m))?(r[o]=l,l.__data__=a[o],c.delete(m)):n[o]=new hn(e,a[o]);for(o=0;o<u;++o)(l=t[o])&&c.get(h[o])===l&&(i[o]=l)}function nc(e){return e.__data__}function rc(e,t){if(!arguments.length)return Array.from(this,nc);var n=t?tc:ec,r=this._parents,i=this._groups;typeof e!="function"&&(e=Zl(e));for(var a=i.length,s=new Array(a),o=new Array(a),l=new Array(a),c=0;c<a;++c){var u=r[c],d=i[c],h=d.length,m=ac(e.call(u,u&&u.__data__,c,r)),b=m.length,S=o[c]=new Array(b),v=s[c]=new Array(b),y=l[c]=new Array(h);n(u,d,S,v,y,m,t);for(var _=0,k=0,x,M;_<b;++_)if(x=S[_]){for(_>=k&&(k=_+1);!(M=v[k])&&++k<b;);x._next=M||null}}return s=new me(s,r),s._enter=o,s._exit=l,s}function ac(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function ic(){return new me(this._exit||this._groups.map(qi),this._parents)}function sc(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(i=t(i),i&&(i=i.selection())),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function oc(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,s=Math.min(i,a),o=new Array(i),l=0;l<s;++l)for(var c=n[l],u=r[l],d=c.length,h=o[l]=new Array(d),m,b=0;b<d;++b)(m=c[b]||u[b])&&(h[b]=m);for(;l<i;++l)o[l]=n[l];return new me(o,this._parents)}function lc(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],s;--i>=0;)(s=r[i])&&(a&&s.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(s,a),a=s);return this}function cc(e){e||(e=dc);function t(d,h){return d&&h?e(d.__data__,h.__data__):!d-!h}for(var n=this._groups,r=n.length,i=new Array(r),a=0;a<r;++a){for(var s=n[a],o=s.length,l=i[a]=new Array(o),c,u=0;u<o;++u)(c=s[u])&&(l[u]=c);l.sort(t)}return new me(i,this._parents).order()}function dc(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function uc(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function pc(){return Array.from(this)}function hc(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var s=r[i];if(s)return s}return null}function fc(){let e=0;for(const t of this)++e;return e}function mc(){return!this.node()}function bc(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,s=i.length,o;a<s;++a)(o=i[a])&&e.call(o,o.__data__,a,i);return this}function yc(e){return function(){this.removeAttribute(e)}}function gc(e){return function(){this.removeAttributeNS(e.space,e.local)}}function vc(e,t){return function(){this.setAttribute(e,t)}}function wc(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Sc(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function _c(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function $c(e,t){var n=Kt(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?gc:yc:typeof t=="function"?n.local?_c:Sc:n.local?wc:vc)(n,t))}function qr(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function kc(e){return function(){this.style.removeProperty(e)}}function xc(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Pc(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Mc(e,t,n){return arguments.length>1?this.each((t==null?kc:typeof t=="function"?Pc:xc)(e,t,n??"")):tt(this.node(),e)}function tt(e,t){return e.style.getPropertyValue(t)||qr(e).getComputedStyle(e,null).getPropertyValue(t)}function Ac(e){return function(){delete this[e]}}function Cc(e,t){return function(){this[e]=t}}function Rc(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Ec(e,t){return arguments.length>1?this.each((t==null?Ac:typeof t=="function"?Rc:Cc)(e,t)):this.node()[e]}function Wi(e){return e.trim().split(/^|\s+/)}function Wr(e){return e.classList||new ji(e)}function ji(e){this._node=e,this._names=Wi(e.getAttribute("class")||"")}ji.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Gi(e,t){for(var n=Wr(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function zi(e,t){for(var n=Wr(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function Tc(e){return function(){Gi(this,e)}}function Lc(e){return function(){zi(this,e)}}function Nc(e,t){return function(){(t.apply(this,arguments)?Gi:zi)(this,e)}}function Dc(e,t){var n=Wi(e+"");if(arguments.length<2){for(var r=Wr(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t=="function"?Nc:t?Tc:Lc)(n,t))}function Ic(){this.textContent=""}function Oc(e){return function(){this.textContent=e}}function Bc(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Uc(e){return arguments.length?this.each(e==null?Ic:(typeof e=="function"?Bc:Oc)(e)):this.node().textContent}function Fc(){this.innerHTML=""}function Hc(e){return function(){this.innerHTML=e}}function Vc(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function qc(e){return arguments.length?this.each(e==null?Fc:(typeof e=="function"?Vc:Hc)(e)):this.node().innerHTML}function Wc(){this.nextSibling&&this.parentNode.appendChild(this)}function jc(){return this.each(Wc)}function Gc(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function zc(){return this.each(Gc)}function Kc(e){var t=typeof e=="function"?e:Fr(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Xc(){return null}function Yc(e,t){var n=typeof e=="function"?e:Fr(e),r=t==null?Xc:typeof t=="function"?t:En(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Jc(){var e=this.parentNode;e&&e.removeChild(this)}function Qc(){return this.each(Jc)}function Zc(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function ed(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function td(e){return this.select(e?ed:Zc)}function nd(e){return arguments.length?this.property("__data__",e):this.node().__data__}function rd(e){return function(t){e.call(this,t,this.__data__)}}function ad(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function id(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function sd(e,t,n){return function(){var r=this.__on,i,a=rd(t);if(r){for(var s=0,o=r.length;s<o;++s)if((i=r[s]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function od(e,t,n){var r=ad(e+""),i,a=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,u;l<c;++l)for(i=0,u=o[l];i<a;++i)if((s=r[i]).type===u.type&&s.name===u.name)return u.value}return}for(o=t?sd:id,i=0;i<a;++i)this.each(o(r[i],t,n));return this}function Ki(e,t,n){var r=qr(e),i=r.CustomEvent;typeof i=="function"?i=new i(t,n):(i=r.document.createEvent("Event"),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function ld(e,t){return function(){return Ki(this,e,t)}}function cd(e,t){return function(){return Ki(this,e,t.apply(this,arguments))}}function dd(e,t){return this.each((typeof t=="function"?cd:ld)(e,t))}function*ud(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,s;i<a;++i)(s=r[i])&&(yield s)}var Xi=[null];function me(e,t){this._groups=e,this._parents=t}function _t(){return new me([[document.documentElement]],Xi)}function pd(){return this}me.prototype=_t.prototype={constructor:me,select:Bl,selectAll:Vl,selectChild:Gl,selectChildren:Yl,filter:Jl,data:rc,enter:Ql,exit:ic,join:sc,merge:oc,selection:pd,order:lc,sort:cc,call:uc,nodes:pc,node:hc,size:fc,empty:mc,each:bc,attr:$c,style:Mc,property:Ec,classed:Dc,text:Uc,html:qc,raise:jc,lower:zc,append:Kc,insert:Yc,remove:Qc,clone:td,datum:nd,on:od,dispatch:dd,[Symbol.iterator]:ud};function Yi(e){return typeof e=="string"?new me([[document.querySelector(e)]],[document.documentElement]):new me([[e]],Xi)}var hd=0;function Oa(){this._="@"+(++hd).toString(36)}Oa.prototype={constructor:Oa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function $t(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Xt(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function je(){}var nt=.7,yt=1/nt,ct="\\s*([+-]?\\d+)\\s*",Ot="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",$e="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",fd=/^#([0-9a-f]{3,8})$/,md=new RegExp(`^rgb\\(${ct},${ct},${ct}\\)$`),bd=new RegExp(`^rgb\\(${$e},${$e},${$e}\\)$`),yd=new RegExp(`^rgba\\(${ct},${ct},${ct},${Ot}\\)$`),gd=new RegExp(`^rgba\\(${$e},${$e},${$e},${Ot}\\)$`),vd=new RegExp(`^hsl\\(${Ot},${$e},${$e}\\)$`),wd=new RegExp(`^hsla\\(${Ot},${$e},${$e},${Ot}\\)$`),Ba={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};$t(je,Ve,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ua,formatHex:Ua,formatHex8:Sd,formatHsl:_d,formatRgb:Fa,toString:Fa});function Ua(){return this.rgb().formatHex()}function Sd(){return this.rgb().formatHex8()}function _d(){return Ji(this).formatHsl()}function Fa(){return this.rgb().formatRgb()}function Ve(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=fd.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Ha(t):n===3?new ie(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?en(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?en(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=md.exec(e))?new ie(t[1],t[2],t[3],1):(t=bd.exec(e))?new ie(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=yd.exec(e))?en(t[1],t[2],t[3],t[4]):(t=gd.exec(e))?en(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=vd.exec(e))?Wa(t[1],t[2]/100,t[3]/100,1):(t=wd.exec(e))?Wa(t[1],t[2]/100,t[3]/100,t[4]):Ba.hasOwnProperty(e)?Ha(Ba[e]):e==="transparent"?new ie(NaN,NaN,NaN,0):null}function Ha(e){return new ie(e>>16&255,e>>8&255,e&255,1)}function en(e,t,n,r){return r<=0&&(e=t=n=NaN),new ie(e,t,n,r)}function jr(e){return e instanceof je||(e=Ve(e)),e?(e=e.rgb(),new ie(e.r,e.g,e.b,e.opacity)):new ie}function fn(e,t,n,r){return arguments.length===1?jr(e):new ie(e,t,n,r??1)}function ie(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}$t(ie,fn,Xt(je,{brighter(e){return e=e==null?yt:Math.pow(yt,e),new ie(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new ie(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new ie(Qe(this.r),Qe(this.g),Qe(this.b),mn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Va,formatHex:Va,formatHex8:$d,formatRgb:qa,toString:qa}));function Va(){return`#${Je(this.r)}${Je(this.g)}${Je(this.b)}`}function $d(){return`#${Je(this.r)}${Je(this.g)}${Je(this.b)}${Je((isNaN(this.opacity)?1:this.opacity)*255)}`}function qa(){const e=mn(this.opacity);return`${e===1?"rgb(":"rgba("}${Qe(this.r)}, ${Qe(this.g)}, ${Qe(this.b)}${e===1?")":`, ${e})`}`}function mn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Qe(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Je(e){return e=Qe(e),(e<16?"0":"")+e.toString(16)}function Wa(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new ge(e,t,n,r)}function Ji(e){if(e instanceof ge)return new ge(e.h,e.s,e.l,e.opacity);if(e instanceof je||(e=Ve(e)),!e)return new ge;if(e instanceof ge)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),s=NaN,o=a-i,l=(a+i)/2;return o?(t===a?s=(n-r)/o+(n<r)*6:n===a?s=(r-t)/o+2:s=(t-n)/o+4,o/=l<.5?a+i:2-a-i,s*=60):o=l>0&&l<1?0:s,new ge(s,o,l,e.opacity)}function Qi(e,t,n,r){return arguments.length===1?Ji(e):new ge(e,t,n,r??1)}function ge(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}$t(ge,Qi,Xt(je,{brighter(e){return e=e==null?yt:Math.pow(yt,e),new ge(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new ge(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new ie(qn(e>=240?e-240:e+120,i,r),qn(e,i,r),qn(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new ge(ja(this.h),tn(this.s),tn(this.l),mn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=mn(this.opacity);return`${e===1?"hsl(":"hsla("}${ja(this.h)}, ${tn(this.s)*100}%, ${tn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function ja(e){return e=(e||0)%360,e<0?e+360:e}function tn(e){return Math.max(0,Math.min(1,e||0))}function qn(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Zi=Math.PI/180,es=180/Math.PI,bn=18,ts=.96422,ns=1,rs=.82521,as=4/29,dt=6/29,is=3*dt*dt,kd=dt*dt*dt;function ss(e){if(e instanceof ke)return new ke(e.l,e.a,e.b,e.opacity);if(e instanceof Ce)return cs(e);e instanceof ie||(e=jr(e));var t=zn(e.r),n=zn(e.g),r=zn(e.b),i=Wn((.2225045*t+.7168786*n+.0606169*r)/ns),a,s;return t===n&&n===r?a=s=i:(a=Wn((.4360747*t+.3850649*n+.1430804*r)/ts),s=Wn((.0139322*t+.0971045*n+.7141733*r)/rs)),new ke(116*i-16,500*(a-i),200*(i-s),e.opacity)}function os(e,t,n,r){return arguments.length===1?ss(e):new ke(e,t,n,r??1)}function ke(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}$t(ke,os,Xt(je,{brighter(e){return new ke(this.l+bn*(e??1),this.a,this.b,this.opacity)},darker(e){return new ke(this.l-bn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ts*jn(t),e=ns*jn(e),n=rs*jn(n),new ie(Gn(3.1338561*t-1.6168667*e-.4906146*n),Gn(-.9787684*t+1.9161415*e+.033454*n),Gn(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Wn(e){return e>kd?Math.pow(e,1/3):e/is+as}function jn(e){return e>dt?e*e*e:is*(e-as)}function Gn(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function zn(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function xd(e){if(e instanceof Ce)return new Ce(e.h,e.c,e.l,e.opacity);if(e instanceof ke||(e=ss(e)),e.a===0&&e.b===0)return new Ce(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*es;return new Ce(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function ls(e,t,n,r){return arguments.length===1?xd(e):new Ce(e,t,n,r??1)}function Ce(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function cs(e){if(isNaN(e.h))return new ke(e.l,0,0,e.opacity);var t=e.h*Zi;return new ke(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}$t(Ce,ls,Xt(je,{brighter(e){return new Ce(this.h,this.c,this.l+bn*(e??1),this.opacity)},darker(e){return new Ce(this.h,this.c,this.l-bn*(e??1),this.opacity)},rgb(){return cs(this).rgb()}}));var ds=-.14861,Gr=1.78277,zr=-.29227,Tn=-.90649,Bt=1.97294,Ga=Bt*Tn,za=Bt*Gr,Ka=Gr*zr-Tn*ds;function Pd(e){if(e instanceof Ze)return new Ze(e.h,e.s,e.l,e.opacity);e instanceof ie||(e=jr(e));var t=e.r/255,n=e.g/255,r=e.b/255,i=(Ka*r+Ga*t-za*n)/(Ka+Ga-za),a=r-i,s=(Bt*(n-i)-zr*a)/Tn,o=Math.sqrt(s*s+a*a)/(Bt*i*(1-i)),l=o?Math.atan2(s,a)*es-120:NaN;return new Ze(l<0?l+360:l,o,i,e.opacity)}function yn(e,t,n,r){return arguments.length===1?Pd(e):new Ze(e,t,n,r??1)}function Ze(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}$t(Ze,yn,Xt(je,{brighter(e){return e=e==null?yt:Math.pow(yt,e),new Ze(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?nt:Math.pow(nt,e),new Ze(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Zi,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),i=Math.sin(e);return new ie(255*(t+n*(ds*r+Gr*i)),255*(t+n*(zr*r+Tn*i)),255*(t+n*(Bt*r)),this.opacity)}}));var Ln=e=>()=>e;function us(e,t){return function(n){return e+n*t}}function Md(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Ad(e,t){var n=t-e;return n?us(e,n>180||n<-180?n-360*Math.round(n/360):n):Ln(isNaN(e)?t:e)}function Cd(e){return(e=+e)==1?ut:function(t,n){return n-t?Md(t,n,e):Ln(isNaN(t)?n:t)}}function ut(e,t){var n=t-e;return n?us(e,n):Ln(isNaN(e)?t:e)}var Ut=(function e(t){var n=Cd(t);function r(i,a){var s=n((i=fn(i)).r,(a=fn(a)).r),o=n(i.g,a.g),l=n(i.b,a.b),c=ut(i.opacity,a.opacity);return function(u){return i.r=s(u),i.g=o(u),i.b=l(u),i.opacity=c(u),i+""}}return r.gamma=e,r})(1);function ps(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),i;return function(a){for(i=0;i<n;++i)r[i]=e[i]*(1-a)+t[i]*a;return r}}function Rd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ed(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,i=new Array(r),a=new Array(n),s;for(s=0;s<r;++s)i[s]=Nn(e[s],t[s]);for(;s<n;++s)a[s]=t[s];return function(o){for(s=0;s<r;++s)a[s]=i[s](o);return a}}function hs(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function fs(e,t){var n={},r={},i;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(i in t)i in e?n[i]=Nn(e[i],t[i]):r[i]=t[i];return function(a){for(i in n)r[i]=n[i](a);return r}}var ur=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Kn=new RegExp(ur.source,"g");function Td(e){return function(){return e}}function Ld(e){return function(t){return e(t)+""}}function Kr(e,t){var n=ur.lastIndex=Kn.lastIndex=0,r,i,a,s=-1,o=[],l=[];for(e=e+"",t=t+"";(r=ur.exec(e))&&(i=Kn.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),o[s]?o[s]+=a:o[++s]=a),(r=r[0])===(i=i[0])?o[s]?o[s]+=i:o[++s]=i:(o[++s]=null,l.push({i:s,x:be(r,i)})),n=Kn.lastIndex;return n<t.length&&(a=t.slice(n),o[s]?o[s]+=a:o[++s]=a),o.length<2?l[0]?Ld(l[0].x):Td(t):(t=l.length,function(c){for(var u=0,d;u<t;++u)o[(d=l[u]).i]=d.x(c);return o.join("")})}function Nn(e,t){var n=typeof t,r;return t==null||n==="boolean"?Ln(t):(n==="number"?be:n==="string"?(r=Ve(t))?(t=r,Ut):Kr:t instanceof Ve?Ut:t instanceof Date?hs:Rd(t)?ps:Array.isArray(t)?Ed:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?fs:be)(e,t)}function ms(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var Xa=180/Math.PI,pr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function bs(e,t,n,r,i,a){var s,o,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),e*r<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*Xa,skewX:Math.atan(l)*Xa,scaleX:s,scaleY:o}}var nn;function Nd(e){const t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?pr:bs(t.a,t.b,t.c,t.d,t.e,t.f)}function Dd(e){return e==null||(nn||(nn=document.createElementNS("http://www.w3.org/2000/svg","g")),nn.setAttribute("transform",e),!(e=nn.transform.baseVal.consolidate()))?pr:(e=e.matrix,bs(e.a,e.b,e.c,e.d,e.e,e.f))}function ys(e,t,n,r){function i(c){return c.length?c.pop()+" ":""}function a(c,u,d,h,m,b){if(c!==d||u!==h){var S=m.push("translate(",null,t,null,n);b.push({i:S-4,x:be(c,d)},{i:S-2,x:be(u,h)})}else(d||h)&&m.push("translate("+d+t+h+n)}function s(c,u,d,h){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),h.push({i:d.push(i(d)+"rotate(",null,r)-2,x:be(c,u)})):u&&d.push(i(d)+"rotate("+u+r)}function o(c,u,d,h){c!==u?h.push({i:d.push(i(d)+"skewX(",null,r)-2,x:be(c,u)}):u&&d.push(i(d)+"skewX("+u+r)}function l(c,u,d,h,m,b){if(c!==d||u!==h){var S=m.push(i(m)+"scale(",null,",",null,")");b.push({i:S-4,x:be(c,d)},{i:S-2,x:be(u,h)})}else(d!==1||h!==1)&&m.push(i(m)+"scale("+d+","+h+")")}return function(c,u){var d=[],h=[];return c=e(c),u=e(u),a(c.translateX,c.translateY,u.translateX,u.translateY,d,h),s(c.rotate,u.rotate,d,h),o(c.skewX,u.skewX,d,h),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,d,h),c=u=null,function(m){for(var b=-1,S=h.length,v;++b<S;)d[(v=h[b]).i]=v.x(m);return d.join("")}}}var gs=ys(Nd,"px, ","px)","deg)"),vs=ys(Dd,", ",")",")"),Id=1e-12;function Ya(e){return((e=Math.exp(e))+1/e)/2}function Od(e){return((e=Math.exp(e))-1/e)/2}function Bd(e){return((e=Math.exp(2*e))-1)/(e+1)}(function e(t,n,r){function i(a,s){var o=a[0],l=a[1],c=a[2],u=s[0],d=s[1],h=s[2],m=u-o,b=d-l,S=m*m+b*b,v,y;if(S<Id)y=Math.log(h/c)/t,v=function(N){return[o+N*m,l+N*b,c*Math.exp(t*N*y)]};else{var _=Math.sqrt(S),k=(h*h-c*c+r*S)/(2*c*n*_),x=(h*h-c*c-r*S)/(2*h*n*_),M=Math.log(Math.sqrt(k*k+1)-k),C=Math.log(Math.sqrt(x*x+1)-x);y=(C-M)/t,v=function(N){var A=N*y,H=Ya(M),V=c/(n*_)*(H*Bd(t*A+M)-Od(M));return[o+V*m,l+V*b,c*H/Ya(t*A+M)]}}return v.duration=Math.abs(y)*1e3*t/Math.SQRT2,v}return i.rho=function(a){var s=Math.max(.001,+a),o=s*s,l=o*o;return e(s,o,l)},i})(Math.SQRT2,2,4);function ws(e){return(function t(n){n=+n;function r(i,a){var s=e((i=yn(i)).h,(a=yn(a)).h),o=ut(i.s,a.s),l=ut(i.l,a.l),c=ut(i.opacity,a.opacity);return function(u){return i.h=s(u),i.s=o(u),i.l=l(Math.pow(u,n)),i.opacity=c(u),i+""}}return r.gamma=t,r})(1)}ws(Ad);ws(ut);var gt=0,Mt=0,Pt=0,Ss=1e3,gn,At,vn=0,rt=0,Dn=0,Ft=typeof performance=="object"&&performance.now?performance:Date,_s=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function In(){return rt||(_s(Ud),rt=Ft.now()+Dn)}function Ud(){rt=0}function wn(){this._call=this._time=this._next=null}wn.prototype=Xr.prototype={constructor:wn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?In():+n)+(t==null?0:+t),!this._next&&At!==this&&(At?At._next=this:gn=this,At=this),this._call=e,this._time=n,hr()},stop:function(){this._call&&(this._call=null,this._time=1/0,hr())}};function Xr(e,t,n){var r=new wn;return r.restart(e,t,n),r}function $s(){In(),++gt;for(var e=gn,t;e;)(t=rt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--gt}function Ja(){rt=(vn=Ft.now())+Dn,gt=Mt=0;try{$s()}finally{gt=0,Hd(),rt=0}}function Fd(){var e=Ft.now(),t=e-vn;t>Ss&&(Dn-=t,vn=e)}function Hd(){for(var e,t=gn,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:gn=n);At=e,hr(r)}function hr(e){if(!gt){Mt&&(Mt=clearTimeout(Mt));var t=e-rt;t>24?(e<1/0&&(Mt=setTimeout(Ja,Math.ceil(e-Ft.now()-Dn)+1)),Pt&&(Pt=clearInterval(Pt))):(Pt||(vn=Ft.now(),Pt=setInterval(Fd,Ss)),gt=1,_s(Ja))}}function fr(e,t,n){var r=new wn;return t=t==null?0:+t,r.restart(i=>{r.stop(),e(i+t)},t,n),r}function mr(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Yr=3;(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Yr);(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Yr);(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Yr);function Sn(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Jr=1.70158;(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Jr);(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Jr);(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Jr);var vt=2*Math.PI,Qr=1,Zr=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=vt);function i(a){return t*Sn(- --a)*Math.sin((r-a)/n)}return i.amplitude=function(a){return e(a,n*vt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=vt);function i(a){return 1-t*Sn(a=+a)*Math.sin((a+r)/n)}return i.amplitude=function(a){return e(a,n*vt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=vt);function i(a){return((a=a*2-1)<0?t*Sn(-a)*Math.sin((r-a)/n):2-t*Sn(a)*Math.sin((r+a)/n))/2}return i.amplitude=function(a){return e(a,n*vt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);var Vd=Ur("start","end","cancel","interrupt"),qd=[],ks=0,Qa=1,br=2,on=3,Za=4,yr=5,ln=6;function On(e,t,n,r,i,a){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Wd(e,n,{name:t,index:r,group:i,on:Vd,tween:qd,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:ks})}function ea(e,t){var n=_e(e,t);if(n.state>ks)throw new Error("too late; already scheduled");return n}function Pe(e,t){var n=_e(e,t);if(n.state>on)throw new Error("too late; already running");return n}function _e(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Wd(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=Xr(a,0,n.time);function a(c){n.state=Qa,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var u,d,h,m;if(n.state!==Qa)return l();for(u in r)if(m=r[u],m.name===n.name){if(m.state===on)return fr(s);m.state===Za?(m.state=ln,m.timer.stop(),m.on.call("interrupt",e,e.__data__,m.index,m.group),delete r[u]):+u<t&&(m.state=ln,m.timer.stop(),m.on.call("cancel",e,e.__data__,m.index,m.group),delete r[u])}if(fr(function(){n.state===on&&(n.state=Za,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=br,n.on.call("start",e,e.__data__,n.index,n.group),n.state===br){for(n.state=on,i=new Array(h=n.tween.length),u=0,d=-1;u<h;++u)(m=n.tween[u].value.call(e,e.__data__,n.index,n.group))&&(i[++d]=m);i.length=d+1}}function o(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=yr,1),d=-1,h=i.length;++d<h;)i[d].call(e,u);n.state===yr&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=ln,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function xs(e,t){var n=e.__transition,r,i,a=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((r=n[s]).name!==t){a=!1;continue}i=r.state>br&&r.state<yr,r.state=ln,r.timer.stop(),r.on.call(i?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[s]}a&&delete e.__transition}}function jd(e){return this.each(function(){xs(this,e)})}function Gd(e,t){var n,r;return function(){var i=Pe(this,e),a=i.tween;if(a!==n){r=n=a;for(var s=0,o=r.length;s<o;++s)if(r[s].name===t){r=r.slice(),r.splice(s,1);break}}i.tween=r}}function zd(e,t,n){var r,i;if(typeof n!="function")throw new Error;return function(){var a=Pe(this,e),s=a.tween;if(s!==r){i=(r=s).slice();for(var o={name:t,value:n},l=0,c=i.length;l<c;++l)if(i[l].name===t){i[l]=o;break}l===c&&i.push(o)}a.tween=i}}function Kd(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=_e(this.node(),n).tween,i=0,a=r.length,s;i<a;++i)if((s=r[i]).name===e)return s.value;return null}return this.each((t==null?Gd:zd)(n,e,t))}function ta(e,t,n){var r=e._id;return e.each(function(){var i=Pe(this,r);(i.value||(i.value={}))[t]=n.apply(this,arguments)}),function(i){return _e(i,r).value[t]}}function Ps(e,t){var n;return(typeof t=="number"?be:t instanceof Ve?Ut:(n=Ve(t))?(t=n,Ut):Kr)(e,t)}function Xd(e){return function(){this.removeAttribute(e)}}function Yd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Jd(e,t,n){var r,i=n+"",a;return function(){var s=this.getAttribute(e);return s===i?null:s===r?a:a=t(r=s,n)}}function Qd(e,t,n){var r,i=n+"",a;return function(){var s=this.getAttributeNS(e.space,e.local);return s===i?null:s===r?a:a=t(r=s,n)}}function Zd(e,t,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o)))}}function eu(e,t,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o)))}}function tu(e,t){var n=Kt(e),r=n==="transform"?vs:Ps;return this.attrTween(e,typeof t=="function"?(n.local?eu:Zd)(n,r,ta(this,"attr."+e,t)):t==null?(n.local?Yd:Xd)(n):(n.local?Qd:Jd)(n,r,t))}function nu(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function ru(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function au(e,t){var n,r;function i(){var a=t.apply(this,arguments);return a!==r&&(n=(r=a)&&ru(e,a)),n}return i._value=t,i}function iu(e,t){var n,r;function i(){var a=t.apply(this,arguments);return a!==r&&(n=(r=a)&&nu(e,a)),n}return i._value=t,i}function su(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=Kt(e);return this.tween(n,(r.local?au:iu)(r,t))}function ou(e,t){return function(){ea(this,e).delay=+t.apply(this,arguments)}}function lu(e,t){return t=+t,function(){ea(this,e).delay=t}}function cu(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ou:lu)(t,e)):_e(this.node(),t).delay}function du(e,t){return function(){Pe(this,e).duration=+t.apply(this,arguments)}}function uu(e,t){return t=+t,function(){Pe(this,e).duration=t}}function pu(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?du:uu)(t,e)):_e(this.node(),t).duration}function hu(e,t){if(typeof t!="function")throw new Error;return function(){Pe(this,e).ease=t}}function fu(e){var t=this._id;return arguments.length?this.each(hu(t,e)):_e(this.node(),t).ease}function mu(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Pe(this,e).ease=n}}function bu(e){if(typeof e!="function")throw new Error;return this.each(mu(this._id,e))}function yu(e){typeof e!="function"&&(e=Vr(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&e.call(l,l.__data__,c,a)&&o.push(l);return new Ee(r,this._parents,this._name,this._id)}function gu(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),s=new Array(r),o=0;o<a;++o)for(var l=t[o],c=n[o],u=l.length,d=s[o]=new Array(u),h,m=0;m<u;++m)(h=l[m]||c[m])&&(d[m]=h);for(;o<r;++o)s[o]=t[o];return new Ee(s,this._parents,this._name,this._id)}function vu(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function wu(e,t,n){var r,i,a=vu(t)?ea:Pe;return function(){var s=a(this,e),o=s.on;o!==r&&(i=(r=o).copy()).on(t,n),s.on=i}}function Su(e,t){var n=this._id;return arguments.length<2?_e(this.node(),n).on.on(e):this.each(wu(n,e,t))}function _u(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function $u(){return this.on("end.remove",_u(this._id))}function ku(e){var t=this._name,n=this._id;typeof e!="function"&&(e=En(e));for(var r=this._groups,i=r.length,a=new Array(i),s=0;s<i;++s)for(var o=r[s],l=o.length,c=a[s]=new Array(l),u,d,h=0;h<l;++h)(u=o[h])&&(d=e.call(u,u.__data__,h,o))&&("__data__"in u&&(d.__data__=u.__data__),c[h]=d,On(c[h],t,n,h,c,_e(u,n)));return new Ee(a,this._parents,t,n)}function xu(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Hr(e));for(var r=this._groups,i=r.length,a=[],s=[],o=0;o<i;++o)for(var l=r[o],c=l.length,u,d=0;d<c;++d)if(u=l[d]){for(var h=e.call(u,u.__data__,d,l),m,b=_e(u,n),S=0,v=h.length;S<v;++S)(m=h[S])&&On(m,t,n,S,h,b);a.push(h),s.push(u)}return new Ee(a,s,t,n)}var Pu=_t.prototype.constructor;function Mu(){return new Pu(this._groups,this._parents)}function Au(e,t){var n,r,i;return function(){var a=tt(this,e),s=(this.style.removeProperty(e),tt(this,e));return a===s?null:a===n&&s===r?i:i=t(n=a,r=s)}}function Ms(e){return function(){this.style.removeProperty(e)}}function Cu(e,t,n){var r,i=n+"",a;return function(){var s=tt(this,e);return s===i?null:s===r?a:a=t(r=s,n)}}function Ru(e,t,n){var r,i,a;return function(){var s=tt(this,e),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(e),tt(this,e))),s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o))}}function Eu(e,t){var n,r,i,a="style."+t,s="end."+a,o;return function(){var l=Pe(this,e),c=l.on,u=l.value[a]==null?o||(o=Ms(t)):void 0;(c!==n||i!==u)&&(r=(n=c).copy()).on(s,i=u),l.on=r}}function Tu(e,t,n){var r=(e+="")=="transform"?gs:Ps;return t==null?this.styleTween(e,Au(e,r)).on("end.style."+e,Ms(e)):typeof t=="function"?this.styleTween(e,Ru(e,r,ta(this,"style."+e,t))).each(Eu(this._id,e)):this.styleTween(e,Cu(e,r,t),n).on("end.style."+e,null)}function Lu(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function Nu(e,t,n){var r,i;function a(){var s=t.apply(this,arguments);return s!==i&&(r=(i=s)&&Lu(e,s,n)),r}return a._value=t,a}function Du(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,Nu(e,t,n??""))}function Iu(e){return function(){this.textContent=e}}function Ou(e){return function(){var t=e(this);this.textContent=t??""}}function Bu(e){return this.tween("text",typeof e=="function"?Ou(ta(this,"text",e)):Iu(e==null?"":e+""))}function Uu(e){return function(t){this.textContent=e.call(this,t)}}function Fu(e){var t,n;function r(){var i=e.apply(this,arguments);return i!==n&&(t=(n=i)&&Uu(i)),t}return r._value=e,r}function Hu(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Fu(e))}function Vu(){for(var e=this._name,t=this._id,n=As(),r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var u=_e(l,t);On(l,e,n,c,s,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Ee(r,this._parents,e,n)}function qu(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,s){var o={value:s},l={value:function(){--i===0&&a()}};n.each(function(){var c=Pe(this,r),u=c.on;u!==e&&(t=(e=u).copy(),t._.cancel.push(o),t._.interrupt.push(o),t._.end.push(l)),c.on=t}),i===0&&a()})}var Wu=0;function Ee(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function As(){return++Wu}var Me=_t.prototype;Ee.prototype={constructor:Ee,select:ku,selectAll:xu,selectChild:Me.selectChild,selectChildren:Me.selectChildren,filter:yu,merge:gu,selection:Mu,transition:Vu,call:Me.call,nodes:Me.nodes,node:Me.node,size:Me.size,empty:Me.empty,each:Me.each,on:Su,attr:tu,attrTween:su,style:Tu,styleTween:Du,text:Bu,textTween:Hu,remove:$u,tween:Kd,delay:cu,duration:pu,ease:fu,easeVarying:bu,end:qu,[Symbol.iterator]:Me[Symbol.iterator]};var ju={time:null,delay:0,duration:250,ease:mr};function Gu(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function zu(e){var t,n;e instanceof Ee?(t=e._id,e=e._name):(t=As(),(n=ju).time=In(),e=e==null?null:e+"");for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&On(l,e,t,c,s,n||Gu(l,t));return new Ee(r,this._parents,e,t)}_t.prototype.interrupt=jd;_t.prototype.transition=zu;const Ct=Math.PI,gr=2*Ct,Ke=1e-6,Ku=gr-Ke;function Cs(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Xu(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return Cs;const n=10**t;return function(r){this._+=r[0];for(let i=1,a=r.length;i<a;++i)this._+=Math.round(arguments[i]*n)/n+r[i]}}function Rs(e,t,n,r){return e===n&&t===r}function Yu(e){const t=Math.floor(e);if(!(t<=15))return Rs;const n=10**t,r=function(i){return Math.round(i*n)};return function(i,a,s,o){return r(i)===r(s)&&r(a)===r(o)}}class Es{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?Cs:Xu(t),this._equal=t==null?Rs:Yu(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,i){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+i}`}bezierCurveTo(t,n,r,i,a,s){this._append`C${+t},${+n},${+r},${+i},${this._x1=+a},${this._y1=+s}`}arcTo(t,n,r,i,a){if(t=+t,n=+n,r=+r,i=+i,a=+a,a<0)throw new Error(`negative radius: ${a}`);let s=this._x1,o=this._y1,l=r-t,c=i-n,u=s-t,d=o-n,h=u*u+d*d;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(h>Ke)if(!(Math.abs(d*l-c*u)>Ke)||!a)this._append`L${this._x1=t},${this._y1=n}`;else{let m=r-s,b=i-o,S=l*l+c*c,v=m*m+b*b,y=Math.sqrt(S),_=Math.sqrt(h),k=a*Math.tan((Ct-Math.acos((S+h-v)/(2*y*_)))/2),x=k/_,M=k/y;Math.abs(x-1)>Ke&&this._append`L${t+x*u},${n+x*d}`,this._append`A${a},${a},0,0,${+(d*m>u*b)},${this._x1=t+M*l},${this._y1=n+M*c}`}}arc(t,n,r,i,a,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(i),l=r*Math.sin(i),c=t+o,u=n+l,d=1^s,h=s?i-a:a-i;if(this._x1===null?this._append`M${c},${u}`:(Math.abs(this._x1-c)>Ke||Math.abs(this._y1-u)>Ke)&&this._append`L${c},${u}`,!!r){if(h<0&&(h=h%gr+gr),h>Ku)this._append`A${r},${r},0,1,${d},${t-o},${n-l}A${r},${r},0,1,${d},${this._x1=c},${this._y1=u}`;else if(h>Ke){const m=t+r*Math.cos(a),b=n+r*Math.sin(a);if(h>=Ct&&this._equal(c,u,m,b)){h/=2;let S=i+h;this._append`A${r},${r},0,${+(h>=Ct)},${d},${t+r*Math.cos(S)},${n+r*Math.sin(S)}`}this._append`A${r},${r},0,${+(h>=Ct)},${d},${this._x1=m},${this._y1=b}`}}}rect(t,n,r,i){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+i}h${-r}Z`}toString(){return this._}}function Ju(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function _n(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function wt(e){return e=_n(Math.abs(e)),e?e[1]:NaN}function Qu(e,t){return function(n,r){for(var i=n.length,a=[],s=0,o=e[0],l=0;i>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),a.push(n.substring(i-=o,i+o)),!((l+=o+1)>r));)o=e[s=(s+1)%e.length];return a.reverse().join(t)}}function Zu(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var ep=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Ht(e){if(!(t=ep.exec(e)))throw new Error("invalid format: "+e);var t;return new Bn({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Ht.prototype=Bn.prototype;function Bn(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Bn.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function tp(e){e:for(var t=e.length,n=1,r=-1,i;n<t;++n)switch(e[n]){case".":r=i=n;break;case"0":r===0&&(r=n),i=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(i+1):e}var $n;function np(e,t){var n=_n(e,t);if(!n)return $n=void 0,e.toPrecision(t);var r=n[0],i=n[1],a=i-($n=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,s=r.length;return a===s?r:a>s?r+new Array(a-s+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+_n(e,Math.max(0,t+a-1))[0]}function ei(e,t){var n=_n(e,t);if(!n)return e+"";var r=n[0],i=n[1];return i<0?"0."+new Array(-i).join("0")+r:r.length>i+1?r.slice(0,i+1)+"."+r.slice(i+1):r+new Array(i-r.length+2).join("0")}var ti={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:Ju,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>ei(e*100,t),r:ei,s:np,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function ni(e){return e}var ri=Array.prototype.map,ai=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Ts(e){var t=e.grouping===void 0||e.thousands===void 0?ni:Qu(ri.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",i=e.decimal===void 0?".":e.decimal+"",a=e.numerals===void 0?ni:Zu(ri.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",o=e.minus===void 0?"−":e.minus+"",l=e.nan===void 0?"NaN":e.nan+"";function c(d,h){d=Ht(d);var m=d.fill,b=d.align,S=d.sign,v=d.symbol,y=d.zero,_=d.width,k=d.comma,x=d.precision,M=d.trim,C=d.type;C==="n"?(k=!0,C="g"):ti[C]||(x===void 0&&(x=12),M=!0,C="g"),(y||m==="0"&&b==="=")&&(y=!0,m="0",b="=");var N=(h&&h.prefix!==void 0?h.prefix:"")+(v==="$"?n:v==="#"&&/[boxX]/.test(C)?"0"+C.toLowerCase():""),A=(v==="$"?r:/[%p]/.test(C)?s:"")+(h&&h.suffix!==void 0?h.suffix:""),H=ti[C],V=/[defgprs%]/.test(C);x=x===void 0?6:/[gprs]/.test(C)?Math.max(1,Math.min(21,x)):Math.max(0,Math.min(20,x));function F(E){var U=N,W=A,P,I,T;if(C==="c")W=H(E)+W,E="";else{E=+E;var w=E<0||1/E<0;if(E=isNaN(E)?l:H(Math.abs(E),x),M&&(E=tp(E)),w&&+E==0&&S!=="+"&&(w=!1),U=(w?S==="("?S:o:S==="-"||S==="("?"":S)+U,W=(C==="s"&&!isNaN(E)&&$n!==void 0?ai[8+$n/3]:"")+W+(w&&S==="("?")":""),V){for(P=-1,I=E.length;++P<I;)if(T=E.charCodeAt(P),48>T||T>57){W=(T===46?i+E.slice(P+1):E.slice(P))+W,E=E.slice(0,P);break}}}k&&!y&&(E=t(E,1/0));var R=U.length+E.length+W.length,L=R<_?new Array(_-R+1).join(m):"";switch(k&&y&&(E=t(L+E,L.length?_-W.length:1/0),L=""),b){case"<":E=U+E+W+L;break;case"=":E=U+L+E+W;break;case"^":E=L.slice(0,R=L.length>>1)+U+E+W+L.slice(R);break;default:E=L+U+E+W;break}return a(E)}return F.toString=function(){return d+""},F}function u(d,h){var m=Math.max(-8,Math.min(8,Math.floor(wt(h)/3)))*3,b=Math.pow(10,-m),S=c((d=Ht(d),d.type="f",d),{suffix:ai[8+m/3]});return function(v){return S(b*v)}}return{format:c,formatPrefix:u}}var rn,na,ra;Ls({thousands:",",grouping:[3],currency:["$",""]});function Ls(e){return rn=Ts(e),na=rn.format,ra=rn.formatPrefix,rn}function Ns(e){return Math.max(0,-wt(Math.abs(e)))}function Ds(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(wt(t)/3)))*3-wt(Math.abs(e)))}function Is(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,wt(t)-wt(e))+1}function aa(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}const vr=Symbol("implicit");function ia(){var e=new lr,t=[],n=[],r=vr;function i(a){let s=e.get(a);if(s===void 0){if(r!==vr)return r;e.set(a,s=t.push(a)-1)}return n[s%n.length]}return i.domain=function(a){if(!arguments.length)return t.slice();t=[],e=new lr;for(const s of a)e.has(s)||e.set(s,t.push(s)-1);return i},i.range=function(a){return arguments.length?(n=Array.from(a),i):n.slice()},i.unknown=function(a){return arguments.length?(r=a,i):r},i.copy=function(){return ia(t,n).unknown(r)},aa.apply(i,arguments),i}function sa(){var e=ia().unknown(void 0),t=e.domain,n=e.range,r=0,i=1,a,s,o=!1,l=0,c=0,u=.5;delete e.unknown;function d(){var h=t().length,m=i<r,b=m?i:r,S=m?r:i;a=(S-b)/Math.max(1,h-l+c*2),o&&(a=Math.floor(a)),b+=(S-b-a*(h-l))*u,s=a*(1-l),o&&(b=Math.round(b),s=Math.round(s));var v=Fi(h).map(function(y){return b+a*y});return n(m?v.reverse():v)}return e.domain=function(h){return arguments.length?(t(h),d()):t()},e.range=function(h){return arguments.length?([r,i]=h,r=+r,i=+i,d()):[r,i]},e.rangeRound=function(h){return[r,i]=h,r=+r,i=+i,o=!0,d()},e.bandwidth=function(){return s},e.step=function(){return a},e.round=function(h){return arguments.length?(o=!!h,d()):o},e.padding=function(h){return arguments.length?(l=Math.min(1,c=+h),d()):l},e.paddingInner=function(h){return arguments.length?(l=Math.min(1,h),d()):l},e.paddingOuter=function(h){return arguments.length?(c=+h,d()):c},e.align=function(h){return arguments.length?(u=Math.max(0,Math.min(1,h)),d()):u},e.copy=function(){return sa(t(),[r,i]).round(o).paddingInner(l).paddingOuter(c).align(u)},aa.apply(d(),arguments)}function Os(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return Os(t())},e}function wr(){return Os(sa.apply(null,arguments).paddingInner(1))}function rp(e){return function(){return e}}function ap(e){return+e}var ii=[0,1];function ot(e){return e}function Sr(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:rp(isNaN(t)?NaN:.5)}function ip(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function sp(e,t,n){var r=e[0],i=e[1],a=t[0],s=t[1];return i<r?(r=Sr(i,r),a=n(s,a)):(r=Sr(r,i),a=n(a,s)),function(o){return a(r(o))}}function op(e,t,n){var r=Math.min(e.length,t.length)-1,i=new Array(r),a=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)i[s]=Sr(e[s],e[s+1]),a[s]=n(t[s],t[s+1]);return function(o){var l=or(e,o,1,r)-1;return a[l](i[l](o))}}function lp(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function cp(){var e=ii,t=ii,n=Nn,r,i,a,s=ot,o,l,c;function u(){var h=Math.min(e.length,t.length);return s!==ot&&(s=ip(e[0],e[h-1])),o=h>2?op:sp,l=c=null,d}function d(h){return h==null||isNaN(h=+h)?a:(l||(l=o(e.map(r),t,n)))(r(s(h)))}return d.invert=function(h){return s(i((c||(c=o(t,e.map(r),be)))(h)))},d.domain=function(h){return arguments.length?(e=Array.from(h,ap),u()):e.slice()},d.range=function(h){return arguments.length?(t=Array.from(h),u()):t.slice()},d.rangeRound=function(h){return t=Array.from(h),n=ms,u()},d.clamp=function(h){return arguments.length?(s=h?!0:ot,u()):s!==ot},d.interpolate=function(h){return arguments.length?(n=h,u()):n},d.unknown=function(h){return arguments.length?(a=h,d):a},function(h,m){return r=h,i=m,u()}}function dp(){return cp()(ot,ot)}function Bs(e,t,n,r){var i=Ui(e,t,n),a;switch(r=Ht(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(a=Ds(i,s))&&(r.precision=a),ra(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=Is(i,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=Ns(i))&&(r.precision=a-(r.type==="%")*2);break}}return na(r)}function up(e){var t=e.domain;return e.ticks=function(n){var r=t();return Bi(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var i=t();return Bs(i[0],i[i.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),i=0,a=r.length-1,s=r[i],o=r[a],l,c,u=10;for(o<s&&(c=s,s=o,o=c,c=i,i=a,a=c);u-- >0;){if(c=pn(s,o,n),c===l)return r[i]=s,r[a]=o,t(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return e},e}function oa(){var e=dp();return e.copy=function(){return lp(e,oa())},aa.apply(e,arguments),up(e)}function ae(e){return function(){return e}}const si=1e-12;function Us(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new Es(t)}function Fs(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Hs(e){this._context=e}Hs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function la(e){return new Hs(e)}function Vs(e){return e[0]}function qs(e){return e[1]}function ca(e,t){var n=ae(!0),r=null,i=la,a=null,s=Us(o);e=typeof e=="function"?e:e===void 0?Vs:ae(e),t=typeof t=="function"?t:t===void 0?qs:ae(t);function o(l){var c,u=(l=Fs(l)).length,d,h=!1,m;for(r==null&&(a=i(m=s())),c=0;c<=u;++c)!(c<u&&n(d=l[c],c,l))===h&&((h=!h)?a.lineStart():a.lineEnd()),h&&a.point(+e(d,c,l),+t(d,c,l));if(m)return a=null,m+""||null}return o.x=function(l){return arguments.length?(e=typeof l=="function"?l:ae(+l),o):e},o.y=function(l){return arguments.length?(t=typeof l=="function"?l:ae(+l),o):t},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:ae(!!l),o):n},o.curve=function(l){return arguments.length?(i=l,r!=null&&(a=i(r)),o):i},o.context=function(l){return arguments.length?(l==null?r=a=null:a=i(r=l),o):r},o}function Ws(e,t,n){var r=null,i=ae(!0),a=null,s=la,o=null,l=Us(c);e=typeof e=="function"?e:e===void 0?Vs:ae(+e),t=typeof t=="function"?t:ae(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?qs:ae(+n);function c(d){var h,m,b,S=(d=Fs(d)).length,v,y=!1,_,k=new Array(S),x=new Array(S);for(a==null&&(o=s(_=l())),h=0;h<=S;++h){if(!(h<S&&i(v=d[h],h,d))===y)if(y=!y)m=h,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),b=h-1;b>=m;--b)o.point(k[b],x[b]);o.lineEnd(),o.areaEnd()}y&&(k[h]=+e(v,h,d),x[h]=+t(v,h,d),o.point(r?+r(v,h,d):k[h],n?+n(v,h,d):x[h]))}if(_)return o=null,_+""||null}function u(){return ca().defined(i).curve(s).context(a)}return c.x=function(d){return arguments.length?(e=typeof d=="function"?d:ae(+d),r=null,c):e},c.x0=function(d){return arguments.length?(e=typeof d=="function"?d:ae(+d),c):e},c.x1=function(d){return arguments.length?(r=d==null?null:typeof d=="function"?d:ae(+d),c):r},c.y=function(d){return arguments.length?(t=typeof d=="function"?d:ae(+d),n=null,c):t},c.y0=function(d){return arguments.length?(t=typeof d=="function"?d:ae(+d),c):t},c.y1=function(d){return arguments.length?(n=d==null?null:typeof d=="function"?d:ae(+d),c):n},c.lineX0=c.lineY0=function(){return u().x(e).y(t)},c.lineY1=function(){return u().x(e).y(n)},c.lineX1=function(){return u().x(r).y(t)},c.defined=function(d){return arguments.length?(i=typeof d=="function"?d:ae(!!d),c):i},c.curve=function(d){return arguments.length?(s=d,a!=null&&(o=s(a)),c):s},c.context=function(d){return arguments.length?(d==null?a=o=null:o=s(a=d),c):a},c}function kn(){}function oi(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function da(e){this._context=e}da.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:oi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:oi(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function js(e,t){this._basis=new da(e),this._beta=t}js.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,s=t[n]-i,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(r+l*a),this._beta*t[o]+(1-this._beta)*(i+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};(function e(t){function n(r){return t===1?new da(r):new js(r,t)}return n.beta=function(r){return e(+r)},n})(.85);function xn(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function ua(e,t){this._context=e,this._k=(1-t)/6}ua.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:xn(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:xn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ua(r,t)}return n.tension=function(r){return e(+r)},n})(0);function pa(e,t){this._context=e,this._k=(1-t)/6}pa.prototype={areaStart:kn,areaEnd:kn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:xn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new pa(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ha(e,t){this._context=e,this._k=(1-t)/6}ha.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:xn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ha(r,t)}return n.tension=function(r){return e(+r)},n})(0);function fa(e,t,n){var r=e._x1,i=e._y1,a=e._x2,s=e._y2;if(e._l01_a>si){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,l=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/l,i=(i*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/l}if(e._l23_a>si){var c=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,u=3*e._l23_a*(e._l23_a+e._l12_a);a=(a*c+e._x1*e._l23_2a-t*e._l12_2a)/u,s=(s*c+e._y1*e._l23_2a-n*e._l12_2a)/u}e._context.bezierCurveTo(r,i,a,s,e._x2,e._y2)}function Gs(e,t){this._context=e,this._alpha=t}Gs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:fa(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Gs(r,t):new ua(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function zs(e,t){this._context=e,this._alpha=t}zs.prototype={areaStart:kn,areaEnd:kn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:fa(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new zs(r,t):new pa(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Ks(e,t){this._context=e,this._alpha=t}Ks.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:fa(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Ks(r,t):new ha(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function li(e){return e<0?-1:1}function ci(e,t,n){var r=e._x1-e._x0,i=t-e._x1,a=(e._y1-e._y0)/(r||i<0&&-0),s=(n-e._y1)/(i||r<0&&-0),o=(a*i+s*r)/(r+i);return(li(a)+li(s))*Math.min(Math.abs(a),Math.abs(s),.5*Math.abs(o))||0}function di(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Xn(e,t,n){var r=e._x0,i=e._y0,a=e._x1,s=e._y1,o=(a-r)/3;e._context.bezierCurveTo(r+o,i+o*t,a-o,s-o*n,a,s)}function Pn(e){this._context=e}Pn.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Xn(this,this._t0,di(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Xn(this,di(this,n=ci(this,e,t)),n);break;default:Xn(this,this._t0,n=ci(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};Object.create(Pn.prototype).point=function(e,t){Pn.prototype.point.call(this,t,e)};function _r(e){return new Pn(e)}function lt(e,t,n){this.k=e,this.x=t,this.y=n}lt.prototype={constructor:lt,scale:function(e){return e===1?this:new lt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new lt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};lt.prototype;const pp=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:Bn,InternMap:lr,Path:Es,ZoomTransform:lt,area:Ws,ascending:Tt,axisLeft:Hi,bisect:or,bisectRight:or,bisector:Br,color:Ve,creator:Fr,cubehelix:yn,curveLinear:la,curveMonotoneX:_r,descending:Oi,dispatch:Ur,easeCubic:mr,easeCubicInOut:mr,get format(){return na},formatDefaultLocale:Ls,formatLocale:Ts,get formatPrefix(){return ra},formatSpecifier:Ht,hcl:ls,hsl:Qi,interpolate:Nn,interpolateDate:hs,interpolateNumber:be,interpolateNumberArray:ps,interpolateObject:fs,interpolateRgb:Ut,interpolateRound:ms,interpolateString:Kr,interpolateTransformCss:gs,interpolateTransformSvg:vs,interrupt:xs,lab:os,line:ca,matcher:Vr,namespace:Kt,namespaces:dr,now:In,precisionFixed:Ns,precisionPrefix:Ds,precisionRound:Is,range:Fi,rgb:fn,scaleBand:sa,scaleImplicit:vr,scaleLinear:oa,scaleOrdinal:ia,scalePoint:wr,select:Yi,selection:_t,selector:En,selectorAll:Hr,style:tt,tickFormat:Bs,tickIncrement:pn,tickStep:Ui,ticks:Bi,timeout:fr,timer:Xr,timerFlush:$s,window:qr},Symbol.toStringTag,{value:"Module"}));function ze(e){const t=Number(e);return Number.isFinite(t)?t:0}function ui(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!t)return null;let n=Number(t[1]);const r=Number(t[2]),i=Number(t[3]||0),a=(t[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:i}}function hp(e){var d;if(!e)return null;const t=e.scheduledAt??e.startTime??e.dateTime??e.date??e.matchDate;if(t&&typeof t=="object"){if(typeof t.toDate=="function"){const h=t.toDate();return isNaN((d=h==null?void 0:h.getTime)==null?void 0:d.call(h))?null:h}if(typeof t.seconds=="number"){const h=new Date(t.seconds*1e3);return isNaN(h.getTime())?null:h}}const n=String(t||"").trim();if(!n)return null;const r=String(e.time??e.matchTime??"").trim(),i=ui(r),a=ui(n),s=i||a||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!i){const h=new Date(n);if(!isNaN(h.getTime()))return h}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,u=new Date(c);return isNaN(u.getTime())?null:(i&&!/\d{1,2}:\d{2}/.test(n)?u.setHours(i.hh,i.mm,i.ss,0):!i&&!a&&u.setHours(9,0,0,0),u)}function ve(e){if(!e)return"UPCOMING";const t=String(e.matchStatus||e.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(t))return"LIVE";if(/CANCEL/.test(t))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(t))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(t))return e.result&&!/CANCEL/i.test(String(e.result))?"COMPLETED":"UPCOMING";const n=[t,e.result,e.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(e.ourScore||"").trim()&&String(e.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function Vt(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Xs(e){if(!e)return null;const t=ve(e);if(t==="CANCELLED"||t==="UPCOMING"||t==="LIVE")return null;const n=String(e.opponent||"").trim().toUpperCase(),r=u=>{const d=String(u||"").trim().toUpperCase();if(!d)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(d))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(d))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(d)||n&&d.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(d)&&!/\bRDM\b/.test(d))return"LOSS";const h=d.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(h){const m=h[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!m||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(m)?"WIN":"LOSS"}return null},i=r(e.result);if(i)return i;const a=r(e.status||e.matchStatus);if(a)return a;const s=String(e.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=Vt(e.ourScore),c=Vt(e.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Ys(e){const t=Array.isArray(e)?e:[],n={ALL:t.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,i=0,a=0,s=0,o=null;const l=[];t.forEach((k,x)=>{var N;const M=ve(k);M==="LIVE"?n.LIVE++:M==="COMPLETED"?n.COMPLETED++:M==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const C=Xs(k);if(C==="WIN"?r++:C==="LOSS"?i++:C==="TIE"?a++:C==="NO_RESULT"&&s++,C==="WIN"||C==="LOSS"||C==="TIE"||C==="NO_RESULT"){const A=hp(k),H=(A==null?void 0:A.getTime())||Number(k.createdMs||0)||t.length-x,V=String(k.date||k.matchDate||"").trim();let F="";if(A&&!isNaN(A.getTime()))F=A.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(V)F=V;else if(k.updatedAt&&typeof k.updatedAt.toDate=="function"){const U=k.updatedAt.toDate();isNaN((N=U==null?void 0:U.getTime)==null?void 0:N.call(U))||(F=U.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(k.createdMs||0)>0&&(F=new Date(Number(k.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const E=C==="WIN"?"W":C==="LOSS"?"L":C==="TIE"?"T":"NR";l.push({code:E,outcome:C,ts:H,date:V,dateLabel:F||"Result logged",opponent:String(k.opponent||"Opponent").trim()||"Opponent",venue:String(k.venueName||k.venue||"").trim(),potm:String(k.potm||"").trim(),ourScore:String(k.ourScore||"").trim(),oppScore:String(k.oppScore||"").trim(),result:String(k.result||k.margin||k.note||"").trim()})}if(M==="COMPLETED"||M==="LIVE"){const A=Vt(k.ourScore);A&&A.runs>=0&&String(k.ourScore||"").trim()&&(!o||A.runs>o.runs||A.runs===o.runs&&(A.wickets??99)<(o.wickets??99))&&(o={runs:A.runs,wickets:A.wickets,display:String(k.ourScore).trim(),opponent:k.opponent||"Opponent"})}});const c=n.COMPLETED,u=r+i+a,d=u>0?u:c>s?c-s:0,h=d>0?Math.round(r/d*1e3)/10:null,m=h===null?"—":Number.isInteger(h)?`${h}%`:`${h.toFixed(1)}%`;l.sort((k,x)=>x.ts-k.ts);let b=0;for(const k of l)if(k.outcome!=="NO_RESULT")if(k.outcome==="WIN")b++;else break;const S=l.slice(0,5);let v=0,y=0;const _=[...l.slice(0,8)].reverse().map((k,x)=>{k.outcome==="WIN"?(v++,y++):(k.outcome==="LOSS"||k.outcome==="TIE")&&y++;const M=y>0?Math.round(v/y*1e3)/10:v>0?100:50;return{...k,index:x+1,runningWinPct:M}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:i,ties:a,noResult:s,decided:u,winStreak:b,winPctNum:h,winPctText:m,highestScore:o,recentForm:S,recentTrend:_}}function Js(e){const t=(e||[]).filter(a=>{const s=ve(a);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!t.length)return null;const n=t.find(a=>a.isBestMatch===!0||a.bestMatch===!0);if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:t.length};const i=t.map((a,s)=>{const o=Vt(a.ourScore),l=Vt(a.oppScore),u=Xs(a)==="WIN",d=(o==null?void 0:o.runs)||0,h=(l==null?void 0:l.runs)||0,m=d+h,b=o&&l?Math.abs(d-h):null,S=b!==null&&b<=15,v=u&&b!==null&&b>=40;let y=0;u&&(y+=1e3),y+=m,S&&(y+=120),v&&(y+=80),a.potm&&(y+=60),a.batting&&(y+=40),a.bowling&&(y+=40);let _="Top Logged Match Result";return u&&S?_="Thriller Victory · Narrow Margin Contest":u&&v?_="Commanding RDM Victory":u&&d>0?_=`RDM Victory · ${d} Runs Scored`:a.potm?_=`Standout Performance · POTM ${$(a.potm)}`:m>0&&(_=`High-Scoring Match · ${m} Combined Runs`),{match:a,pts:y,reason:_,idx:s}}).sort((a,s)=>s.pts-a.pts||a.idx-s.idx)[0];return{match:i.match,reason:i.reason,completedCount:t.length}}function ma(e,t,n,r){var o;const i=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(e||[]).map(l=>{const c=(t||[]).filter(y=>y.playerId===l.id).reduce((y,_)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(x=>{y[x]=ze(y[x])+ze(_[x])}),y.highScore=Math.max(ze(y.highScore),ze(_.highScore)),y.strikeRate=Math.max(ze(y.strikeRate),ze(_.strikeRate));const k=ze(_.economy);return k>0&&(y.economy=y.economy>0?Math.min(y.economy,k):k),_.bestBowling&&(y.bestBowling=_.bestBowling),y},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),u=i(l.name),d=i(l.id),h=(n||[]).filter(y=>{const _=i(y.potm);return _&&(u&&_.includes(u)||d&&_.includes(d))}).length,m=(r||[]).filter(y=>{if(!/player of the match|potm/i.test(`${y.title||""} ${y.detail||""}`))return!1;const _=i(y.playerName);return _&&(u&&_.includes(u)||d&&_.includes(d))}).length,b=Math.max(h,m),S=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+b*30,v=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||b>0;return{p:l,s:c,potmCount:b,mvpPoints:S,hasPerformance:v}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Qs(e,t){const n=String(e||"").trim();if(!n||!Array.isArray(t)||!t.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=r(n);if(!i)return null;const a=t.find(o=>r(o.id)===i||r(o.name)===i);if(a)return a;const s=t.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(i.includes(l)||l.includes(i))||c&&i.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function qt(e=1,t="Player of the Match"){const n=Number(e)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${p(t)}" aria-label="${p(t)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${p(String(e))}×</span>`:""}</span>`}function ba(e="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${p(e)}</span>`}function Wt(e,t=""){const n=Pr(e,t),r=n===t||n===O.logoPath;return{src:n,isCrest:r}}function fp(e,t){if(!e||!pp)return;const n=Array.isArray(t==null?void 0:t.recentTrend)?t.recentTrend:[],r=Yi(e);r.selectAll("svg.matchTrendSvg").remove();const i=680,a=168,s={top:20,right:24,bottom:32,left:42},o=i-s.left-s.right,l=a-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${i} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),u=c.append("defs"),d="rdmTrendAreaGrad",h=u.append("linearGradient").attr("id",d).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");h.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),h.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),h.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const m=c.append("g").attr("transform",`translate(${s.left},${s.top})`),b=oa().domain([0,100]).range([l,0]);m.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",P=>P===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",P=>b(P)).attr("y2",P=>b(P));const S=Hi(b).tickValues([0,50,100]).tickFormat(P=>`${P}%`).tickSize(0).tickPadding(8);if(m.append("g").attr("class","rdmD3Axis").call(S).select(".domain").remove(),!n.length){const P=["M1","M2","M3","M4","M5"],I=wr().domain(P).range([28,o-28]);m.selectAll("text.rdmD3XLabel").data(P).join("text").attr("class","rdmD3XLabel").attr("x",T=>I(T)).attr("y",l+20).attr("text-anchor","middle").text(T=>T),m.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",b(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const y=n.map((P,I)=>I),_=wr().domain(y).range(n.length===1?[o/2,o/2]:[30,o-30]),k=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),x=P=>P.code==="W"?l*.86:P.code==="T"?l*.52:P.code==="NR"?l*.36:l*.24,M=P=>P.code==="W"?"is-win":P.code==="L"?"is-loss":P.code==="T"?"is-tie":"is-nr";if(m.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",P=>`rdmD3Stem ${M(P)}`).attr("x",(P,I)=>_(I)-k/2).attr("y",P=>l-x(P)).attr("width",k).attr("height",P=>x(P)).attr("rx",5),n.length>1){const P=Ws().x((T,w)=>_(w)).y0(l).y1(T=>b(T.runningWinPct)).curve(_r);m.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${d})`).attr("d",P);const I=ca().x((T,w)=>_(w)).y(T=>b(T.runningWinPct)).curve(_r);m.append("path").datum(n).attr("class","rdmD3Line").attr("d",I)}const C=P=>{const I=$(P||"Opp");return I.length>10?I.slice(0,9)+"…":I};m.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(P,I)=>`rdmD3XLabel${I===n.length-1?" is-latest":""}`).attr("x",(P,I)=>_(I)).attr("y",l+20).attr("text-anchor","middle").text((P,I)=>`M${I+1} · ${C(P.opponent)}`);const N=m.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),A=e.querySelector(".matchTrendTooltip"),H=P=>{if(m.selectAll("rect.rdmD3Stem").classed("is-hovered",(I,T)=>T===P),m.selectAll("g.rdmD3Node").classed("is-hovered",(I,T)=>T===P),P>=0&&P<n.length){const I=_(P);N.attr("x1",I).attr("x2",I).style("opacity",1)}else N.style("opacity",0)},V=(P,I)=>{if(!A)return;H(I);const T=$(P.opponent||"Opponent"),w=P.dateLabel||P.date||"Result logged",R=P.venue?$(P.venue):"",L=P.ourScore||P.oppScore?`RDM ${P.ourScore||"—"} vs ${P.oppScore||"—"}`:"",q=P.code==="W"?"WIN":P.code==="L"?"LOSS":P.code==="T"?"TIE":"NR",j=P.result?$(P.result):P.code==="W"?"RDM Won":P.code==="L"?"RDM Lost":P.code==="T"?"Match Tied":"No Result",z=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${p(T)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${p(w)}</strong></div>`];R&&z.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${p(R)}</strong></div>`),L&&z.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${p(L)}</strong></div>`);const K=P.potm?`<span>POTM: <b>${p($(P.potm))}</b></span>`:"";A.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${M(P)}">${p(q)}</b><span class="matchTrendTipMatchNum">Match ${I+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${z.join("")}</div><div class="matchTrendTipMeta">${p(j)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${p(String(P.runningWinPct))}%</b></span>${K}</div>`,A.hidden=!1;const ee=(s.left+_(I))/i*100,ce=(s.top+b(P.runningWinPct))/a*100,Ge=ce<50;A.classList.toggle("is-below",Ge),A.style.left=`${Math.min(78,Math.max(22,ee))}%`,A.style.top=Ge?`${Math.min(84,ce+11)}%`:`${Math.max(14,ce-9)}%`},F=()=>{H(-1),A&&(A.hidden=!0,A.classList.remove("is-below"))},E=n.length>1?(o-60)/(n.length-1):o,U=n.length>1?Math.max(44,E):o;m.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(P,I)=>_(I)-U/2).attr("y",0).attr("width",U).attr("height",l).on("mouseenter",function(P,I){V(I,n.indexOf(I))}).on("click",function(P,I){const T=n.indexOf(I);A&&!A.hidden&&A.dataset.activeIdx===String(T)?(F(),delete A.dataset.activeIdx):(A&&(A.dataset.activeIdx=String(T)),V(I,T))});const W=m.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(P,I)=>`rdmD3Node ${M(P)}${I===n.length-1?" is-latest":""}`).attr("transform",(P,I)=>`translate(${_(I)},${b(P.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(P,I)=>`Match ${I+1}, Opponent ${$(P.opponent)}, Date ${P.dateLabel||"logged date"}, Result ${P.code}, running win rate ${P.runningWinPct}%`);W.append("circle").attr("class","rdmD3Hit").attr("r",16),W.append("circle").attr("class","rdmD3Dot").attr("r",(P,I)=>I===n.length-1?7:5.5),W.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(P=>P.code),W.on("mouseenter focus",function(P,I){V(I,n.indexOf(I))}).on("click",function(P,I){const T=n.indexOf(I);A&&!A.hidden&&A.dataset.activeIdx===String(T)?(F(),delete A.dataset.activeIdx):(A&&(A.dataset.activeIdx=String(T)),V(I,T))}).on("blur",()=>{A&&delete A.dataset.activeIdx,F()}),c.on("mouseleave",()=>{A&&delete A.dataset.activeIdx,F()})}const Zs=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function X(e,t=""){return String(e??t).trim()}function G(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function mp(e=""){return String(e||"").replace(Zs,"").trim()}function xe(e=0){const t=Math.max(0,Math.floor(Number(e)||0));return`${Math.floor(t/6)}.${t%6}`}function $r(e="0"){const t=String(e??"").trim();if(!t)return 0;const n=t.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,i=Math.min(5,Number(n[2])||0);return r*6+i}function kr(e="",t=0){const n=String(e||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(t)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))}}function Te(e="RDM"){return String(e||"RDM").toUpperCase().startsWith("O")?"O":"R"}function Yt(e){return e==="R"?"O":"R"}function Jt(e){return JSON.parse(JSON.stringify(e))}function pi(e="",t="",n=0,r=0){const i=kr(e,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:i.runs,w:i.wickets,b:$r(t),x:{wd:a,nb:0,b:0,lb:0}}}function hi(e){return!e||!e.n?null:{n:X(e.n),r:G(e.r),b:G(e.b),f4:G(e.f4),f6:G(e.f6),out:X(e.out,"not out")}}function fi(e){return!e||!e.n?null:{n:X(e.n),b:G(e.b),m:G(e.m),r:G(e.r),w:G(e.w)}}function xr(e={},t={}){const n=Math.max(1,Math.min(50,G(t.oversLimit??e.overs,20)||20)),r=X(e.opponent,"Opponent");let i=X(t.battingSide);if(!i){const v=X(e.tossWinner).toUpperCase(),y=X(e.tossDecision).toUpperCase();v==="RDM"&&y==="BOWLING"||v==="OPPONENT"&&y==="BATTING"?i="OPP":i="RDM"}const a=Te(i),s=pi(e.ourScore,e.ourOvers,e.ourWickets,e.ourExtras),o=pi(e.oppScore,e.oppOvers,e.oppWickets,e.oppExtras),l=G(t.innings,s.b>0&&o.b>0?2:1)===2?2:1,c=G(t.target,l===2?a==="R"?o.r+1:s.r+1:0),u=X(t.striker,a==="R"?"Rehan Akhtar":`${r} Batter 1`),d=X(t.nonStriker,a==="R"?"Saif Ali":`${r} Batter 2`),h=X(t.bowler,a==="R"?`${r} Bowler 1`:"Rehan Akhtar"),m={R:[],O:[]},b={R:[],O:[]};u&&m[a].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"}),d&&d.toLowerCase()!==u.toLowerCase()&&m[a].push({n:d,r:0,b:0,f4:0,f6:0,out:"not out"});const S=Yt(a);return h&&b[S].push({n:h,b:0,m:0,r:0,w:0}),{v:1,inn:l,bat:a==="R"?"RDM":"OPP",ov:n,tgt:c,str:u,nstr:d,bwl:h,s:{R:s,O:o},pt:{r:0,b:0},co:[],rb:[],bt:m,bw:b,fw:{R:[],O:[]},ev:X(t.lastEvent,`Match live · ${a==="R"?"RDM":r} batting`),ts:Date.now()}}function eo(e={}){var r,i,a,s,o,l,c,u,d,h,m,b,S,v,y,_,k,x;if(!e||typeof e!="object")return null;const n=String(e.partnerships||"").match(Zs);if(!n)return null;try{const M=JSON.parse(n[1]);if(!M||typeof M!="object")return null;const C=xr(e,{innings:M.inn,battingSide:M.bat,oversLimit:M.ov??e.overs,target:M.tgt,striker:M.str,nonStriker:M.nstr,bowler:M.bwl,lastEvent:M.ev}),N=((r=M.s)==null?void 0:r.R)||{},A=((i=M.s)==null?void 0:i.O)||{};return C.s={R:{r:G(N.r,C.s.R.r),w:G(N.w,C.s.R.w),b:G(N.b,C.s.R.b),x:{wd:G((a=N.x)==null?void 0:a.wd),nb:G((s=N.x)==null?void 0:s.nb),b:G((o=N.x)==null?void 0:o.b),lb:G((l=N.x)==null?void 0:l.lb)}},O:{r:G(A.r,C.s.O.r),w:G(A.w,C.s.O.w),b:G(A.b,C.s.O.b),x:{wd:G((c=A.x)==null?void 0:c.wd),nb:G((u=A.x)==null?void 0:u.nb),b:G((d=A.x)==null?void 0:d.b),lb:G((h=A.x)==null?void 0:h.lb)}}},C.pt={r:G((m=M.pt)==null?void 0:m.r),b:G((b=M.pt)==null?void 0:b.b)},C.co=Array.isArray(M.co)?M.co.map(String).slice(-12):[],C.rb=Array.isArray(M.rb)?M.rb.map(String).slice(-24):[],C.bt={R:Array.isArray((S=M.bt)==null?void 0:S.R)?M.bt.R.map(hi).filter(Boolean).slice(0,12):C.bt.R,O:Array.isArray((v=M.bt)==null?void 0:v.O)?M.bt.O.map(hi).filter(Boolean).slice(0,12):C.bt.O},C.bw={R:Array.isArray((y=M.bw)==null?void 0:y.R)?M.bw.R.map(fi).filter(Boolean).slice(0,10):C.bw.R,O:Array.isArray((_=M.bw)==null?void 0:_.O)?M.bw.O.map(fi).filter(Boolean).slice(0,10):C.bw.O},C.fw={R:Array.isArray((k=M.fw)==null?void 0:k.R)?M.fw.R.map(String).slice(0,10):[],O:Array.isArray((x=M.fw)==null?void 0:x.O)?M.fw.O.map(String).slice(0,10):[]},C.ts=G(M.ts,Date.now()),C}catch{return null}}function et(e,t,n){const r=X(n);if(!r)return null;const i=e.bt[t];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},i.length<12&&i.push(a)),a}function ya(e,t,n){const r=X(n);if(!r)return null;const i=e.bw[t];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},i.length<10&&i.push(a)),a}function bp(e){const t=Jt(e),n=t.str;return t.str=t.nstr,t.nstr=n,t.ts=Date.now(),t}function mi(e,{striker:t,nonStriker:n,bowler:r,battingSide:i,oversLimit:a,target:s}={}){const o=Jt(e);a!==void 0&&(o.ov=Math.max(1,Math.min(50,G(a,o.ov)||o.ov))),s!==void 0&&(o.tgt=Math.max(0,G(s,o.tgt))),i&&(o.bat=Te(i)==="R"?"RDM":"OPP");const l=Te(o.bat),c=Yt(l);return t!==void 0&&(o.str=X(t),et(o,l,o.str)),n!==void 0&&(o.nstr=X(n),et(o,l,o.nstr)),r!==void 0&&(o.bwl=X(r),ya(o,c,o.bwl)),o.ts=Date.now(),o}function yp(e,t,n){const r=Math.max(0,G(e));return n?r>0?`W+${r}`:"W":t==="WD"?`${1+r}wd`:t==="NB"?`${1+r}nb`:t==="B"?`${Math.max(1,r)}b`:t==="LB"?`${Math.max(1,r)}lb`:String(r)}function Yn(e,{runs:t=0,extraType:n="NONE",isWicket:r=!1,dismissal:i="b",nextBatter:a="",bowler:s="",striker:o="",nonStriker:l="",commentary:c=""}={}){const u=Jt(e),d=Te(u.bat),h=Yt(d);o&&(u.str=X(o)),l&&(u.nstr=X(l)),s&&(u.bwl=X(s));const m=u.s[d],b=et(u,d,u.str);et(u,d,u.nstr);const S=ya(u,h,u.bwl),v=String(n||"NONE").toUpperCase(),y=Math.max(0,Math.min(7,Math.floor(Number(t)||0))),_=v==="WD",k=v==="NB",x=v==="B",M=v==="LB",C=!_&&!k;let N=y,A=0,H=0,V=0,F=0;if(_)F=1+y,N=F,V=F,m.x.wd+=F;else if(k)F=1,N=1+y,A=y,H=1,V=1+y,m.x.nb+=1;else if(x){const T=Math.max(1,y);N=T,H=1,m.x.b+=T}else if(M){const T=Math.max(1,y);N=T,H=1,m.x.lb+=T}else N=y,A=y,H=1,V=y;m.r+=N,C&&(m.b+=1),u.pt.r+=N,C&&(u.pt.b+=1),b&&(b.r+=A,b.b+=H,A===4&&(b.f4+=1),A===6&&(b.f6+=1)),S&&(S.r+=V,C&&(S.b+=1));const E=yp(x||M?Math.max(1,y):y,v,r);u.co.push(E);const U=xe(m.b),W=u.str||"Batter",P=u.bwl||"Bowler";if(r){m.w=Math.min(10,m.w+1);const T=X(i,"out"),w=/run\s*out/i.test(T);S&&!w&&(S.w+=1),b&&(w?b.out="run out":/caught|c\b/i.test(T)?b.out=`c & b ${P}`.replace(/^c & b/,"c sub b"):/lbw/i.test(T)?b.out=`lbw b ${P}`:/stump/i.test(T)?b.out=`st b ${P}`:b.out=`b ${P}`),u.fw[d].push(`${m.r}-${m.w} (${W}, ${U} ov)`),u.pt={r:0,b:0};const R=X(a);R?(u.str=R,et(u,d,R)):u.str=""}else if(y%2===1&&u.str&&u.nstr){const T=u.str;u.str=u.nstr,u.nstr=T}const I=c?X(c):r?`WICKET! ${W} out (${U} ov)`:_?`Wide ball (${F} extra${F>1?"s":""})`:k?`No ball + ${y} run${y===1?"":"s"}`:y===6?`SIX! ${W} hits 6 off ${P}`:y===4?`FOUR! ${W} hits 4 off ${P}`:y===0?`Dot ball · ${P} to ${W}`:`${y} run${y===1?"":"s"} · ${W}`;if(u.rb.push(`${U}|${E}|${W}|${P}|${I.slice(0,60)}`),u.rb.length>24&&(u.rb=u.rb.slice(-24)),u.ev=`${U} · ${I}`,C&&m.b>0&&m.b%6===0){const T=u.co.slice();if(T.length>=6&&T.every(R=>R==="0"||R==="W")&&S&&(S.m+=1),u.str&&u.nstr){const R=u.str;u.str=u.nstr,u.nstr=R}u.co=[]}return u.ts=Date.now(),u}function gp(e,{striker:t="",nonStriker:n="",bowler:r=""}={}){const i=Jt(e),a=Te(i.bat),s=Yt(a),o=i.s[a].r;return i.inn=2,i.bat=s==="R"?"RDM":"OPP",i.tgt=o+1,i.co=[],i.pt={r:0,b:0},i.str=X(t),i.nstr=X(n),i.bwl=X(r),i.str&&et(i,s,i.str),i.nstr&&et(i,s,i.nstr),i.bwl&&ya(i,a,i.bwl),i.ev=`2nd Innings started · Target ${i.tgt}`,i.ts=Date.now(),i}function vp(e,t="Opponent"){const n=[],r=(i,a)=>{const s=e.bt[i]||[],o=e.s[i];if(!(s.length>0||o.r>0||o.b>0))return;const c=Te(e.bat),u=s.map(h=>{const m=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",b=c===i&&e.str&&h.n.toLowerCase()===e.str.toLowerCase()?"*":"";return`${h.n}${b} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${m}) [${h.out}]`}),d=o.x.wd+o.x.nb+o.x.b+o.x.lb;u.push(`Extras: ${d} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb})`),n.push(`[${a} BATTING]
${u.join(`
`)}`)};return r("R","RDM"),r("O",t.toUpperCase()),n.join(`

`).slice(0,7900)}function wp(e,t="Opponent"){const n=[],r=(i,a)=>{const s=e.bw[i]||[];if(!s.length)return;const o=s.map(l=>{const c=xe(l.b),u=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${u})`});n.push(`[${a} BOWLING]
${o.join(`
`)}`)};return r("O",t.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Sp(e,t="Opponent"){var r,i;const n=[];return(r=e.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${e.fw.R.join(`
`)}`),(i=e.fw.O)!=null&&i.length&&n.push(`[${t.toUpperCase()} FOW]
${e.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function _p(e){const t=[];(e.str||e.nstr)&&t.push(`${e.str||"Batter 1"} & ${e.nstr||"Batter 2"}: ${e.pt.r} (${e.pt.b} balls)`),e.ev&&t.push(e.ev);const n=t.join(`
`),r=Jt(e);let i=JSON.stringify(r);for(;n.length+i.length+18>3800&&r.rb.length>4;)r.rb.shift(),i=JSON.stringify(r);return n.length+i.length+18>3850&&(r.rb=r.rb.slice(-6),i=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${i}]]`.slice(0,3980)}function bi(e={},t,{complete:n=!1,result:r="",margin:i="",potm:a=""}={}){const s=X(e.opponent,"Opponent"),o=t.s.R,l=t.s.O,c=o.x.wd+o.x.nb+o.x.b+o.x.lb,u=l.x.wd+l.x.nb+l.x.b+l.x.lb,d={overs:t.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:xe(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:xe(l.b),oppWickets:l.w,oppExtras:u,batting:vp(t,s),bowling:wp(t,s),fow:Sp(t,s),partnerships:_p(t),updatedMs:Date.now()};if(n){let h=X(r),m=X(i);h||(o.r>l.r?(h="RDM WON",m||(m=Te(t.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(h="RDM LOST",m||(m=Te(t.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):h="TIE"),d.result=h,m&&(d.margin=m),a!==void 0&&(d.potm=X(a))}return d}function ga(e={}){var z,K,ee,ce,Ge,Qt;const t=X(e.opponent,"Opponent"),n=eo(e),r=Math.max(1,G((n==null?void 0:n.ov)??e.overs,20)||20),i=r*6,a=kr(e.ourScore,e.ourWickets),s=kr(e.oppScore,e.oppWickets),o=n?n.s.R:{r:a.runs,w:a.wickets,b:$r(e.ourOvers),x:{wd:G(e.ourExtras),nb:0,b:0,lb:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:$r(e.oppOvers),x:{wd:G(e.oppExtras),nb:0,b:0,lb:0}},c=n?Te(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",u=c==="R"?o:l,d=c==="R"?l:o,h=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),m=(n==null?void 0:n.tgt)||(h===2&&d.r>0?d.r+1:0),b=c==="R"?"RDM":t,S=c==="R"?t:"RDM",v=u.b>0?u.r/(u.b/6):0,y=Math.max(0,i-u.b),_=Math.max(0,10-u.w);let k=0,x=0,M="",C="",N="neutral",A=50,H=u.b>0?Math.round(v*r):r*8;H=Math.max(u.r,H);const V=i>0?u.b/i:0,F=V<=.3?"Powerplay":V<=.75?"Middle Overs":"Death Overs";if(h===2&&m>0)if(k=Math.max(0,m-u.r),x=y>0?k/(y/6):k>0?99.99:0,k===0)M=`${b} reached the target of ${m}!`,C=`${b} Winning Target Achieved`,N=c==="R"?"win":"loss",A=c==="R"?98:2;else if(y===0||_===0)M=`${S} defend ${m-1} · Short by ${k} run${k===1?"":"s"}`,C=`${S} Ahead at Close`,N=c==="R"?"loss":"win",A=c==="R"?5:95;else{M=`${b} need ${k} run${k===1?"":"s"} from ${y} ball${y===1?"":"s"} · RRR ${x.toFixed(2)}`;const ne=(v||x)-x,de=(_-5)*4.5,Ie=Math.max(6,Math.min(94,Math.round(50+ne*9+de)));A=c==="R"?Ie:100-Ie,x<=6.5&&_>=5?(C=`${b} in Control · Easy Chase`,N=c==="R"?"win":"loss"):ne>=.75&&_>=4?(C=`${b} Ahead of Required Rate`,N=c==="R"?"win":"loss"):x>12||_<=2?(C=`${S} on Top · Steep Ask (${x.toFixed(2)} RPO)`,N=c==="R"?"loss":"win"):(C=`Tight Finish · ${x.toFixed(2)} RPO Required`,N="neutral")}else{M=`${b} ${u.r}/${u.w} (${xe(u.b)} / ${r} ov) · Proj ${H}`;const de=(v||0)-7.5,Ie=Math.max(15,Math.min(85,Math.round(50+de*5+(_-6)*3)));A=c==="R"?Ie:100-Ie,v>=9&&_>=5?(C=`${F} Acceleration · Projected ${H}`,N=c==="R"?"win":"loss"):u.w>=5&&V<.6?(C=`Rebuilding Under Pressure · ${_} wkts left`,N=c==="R"?"loss":"win"):(C=`${F} · Current Rate ${v.toFixed(2)} RPO`,N="neutral")}const E=((n==null?void 0:n.rb)||[]).map(ne=>{const de=String(ne).split("|");return{over:de[0]||"",code:de[1]||"",batter:de[2]||"",bowler:de[3]||"",text:de[4]||""}}),U=ne=>{const Ie=String(ne||"").toLowerCase().match(/(\d+)/);return Ie?Number(Ie[1]):0},W=E.slice(-6),P=E.slice(-12),I=W.reduce((ne,de)=>ne+U(de.code),0),T=P.reduce((ne,de)=>ne+U(de.code),0),w=W.filter(ne=>ne.code.startsWith("W")).length,R=((K=(z=n==null?void 0:n.bt)==null?void 0:z[c])==null?void 0:K.find(ne=>ne.n.toLowerCase()===(n.str||"").toLowerCase()))||null,L=((ce=(ee=n==null?void 0:n.bt)==null?void 0:ee[c])==null?void 0:ce.find(ne=>ne.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,q=Yt(c),j=((Qt=(Ge=n==null?void 0:n.bw)==null?void 0:Ge[q])==null?void 0:Qt.find(ne=>ne.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null;return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:i,innings:h,batKey:c,battingTeam:b,bowlingTeam:S,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${xe(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${xe(l.b)} ov)`,crr:v,crrText:v.toFixed(2),rrr:x,rrrText:x>0?x.toFixed(2):"—",target:m,runsNeeded:k,ballsRemaining:y,wicketsInHand:_,projectedScore:H,phase:F,equation:M,verdict:C,tone:N,rdmMomentumPct:A,oppMomentumPct:100-A,thisOver:(n==null?void 0:n.co)||[],recentBalls:E,last6Runs:I,last6Wkts:w,last12Runs:T,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:R,nonStrikerRow:L,bowlerRow:j,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}const va=[{id:"crimson",label:"RDM Crimson",desc:"Official Mineral Chalk & RDM Crimson",swatches:["#F6F5F0","#FFFFFF","#C81E25"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night Carbon & Championship Gold",swatches:["#070A0F","#0F141D","#DC2626"]},{id:"royal",label:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]}],g={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:kp(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},Y=[];function to(){return{screen:g.screen,publicTab:g.publicTab,matchesSubTab:g.matchesSubTab,detailPlayerId:g.detailPlayerId,morePage:g.morePage,adminTab:g.adminTab,playerAuthSelectedId:g.playerAuthSelectedId}}function $p(e,t){return e&&t&&e.screen===t.screen&&e.publicTab===t.publicTab&&e.matchesSubTab===t.matchesSubTab&&e.detailPlayerId===t.detailPlayerId&&e.morePage===t.morePage&&e.adminTab===t.adminTab&&e.playerAuthSelectedId===t.playerAuthSelectedId}function pt(e){return e.screen==="playerDetail"&&e.detailPlayerId?`#player-${e.detailPlayerId}`:e.screen==="subpage"?`#section-${e.morePage}`:e.screen==="playerPortal"&&g.portalPlayerId?`#portal-${g.portalPlayerId}`:e.screen==="playerAuth"?"#player-login":e.screen==="portalAuth"?"#portal-verify":e.screen==="admin"?`#admin-${e.adminTab}`:`#${e.publicTab||"home"}`}function wa(e){g.screen=e.screen,g.publicTab=e.publicTab||"home",g.matchesSubTab=e.matchesSubTab||"fixtures",g.detailPlayerId=e.detailPlayerId||null,g.morePage=e.morePage||"news",g.adminTab=e.adminTab||"overview",e.playerAuthSelectedId&&(g.playerAuthSelectedId=e.playerAuthSelectedId),g.drawerOpen=!1,B(),window.scrollTo({top:0,behavior:"auto"})}function J(e,{push:t=!0,replace:n=!1}={}){if(e.screen==="admin"&&(Z()||(e={...e,screen:"portalAuth"})),e.screen==="playerPortal"){const a=e.portalPlayerId||g.portalPlayerId||We();!a||!St(a)&&!Z()?e={screen:"playerAuth",playerAuthSelectedId:a||g.playerAuthSelectedId||"RDM001"}:(g.portalMode="player",g.portalPlayerId=a)}e.screen,e.screen;const r={...to(),...e},i=Y[Y.length-1];if(!$p(i,r)){if(n&&Y.length>0){Y[Y.length-1]=r;try{window.history.replaceState({rdmIdx:Y.length-1},"",pt(r))}catch{}}else if(t||Y.length===0){Y.push(r),Y.length>24&&Y.shift();try{window.history.pushState({rdmIdx:Y.length-1},"",pt(r))}catch{}}}wa(r)}function Be(e){g.drawerOpen=!!e;const t=document.getElementById("drawerOverlay");if(t){const n=t.querySelector(".drawerPanel");n&&(n.style.transform=""),t.classList.remove("dragging"),t.classList.toggle("open",g.drawerOpen),t.setAttribute("aria-hidden",g.drawerOpen?"false":"true")}else B()}function no(){if(ir())return Ni(),!0;if(g.drawerOpen)return Be(!1),!0;if(Y.length>1){Y.pop();const e=Y[Y.length-1];try{window.history.replaceState({rdmIdx:Y.length-1},"",pt(e))}catch{}return wa(e),!0}return!1}function ro(e){return e==="copper"||e==="leather"||e==="turf"||e==="azure"||e==="alabaster"||e==="daylight"?"crimson":e==="carbon"||e==="night"?"floodlight":va.some(t=>t.id===e)?e:"crimson"}function kp(){try{const e=localStorage.getItem("rdm-app-theme")||"crimson",t=ro(e);return t!==e&&localStorage.setItem("rdm-app-theme",t),t}catch{return"crimson"}}function ao(e){var t;return((t=va.find(n=>n.id===e))==null?void 0:t.label)||"RDM Crimson"}function Rt(e){const t=ro(e);g.theme=t,document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("rdm-app-theme",t)}catch{}_i(t),B()}function se(){return f.brandLogo||O.logoPath}function Mn(){return he(f.apkDownloadUrl)||O.apkDownloadUrl}function xp(){return he(f.apkReleasesUrl)||O.apkReleasesUrl}function An(){return String(f.nativeVersionName||f.appVersion||Q.versionName||O.appVersion||"1.3.1").replace(/^v/i,"")}function kt(e){const t=Pr(e,se()),n=t===se()||t===O.logoPath;return{src:t,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Ae(e){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[e]||""}function Un(e){return{home:Ae("home"),squad:Ae("squad"),matches:Ae("matches"),gallery:Ae("gallery"),more:Ae("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[e]||""}function Le({title:e="RDM Official",showBack:t=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const i=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],a=t?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,s=r||"";return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${a}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${p(se())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            <span class="topBrandText">${p(e)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${i.map(([o,l])=>`
              <button type="button" class="topNavLink ${g.screen==="public"&&g.publicTab===o?"active":""}" data-public-tab="${o}">${l}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${s?`<div class="topBarActions">${s}</div>`:""}
      </div>
    </header>
  `}function Pp(){const e=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"],["download","Get Android App"]],t=Ci(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${t?`My Portal · ${p($(t.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${Z()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${g.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${g.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${p(se())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${e.map(([i,a])=>`
            <button type="button" class="drawerNavBtn ${g.screen==="subpage"&&g.morePage===i?"active":""}" data-open-subpage="${i}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${Un(i)}</span>
                <span>${a}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${p(ao(g.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Cn(){const e=Ci();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${p(se())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
          <div>
            <strong>${p($(O.orgName))}</strong>
            <span>${p(O.location)} · Est. ${p(O.founded)}</span>
          </div>
        </div>
        <div class="webFooterLinks">
          <button type="button" class="webFooterLink" data-public-tab="home">Home</button>
          <button type="button" class="webFooterLink" data-public-tab="squad">Squad</button>
          <button type="button" class="webFooterLink" data-public-tab="matches">Matches</button>
          <button type="button" class="webFooterLink" data-public-tab="gallery">Gallery</button>
          <button type="button" class="webFooterLink" data-open-subpage="records">Records</button>
          <button type="button" class="webFooterLink" data-open-subpage="honours">Honours</button>
          <button type="button" class="webFooterLink" data-open-subpage="download">Android App</button>
          <button type="button" class="webFooterLink" data-ext-url="${p(O.captainContactUrl)}">WhatsApp Captain ↗</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${e?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function io(e="player"){const t=e==="admin";return`
    <footer class="portalSingleFooter" aria-label="${t?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${p(se())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
          <div>
            <strong>${t?"RDM Admin Console":"RDM Player Profile"}</strong>
            <span>One Team · One Dream · One Domination</span>
          </div>
        </div>
        <div class="portalSingleFooterActions">
          <button type="button" class="btnSecondary btnSm" data-portal-public="1"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg><span>Public View</span></button>
          <button type="button" class="btnSecondary btnSm" data-pick-theme="1"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 6.34 1.41-1.41M17.66 6.34l1.41-1.41"/></svg><span>Theme</span></button>
        </div>
      </div>
    </footer>
  `}function Mp(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([t,n])=>`
          <button type="button" class="navTabBtn ${g.screen==="public"&&g.publicTab===t?"active":""}" data-public-tab="${t}" aria-current="${g.screen==="public"&&g.publicTab===t?"page":"false"}">
            <span class="navIconPill">${Ae(t)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function so(e,{compact:t=!1}={}){if(!e||!e.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=e.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map($).join(" · "),i=[n.result,n.margin].filter(Boolean).map($).join(" · ")||$(n.note||"Completed Match"),a=n.potm?Qs(n.potm,f.players):null,s=$(a?a.name:n.potm||""),o=Wt((a==null?void 0:a.image)||"",se()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${p(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${p(o.src)}" alt="${p(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
        ${qt(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ba("Player of the Match")}
        <strong>${p(s)}</strong>
        ${a!=null&&a.role?`<small>${p($(a.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${p(e.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${p($(n.opponent||"Opponent"))}</h3>
        </div>
      </div>
      ${r?`<p class="spotlightMeta num">${p(r)}</p>`:""}
      ${l}
      ${n.ourScore||n.oppScore?`
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${p(n.ourScore||"—")}${n.ourOvers?` (${p(n.ourOvers)} ov)`:""}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${p($(n.opponent||"Opponent"))}</span>
            <strong class="num">${p(n.oppScore||"—")}${n.oppOvers?` (${p(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${p(i)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${t?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function Ap(){const e=Js(f.matches),n=ma(f.players,f.stats,f.matches,f.achievements).bestPlayer;let r="";if(n){const i=Wt(n.p.image,se()),a=n.potmCount>0?qt(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?ba(`${n.potmCount}× Player of the Match`):"",o=we[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${p(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${i.isCrest?"is-crest":"is-photo"}" src="${p(i.src)}" alt="${p(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            ${a}
          </div>
          <div class="mvpIdentity">
            <small class="num">${p(n.p.id)} · ${p(o)} · ${p(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${p($(n.p.name))}</h3>
            <b>${p($(n.p.role))}</b>
            ${s}
          </div>
        </div>
        <div class="mvpStatsStrip">
          <div class="mvpStatCell"><strong class="num">${n.s.matches}</strong><span>Matches</span></div>
          <div class="mvpStatCell"><strong class="num">${n.s.runs}</strong><span>Runs</span></div>
          <div class="mvpStatCell"><strong class="num">${n.s.wickets}</strong><span>Wickets</span></div>
          <div class="mvpStatCell"><strong class="num">${n.potmCount}</strong><span>POTM</span></div>
        </div>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-open-player="${p(n.p.id)}">View Profile</button>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${p(n.p.id)}">Compare Players</button>
        </div>
      </article>
    `}else r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <h3 class="spotlightTitle">Compare Any Two Players</h3>
        <p class="spotlightMeta">Player impact rankings unlock automatically as match stats and POTM awards are logged. Compare squad members anytime.</p>
        <div class="spotlightActions">
          <button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>
          <button type="button" class="btnSecondary btnSm" data-open-subpage="records">Team Records</button>
        </div>
      </article>
    `;return`
    <section aria-label="Best Match and Best Player highlights">
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Match &amp; Squad Spotlight</span>
          <h2 class="sectionTitle">Best Match &amp; MVP Highlights</h2>
        </div>
        <button type="button" class="btnGhost btnSm" data-compare-players="">Compare ›</button>
      </div>
      <div id="homePerformanceHighlights" class="homeHighlightsGrid">
        ${so(e,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Cp(){const e=f.matches.find(u=>ve(u)==="LIVE"),t=e||f.matches.find(u=>ve(u)==="UPCOMING"),n=f.matches.find(u=>ve(u)==="COMPLETED"),r=f.updates.find(u=>u.pinned)||f.updates[0],i=f.news.find(u=>u.pinned)||f.news[0],a=r||i,s=f.players.find(u=>u.id==="RDM001")||f.players[0],o=f.players.find(u=>u.id==="RDM003"),l=f.players.find(u=>u.id==="RDM006"),c=[s,o,l].filter(Boolean);return`
    ${f.loadError?`<div class="infoBanner"><span>${p(f.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${p(O.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroBannerCopy">
              <span class="heroEyebrow">OFFICIAL CRICKET TEAM · EST. ${p(O.founded)}</span>
              <h1 class="heroDisplayTitle">${p(O.orgName)}</h1>
              <p>${p(O.motto)}</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroBannerMeta">
              <span>${p(O.locationLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>Limited Overs &amp; T20</span>
            </div>
            <div class="heroToolbarActions">
              <button type="button" class="heroGhostBtn" data-public-tab="matches">Match Centre</button>
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn" data-public-tab="squad">
        <div>
          <strong class="kpiValue num">${f.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Ae("squad")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div>
          <strong class="kpiValue num">${f.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Un("honours")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div>
          <strong class="kpiValue num">${f.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Ae("matches")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div>
          <strong class="kpiValue num">${f.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Ae("gallery")}</span>
      </button>
    </section>

    <div class="homeSplitGrid">
      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">${e?'<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>':"Match Centre"}</span>
              <h2 class="sectionTitle">${e?"Live Match &amp; Strategy":t?"Upcoming Fixture":n?"Recent Match":"Match Schedule"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
          </div>
          ${t||n?oo(t||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${a?p($(a.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${a?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p($(a.text||""))}</p>
            ${a.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${p(a.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${r!=null&&r.url&&he(r.url)?`
          <div style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${p(he(r.url))}">Open Link ↗</button>
          </div>
        `:""}
      </article>
    </div>

    <section>
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Team Leadership</span>
          <h2 class="sectionTitle">Leading the Dominators</h2>
        </div>
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
      <div class="leaderRow">
        ${c.map(u=>{const d=kt(u.image);return`
            <button type="button" class="leaderCard" data-open-player="${p(u.id)}">
              <img class="${d.cls}" src="${p(d.src)}" alt="${p(u.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
              <div>
                <div class="leaderCardMeta">${p($(u.role))}</div>
                <div class="leaderCardTitle">${p($(u.name))}</div>
                ${u.detail?`<div class="leaderCardSub">${p($(u.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${Ap()}
  `}function Rn(e){const t=String(e||"").trim(),n=t.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(t)&&(r+=" is-extra"),`<span class="${r}">${p(t)}</span>`}function oo(e){var h,m,b,S,v,y;const t=ve(e),n=t==="LIVE",r=$(e.matchStatus||e.status||"Match"),i=[e.date,e.time,e.venueName||e.venue].filter(Boolean).map($).join(" · "),a=e.potm?Qs(e.potm,f.players):null,s=$(a?a.name:e.potm||""),o=a?Wt(a.image,se()):null,l=n||e.ourScore||e.oppScore||e.batting||e.bowling||e.partnerships?ga(e):null,c=!!(e._docId&&(n||l!=null&&l.hasLiveState||e.ourScore||e.oppScore||e.batting||e.bowling)),u=!!(Z()&&e._docId&&(n||t==="UPCOMING")),d=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${p(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${p(l.crrText)}${l.target>0?` · RRR ${p(l.rrrText)}`:` · ${p(l.phase)}`} · ${p(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${p(((h=l.live)==null?void 0:h.str)||((m=l.strikerRow)==null?void 0:m.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${p(((b=l.live)==null?void 0:b.nstr)||((S=l.nonStrikerRow)==null?void 0:S.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${p(((v=l.live)==null?void 0:v.bwl)||((y=l.bowlerRow)==null?void 0:y.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${xe(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Rn).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${p($(e.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${p(r)}</span>`}
      </div>
      ${i?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${p(i)}</div>`:""}
      ${e.ourScore||e.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${p(e.ourScore||"0/0")}${e.ourOvers?` (${p(e.ourOvers)})`:""}</span>
          <span>${p($(e.opponent||"Opp"))}: ${p(e.oppScore||"0/0")}${e.oppOvers?` (${p(e.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${d}
      ${e.result||e.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${p($(e.result?`${e.result}${e.margin?" · "+e.margin:""}`:e.note))}</p>`:""}
      ${e.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${p(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${p(o.src)}" alt="${p(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            ${qt(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ba("Player of the Match")}
            <strong>${p(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${p(s)}</p>`:""}
      ${c||u?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${p(e._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${u?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${p(e._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Rp(){const e=g.squadQuery.trim().toLowerCase(),t=f.players.filter(n=>{const r=String(n.role||"").toUpperCase();return g.squadFilter==="ALL"||g.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||g.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||g.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?e?`${n.name} ${n.role} ${n.detail} ${n.id} ${we[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(e):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${f.players.length}</span> registered players</p>
      </div>
      <button type="button" class="btnSecondary btnSm" data-compare-players="">Compare Players</button>
    </div>

    <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${p(g.squadQuery)}">

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${g.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="squadGrid">
        ${t.map(n=>{const r=we[n.id]||n.id,i=kt(n.image);return`
            <button type="button" class="playerCard" data-open-player="${p(n.id)}">
              <img class="playerCardAvatar ${i.cls}" src="${p(i.src)}" alt="${p(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${p(r)}${n.jersey?" · #"+p(n.jersey):""}</span>
                <h3>${p($(n.name))}</h3>
                <div class="playerCardRole">${p($(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${p($(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Ep(e){const t=e.winPctNum===null?"":e.winPctNum>=50?" is-win":" is-loss",n=e.live>0?" is-live":"",r=e.totalFixtures>0?`${e.totalFixtures} Total Fixture${e.totalFixtures===1?"":"s"}`:"Synced with Firestore",i=[`${e.losses} Lost`];e.ties>0&&i.push(`${e.ties} Tied`),e.noResult>0&&i.push(`${e.noResult} NR`);const a=e.decided>0?`${e.wins} of ${e.decided} decided`:e.played>0?"No decided results yet":"Awaiting results",s=e.winPctNum===null?0:Math.min(100,Math.max(0,e.winPctNum)),o=e.live>0?`${e.live} Live`:String(e.upcoming),l=e.live>0?"Live & Upcoming":"Upcoming Fixtures",c=e.live>0?`${e.upcoming} Scheduled Next`:e.cancelled>0?`${e.cancelled} Cancelled`:"Scheduled Next",u=e.highestScore?e.highestScore.display:"—",d=e.highestScore?`vs ${$(e.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",h=e.recentTrend,m=h.filter(x=>x.code==="W").length,b=h.filter(x=>x.code==="L").length,S=h.filter(x=>x.code==="T").length,v=h.length?`Win / Loss Trend · Last ${h.length} Match${h.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",y=h.length?`${m}W · ${b}L${S?` · ${S}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",_=e.winStreak>0?"is-hot":"is-neutral",k=e.winStreak>0?`${e.winStreak}W`:e.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${e.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${p(r)}</small>
      </div>
      <div class="matchSummaryItem${e.wins>0?" is-win":""}">
        <strong class="num">${e.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${p(i.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${t}">
        <strong class="num">${p(e.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${s}%"></i></div>
        <small class="matchSummarySub">${p(a)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${p(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${p(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${p(u)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${p(d)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${p(v)}</span>
            <small class="matchSummarySub">${p(y)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${_}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${p(k)}</strong>
            </div>
            <div class="matchTrendLegend" aria-hidden="true">
              <span class="matchLegendItem is-win"><i></i>Win</span>
              <span class="matchLegendItem is-loss"><i></i>Loss</span>
              <span class="matchLegendItem is-tie"><i></i>Tie</span>
            </div>
          </div>
        </div>
        <div id="androidMatchTrendWrap" class="matchTrendChartWrap">
          <div class="matchTrendTooltip" hidden></div>
        </div>
      </div>
    </div>
  `}function Tp(){let e="";if(g.matchesSubTab==="fixtures"){const t=Ys(f.matches),n=Js(f.matches),r=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],i=f.matches.filter(a=>{const s=ve(a);return g.matchesStatusFilter==="ALL"||s===g.matchesStatusFilter});e=`
      ${Ep(t)}
      ${n?`<div style="margin-bottom:4px;">${so(n,{compact:!1})}</div>`:""}
      ${f.matches.length?`
        <div class="filterRow">
          ${r.map(([a,s,o])=>`<button type="button" class="segTab ${g.matchesStatusFilter===a?"active":""}" data-matches-status-filter="${a}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${i.length?`<div class="stackList">${i.map(a=>`<article class="surfaceCard">${oo(a)}</article>`).join("")}</div>`:`<div class="emptyState">${f.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else g.matchesSubTab==="xi"?e=lo():e=co();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures & Results"],["xi","Playing XI"],["tournaments","Tournaments & Records"]].map(([t,n])=>`<button type="button" class="segTab ${g.matchesSubTab===t?"active":""}" data-matches-sub="${t}">${n}</button>`).join("")}
    </div>
    ${e}
  `}function lo(){return f.lineups.length?`<div class="stackList">${f.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${p($(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${p($(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((t,n)=>{const r=f.players.find(a=>a.id===t),i=`${n+1}. ${$((r==null?void 0:r.name)||t)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${p(t)}">${p(i)}</button>`:`<div style="padding:6px 8px;">${p(i)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(t=>{var n;return p($(((n=f.players.find(r=>r.id===t))==null?void 0:n.name)||t))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function co(){return f.tournaments.length>0||f.records.length>0||f.opponents.length>0?`
    <div class="stackList">
      ${f.tournaments.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${p($(t.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${p($(t.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[t.season,t.position,t.venueName||t.venue].filter(Boolean).map($).join(" · ")}</p>
          ${t.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${p(t.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${f.records.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${p($(t.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${p($(t.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${p($(t.value||""))}${t.player?" · "+p($(t.player)):""}</p>
        </article>
      `).join("")}
      ${f.opponents.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${p($(t.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(t.played||0)} Played · ${Number(t.won||0)} Won · ${Number(t.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Lp(){return`
    <div class="honoursGrid">
      ${f.honours.map(e=>`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${p(e.image||se())}" data-zoom-cap="${p(`${e.year} · ${e.title} — ${e.sub}`)}">
            <img src="${p(e.image||se())}" alt="${p(e.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${p(e.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${p($(e.title))}</h3>
            <p class="honourCardSub">${p($(e.sub))}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `}function Np(){const e=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],t=f.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return g.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===g.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${e.map(n=>`<button type="button" class="segTab ${g.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${p($(n))}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="galleryGrid">
        ${t.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${p(n.image)}" alt="${p(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${p($(n.album||"Memories"))}</strong>
              <span>${p($(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${Un("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${f.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function uo(){const e='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',t=a=>{const s=String(a||"").toLowerCase();return s.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':s.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':s.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':s.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':s.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},n=he(O.captainContactUrl),r=new Set,i=[];return n&&(r.add(n.toLowerCase()),i.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${O.captainPhoneDisplay}`,actionLabel:"Message",url:n})),f.socials.forEach(a=>{const s=he(a.url);if(!s||r.has(s.toLowerCase()))return;r.add(s.toLowerCase());const o=$(a.displayName||a.name||"Official Channel"),l=$(a.name||""),c=l&&l.toLowerCase()!==o.toLowerCase()?`Official ${l}`:"Official RDM Channel";i.push({iconKey:`${a.name||""} ${o}`,label:o,sub:c,actionLabel:"Open",url:s})}),`
    <div class="socialChannelList">
      ${i.map(a=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${t(a.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${p(a.label)}</strong>
              ${a.sub?`<span>${p(a.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${p(a.url)}"><span>${p(a.actionLabel)}</span>${e}</button>
        </article>
      `).join("")}
    </div>
  `}function Dp(){const e=Si();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Hub &amp; Preferences</span>
        <h2 class="sectionTitle">Settings &amp; More</h2>
        <p class="sectionSub">Team sections, theme studio, official channels &amp; app updates.</p>
      </div>
    </div>

    <section>
      <div class="sectionHeader" style="margin-bottom:10px;">
        <div>
          <span class="sectionKicker">Quick Access</span>
          <h3 class="sectionTitle" style="font-size:1.25rem;">Team Sections</h3>
        </div>
      </div>
      <div class="moreQuickGrid">
        ${[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"]].map(([n,r])=>`
          <button type="button" class="moreQuickTile" data-open-subpage="${n}">
            <span class="moreQuickIcon" aria-hidden="true">${Un(n)}</span>
            <strong>${p(r)}</strong>
          </button>
        `).join("")}
      </div>
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Theme Studio</span>
          <h3 class="sectionTitle" style="font-size:1.25rem;">Appearance &amp; Palette</h3>
          <p class="sectionSub">Active: ${p(ao(g.theme))}</p>
        </div>
      </div>
      <div class="themeGrid">
        ${va.map(n=>`
          <button type="button" class="themeChoiceRow ${g.theme===n.id?"active":""}" data-quick-theme="${n.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${n.swatches.map(r=>`<span style="background:${r}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${p(n.label)}</strong>
              <span>${p(n.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${g.theme===n.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </section>

    <section>
      <div class="sectionHeader" style="margin-bottom:10px;">
        <div>
          <span class="sectionKicker">Connect</span>
          <h3 class="sectionTitle" style="font-size:1.25rem;">Official Channels &amp; Contact</h3>
        </div>
        <button type="button" class="btnGhost btnSm" data-open-subpage="socials">View All ›</button>
      </div>
      ${uo()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${p(An())}${f.otaBuild?` · OTA #${f.otaBuild}`:""}</span>
          <h3 class="sectionTitle" style="font-size:1.22rem;">Official Android App</h3>
          <p class="sectionSub">${He()?`Installed Build v${p(f.nativeVersionName||Q.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates ›</button>
          ${e?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Ip(){const e=f.players.find(o=>o.id===g.detailPlayerId);if(!e)return`
      ${Le({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Cn()}
    `;const t=kt(e.image),n=f.stats.find(o=>o.playerId===e.id),r=f.availability.find(o=>o.playerId===e.id),i=we[e.id]||e.id,a=(Array.isArray(e.socials)?e.socials:[]).filter(o=>he((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${Le({title:$(e.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${t.cls}" src="${p(t.src)}" alt="${p(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
        <div>
          <span class="metaCode">${p(i)} · ${p(e.id)}${e.jersey?" · #"+p(e.jersey):""}</span>
          <h1 class="fullProfileName">${p($(e.name))}</h1>
          <div class="fullProfileRole">${p($(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${p($(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${p($(e.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${p($(r.status))}</p>`:""}
        </div>
        <div class="rowActions" style="justify-content:center;">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${p(e.id)}">${St(e.id)||Z()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${e.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle" style="font-size:1.25rem;margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${p($(e.bio))}</p>
        </section>
      `:""}

      <section class="surfaceCard">
        <span class="sectionKicker">Performance</span>
        <h2 class="sectionTitle" style="font-size:1.25rem;margin-bottom:10px;">Verified Career Statistics</h2>
        ${s?`
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(n.matches||0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(n.runs||0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(n.highScore||0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(n.wickets||0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>4s/6s: ${Number(n.fours||0)}/${Number(n.sixes||0)}</span>
            <span>50s/100s: ${Number(n.fifties||0)}/${Number(n.hundreds||0)}</span>
            <span>SR: ${Number(n.strikeRate||0)}</span>
            <span>Econ: ${Number(n.economy||0)}</span>
            <span>Best: ${p(n.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
      </section>

      ${a.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle" style="font-size:1.25rem;margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${a.map((o,l)=>{const c=he(typeof o=="string"?o:o.url),u=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${p(c)}">${p($(u))} ↗</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${Cn()}
  `}function Op(){var r;const t={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[g.morePage]||"Team Info";let n="";if(g.morePage==="news")n=f.news.length?`<div class="stackList">${f.news.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${i.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle richText" style="font-size:1.25rem;margin-bottom:6px;">${p($(i.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p($(i.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(g.morePage==="updates")n=f.updates.length?`<div class="stackList">${f.updates.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${p($(i.category||"Official Update"))}${i.date?" · "+p(i.date):""}</span>
            <h3 class="sectionTitle richText" style="font-size:1.25rem;margin-bottom:6px;">${p($(i.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p($(i.text||""))}</p>
            ${i.url&&he(i.url)?`<div style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${p(he(i.url))}">Open Link ↗</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(g.morePage==="xi")n=lo();else if(g.morePage==="records"){const a=ma(f.players,f.stats,f.matches,f.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle" style="font-size:1.2rem;">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${p(((r=a==null?void 0:a.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${a?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${p($(a.p.name))}</strong> · ${a.mvpPoints} MVP Pts (${a.s.runs} Runs, ${a.s.wickets} Wkts, ${a.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(f.records.length?`<div class="stackList">${f.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${p($(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle" style="font-size:1.22rem;margin-bottom:4px;">${p($(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${p($(o.value||""))}${o.player?" · "+p($(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(g.morePage==="tournaments")n=co();else if(g.morePage==="honours")n=Lp();else if(g.morePage==="socials")n=uo();else if(g.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${p(se())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:68px;height:68px;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${p(O.founded)} · ${p(O.locationLabel)}</span>
            <h3 class="sectionTitle">${p($(O.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${p(O.motto)}</p>
          </div>
        </div>
        <div class="aboutFactsGrid">
          <div class="aboutFactCell"><span>Founded</span><strong>2024</strong></div>
          <div class="aboutFactCell"><span>Home Turf</span><strong>Mahuawan Ground</strong></div>
          <div class="aboutFactCell"><span>Honours</span><strong>2× MPL Champions</strong></div>
          <div class="aboutFactCell"><span>Command</span><strong>Rehan Akhtar &amp; Saif Ali</strong></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;color:var(--ink-secondary);font-size:0.92rem;line-height:1.68;">
          <p class="richText" style="margin:0;">Founded in 2024 in Mahuawan (Gopalganj, Bihar), Rehan Dominators Mahuawan (RDM) turns raw grassroots talent into a disciplined, fearless competitive cricket unit built on brotherhood and preparation.</p>
          <p class="richText" style="margin:0;">Led on the field by Captain Rehan Akhtar (#08), Vice-Captain Saif Ali, and Wicketkeeper-Batsman Soaib Akhtar, our 17-player roster proved its pedigree by lifting the Mahuawan Premier League (MPL) Championship Trophy back-to-back in 2024 and 2025.</p>
        </div>
      </div>
    `;else{const i=Si(),a=It(),s=a.otaBuild?` · OTA #${a.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${p(a.latestVersion)}</span>
        <h3 class="sectionTitle" style="font-size:1.35rem;margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${He()?`You are running the native RDM Official Android App (v${p(a.currentVersion)}${p(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${a.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${p(a.latestVersion)} ready — ${p(a.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${He()?`Installed: v${p(a.currentVersion)} (Code ${Number(a.currentCode)||Q.versionCode})${p(s)}`:`Web Version: v${p(a.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${p(a.latestVersion)} (Code ${Number(a.latestCode)||Q.versionCode})</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${Se()?a.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${p(a.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${p(a.latestVersion)})</button>`}
          <button type="button" class="${Se()&&!a.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${i?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Le({title:t,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${p(t)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${Cn()}
  `}function po(){return`
    ${Le({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${p(se())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${g.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${p(g.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${g.loginBusy?"disabled":""}>
            ${g.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function ho(){const e=f.players.length?f.players:[],t=e.find(s=>s.id===g.playerAuthSelectedId)||e[0]||null,n=(t==null?void 0:t.id)||g.playerAuthSelectedId||"RDM001",r=kt(t==null?void 0:t.image),i=we[n]||n,a=g.playerAuthTab!=="firebase";return`
    ${Le({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${p(r.src)}" alt="${p((t==null?void 0:t.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${p(i)} · ${p(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${t?p($(t.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${t?p($(t.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${a?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${a?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${a?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${a?"false":"true"}">Firebase Account</button>
        </div>

        ${g.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${p(g.playerLoginError)}</div>`:""}

        ${a?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${e.map(s=>{const o=we[s.id]||s.id;return`<option value="${p(s.id)}" ${s.id===n?"selected":""}>${p($(s.name))} · ${p(s.id)} (${p(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${g.playerLoginBusy?"disabled":""}>
              ${g.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
            </button>
          </form>
        `:`
          <form id="rdmPlayerFirebaseForm" class="formStack">
            <label class="fieldBlock">
              <span>Assigned Email</span>
              <input id="playerFbEmail" name="email" type="email" autocomplete="username" placeholder="player@rdm-official.in" required>
            </label>
            <label class="fieldBlock">
              <span>Account Password</span>
              <div class="passwordWrap">
                <input id="playerFbPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter Firebase account password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerFbPw">Show</button>
              </div>
            </label>
            <button type="button" class="textLinkBtn" id="btnPlayerForgotPw">Forgot Password?</button>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${g.playerLoginBusy?"disabled":""}>
              ${g.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function Bp(){var c,u;const e=g.portalPlayerId||We();if(!e||!St(e)&&!Z())return ho();const t=f.players.find(d=>d.id===e);if(!t)return`
      ${Le({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=kt(t.image),r=f.stats.find(d=>d.playerId===t.id),i=((c=f.availability.find(d=>d.playerId===t.id))==null?void 0:c.status)||"NOT SET",a=we[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).map((d,h)=>typeof d=="string"?{name:`Social ${h+1}`,url:d}:{name:(d==null?void 0:d.name)||`Social ${h+1}`,url:(d==null?void 0:d.url)||""}).filter(d=>he(d.url)),o=Er(t.id)||Xe(),l=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${Le({title:`${$(t.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">
      <div class="infoBanner">
        <span>${o?`Cloud Sync Active (${p(((u=f.user)==null?void 0:u.email)||"Verified")}) — Edits update Website &amp; Android App live.`:`Player Session Unlocked (${p(a)}) — Edits sync live to Website &amp; Android App.`}</span>
        ${o?"":'<div class="rowActions"><button type="button" class="btnSecondary btnSm" id="btnPlayerPortalVerify">Connect Sync</button></div>'}
      </div>

      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${n.cls}" src="${p(n.src)}" alt="${p(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
        <div>
          <span class="metaCode">${p(a)} · ${p(t.id)}${t.jersey?" · #"+p(t.jersey):""}</span>
          <h1 class="fullProfileName">${p($(t.name))}</h1>
          <div class="fullProfileRole">${p($(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${p($(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${p($(t.nick))}</p>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
          <button type="button" class="btnPrimary btnSm" id="btnPortalPhoto"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg><span>Change Photo</span></button>
          <button type="button" class="btnSecondary btnSm" id="btnPortalResetPhoto">Use RDM Logo</button>
          <button type="button" class="btnSecondary btnSm" id="btnDownloadPortalCard"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span>Download Card</span></button>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">Match Status</span>
            <h2 class="sectionTitle" style="font-size:1.25rem;">My Match Availability</h2>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${p($(i))}</p>
          </div>
          <div class="rowActions">
            <button type="button" class="btnPrimary btnSm" id="btnPortalAvailYes">Available</button>
            <button type="button" class="btnSecondary btnSm" id="btnPortalAvailNo">Unavailable</button>
          </div>
        </div>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Profile Control</span>
            <h2 class="sectionTitle" style="font-size:1.25rem;">Personal Info &amp; Bio</h2>
          </div>
          <button type="button" class="btnPrimary btnSm" id="btnPortalEditProfile">Edit Info</button>
        </div>
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${t.jersey?"#"+p(t.jersey):"Not set"} · <strong>Nickname:</strong> ${t.nick?p($(t.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${t.bio?p($(t.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle" style="font-size:1.25rem;">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((d,h)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${p($(d.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${p(d.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${p(he(d.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${h}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle" style="font-size:1.25rem;margin-bottom:10px;">Career Statistics</h2>
        ${l?`
          <div class="statGrid4">
            <div class="statCell"><strong class="num">${Number(r.matches||0)}</strong><span>Matches</span></div>
            <div class="statCell"><strong class="num">${Number(r.runs||0)}</strong><span>Runs</span></div>
            <div class="statCell"><strong class="num">${Number(r.highScore||0)}</strong><span>High Score</span></div>
            <div class="statCell"><strong class="num">${Number(r.wickets||0)}</strong><span>Wickets</span></div>
          </div>
          <div class="statSubRow num">
            <span>4s/6s: ${Number(r.fours||0)}/${Number(r.sixes||0)}</span>
            <span>50s/100s: ${Number(r.fifties||0)}/${Number(r.hundreds||0)}</span>
            <span>SR: ${Number(r.strikeRate||0)}</span>
            <span>Econ: ${Number(r.economy||0)}</span>
            <span>Best: ${p(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${io("player")}
  `}function Up(){if(!Z())return po();let e="";return g.adminTab==="overview"?e=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${f.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${f.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${f.news.length+f.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${f.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      <div class="surfaceCard">
        <h3 class="sectionTitle" style="font-size:1.25rem;margin-bottom:12px;">Quick Admin Actions</h3>
        <div class="adminActionGrid">
          <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5c2 2 2 5 0 7"/><path d="M15.5 8.5c-2 2-2 5 0 7"/></svg><span>Live Match Scorer</span></button>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addMatch">+ Match / Result</button>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ Team News</button>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addUpdate">+ Official Update</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addGallery">+ Gallery Photo</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addLineup">+ Playing XI</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addHonour">+ Team Honour</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Team Record</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addTournament">+ Tournament</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addSocial">+ Social Link</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">App &amp; APK Update</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <span class="sectionKicker">APK Admin v${p(An())} · ${Xe()?"Firebase Cloud Sync Live":"Local Admin Unlocked"}</span>
            <h3 class="sectionTitle" style="font-size:1.22rem;">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">${Xe()?"Every change published here saves to Firebase and updates Website, PWA, and all installed Android APKs in real time.":"APK Admin unlocked with password. Connect Firebase Cloud Sync once if live cloud rules require signed-in Firebase Admin Auth."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${Xe()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
          </div>
        </div>
      </div>
    `:g.adminTab==="squad"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle" style="font-size:1.25rem;">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${f.players.map(t=>{var r;const n=((r=f.availability.find(i=>i.playerId===t.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${p($(t.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${p(t.id)} · ${p($(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${p(t.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${p(t.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${p(t.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${p(t.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:g.adminTab==="matches"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Matches (${f.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${f.matches.length?f.matches.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${p($(t.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${p($(t.matchStatus||t.status||"Match"))} · ${p(t.date||"Date TBA")}${t.ourScore||t.oppScore?` · ${p(t.ourScore||"0/0")} vs ${p(t.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${p(t._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No matches yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Playing XI (${f.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${f.lineups.length?f.lineups.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${p($(t.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${p($(t.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No lineups yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Tournaments &amp; Records (${f.tournaments.length+f.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...f.tournaments.map(t=>({_col:"Tournaments",_docId:t._docId,title:t.name||"Tournament",sub:[t.season,t.status,t.position].filter(Boolean).join(" · ")})),...f.records.map(t=>({_col:"TeamRecords",_docId:t._docId,title:t.title||"Record",sub:[t.value,t.player,t.season].filter(Boolean).join(" · ")}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${p($(t.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${p(t._col)}${t.sub?" · "+p($(t.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${p(t._col)}:${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${p(t._col)}:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No tournaments or records added yet.</p>'}
      </div>
    `:e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">News &amp; Official Updates</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ News</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Update</button>
          </div>
        </div>
        ${[...f.news.map(t=>({...t,_col:"News"})),...f.updates.map(t=>({...t,_col:"Updates"}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${t.pinned?"[Pinned] ":""}${p($(t.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${p(t._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${p(t._col)}:${p(t._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${p(t._col)}:${p(t._docId)}:${t.pinned?"0":"1"}">${t.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${p(t._col)}:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Team Honours (${f.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${f.honours.length?f.honours.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${p(t.image||se())}" alt="${p(t.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'" style="width:44px;height:44px;border-radius:10px;object-fit:contain;background:var(--bg-subtle);border:1px solid var(--border-hairline);padding:3px;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${p(t.year||"")} · ${p($(t.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${p($(t.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No honours yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Gallery Photos (${f.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${f.gallery.length?f.gallery.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${p(t.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${p($(t.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${p($(t.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No gallery photos yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle" style="font-size:1.25rem;">Social Channels</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
        ${f.socials.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${p($(t.displayName||t.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${p(t.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${p(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${p(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle" style="font-size:1.25rem;">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${p(An())} (Code ${p(String(f.appVersionCode||Q.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Le({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      ${Xe()?"":`
        <div class="infoBanner">
          <span><strong>Local Admin Mode:</strong> Connect Firebase Cloud Sync once if deleting or saving records returns a permission error.</span>
          <button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebaseBanner">Connect Sync</button>
        </div>
      `}
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([t,n])=>`<button type="button" class="segTab ${g.adminTab===t?"active":""}" data-admin-tab="${t}">${n}</button>`).join("")}
      </div>
      ${e}
    </div>
    ${io("admin")}
  `}function Fp(){let e="";return g.publicTab==="home"?e=Cp():g.publicTab==="squad"?e=Rp():g.publicTab==="matches"?e=Tp():g.publicTab==="gallery"?e=Np():e=Dp(),`
    ${Le({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${e}</div>
    ${Cn()}
    ${Mp()}
  `}function B(){const e=document.getElementById("appViewport");if(!e)return;let t="";if(g.screen==="playerDetail"?t=Ip():g.screen==="subpage"?t=Op():g.screen==="playerPortal"?t=Bp():g.screen==="playerAuth"?t=ho():g.screen==="portalAuth"?t=po():g.screen==="admin"?t=Up():t=Fp(),e.innerHTML=t+Pp(),Hp(),g.screen==="public"&&g.publicTab==="matches"&&g.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&fp(n,Ys(f.matches))}}function Hp(){var o,l,c,u,d,h,m,b,S,v,y,_,k,x,M,C,N,A,H,V,F,E,U,W,P,I,T;const e=w=>document.getElementById(w);(o=e("btnStepBack"))==null||o.addEventListener("click",()=>{no()||J({screen:"public",publicTab:"home"})}),(l=e("btnOpenDrawer"))==null||l.addEventListener("click",()=>{Be(!0)});const t=e("drawerOverlay"),n=e("drawerPanel");if(t==null||t.addEventListener("click",w=>{w.target.id==="drawerOverlay"&&Be(!1)}),t&&n){let w=0,R=0,L=!1;n.addEventListener("touchstart",j=>{!g.drawerOpen||j.touches.length!==1||(w=j.touches[0].clientX,R=0,L=!0,t.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",j=>{if(!L||j.touches.length!==1)return;const z=j.touches[0].clientX-w;R=Math.min(0,z),n.style.transform=`translateX(${R}px)`},{passive:!0});const q=()=>{L&&(L=!1,t.classList.remove("dragging"),n.style.transform="",R<=-68&&Be(!1))};n.addEventListener("touchend",q,{passive:!0}),n.addEventListener("touchcancel",q,{passive:!0})}(c=e("btnPickTheme"))==null||c.addEventListener("click",()=>{Vn({currentTheme:g.theme,onSelectTheme:Rt})}),document.querySelectorAll("[data-pick-theme]").forEach(w=>{w.addEventListener("click",()=>{Vn({currentTheme:g.theme,onSelectTheme:Rt})})}),(u=e("btnDrawerTheme"))==null||u.addEventListener("click",()=>{Be(!1),Vn({currentTheme:g.theme,onSelectTheme:Rt})}),document.querySelectorAll("[data-quick-theme]").forEach(w=>{w.addEventListener("click",()=>Rt(w.dataset.quickTheme))}),(d=e("btnBrandHome"))==null||d.addEventListener("click",()=>{J({screen:"public",publicTab:"home"})}),(h=e("btnPortalPublicView"))==null||h.addEventListener("click",()=>{J({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(w=>{w.addEventListener("click",()=>{J({screen:"public",publicTab:"home"})})});const r=(w=null)=>{var L;Be(!1);const R=We();if(w&&(St(w)||Z())){g.portalMode="player",g.portalPlayerId=w,J({screen:"playerPortal"});return}if(!w&&R){g.portalMode="player",g.portalPlayerId=R,J({screen:"playerPortal"});return}g.playerLoginError="",g.playerAuthSelectedId=w||g.playerAuthSelectedId||((L=f.players[0])==null?void 0:L.id)||"RDM001",J({screen:"playerAuth",playerAuthSelectedId:g.playerAuthSelectedId})};(m=e("btnOpenPlayerPortal"))==null||m.addEventListener("click",()=>r()),(b=e("btnFooterPlayerPortal"))==null||b.addEventListener("click",()=>r()),(S=e("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var R;const w=((R=e("btnDetailPlayerPortal"))==null?void 0:R.dataset.detailLoginPlayer)||g.detailPlayerId;r(w)});const i=()=>{Be(!1),J({screen:Z()?"admin":"portalAuth",adminTab:"overview"})};(v=e("btnOpenAdminPortal"))==null||v.addEventListener("click",i),(y=e("btnFooterAdminPortal"))==null||y.addEventListener("click",i),(_=e("btnDownloadLatestApk"))==null||_.addEventListener("click",()=>{const w=It();if(Se()){bo(w);return}xi(w.apkUrl||Mn()),D(`Downloading RDM Official APK v${w.latestVersion}...`)}),(k=e("btnCheckAppUpdate"))==null||k.addEventListener("click",async()=>{var R;D("Checking for latest update...");const w=await ar();if(B(),(R=w==null?void 0:w.otaResult)!=null&&R.updated){D(`App updated silently to OTA v${w.otaResult.otaVersion||""}`);return}await cn(!0)}),(x=e("btnRetrySync"))==null||x.addEventListener("click",async()=>{await pe(),B()}),(M=e("btnInstallWebApp"))==null||M.addEventListener("click",async()=>{await No()&&(B(),D("App installed"))});const a=()=>{mt({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await Ri(),g.drawerOpen=!1,g.portalMode="public",g.portalPlayerId=null,g.screen==="playerPortal"?J({screen:"playerAuth"},{replace:!0}):B(),D("Player profile locked")}})};(C=e("btnPlayerLogout"))==null||C.addEventListener("click",a),(N=e("btnMorePlayerLogout"))==null||N.addEventListener("click",a),(A=e("btnLogout"))==null||A.addEventListener("click",()=>{mt({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const w=g.portalMode==="admin";await Ei(),g.drawerOpen=!1,g.portalMode="public",g.portalPlayerId=null,w?J({screen:"portalAuth"},{replace:!0}):g.screen==="admin"?J({screen:"public",publicTab:"home"},{replace:!0}):B(),D("Signed out")}})}),(H=e("btnTogglePw"))==null||H.addEventListener("click",()=>{const w=e("loginPassword"),R=e("btnTogglePw");if(!w||!R)return;const L=w.type==="password";w.type=L?"text":"password",R.textContent=L?"Hide":"Show"}),(V=e("rdmPortalAuthForm"))==null||V.addEventListener("submit",async w=>{var L;w.preventDefault();const R=((L=e("loginPassword"))==null?void 0:L.value)||"";g.loginBusy=!0,g.loginError="",B();try{const q=await tl(R);g.loginBusy=!1,D(q.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),J({screen:"admin",adminTab:"overview"},{replace:!0})}catch(q){g.loginBusy=!1;const j=String((q==null?void 0:q.code)||(q==null?void 0:q.message)||"");j==="INVALID_ADMIN_PASSWORD"||j==="PASSWORD_REQUIRED"?g.loginError="Incorrect Admin password. Please enter the correct password.":g.loginError="Unable to unlock Admin Panel. Please try again.",B()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(w=>{w.addEventListener("click",()=>{g.playerAuthTab=w.dataset.playerAuthTab==="firebase"?"firebase":"password",g.playerLoginError="",B()})}),(F=e("playerLoginSelect"))==null||F.addEventListener("change",w=>{const R=String(w.target.value||"RDM001").toUpperCase();g.playerAuthSelectedId=R,g.playerLoginError="";const L=f.players.find(q=>q.id===R);if(L){const q=kt(L.image),j=e("playerLoginAvatar");j&&(j.src=q.src,j.className=q.cls,j.alt=L.name);const z=e("playerLoginMeta");z&&(z.textContent=`${we[L.id]||L.id} · ${L.id}`);const K=e("playerLoginTitle");K&&(K.textContent=$(L.name));const ee=e("playerLoginRole");ee&&(ee.textContent=$(L.role))}}),(E=e("btnTogglePlayerPw"))==null||E.addEventListener("click",()=>{const w=e("playerLoginPassword"),R=e("btnTogglePlayerPw");if(!w||!R)return;const L=w.type==="password";w.type=L?"text":"password",R.textContent=L?"Hide":"Show"}),(U=e("btnTogglePlayerFbPw"))==null||U.addEventListener("click",()=>{const w=e("playerFbPassword"),R=e("btnTogglePlayerFbPw");if(!w||!R)return;const L=w.type==="password";w.type=L?"text":"password",R.textContent=L?"Hide":"Show"}),(W=e("btnPlayerForgotPw"))==null||W.addEventListener("click",()=>{var R,L;const w=((L=(R=e("playerFbEmail"))==null?void 0:R.value)==null?void 0:L.trim())||"";bt({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:w,required:!0}],submitLabel:"Send Reset Link",onSubmit:async q=>{await il(q.email),D("Password reset email sent")}})}),(P=e("rdmPlayerPasswordForm"))==null||P.addEventListener("submit",async w=>{var q,j;w.preventDefault();const R=((q=e("playerLoginSelect"))==null?void 0:q.value)||g.playerAuthSelectedId||"RDM001",L=((j=e("playerLoginPassword"))==null?void 0:j.value)||"";g.playerAuthSelectedId=R,g.playerLoginBusy=!0,g.playerLoginError="",B();try{const z=await nl(R,L);g.playerLoginBusy=!1,g.portalMode="player",g.portalPlayerId=z.playerId;const K=f.players.find(ee=>ee.id===z.playerId);D(`${$((K==null?void 0:K.name)||z.playerId)} profile unlocked`),J({screen:"playerPortal"},{replace:!0})}catch(z){g.playerLoginBusy=!1;const K=String((z==null?void 0:z.code)||(z==null?void 0:z.message)||"");if(K==="INVALID_PLAYER_PASSWORD"||K==="PASSWORD_REQUIRED"){const ee=f.players.find(ce=>ce.id===R);g.playerLoginError=`Incorrect password for ${$((ee==null?void 0:ee.name)||R)}. Please try again.`}else g.playerLoginError="Unable to unlock player profile. Please try again.";B()}}),(I=e("rdmPlayerFirebaseForm"))==null||I.addEventListener("submit",async w=>{var q,j,z;w.preventDefault();const R=((j=(q=e("playerFbEmail"))==null?void 0:q.value)==null?void 0:j.trim())||"",L=((z=e("playerFbPassword"))==null?void 0:z.value)||"";g.playerLoginBusy=!0,g.playerLoginError="",B();try{const K=await rl(R,L);g.playerLoginBusy=!1,g.portalMode="player",g.portalPlayerId=K.playerId;const ee=f.players.find(ce=>ce.id===K.playerId);D(`Signed in as ${$((ee==null?void 0:ee.name)||K.playerId)}`),J({screen:"playerPortal"},{replace:!0})}catch(K){g.playerLoginBusy=!1;const ee=String((K==null?void 0:K.message)||(K==null?void 0:K.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(ee)?g.playerLoginError="Invalid email or password. Please check your credentials.":g.playerLoginError=ee||"Unable to sign in with Firebase account.",B()}}),Vp(),document.querySelectorAll("[data-public-tab]").forEach(w=>{w.addEventListener("click",()=>{J({screen:"public",publicTab:w.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(w=>{w.addEventListener("click",()=>{J({screen:"subpage",morePage:w.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(w=>{w.addEventListener("click",()=>{w.dataset.openPlayer&&J({screen:"playerDetail",detailPlayerId:w.dataset.openPlayer})}),w.tagName!=="BUTTON"&&w.addEventListener("keydown",R=>{(R.key==="Enter"||R.key===" ")&&w.dataset.openPlayer&&(R.preventDefault(),J({screen:"playerDetail",detailPlayerId:w.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(w=>{w.addEventListener("click",()=>{jp(w.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(w=>{w.addEventListener("click",()=>{mo(w.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(w=>{w.addEventListener("click",()=>{Sa(w.dataset.openLiveScorer||"")})}),(T=e("btnDownloadDetailCard"))==null||T.addEventListener("click",async()=>{const w=f.players.find(R=>R.id===g.detailPlayerId);if(w)try{await Ii({player:w,brandLogo:se()})}catch{D("Unable to export profile card")}});const s=e("squadSearchInput");s&&s.addEventListener("input",w=>{const R=w.target.selectionStart;g.squadQuery=w.target.value,B();const L=document.getElementById("squadSearchInput");if(L){L.focus();try{L.setSelectionRange(R,R)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(w=>{w.addEventListener("click",()=>{g.squadFilter=w.dataset.squadFilter,B()})}),document.querySelectorAll("[data-matches-sub]").forEach(w=>{w.addEventListener("click",()=>{g.matchesSubTab=w.dataset.matchesSub,B()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(w=>{w.addEventListener("click",()=>{g.matchesStatusFilter=w.dataset.matchesStatusFilter||"ALL",B()})}),document.querySelectorAll("[data-gallery-album]").forEach(w=>{w.addEventListener("click",()=>{g.galleryAlbum=w.dataset.galleryAlbum,B()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(w=>{w.addEventListener("click",()=>{const L=f.gallery.filter(q=>{const j=String(q.album||"MEMORIES").toUpperCase();return g.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(j):j===g.galleryAlbum})[Number(w.dataset.zoomGallery)];L!=null&&L.image&&sr(L.image,$(L.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(w=>{w.addEventListener("click",()=>sr(w.dataset.zoomSrc,w.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(w=>{w.addEventListener("click",()=>$i(w.dataset.extUrl))}),qp()}function Oe(e){bt({title:`Connect Sync · ${$(e.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async t=>{const n=await Dr(t.email,t.password);if(n.role!=="admin"&&n.playerId!==e.id)throw await Ri(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${e.id}`);B(),D("Cloud sync connected")}})}function Vp(){var a,s,o,l,c,u,d,h;const e=g.portalPlayerId||We();if(g.screen!=="playerPortal"||!e||!St(e)&&!Z())return;const t=f.players.find(m=>m.id===e);if(!t)return;const n=m=>document.getElementById(m),r=()=>Ir(t.id)?!0:(Oe(t),!1);(a=n("btnPlayerPortalVerify"))==null||a.addEventListener("click",()=>Oe(t)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{try{await Ii({player:t,brandLogo:se()})}catch{D("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&fl({onSaveDataUrl:async m=>{try{await xt(t.id,{image:m}),B(),D("Profile photo updated live")}catch(b){if(ft(b)){Oe(t);return}throw b}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;mt({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await xt(t.id,{image:""}),B(),D("Photo reset to RDM logo")},onPermissionDenied:()=>Oe(t)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let m=null;bt({title:`Edit ${$(t.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:t.jersey||""},{name:"nick",label:"Nickname",value:t.nick||""},{name:"bio",label:"Bio",type:"textarea",value:t.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async b=>{m={jersey:b.jersey,nick:b.nick,bio:b.bio},await xt(t.id,m),B(),D("Profile updated live")},onPermissionDenied:()=>Oe(t)})});const i=async m=>{if(r())try{await Ti(t.id,m),B(),D(`Availability: ${m}`)}catch(b){if(ft(b)){Oe(t);return}D((b==null?void 0:b.message)||"Failed to save availability")}};(u=n("btnPortalAvailYes"))==null||u.addEventListener("click",()=>i("AVAILABLE")),(d=n("btnPortalAvailNo"))==null||d.addEventListener("click",()=>i("UNAVAILABLE")),(h=n("btnPortalAddSocial"))==null||h.addEventListener("click",()=>{if(!r())return;const m=Array.isArray(t.socials)?t.socials:[];if(m.length>=3)return D("Maximum 3 social links allowed");bt({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async b=>{const S=he(b.url);if(!S)throw new Error("Valid https:// link required");const v=[...m,{name:b.name,url:S}].slice(0,3);await xt(t.id,{socials:v}),B(),D("Social link added live")},onPermissionDenied:()=>Oe(t)})}),document.querySelectorAll("[data-portal-ext]").forEach(m=>{m.addEventListener("click",()=>$i(m.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(m=>{m.addEventListener("click",()=>{if(!r())return;const b=Number(m.dataset.portalDelSocial),S=Array.isArray(t.socials)?[...t.socials]:[];S.splice(b,1),mt({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await xt(t.id,{socials:S}),B(),D("Social link removed")},onPermissionDenied:()=>Oe(t)})})})}function qp(){var e,t;Z()&&(document.querySelectorAll("[data-admin-tab]").forEach(n=>{n.addEventListener("click",()=>{J({screen:"admin",adminTab:n.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(n=>{n.addEventListener("click",()=>Wp(n.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(n=>{n.addEventListener("click",()=>{const r=f.players.find(i=>i.id===n.dataset.adminEditPlayer);r&&te({title:`Edit ${$(r.name)}`,fields:[{name:"name",label:"Player Name",value:r.name,required:!0},{name:"role",label:"Role",value:r.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:r.detail,rows:3},{name:"jersey",label:"Jersey Number",value:r.jersey||""},{name:"nick",label:"Nickname",value:r.nick||""},{name:"bio",label:"Bio",type:"textarea",value:r.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async i=>{const a={...i};i.photo&&(a.image=await Ye(i.photo,700,.74)),await ol(r.id,a),B(),D("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminRemovePlayer,i=f.players.find(s=>s.id===r),a=async()=>{await pl(r),B(),D("Player removed")};mt({title:"Remove Player",message:`Remove ${$((i==null?void 0:i.name)||r)} (${r}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>Ue(a)})})}),(e=document.getElementById("btnAdminConnectFirebase"))==null||e.addEventListener("click",()=>{Ue()}),(t=document.getElementById("btnAdminConnectFirebaseBanner"))==null||t.addEventListener("click",()=>{Ue()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminEditStats,i=f.players.find(s=>s.id===r),a=f.stats.find(s=>s.playerId===r)||{};te({title:`Stats · ${$((i==null?void 0:i.name)||r)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async s=>{const o=l=>Number(l||0)||0;await re("PlayerStats",r,{playerId:r,matches:o(s.matches),runs:o(s.runs),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),B(),D("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(n=>{n.addEventListener("click",()=>{var a;const r=n.dataset.adminAvail,i=((a=f.availability.find(s=>s.playerId===r))==null?void 0:a.status)||"AVAILABLE";te({title:`Availability · ${r}`,fields:[{name:"status",label:"Status",type:"select",value:i,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await Ti(r,s.status),B(),D("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(n=>{n.addEventListener("click",()=>{const r=f.matches.find(i=>i._docId===n.dataset.adminEditMatch);r&&fo(r)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(n=>{n.addEventListener("click",()=>{const r=f.lineups.find(i=>i._docId===n.dataset.adminEditLineup);r&&te({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:r.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:r.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(r.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(r.subs||[]).join(",")}],onSubmit:async i=>{const a=l=>[...new Set(String(l||"").split(",").map(c=>c.trim().toUpperCase()).filter(c=>/^RDM\d{3}$/.test(c)))],s=a(i.players).slice(0,11),o=a(i.subs).filter(l=>!s.includes(l));if(s.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await re("PlayingXI",r._docId,{title:i.title,match:i.match,players:s,subs:o,createdMs:r.createdMs||Date.now()}),B(),D("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditItem||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(a==="Tournaments"){const o=f.tournaments.find(l=>l._docId===s);if(!o)return;te({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async l=>{await re("Tournaments",o._docId,{name:String(l.name||"").trim(),season:String(l.season||"").trim(),status:String(l.status||"UPCOMING").trim(),position:String(l.position||"").trim(),venueName:String(l.venueName||"").trim(),venue:String(l.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),B(),D("Tournament updated")}})}else if(a==="TeamRecords"){const o=f.records.find(l=>l._docId===s);if(!o)return;te({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async l=>{await re("TeamRecords",o._docId,{title:String(l.title||"").trim(),value:String(l.value||"").trim(),player:String(l.player||"").trim(),season:String(l.season||"").trim(),createdMs:o.createdMs||Date.now()}),B(),D("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditPost||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(a==="News"){const o=f.news.find(l=>l._docId===s);if(!o)return;te({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await re("News",o._docId,{title:l.title,text:l.text,pinned:!!l.pinned,createdMs:o.createdMs||Date.now()}),B(),D("News updated")}})}else if(a==="Updates"){const o=f.updates.find(l=>l._docId===s);if(!o)return;te({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await re("Updates",o._docId,{category:l.category,title:l.title,text:l.text,url:l.url,pinned:!!l.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),B(),D("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(n=>{n.addEventListener("click",()=>{const r=f.honours.find(i=>i._docId===n.dataset.adminEditHonour);r&&te({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:r.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:r.title||"",required:!0},{name:"sub",label:"Tournament Name",value:r.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async i=>{const a=i.photo?await Ye(i.photo,900,.78):r.image||O.logoPath;await re("Honours",r._docId,{year:String(i.year||"").trim(),title:String(i.title||"").trim(),sub:String(i.sub||"").trim(),image:a,order:r.order||99}),B(),D("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(n=>{n.addEventListener("click",()=>{const r=f.gallery.find(i=>i._docId===n.dataset.adminEditGallery);r&&te({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:r.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(r.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async i=>{const a=i.photo?await Ye(i.photo,960,.72):r.image;await re("Gallery",r._docId,{image:a,caption:i.caption,album:i.album,createdMs:r.createdMs||Date.now()}),B(),D("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(n=>{n.addEventListener("click",()=>{const r=f.socials.find(i=>i._docId===n.dataset.adminEditSocial);r&&te({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:r.name||"",required:!0},{name:"displayName",label:"Display Title",value:r.displayName||r.name||""},{name:"url",label:"URL",value:r.url||"",placeholder:"https://..."}],onSubmit:async i=>{await re("Socials",r._docId,{name:i.name.toUpperCase(),displayName:i.displayName||i.name,url:i.url,icon:r.icon||"↗",order:r.order||9}),B(),D("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(n=>{n.addEventListener("click",async()=>{const r=String(n.dataset.adminPin||"").split(":"),i=r[0]||"",a=r[1]||"",s=r[2]||"0";if(!i||!a)return;const o=async()=>{await hl(i,a,s==="1"),B(),D(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(l){if(ft(l)){Ue(o);return}D((l==null?void 0:l.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminDel||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(!a||!s){D("Invalid record identifier");return}const o=async()=>{await ul(a,s),B(),D("Deleted")};mt({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>Ue(o)})})}))}function Ue(e){bt({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async t=>{await al(t.email,t.password),typeof e=="function"?await e():(B(),D("Firebase Cloud Sync connected"))}})}function te(e){let t=null;bt({...e,onSubmit:async n=>(t=n,await e.onSubmit(n)),onPermissionDenied:()=>Ue(async()=>{t&&typeof e.onSubmit=="function"&&await e.onSubmit(t)})})}function fo(e=null){te({title:e?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(e==null?void 0:e.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(e==null?void 0:e.matchStatus)||(e==null?void 0:e.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(e==null?void 0:e.date)||""},{name:"time",label:"Time",type:"time",value:(e==null?void 0:e.time)||""},{name:"venueName",label:"Venue / Ground",value:(e==null?void 0:e.venueName)||(e==null?void 0:e.venue)||""},{name:"ourScore",label:"RDM Score",value:(e==null?void 0:e.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(e==null?void 0:e.oppScore)||""},{name:"result",label:"Result (if completed)",value:(e==null?void 0:e.result)||""},{name:"potm",label:"Player of the Match",value:(e==null?void 0:e.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(e==null?void 0:e.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async t=>{await re("Matches",(e==null?void 0:e._docId)||null,{...t,venue:t.venueName,status:t.matchStatus==="COMPLETED"?"RESULT":t.matchStatus,createdMs:(e==null?void 0:e.createdMs)||Date.now()}),B(),D("Match saved")}})}function Wp(e){if(e==="liveScorer")return Sa("");if(e==="addMatch")return fo(null);if(e==="addNews")return te({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async t=>{await re("News",null,{title:t.title,text:t.text,pinned:!!t.pinned,createdMs:Date.now()}),B(),D("News added")}});if(e==="addUpdate")return te({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async t=>{await re("Updates",null,{category:t.category,title:t.title,text:t.text,url:t.url,pinned:!!t.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),B(),D("Update saved")}});if(e==="addGallery")return te({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async t=>{if(!t.photo)throw new Error("Image required");const n=await Ye(t.photo,960,.72);await re("Gallery",null,{image:n,caption:t.caption,album:t.album,createdMs:Date.now()}),B(),D("Photo uploaded")}});if(e==="addPlayer"){const t=f.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...t)+1).padStart(3,"0")}`;return te({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const i=r.photo?await Ye(r.photo,700,.74):"";await re("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:i,order:f.players.length+1,active:!0}),B(),D("Player added")}})}if(e==="addLineup")return te({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async t=>{const n=a=>[...new Set(String(a||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(t.players).slice(0,11),i=n(t.subs).filter(a=>!r.includes(a));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await re("PlayingXI",null,{title:t.title,match:t.match,players:r,subs:i,createdMs:Date.now()}),B(),D("Playing XI published")}});if(e==="addHonour")return te({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.photo?await Ye(t.photo,900,.78):O.logoPath;await re("Honours",null,{year:String(t.year||"").trim(),title:String(t.title||"").trim(),sub:String(t.sub||"").trim(),image:n,order:f.honours.length+1}),B(),D("Honour saved")}});if(e==="addTournament")return te({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async t=>{await re("Tournaments",null,{name:String(t.name||"").trim(),season:String(t.season||"").trim(),status:String(t.status||"UPCOMING").trim(),position:String(t.position||"").trim(),venueName:String(t.venueName||"").trim(),venue:String(t.venueName||"").trim(),createdMs:Date.now()}),B(),D("Tournament added")}});if(e==="addRecord")return te({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async t=>{await re("TeamRecords",null,{...t,createdMs:Date.now()}),B(),D("Record saved")}});if(e==="editAppConfig")return te({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:An(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(f.appVersionCode||Q.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:f.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Mn(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:xp()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!f.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.logoPhoto?await Ye(t.logoPhoto,600,.8):"";await ll({appVersion:t.appVersion,appVersionCode:t.appVersionCode,updateNotes:t.updateNotes,forceUpdate:!!t.forceUpdate,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,logo:n}),B(),D("APK update settings synced to all devices")}});if(e==="addSocial")return te({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async t=>{await re("Socials",null,{name:t.name.toUpperCase(),displayName:t.displayName||t.name,url:t.url,icon:"↗",order:f.socials.length+1}),B(),D("Social channel added")}})}function jp(e=""){const n=ma(f.players,f.stats,f.matches,f.achievements).ranked;if(!n.length){D("No squad players available to compare");return}let r=e&&n.some(s=>s.p.id===e)?e:n[0].p.id,i=(n.find(s=>s.p.id!==r)||n[0]).p.id;const a=()=>{const s=n.find(m=>m.p.id===r)||n[0],o=n.find(m=>m.p.id===i)||n[Math.min(1,n.length-1)]||s,l=Wt(s.p.image,se()),c=Wt(o.p.image,se()),u=m=>n.map(b=>`
      <option value="${p(b.p.id)}" ${b.p.id===m?"selected":""}>${p($(b.p.name))} (${p(we[b.p.id]||b.p.id)})</option>
    `).join(""),h=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([m,b,S,v,y,_])=>{const k=Number(y!==void 0?y:b),x=Number(_!==void 0?_:S);let M=!1,C=!1;return v==="high"||v==="none"&&y!==void 0?k>x?M=!0:x>k&&(C=!0):v==="low"&&k>0&&x>0&&(k<x?M=!0:x<k&&(C=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${M?" is-leader":""}">${p(String(b))}</div>
          <div class="compareMetricLabel">${p(m)}</div>
          <div class="compareVal num${C?" is-leader":""}">${p(String(S))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${u(s.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${u(o.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${p(l.src)}" alt="${p(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            ${s.potmCount>0?qt(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${p($(s.p.name))}</strong>
            <span>${p($(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${p(c.src)}" alt="${p(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${O.logoPath}'">
            ${o.potmCount>0?qt(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${p($(o.p.name))}</strong>
            <span>${p($(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${h}</div>
    `};Or({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,u;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",d=>{r=d.target.value,o.innerHTML=a(),l()}),(u=o.querySelector("#cmpSelectB"))==null||u.addEventListener("change",d=>{i=d.target.value,o.innerHTML=a(),l()})};l()}})}const an=new Map;function yi(e){var n,r,i,a;const t=new Set;return f.players.forEach(s=>{s!=null&&s.name&&t.add($(s.name))}),(((n=e==null?void 0:e.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((r=e==null?void 0:e.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((i=e==null?void 0:e.bw)==null?void 0:i.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((a=e==null?void 0:e.bw)==null?void 0:a.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),[...t].map(s=>`<option value="${p(s)}">`).join("")}function mo(e){const t=()=>f.matches.find(a=>a._docId===e),n=t();if(!n){D("Match not found");return}let r="strategy";const i=a=>{const o=ve(a)==="LIVE",l=$(a.opponent||"Opponent"),c=ga(a),u=c.rSide.x.wd+c.rSide.x.nb+c.rSide.x.b+c.rSide.x.lb,d=c.oSide.x.wd+c.oSide.x.nb+c.oSide.x.b+c.oSide.x.lb,h=mp(a.partnerships||""),m=(v,y,_,k)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${p(y)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${v.map(x=>{var N;const M=x.b>0?(x.r/x.b*100).toFixed(1):"0.0",C=o&&((N=c.live)==null?void 0:N.str)&&x.n.toLowerCase()===c.live.str.toLowerCase();return`<tr><td><strong>${p(x.n)}${C?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${p(x.out||"not out")}</div></td><td><strong>${x.r}</strong></td><td>${x.b}</td><td>${x.f4}</td><td>${x.f6}</td><td>${M}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${k} (Wd ${_.wd}, Nb ${_.nb}, B ${_.b}, Lb ${_.lb})</div>
        </div>
      `,b=(v,y)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${p(y)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${v.map(_=>{const k=_.b>0?(_.r/(_.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${p(_.n)}</strong></td><td>${xe(_.b)}</td><td>${_.m}</td><td>${_.r}</td><td><strong>${_.w}</strong></td><td>${k}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let S="";if(r==="strategy")S=`
        <div class="liveStrategyBanner ${c.tone==="win"?"is-win":c.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${p(c.equation)}</div>
          <div class="liveStrategyVerdict">${p(c.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${c.rdmMomentumPct}%</span>
            <span>Match Momentum · ${p(c.phase)}</span>
            <span>${p(l)} ${c.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${c.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${c.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${p(c.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${p(c.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${c.target>0?c.target:c.projectedScore}</strong><span>${c.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${c.partnership.r} (${c.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${c.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${p(c.live.str||"TBA")}</strong>
              <small>${c.strikerRow?`${c.strikerRow.r} (${c.strikerRow.b}b, ${c.strikerRow.f4}×4, ${c.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${p(c.live.nstr||"TBA")}</strong>
              <small>${c.nonStrikerRow?`${c.nonStrikerRow.r} (${c.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${p(c.live.bwl||"TBA")}</strong>
              <small>${c.bowlerRow?`${xe(c.bowlerRow.b)}-${c.bowlerRow.m}-${c.bowlerRow.r}-${c.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${c.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over</span>
              ${c.thisOver.map(Rn).join("")}
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${c.last6Runs} runs</strong> (${c.last6Wkts} wkt${c.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${c.last12Runs} runs</strong> · Wickets in hand: <strong>${c.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${a.date?`<div><strong>Schedule:</strong> ${p([a.date,a.time,a.venueName||a.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${a.tossWinner&&a.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${p(a.tossWinner)} opted to ${p(a.tossDecision||"bat")}</div>`:""}
          ${a.result?`<div><strong>Result:</strong> ${p($(`${a.result}${a.margin?" · "+a.margin:""}`))}</div>`:""}
          ${a.potm?`<div><strong>Player of the Match:</strong> ${p($(a.potm))}</div>`:""}
        </div>
      `;else if(r==="scorecard"){const v=c.batters.R.length||c.batters.O.length||c.bowlers.R.length||c.bowlers.O.length,y=c.fow.R.length||c.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${c.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${p(c.fow.R.join(" · "))}</div>`:""}
          ${c.fow.O.length?`<div><strong>${p(l)}:</strong> ${p(c.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",_=v?"":`
        ${a.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.batting)}</pre></div>`:""}
        ${a.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(h)}</pre></div>`:""}
        ${a.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.fow)}</pre></div>`:""}
      `;S=v?`${m(c.batters.R,"RDM",c.rSide.x,u)}${b(c.bowlers.O,l)}${m(c.batters.O,l,c.oSide.x,d)}${b(c.bowlers.R,"RDM")}${y}`:_||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else{const v=[...c.recentBalls].reverse();S=v.length?`<div class="stackList">${v.map(y=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Rn(y.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${p(y.over)} · ${p(y.text||y.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${p(y.bowler||"")} to ${p(y.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No ball-by-ball events recorded yet.</div>'}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${p(c.ourDisplay)}</span>
        <span>${p(l)}: ${p(c.oppDisplay)}</span>
      </div>
      <div class="filterRow" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary &amp; Strategy</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Batting &amp; Bowling</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Ball-by-Ball</button>
      </div>
      ${S}
      ${Z()?'<div class="liveActionBar" style="margin-top:12px;"><button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button></div>':""}
    `};Or({title:`RDM vs ${$(n.opponent||"Opponent")}`,subtitle:`${ve(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Strategy"}`,wide:!0,bodyHtml:i(n),onReady:(a,s)=>{const o=a.querySelector(".customSheetBody"),l=()=>{var d;o.querySelectorAll("[data-live-sc-tab]").forEach(h=>{h.addEventListener("click",()=>{r=h.dataset.liveScTab||"strategy";const m=t();m&&(o.innerHTML=i(m),l())})}),(d=o.querySelector("[data-sheet-open-scorer]"))==null||d.addEventListener("click",()=>{s(),Sa(e)})};l();const c=()=>{if(!a.isConnected){window.removeEventListener("rdm-matches-updated",c);return}const d=t();d&&(o.innerHTML=i(d),l())};window.addEventListener("rdm-matches-updated",c);const u=new MutationObserver(()=>{a.isConnected||(window.removeEventListener("rdm-matches-updated",c),u.disconnect())});u.observe(document.body,{childList:!0})}})}function Sa(e=""){if(!Z()){D("Unlock Admin Panel to use Live Scorer");return}let t=e||"",n=!1,r=!1,i=!1,a=!1;const s=()=>f.matches.find(d=>d._docId===t)||null,o=d=>eo(d)||xr(d),l=(d,h)=>{if(!d||!h)return;const m=an.get(d)||[];m.push(JSON.stringify(h)),m.length>30&&m.shift(),an.set(d,m)},c=()=>{var b,S;const d=f.matches.filter(v=>ve(v)!=="CANCELLED"),h=(b=f.players[0])!=null&&b.name?$(f.players[0].name):"Rehan Akhtar",m=(S=f.players[2])!=null&&S.name?$(f.players[2].name):"Saif Ali";return`
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span><input name="overs" type="number" min="1" max="50" value="20" required></label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Batting First</span>
              <select name="battingSide">
                <option value="RDM">RDM Batting</option>
                <option value="OPP">Opponent Batting</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Venue</span><input name="venueName" value="Mahuawan Ground"></label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${p(h)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${p(m)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${yi(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Live Scoring</button>
        </form>
      </div>
      ${d.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Or Attach to Existing Match</strong>
          <div class="stackList">
            ${d.slice(0,8).map(v=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${p($(v.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${p($(v.matchStatus||v.status||"Match"))} · ${p(v.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${p(v._docId)}">Score</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},u=d=>{const h=o(d),m=ga(d),b=$(d.opponent||"Opponent"),S=(an.get(t)||[]).length;return`
      <datalist id="rdmScorerPlayers">${yi(h)}</datalist>
      <div class="scorerPanelBox" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${p(b)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${p(m.ourDisplay)}</span>
          <span>${p(b)}: ${p(m.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${m.tone==="win"?"is-win":m.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${p(m.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${p(m.crrText)}${m.target>0?` · RRR ${p(m.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
        </div>
        ${h.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over</span>${h.co.map(Rn).join("")}</div>`:""}
      </div>

      <div class="scorerPanelBox">
        <div class="scorerCreaseGrid">
          <label class="fieldBlock"><span>Striker *</span><input id="scrStriker" list="rdmScorerPlayers" value="${p(h.str)}"></label>
          <label class="fieldBlock"><span>Non-Striker</span><input id="scrNonStriker" list="rdmScorerPlayers" value="${p(h.nstr)}"></label>
        </div>
        <div class="scorerCreaseGrid" style="margin-top:6px;">
          <label class="fieldBlock"><span>Current Bowler</span><input id="scrBowler" list="rdmScorerPlayers" value="${p(h.bwl)}"></label>
          <div style="display:flex;align-items:flex-end;gap:6px;">
            <button type="button" class="btnSecondary btnSm" id="btnScrSwapStrike" style="flex:1;">⇄ Swap Strike</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrApplyCrease" style="flex:1;">Apply Names</button>
          </div>
        </div>
      </div>

      <div class="scorerPadGrid">
        <button type="button" class="scorerBtn" data-score-runs="0">0</button>
        <button type="button" class="scorerBtn" data-score-runs="1">1</button>
        <button type="button" class="scorerBtn" data-score-runs="2">2</button>
        <button type="button" class="scorerBtn" data-score-runs="3">3</button>
        <button type="button" class="scorerBtn is-boundary" data-score-runs="4">4</button>
        <button type="button" class="scorerBtn is-six" data-score-runs="6">6</button>
      </div>
      <div class="scorerExtrasGrid">
        <button type="button" class="scorerBtn is-extra" data-score-extra="WD">Wide +1</button>
        <button type="button" class="scorerBtn is-extra" data-score-extra="NB">No Ball +1</button>
        <button type="button" class="scorerBtn is-extra" data-score-extra="B">Bye +1</button>
        <button type="button" class="scorerBtn is-extra" data-score-extra="LB">Leg Bye +1</button>
        <button type="button" class="scorerBtn is-wicket" id="btnScrToggleWicket">WICKET</button>
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${S?"":"disabled"}>↶ Undo (${S})</button>
      </div>

      ${n?`
        <div class="scorerPanelBox" style="border-color:rgba(220,38,38,0.45);">
          <strong style="display:block;font-size:0.84rem;color:#dc2626;margin-bottom:8px;">Record Wicket (${p(h.str||"Striker")})</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Dismissal</span>
              <select id="scrDismissal">
                <option value="b">Bowled</option>
                <option value="c">Caught</option>
                <option value="lbw">LBW</option>
                <option value="run out">Run Out</option>
                <option value="st">Stumped</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Next Batter</span><input id="scrNextBatter" list="rdmScorerPlayers" placeholder="Incoming batter"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnDanger btnSm" id="btnScrConfirmWicket">Confirm Wicket</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrCancelWicket">Cancel</button>
          </div>
        </div>
      `:""}

      ${r?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(h.bat==="RDM"?h.s.R.r:h.s.O.r)+1})</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>New Striker</span><input id="scrInnStriker" list="rdmScorerPlayers" placeholder="Striker"></label>
            <label class="fieldBlock"><span>New Non-Striker</span><input id="scrInnNonStriker" list="rdmScorerPlayers" placeholder="Non-striker"></label>
          </div>
          <label class="fieldBlock" style="margin-top:6px;"><span>Opening Bowler</span><input id="scrInnBowler" list="rdmScorerPlayers" placeholder="Bowler"></label>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmInnings">Start 2nd Innings</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrCancelInnings">Cancel</button>
          </div>
        </div>
      `:""}

      ${i?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Complete Match &amp; Publish Result</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Result (Leave auto if blank)</span>
              <select id="scrFinishResult">
                <option value="">Auto Calculate Winner</option>
                <option value="RDM WON">RDM WON</option>
                <option value="RDM LOST">RDM LOST</option>
                <option value="TIE">TIE</option>
                <option value="NO RESULT">NO RESULT</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${p(d.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" id="btnScrCancelFinish">Cancel</button>
          </div>
        </div>
      `:""}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${h.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">View Public Card</button>
      </div>
    `};Or({title:"Live Match Scorer",subtitle:"Ball-by-ball scorer · Real-time sync to Website & APK",wide:!0,bodyHtml:t&&s()?u(s()):c(),onReady:(d,h)=>{const m=d.querySelector(".customSheetBody"),b=()=>{const _=t?s():null;m.innerHTML=_?u(_):c(),y()},S=async(_,k={})=>{if(a||!t)return;const x=s();if(x){a=!0;try{const M=bi(x,_,k);await La(t,M),B(),b(),k.complete&&D("Match completed & synced live!")}catch(M){ft(M)?Ue(()=>b()):D((M==null?void 0:M.message)||"Unable to sync ball")}finally{a=!1}}},v=_=>{var k,x,M;return{striker:(((k=m.querySelector("#scrStriker"))==null?void 0:k.value)??_.str).trim(),nonStriker:(((x=m.querySelector("#scrNonStriker"))==null?void 0:x.value)??_.nstr).trim(),bowler:(((M=m.querySelector("#scrBowler"))==null?void 0:M.value)??_.bwl).trim()}},y=()=>{var x,M,C,N,A,H,V,F,E,U,W,P,I;const _=m.querySelector("#liveQuickStartForm");_&&_.addEventListener("submit",async T=>{if(T.preventDefault(),!a){a=!0;try{const w=new FormData(_),R=String(w.get("opponent")||"").trim(),L=Math.max(1,Math.min(50,Number(w.get("overs"))||20)),q=String(w.get("battingSide")||"RDM"),j=String(w.get("venueName")||"Mahuawan Ground").trim(),z=String(w.get("striker")||"").trim(),K=String(w.get("nonStriker")||"").trim(),ee=String(w.get("bowler")||"").trim(),ce={opponent:R,overs:L,venueName:j,venue:j,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Ge=xr(ce,{battingSide:q,oversLimit:L,striker:z,nonStriker:K,bowler:ee}),Qt={...ce,...bi(ce,Ge)};t=await La(null,Qt),B(),b(),D("Live match started!")}catch(w){ft(w)?Ue(()=>b()):D((w==null?void 0:w.message)||"Unable to start live match")}finally{a=!1}}}),m.querySelectorAll("[data-pick-live-match]").forEach(T=>{T.addEventListener("click",()=>{t=T.dataset.pickLiveMatch,b()})});const k=s();k&&((x=m.querySelector("#btnScrSwapStrike"))==null||x.addEventListener("click",async()=>{const T=o(k),w=v(T),R=mi(T,w);l(t,R),await S(bp(R))}),(M=m.querySelector("#btnScrApplyCrease"))==null||M.addEventListener("click",async()=>{const T=o(k),w=v(T);l(t,T),await S(mi(T,w)),D("Crease players updated")}),m.querySelectorAll("[data-score-runs]").forEach(T=>{T.addEventListener("click",async()=>{const w=Number(T.dataset.scoreRuns)||0,R=o(k),L=v(R);l(t,R);const q=Yn(R,{runs:w,extraType:"NONE",...L});await S(q)})}),m.querySelectorAll("[data-score-extra]").forEach(T=>{T.addEventListener("click",async()=>{const w=T.dataset.scoreExtra,R=o(k),L=v(R);l(t,R);const q=Yn(R,{runs:w==="B"||w==="LB"?1:0,extraType:w,...L});await S(q)})}),(C=m.querySelector("#btnScrUndo"))==null||C.addEventListener("click",async()=>{const w=(an.get(t)||[]).pop();w&&(await S(JSON.parse(w)),D("Last ball undone"))}),(N=m.querySelector("#btnScrToggleWicket"))==null||N.addEventListener("click",()=>{n=!n,r=!1,i=!1,b()}),(A=m.querySelector("#btnScrCancelWicket"))==null||A.addEventListener("click",()=>{n=!1,b()}),(H=m.querySelector("#btnScrConfirmWicket"))==null||H.addEventListener("click",async()=>{var j,z,K;const T=o(k),w=v(T),R=((j=m.querySelector("#scrDismissal"))==null?void 0:j.value)||"b",L=((K=(z=m.querySelector("#scrNextBatter"))==null?void 0:z.value)==null?void 0:K.trim())||"";l(t,T),n=!1;const q=Yn(T,{runs:0,extraType:"NONE",isWicket:!0,dismissal:R,nextBatter:L,...w});await S(q)}),(V=m.querySelector("#btnScrSwitchInnings"))==null||V.addEventListener("click",()=>{r=!r,n=!1,i=!1,b()}),(F=m.querySelector("#btnScrCancelInnings"))==null||F.addEventListener("click",()=>{r=!1,b()}),(E=m.querySelector("#btnScrConfirmInnings"))==null||E.addEventListener("click",async()=>{var R,L,q,j,z,K;const T=o(k);l(t,T),r=!1;const w=gp(T,{striker:((L=(R=m.querySelector("#scrInnStriker"))==null?void 0:R.value)==null?void 0:L.trim())||"",nonStriker:((j=(q=m.querySelector("#scrInnNonStriker"))==null?void 0:q.value)==null?void 0:j.trim())||"",bowler:((K=(z=m.querySelector("#scrInnBowler"))==null?void 0:z.value)==null?void 0:K.trim())||""});await S(w),D("2nd Innings started")}),(U=m.querySelector("#btnScrFinishToggle"))==null||U.addEventListener("click",()=>{i=!i,n=!1,r=!1,b()}),(W=m.querySelector("#btnScrCancelFinish"))==null||W.addEventListener("click",()=>{i=!1,b()}),(P=m.querySelector("#btnScrConfirmFinish"))==null||P.addEventListener("click",async()=>{var L,q,j;const T=o(k),w=((L=m.querySelector("#scrFinishResult"))==null?void 0:L.value)||"",R=((j=(q=m.querySelector("#scrFinishPotm"))==null?void 0:q.value)==null?void 0:j.trim())||"";i=!1,await S(T,{complete:!0,result:w,potm:R}),h()}),(I=m.querySelector("#btnScrViewPublic"))==null||I.addEventListener("click",()=>{h(),mo(t)}))};y()}})}async function bo(e){const t=Se(),n=t?await Oo():!0;ml({currentVersion:e.currentVersion,currentCode:e.currentCode,latestVersion:e.latestVersion,latestCode:e.latestCode,notes:e.notes,forceUpdate:e.forceUpdate,isNative:t,needsInstallPermission:t&&!n,onOpenPermissionSettings:()=>Bo(),onSubscribeProgress:r=>Ho(r),onDownload:async()=>t?await Fo(e.apkUrl||Mn()):(xi(e.apkUrl||Mn()),D(`Downloading RDM Official APK v${e.latestVersion}...`),{started:!0})})}async function cn(e=!1){const t=It();if(!t.hasUpdate)return e&&D(`You are on the latest version (v${t.currentVersion} · Code ${t.currentCode})`),!1;const n=await Ko({checkResult:t,forcePrompt:e,onPrompt:r=>bo(r)});return!!(n!=null&&n.prompted)}function Gp(){if(no())return;const e=Date.now();if(e-g.lastBackPressAt<2e3){Io();return}g.lastBackPressAt=e,D("Press back again to exit RDM Official")}function zp(){const e=document.getElementById("rdmWelcomeSplash");if(!e)return;const t=()=>{!e||e.dataset.done==="1"||(e.dataset.done="1",e.classList.add("is-leaving"),setTimeout(()=>{try{e.remove()}catch{}},380))};e.addEventListener("click",t,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(t,n?60:1450)}async function Kp(){Rt(g.theme),zp(),requestAnimationFrame(()=>Zt());try{const n=new URLSearchParams(window.location.search).get("key")||"";if(n.trim()){const r=await wo(n);(r==null?void 0:r.role)==="admin"?(g.portalMode="admin",g.screen="portalAuth"):(r==null?void 0:r.role)==="player"&&r.playerId&&(g.portalMode="player",g.portalPlayerId=r.playerId,g.screen="playerPortal")}}catch{}const e=to();Y.length=0,Y.push(e);try{window.history.replaceState({rdmIdx:0},"",pt(e))}catch{}window.addEventListener("popstate",()=>{if(ir()){Ni();try{window.history.pushState({rdmIdx:Y.length-1},"",pt(Y[Y.length-1]))}catch{}return}if(g.drawerOpen){Be(!1);try{window.history.pushState({rdmIdx:Y.length-1},"",pt(Y[Y.length-1]))}catch{}return}Y.length>1&&(Y.pop(),wa(Y[Y.length-1]))}),await Do(Gp),window.addEventListener("rdm-pwa-ready",()=>{(g.screen==="public"&&g.publicTab==="more"||g.screen==="subpage"&&g.morePage==="download")&&B()}),await pe();let t=Date.now();ar().then(n=>{var r;(r=n==null?void 0:n.otaResult)!=null&&r.updated&&D(`Updated silently to v${n.otaResult.otaVersion||""}`),cn(!1)}).catch(()=>{}),Vo(()=>{const n=Date.now();n-t<3e4||(t=n,ar().then(()=>{cn(!1)}).catch(()=>{}))}),el(()=>{const n=document.activeElement,r=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT");!ir()&&!r&&(B(),cn(!1))}),sl(({role:n,playerId:r,verified:i})=>{if(i&&n==="player"&&r&&(g.portalPlayerId=r,g.screen==="playerAuth")){g.portalMode="player",J({screen:"playerPortal"},{replace:!0}),Zt();return}g.portalMode==="admin"?i&&n==="admin"?J({screen:"admin",adminTab:"overview"},{replace:!0}):J({screen:"portalAuth"},{replace:!0}):g.screen==="portalAuth"&&i&&n==="admin"?J({screen:"admin",adminTab:"overview"},{replace:!0}):g.screen==="admin"&&!(i&&n==="admin")?J({screen:"portalAuth"},{replace:!0}):g.screen==="playerPortal"&&!(St(g.portalPlayerId||We())||Z())?J({screen:"playerAuth"},{replace:!0}):B(),Zt()}),setTimeout(()=>Zt(),1200)}Kp();export{Mr as W};
