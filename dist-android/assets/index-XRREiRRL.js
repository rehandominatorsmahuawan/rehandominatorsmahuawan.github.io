(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const st={versionName:"1.3.1",versionCode:6},Ni="https://rehandominatorsmahuawan.github.io/metadata.json",No="https://rehandominatorsmahuawan.github.io/version.json",Lo="https://rehandominatorsmahuawan.github.io/ota/manifest.json",Do=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],Ba={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function Li(t=""){const e=String(t||"").trim();if(!e)return"";const n=e.toLowerCase();return Object.prototype.hasOwnProperty.call(Ba,n)?Ba[n]:e}function ur(t="0.0.0",e="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(t),a=n(e),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const W={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:st.versionName,metadataUrl:Ni,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Mt={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},pr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},jt=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((t,e)=>{var n,r;return{id:t[0],name:t[1],role:t[2],detail:t[3],jersey:t[4],image:"",nick:((n=pr[t[0]])==null?void 0:n.nick)||"",bio:((r=pr[t[0]])==null?void 0:r.bio)||"",socials:[],order:e+1,_docId:t[0]}}),en=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],nn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function k(t=""){const e=String(t??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!e)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=e.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function h(t=""){return String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function gt(t=""){const e=String(t||"").trim();return/^https?:\/\//i.test(e)?e:""}function He(t=""){const e=String(t||"").trim();return!!(!e||/^data:image\/svg\+xml/i.test(e)||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(e))}function Wr(t,e=""){const n=String(t||"").trim();return He(n)?e&&!He(e)?e:W.logoPath:n}async function Io(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Se;(function(t){t.Unimplemented="UNIMPLEMENTED",t.Unavailable="UNAVAILABLE"})(Se||(Se={}));class Zn extends Error{constructor(e,n,r){super(e),this.message=e,this.code=n,this.data=r}}const Bo=t=>{var e,n;return t!=null&&t.androidBridge?"android":!((n=(e=t==null?void 0:t.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},Oo=t=>{const e=t.CapacitorCustomPlatform||null,n=t.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>e!==null?e.name:Bo(t),i=()=>a()!=="web",s=p=>{const m=c.get(p);return!!(m!=null&&m.platforms.has(a())||o(p))},o=p=>{var m;return(m=n.PluginHeaders)===null||m===void 0?void 0:m.find(u=>u.name===p)},l=p=>t.console.error(p),c=new Map,d=(p,m={})=>{const u=c.get(p);if(u)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),u.proxy;const b=a(),S=o(p);let g;const y=async()=>(!g&&b in m?g=typeof m[b]=="function"?g=await m[b]():g=m[b]:e!==null&&!g&&"web"in m&&(g=typeof m.web=="function"?g=await m.web():g=m.web),g),$=(R,E)=>{var N,q;if(S){const x=S==null?void 0:S.methods.find(j=>E===j.name);if(x)return x.rtype==="promise"?j=>n.nativePromise(p,E.toString(),j):(j,X)=>n.nativeCallback(p,E.toString(),j,X);if(R)return(N=R[E])===null||N===void 0?void 0:N.bind(R)}else{if(R)return(q=R[E])===null||q===void 0?void 0:q.bind(R);throw new Zn(`"${p}" plugin is not implemented on ${b}`,Se.Unimplemented)}},w=R=>{let E;const N=(...q)=>{const x=y().then(j=>{const X=$(j,R);if(X){const A=X(...q);return E=A==null?void 0:A.remove,A}else throw new Zn(`"${p}.${R}()" is not implemented on ${b}`,Se.Unimplemented)});return R==="addListener"&&(x.remove=async()=>E()),x};return N.toString=()=>`${R.toString()}() { [capacitor code] }`,Object.defineProperty(N,"name",{value:R,writable:!1,configurable:!1}),N},M=w("addListener"),P=w("removeListener"),C=(R,E)=>{const N=M({eventName:R},E).then(j=>j),q=async()=>{const j=await N;await P({eventName:R,callbackId:j})},x=new Promise(j=>N.then(()=>j({remove:q})));return x.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await q()},x},O=new Proxy({},{get(R,E){switch(E){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return S?C:M;case"removeListener":return P;default:return w(E)}}});return r[p]=O,c.set(p,{name:p,proxy:O,platforms:new Set([...Object.keys(m),...S?[b]:[]])}),O};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=Zn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},Uo=t=>t.Capacitor=Oo(t),ft=Uo(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ft=ft.registerPlugin;class Hr{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,n){let r=!1;this.listeners[e]||(this.listeners[e]=[],r=!0),this.listeners[e].push(n);const i=this.windowListeners[e];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(e);const s=async()=>this.removeListener(e,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,n,r){const a=this.listeners[e];if(!a){if(r){let i=this.retainedEventArguments[e];i||(i=[]),i.push(n),this.retainedEventArguments[e]=i}return}a.forEach(i=>i(n))}hasListeners(e){var n;return!!(!((n=this.listeners[e])===null||n===void 0)&&n.length)}registerWindowListener(e,n){this.windowListeners[n]={registered:!1,windowEventName:e,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(e="not implemented"){return new ft.Exception(e,Se.Unimplemented)}unavailable(e="not available"){return new ft.Exception(e,Se.Unavailable)}async removeListener(e,n){const r=this.listeners[e];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[e].splice(a,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const n=this.retainedEventArguments[e];n&&(delete this.retainedEventArguments[e],n.forEach(r=>{this.notifyListeners(e,r)}))}}const Oa=t=>encodeURIComponent(t).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ua=t=>t.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Fo extends Hr{async getCookies(){const e=document.cookie,n={};return e.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=Ua(a).trim(),i=Ua(i).trim(),n[a]=i}),n}async setCookie(e){try{const n=Oa(e.key),r=Oa(e.value),a=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",i=(e.path||"/").replace("path=",""),s=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const n of e)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Ft("CapacitorCookies",{web:()=>new Fo});const qo=async t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;e(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(t)}),Wo=(t={})=>{const e=Object.keys(t);return Object.keys(t).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=t[e[s]],a),{})},Ho=(t,e=!0)=>t?Object.entries(t).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=e?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=e?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,Vo=(t,e={})=>{const n=Object.assign({method:t.method||"GET",headers:t.headers},e),a=Wo(t.headers)["content-type"]||"";if(typeof t.data=="string")n.body=t.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(t.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||t.data instanceof FormData){const i=new FormData;if(t.data instanceof FormData)t.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(t.data))i.append(o,t.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof t.data=="object")&&(n.body=JSON.stringify(t.data));return n};class jo extends Hr{async request(e){const n=Vo(e,e.webFetchExtra),r=Ho(e.params,e.shouldEncodeUrlParams),a=r?`${e.url}?${r}`:e.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?e:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await qo(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const d={};return i.headers.forEach((p,m)=>{d[m]=p}),{data:l,headers:d,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Ft("CapacitorHttp",{web:()=>new jo});var Fa;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Fa||(Fa={}));var qa;(function(t){t.StatusBar="StatusBar",t.NavigationBar="NavigationBar"})(qa||(qa={}));class Go extends Hr{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ft("SystemBars",{web:()=>new Go});const zo="modulepreload",Ko=function(t,e){return new URL(t,e).href},Wa={},Vr=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(d=>{if(d=Ko(d,r),d in Wa)return;Wa[d]=!0;const p=d.endsWith(".css"),m=p?'[rel="stylesheet"]':"";if(!!r)for(let S=o.length-1;S>=0;S--){const g=o[S];if(g.href===d&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${m}`))return;const b=document.createElement("link");if(b.rel=p?"stylesheet":zo,p||(b.as="script"),b.crossOrigin="",b.href=d,c&&b.setAttribute("nonce",c),document.head.appendChild(b),p)return new Promise((S,g)=>{b.addEventListener("load",S),b.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},jr=Ft("App",{web:()=>Vr(()=>import("./web-BeCSV6t9.js"),[],import.meta.url).then(t=>new t.AppWeb)});var _n;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(_n||(_n={}));var Ha;(function(t){t.None="NONE",t.Slide="SLIDE",t.Fade="FADE"})(Ha||(Ha={}));const tr=Ft("StatusBar"),Yo=Ft("SplashScreen",{web:()=>Vr(()=>import("./web-BWq4FEmJ.js"),[],import.meta.url).then(t=>new t.SplashScreenWeb)});var Va;(function(t){t.Dark="DARK",t.Light="LIGHT",t.Default="DEFAULT"})(Va||(Va={}));var ja;(function(t){t.Body="body",t.Ionic="ionic",t.Native="native",t.None="none"})(ja||(ja={}));const Ga=Ft("Keyboard"),Di=Ft("Browser",{web:()=>Vr(()=>import("./web-B_4Hty71.js"),[],import.meta.url).then(t=>new t.BrowserWeb)}),bt=ft.isNativePlatform()?Ft("RdmUpdater"):null;let za=!1,me=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),me=t,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function At(){return ft.isNativePlatform()&&ft.getPlatform()==="android"}function zt(){return ft.isNativePlatform()}function Ii(){return!ft.isNativePlatform()&&!!me}async function Xo(){if(!me)return!1;try{await me.prompt();const t=await me.userChoice;if((t==null?void 0:t.outcome)==="accepted")return me=null,!0}catch{}return!1}async function Bi(t="crimson"){const e=t==="night"||t==="carbon"||t==="floodlight"?"floodlight":t==="emerald"?"emerald":t==="royal"?"royal":"crimson",n={crimson:"#F6F5F0",floodlight:"#070A0F",royal:"#F4F6FA",emerald:"#F4F7F5"},r=n[e]||n.crimson,a=document.getElementById("rdmThemeMeta");if(a&&(a.content=r),!!ft.isNativePlatform())try{await tr.setOverlaysWebView({overlay:!1}),await tr.setBackgroundColor({color:r}),await tr.setStyle({style:e==="floodlight"?_n.Dark:_n.Light})}catch{}}async function Jo(t){const e=localStorage.getItem("rdm-app-theme")||"crimson";if(await Bi(e),ft.isNativePlatform()){try{Ga.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Ga.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!za&&typeof t=="function"){za=!0;try{jr.addListener("backButton",({canGoBack:n})=>{t({canGoBack:n})})}catch{}}}}async function hn(){if(ft.isNativePlatform())try{await Yo.hide({fadeOutDuration:220})}catch{}}async function Qo(){if(ft.isNativePlatform())try{await jr.exitApp()}catch{}}async function Oi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(ft.isNativePlatform())try{return await Di.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Ui(){if(!At()||!bt)return null;try{return await bt.getVersionInfo()}catch{return null}}async function Zo(){if(!At()||!bt)return!1;try{const t=await bt.canInstallPackages();return!!(t!=null&&t.allowed)}catch{return!1}}async function tl(){if(!At()||!bt)return!1;try{const t=await bt.openInstallPermissionSettings();return!!(t!=null&&t.opened)}catch{return!1}}async function el(t){if(!At()||!bt)return{updated:!1};try{return await bt.checkAndApplyOta({manifestUrl:t})}catch(e){return{updated:!1,error:(e==null?void 0:e.message)||"OTA check failed"}}}async function nl(t){const e=String(t).trim();if(!/^https:\/\//i.test(e))throw new Error("HTTPS APK download URL is required.");if(!At()||!bt)throw new Error("Native APK updater is only available inside the Android app.");return await bt.downloadAndInstallApk({url:e})}function rl(t){if(!At()||!bt||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=bt.addListener("apkDownloadProgress",a=>{n||t(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}function al(t){if(!ft.isNativePlatform()||typeof t!="function")return()=>{};let e=null,n=!1;try{const r=jr.addListener("appStateChange",({isActive:a})=>{a&&!n&&t()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else e=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=e==null?void 0:e.remove)==null||r.call(e)}catch{}}}async function Fi(t){const e=String(t||"").trim();if(!/^https?:\/\//i.test(e))return!1;if(At()&&bt)return await bt.downloadAndInstallApk({url:e});if(ft.isNativePlatform())try{return await Di.open({url:e,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=e,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}const Ve=Ni;function hr(t,e){const n=String(t||"").trim();return/^https?:\/\//i.test(n)?n:e}function je(t){const e=Number(t);return Number.isInteger(e)&&e>0?e:0}function il(t,e){const n=String(t||"").trim()||"0.0.0",r=je(e);return`rdm-dismiss-update-${n}-${r}`}function sl(t,e={}){var l,c;if(!t||typeof t!="object")return null;const n=t.versionCode??t.apkVersionCode??t.androidVersionCode??t.appVersionCode??((l=t.version)==null?void 0:l.versionCode),r=je(n),a=t.versionName??t.apkVersionName??t.appVersion??((c=t.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(e.versionName||st.versionName).trim(),o=je(e.versionCode)||st.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:hr(t.apkDownloadUrl||t.downloadUrl||t.apkUrl,e.apkDownloadUrl||W.apkDownloadUrl),apkReleasesUrl:hr(t.apkReleasesUrl||t.releasesUrl,e.apkReleasesUrl||W.apkReleasesUrl),notes:String(t.notes||t.updateNotes||"").trim(),forceUpdate:!!t.forceUpdate,source:"metadata.json"}}function ol({metadataUrl:t=Ve,isNative:e=zt(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=hr(t,Ve),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(e||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||e&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function qi({metadataUrl:t=Ve,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=zt(),fallback:a=st}={}){if(typeof e!="function")return null;const i=ol({metadataUrl:t,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await e(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),p=sl(d,a);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Wi({installedVersionCode:t=st.versionCode,installedVersionName:e=st.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(t)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&e?ur(e,r)<0:!1}async function ll({metadataUrl:t=Ve,fetchImpl:e=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=Ui,installedFallback:a=st,isNative:i=zt()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=je(s==null?void 0:s.versionCode)||je(a==null?void 0:a.versionCode)||st.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||st.versionName).trim(),c=await qi({metadataUrl:t,fetchImpl:e,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Wi({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Ve}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:W.apkDownloadUrl,releasesUrl:W.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function cl(t,e=typeof sessionStorage<"u"?sessionStorage:null){if(!t||!e)return!1;try{const n=il(t.latestVersion||t.latestVersionName,t.latestCode||t.latestVersionCode),r=`rdm-dismiss-update-${t.latestVersion||t.latestVersionName}`;return e.getItem(n)==="1"||e.getItem(r)==="1"}catch{return!1}}async function dl({checkResult:t=null,forcePrompt:e=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=t||await ll(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!e&&!i.forceUpdate&&cl(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const ul="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",mr="rdm_apk_admin_unlocked_v1",fr="rdm_apk_player_unlocked_v1",Hi={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function pl(t){function e(p,m){return p>>>m|p<<32-m}const n=Math.pow,r=n(2,32);let a="";const i=[],s=t.length*8,o=[],l=[];let c=0;const d={};for(let p=2;c<64;p++)if(!d[p]){for(let m=0;m<313;m+=p)d[m]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(t+="";t.length%64-56;)t+="\0";for(let p=0;p<t.length;p++){const m=t.charCodeAt(p);i[p>>2]|=m<<(3-p)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let p=0;p<i.length;){const m=i.slice(p,p+=16),u=o.slice(0);for(let b=0;b<64;b++){const S=m[b-15],g=m[b-2],y=o[0],$=o[4],w=o[7]+(e($,6)^e($,11)^e($,25))+($&o[5]^~$&o[6])+l[b]+(m[b]=b<16?m[b]:m[b-16]+(e(S,7)^e(S,18)^S>>>3)+m[b-7]+(e(g,17)^e(g,19)^g>>>10)|0),M=(e(y,2)^e(y,13)^e(y,22))+(y&o[1]^y&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+w|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=w+M|0}for(let b=0;b<8;b++)o[b]=o[b]+u[b]|0}for(let p=0;p<8;p++)for(let m=3;m+1;m--){const u=o[p]>>m*8&255;a+=(u<16?0:"")+u.toString(16)}return a}async function br(t){var r,a;const e=String(t??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(e));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(e));return pl(n)}function hl(){try{return localStorage.getItem(mr)==="1"}catch{return!1}}function Gr(t){try{t?localStorage.setItem(mr,"1"):localStorage.removeItem(mr)}catch{}}function ml(){try{const t=String(localStorage.getItem(fr)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Hi,t)?t:null}catch{return null}}function rn(t){try{t?localStorage.setItem(fr,String(t).trim().toUpperCase()):localStorage.removeItem(fr)}catch{}}function Yt(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function _t(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function vt(){var t,e,n,r;return((r=(n=(e=(t=window.firebase)==null?void 0:t.firestore)==null?void 0:e.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}function Bt(t){const e={};if(!t||typeof t!="object")return e;for(const[n,r]of Object.entries(t))n==="_docId"||n==="_profileUid"||n==="_col"||r!=null&&(e[n]=r);return e}function $e(t){const e=String((t==null?void 0:t.code)||""),n=String((t==null?void 0:t.message)||"");return e==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function qt(t){if($e(t)){const e=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return e.code="permission-denied",e}return t instanceof Error?t:new Error(String((t==null?void 0:t.message)||"Sync failed"))}const ht=t=>({...t.data(),_docId:t.id}),f={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:hl(),apkPlayerId:ml(),user:null,account:null,role:"guest",playerId:null,brandLogo:W.logoPath,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl,appVersion:st.versionName,appVersionCode:st.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:jt.map(t=>({...t})),matches:[],news:[],updates:[],honours:en.map(t=>({...t})),gallery:[],socials:nn.map(t=>({...t})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function ee(){return!!(f.user&&f.account&&f.account.active===!0&&f.account.role==="admin"&&f.role==="admin")}function ot(){return!!(ee()||f.apkAdminUnlocked)}function zr(t=""){return!(f.user&&f.account&&f.account.active===!0&&f.role==="player"&&f.playerId)?!1:t?f.playerId===t:!0}function Xt(){return zr()?f.playerId:f.apkPlayerId?f.apkPlayerId:null}function Ee(t=""){const e=Xt();return e?t?e===t:!0:!1}function Vi(){const t=Xt();return t&&f.players.find(e=>e.id===t)||null}function fl(t,e,n){const r=new Map(jt.map((l,c)=>[l.id,c+1])),a=new Map(jt.map(l=>[l.id,l]));let i;t.length>0?(i=t.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:He(l.image)?"":l.image||"",nick:"",bio:"",socials:[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_docId:l._docId||l.id}}),jt.forEach(l=>{i.some(c=>c.id===l.id)||i.push({...l})})):i=jt.map(l=>({...l})),i.sort((l,c)=>(l.order||999)-(c.order||999));const s=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};return[...e].sort((l,c)=>{const d=s(l)-s(c);if(d!==0)return d;const p=n&&l._docId===n?1:0,m=n&&c._docId===n?1:0;return p-m}).forEach(l=>{const c=i.find(d=>d.id===l.playerId);c&&("jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=He(l.image)?"":String(l.image)),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId)}),i.forEach(l=>{const c=pr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),i.filter(l=>l.active!==!1)}let Kr=[],Yr=[],he=[];function yr(){var e,n;const t=((n=(e=Yt())==null?void 0:e.currentUser)==null?void 0:n.uid)||"";f.players=fl(Kr,Yr,t)}function bl(t){const e=_t();if(!e)return()=>{};he.forEach(i=>{try{i()}catch{}}),he=[];let n=null;const r=()=>{typeof t=="function"&&(clearTimeout(n),n=setTimeout(()=>{f.ready=!0,t()},50))},a=(i,s)=>{try{const o=e.collection(i).onSnapshot(l=>{s(l.docs.map(ht)),r()},()=>{});he.push(o)}catch{}};a("TeamPlayers",i=>{Kr=i,yr()}),a("PlayerProfiles",i=>{Yr=i,yr()}),a("Matches",i=>{if(f.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{f.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{f.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):en.map(s=>({...s}))}),a("Gallery",i=>{f.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{f.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):nn.map(s=>({...s}))}),a("PlayerStats",i=>{f.stats=i}),a("Achievements",i=>{f.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{f.availability=i}),a("PlayingXI",i=>{f.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{f.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{f.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{f.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{f.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=e.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(Ki(s.data()||{}),r())},()=>{});he.push(i)}catch{}return()=>{clearTimeout(n),he.forEach(i=>{try{i()}catch{}}),he=[]}}async function yt(){const t=_t();if(!t)return f.loadError="Firebase is unavailable. Check your internet connection and retry.",f.ready=!0,!1;f.loadingData=!0,f.loadError="";try{const[e,n,r,a,i,s,o,l,c,d,p,m,u,b,S]=await Promise.all([t.collection("TeamPlayers").get(),t.collection("Matches").get(),t.collection("News").get(),t.collection("Honours").get(),t.collection("Gallery").get(),t.collection("Socials").get(),t.collection("PlayerProfiles").get(),t.collection("PlayerStats").get(),t.collection("Achievements").get(),t.collection("Availability").get(),t.collection("PlayingXI").get(),t.collection("TeamRecords").get(),t.collection("Tournaments").get(),t.collection("Opponents").get(),t.collection("Updates").get()]);Kr=e.docs.map(ht),Yr=o.docs.map(ht),yr(),f.matches=n.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.news=r.docs.map(ht).sort((g,y)=>(y.pinned?1:0)-(g.pinned?1:0)||(y.createdMs||0)-(g.createdMs||0)),f.honours=a.empty?en.map(g=>({...g})):a.docs.map(ht).sort((g,y)=>(g.order||999)-(y.order||999)),f.gallery=i.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.socials=s.empty?nn.map(g=>({...g})):s.docs.map(ht).sort((g,y)=>(g.order||999)-(y.order||999)),f.stats=l.docs.map(ht),f.achievements=c.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.availability=d.docs.map(ht),f.lineups=p.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.records=m.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.tournaments=u.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.opponents=b.docs.map(ht).sort((g,y)=>(y.createdMs||0)-(g.createdMs||0)),f.updates=S.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(ht).sort((g,y)=>(y.pinned?1:0)-(g.pinned?1:0)||(y.createdMs||0)-(g.createdMs||0));try{const g=await t.collection("BrandSettings").doc("main").get();g.exists&&Ki(g.data()||{})}catch{f.brandLogo=W.logoPath}return f.ready=!0,!0}catch(e){return console.error("Club data load failed",e),f.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",f.ready=!0,!1}finally{f.loadingData=!1}}async function Xr(t){var r,a,i,s;const e=Yt(),n=_t();if(!t||!n)return f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(t.uid).get();if(!o.exists)return await((r=e==null?void 0:e.signOut)==null?void 0:r.call(e)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=e==null?void 0:e.signOut)==null?void 0:a.call(e)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return f.user=t,f.account=l,f.role="admin",f.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(f.players.some(p=>p.id===c)||jt.some(p=>p.id===c))?(f.user=t,f.account=l,f.role="player",f.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=e==null?void 0:e.signOut)==null?void 0:i.call(e)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=e==null?void 0:e.signOut)==null?void 0:s.call(e)),f.user=null,f.account=null,f.role="guest",f.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function Jr(t,e){const n=Yt();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=Li(t),a=String(e||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await Xr(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await yt(),s}async function yl(t){const e=String(t||"");if(!e){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await br(e);if(!(n?n===ul:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}f.apkAdminUnlocked=!0,f.role="admin",Gr(!0);let a=ee();const i=Yt();if(i&&!a)for(const s of Do)try{const o=await i.signInWithEmailAndPassword(s,e),l=await Xr(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await yt()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function gl(t,e){const n=String(t).trim().toUpperCase(),r=Hi[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(e||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await br(a),o=i!==a?await br(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}f.apkPlayerId=n,rn(n),ot()||(f.role="player",f.playerId=n);try{await yt()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:zr(n)}}async function vl(t,e){const n=await Jr(t,e);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return f.apkPlayerId=n.playerId,rn(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function wl(t,e){const n=await Jr(t,e);if(n.role!=="admin"){await Gi();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return f.apkAdminUnlocked=!0,f.role="admin",Gr(!0),n}async function Sl(t){const e=Yt();if(!e)throw new Error("FIREBASE_UNAVAILABLE");const n=Li(t);if(!n)throw new Error("EMAIL_REQUIRED");await e.sendPasswordResetEmail(n)}async function ji(){if(f.apkPlayerId=null,rn(null),f.role==="player"||f.account&&f.account.role==="player"){const t=Yt();if(t)try{await t.signOut()}catch{}f.user=null,f.account=null}f.apkAdminUnlocked?(f.role="admin",f.playerId=null):(f.role="guest",f.playerId=null)}async function Gi(){f.apkAdminUnlocked=!1,f.apkPlayerId=null,Gr(!1),rn(null);const t=Yt();if(t)try{await t.signOut()}catch{}f.user=null,f.account=null,f.role="guest",f.playerId=null}function $l(t){const e=Yt();return e?e.onAuthStateChanged(async n=>{if(!n){if(f.user=null,f.account=null,f.apkAdminUnlocked){f.role="admin",f.playerId=null,f.authChecked=!0,t({role:"admin",verified:!0});return}if(f.apkPlayerId){f.role="player",f.playerId=f.apkPlayerId,f.authChecked=!0,t({role:"player",playerId:f.apkPlayerId,verified:!0});return}f.role="guest",f.playerId=null,f.authChecked=!0,t({role:"guest",verified:!1});return}const r=await Xr(n);if(f.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(f.apkPlayerId=r.playerId,rn(r.playerId)),!r.ok&&f.apkAdminUnlocked){f.role="admin",t({role:"admin",verified:!0});return}if(!r.ok&&f.apkPlayerId){f.role="player",f.playerId=f.apkPlayerId,t({role:"player",playerId:f.apkPlayerId,verified:!0});return}t({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(f.authChecked=!0,f.apkAdminUnlocked?(f.role="admin",t({role:"admin",verified:!0})):f.apkPlayerId?(f.role="player",f.playerId=f.apkPlayerId,t({role:"player",playerId:f.apkPlayerId,verified:!0})):t({role:"guest",verified:!1}),()=>{})}function Qr(t){return t?ot()||Xt()===t?!0:!!(f.user&&f.account&&f.account.active===!0&&f.role==="player"&&f.playerId===t):!1}async function De(t,e){const n=_t();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Qr(t))throw new Error("NOT_ALLOWED");const r=f.players.find(o=>o.id===t)||jt.find(o=>o.id===t);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${t}`,i=Array.isArray(e.socials)?e.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:t,jersey:String(e.jersey??r.jersey??"").trim(),nick:String(e.nick??r.nick??"").trim(),bio:String(e.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:vt()};"image"in e&&(s.image=String(e.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Bt(s),{merge:!0}),"jersey"in e||"image"in e){const o=Bt({id:t,jersey:s.jersey,updatedMs:s.updatedMs,updatedAt:vt()});"image"in e&&(o.image=s.image);try{await n.collection("TeamPlayers").doc(t).set(o,{merge:!0})}catch{}}await yt()}catch(o){throw qt(o)}}async function zi(t,e){const n=_t();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(e||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Qr(t))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(t).set({playerId:t,status:r,updatedAt:vt()},{merge:!0}),await yt()}catch(a){throw qt(a)}}async function ct(t,e,n){const r=_t();if(!r||!ot())throw new Error("ADMIN_REQUIRED");const a=Bt({...n,updatedAt:vt()}),i=e&&!String(e).startsWith("loc_")?String(e):"";try{if((t==="Honours"||t==="Socials")&&(await r.collection(t).limit(1).get()).empty){const o=t==="Honours"?en:nn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:d,...p}=c;l.set(r.collection(t).doc(d),Bt({...p,updatedAt:vt()}),{merge:!0})}}),await l.commit()}i?await r.collection(t).doc(i).set(a,{merge:!0}):await r.collection(t).add({...a,createdMs:a.createdMs||Date.now()}),await yt()}catch(s){throw qt(s)}}async function Ka(t,e){const n=_t();if(!n||!ot())throw new Error("ADMIN_REQUIRED");const r=Bt({...e,updatedAt:vt()}),a=t&&!String(t).startsWith("loc_")?String(t):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add({...r,createdMs:r.createdMs||Date.now()})).id;const s=f.matches.findIndex(o=>o._docId===i||t&&o._docId===t);if(s>=0?f.matches[s]={...f.matches[s],...e,_docId:i}:f.matches.unshift({...e,_docId:i,createdMs:e.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw qt(i)}}async function _l(t,e){const n=_t();if(!n||!ot())throw new Error("ADMIN_REQUIRED");const r=Bt({id:t,name:String(e.name||"").trim(),role:String(e.role||"").trim(),detail:String(e.detail||"").trim(),jersey:String(e.jersey||"").trim(),active:!0,updatedAt:vt()});"image"in e&&e.image!==void 0&&e.image!==null&&(r.image=String(e.image));const a=f.players.find(o=>o.id===t),i=(a==null?void 0:a._profileUid)||`profile_${t}`,s=Bt({playerId:t,jersey:r.jersey,nick:String(e.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(e.bio??(a==null?void 0:a.bio)??"").trim(),updatedMs:Date.now(),updatedAt:vt()});"image"in e&&e.image!==void 0&&e.image!==null&&(s.image=String(e.image));try{await n.collection("TeamPlayers").doc(t).set(r,{merge:!0}),await n.collection("PlayerProfiles").doc(i).set(s,{merge:!0}),await yt()}catch(o){throw qt(o)}}async function kl(t){const e=_t();if(!e||!ot())throw new Error("ADMIN_REQUIRED");const n=Number(t.appVersionCode),r=Bt({appVersion:String(t.appVersion||W.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:f.appVersionCode||st.versionCode,updateNotes:String(t.updateNotes??"").trim(),forceUpdate:!!t.forceUpdate,apkDownloadUrl:String(t.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(t.apkReleasesUrl||W.apkReleasesUrl).trim(),updatedMs:Date.now(),updatedAt:vt()});t.logo&&(r.logo=String(t.logo));try{await e.collection("BrandSettings").doc("main").set(r,{merge:!0}),await yt()}catch(a){throw qt(a)}}function Ki(t){t&&(t.logo&&!He(t.logo)&&(f.brandLogo=t.logo),t.apkDownloadUrl&&/^https?:\/\//i.test(String(t.apkDownloadUrl).trim())&&(f.apkDownloadUrl=String(t.apkDownloadUrl).trim()),t.apkReleasesUrl&&/^https?:\/\//i.test(String(t.apkReleasesUrl).trim())&&(f.apkReleasesUrl=String(t.apkReleasesUrl).trim()),t.appVersion&&(f.appVersion=String(t.appVersion).trim()),Number.isFinite(Number(t.appVersionCode))&&(f.appVersionCode=Number(t.appVersionCode)),"updateNotes"in t&&(f.updateNotes=String(t.updateNotes||"")),"forceUpdate"in t&&(f.forceUpdate=!!t.forceUpdate))}async function xl(){const t=await Ui();return t&&(t.versionName||t.versionCode)&&(f.nativeVersionName=String(t.versionName||st.versionName).trim(),f.nativeVersionCode=Number(t.versionCode)||st.versionCode,f.otaBuild=Number(t.otaBuild)||0,f.otaVersion=String(t.otaVersion||""),f.canInstallPackages=!!t.canInstallPackages),t}function Ge(){var i;const t=f.nativeVersionName||st.versionName,e=Number(f.nativeVersionCode)||st.versionCode,n=[];(f.appVersion||f.appVersionCode)&&n.push({versionName:f.appVersion||t,versionCode:Number(f.appVersionCode)||e,apkDownloadUrl:f.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:f.apkReleasesUrl||W.apkReleasesUrl,notes:f.updateNotes||"",forceUpdate:!!f.forceUpdate}),f.remoteVersionInfo&&n.push(f.remoteVersionInfo);let r={versionName:t,versionCode:e,apkDownloadUrl:f.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:f.apkReleasesUrl||W.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=ur(r.versionName,o)<0,d=ur(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:Wi({installedVersionCode:e,installedVersionName:t,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:t,currentCode:e,otaBuild:Number(f.otaBuild)||0,otaVersion:f.otaVersion||"",canInstallPackages:!!f.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=f.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function Pl(){await xl().catch(()=>null);const t=await qi({isNative:zt()}).catch(()=>null);if(t)return f.remoteVersionInfo={versionName:t.versionName,versionCode:t.versionCode,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,notes:t.notes,forceUpdate:!!t.forceUpdate,source:"metadata.json"},Ge();const e=typeof AbortController<"u"?new AbortController:null,n=e?setTimeout(()=>e.abort(),5e3):null,r=[];!zt()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${No}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:e==null?void 0:e.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){f.remoteVersionInfo={versionName:String(s.versionName||st.versionName).trim(),versionCode:Number(s.versionCode)||st.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||W.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Ge()}async function gr(){const t=await el(Lo).catch(()=>({updated:!1})),e=await Pl();return{otaResult:t,apkUpdate:e}}async function Ml(t,e){const n=_t();if(!n||!ot()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if((t==="Honours"||t==="Socials")&&(await n.collection(t).limit(1).get()).empty){const a=t==="Honours"?en:nn,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(e)){const{_docId:o,...l}=s;i.set(n.collection(t).doc(o),Bt({...l,updatedAt:vt()}),{merge:!0})}}),await i.commit(),await yt();return}await n.collection(t).doc(String(e)).delete(),await yt()}catch(r){throw qt(r)}}async function Al(t){const e=_t();if(!e||!ot()||!t)throw new Error("ADMIN_REQUIRED");const n=jt.some(r=>r.id===t);try{n?await e.collection("TeamPlayers").doc(t).set({id:t,active:!1,updatedAt:vt()},{merge:!0}):await e.collection("TeamPlayers").doc(t).delete(),await yt()}catch(r){throw qt(r)}}async function Rl(t,e,n){const r=_t();if(!r||!ot()||!e)throw new Error("ADMIN_REQUIRED");if(!String(e).startsWith("loc_"))try{if(n){const a=await r.collection(t).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==e&&i.set(s.ref,{pinned:!1,updatedAt:vt()},{merge:!0})}),await i.commit()}}await r.collection(t).doc(e).set({pinned:!!n,updatedAt:vt()},{merge:!0}),await yt()}catch(a){throw qt(a)}}function ne(t,e=960,n=.74){return new Promise((r,a)=>{if(!t)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,e/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(t)})}let qe=[];function I(t){const e=document.getElementById("rdmToast");e&&(e.textContent=String(t||""),e.classList.add("show"),clearTimeout(e._timer),e._timer=setTimeout(()=>e.classList.remove("show"),2200))}function vr(){return qe.length>0}function Yi(){const t=qe.pop();return t&&t.isConnected?(t.remove(),!0):!1}function de(t){return qe.push(t),()=>{qe=qe.filter(e=>e!==t),t.isConnected&&t.remove()}}function Xi(t){return(t==null?void 0:t.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((t==null?void 0:t.message)||""))}function _e({title:t,message:e,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${h(t)}</h3>
      </div>
      <p class="confirmMessage">${h(e)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${h(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=de(s);s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(d){if(Xi(d)&&typeof i=="function"){o(),i(d);return}c.disabled=!1,I((d==null?void 0:d.message)||"Action failed")}}}function ke({title:t,subtitle:e="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",p=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${d}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const m=(c.options||[]).map(u=>{const b=typeof u=="object"?u.value:u,S=typeof u=="object"?u.label:u,g=String(b)===String(c.value??"")?"selected":"";return`<option value="${h(b)}" ${g}>${h(S)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <select name="${h(c.name)}">${m}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${h(c.name)}" ${c.checked?"checked":""}>
          <span>${h(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <input type="file" name="${h(c.name)}" accept="image/*" ${d}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${h(c.label)}</span>
        <input type="${h(c.type||"text")}" name="${h(c.name)}" value="${p}" placeholder="${h(c.placeholder||"")}" ${d}>
      </label>
    `}).join("");s.innerHTML=`
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(t)}</h3>
          ${e?`<p class="sheetSub">${h(e)}</p>`:""}
        </div>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${h(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=de(s);s.querySelector("[data-cancel]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,p=d.querySelector('[type="submit"]');p.disabled=!0;try{const m={};n.forEach(u=>{var S;const b=d.elements[u.name];b&&(u.type==="checkbox"?m[u.name]=b.checked:u.type==="file"?m[u.name]=((S=b.files)==null?void 0:S[0])||null:u.type==="textarea"?m[u.name]=String(b.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):m[u.name]=String(b.value??"").trim())}),await a(m),l()}catch(m){if(Xi(m)&&typeof i=="function"){l(),i(m);return}p.disabled=!1,I((m==null?void 0:m.message)||"Save failed")}}}function er({currentTheme:t,onSelectTheme:e}){const n=document.createElement("div");n.className="sheetOverlay show";const r=[{id:"crimson",name:"RDM Crimson",desc:"Official Mineral Chalk & RDM Crimson",swatches:["#F6F5F0","#FFFFFF","#C81E25"]},{id:"floodlight",name:"Floodlight Carbon",desc:"Stadium Night Carbon & Championship Gold",swatches:["#070A0F","#0F141D","#DC2626"]},{id:"royal",name:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"emerald",name:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]}];n.innerHTML=`
    <div class="sheetCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>App Appearance</h3>
          <p class="sheetSub">Tap a palette to apply immediately</p>
        </div>
      </div>
      <div class="themeChoiceList">
        ${r.map(i=>`
          <button type="button" class="themeChoiceRow ${t===i.id?"active":""}" data-pick-theme="${i.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${i.swatches.map(s=>`<span style="background:${s}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${h(i.name)}</strong>
              <span>${h(i.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${t===i.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const a=de(n);n.addEventListener("click",i=>{i.target===n&&a()}),n.querySelectorAll("[data-pick-theme]").forEach(i=>{i.addEventListener("click",()=>{e(i.dataset.pickTheme),a()})})}function wr(t,e=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${h(e||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${h(t)}" alt="${h(e||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=de(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function El({onSaveDataUrl:t}){const e=document.createElement("input");e.type="file",e.accept="image/*",e.onchange=()=>{var a;const n=(a=e.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=de(s),l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},m=()=>{d.clearRect(0,0,300,300);const b=Math.max(300/i.width,300/i.height)*p.scale,S=i.width*b,g=i.height*b,y=(300-S)/2+p.x,$=(300-g)/2+p.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(i,y,$,S,g),d.restore()};m(),c.oninput=u=>{p.scale=Number(u.target.value)||1,m()},l.onpointerdown=u=>{p.drag=!0,p.lx=u.clientX,p.ly=u.clientY,l.setPointerCapture(u.pointerId)},l.onpointermove=u=>{p.drag&&(p.x+=u.clientX-p.lx,p.y+=u.clientY-p.ly,p.lx=u.clientX,p.ly=u.clientY,m())},l.onpointerup=()=>{p.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",u=>{u.target===s&&o()}),s.querySelector("[data-save]").onclick=async u=>{const b=u.currentTarget;b.disabled=!0;try{const S=document.createElement("canvas");S.width=320,S.height=320,S.getContext("2d").drawImage(l,0,0,320,320);const g=S.toDataURL("image/jpeg",.72);await t(g),o()}catch(S){b.disabled=!1,I((S==null?void 0:S.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},e.click()}async function Ji({player:t,brandLogo:e}){var S,g;const a=document.createElement("canvas");a.width=1080,a.height=1350;const i=a.getContext("2d"),s=y=>new Promise(($,w)=>{const M=new Image;M.crossOrigin="anonymous",M.onload=()=>$(M),M.onerror=w,M.src=y}),o=(y,$,w,M,P,C,O)=>{i.beginPath(),i.moveTo(y+P,$),i.arcTo(y+w,$,y+w,$+M,P),i.arcTo(y+w,$+M,y,$+M,P),i.arcTo(y,$+M,y,$,P),i.arcTo(y,$,y+w,$,P),i.closePath(),C&&(i.fillStyle=C,i.fill()),O&&(i.strokeStyle=O,i.lineWidth=2,i.stroke())},l=i.createLinearGradient(0,0,1080,1350);l.addColorStop(0,"#F6F5F0"),l.addColorStop(1,"#EBE9E1"),i.fillStyle=l,i.fillRect(0,0,1080,1350),o(40,40,1e3,1270,28,"#FFFFFF","#DFDDD3"),o(80,80,920,8,4,"#C81E25",null);let c=null;try{c=await s(e||W.logoPath)}catch{}c&&(i.save(),i.beginPath(),i.arc(121,157,37,0,Math.PI*2),i.fillStyle="#9E9E9E",i.fill(),i.clip(),i.drawImage(c,84,120,74,74),i.restore(),i.strokeStyle="#DFDDD3",i.lineWidth=2,i.beginPath(),i.arc(121,157,37,0,Math.PI*2),i.stroke()),i.textAlign="left",i.fillStyle="#0B0F17",i.font='800 32px "Bricolage Grotesque", "Manrope", sans-serif',i.fillText("Rehan Dominators Mahuawan",176,156),i.fillStyle="#5C6575",i.font='600 18px "Manrope", sans-serif',i.fillText("Mahuawan · Gopalganj · Bihar",176,186);let d=null;try{d=await s(Wr(t.image,e))}catch{d=c}if(d){i.save(),i.beginPath(),i.arc(1080/2,370,140,0,Math.PI*2),i.clip();const y=Math.max(280/d.width,280/d.height);i.drawImage(d,1080/2-d.width*y/2,370-d.height*y/2,d.width*y,d.height*y),i.restore(),i.strokeStyle="#C81E25",i.lineWidth=8,i.beginPath(),i.arc(1080/2,370,146,0,Math.PI*2),i.stroke()}i.textAlign="center",i.fillStyle="#0B0F17",i.font='800 52px "Bricolage Grotesque", "Manrope", sans-serif',i.fillText(k(t.name),1080/2,580),o(120,620,840,124,18,"#F6F5F0","#DFDDD3"),i.fillStyle="#B91C1C",i.font='700 16px "Manrope", sans-serif',i.fillText("PLAYER CODE",330,662),i.fillText("JERSEY NUMBER",750,662),i.fillStyle="#0B0F17",i.font='700 30px "JetBrains Mono", monospace',i.fillText(Mt[t.id]||t.id,330,708),i.fillText(t.jersey?`#${t.jersey}`:"—",750,708),o(120,774,840,140,18,"#EBE9E1","#DFDDD3"),i.fillStyle="#B91C1C",i.font='700 24px "Manrope", sans-serif',i.fillText(k(t.role||""),1080/2,828),i.fillStyle="#343C4A",i.font='600 20px "Manrope", sans-serif',i.fillText(k(t.detail||"").slice(0,66),1080/2,872),i.fillStyle="#B45309",i.font='700 18px "Manrope", sans-serif',i.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",1080/2,1234),i.fillStyle="#576780",i.font='600 15px "JetBrains Mono", monospace',i.fillText("RDM OFFICIAL · PLAYER IDENTITY CARD",1080/2,1266);const p=`${t.id}-${String(t.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`,m=await new Promise(y=>a.toBlob(y,"image/png"));if(m&&typeof navigator<"u"&&typeof navigator.share=="function"&&typeof File=="function")try{const y=new File([m],p,{type:"image/png"});if(typeof navigator.canShare=="function"?navigator.canShare({files:[y]}):!0){await navigator.share({files:[y],title:`${k(t.name)} · RDM Player Card`,text:`${k(t.name)} (${Mt[t.id]||t.id}) — Rehan Dominators Mahuawan`}),I("Player card ready to save or share");return}}catch(y){if(y&&y.name==="AbortError")return}const u=a.toDataURL("image/png");if(!!!((g=(S=window.Capacitor)==null?void 0:S.isNativePlatform)!=null&&g.call(S))){const y=document.createElement("a");y.href=u,y.download=p,document.body.appendChild(y),y.click(),y.remove(),I("Player card downloaded");return}wr(u,`${k(t.name)} · RDM Player Card`),I("Player card generated")}function Cl({currentVersion:t,currentCode:e=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let m=!!(s&&o);const u=s?m?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,b=Number(e)>0?` (Code ${Number(e)})`:"",S=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${s?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${h(t)}${h(b)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${h(n)}${h(S)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${h(a||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${m?"":"display:none;"}">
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
      <div class="sheetActions"${i?' style="grid-template-columns:1fr;"':""}>
        ${i?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${u}</button>
      </div>
    </div>
  `,document.body.appendChild(p);const y=de(p),$=p.querySelector("#rdmUpdatePermBox"),w=p.querySelector("#rdmUpdateProgressWrap"),M=p.querySelector("#rdmUpdateStatusText"),P=p.querySelector("#rdmUpdatePercentText"),C=p.querySelector("#rdmUpdateProgressFill"),O=p.querySelector("#rdmUpdateErrorBox"),R=p.querySelector("[data-download]"),E=p.querySelector("[data-later]");let N=()=>{};const q=()=>{N(),y()};typeof d=="function"&&(N=d(({percent:x=0,downloadedBytes:j=0,totalBytes:X=0})=>{w.style.display="block",O.style.display="none";const A=Math.max(0,Math.min(100,Number(x)||0));C.style.width=`${A}%`,P.textContent=`${A}%`;const B=(j/(1024*1024)).toFixed(1);if(X>0){const T=(X/1048576).toFixed(1);M.textContent=A>=100?"Verifying & opening Android updater...":`Downloading ${B} / ${T} MB...`}else M.textContent=`Downloading ${B} MB...`})),E&&(E.onclick=()=>{g(),q()}),i||p.addEventListener("click",x=>{x.target===p&&(g(),q())}),R.onclick=async()=>{if(O.style.display="none",s&&m){m=!1,$.style.display="none",R.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||q();return}R.disabled=!0,R.textContent="Downloading Update...",w.style.display="block",M.textContent="Starting secure download...";try{const x=await(l==null?void 0:l());if(x&&x.needsPermission){m=!0,$.style.display="flex",w.style.display="none",R.disabled=!1,R.textContent="Allow App Updates Setting";return}M.textContent="Installer ready. Confirm Update on Android prompt.",P.textContent="100%",C.style.width="100%",R.disabled=!1,R.textContent=`Install Update v${n}`,i||setTimeout(()=>q(),900)}catch(x){R.disabled=!1,R.textContent=`Retry Update (v${n})`,O.textContent=(x==null?void 0:x.message)||"Unable to download update. Please check your connection and try again.",O.style.display="block"}}}function Zr({title:t,subtitle:e="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(t)}</h3>
          ${e?`<p class="sheetSub">${h(e)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close">×</button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(i);const s=de(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function We(t,e){return t==null||e==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Qi(t,e){return t==null||e==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function ta(t){let e,n,r;t.length!==2?(e=We,n=(o,l)=>We(t(o),l),r=(o,l)=>t(o)-l):(e=t===We||t===Qi?t:Tl,n=t,r=t);function a(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<0?c=p+1:d=p}while(c<d)}return c}function i(o,l,c=0,d=o.length){if(c<d){if(e(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<=0?c=p+1:d=p}while(c<d)}return c}function s(o,l,c=0,d=o.length){const p=a(o,l,c,d-1);return p>c&&r(o[p-1],l)>-r(o[p],l)?p-1:p}return{left:a,center:s,right:i}}function Tl(){return 0}function Nl(t){return t===null?NaN:+t}const Ll=ta(We),Sr=Ll.right;ta(Nl).center;class $r extends Map{constructor(e,n=Bl){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),e!=null)for(const[r,a]of e)this.set(r,a)}get(e){return super.get(Ya(this,e))}has(e){return super.has(Ya(this,e))}set(e,n){return super.set(Dl(this,e),n)}delete(e){return super.delete(Il(this,e))}}function Ya({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):n}function Dl({_intern:t,_key:e},n){const r=e(n);return t.has(r)?t.get(r):(t.set(r,n),n)}function Il({_intern:t,_key:e},n){const r=e(n);return t.has(r)&&(n=t.get(r),t.delete(r)),n}function Bl(t){return t!==null&&typeof t=="object"?t.valueOf():t}const Ol=Math.sqrt(50),Ul=Math.sqrt(10),Fl=Math.sqrt(2);function kn(t,e,n){const r=(e-t)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=Ol?10:i>=Ul?5:i>=Fl?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(t*c),l=Math.round(e*c),o/c<t&&++o,l/c>e&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(t/c),l=Math.round(e/c),o*c<t&&++o,l*c>e&&--l),l<o&&.5<=n&&n<2?kn(t,e,n*2):[o,l,c]}function Zi(t,e,n){if(e=+e,t=+t,n=+n,!(n>0))return[];if(t===e)return[t];const r=e<t,[a,i,s]=r?kn(e,t,n):kn(t,e,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function xn(t,e,n){return e=+e,t=+t,n=+n,kn(t,e,n)[2]}function ts(t,e,n){e=+e,t=+t,n=+n;const r=e<t,a=r?xn(e,t,n):xn(t,e,n);return(r?-1:1)*(a<0?1/-a:a)}function es(t,e,n){t=+t,e=+e,n=(a=arguments.length)<2?(e=t,t=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((e-t)/n))|0,i=new Array(a);++r<a;)i[r]=t+r*n;return i}function ql(t){return t}var Wl=4,Xa=1e-6;function Hl(t){return"translate(0,"+t+")"}function Vl(t){return e=>+t(e)}function jl(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),n=>+t(n)+e}function Gl(){return!this.__axis}function zl(t,e){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",p=Hl;function m(u){var b=r??(e.ticks?e.ticks.apply(e,n):e.domain()),S=a??(e.tickFormat?e.tickFormat.apply(e,n):ql),g=Math.max(i,0)+o,y=e.range(),$=+y[0]+l,w=+y[y.length-1]+l,M=(e.bandwidth?jl:Vl)(e.copy(),l),P=u.selection?u.selection():u,C=P.selectAll(".domain").data([null]),O=P.selectAll(".tick").data(b,e).order(),R=O.exit(),E=O.enter().append("g").attr("class","tick"),N=O.select("line"),q=O.select("text");C=C.merge(C.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),O=O.merge(E),N=N.merge(E.append("line").attr("stroke","currentColor").attr(d+"2",c*i)),q=q.merge(E.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),u!==P&&(C=C.transition(u),O=O.transition(u),N=N.transition(u),q=q.transition(u),R=R.transition(u).attr("opacity",Xa).attr("transform",function(x){return isFinite(x=M(x))?p(x+l):this.getAttribute("transform")}),E.attr("opacity",Xa).attr("transform",function(x){var j=this.parentNode.__axis;return p((j&&isFinite(j=j(x))?j:M(x))+l)})),R.remove(),C.attr("d",s?"M"+c*s+","+$+"H"+l+"V"+w+"H"+c*s:"M"+l+","+$+"V"+w),O.attr("opacity",1).attr("transform",function(x){return p(M(x)+l)}),N.attr(d+"2",c*i),q.attr(d,c*g).text(S),P.filter(Gl).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),P.each(function(){this.__axis=M})}return m.scale=function(u){return arguments.length?(e=u,m):e},m.ticks=function(){return n=Array.from(arguments),m},m.tickArguments=function(u){return arguments.length?(n=u==null?[]:Array.from(u),m):n.slice()},m.tickValues=function(u){return arguments.length?(r=u==null?null:Array.from(u),m):r&&r.slice()},m.tickFormat=function(u){return arguments.length?(a=u,m):a},m.tickSize=function(u){return arguments.length?(i=s=+u,m):i},m.tickSizeInner=function(u){return arguments.length?(i=+u,m):i},m.tickSizeOuter=function(u){return arguments.length?(s=+u,m):s},m.tickPadding=function(u){return arguments.length?(o=+u,m):o},m.offset=function(u){return arguments.length?(l=+u,m):l},m}function ns(t){return zl(Wl,t)}var Kl={value:()=>{}};function ea(){for(var t=0,e=arguments.length,n={},r;t<e;++t){if(!(r=arguments[t]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new vn(n)}function vn(t){this._=t}function Yl(t,e){return t.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!e.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}vn.prototype=ea.prototype={constructor:vn,on:function(t,e){var n=this._,r=Yl(t+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(t=r[i]).type)&&(a=Xl(n[a],t.name)))return a;return}if(e!=null&&typeof e!="function")throw new Error("invalid callback: "+e);for(;++i<s;)if(a=(t=r[i]).type)n[a]=Ja(n[a],t.name,e);else if(e==null)for(a in n)n[a]=Ja(n[a],t.name,null);return this},copy:function(){var t={},e=this._;for(var n in e)t[n]=e[n].slice();return new vn(t)},call:function(t,e){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(i=this._[t],r=0,a=i.length;r<a;++r)i[r].value.apply(e,n)},apply:function(t,e,n){if(!this._.hasOwnProperty(t))throw new Error("unknown type: "+t);for(var r=this._[t],a=0,i=r.length;a<i;++a)r[a].value.apply(e,n)}};function Xl(t,e){for(var n=0,r=t.length,a;n<r;++n)if((a=t[n]).name===e)return a.value}function Ja(t,e,n){for(var r=0,a=t.length;r<a;++r)if(t[r].name===e){t[r]=Kl,t=t.slice(0,r).concat(t.slice(r+1));break}return n!=null&&t.push({name:e,value:n}),t}var _r="http://www.w3.org/1999/xhtml",kr={svg:"http://www.w3.org/2000/svg",xhtml:_r,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function an(t){var e=t+="",n=e.indexOf(":");return n>=0&&(e=t.slice(0,n))!=="xmlns"&&(t=t.slice(n+1)),kr.hasOwnProperty(e)?{space:kr[e],local:t}:t}function Jl(t){return function(){var e=this.ownerDocument,n=this.namespaceURI;return n===_r&&e.documentElement.namespaceURI===_r?e.createElement(t):e.createElementNS(n,t)}}function Ql(t){return function(){return this.ownerDocument.createElementNS(t.space,t.local)}}function na(t){var e=an(t);return(e.local?Ql:Jl)(e)}function Zl(){}function Vn(t){return t==null?Zl:function(){return this.querySelector(t)}}function tc(t){typeof t!="function"&&(t=Vn(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=t.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new wt(r,this._parents)}function ec(t){return t==null?[]:Array.isArray(t)?t:Array.from(t)}function nc(){return[]}function ra(t){return t==null?nc:function(){return this.querySelectorAll(t)}}function rc(t){return function(){return ec(t.apply(this,arguments))}}function ac(t){typeof t=="function"?t=rc(t):t=ra(t);for(var e=this._groups,n=e.length,r=[],a=[],i=0;i<n;++i)for(var s=e[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(t.call(l,l.__data__,c,s)),a.push(l));return new wt(r,a)}function aa(t){return function(){return this.matches(t)}}function rs(t){return function(e){return e.matches(t)}}var ic=Array.prototype.find;function sc(t){return function(){return ic.call(this.children,t)}}function oc(){return this.firstElementChild}function lc(t){return this.select(t==null?oc:sc(typeof t=="function"?t:rs(t)))}var cc=Array.prototype.filter;function dc(){return Array.from(this.children)}function uc(t){return function(){return cc.call(this.children,t)}}function pc(t){return this.selectAll(t==null?dc:uc(typeof t=="function"?t:rs(t)))}function hc(t){typeof t!="function"&&(t=aa(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new wt(r,this._parents)}function as(t){return new Array(t.length)}function mc(){return new wt(this._enter||this._groups.map(as),this._parents)}function Pn(t,e){this.ownerDocument=t.ownerDocument,this.namespaceURI=t.namespaceURI,this._next=null,this._parent=t,this.__data__=e}Pn.prototype={constructor:Pn,appendChild:function(t){return this._parent.insertBefore(t,this._next)},insertBefore:function(t,e){return this._parent.insertBefore(t,e)},querySelector:function(t){return this._parent.querySelector(t)},querySelectorAll:function(t){return this._parent.querySelectorAll(t)}};function fc(t){return function(){return t}}function bc(t,e,n,r,a,i){for(var s=0,o,l=e.length,c=i.length;s<c;++s)(o=e[s])?(o.__data__=i[s],r[s]=o):n[s]=new Pn(t,i[s]);for(;s<l;++s)(o=e[s])&&(a[s]=o)}function yc(t,e,n,r,a,i,s){var o,l,c=new Map,d=e.length,p=i.length,m=new Array(d),u;for(o=0;o<d;++o)(l=e[o])&&(m[o]=u=s.call(l,l.__data__,o,e)+"",c.has(u)?a[o]=l:c.set(u,l));for(o=0;o<p;++o)u=s.call(t,i[o],o,i)+"",(l=c.get(u))?(r[o]=l,l.__data__=i[o],c.delete(u)):n[o]=new Pn(t,i[o]);for(o=0;o<d;++o)(l=e[o])&&c.get(m[o])===l&&(a[o]=l)}function gc(t){return t.__data__}function vc(t,e){if(!arguments.length)return Array.from(this,gc);var n=e?yc:bc,r=this._parents,a=this._groups;typeof t!="function"&&(t=fc(t));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],p=a[c],m=p.length,u=wc(t.call(d,d&&d.__data__,c,r)),b=u.length,S=o[c]=new Array(b),g=s[c]=new Array(b),y=l[c]=new Array(m);n(d,p,S,g,y,u,e);for(var $=0,w=0,M,P;$<b;++$)if(M=S[$]){for($>=w&&(w=$+1);!(P=g[w])&&++w<b;);M._next=P||null}}return s=new wt(s,r),s._enter=o,s._exit=l,s}function wc(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function Sc(){return new wt(this._exit||this._groups.map(as),this._parents)}function $c(t,e,n){var r=this.enter(),a=this,i=this.exit();return typeof t=="function"?(r=t(r),r&&(r=r.selection())):r=r.append(t+""),e!=null&&(a=e(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function _c(t){for(var e=t.selection?t.selection():t,n=this._groups,r=e._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],d=r[l],p=c.length,m=o[l]=new Array(p),u,b=0;b<p;++b)(u=c[b]||d[b])&&(m[b]=u);for(;l<a;++l)o[l]=n[l];return new wt(o,this._parents)}function kc(){for(var t=this._groups,e=-1,n=t.length;++e<n;)for(var r=t[e],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function xc(t){t||(t=Pc);function e(p,m){return p&&m?t(p.__data__,m.__data__):!p-!m}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(e)}return new wt(a,this._parents).order()}function Pc(t,e){return t<e?-1:t>e?1:t>=e?0:NaN}function Mc(){var t=arguments[0];return arguments[0]=this,t.apply(null,arguments),this}function Ac(){return Array.from(this)}function Rc(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function Ec(){let t=0;for(const e of this)++t;return t}function Cc(){return!this.node()}function Tc(t){for(var e=this._groups,n=0,r=e.length;n<r;++n)for(var a=e[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&t.call(o,o.__data__,i,a);return this}function Nc(t){return function(){this.removeAttribute(t)}}function Lc(t){return function(){this.removeAttributeNS(t.space,t.local)}}function Dc(t,e){return function(){this.setAttribute(t,e)}}function Ic(t,e){return function(){this.setAttributeNS(t.space,t.local,e)}}function Bc(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttribute(t):this.setAttribute(t,n)}}function Oc(t,e){return function(){var n=e.apply(this,arguments);n==null?this.removeAttributeNS(t.space,t.local):this.setAttributeNS(t.space,t.local,n)}}function Uc(t,e){var n=an(t);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((e==null?n.local?Lc:Nc:typeof e=="function"?n.local?Oc:Bc:n.local?Ic:Dc)(n,e))}function ia(t){return t.ownerDocument&&t.ownerDocument.defaultView||t.document&&t||t.defaultView}function Fc(t){return function(){this.style.removeProperty(t)}}function qc(t,e,n){return function(){this.style.setProperty(t,e,n)}}function Wc(t,e,n){return function(){var r=e.apply(this,arguments);r==null?this.style.removeProperty(t):this.style.setProperty(t,r,n)}}function Hc(t,e,n){return arguments.length>1?this.each((e==null?Fc:typeof e=="function"?Wc:qc)(t,e,n??"")):se(this.node(),t)}function se(t,e){return t.style.getPropertyValue(e)||ia(t).getComputedStyle(t,null).getPropertyValue(e)}function Vc(t){return function(){delete this[t]}}function jc(t,e){return function(){this[t]=e}}function Gc(t,e){return function(){var n=e.apply(this,arguments);n==null?delete this[t]:this[t]=n}}function zc(t,e){return arguments.length>1?this.each((e==null?Vc:typeof e=="function"?Gc:jc)(t,e)):this.node()[t]}function is(t){return t.trim().split(/^|\s+/)}function sa(t){return t.classList||new ss(t)}function ss(t){this._node=t,this._names=is(t.getAttribute("class")||"")}ss.prototype={add:function(t){var e=this._names.indexOf(t);e<0&&(this._names.push(t),this._node.setAttribute("class",this._names.join(" ")))},remove:function(t){var e=this._names.indexOf(t);e>=0&&(this._names.splice(e,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(t){return this._names.indexOf(t)>=0}};function os(t,e){for(var n=sa(t),r=-1,a=e.length;++r<a;)n.add(e[r])}function ls(t,e){for(var n=sa(t),r=-1,a=e.length;++r<a;)n.remove(e[r])}function Kc(t){return function(){os(this,t)}}function Yc(t){return function(){ls(this,t)}}function Xc(t,e){return function(){(e.apply(this,arguments)?os:ls)(this,t)}}function Jc(t,e){var n=is(t+"");if(arguments.length<2){for(var r=sa(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof e=="function"?Xc:e?Kc:Yc)(n,e))}function Qc(){this.textContent=""}function Zc(t){return function(){this.textContent=t}}function td(t){return function(){var e=t.apply(this,arguments);this.textContent=e??""}}function ed(t){return arguments.length?this.each(t==null?Qc:(typeof t=="function"?td:Zc)(t)):this.node().textContent}function nd(){this.innerHTML=""}function rd(t){return function(){this.innerHTML=t}}function ad(t){return function(){var e=t.apply(this,arguments);this.innerHTML=e??""}}function id(t){return arguments.length?this.each(t==null?nd:(typeof t=="function"?ad:rd)(t)):this.node().innerHTML}function sd(){this.nextSibling&&this.parentNode.appendChild(this)}function od(){return this.each(sd)}function ld(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function cd(){return this.each(ld)}function dd(t){var e=typeof t=="function"?t:na(t);return this.select(function(){return this.appendChild(e.apply(this,arguments))})}function ud(){return null}function pd(t,e){var n=typeof t=="function"?t:na(t),r=e==null?ud:typeof e=="function"?e:Vn(e);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function hd(){var t=this.parentNode;t&&t.removeChild(this)}function md(){return this.each(hd)}function fd(){var t=this.cloneNode(!1),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function bd(){var t=this.cloneNode(!0),e=this.parentNode;return e?e.insertBefore(t,this.nextSibling):t}function yd(t){return this.select(t?bd:fd)}function gd(t){return arguments.length?this.property("__data__",t):this.node().__data__}function vd(t){return function(e){t.call(this,e,this.__data__)}}function wd(t){return t.trim().split(/^|\s+/).map(function(e){var n="",r=e.indexOf(".");return r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),{type:e,name:n}})}function Sd(t){return function(){var e=this.__on;if(e){for(var n=0,r=-1,a=e.length,i;n<a;++n)i=e[n],(!t.type||i.type===t.type)&&i.name===t.name?this.removeEventListener(i.type,i.listener,i.options):e[++r]=i;++r?e.length=r:delete this.__on}}}function $d(t,e,n){return function(){var r=this.__on,a,i=vd(e);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===t.type&&a.name===t.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=e;return}}this.addEventListener(t.type,i,n),a={type:t.type,name:t.name,value:e,listener:i,options:n},r?r.push(a):this.__on=[a]}}function _d(t,e,n){var r=wd(t+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(a=0,d=o[l];a<i;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(o=e?$d:Sd,a=0;a<i;++a)this.each(o(r[a],e,n));return this}function cs(t,e,n){var r=ia(t),a=r.CustomEvent;typeof a=="function"?a=new a(e,n):(a=r.document.createEvent("Event"),n?(a.initEvent(e,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(e,!1,!1)),t.dispatchEvent(a)}function kd(t,e){return function(){return cs(this,t,e)}}function xd(t,e){return function(){return cs(this,t,e.apply(this,arguments))}}function Pd(t,e){return this.each((typeof e=="function"?xd:kd)(t,e))}function*Md(){for(var t=this._groups,e=0,n=t.length;e<n;++e)for(var r=t[e],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var ds=[null];function wt(t,e){this._groups=t,this._parents=e}function Ce(){return new wt([[document.documentElement]],ds)}function Ad(){return this}wt.prototype=Ce.prototype={constructor:wt,select:tc,selectAll:ac,selectChild:lc,selectChildren:pc,filter:hc,data:vc,enter:mc,exit:Sc,join:$c,merge:_c,selection:Ad,order:kc,sort:xc,call:Mc,nodes:Ac,node:Rc,size:Ec,empty:Cc,each:Tc,attr:Uc,style:Hc,property:zc,classed:Jc,text:ed,html:id,raise:od,lower:cd,append:dd,insert:pd,remove:md,clone:yd,datum:gd,on:_d,dispatch:Pd,[Symbol.iterator]:Md};function us(t){return typeof t=="string"?new wt([[document.querySelector(t)]],[document.documentElement]):new wt([[t]],ds)}var Rd=0;function Qa(){this._="@"+(++Rd).toString(36)}Qa.prototype={constructor:Qa,get:function(t){for(var e=this._;!(e in t);)if(!(t=t.parentNode))return;return t[e]},set:function(t,e){return t[this._]=e},remove:function(t){return this._ in t&&delete t[this._]},toString:function(){return this._}};function Te(t,e,n){t.prototype=e.prototype=n,n.constructor=t}function sn(t,e){var n=Object.create(t.prototype);for(var r in e)n[r]=e[r];return n}function Jt(){}var oe=.7,xe=1/oe,ye="\\s*([+-]?\\d+)\\s*",ze="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Ct="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",Ed=/^#([0-9a-f]{3,8})$/,Cd=new RegExp(`^rgb\\(${ye},${ye},${ye}\\)$`),Td=new RegExp(`^rgb\\(${Ct},${Ct},${Ct}\\)$`),Nd=new RegExp(`^rgba\\(${ye},${ye},${ye},${ze}\\)$`),Ld=new RegExp(`^rgba\\(${Ct},${Ct},${Ct},${ze}\\)$`),Dd=new RegExp(`^hsl\\(${ze},${Ct},${Ct}\\)$`),Id=new RegExp(`^hsla\\(${ze},${Ct},${Ct},${ze}\\)$`),Za={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Te(Jt,Kt,{copy(t){return Object.assign(new this.constructor,this,t)},displayable(){return this.rgb().displayable()},hex:ti,formatHex:ti,formatHex8:Bd,formatHsl:Od,formatRgb:ei,toString:ei});function ti(){return this.rgb().formatHex()}function Bd(){return this.rgb().formatHex8()}function Od(){return ps(this).formatHsl()}function ei(){return this.rgb().formatRgb()}function Kt(t){var e,n;return t=(t+"").trim().toLowerCase(),(e=Ed.exec(t))?(n=e[1].length,e=parseInt(e[1],16),n===6?ni(e):n===3?new pt(e>>8&15|e>>4&240,e>>4&15|e&240,(e&15)<<4|e&15,1):n===8?mn(e>>24&255,e>>16&255,e>>8&255,(e&255)/255):n===4?mn(e>>12&15|e>>8&240,e>>8&15|e>>4&240,e>>4&15|e&240,((e&15)<<4|e&15)/255):null):(e=Cd.exec(t))?new pt(e[1],e[2],e[3],1):(e=Td.exec(t))?new pt(e[1]*255/100,e[2]*255/100,e[3]*255/100,1):(e=Nd.exec(t))?mn(e[1],e[2],e[3],e[4]):(e=Ld.exec(t))?mn(e[1]*255/100,e[2]*255/100,e[3]*255/100,e[4]):(e=Dd.exec(t))?ii(e[1],e[2]/100,e[3]/100,1):(e=Id.exec(t))?ii(e[1],e[2]/100,e[3]/100,e[4]):Za.hasOwnProperty(t)?ni(Za[t]):t==="transparent"?new pt(NaN,NaN,NaN,0):null}function ni(t){return new pt(t>>16&255,t>>8&255,t&255,1)}function mn(t,e,n,r){return r<=0&&(t=e=n=NaN),new pt(t,e,n,r)}function oa(t){return t instanceof Jt||(t=Kt(t)),t?(t=t.rgb(),new pt(t.r,t.g,t.b,t.opacity)):new pt}function Mn(t,e,n,r){return arguments.length===1?oa(t):new pt(t,e,n,r??1)}function pt(t,e,n,r){this.r=+t,this.g=+e,this.b=+n,this.opacity=+r}Te(pt,Mn,sn(Jt,{brighter(t){return t=t==null?xe:Math.pow(xe,t),new pt(this.r*t,this.g*t,this.b*t,this.opacity)},darker(t){return t=t==null?oe:Math.pow(oe,t),new pt(this.r*t,this.g*t,this.b*t,this.opacity)},rgb(){return this},clamp(){return new pt(ae(this.r),ae(this.g),ae(this.b),An(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:ri,formatHex:ri,formatHex8:Ud,formatRgb:ai,toString:ai}));function ri(){return`#${re(this.r)}${re(this.g)}${re(this.b)}`}function Ud(){return`#${re(this.r)}${re(this.g)}${re(this.b)}${re((isNaN(this.opacity)?1:this.opacity)*255)}`}function ai(){const t=An(this.opacity);return`${t===1?"rgb(":"rgba("}${ae(this.r)}, ${ae(this.g)}, ${ae(this.b)}${t===1?")":`, ${t})`}`}function An(t){return isNaN(t)?1:Math.max(0,Math.min(1,t))}function ae(t){return Math.max(0,Math.min(255,Math.round(t)||0))}function re(t){return t=ae(t),(t<16?"0":"")+t.toString(16)}function ii(t,e,n,r){return r<=0?t=e=n=NaN:n<=0||n>=1?t=e=NaN:e<=0&&(t=NaN),new xt(t,e,n,r)}function ps(t){if(t instanceof xt)return new xt(t.h,t.s,t.l,t.opacity);if(t instanceof Jt||(t=Kt(t)),!t)return new xt;if(t instanceof xt)return t;t=t.rgb();var e=t.r/255,n=t.g/255,r=t.b/255,a=Math.min(e,n,r),i=Math.max(e,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(e===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-e)/o+2:s=(e-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new xt(s,o,l,t.opacity)}function hs(t,e,n,r){return arguments.length===1?ps(t):new xt(t,e,n,r??1)}function xt(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Te(xt,hs,sn(Jt,{brighter(t){return t=t==null?xe:Math.pow(xe,t),new xt(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?oe:Math.pow(oe,t),new xt(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=this.h%360+(this.h<0)*360,e=isNaN(t)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*e,a=2*n-r;return new pt(nr(t>=240?t-240:t+120,a,r),nr(t,a,r),nr(t<120?t+240:t-120,a,r),this.opacity)},clamp(){return new xt(si(this.h),fn(this.s),fn(this.l),An(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const t=An(this.opacity);return`${t===1?"hsl(":"hsla("}${si(this.h)}, ${fn(this.s)*100}%, ${fn(this.l)*100}%${t===1?")":`, ${t})`}`}}));function si(t){return t=(t||0)%360,t<0?t+360:t}function fn(t){return Math.max(0,Math.min(1,t||0))}function nr(t,e,n){return(t<60?e+(n-e)*t/60:t<180?n:t<240?e+(n-e)*(240-t)/60:e)*255}const ms=Math.PI/180,fs=180/Math.PI,Rn=18,bs=.96422,ys=1,gs=.82521,vs=4/29,ge=6/29,ws=3*ge*ge,Fd=ge*ge*ge;function Ss(t){if(t instanceof Tt)return new Tt(t.l,t.a,t.b,t.opacity);if(t instanceof It)return ks(t);t instanceof pt||(t=oa(t));var e=sr(t.r),n=sr(t.g),r=sr(t.b),a=rr((.2225045*e+.7168786*n+.0606169*r)/ys),i,s;return e===n&&n===r?i=s=a:(i=rr((.4360747*e+.3850649*n+.1430804*r)/bs),s=rr((.0139322*e+.0971045*n+.7141733*r)/gs)),new Tt(116*a-16,500*(i-a),200*(a-s),t.opacity)}function $s(t,e,n,r){return arguments.length===1?Ss(t):new Tt(t,e,n,r??1)}function Tt(t,e,n,r){this.l=+t,this.a=+e,this.b=+n,this.opacity=+r}Te(Tt,$s,sn(Jt,{brighter(t){return new Tt(this.l+Rn*(t??1),this.a,this.b,this.opacity)},darker(t){return new Tt(this.l-Rn*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,n=isNaN(this.b)?t:t-this.b/200;return e=bs*ar(e),t=ys*ar(t),n=gs*ar(n),new pt(ir(3.1338561*e-1.6168667*t-.4906146*n),ir(-.9787684*e+1.9161415*t+.033454*n),ir(.0719453*e-.2289914*t+1.4052427*n),this.opacity)}}));function rr(t){return t>Fd?Math.pow(t,1/3):t/ws+vs}function ar(t){return t>ge?t*t*t:ws*(t-vs)}function ir(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function sr(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function qd(t){if(t instanceof It)return new It(t.h,t.c,t.l,t.opacity);if(t instanceof Tt||(t=Ss(t)),t.a===0&&t.b===0)return new It(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*fs;return new It(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function _s(t,e,n,r){return arguments.length===1?qd(t):new It(t,e,n,r??1)}function It(t,e,n,r){this.h=+t,this.c=+e,this.l=+n,this.opacity=+r}function ks(t){if(isNaN(t.h))return new Tt(t.l,0,0,t.opacity);var e=t.h*ms;return new Tt(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}Te(It,_s,sn(Jt,{brighter(t){return new It(this.h,this.c,this.l+Rn*(t??1),this.opacity)},darker(t){return new It(this.h,this.c,this.l-Rn*(t??1),this.opacity)},rgb(){return ks(this).rgb()}}));var xs=-.14861,la=1.78277,ca=-.29227,jn=-.90649,Ke=1.97294,oi=Ke*jn,li=Ke*la,ci=la*ca-jn*xs;function Wd(t){if(t instanceof ie)return new ie(t.h,t.s,t.l,t.opacity);t instanceof pt||(t=oa(t));var e=t.r/255,n=t.g/255,r=t.b/255,a=(ci*r+oi*e-li*n)/(ci+oi-li),i=r-a,s=(Ke*(n-a)-ca*i)/jn,o=Math.sqrt(s*s+i*i)/(Ke*a*(1-a)),l=o?Math.atan2(s,i)*fs-120:NaN;return new ie(l<0?l+360:l,o,a,t.opacity)}function En(t,e,n,r){return arguments.length===1?Wd(t):new ie(t,e,n,r??1)}function ie(t,e,n,r){this.h=+t,this.s=+e,this.l=+n,this.opacity=+r}Te(ie,En,sn(Jt,{brighter(t){return t=t==null?xe:Math.pow(xe,t),new ie(this.h,this.s,this.l*t,this.opacity)},darker(t){return t=t==null?oe:Math.pow(oe,t),new ie(this.h,this.s,this.l*t,this.opacity)},rgb(){var t=isNaN(this.h)?0:(this.h+120)*ms,e=+this.l,n=isNaN(this.s)?0:this.s*e*(1-e),r=Math.cos(t),a=Math.sin(t);return new pt(255*(e+n*(xs*r+la*a)),255*(e+n*(ca*r+jn*a)),255*(e+n*(Ke*r)),this.opacity)}}));var Gn=t=>()=>t;function Ps(t,e){return function(n){return t+n*e}}function Hd(t,e,n){return t=Math.pow(t,n),e=Math.pow(e,n)-t,n=1/n,function(r){return Math.pow(t+r*e,n)}}function Vd(t,e){var n=e-t;return n?Ps(t,n>180||n<-180?n-360*Math.round(n/360):n):Gn(isNaN(t)?e:t)}function jd(t){return(t=+t)==1?ve:function(e,n){return n-e?Hd(e,n,t):Gn(isNaN(e)?n:e)}}function ve(t,e){var n=e-t;return n?Ps(t,n):Gn(isNaN(t)?e:t)}var Ye=(function t(e){var n=jd(e);function r(a,i){var s=n((a=Mn(a)).r,(i=Mn(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=ve(a.opacity,i.opacity);return function(d){return a.r=s(d),a.g=o(d),a.b=l(d),a.opacity=c(d),a+""}}return r.gamma=t,r})(1);function Ms(t,e){e||(e=[]);var n=t?Math.min(e.length,t.length):0,r=e.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=t[a]*(1-i)+e[a]*i;return r}}function Gd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function zd(t,e){var n=e?e.length:0,r=t?Math.min(n,t.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=zn(t[s],e[s]);for(;s<n;++s)i[s]=e[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function As(t,e){var n=new Date;return t=+t,e=+e,function(r){return n.setTime(t*(1-r)+e*r),n}}function St(t,e){return t=+t,e=+e,function(n){return t*(1-n)+e*n}}function Rs(t,e){var n={},r={},a;(t===null||typeof t!="object")&&(t={}),(e===null||typeof e!="object")&&(e={});for(a in e)a in t?n[a]=zn(t[a],e[a]):r[a]=e[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var xr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,or=new RegExp(xr.source,"g");function Kd(t){return function(){return t}}function Yd(t){return function(e){return t(e)+""}}function da(t,e){var n=xr.lastIndex=or.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(t=t+"",e=e+"";(r=xr.exec(t))&&(a=or.exec(e));)(i=a.index)>n&&(i=e.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:St(r,a)})),n=or.lastIndex;return n<e.length&&(i=e.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?Yd(l[0].x):Kd(e):(e=l.length,function(c){for(var d=0,p;d<e;++d)o[(p=l[d]).i]=p.x(c);return o.join("")})}function zn(t,e){var n=typeof e,r;return e==null||n==="boolean"?Gn(e):(n==="number"?St:n==="string"?(r=Kt(e))?(e=r,Ye):da:e instanceof Kt?Ye:e instanceof Date?As:Gd(e)?Ms:Array.isArray(e)?zd:typeof e.valueOf!="function"&&typeof e.toString!="function"||isNaN(e)?Rs:St)(t,e)}function Es(t,e){return t=+t,e=+e,function(n){return Math.round(t*(1-n)+e*n)}}var di=180/Math.PI,Pr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Cs(t,e,n,r,a,i){var s,o,l;return(s=Math.sqrt(t*t+e*e))&&(t/=s,e/=s),(l=t*n+e*r)&&(n-=t*l,r-=e*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),t*r<e*n&&(t=-t,e=-e,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(e,t)*di,skewX:Math.atan(l)*di,scaleX:s,scaleY:o}}var bn;function Xd(t){const e=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(t+"");return e.isIdentity?Pr:Cs(e.a,e.b,e.c,e.d,e.e,e.f)}function Jd(t){return t==null||(bn||(bn=document.createElementNS("http://www.w3.org/2000/svg","g")),bn.setAttribute("transform",t),!(t=bn.transform.baseVal.consolidate()))?Pr:(t=t.matrix,Cs(t.a,t.b,t.c,t.d,t.e,t.f))}function Ts(t,e,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,d,p,m,u,b){if(c!==p||d!==m){var S=u.push("translate(",null,e,null,n);b.push({i:S-4,x:St(c,p)},{i:S-2,x:St(d,m)})}else(p||m)&&u.push("translate("+p+e+m+n)}function s(c,d,p,m){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),m.push({i:p.push(a(p)+"rotate(",null,r)-2,x:St(c,d)})):d&&p.push(a(p)+"rotate("+d+r)}function o(c,d,p,m){c!==d?m.push({i:p.push(a(p)+"skewX(",null,r)-2,x:St(c,d)}):d&&p.push(a(p)+"skewX("+d+r)}function l(c,d,p,m,u,b){if(c!==p||d!==m){var S=u.push(a(u)+"scale(",null,",",null,")");b.push({i:S-4,x:St(c,p)},{i:S-2,x:St(d,m)})}else(p!==1||m!==1)&&u.push(a(u)+"scale("+p+","+m+")")}return function(c,d){var p=[],m=[];return c=t(c),d=t(d),i(c.translateX,c.translateY,d.translateX,d.translateY,p,m),s(c.rotate,d.rotate,p,m),o(c.skewX,d.skewX,p,m),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,p,m),c=d=null,function(u){for(var b=-1,S=m.length,g;++b<S;)p[(g=m[b]).i]=g.x(u);return p.join("")}}}var Ns=Ts(Xd,"px, ","px)","deg)"),Ls=Ts(Jd,", ",")",")"),Qd=1e-12;function ui(t){return((t=Math.exp(t))+1/t)/2}function Zd(t){return((t=Math.exp(t))-1/t)/2}function tu(t){return((t=Math.exp(2*t))-1)/(t+1)}(function t(e,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],d=s[0],p=s[1],m=s[2],u=d-o,b=p-l,S=u*u+b*b,g,y;if(S<Qd)y=Math.log(m/c)/e,g=function(O){return[o+O*u,l+O*b,c*Math.exp(e*O*y)]};else{var $=Math.sqrt(S),w=(m*m-c*c+r*S)/(2*c*n*$),M=(m*m-c*c-r*S)/(2*m*n*$),P=Math.log(Math.sqrt(w*w+1)-w),C=Math.log(Math.sqrt(M*M+1)-M);y=(C-P)/e,g=function(O){var R=O*y,E=ui(P),N=c/(n*$)*(E*tu(e*R+P)-Zd(P));return[o+N*u,l+N*b,c*E/ui(e*R+P)]}}return g.duration=Math.abs(y)*1e3*e/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return t(s,o,l)},a})(Math.SQRT2,2,4);function Ds(t){return(function e(n){n=+n;function r(a,i){var s=t((a=En(a)).h,(i=En(i)).h),o=ve(a.s,i.s),l=ve(a.l,i.l),c=ve(a.opacity,i.opacity);return function(d){return a.h=s(d),a.s=o(d),a.l=l(Math.pow(d,n)),a.opacity=c(d),a+""}}return r.gamma=e,r})(1)}Ds(Vd);Ds(ve);var Pe=0,Be=0,Ie=0,Is=1e3,Cn,Oe,Tn=0,le=0,Kn=0,Xe=typeof performance=="object"&&performance.now?performance:Date,Bs=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(t){setTimeout(t,17)};function Yn(){return le||(Bs(eu),le=Xe.now()+Kn)}function eu(){le=0}function Nn(){this._call=this._time=this._next=null}Nn.prototype=ua.prototype={constructor:Nn,restart:function(t,e,n){if(typeof t!="function")throw new TypeError("callback is not a function");n=(n==null?Yn():+n)+(e==null?0:+e),!this._next&&Oe!==this&&(Oe?Oe._next=this:Cn=this,Oe=this),this._call=t,this._time=n,Mr()},stop:function(){this._call&&(this._call=null,this._time=1/0,Mr())}};function ua(t,e,n){var r=new Nn;return r.restart(t,e,n),r}function Os(){Yn(),++Pe;for(var t=Cn,e;t;)(e=le-t._time)>=0&&t._call.call(void 0,e),t=t._next;--Pe}function pi(){le=(Tn=Xe.now())+Kn,Pe=Be=0;try{Os()}finally{Pe=0,ru(),le=0}}function nu(){var t=Xe.now(),e=t-Tn;e>Is&&(Kn-=e,Tn=t)}function ru(){for(var t,e=Cn,n,r=1/0;e;)e._call?(r>e._time&&(r=e._time),t=e,e=e._next):(n=e._next,e._next=null,e=t?t._next=n:Cn=n);Oe=t,Mr(r)}function Mr(t){if(!Pe){Be&&(Be=clearTimeout(Be));var e=t-le;e>24?(t<1/0&&(Be=setTimeout(pi,Math.ceil(t-Xe.now()-Kn)+1)),Ie&&(Ie=clearInterval(Ie))):(Ie||(Tn=Xe.now(),Ie=setInterval(nu,Is)),Pe=1,Bs(pi))}}function Ar(t,e,n){var r=new Nn;return e=e==null?0:+e,r.restart(a=>{r.stop(),t(a+e)},e,n),r}function Rr(t){return((t*=2)<=1?t*t*t:(t-=2)*t*t+2)/2}var pa=3;(function t(e){e=+e;function n(r){return Math.pow(r,e)}return n.exponent=t,n})(pa);(function t(e){e=+e;function n(r){return 1-Math.pow(1-r,e)}return n.exponent=t,n})(pa);(function t(e){e=+e;function n(r){return((r*=2)<=1?Math.pow(r,e):2-Math.pow(2-r,e))/2}return n.exponent=t,n})(pa);function Ln(t){return(Math.pow(2,-10*t)-.0009765625)*1.0009775171065494}var ha=1.70158;(function t(e){e=+e;function n(r){return(r=+r)*r*(e*(r-1)+r)}return n.overshoot=t,n})(ha);(function t(e){e=+e;function n(r){return--r*r*((r+1)*e+r)+1}return n.overshoot=t,n})(ha);(function t(e){e=+e;function n(r){return((r*=2)<1?r*r*((e+1)*r-e):(r-=2)*r*((e+1)*r+e)+2)/2}return n.overshoot=t,n})(ha);var Me=2*Math.PI,ma=1,fa=.3;(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Me);function a(i){return e*Ln(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return t(i,n*Me)},a.period=function(i){return t(e,i)},a})(ma,fa);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Me);function a(i){return 1-e*Ln(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return t(i,n*Me)},a.period=function(i){return t(e,i)},a})(ma,fa);(function t(e,n){var r=Math.asin(1/(e=Math.max(1,e)))*(n/=Me);function a(i){return((i=i*2-1)<0?e*Ln(-i)*Math.sin((r-i)/n):2-e*Ln(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return t(i,n*Me)},a.period=function(i){return t(e,i)},a})(ma,fa);var au=ea("start","end","cancel","interrupt"),iu=[],Us=0,hi=1,Er=2,wn=3,mi=4,Cr=5,Sn=6;function Xn(t,e,n,r,a,i){var s=t.__transition;if(!s)t.__transition={};else if(n in s)return;su(t,n,{name:e,index:r,group:a,on:au,tween:iu,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:Us})}function ba(t,e){var n=Et(t,e);if(n.state>Us)throw new Error("too late; already scheduled");return n}function Nt(t,e){var n=Et(t,e);if(n.state>wn)throw new Error("too late; already running");return n}function Et(t,e){var n=t.__transition;if(!n||!(n=n[e]))throw new Error("transition not found");return n}function su(t,e,n){var r=t.__transition,a;r[e]=n,n.timer=ua(i,0,n.time);function i(c){n.state=hi,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,p,m,u;if(n.state!==hi)return l();for(d in r)if(u=r[d],u.name===n.name){if(u.state===wn)return Ar(s);u.state===mi?(u.state=Sn,u.timer.stop(),u.on.call("interrupt",t,t.__data__,u.index,u.group),delete r[d]):+d<e&&(u.state=Sn,u.timer.stop(),u.on.call("cancel",t,t.__data__,u.index,u.group),delete r[d])}if(Ar(function(){n.state===wn&&(n.state=mi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Er,n.on.call("start",t,t.__data__,n.index,n.group),n.state===Er){for(n.state=wn,a=new Array(m=n.tween.length),d=0,p=-1;d<m;++d)(u=n.tween[d].value.call(t,t.__data__,n.index,n.group))&&(a[++p]=u);a.length=p+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Cr,1),p=-1,m=a.length;++p<m;)a[p].call(t,d);n.state===Cr&&(n.on.call("end",t,t.__data__,n.index,n.group),l())}function l(){n.state=Sn,n.timer.stop(),delete r[e];for(var c in r)return;delete t.__transition}}function Fs(t,e){var n=t.__transition,r,a,i=!0,s;if(n){e=e==null?null:e+"";for(s in n){if((r=n[s]).name!==e){i=!1;continue}a=r.state>Er&&r.state<Cr,r.state=Sn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",t,t.__data__,r.index,r.group),delete n[s]}i&&delete t.__transition}}function ou(t){return this.each(function(){Fs(this,t)})}function lu(t,e){var n,r;return function(){var a=Nt(this,t),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===e){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function cu(t,e,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=Nt(this,t),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:e,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===e){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function du(t,e){var n=this._id;if(t+="",arguments.length<2){for(var r=Et(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===t)return s.value;return null}return this.each((e==null?lu:cu)(n,t,e))}function ya(t,e,n){var r=t._id;return t.each(function(){var a=Nt(this,r);(a.value||(a.value={}))[e]=n.apply(this,arguments)}),function(a){return Et(a,r).value[e]}}function qs(t,e){var n;return(typeof e=="number"?St:e instanceof Kt?Ye:(n=Kt(e))?(e=n,Ye):da)(t,e)}function uu(t){return function(){this.removeAttribute(t)}}function pu(t){return function(){this.removeAttributeNS(t.space,t.local)}}function hu(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttribute(t);return s===a?null:s===r?i:i=e(r=s,n)}}function mu(t,e,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(t.space,t.local);return s===a?null:s===r?i:i=e(r=s,n)}}function fu(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(t):(s=this.getAttribute(t),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function bu(t,e,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(t.space,t.local):(s=this.getAttributeNS(t.space,t.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o)))}}function yu(t,e){var n=an(t),r=n==="transform"?Ls:qs;return this.attrTween(t,typeof e=="function"?(n.local?bu:fu)(n,r,ya(this,"attr."+t,e)):e==null?(n.local?pu:uu)(n):(n.local?mu:hu)(n,r,e))}function gu(t,e){return function(n){this.setAttribute(t,e.call(this,n))}}function vu(t,e){return function(n){this.setAttributeNS(t.space,t.local,e.call(this,n))}}function wu(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&vu(t,i)),n}return a._value=e,a}function Su(t,e){var n,r;function a(){var i=e.apply(this,arguments);return i!==r&&(n=(r=i)&&gu(t,i)),n}return a._value=e,a}function $u(t,e){var n="attr."+t;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(e==null)return this.tween(n,null);if(typeof e!="function")throw new Error;var r=an(t);return this.tween(n,(r.local?wu:Su)(r,e))}function _u(t,e){return function(){ba(this,t).delay=+e.apply(this,arguments)}}function ku(t,e){return e=+e,function(){ba(this,t).delay=e}}function xu(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?_u:ku)(e,t)):Et(this.node(),e).delay}function Pu(t,e){return function(){Nt(this,t).duration=+e.apply(this,arguments)}}function Mu(t,e){return e=+e,function(){Nt(this,t).duration=e}}function Au(t){var e=this._id;return arguments.length?this.each((typeof t=="function"?Pu:Mu)(e,t)):Et(this.node(),e).duration}function Ru(t,e){if(typeof e!="function")throw new Error;return function(){Nt(this,t).ease=e}}function Eu(t){var e=this._id;return arguments.length?this.each(Ru(e,t)):Et(this.node(),e).ease}function Cu(t,e){return function(){var n=e.apply(this,arguments);if(typeof n!="function")throw new Error;Nt(this,t).ease=n}}function Tu(t){if(typeof t!="function")throw new Error;return this.each(Cu(this._id,t))}function Nu(t){typeof t!="function"&&(t=aa(t));for(var e=this._groups,n=e.length,r=new Array(n),a=0;a<n;++a)for(var i=e[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&t.call(l,l.__data__,c,i)&&o.push(l);return new Ot(r,this._parents,this._name,this._id)}function Lu(t){if(t._id!==this._id)throw new Error;for(var e=this._groups,n=t._groups,r=e.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=e[o],c=n[o],d=l.length,p=s[o]=new Array(d),m,u=0;u<d;++u)(m=l[u]||c[u])&&(p[u]=m);for(;o<r;++o)s[o]=e[o];return new Ot(s,this._parents,this._name,this._id)}function Du(t){return(t+"").trim().split(/^|\s+/).every(function(e){var n=e.indexOf(".");return n>=0&&(e=e.slice(0,n)),!e||e==="start"})}function Iu(t,e,n){var r,a,i=Du(e)?ba:Nt;return function(){var s=i(this,t),o=s.on;o!==r&&(a=(r=o).copy()).on(e,n),s.on=a}}function Bu(t,e){var n=this._id;return arguments.length<2?Et(this.node(),n).on.on(t):this.each(Iu(n,t,e))}function Ou(t){return function(){var e=this.parentNode;for(var n in this.__transition)if(+n!==t)return;e&&e.removeChild(this)}}function Uu(){return this.on("end.remove",Ou(this._id))}function Fu(t){var e=this._name,n=this._id;typeof t!="function"&&(t=Vn(t));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),d,p,m=0;m<l;++m)(d=o[m])&&(p=t.call(d,d.__data__,m,o))&&("__data__"in d&&(p.__data__=d.__data__),c[m]=p,Xn(c[m],e,n,m,c,Et(d,n)));return new Ot(i,this._parents,e,n)}function qu(t){var e=this._name,n=this._id;typeof t!="function"&&(t=ra(t));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,d,p=0;p<c;++p)if(d=l[p]){for(var m=t.call(d,d.__data__,p,l),u,b=Et(d,n),S=0,g=m.length;S<g;++S)(u=m[S])&&Xn(u,e,n,S,m,b);i.push(m),s.push(d)}return new Ot(i,s,e,n)}var Wu=Ce.prototype.constructor;function Hu(){return new Wu(this._groups,this._parents)}function Vu(t,e){var n,r,a;return function(){var i=se(this,t),s=(this.style.removeProperty(t),se(this,t));return i===s?null:i===n&&s===r?a:a=e(n=i,r=s)}}function Ws(t){return function(){this.style.removeProperty(t)}}function ju(t,e,n){var r,a=n+"",i;return function(){var s=se(this,t);return s===a?null:s===r?i:i=e(r=s,n)}}function Gu(t,e,n){var r,a,i;return function(){var s=se(this,t),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(t),se(this,t))),s===l?null:s===r&&l===a?i:(a=l,i=e(r=s,o))}}function zu(t,e){var n,r,a,i="style."+e,s="end."+i,o;return function(){var l=Nt(this,t),c=l.on,d=l.value[i]==null?o||(o=Ws(e)):void 0;(c!==n||a!==d)&&(r=(n=c).copy()).on(s,a=d),l.on=r}}function Ku(t,e,n){var r=(t+="")=="transform"?Ns:qs;return e==null?this.styleTween(t,Vu(t,r)).on("end.style."+t,Ws(t)):typeof e=="function"?this.styleTween(t,Gu(t,r,ya(this,"style."+t,e))).each(zu(this._id,t)):this.styleTween(t,ju(t,r,e),n).on("end.style."+t,null)}function Yu(t,e,n){return function(r){this.style.setProperty(t,e.call(this,r),n)}}function Xu(t,e,n){var r,a;function i(){var s=e.apply(this,arguments);return s!==a&&(r=(a=s)&&Yu(t,s,n)),r}return i._value=e,i}function Ju(t,e,n){var r="style."+(t+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(e==null)return this.tween(r,null);if(typeof e!="function")throw new Error;return this.tween(r,Xu(t,e,n??""))}function Qu(t){return function(){this.textContent=t}}function Zu(t){return function(){var e=t(this);this.textContent=e??""}}function tp(t){return this.tween("text",typeof t=="function"?Zu(ya(this,"text",t)):Qu(t==null?"":t+""))}function ep(t){return function(e){this.textContent=t.call(this,e)}}function np(t){var e,n;function r(){var a=t.apply(this,arguments);return a!==n&&(e=(n=a)&&ep(a)),e}return r._value=t,r}function rp(t){var e="text";if(arguments.length<1)return(e=this.tween(e))&&e._value;if(t==null)return this.tween(e,null);if(typeof t!="function")throw new Error;return this.tween(e,np(t))}function ap(){for(var t=this._name,e=this._id,n=Hs(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=Et(l,e);Xn(l,t,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Ot(r,this._parents,t,n)}function ip(){var t,e,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=Nt(this,r),d=c.on;d!==t&&(e=(t=d).copy(),e._.cancel.push(o),e._.interrupt.push(o),e._.end.push(l)),c.on=e}),a===0&&i()})}var sp=0;function Ot(t,e,n,r){this._groups=t,this._parents=e,this._name=n,this._id=r}function Hs(){return++sp}var Lt=Ce.prototype;Ot.prototype={constructor:Ot,select:Fu,selectAll:qu,selectChild:Lt.selectChild,selectChildren:Lt.selectChildren,filter:Nu,merge:Lu,selection:Hu,transition:ap,call:Lt.call,nodes:Lt.nodes,node:Lt.node,size:Lt.size,empty:Lt.empty,each:Lt.each,on:Bu,attr:yu,attrTween:$u,style:Ku,styleTween:Ju,text:tp,textTween:rp,remove:Uu,tween:du,delay:xu,duration:Au,ease:Eu,easeVarying:Tu,end:ip,[Symbol.iterator]:Lt[Symbol.iterator]};var op={time:null,delay:0,duration:250,ease:Rr};function lp(t,e){for(var n;!(n=t.__transition)||!(n=n[e]);)if(!(t=t.parentNode))throw new Error(`transition ${e} not found`);return n}function cp(t){var e,n;t instanceof Ot?(e=t._id,t=t._name):(e=Hs(),(n=op).time=Yn(),t=t==null?null:t+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&Xn(l,t,e,c,s,n||lp(l,e));return new Ot(r,this._parents,t,e)}Ce.prototype.interrupt=ou;Ce.prototype.transition=cp;const Ue=Math.PI,Tr=2*Ue,te=1e-6,dp=Tr-te;function Vs(t){this._+=t[0];for(let e=1,n=t.length;e<n;++e)this._+=arguments[e]+t[e]}function up(t){let e=Math.floor(t);if(!(e>=0))throw new Error(`invalid digits: ${t}`);if(e>15)return Vs;const n=10**e;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function js(t,e,n,r){return t===n&&e===r}function pp(t){const e=Math.floor(t);if(!(e<=15))return js;const n=10**e,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class Gs{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=e==null?Vs:up(e),this._equal=e==null?js:pp(e)}moveTo(e,n){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,n){this._append`L${this._x1=+e},${this._y1=+n}`}quadraticCurveTo(e,n,r,a){this._append`Q${+e},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(e,n,r,a,i,s){this._append`C${+e},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(e,n,r,a,i){if(e=+e,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-e,c=a-n,d=s-e,p=o-n,m=d*d+p*p;if(this._x1===null)this._append`M${this._x1=e},${this._y1=n}`;else if(m>te)if(!(Math.abs(p*l-c*d)>te)||!i)this._append`L${this._x1=e},${this._y1=n}`;else{let u=r-s,b=a-o,S=l*l+c*c,g=u*u+b*b,y=Math.sqrt(S),$=Math.sqrt(m),w=i*Math.tan((Ue-Math.acos((S+m-g)/(2*y*$)))/2),M=w/$,P=w/y;Math.abs(M-1)>te&&this._append`L${e+M*d},${n+M*p}`,this._append`A${i},${i},0,0,${+(p*u>d*b)},${this._x1=e+P*l},${this._y1=n+P*c}`}}arc(e,n,r,a,i,s){if(e=+e,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=e+o,d=n+l,p=1^s,m=s?a-i:i-a;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>te||Math.abs(this._y1-d)>te)&&this._append`L${c},${d}`,!!r){if(m<0&&(m=m%Tr+Tr),m>dp)this._append`A${r},${r},0,1,${p},${e-o},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=d}`;else if(m>te){const u=e+r*Math.cos(i),b=n+r*Math.sin(i);if(m>=Ue&&this._equal(c,d,u,b)){m/=2;let S=a+m;this._append`A${r},${r},0,${+(m>=Ue)},${p},${e+r*Math.cos(S)},${n+r*Math.sin(S)}`}this._append`A${r},${r},0,${+(m>=Ue)},${p},${this._x1=u},${this._y1=b}`}}}rect(e,n,r,a){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function hp(t){return Math.abs(t=Math.round(t))>=1e21?t.toLocaleString("en").replace(/,/g,""):t.toString(10)}function Dn(t,e){if(!isFinite(t)||t===0)return null;var n=(t=e?t.toExponential(e-1):t.toExponential()).indexOf("e"),r=t.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+t.slice(n+1)]}function Ae(t){return t=Dn(Math.abs(t)),t?t[1]:NaN}function mp(t,e){return function(n,r){for(var a=n.length,i=[],s=0,o=t[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=t[s=(s+1)%t.length];return i.reverse().join(e)}}function fp(t){return function(e){return e.replace(/[0-9]/g,function(n){return t[+n]})}}var bp=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Je(t){if(!(e=bp.exec(t)))throw new Error("invalid format: "+t);var e;return new Jn({fill:e[1],align:e[2],sign:e[3],symbol:e[4],zero:e[5],width:e[6],comma:e[7],precision:e[8]&&e[8].slice(1),trim:e[9],type:e[10]})}Je.prototype=Jn.prototype;function Jn(t){this.fill=t.fill===void 0?" ":t.fill+"",this.align=t.align===void 0?">":t.align+"",this.sign=t.sign===void 0?"-":t.sign+"",this.symbol=t.symbol===void 0?"":t.symbol+"",this.zero=!!t.zero,this.width=t.width===void 0?void 0:+t.width,this.comma=!!t.comma,this.precision=t.precision===void 0?void 0:+t.precision,this.trim=!!t.trim,this.type=t.type===void 0?"":t.type+""}Jn.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function yp(t){t:for(var e=t.length,n=1,r=-1,a;n<e;++n)switch(t[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+t[n])break t;r>0&&(r=0);break}return r>0?t.slice(0,r)+t.slice(a+1):t}var In;function gp(t,e){var n=Dn(t,e);if(!n)return In=void 0,t.toPrecision(e);var r=n[0],a=n[1],i=a-(In=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+Dn(t,Math.max(0,e+i-1))[0]}function fi(t,e){var n=Dn(t,e);if(!n)return t+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var bi={"%":(t,e)=>(t*100).toFixed(e),b:t=>Math.round(t).toString(2),c:t=>t+"",d:hp,e:(t,e)=>t.toExponential(e),f:(t,e)=>t.toFixed(e),g:(t,e)=>t.toPrecision(e),o:t=>Math.round(t).toString(8),p:(t,e)=>fi(t*100,e),r:fi,s:gp,X:t=>Math.round(t).toString(16).toUpperCase(),x:t=>Math.round(t).toString(16)};function yi(t){return t}var gi=Array.prototype.map,vi=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function zs(t){var e=t.grouping===void 0||t.thousands===void 0?yi:mp(gi.call(t.grouping,Number),t.thousands+""),n=t.currency===void 0?"":t.currency[0]+"",r=t.currency===void 0?"":t.currency[1]+"",a=t.decimal===void 0?".":t.decimal+"",i=t.numerals===void 0?yi:fp(gi.call(t.numerals,String)),s=t.percent===void 0?"%":t.percent+"",o=t.minus===void 0?"−":t.minus+"",l=t.nan===void 0?"NaN":t.nan+"";function c(p,m){p=Je(p);var u=p.fill,b=p.align,S=p.sign,g=p.symbol,y=p.zero,$=p.width,w=p.comma,M=p.precision,P=p.trim,C=p.type;C==="n"?(w=!0,C="g"):bi[C]||(M===void 0&&(M=12),P=!0,C="g"),(y||u==="0"&&b==="=")&&(y=!0,u="0",b="=");var O=(m&&m.prefix!==void 0?m.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(C)?"0"+C.toLowerCase():""),R=(g==="$"?r:/[%p]/.test(C)?s:"")+(m&&m.suffix!==void 0?m.suffix:""),E=bi[C],N=/[defgprs%]/.test(C);M=M===void 0?6:/[gprs]/.test(C)?Math.max(1,Math.min(21,M)):Math.max(0,Math.min(20,M));function q(x){var j=O,X=R,A,B,T;if(C==="c")X=E(x)+X,x="";else{x=+x;var _=x<0||1/x<0;if(x=isNaN(x)?l:E(Math.abs(x),M),P&&(x=yp(x)),_&&+x==0&&S!=="+"&&(_=!1),j=(_?S==="("?S:o:S==="-"||S==="("?"":S)+j,X=(C==="s"&&!isNaN(x)&&In!==void 0?vi[8+In/3]:"")+X+(_&&S==="("?")":""),N){for(A=-1,B=x.length;++A<B;)if(T=x.charCodeAt(A),48>T||T>57){X=(T===46?a+x.slice(A+1):x.slice(A))+X,x=x.slice(0,A);break}}}w&&!y&&(x=e(x,1/0));var L=j.length+x.length+X.length,D=L<$?new Array($-L+1).join(u):"";switch(w&&y&&(x=e(D+x,D.length?$-X.length:1/0),D=""),b){case"<":x=j+x+X+D;break;case"=":x=j+D+x+X;break;case"^":x=D.slice(0,L=D.length>>1)+j+x+X+D.slice(L);break;default:x=D+j+x+X;break}return i(x)}return q.toString=function(){return p+""},q}function d(p,m){var u=Math.max(-8,Math.min(8,Math.floor(Ae(m)/3)))*3,b=Math.pow(10,-u),S=c((p=Je(p),p.type="f",p),{suffix:vi[8+u/3]});return function(g){return S(b*g)}}return{format:c,formatPrefix:d}}var yn,ga,va;Ks({thousands:",",grouping:[3],currency:["$",""]});function Ks(t){return yn=zs(t),ga=yn.format,va=yn.formatPrefix,yn}function Ys(t){return Math.max(0,-Ae(Math.abs(t)))}function Xs(t,e){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Ae(e)/3)))*3-Ae(Math.abs(t)))}function Js(t,e){return t=Math.abs(t),e=Math.abs(e)-t,Math.max(0,Ae(e)-Ae(t))+1}function wa(t,e){switch(arguments.length){case 0:break;case 1:this.range(t);break;default:this.range(e).domain(t);break}return this}const Nr=Symbol("implicit");function Sa(){var t=new $r,e=[],n=[],r=Nr;function a(i){let s=t.get(i);if(s===void 0){if(r!==Nr)return r;t.set(i,s=e.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return e.slice();e=[],t=new $r;for(const s of i)t.has(s)||t.set(s,e.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return Sa(e,n).unknown(r)},wa.apply(a,arguments),a}function $a(){var t=Sa().unknown(void 0),e=t.domain,n=t.range,r=0,a=1,i,s,o=!1,l=0,c=0,d=.5;delete t.unknown;function p(){var m=e().length,u=a<r,b=u?a:r,S=u?r:a;i=(S-b)/Math.max(1,m-l+c*2),o&&(i=Math.floor(i)),b+=(S-b-i*(m-l))*d,s=i*(1-l),o&&(b=Math.round(b),s=Math.round(s));var g=es(m).map(function(y){return b+i*y});return n(u?g.reverse():g)}return t.domain=function(m){return arguments.length?(e(m),p()):e()},t.range=function(m){return arguments.length?([r,a]=m,r=+r,a=+a,p()):[r,a]},t.rangeRound=function(m){return[r,a]=m,r=+r,a=+a,o=!0,p()},t.bandwidth=function(){return s},t.step=function(){return i},t.round=function(m){return arguments.length?(o=!!m,p()):o},t.padding=function(m){return arguments.length?(l=Math.min(1,c=+m),p()):l},t.paddingInner=function(m){return arguments.length?(l=Math.min(1,m),p()):l},t.paddingOuter=function(m){return arguments.length?(c=+m,p()):c},t.align=function(m){return arguments.length?(d=Math.max(0,Math.min(1,m)),p()):d},t.copy=function(){return $a(e(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(d)},wa.apply(p(),arguments)}function Qs(t){var e=t.copy;return t.padding=t.paddingOuter,delete t.paddingInner,delete t.paddingOuter,t.copy=function(){return Qs(e())},t}function Lr(){return Qs($a.apply(null,arguments).paddingInner(1))}function vp(t){return function(){return t}}function wp(t){return+t}var wi=[0,1];function fe(t){return t}function Dr(t,e){return(e-=t=+t)?function(n){return(n-t)/e}:vp(isNaN(e)?NaN:.5)}function Sp(t,e){var n;return t>e&&(n=t,t=e,e=n),function(r){return Math.max(t,Math.min(e,r))}}function $p(t,e,n){var r=t[0],a=t[1],i=e[0],s=e[1];return a<r?(r=Dr(a,r),i=n(s,i)):(r=Dr(r,a),i=n(i,s)),function(o){return i(r(o))}}function _p(t,e,n){var r=Math.min(t.length,e.length)-1,a=new Array(r),i=new Array(r),s=-1;for(t[r]<t[0]&&(t=t.slice().reverse(),e=e.slice().reverse());++s<r;)a[s]=Dr(t[s],t[s+1]),i[s]=n(e[s],e[s+1]);return function(o){var l=Sr(t,o,1,r)-1;return i[l](a[l](o))}}function kp(t,e){return e.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())}function xp(){var t=wi,e=wi,n=zn,r,a,i,s=fe,o,l,c;function d(){var m=Math.min(t.length,e.length);return s!==fe&&(s=Sp(t[0],t[m-1])),o=m>2?_p:$p,l=c=null,p}function p(m){return m==null||isNaN(m=+m)?i:(l||(l=o(t.map(r),e,n)))(r(s(m)))}return p.invert=function(m){return s(a((c||(c=o(e,t.map(r),St)))(m)))},p.domain=function(m){return arguments.length?(t=Array.from(m,wp),d()):t.slice()},p.range=function(m){return arguments.length?(e=Array.from(m),d()):e.slice()},p.rangeRound=function(m){return e=Array.from(m),n=Es,d()},p.clamp=function(m){return arguments.length?(s=m?!0:fe,d()):s!==fe},p.interpolate=function(m){return arguments.length?(n=m,d()):n},p.unknown=function(m){return arguments.length?(i=m,p):i},function(m,u){return r=m,a=u,d()}}function Pp(){return xp()(fe,fe)}function Zs(t,e,n,r){var a=ts(t,e,n),i;switch(r=Je(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(t),Math.abs(e));return r.precision==null&&!isNaN(i=Xs(a,s))&&(r.precision=i),va(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=Js(a,Math.max(Math.abs(t),Math.abs(e))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=Ys(a))&&(r.precision=i-(r.type==="%")*2);break}}return ga(r)}function Mp(t){var e=t.domain;return t.ticks=function(n){var r=e();return Zi(r[0],r[r.length-1],n??10)},t.tickFormat=function(n,r){var a=e();return Zs(a[0],a[a.length-1],n??10,r)},t.nice=function(n){n==null&&(n=10);var r=e(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);d-- >0;){if(c=xn(s,o,n),c===l)return r[a]=s,r[i]=o,e(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return t},t}function _a(){var t=Pp();return t.copy=function(){return kp(t,_a())},wa.apply(t,arguments),Mp(t)}function ut(t){return function(){return t}}const Si=1e-12;function to(t){let e=3;return t.digits=function(n){if(!arguments.length)return e;if(n==null)e=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);e=r}return t},()=>new Gs(e)}function eo(t){return typeof t=="object"&&"length"in t?t:Array.from(t)}function no(t){this._context=t}no.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;default:this._context.lineTo(t,e);break}}};function ka(t){return new no(t)}function ro(t){return t[0]}function ao(t){return t[1]}function xa(t,e){var n=ut(!0),r=null,a=ka,i=null,s=to(o);t=typeof t=="function"?t:t===void 0?ro:ut(t),e=typeof e=="function"?e:e===void 0?ao:ut(e);function o(l){var c,d=(l=eo(l)).length,p,m=!1,u;for(r==null&&(i=a(u=s())),c=0;c<=d;++c)!(c<d&&n(p=l[c],c,l))===m&&((m=!m)?i.lineStart():i.lineEnd()),m&&i.point(+t(p,c,l),+e(p,c,l));if(u)return i=null,u+""||null}return o.x=function(l){return arguments.length?(t=typeof l=="function"?l:ut(+l),o):t},o.y=function(l){return arguments.length?(e=typeof l=="function"?l:ut(+l),o):e},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:ut(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function io(t,e,n){var r=null,a=ut(!0),i=null,s=ka,o=null,l=to(c);t=typeof t=="function"?t:t===void 0?ro:ut(+t),e=typeof e=="function"?e:ut(e===void 0?0:+e),n=typeof n=="function"?n:n===void 0?ao:ut(+n);function c(p){var m,u,b,S=(p=eo(p)).length,g,y=!1,$,w=new Array(S),M=new Array(S);for(i==null&&(o=s($=l())),m=0;m<=S;++m){if(!(m<S&&a(g=p[m],m,p))===y)if(y=!y)u=m,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),b=m-1;b>=u;--b)o.point(w[b],M[b]);o.lineEnd(),o.areaEnd()}y&&(w[m]=+t(g,m,p),M[m]=+e(g,m,p),o.point(r?+r(g,m,p):w[m],n?+n(g,m,p):M[m]))}if($)return o=null,$+""||null}function d(){return xa().defined(a).curve(s).context(i)}return c.x=function(p){return arguments.length?(t=typeof p=="function"?p:ut(+p),r=null,c):t},c.x0=function(p){return arguments.length?(t=typeof p=="function"?p:ut(+p),c):t},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:ut(+p),c):r},c.y=function(p){return arguments.length?(e=typeof p=="function"?p:ut(+p),n=null,c):e},c.y0=function(p){return arguments.length?(e=typeof p=="function"?p:ut(+p),c):e},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:ut(+p),c):n},c.lineX0=c.lineY0=function(){return d().x(t).y(e)},c.lineY1=function(){return d().x(t).y(n)},c.lineX1=function(){return d().x(r).y(e)},c.defined=function(p){return arguments.length?(a=typeof p=="function"?p:ut(!!p),c):a},c.curve=function(p){return arguments.length?(s=p,i!=null&&(o=s(i)),c):s},c.context=function(p){return arguments.length?(p==null?i=o=null:o=s(i=p),c):i},c}function Bn(){}function $i(t,e,n){t._context.bezierCurveTo((2*t._x0+t._x1)/3,(2*t._y0+t._y1)/3,(t._x0+2*t._x1)/3,(t._y0+2*t._y1)/3,(t._x0+4*t._x1+e)/6,(t._y0+4*t._y1+n)/6)}function Pa(t){this._context=t}Pa.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:$i(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:$i(this,t,e);break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e}};function so(t,e){this._basis=new Pa(t),this._beta=e}so.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var t=this._x,e=this._y,n=t.length-1;if(n>0)for(var r=t[0],a=e[0],i=t[n]-r,s=e[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*t[o]+(1-this._beta)*(r+l*i),this._beta*e[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(t,e){this._x.push(+t),this._y.push(+e)}};(function t(e){function n(r){return e===1?new Pa(r):new so(r,e)}return n.beta=function(r){return t(+r)},n})(.85);function On(t,e,n){t._context.bezierCurveTo(t._x1+t._k*(t._x2-t._x0),t._y1+t._k*(t._y2-t._y0),t._x2+t._k*(t._x1-e),t._y2+t._k*(t._y1-n),t._x2,t._y2)}function Ma(t,e){this._context=t,this._k=(1-e)/6}Ma.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:On(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2,this._x1=t,this._y1=e;break;case 2:this._point=3;default:On(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Ma(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Aa(t,e){this._context=t,this._k=(1-e)/6}Aa.prototype={areaStart:Bn,areaEnd:Bn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:On(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Aa(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ra(t,e){this._context=t,this._k=(1-e)/6}Ra.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){switch(t=+t,e=+e,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:On(this,t,e);break}this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return new Ra(r,e)}return n.tension=function(r){return t(+r)},n})(0);function Ea(t,e,n){var r=t._x1,a=t._y1,i=t._x2,s=t._y2;if(t._l01_a>Si){var o=2*t._l01_2a+3*t._l01_a*t._l12_a+t._l12_2a,l=3*t._l01_a*(t._l01_a+t._l12_a);r=(r*o-t._x0*t._l12_2a+t._x2*t._l01_2a)/l,a=(a*o-t._y0*t._l12_2a+t._y2*t._l01_2a)/l}if(t._l23_a>Si){var c=2*t._l23_2a+3*t._l23_a*t._l12_a+t._l12_2a,d=3*t._l23_a*(t._l23_a+t._l12_a);i=(i*c+t._x1*t._l23_2a-e*t._l12_2a)/d,s=(s*c+t._y1*t._l23_2a-n*t._l12_2a)/d}t._context.bezierCurveTo(r,a,i,s,t._x2,t._y2)}function oo(t,e){this._context=t,this._alpha=e}oo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3;default:Ea(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new oo(r,e):new Ma(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function lo(t,e){this._context=t,this._alpha=e}lo.prototype={areaStart:Bn,areaEnd:Bn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=t,this._y3=e;break;case 1:this._point=2,this._context.moveTo(this._x4=t,this._y4=e);break;case 2:this._point=3,this._x5=t,this._y5=e;break;default:Ea(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new lo(r,e):new Aa(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function co(t,e){this._context=t,this._alpha=e}co.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){if(t=+t,e=+e,this._point){var n=this._x2-t,r=this._y2-e;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Ea(this,t,e);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=t,this._y0=this._y1,this._y1=this._y2,this._y2=e}};(function t(e){function n(r){return e?new co(r,e):new Ra(r,0)}return n.alpha=function(r){return t(+r)},n})(.5);function _i(t){return t<0?-1:1}function ki(t,e,n){var r=t._x1-t._x0,a=e-t._x1,i=(t._y1-t._y0)/(r||a<0&&-0),s=(n-t._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(_i(i)+_i(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function xi(t,e){var n=t._x1-t._x0;return n?(3*(t._y1-t._y0)/n-e)/2:e}function lr(t,e,n){var r=t._x0,a=t._y0,i=t._x1,s=t._y1,o=(i-r)/3;t._context.bezierCurveTo(r+o,a+o*e,i-o,s-o*n,i,s)}function Un(t){this._context=t}Un.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:lr(this,this._t0,xi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(t,e){var n=NaN;if(t=+t,e=+e,!(t===this._x1&&e===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(t,e):this._context.moveTo(t,e);break;case 1:this._point=2;break;case 2:this._point=3,lr(this,xi(this,n=ki(this,t,e)),n);break;default:lr(this,this._t0,n=ki(this,t,e));break}this._x0=this._x1,this._x1=t,this._y0=this._y1,this._y1=e,this._t0=n}}};Object.create(Un.prototype).point=function(t,e){Un.prototype.point.call(this,e,t)};function Ir(t){return new Un(t)}function be(t,e,n){this.k=t,this.x=e,this.y=n}be.prototype={constructor:be,scale:function(t){return t===1?this:new be(this.k*t,this.x,this.y)},translate:function(t,e){return t===0&e===0?this:new be(this.k,this.x+this.k*t,this.y+this.k*e)},apply:function(t){return[t[0]*this.k+this.x,t[1]*this.k+this.y]},applyX:function(t){return t*this.k+this.x},applyY:function(t){return t*this.k+this.y},invert:function(t){return[(t[0]-this.x)/this.k,(t[1]-this.y)/this.k]},invertX:function(t){return(t-this.x)/this.k},invertY:function(t){return(t-this.y)/this.k},rescaleX:function(t){return t.copy().domain(t.range().map(this.invertX,this).map(t.invert,t))},rescaleY:function(t){return t.copy().domain(t.range().map(this.invertY,this).map(t.invert,t))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};be.prototype;const Ap=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:Jn,InternMap:$r,Path:Gs,ZoomTransform:be,area:io,ascending:We,axisLeft:ns,bisect:Sr,bisectRight:Sr,bisector:ta,color:Kt,creator:na,cubehelix:En,curveLinear:ka,curveMonotoneX:Ir,descending:Qi,dispatch:ea,easeCubic:Rr,easeCubicInOut:Rr,get format(){return ga},formatDefaultLocale:Ks,formatLocale:zs,get formatPrefix(){return va},formatSpecifier:Je,hcl:_s,hsl:hs,interpolate:zn,interpolateDate:As,interpolateNumber:St,interpolateNumberArray:Ms,interpolateObject:Rs,interpolateRgb:Ye,interpolateRound:Es,interpolateString:da,interpolateTransformCss:Ns,interpolateTransformSvg:Ls,interrupt:Fs,lab:$s,line:xa,matcher:aa,namespace:an,namespaces:kr,now:Yn,precisionFixed:Ys,precisionPrefix:Xs,precisionRound:Js,range:es,rgb:Mn,scaleBand:$a,scaleImplicit:Nr,scaleLinear:_a,scaleOrdinal:Sa,scalePoint:Lr,select:us,selection:Ce,selector:Vn,selectorAll:ra,style:se,tickFormat:Zs,tickIncrement:xn,tickStep:ts,ticks:Zi,timeout:Ar,timer:ua,timerFlush:Os,window:ia},Symbol.toStringTag,{value:"Module"}));function Zt(t){const e=Number(t);return Number.isFinite(e)?e:0}function Pi(t){const e=String(t||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!e)return null;let n=Number(e[1]);const r=Number(e[2]),a=Number(e[3]||0),i=(e[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function Rp(t){var p;if(!t)return null;const e=t.scheduledAt??t.startTime??t.dateTime??t.date??t.matchDate;if(e&&typeof e=="object"){if(typeof e.toDate=="function"){const m=e.toDate();return isNaN((p=m==null?void 0:m.getTime)==null?void 0:p.call(m))?null:m}if(typeof e.seconds=="number"){const m=new Date(e.seconds*1e3);return isNaN(m.getTime())?null:m}}const n=String(e||"").trim();if(!n)return null;const r=String(t.time??t.matchTime??"").trim(),a=Pi(r),i=Pi(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const m=new Date(n);if(!isNaN(m.getTime()))return m}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&d.setHours(9,0,0,0),d)}function Pt(t){if(!t)return"UPCOMING";const e=String(t.matchStatus||t.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(e))return"LIVE";if(/CANCEL/.test(e))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(e))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(e))return t.result&&!/CANCEL/i.test(String(t.result))?"COMPLETED":"UPCOMING";const n=[e,t.result,t.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(t.ourScore||"").trim()&&String(t.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function Qe(t){const e=String(t||"").trim();if(!e)return null;const n=e.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function uo(t){if(!t)return null;const e=Pt(t);if(e==="CANCELLED"||e==="UPCOMING"||e==="LIVE")return null;const n=String(t.opponent||"").trim().toUpperCase(),r=d=>{const p=String(d||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const m=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(m){const u=m[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!u||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(u)?"WIN":"LOSS"}return null},a=r(t.result);if(a)return a;const i=r(t.status||t.matchStatus);if(i)return i;const s=String(t.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=Qe(t.ourScore),c=Qe(t.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function po(t){const e=Array.isArray(t)?t:[],n={ALL:e.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];e.forEach((w,M)=>{var O;const P=Pt(w);P==="LIVE"?n.LIVE++:P==="COMPLETED"?n.COMPLETED++:P==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const C=uo(w);if(C==="WIN"?r++:C==="LOSS"?a++:C==="TIE"?i++:C==="NO_RESULT"&&s++,C==="WIN"||C==="LOSS"||C==="TIE"||C==="NO_RESULT"){const R=Rp(w),E=(R==null?void 0:R.getTime())||Number(w.createdMs||0)||e.length-M,N=String(w.date||w.matchDate||"").trim();let q="";if(R&&!isNaN(R.getTime()))q=R.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(N)q=N;else if(w.updatedAt&&typeof w.updatedAt.toDate=="function"){const j=w.updatedAt.toDate();isNaN((O=j==null?void 0:j.getTime)==null?void 0:O.call(j))||(q=j.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(w.createdMs||0)>0&&(q=new Date(Number(w.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const x=C==="WIN"?"W":C==="LOSS"?"L":C==="TIE"?"T":"NR";l.push({code:x,outcome:C,ts:E,date:N,dateLabel:q||"Result logged",opponent:String(w.opponent||"Opponent").trim()||"Opponent",venue:String(w.venueName||w.venue||"").trim(),potm:String(w.potm||"").trim(),ourScore:String(w.ourScore||"").trim(),oppScore:String(w.oppScore||"").trim(),result:String(w.result||w.margin||w.note||"").trim()})}if(P==="COMPLETED"||P==="LIVE"){const R=Qe(w.ourScore);R&&R.runs>=0&&String(w.ourScore||"").trim()&&(!o||R.runs>o.runs||R.runs===o.runs&&(R.wickets??99)<(o.wickets??99))&&(o={runs:R.runs,wickets:R.wickets,display:String(w.ourScore).trim(),opponent:w.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+a+i,p=d>0?d:c>s?c-s:0,m=p>0?Math.round(r/p*1e3)/10:null,u=m===null?"—":Number.isInteger(m)?`${m}%`:`${m.toFixed(1)}%`;l.sort((w,M)=>M.ts-w.ts);let b=0;for(const w of l)if(w.outcome!=="NO_RESULT")if(w.outcome==="WIN")b++;else break;const S=l.slice(0,5);let g=0,y=0;const $=[...l.slice(0,8)].reverse().map((w,M)=>{w.outcome==="WIN"?(g++,y++):(w.outcome==="LOSS"||w.outcome==="TIE")&&y++;const P=y>0?Math.round(g/y*1e3)/10:g>0?100:50;return{...w,index:M+1,runningWinPct:P}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:d,winStreak:b,winPctNum:m,winPctText:u,highestScore:o,recentForm:S,recentTrend:$}}function ho(t){const e=(t||[]).filter(i=>{const s=Pt(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!e.length)return null;const n=e.find(i=>i.isBestMatch===!0||i.bestMatch===!0);if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:e.length};const a=e.map((i,s)=>{const o=Qe(i.ourScore),l=Qe(i.oppScore),d=uo(i)==="WIN",p=(o==null?void 0:o.runs)||0,m=(l==null?void 0:l.runs)||0,u=p+m,b=o&&l?Math.abs(p-m):null,S=b!==null&&b<=15,g=d&&b!==null&&b>=40;let y=0;d&&(y+=1e3),y+=u,S&&(y+=120),g&&(y+=80),i.potm&&(y+=60),i.batting&&(y+=40),i.bowling&&(y+=40);let $="Top Logged Match Result";return d&&S?$="Thriller Victory · Narrow Margin Contest":d&&g?$="Commanding RDM Victory":d&&p>0?$=`RDM Victory · ${p} Runs Scored`:i.potm?$=`Standout Performance · POTM ${k(i.potm)}`:u>0&&($=`High-Scoring Match · ${u} Combined Runs`),{match:i,pts:y,reason:$,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:e.length}}function Ca(t,e,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(t||[]).map(l=>{const c=(e||[]).filter(y=>y.playerId===l.id).reduce((y,$)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(M=>{y[M]=Zt(y[M])+Zt($[M])}),y.highScore=Math.max(Zt(y.highScore),Zt($.highScore)),y.strikeRate=Math.max(Zt(y.strikeRate),Zt($.strikeRate));const w=Zt($.economy);return w>0&&(y.economy=y.economy>0?Math.min(y.economy,w):w),$.bestBowling&&(y.bestBowling=$.bestBowling),y},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=a(l.name),p=a(l.id),m=(n||[]).filter(y=>{const $=a(y.potm);return $&&(d&&$.includes(d)||p&&$.includes(p))}).length,u=(r||[]).filter(y=>{if(!/player of the match|potm/i.test(`${y.title||""} ${y.detail||""}`))return!1;const $=a(y.playerName);return $&&(d&&$.includes(d)||p&&$.includes(p))}).length,b=Math.max(m,u),S=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+b*30,g=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||b>0;return{p:l,s:c,potmCount:b,mvpPoints:S,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function mo(t,e){const n=String(t||"").trim();if(!n||!Array.isArray(e)||!e.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=e.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=e.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function Ze(t=1,e="Player of the Match"){const n=Number(t)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(e)}" aria-label="${h(e)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(t))}×</span>`:""}</span>`}function Ta(t="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(t)}</span>`}function tn(t,e=""){const n=Wr(t,e),r=n===e||n===W.logoPath;return{src:n,isCrest:r}}function Ep(t,e){if(!t||!Ap)return;const n=Array.isArray(e==null?void 0:e.recentTrend)?e.recentTrend:[],r=us(t);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),p="rdmTrendAreaGrad",m=d.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");m.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),m.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),m.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const u=c.append("g").attr("transform",`translate(${s.left},${s.top})`),b=_a().domain([0,100]).range([l,0]);u.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",A=>A===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",A=>b(A)).attr("y2",A=>b(A));const S=ns(b).tickValues([0,50,100]).tickFormat(A=>`${A}%`).tickSize(0).tickPadding(8);if(u.append("g").attr("class","rdmD3Axis").call(S).select(".domain").remove(),!n.length){const A=["M1","M2","M3","M4","M5"],B=Lr().domain(A).range([28,o-28]);u.selectAll("text.rdmD3XLabel").data(A).join("text").attr("class","rdmD3XLabel").attr("x",T=>B(T)).attr("y",l+20).attr("text-anchor","middle").text(T=>T),u.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",b(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const y=n.map((A,B)=>B),$=Lr().domain(y).range(n.length===1?[o/2,o/2]:[30,o-30]),w=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),M=A=>A.code==="W"?l*.86:A.code==="T"?l*.52:A.code==="NR"?l*.36:l*.24,P=A=>A.code==="W"?"is-win":A.code==="L"?"is-loss":A.code==="T"?"is-tie":"is-nr";if(u.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",A=>`rdmD3Stem ${P(A)}`).attr("x",(A,B)=>$(B)-w/2).attr("y",A=>l-M(A)).attr("width",w).attr("height",A=>M(A)).attr("rx",5),n.length>1){const A=io().x((T,_)=>$(_)).y0(l).y1(T=>b(T.runningWinPct)).curve(Ir);u.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",A);const B=xa().x((T,_)=>$(_)).y(T=>b(T.runningWinPct)).curve(Ir);u.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const C=A=>{const B=k(A||"Opp");return B.length>10?B.slice(0,9)+"…":B};u.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(A,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(A,B)=>$(B)).attr("y",l+20).attr("text-anchor","middle").text((A,B)=>`M${B+1} · ${C(A.opponent)}`);const O=u.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),R=t.querySelector(".matchTrendTooltip"),E=A=>{if(u.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,T)=>T===A),u.selectAll("g.rdmD3Node").classed("is-hovered",(B,T)=>T===A),A>=0&&A<n.length){const B=$(A);O.attr("x1",B).attr("x2",B).style("opacity",1)}else O.style("opacity",0)},N=(A,B)=>{if(!R)return;E(B);const T=k(A.opponent||"Opponent"),_=A.dateLabel||A.date||"Result logged",L=A.venue?k(A.venue):"",D=A.ourScore||A.oppScore?`RDM ${A.ourScore||"—"} vs ${A.oppScore||"—"}`:"",Y=A.code==="W"?"WIN":A.code==="L"?"LOSS":A.code==="T"?"TIE":"NR",K=A.result?k(A.result):A.code==="W"?"RDM Won":A.code==="L"?"RDM Lost":A.code==="T"?"Match Tied":"No Result",J=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(T)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(_)}</strong></div>`];L&&J.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(L)}</strong></div>`),D&&J.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(D)}</strong></div>`);const et=A.potm?`<span>POTM: <b>${h(k(A.potm))}</b></span>`:"";R.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${P(A)}">${h(Y)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${J.join("")}</div><div class="matchTrendTipMeta">${h(K)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(A.runningWinPct))}%</b></span>${et}</div>`,R.hidden=!1;const at=(s.left+$(B))/a*100,tt=(s.top+b(A.runningWinPct))/i*100,mt=tt<50;R.classList.toggle("is-below",mt),R.style.left=`${Math.min(78,Math.max(22,at))}%`,R.style.top=mt?`${Math.min(84,tt+11)}%`:`${Math.max(14,tt-9)}%`},q=()=>{E(-1),R&&(R.hidden=!0,R.classList.remove("is-below"))},x=n.length>1?(o-60)/(n.length-1):o,j=n.length>1?Math.max(44,x):o;u.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(A,B)=>$(B)-j/2).attr("y",0).attr("width",j).attr("height",l).on("mouseenter",function(A,B){N(B,n.indexOf(B))}).on("click",function(A,B){const T=n.indexOf(B);R&&!R.hidden&&R.dataset.activeIdx===String(T)?(q(),delete R.dataset.activeIdx):(R&&(R.dataset.activeIdx=String(T)),N(B,T))});const X=u.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(A,B)=>`rdmD3Node ${P(A)}${B===n.length-1?" is-latest":""}`).attr("transform",(A,B)=>`translate(${$(B)},${b(A.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(A,B)=>`Match ${B+1}, Opponent ${k(A.opponent)}, Date ${A.dateLabel||"logged date"}, Result ${A.code}, running win rate ${A.runningWinPct}%`);X.append("circle").attr("class","rdmD3Hit").attr("r",16),X.append("circle").attr("class","rdmD3Dot").attr("r",(A,B)=>B===n.length-1?7:5.5),X.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(A=>A.code),X.on("mouseenter focus",function(A,B){N(B,n.indexOf(B))}).on("click",function(A,B){const T=n.indexOf(B);R&&!R.hidden&&R.dataset.activeIdx===String(T)?(q(),delete R.dataset.activeIdx):(R&&(R.dataset.activeIdx=String(T)),N(B,T))}).on("blur",()=>{R&&delete R.dataset.activeIdx,q()}),c.on("mouseleave",()=>{R&&delete R.dataset.activeIdx,q()})}const fo=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function Z(t,e=""){return String(t??e).trim()}function H(t,e=0){const n=Number(t);return Number.isFinite(n)?n:e}function Cp(t=""){return String(t||"").replace(fo,"").trim()}function $t(t=0){const e=Math.max(0,Math.floor(Number(t)||0));return`${Math.floor(e/6)}.${e%6}`}function Br(t="0"){const e=String(t??"").trim();if(!e)return 0;const n=e.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function Or(t="",e=0){const n=String(t||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(e)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(e)||0))}}function Rt(t="RDM"){return String(t||"RDM").toUpperCase().startsWith("O")?"O":"R"}function on(t){return t==="R"?"O":"R"}function ce(t){return JSON.parse(JSON.stringify(t))}function Mi(t="",e="",n=0,r=0){const a=Or(t,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:Br(e),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function Ai(t){return!t||!t.n?null:{n:Z(t.n),r:H(t.r),b:H(t.b),f4:H(t.f4),f6:H(t.f6),out:Z(t.out,"not out")}}function Ri(t){return!t||!t.n?null:{n:Z(t.n),b:H(t.b),m:H(t.m),r:H(t.r),w:H(t.w)}}function Tp(t){return!t||typeof t!="object"?null:{i:H(t.i,1)===2?2:1,k:Rt(t.k||"R"),w:Math.max(1,H(t.w,1)),b1:Z(t.b1,"Batter 1"),b2:Z(t.b2,"Batter 2"),r:Math.max(0,H(t.r)),b:Math.max(0,H(t.b))}}function Np(t){return!t||typeof t!="object"?null:{i:H(t.i,1)===2?2:1,k:Rt(t.k||"R"),o:Math.max(1,H(t.o,1)),b:Z(t.b,"Bowler"),r:Math.max(0,H(t.r)),w:Math.max(0,H(t.w)),m:t.m?1:0,t:Math.max(0,H(t.t)),wt:Math.max(0,H(t.wt)),c:Array.isArray(t.c)?t.c.map(String).slice(0,14):[]}}function Ur(t={},e={}){const n=Math.max(1,Math.min(50,H(e.oversLimit??t.overs,20)||20)),r=Z(t.opponent,"Opponent");let a=Z(e.battingSide);const i=Z(e.tossWinner??t.tossWinner).toUpperCase(),s=Z(e.tossDecision??t.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=Rt(a),l=Mi(t.ourScore,t.ourOvers,t.ourWickets,t.ourExtras),c=Mi(t.oppScore,t.oppOvers,t.oppWickets,t.oppExtras),d=H(e.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=H(e.target,d===2?o==="R"?c.r+1:l.r+1:0),m=Z(e.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),u=Z(e.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),b=Z(e.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),S={R:[],O:[]},g={R:[],O:[]};m&&S[o].push({n:m,r:0,b:0,f4:0,f6:0,out:"not out"}),u&&u.toLowerCase()!==m.toLowerCase()&&S[o].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"});const y=on(o);return b&&g[y].push({n:b,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:p,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:m,nstr:u,bwl:b,s:{R:l,O:c},pt:{r:0,b:0,b1:m,b2:u},co:[],cor:0,cow:0,rb:[],bt:S,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:Z(e.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function bo(t={}){var r,a,i,s,o,l,c,d,p,m,u,b,S,g,y,$,w,M,P,C,O,R;if(!t||typeof t!="object")return null;const n=String(t.partnerships||"").match(fo);if(!n)return null;try{const E=JSON.parse(n[1]);if(!E||typeof E!="object")return null;const N=Ur(t,{innings:E.inn,battingSide:E.bat,oversLimit:E.ov??t.overs,target:E.tgt,tossWinner:E.tw,tossDecision:E.td,striker:E.str,nonStriker:E.nstr,bowler:E.bwl,lastEvent:E.ev}),q=((r=E.s)==null?void 0:r.R)||{},x=((a=E.s)==null?void 0:a.O)||{};return N.s={R:{r:H(q.r,N.s.R.r),w:H(q.w,N.s.R.w),b:H(q.b,N.s.R.b),x:{wd:H((i=q.x)==null?void 0:i.wd),nb:H((s=q.x)==null?void 0:s.nb),b:H((o=q.x)==null?void 0:o.b),lb:H((l=q.x)==null?void 0:l.lb),p:H((c=q.x)==null?void 0:c.p)}},O:{r:H(x.r,N.s.O.r),w:H(x.w,N.s.O.w),b:H(x.b,N.s.O.b),x:{wd:H((d=x.x)==null?void 0:d.wd),nb:H((p=x.x)==null?void 0:p.nb),b:H((m=x.x)==null?void 0:m.b),lb:H((u=x.x)==null?void 0:u.lb),p:H((b=x.x)==null?void 0:b.p)}}},N.pt={r:H((S=E.pt)==null?void 0:S.r),b:H((g=E.pt)==null?void 0:g.b),b1:Z((y=E.pt)==null?void 0:y.b1,N.str),b2:Z(($=E.pt)==null?void 0:$.b2,N.nstr)},N.co=Array.isArray(E.co)?E.co.map(String).slice(-14):[],N.cor=H(E.cor),N.cow=H(E.cow),N.rb=Array.isArray(E.rb)?E.rb.map(String).slice(-30):[],N.bt={R:Array.isArray((w=E.bt)==null?void 0:w.R)?E.bt.R.map(Ai).filter(Boolean).slice(0,12):N.bt.R,O:Array.isArray((M=E.bt)==null?void 0:M.O)?E.bt.O.map(Ai).filter(Boolean).slice(0,12):N.bt.O},N.bw={R:Array.isArray((P=E.bw)==null?void 0:P.R)?E.bw.R.map(Ri).filter(Boolean).slice(0,10):N.bw.R,O:Array.isArray((C=E.bw)==null?void 0:C.O)?E.bw.O.map(Ri).filter(Boolean).slice(0,10):N.bw.O},N.fw={R:Array.isArray((O=E.fw)==null?void 0:O.R)?E.fw.R.map(String).slice(0,10):[],O:Array.isArray((R=E.fw)==null?void 0:R.O)?E.fw.O.map(String).slice(0,10):[]},N.ph=Array.isArray(E.ph)?E.ph.map(Tp).filter(Boolean).slice(0,20):[],N.oh=Array.isArray(E.oh)?E.oh.map(Np).filter(Boolean).slice(0,100):[],N.oc=E.oc?1:0,N.ts=H(E.ts,Date.now()),N}catch{return null}}function Gt(t,e,n){const r=Z(n);if(!r)return null;const a=t.bt[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function Na(t,e,n){const r=Z(n);if(!r)return null;const a=t.bw[e];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function Lp(t){const e=ce(t),n=e.str;return e.str=e.nstr,e.nstr=n,e.ts=Date.now(),e}function cr(t,e,n,r="RENAME"){var c,d;const a=Z(n);if(!a)return ce(t);const i=ce(t),s=Rt(i.bat),o=on(s),l=String(e||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&p){const m=i.bt[s].find(u=>u.n.toLowerCase()===p.toLowerCase());m&&(m.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===p.toLowerCase()&&(i.pt.b1=a),(d=i.pt)!=null&&d.b2&&i.pt.b2.toLowerCase()===p.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(u=>{u.k===s&&u.b1.toLowerCase()===p.toLowerCase()&&(u.b1=a),u.k===s&&u.b2.toLowerCase()===p.toLowerCase()&&(u.b2=a)})}l==="STR"?i.str=a:i.nstr=a,Gt(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const p=i.bwl;if(r==="RENAME"&&p){const m=i.bw[o].find(u=>u.n.toLowerCase()===p.toLowerCase());m&&(m.n=a),(i.oh||[]).forEach(u=>{u.k===s&&u.b.toLowerCase()===p.toLowerCase()&&(u.b=a)})}i.bwl=a,Na(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function Dp(t,{who:e="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=ce(t),i=Rt(a.bat),s=String(e||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=Z(r,"retired hurt"))}const l=Z(n);return l&&Gt(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function Ip(t,e,n){const r=Math.max(0,H(t));return n?e==="WD"?r>0?`W+${1+r}wd`:"W+wd":e==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":e==="WD"?`${1+r}wd`:e==="NB"?`${1+r}nb`:e==="B"?`${Math.max(1,r)}b`:e==="LB"?`${Math.max(1,r)}lb`:e==="PEN"?`${Math.max(1,r)}pen`:String(r)}function gn(t,{runs:e=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:p="",commentary:m=""}={}){const u=ce(t),b=Rt(u.bat),S=on(b);d&&(u.str=Z(d)),p&&(u.nstr=Z(p)),c&&(u.bwl=Z(c));const g=u.s[b],y=Gt(u,b,u.str),$=Gt(u,b,u.nstr),w=Na(u,S,u.bwl),M=String(n||"NONE").toUpperCase(),P=Math.max(0,Math.min(12,Math.floor(Number(e)||0))),C=M==="WD",O=M==="NB",R=M==="B",E=M==="LB",N=M==="PEN",q=!C&&!O&&!N;let x=P,j=0,X=0,A=0,B=0;if(N){const tt=Math.max(1,P||5);x=tt,g.x.p=H(g.x.p)+tt}else if(C)B=1+P,x=B,A=B,g.x.wd+=B;else if(O)B=1,x=1+P,j=r?0:P,X=1,A=1+(r?0:P),g.x.nb+=1,r&&P>0&&(g.x.b+=P);else if(R){const tt=Math.max(1,P);x=tt,X=1,g.x.b+=tt}else if(E){const tt=Math.max(1,P);x=tt,X=1,g.x.lb+=tt}else x=P,j=P,X=1,A=P;g.r+=x,q&&(g.b+=1),u.pt.r+=x,q&&(u.pt.b+=1),u.pt.b1||(u.pt.b1=u.str),u.pt.b2||(u.pt.b2=u.nstr),y&&(y.r+=j,y.b+=X,j===4&&(y.f4+=1),j===6&&(y.f6+=1)),w&&(w.r+=A,q&&(w.b+=1));const T=R||E?Math.max(1,P):N?Math.max(1,P||5):P,_=Ip(T,M,a);u.co.push(_),u.cor=H(u.cor)+x,a&&(u.cow=H(u.cow)+1),u.oc=0;const L=$t(g.b),D=u.str||"Batter",Y=u.nstr||"Batter 2",K=u.bwl||"Bowler",J=Z(s);let et=D;if(a){g.w=Math.min(10,g.w+1);const tt=Z(i,"b").toLowerCase(),mt=/run\s*out/i.test(tt),kt=/retire/i.test(tt),U=mt&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";et=U==="NSTR"?Y:D;const F=U==="NSTR"?$:y;w&&!mt&&!kt&&(w.w+=1),F&&(kt?F.out="retired out":mt?F.out=J?`run out (${J})`:"run out":tt==="c&b"||/c\s*&\s*b/i.test(tt)?F.out=`c & b ${K}`:/caught|^c$/i.test(tt)?F.out=J?`c ${J} b ${K}`:`c sub b ${K}`:/lbw/i.test(tt)?F.out=`lbw b ${K}`:/stump|^st$/i.test(tt)?F.out=J?`st ${J} b ${K}`:`st b ${K}`:/hit/i.test(tt)?F.out=`hit wicket b ${K}`:F.out=`b ${K}`),u.fw[b].push(`${g.r}-${g.w} (${et}, ${L} ov)`),u.ph=u.ph||[],u.ph.push({i:u.inn,k:b,w:g.w,b1:u.pt.b1||D,b2:u.pt.b2||Y,r:u.pt.r,b:u.pt.b});const G=Z(l);if(U==="NSTR"?(u.nstr=G,G&&Gt(u,b,G)):(u.str=G,G&&Gt(u,b,G)),P%2===1&&u.str&&u.nstr){const z=u.str;u.str=u.nstr,u.nstr=z}u.pt={r:0,b:0,b1:u.str||"Batter 1",b2:u.nstr||"Batter 2"}}else if(P%2===1&&u.str&&u.nstr){const tt=u.str;u.str=u.nstr,u.nstr=tt}const at=m?Z(m):a?`WICKET! ${et} out (${L} ov)`:N?`Penalty +${x} runs`:C?`Wide ball${P>0?` + ${P}`:""} (${B} extra${B>1?"s":""})`:O?`No ball + ${P} run${P===1?"":"s"}`:R?`${T} Bye${T>1?"s":""}`:E?`${T} Leg Bye${T>1?"s":""}`:P===6?`SIX! ${D} hits 6 off ${K}`:P===4?`FOUR! ${D} hits 4 off ${K}`:P===0?`Dot ball · ${K} to ${D}`:`${P} run${P===1?"":"s"} · ${D}`;if(u.rb.push(`${L}|${_}|${D}|${K}|${at.slice(0,60)}`),u.rb.length>30&&(u.rb=u.rb.slice(-30)),u.ev=`${L} · ${at}`,q&&g.b>0&&g.b%6===0){const tt=Math.floor(g.b/6),mt=u.co.slice(),kt=mt.length>=6&&H(u.cor)===0;if(kt&&w&&(w.m+=1),u.oh=u.oh||[],u.oh.push({i:u.inn,k:b,o:tt,b:K,r:H(u.cor),w:H(u.cow),m:kt?1:0,t:g.r,wt:g.w,c:mt.slice(0,14)}),u.str&&u.nstr){const U=u.str;u.str=u.nstr,u.nstr=U}u.co=[],u.cor=0,u.cow=0,u.oc=1}return u.ts=Date.now(),u}function Bp(t,{striker:e="",nonStriker:n="",bowler:r=""}={}){const a=ce(t),i=Rt(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:H(a.cor),w:H(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=on(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=Z(e),a.nstr=Z(n),a.bwl=Z(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&Gt(a,o,a.str),a.nstr&&Gt(a,o,a.nstr),a.bwl&&Na(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function Fr(t){return H(t==null?void 0:t.wd)+H(t==null?void 0:t.nb)+H(t==null?void 0:t.b)+H(t==null?void 0:t.lb)+H(t==null?void 0:t.p)}function Op(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bt[a]||[],o=t.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=Rt(t.bat),d=s.map(u=>{const b=u.b>0?(u.r/u.b*100).toFixed(1):"0.0",S=c===a&&t.str&&u.n.toLowerCase()===t.str.toLowerCase()?"*":"";return`${u.n}${S} — ${u.r} (${u.b}b, ${u.f4}×4, ${u.f6}×6, SR ${b}) [${u.out}]`}),p=Fr(o.x),m=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${p} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${m})`),n.push(`[${i} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",e.toUpperCase()),n.join(`

`).slice(0,7900)}function Up(t,e="Opponent"){const n=[],r=(a,i)=>{const s=t.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=$t(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",e.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Fp(t,e="Opponent"){var r,a;const n=[];return(r=t.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${t.fw.R.join(`
`)}`),(a=t.fw.O)!=null&&a.length&&n.push(`[${e.toUpperCase()} FOW]
${t.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function qp(t){var i,s,o;const e=[];(t.str||t.nstr)&&e.push(`${t.str||"Batter 1"} & ${t.nstr||"Batter 2"}: ${t.pt.r} (${t.pt.b} balls)`),t.ev&&e.push(t.ev);const n=e.join(`
`),r=ce(t);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function Ei(t={},e,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=Z(t.opponent,"Opponent"),o=e.s.R,l=e.s.O,c=Fr(o.x),d=Fr(l.x),p={overs:e.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:$t(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:$t(l.b),oppWickets:l.w,oppExtras:d,batting:Op(e,s),bowling:Up(e,s),fow:Fp(e,s),partnerships:qp(e),updatedMs:Date.now()};if(e.tw&&(p.tossWinner=e.tw==="OPP"?"OPPONENT":"RDM"),e.td&&(p.tossDecision=e.td==="BOWL"?"BOWLING":"BATTING"),n){let m=Z(r),u=Z(a);m||(o.r>l.r?(m="RDM WON",u||(u=Rt(e.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(m="RDM LOST",u||(u=Rt(e.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):m="TIE"),p.result=m,u&&(p.margin=u),i!==void 0&&(p.potm=Z(i))}return p}function Re(t={}){var tt,mt,kt,U,F,G;const e=Z(t.opponent,"Opponent"),n=bo(t),r=Math.max(1,H((n==null?void 0:n.ov)??t.overs,20)||20),a=r*6,i=Or(t.ourScore,t.ourWickets),s=Or(t.oppScore,t.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:Br(t.ourOvers),x:{wd:H(t.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:Br(t.oppOvers),x:{wd:H(t.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?Rt(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,p=c==="R"?l:o,m=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),u=(n==null?void 0:n.tgt)||(m===2&&p.r>0?p.r+1:0),b=c==="R"?"RDM":e,S=c==="R"?e:"RDM",g=d.b>0?d.r/(d.b/6):0,y=Math.max(0,a-d.b),$=Math.max(0,10-d.w);let w=0,M=0,P="",C="",O="neutral",R=50,E=d.b>0?Math.round(g*r):r*8;E=Math.max(d.r,E);const N=a>0?d.b/a:0,q=N<=.3?"Powerplay":N<=.75?"Middle Overs":"Death Overs";if(m===2&&u>0)if(w=Math.max(0,u-d.r),M=y>0?w/(y/6):w>0?99.99:0,w===0)P=`${b} reached the target of ${u}!`,C=`${b} Winning Target Achieved`,O=c==="R"?"win":"loss",R=c==="R"?98:2;else if(y===0||$===0)P=`${S} defend ${u-1} · Short by ${w} run${w===1?"":"s"}`,C=`${S} Ahead at Close`,O=c==="R"?"loss":"win",R=c==="R"?5:95;else{P=`${b} need ${w} run${w===1?"":"s"} from ${y} ball${y===1?"":"s"} · RRR ${M.toFixed(2)}`;const z=(g||M)-M,Q=($-5)*4.5,nt=Math.max(6,Math.min(94,Math.round(50+z*9+Q)));R=c==="R"?nt:100-nt,M<=6.5&&$>=5?(C=`${b} in Control · Easy Chase`,O=c==="R"?"win":"loss"):z>=.75&&$>=4?(C=`${b} Ahead of Required Rate`,O=c==="R"?"win":"loss"):M>12||$<=2?(C=`${S} on Top · Steep Ask (${M.toFixed(2)} RPO)`,O=c==="R"?"loss":"win"):(C=`Tight Finish · ${M.toFixed(2)} RPO Required`,O="neutral")}else{P=`${b} ${d.r}/${d.w} (${$t(d.b)} / ${r} ov) · Proj ${E}`;const Q=(g||0)-7.5,nt=Math.max(15,Math.min(85,Math.round(50+Q*5+($-6)*3)));R=c==="R"?nt:100-nt,g>=9&&$>=5?(C=`${q} Acceleration · Projected ${E}`,O=c==="R"?"win":"loss"):d.w>=5&&N<.6?(C=`Rebuilding Under Pressure · ${$} wkts left`,O=c==="R"?"loss":"win"):(C=`${q} · Current Rate ${g.toFixed(2)} RPO`,O="neutral")}const x=((n==null?void 0:n.rb)||[]).map(z=>{const Q=String(z).split("|");return{over:Q[0]||"",code:Q[1]||"",batter:Q[2]||"",bowler:Q[3]||"",text:Q[4]||""}}),j=z=>{const nt=String(z||"").toLowerCase().match(/(\d+)/);return nt?Number(nt[1]):0},X=x.slice(-6),A=x.slice(-12),B=X.reduce((z,Q)=>z+j(Q.code),0),T=A.reduce((z,Q)=>z+j(Q.code),0),_=X.filter(z=>z.code.startsWith("W")).length,L=((mt=(tt=n==null?void 0:n.bt)==null?void 0:tt[c])==null?void 0:mt.find(z=>z.n.toLowerCase()===(n.str||"").toLowerCase()))||null,D=((U=(kt=n==null?void 0:n.bt)==null?void 0:kt[c])==null?void 0:U.find(z=>z.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,Y=on(c),K=((G=(F=n==null?void 0:n.bw)==null?void 0:F[Y])==null?void 0:G.find(z=>z.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,J=(n==null?void 0:n.oh)||[],et=J.length?J[J.length-1]:null,at=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:m,batKey:c,battingTeam:b,bowlingTeam:S,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${$t(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${$t(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:M,rrrText:M>0?M.toFixed(2):"—",target:u,runsNeeded:w,ballsRemaining:y,wicketsInHand:$,projectedScore:E,phase:q,equation:P,verdict:C,tone:O,rdmMomentumPct:R,oppMomentumPct:100-R,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:at,lastCompletedOver:et,overHistory:J,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:x,last6Runs:B,last6Wkts:_,last12Runs:T,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:L,nonStrikerRow:D,bowlerRow:K,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Wp(t,e="Opponent"){var B;const n=Array.isArray(t==null?void 0:t.overHistory)?t.overHistory.slice():[],r=t==null?void 0:t.live,a=(t==null?void 0:t.batKey)||"R",i=a==="R"?t.rSide:t.oSide,s=n.map(T=>({...T}));r&&((B=r.co)!=null&&B.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:H(r.cor),w:H(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(T=>T.k==="R").sort((T,_)=>T.o-_.o),l=s.filter(T=>T.k==="O").sort((T,_)=>T.o-_.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,d=c===o?"RDM":e,p=Math.max(12,...c.map(T=>T.r)),m=520,u=158,b=28,S=24,g=16,y=m-b-12,$=u-S-g,w=Math.max(12,Math.min(34,y/Math.max(1,c.length))),M=Math.max(3,Math.min(8,w*.22)),P=Math.max(8,w-M),C=c.map((T,_)=>{const L=b+_*w+M*.5,D=Math.max(2,T.r/p*$),Y=g+$-D,K=T.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",J=T.w>0?`<circle cx="${(L+P/2).toFixed(1)}" cy="${Math.max(7,Y-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(L+P/2).toFixed(1)}" y="${Math.max(10,Y-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${T.w}</text>`:"";return`
      <rect x="${L.toFixed(1)}" y="${Y.toFixed(1)}" width="${P.toFixed(1)}" height="${D.toFixed(1)}" rx="3" fill="${K}" opacity="0.9"></rect>
      <text x="${(L+P/2).toFixed(1)}" y="${(g+$+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${T.o}</text>
      ${J}
    `}).join(""),O=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${m} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${b}" y1="${g}" x2="${b}" y2="${g+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${b}" y1="${g+$}" x2="${m-8}" y2="${g+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${b-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${p}</text>
        <text x="${b-4}" y="${g+$*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(p/2)}</text>
        <text x="${b-4}" y="${g+$}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${C}
      </svg>
    </div>
  `,R=Math.max(1,...o.map(T=>T.o),...l.map(T=>T.o)),E=Math.max(20,...o.map(T=>T.t),...l.map(T=>T.t)),N=T=>{if(!T.length)return"";const _=[[b,g+$]];return T.forEach(L=>{const D=b+L.o/R*(y-8),Y=g+$-L.t/E*$;_.push([D,Y])}),_.map(L=>`${L[0].toFixed(1)},${L[1].toFixed(1)}`).join(" ")},q=N(o),x=N(l),j=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+e+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${m} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${b}" y1="${g}" x2="${b}" y2="${g+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${b}" y1="${g+$}" x2="${m-8}" y2="${g+$}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${b-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${E}</text>
        <text x="${b-4}" y="${g+$*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(E/2)}</text>
        <text x="${b-4}" y="${g+$}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${q?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${q}"/>`:""}
        ${x?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${q?"5 3":""}" points="${x}"/>`:""}
      </svg>
    </div>
  `,A=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...s].reverse().map(T=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${T.k==="R"?"RDM":e} · Ov ${T.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${T.b||"Bowler"} · ${T.r}r, ${T.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(T.c||[]).map(_=>`<span class="ballChip ${_.startsWith("W")?"is-wicket":_==="4"?"is-four":_==="6"?"is-six":/wd|nb|b|lb|pen/i.test(_)?"is-extra":""}">${_}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${T.t}/${T.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${O}${j}${A}`}function Hp(t={},e=null){const n=e||Re(t),r=Z(t.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,t.date||t.venueName||t.venue?`📅 ${[t.date,t.venueName||t.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",t.result?`🏆 *Result:* ${t.result}${t.margin?" "+t.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.r-d.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.w-d.w||d.r-p.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${$t(d.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const La=[{id:"crimson",label:"RDM Crimson",desc:"Official Mineral Chalk & RDM Crimson",swatches:["#F6F5F0","#FFFFFF","#C81E25"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night Carbon & Championship Gold",swatches:["#070A0F","#0F141D","#DC2626"]},{id:"royal",label:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]}],v={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:jp(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},rt=[];function yo(){return{screen:v.screen,publicTab:v.publicTab,matchesSubTab:v.matchesSubTab,detailPlayerId:v.detailPlayerId,morePage:v.morePage,adminTab:v.adminTab,playerAuthSelectedId:v.playerAuthSelectedId}}function Vp(t,e){return t&&e&&t.screen===e.screen&&t.publicTab===e.publicTab&&t.matchesSubTab===e.matchesSubTab&&t.detailPlayerId===e.detailPlayerId&&t.morePage===e.morePage&&t.adminTab===e.adminTab&&t.playerAuthSelectedId===e.playerAuthSelectedId}function we(t){return t.screen==="playerDetail"&&t.detailPlayerId?`#player-${t.detailPlayerId}`:t.screen==="subpage"?`#section-${t.morePage}`:t.screen==="playerPortal"&&v.portalPlayerId?`#portal-${v.portalPlayerId}`:t.screen==="playerAuth"?"#player-login":t.screen==="portalAuth"?"#portal-verify":t.screen==="admin"?`#admin-${t.adminTab}`:`#${t.publicTab||"home"}`}function Da(t){v.screen=t.screen,v.publicTab=t.publicTab||"home",v.matchesSubTab=t.matchesSubTab||"fixtures",v.detailPlayerId=t.detailPlayerId||null,v.morePage=t.morePage||"news",v.adminTab=t.adminTab||"overview",t.playerAuthSelectedId&&(v.playerAuthSelectedId=t.playerAuthSelectedId),v.drawerOpen=!1,V(),window.scrollTo({top:0,behavior:"auto"})}function it(t,{push:e=!0,replace:n=!1}={}){if(t.screen==="admin"&&(ot()||(t={...t,screen:"portalAuth"})),t.screen==="playerPortal"){const i=t.portalPlayerId||v.portalPlayerId||Xt();!i||!Ee(i)&&!ot()?t={screen:"playerAuth",playerAuthSelectedId:i||v.playerAuthSelectedId||"RDM001"}:(v.portalMode="player",v.portalPlayerId=i)}t.screen,t.screen;const r={...yo(),...t},a=rt[rt.length-1];if(!Vp(a,r)){if(n&&rt.length>0){rt[rt.length-1]=r;try{window.history.replaceState({rdmIdx:rt.length-1},"",we(r))}catch{}}else if(e||rt.length===0){rt.push(r),rt.length>24&&rt.shift();try{window.history.pushState({rdmIdx:rt.length-1},"",we(r))}catch{}}}Da(r)}function Ht(t){v.drawerOpen=!!t;const e=document.getElementById("drawerOverlay");if(e){const n=e.querySelector(".drawerPanel");n&&(n.style.transform=""),e.classList.remove("dragging"),e.classList.toggle("open",v.drawerOpen),e.setAttribute("aria-hidden",v.drawerOpen?"false":"true")}else V()}function go(){if(vr())return Yi(),!0;if(v.drawerOpen)return Ht(!1),!0;if(rt.length>1){rt.pop();const t=rt[rt.length-1];try{window.history.replaceState({rdmIdx:rt.length-1},"",we(t))}catch{}return Da(t),!0}return!1}function vo(t){return t==="copper"||t==="leather"||t==="turf"||t==="azure"||t==="alabaster"||t==="daylight"?"crimson":t==="carbon"||t==="night"?"floodlight":La.some(e=>e.id===t)?t:"crimson"}function jp(){try{const t=localStorage.getItem("rdm-app-theme")||"crimson",e=vo(t);return e!==t&&localStorage.setItem("rdm-app-theme",e),e}catch{return"crimson"}}function wo(t){var e;return((e=La.find(n=>n.id===t))==null?void 0:e.label)||"RDM Crimson"}function Fe(t){const e=vo(t);v.theme=e,document.documentElement.setAttribute("data-theme",e);try{localStorage.setItem("rdm-app-theme",e)}catch{}Bi(e),V()}function dt(){return f.brandLogo||W.logoPath}function Fn(){return gt(f.apkDownloadUrl)||W.apkDownloadUrl}function Gp(){return gt(f.apkReleasesUrl)||W.apkReleasesUrl}function qn(){return String(f.nativeVersionName||f.appVersion||st.versionName||W.appVersion||"1.3.1").replace(/^v/i,"")}function Ne(t){const e=Wr(t,dt()),n=e===dt()||e===W.logoPath;return{src:e,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Dt(t){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[t]||""}function Qn(t){return{home:Dt("home"),squad:Dt("squad"),matches:Dt("matches"),gallery:Dt("gallery"),more:Dt("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[t]||""}function Ut({title:t="RDM Official",showBack:e=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=e?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,s=r||"";return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${i}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h(dt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            <span class="topBrandText">${h(t)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${a.map(([o,l])=>`
              <button type="button" class="topNavLink ${v.screen==="public"&&v.publicTab===o?"active":""}" data-public-tab="${o}">${l}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${s?`<div class="topBarActions">${s}</div>`:""}
      </div>
    </header>
  `}function zp(){const t=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"],["download","Get Android App"]],e=Vi(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${e?`My Portal · ${h(k(e.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${ot()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${v.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${v.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h(dt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${t.map(([a,i])=>`
            <button type="button" class="drawerNavBtn ${v.screen==="subpage"&&v.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${Qn(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(wo(v.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Wn(){const t=Vi();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h(dt())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
          <div>
            <strong>${h(k(W.orgName))}</strong>
            <span>${h(W.location)} · Est. ${h(W.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${h(W.captainContactUrl)}">WhatsApp Captain ↗</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${t?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function So(t="player"){const e=t==="admin";return`
    <footer class="portalSingleFooter" aria-label="${e?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h(dt())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
          <div>
            <strong>${e?"RDM Admin Console":"RDM Player Profile"}</strong>
            <span>One Team · One Dream · One Domination</span>
          </div>
        </div>
        <div class="portalSingleFooterActions">
          <button type="button" class="btnSecondary btnSm" data-portal-public="1"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg><span>Public View</span></button>
          <button type="button" class="btnSecondary btnSm" data-pick-theme="1"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 6.34 1.41-1.41M17.66 6.34l1.41-1.41"/></svg><span>Theme</span></button>
        </div>
      </div>
    </footer>
  `}function Kp(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([e,n])=>`
          <button type="button" class="navTabBtn ${v.screen==="public"&&v.publicTab===e?"active":""}" data-public-tab="${e}" aria-current="${v.screen==="public"&&v.publicTab===e?"page":"false"}">
            <span class="navIconPill">${Dt(e)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function $o(t,{compact:e=!1}={}){if(!t||!t.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=t.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(k).join(" · "),a=[n.result,n.margin].filter(Boolean).map(k).join(" · ")||k(n.note||"Completed Match"),i=n.potm?mo(n.potm,f.players):null,s=k(i?i.name:n.potm||""),o=tn((i==null?void 0:i.image)||"",dt()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${h(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        ${Ze(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${Ta("Player of the Match")}
        <strong>${h(s)}</strong>
        ${i!=null&&i.role?`<small>${h(k(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${h(t.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${h(k(n.opponent||"Opponent"))}</h3>
        </div>
      </div>
      ${r?`<p class="spotlightMeta num">${h(r)}</p>`:""}
      ${l}
      ${n.ourScore||n.oppScore?`
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${h(n.ourScore||"—")}${n.ourOvers?` (${h(n.ourOvers)} ov)`:""}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${h(k(n.opponent||"Opponent"))}</span>
            <strong class="num">${h(n.oppScore||"—")}${n.oppOvers?` (${h(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${h(a)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${e?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function Yp(){const t=ho(f.matches),n=Ca(f.players,f.stats,f.matches,f.achievements).bestPlayer;let r="";if(n){const a=tn(n.p.image,dt()),i=n.potmCount>0?Ze(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?Ta(`${n.potmCount}× Player of the Match`):"",o=Mt[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${h(a.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${i}
          </div>
          <div class="mvpIdentity">
            <small class="num">${h(n.p.id)} · ${h(o)} · ${h(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${h(k(n.p.name))}</h3>
            <b>${h(k(n.p.role))}</b>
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
          <button type="button" class="btnSecondary btnSm" data-open-player="${h(n.p.id)}">View Profile</button>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(n.p.id)}">Compare Players</button>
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
        ${$o(t,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Xp(){const t=f.matches.find(d=>Pt(d)==="LIVE"),e=t||f.matches.find(d=>Pt(d)==="UPCOMING"),n=f.matches.find(d=>Pt(d)==="COMPLETED"),r=f.updates.find(d=>d.pinned)||f.updates[0],a=f.news.find(d=>d.pinned)||f.news[0],i=r||a,s=f.players.find(d=>d.id==="RDM001")||f.players[0],o=f.players.find(d=>d.id==="RDM003"),l=f.players.find(d=>d.id==="RDM006"),c=[s,o,l].filter(Boolean);return`
    ${f.loadError?`<div class="infoBanner"><span>${h(f.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${h(W.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(W.founded)}</span>
              <h1 class="heroDisplayTitle">${h(W.orgName)}</h1>
              <p>${h(W.motto)}</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroBannerMeta">
              <span>${h(W.locationLabel)}</span>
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
        <span class="kpiIconBox" aria-hidden="true">${Dt("squad")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div>
          <strong class="kpiValue num">${f.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Qn("honours")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div>
          <strong class="kpiValue num">${f.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Dt("matches")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div>
          <strong class="kpiValue num">${f.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Dt("gallery")}</span>
      </button>
    </section>

    <div class="homeSplitGrid">
      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">${t?'<span class="liveTagInline"><span class="liveStreamDot"></span>Live Match</span>':"Match Centre"}</span>
              <h2 class="sectionTitle">${t?"Live Match &amp; Strategy":e?"Upcoming Fixture":n?"Recent Match":"Match Schedule"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-public-tab="matches">Matches ›</button>
          </div>
          ${e||n?_o(e||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${i?h(k(i.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${i?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(k(i.text||""))}</p>
            ${i.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${h(i.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${r!=null&&r.url&&gt(r.url)?`
          <div style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(gt(r.url))}">Open Link ↗</button>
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
        ${c.map(d=>{const p=Ne(d.image);return`
            <button type="button" class="leaderCard" data-open-player="${h(d.id)}">
              <img class="${p.cls}" src="${h(p.src)}" alt="${h(d.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
              <div>
                <div class="leaderCardMeta">${h(k(d.role))}</div>
                <div class="leaderCardTitle">${h(k(d.name))}</div>
                ${d.detail?`<div class="leaderCardSub">${h(k(d.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${Yp()}
  `}function Hn(t){const e=String(t||"").trim(),n=e.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(e)&&(r+=" is-extra"),`<span class="${r}">${h(e)}</span>`}function _o(t){var m,u,b,S,g,y;const e=Pt(t),n=e==="LIVE",r=k(t.matchStatus||t.status||"Match"),a=[t.date,t.time,t.venueName||t.venue].filter(Boolean).map(k).join(" · "),i=t.potm?mo(t.potm,f.players):null,s=k(i?i.name:t.potm||""),o=i?tn(i.image,dt()):null,l=n||t.ourScore||t.oppScore||t.batting||t.bowling||t.partnerships?Re(t):null,c=!!(t._docId&&(n||l!=null&&l.hasLiveState||t.ourScore||t.oppScore||t.batting||t.bowling)),d=!!(ot()&&t._docId&&(n||e==="UPCOMING")),p=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${h(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${h(l.crrText)}${l.target>0?` · RRR ${h(l.rrrText)}`:` · ${h(l.phase)}`} · ${h(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${h(((m=l.live)==null?void 0:m.str)||((u=l.strikerRow)==null?void 0:u.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${h(((b=l.live)==null?void 0:b.nstr)||((S=l.nonStrikerRow)==null?void 0:S.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((g=l.live)==null?void 0:g.bwl)||((y=l.bowlerRow)==null?void 0:y.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${$t(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(Hn).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${h(k(t.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${h(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${h(a)}</div>`:""}
      ${t.ourScore||t.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${h(t.ourScore||"0/0")}${t.ourOvers?` (${h(t.ourOvers)})`:""}</span>
          <span>${h(k(t.opponent||"Opp"))}: ${h(t.oppScore||"0/0")}${t.oppOvers?` (${h(t.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${p}
      ${t.result||t.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(k(t.result?`${t.result}${t.margin?" · "+t.margin:""}`:t.note))}</p>`:""}
      ${t.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${Ze(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${Ta("Player of the Match")}
            <strong>${h(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${h(s)}</p>`:""}
      ${c||d?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${h(t._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${h(t._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Jp(){const t=v.squadQuery.trim().toLowerCase(),e=f.players.filter(n=>{const r=String(n.role||"").toUpperCase();return v.squadFilter==="ALL"||v.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||v.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||v.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?t?`${n.name} ${n.role} ${n.detail} ${n.id} ${Mt[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(t):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${f.players.length}</span> registered players</p>
      </div>
      <button type="button" class="btnSecondary btnSm" data-compare-players="">Compare Players</button>
    </div>

    <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h(v.squadQuery)}">

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${v.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="squadGrid">
        ${e.map(n=>{const r=Mt[n.id]||n.id,a=Ne(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${h(a.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${h(r)}${n.jersey?" · #"+h(n.jersey):""}</span>
                <h3>${h(k(n.name))}</h3>
                <div class="playerCardRole">${h(k(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${h(k(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Qp(t){const e=t.winPctNum===null?"":t.winPctNum>=50?" is-win":" is-loss",n=t.live>0?" is-live":"",r=t.totalFixtures>0?`${t.totalFixtures} Total Fixture${t.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${t.losses} Lost`];t.ties>0&&a.push(`${t.ties} Tied`),t.noResult>0&&a.push(`${t.noResult} NR`);const i=t.decided>0?`${t.wins} of ${t.decided} decided`:t.played>0?"No decided results yet":"Awaiting results",s=t.winPctNum===null?0:Math.min(100,Math.max(0,t.winPctNum)),o=t.live>0?`${t.live} Live`:String(t.upcoming),l=t.live>0?"Live & Upcoming":"Upcoming Fixtures",c=t.live>0?`${t.upcoming} Scheduled Next`:t.cancelled>0?`${t.cancelled} Cancelled`:"Scheduled Next",d=t.highestScore?t.highestScore.display:"—",p=t.highestScore?`vs ${k(t.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",m=t.recentTrend,u=m.filter(M=>M.code==="W").length,b=m.filter(M=>M.code==="L").length,S=m.filter(M=>M.code==="T").length,g=m.length?`Win / Loss Trend · Last ${m.length} Match${m.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",y=m.length?`${u}W · ${b}L${S?` · ${S}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",$=t.winStreak>0?"is-hot":"is-neutral",w=t.winStreak>0?`${t.winStreak}W`:t.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${t.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${h(r)}</small>
      </div>
      <div class="matchSummaryItem${t.wins>0?" is-win":""}">
        <strong class="num">${t.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${h(a.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${e}">
        <strong class="num">${h(t.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${s}%"></i></div>
        <small class="matchSummarySub">${h(i)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${h(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${h(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${h(d)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${h(p)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${h(g)}</span>
            <small class="matchSummarySub">${h(y)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${$}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${h(w)}</strong>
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
  `}function Zp(){let t="";if(v.matchesSubTab==="fixtures"){const e=po(f.matches),n=ho(f.matches),r=[["ALL","All",e.totalFixtures],["UPCOMING","Upcoming",e.upcoming],["LIVE","Live",e.live],["COMPLETED","Completed",e.played]],a=f.matches.filter(i=>{const s=Pt(i);return v.matchesStatusFilter==="ALL"||s===v.matchesStatusFilter});t=`
      ${Qp(e)}
      ${n?`<div style="margin-bottom:4px;">${$o(n,{compact:!1})}</div>`:""}
      ${f.matches.length?`
        <div class="filterRow">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${v.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${_o(i)}</article>`).join("")}</div>`:`<div class="emptyState">${f.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else v.matchesSubTab==="xi"?t=ko():t=xo();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures & Results"],["xi","Playing XI"],["tournaments","Tournaments & Records"]].map(([e,n])=>`<button type="button" class="segTab ${v.matchesSubTab===e?"active":""}" data-matches-sub="${e}">${n}</button>`).join("")}
    </div>
    ${t}
  `}function ko(){return f.lineups.length?`<div class="stackList">${f.lineups.map(t=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(k(t.title||"Playing XI"))}</h3>
      ${t.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(k(t.match))}</p>`:""}
      <div class="xiGrid num">
        ${(t.players||[]).map((e,n)=>{const r=f.players.find(i=>i.id===e),a=`${n+1}. ${k((r==null?void 0:r.name)||e)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${h(e)}">${h(a)}</button>`:`<div style="padding:6px 8px;">${h(a)}</div>`}).join("")}
      </div>
      ${(t.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${t.subs.map(e=>{var n;return h(k(((n=f.players.find(r=>r.id===e))==null?void 0:n.name)||e))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function xo(){return f.tournaments.length>0||f.records.length>0||f.opponents.length>0?`
    <div class="stackList">
      ${f.tournaments.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(k(e.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(k(e.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[e.season,e.position,e.venueName||e.venue].filter(Boolean).map(k).join(" · ")}</p>
          ${e.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${h(e.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${f.records.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(k(e.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(k(e.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(k(e.value||""))}${e.player?" · "+h(k(e.player)):""}</p>
        </article>
      `).join("")}
      ${f.opponents.map(e=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${h(k(e.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(e.played||0)} Played · ${Number(e.won||0)} Won · ${Number(e.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function th(){return`
    <div class="honoursGrid">
      ${f.honours.map(t=>{const e=t.image||dt(),n=!t.image||e===dt()||e===W.logoPath||/rdm-logo/i.test(e);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(e)}" data-zoom-cap="${h(`${t.year} · ${t.title} — ${t.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(e)}" alt="${h(t.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${h(t.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${h(k(t.title))}</h3>
            <p class="honourCardSub">${h(k(t.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function eh(){const t=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],e=f.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return v.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===v.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${t.map(n=>`<button type="button" class="segTab ${v.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(k(n))}</button>`).join("")}
    </div>

    ${e.length?`
      <div class="galleryGrid">
        ${e.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${h(n.image)}" alt="${h(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${h(k(n.album||"Memories"))}</strong>
              <span>${h(k(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${Qn("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${f.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function Po(){const t='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',e=i=>{const s=String(i||"").toLowerCase();return s.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':s.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':s.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':s.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':s.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},n=gt(W.captainContactUrl),r=new Set,a=[];return n&&(r.add(n.toLowerCase()),a.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${W.captainPhoneDisplay}`,actionLabel:"Message",url:n})),f.socials.forEach(i=>{const s=gt(i.url);if(!s||r.has(s.toLowerCase()))return;r.add(s.toLowerCase());const o=k(i.displayName||i.name||"Official Channel"),l=k(i.name||""),c=l&&l.toLowerCase()!==o.toLowerCase()?`Official ${l}`:"Official RDM Channel";a.push({iconKey:`${i.name||""} ${o}`,label:o,sub:c,actionLabel:"Open",url:s})}),`
    <div class="socialChannelList">
      ${a.map(i=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${e(i.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${h(i.label)}</strong>
              ${i.sub?`<span>${h(i.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${h(i.url)}"><span>${h(i.actionLabel)}</span>${t}</button>
        </article>
      `).join("")}
    </div>
  `}function nh(){const t=Ii();return`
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
          <h3 class="sectionTitle is-sub">Team Sections</h3>
        </div>
      </div>
      <div class="moreQuickGrid">
        ${[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"]].map(([n,r])=>`
          <button type="button" class="moreQuickTile" data-open-subpage="${n}">
            <span class="moreQuickIcon" aria-hidden="true">${Qn(n)}</span>
            <strong>${h(r)}</strong>
          </button>
        `).join("")}
      </div>
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Theme Studio</span>
          <h3 class="sectionTitle is-sub">Appearance &amp; Palette</h3>
          <p class="sectionSub">Active: ${h(wo(v.theme))}</p>
        </div>
      </div>
      <div class="themeGrid">
        ${La.map(n=>`
          <button type="button" class="themeChoiceRow ${v.theme===n.id?"active":""}" data-quick-theme="${n.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${n.swatches.map(r=>`<span style="background:${r}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${h(n.label)}</strong>
              <span>${h(n.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${v.theme===n.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </section>

    <section>
      <div class="sectionHeader" style="margin-bottom:10px;">
        <div>
          <span class="sectionKicker">Connect</span>
          <h3 class="sectionTitle is-sub">Official Channels &amp; Contact</h3>
        </div>
        <button type="button" class="btnGhost btnSm" data-open-subpage="socials">View All ›</button>
      </div>
      ${Po()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${h(qn())}${f.otaBuild?` · OTA #${f.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${zt()?`Installed Build v${h(f.nativeVersionName||st.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates ›</button>
          ${t?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function rh(){const t=f.players.find(o=>o.id===v.detailPlayerId);if(!t)return`
      ${Ut({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Wn()}
    `;const e=Ne(t.image),n=f.stats.find(o=>o.playerId===t.id),r=f.availability.find(o=>o.playerId===t.id),a=Mt[t.id]||t.id,i=(Array.isArray(t.socials)?t.socials:[]).filter(o=>gt((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${Ut({title:k(t.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${e.cls}" src="${h(e.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div>
          <span class="metaCode">${h(a)} · ${h(t.id)}${t.jersey?" · #"+h(t.jersey):""}</span>
          <h1 class="fullProfileName">${h(k(t.name))}</h1>
          <div class="fullProfileRole">${h(k(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(k(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(k(t.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${h(k(r.status))}</p>`:""}
        </div>
        <div class="rowActions" style="justify-content:center;">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(t.id)}">${Ee(t.id)||ot()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${t.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${h(k(t.bio))}</p>
        </section>
      `:""}

      <section class="surfaceCard">
        <span class="sectionKicker">Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Verified Career Statistics</h2>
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
            <span>Best: ${h(n.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
      </section>

      ${i.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${i.map((o,l)=>{const c=gt(typeof o=="string"?o:o.url),d=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(c)}">${h(k(d))} ↗</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${Wn()}
  `}function ah(){var r;const e={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[v.morePage]||"Team Info";let n="";if(v.morePage==="news")n=f.news.length?`<div class="stackList">${f.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(k(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(k(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(v.morePage==="updates")n=f.updates.length?`<div class="stackList">${f.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(k(a.category||"Official Update"))}${a.date?" · "+h(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(k(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(k(a.text||""))}</p>
            ${a.url&&gt(a.url)?`<div style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(gt(a.url))}">Open Link ↗</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(v.morePage==="xi")n=ko();else if(v.morePage==="records"){const i=Ca(f.players,f.stats,f.matches,f.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((r=i==null?void 0:i.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${i?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(k(i.p.name))}</strong> · ${i.mvpPoints} MVP Pts (${i.s.runs} Runs, ${i.s.wickets} Wkts, ${i.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(f.records.length?`<div class="stackList">${f.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(k(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(k(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(k(o.value||""))}${o.player?" · "+h(k(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(v.morePage==="tournaments")n=xo();else if(v.morePage==="honours")n=th();else if(v.morePage==="socials")n=Po();else if(v.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h(dt())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(W.founded)} · ${h(W.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(k(W.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${h(W.motto)}</p>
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
    `;else{const a=Ii(),i=Ge(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${zt()?`You are running the native RDM Official Android App (v${h(i.currentVersion)}${h(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(i.latestVersion)} ready — ${h(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${zt()?`Installed: v${h(i.currentVersion)} (Code ${Number(i.currentCode)||st.versionCode})${h(s)}`:`Web Version: v${h(i.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(i.latestVersion)} (Code ${Number(i.latestCode)||st.versionCode})</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${At()?i.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(i.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(i.latestVersion)})</button>`}
          <button type="button" class="${At()&&!i.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Ut({title:e,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(e)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${Wn()}
  `}function Mo(){return`
    ${Ut({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h(dt())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${v.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(v.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${v.loginBusy?"disabled":""}>
            ${v.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function Ao(){const t=f.players.length?f.players:[],e=t.find(s=>s.id===v.playerAuthSelectedId)||t[0]||null,n=(e==null?void 0:e.id)||v.playerAuthSelectedId||"RDM001",r=Ne(e==null?void 0:e.image),a=Mt[n]||n,i=v.playerAuthTab!=="firebase";return`
    ${Ut({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${h(r.src)}" alt="${h((e==null?void 0:e.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(a)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${e?h(k(e.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${e?h(k(e.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${i?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${i?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${i?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${i?"false":"true"}">Firebase Account</button>
        </div>

        ${v.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(v.playerLoginError)}</div>`:""}

        ${i?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${t.map(s=>{const o=Mt[s.id]||s.id;return`<option value="${h(s.id)}" ${s.id===n?"selected":""}>${h(k(s.name))} · ${h(s.id)} (${h(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${v.playerLoginBusy?"disabled":""}>
              ${v.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${v.playerLoginBusy?"disabled":""}>
              ${v.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function ih(){var c,d;const t=v.portalPlayerId||Xt();if(!t||!Ee(t)&&!ot())return Ao();const e=f.players.find(p=>p.id===t);if(!e)return`
      ${Ut({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=Ne(e.image),r=f.stats.find(p=>p.playerId===e.id),a=((c=f.availability.find(p=>p.playerId===e.id))==null?void 0:c.status)||"NOT SET",i=Mt[e.id]||e.id,s=(Array.isArray(e.socials)?e.socials:[]).map((p,m)=>typeof p=="string"?{name:`Social ${m+1}`,url:p}:{name:(p==null?void 0:p.name)||`Social ${m+1}`,url:(p==null?void 0:p.url)||""}).filter(p=>gt(p.url)),o=zr(e.id)||ee(),l=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${Ut({title:`${k(e.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">
      <div class="infoBanner">
        <span>${o?`Cloud Sync Active (${h(((d=f.user)==null?void 0:d.email)||"Verified")}) — Edits update Website &amp; Android App live.`:`Player Session Unlocked (${h(i)}) — Edits sync live to Website &amp; Android App.`}</span>
        ${o?"":'<div class="rowActions"><button type="button" class="btnSecondary btnSm" id="btnPlayerPortalVerify">Connect Sync</button></div>'}
      </div>

      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div>
          <span class="metaCode">${h(i)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
          <h1 class="fullProfileName">${h(k(e.name))}</h1>
          <div class="fullProfileRole">${h(k(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(k(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(k(e.nick))}</p>`:""}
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
            <h2 class="sectionTitle is-sub">My Match Availability</h2>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${h(k(a))}</p>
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
            <h2 class="sectionTitle is-sub">Personal Info &amp; Bio</h2>
          </div>
          <button type="button" class="btnPrimary btnSm" id="btnPortalEditProfile">Edit Info</button>
        </div>
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${e.jersey?"#"+h(e.jersey):"Not set"} · <strong>Nickname:</strong> ${e.nick?h(k(e.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${e.bio?h(k(e.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((p,m)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(k(p.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(p.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(gt(p.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${m}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Career Statistics</h2>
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
            <span>Best: ${h(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${So("player")}
  `}function sh(){if(!ot())return Mo();let t="";return v.adminTab==="overview"?t=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${f.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${f.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${f.news.length+f.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${f.gallery.length}</strong><span>Gallery Photos</span></div>
      </div>

      <div class="surfaceCard">
        <h3 class="sectionTitle is-sub" style="margin-bottom:12px;">Quick Admin Actions</h3>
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
            <span class="sectionKicker">APK Admin v${h(qn())} · ${ee()?"Firebase Cloud Sync Live":"Local Admin Unlocked"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">${ee()?"Every change published here saves to Firebase and updates Website, PWA, and all installed Android APKs in real time.":"APK Admin unlocked with password. Connect Firebase Cloud Sync once if live cloud rules require signed-in Firebase Admin Auth."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${ee()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
          </div>
        </div>
      </div>
    `:v.adminTab==="squad"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${f.players.map(e=>{var r;const n=((r=f.availability.find(a=>a.playerId===e.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${h(k(e.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(e.id)} · ${h(k(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${h(e.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${h(e.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${h(e.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${h(e.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:v.adminTab==="matches"?t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${f.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${f.matches.length?f.matches.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${h(k(e.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(k(e.matchStatus||e.status||"Match"))} · ${h(e.date||"Date TBA")}${e.ourScore||e.oppScore?` · ${h(e.ourScore||"0/0")} vs ${h(e.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${h(e._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No matches yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Playing XI (${f.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${f.lineups.length?f.lineups.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(k(e.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${h(k(e.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No lineups yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${f.tournaments.length+f.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...f.tournaments.map(e=>({_col:"Tournaments",_docId:e._docId,title:e.name||"Tournament",sub:[e.season,e.status,e.position].filter(Boolean).join(" · ")})),...f.records.map(e=>({_col:"TeamRecords",_docId:e._docId,title:e.title||"Record",sub:[e.value,e.player,e.season].filter(Boolean).join(" · ")}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(k(e.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(e._col)}${e.sub?" · "+h(k(e.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${h(e._col)}:${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${h(e._col)}:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No tournaments or records added yet.</p>'}
      </div>
    `:t=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">News &amp; Official Updates</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ News</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Update</button>
          </div>
        </div>
        ${[...f.news.map(e=>({...e,_col:"News"})),...f.updates.map(e=>({...e,_col:"Updates"}))].map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${e.pinned?"[Pinned] ":""}${h(k(e.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(e._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${h(e._col)}:${h(e._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${h(e._col)}:${h(e._docId)}:${e.pinned?"0":"1"}">${e.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${h(e._col)}:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${f.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${f.honours.length?f.honours.map(e=>{const n=e.image||dt(),r=!e.image||n===dt()||n===W.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(e.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${h(e.year||"")} · ${h(k(e.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(k(e.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${h(e._docId)}">Delete</button>
            </div>
          </div>`}).join(""):'<p class="sectionSub">No honours yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Gallery Photos (${f.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${f.gallery.length?f.gallery.map(e=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(e.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${h(k(e.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(k(e.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No gallery photos yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Social Channels</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
        ${f.socials.map(e=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(k(e.displayName||e.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(e.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${h(e._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${h(e._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${h(qn())} (Code ${h(String(f.appVersionCode||st.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Ut({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      ${ee()?"":`
        <div class="infoBanner">
          <span><strong>Local Admin Mode:</strong> Connect Firebase Cloud Sync once if deleting or saving records returns a permission error.</span>
          <button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebaseBanner">Connect Sync</button>
        </div>
      `}
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([e,n])=>`<button type="button" class="segTab ${v.adminTab===e?"active":""}" data-admin-tab="${e}">${n}</button>`).join("")}
      </div>
      ${t}
    </div>
    ${So("admin")}
  `}function oh(){let t="";return v.publicTab==="home"?t=Xp():v.publicTab==="squad"?t=Jp():v.publicTab==="matches"?t=Zp():v.publicTab==="gallery"?t=eh():t=nh(),`
    ${Ut({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${t}</div>
    ${Wn()}
    ${Kp()}
  `}function V(){const t=document.getElementById("appViewport");if(!t)return;let e="";if(v.screen==="playerDetail"?e=rh():v.screen==="subpage"?e=ah():v.screen==="playerPortal"?e=ih():v.screen==="playerAuth"?e=Ao():v.screen==="portalAuth"?e=Mo():v.screen==="admin"?e=sh():e=oh(),t.innerHTML=e+zp(),lh(),v.screen==="public"&&v.publicTab==="matches"&&v.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&Ep(n,po(f.matches))}}function lh(){var o,l,c,d,p,m,u,b,S,g,y,$,w,M,P,C,O,R,E,N,q,x,j,X,A,B,T;const t=_=>document.getElementById(_);(o=t("btnStepBack"))==null||o.addEventListener("click",()=>{go()||it({screen:"public",publicTab:"home"})}),(l=t("btnOpenDrawer"))==null||l.addEventListener("click",()=>{Ht(!0)});const e=t("drawerOverlay"),n=t("drawerPanel");if(e==null||e.addEventListener("click",_=>{_.target.id==="drawerOverlay"&&Ht(!1)}),e&&n){let _=0,L=0,D=!1;n.addEventListener("touchstart",K=>{!v.drawerOpen||K.touches.length!==1||(_=K.touches[0].clientX,L=0,D=!0,e.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",K=>{if(!D||K.touches.length!==1)return;const J=K.touches[0].clientX-_;L=Math.min(0,J),n.style.transform=`translateX(${L}px)`},{passive:!0});const Y=()=>{D&&(D=!1,e.classList.remove("dragging"),n.style.transform="",L<=-68&&Ht(!1))};n.addEventListener("touchend",Y,{passive:!0}),n.addEventListener("touchcancel",Y,{passive:!0})}(c=t("btnPickTheme"))==null||c.addEventListener("click",()=>{er({currentTheme:v.theme,onSelectTheme:Fe})}),document.querySelectorAll("[data-pick-theme]").forEach(_=>{_.addEventListener("click",()=>{er({currentTheme:v.theme,onSelectTheme:Fe})})}),(d=t("btnDrawerTheme"))==null||d.addEventListener("click",()=>{Ht(!1),er({currentTheme:v.theme,onSelectTheme:Fe})}),document.querySelectorAll("[data-quick-theme]").forEach(_=>{_.addEventListener("click",()=>Fe(_.dataset.quickTheme))}),(p=t("btnBrandHome"))==null||p.addEventListener("click",()=>{it({screen:"public",publicTab:"home"})}),(m=t("btnPortalPublicView"))==null||m.addEventListener("click",()=>{it({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(_=>{_.addEventListener("click",()=>{it({screen:"public",publicTab:"home"})})});const r=(_=null)=>{var D;Ht(!1);const L=Xt();if(_&&(Ee(_)||ot())){v.portalMode="player",v.portalPlayerId=_,it({screen:"playerPortal"});return}if(!_&&L){v.portalMode="player",v.portalPlayerId=L,it({screen:"playerPortal"});return}v.playerLoginError="",v.playerAuthSelectedId=_||v.playerAuthSelectedId||((D=f.players[0])==null?void 0:D.id)||"RDM001",it({screen:"playerAuth",playerAuthSelectedId:v.playerAuthSelectedId})};(u=t("btnOpenPlayerPortal"))==null||u.addEventListener("click",()=>r()),(b=t("btnFooterPlayerPortal"))==null||b.addEventListener("click",()=>r()),(S=t("btnDetailPlayerPortal"))==null||S.addEventListener("click",()=>{var L;const _=((L=t("btnDetailPlayerPortal"))==null?void 0:L.dataset.detailLoginPlayer)||v.detailPlayerId;r(_)});const a=()=>{Ht(!1),it({screen:ot()?"admin":"portalAuth",adminTab:"overview"})};(g=t("btnOpenAdminPortal"))==null||g.addEventListener("click",a),(y=t("btnFooterAdminPortal"))==null||y.addEventListener("click",a),($=t("btnDownloadLatestApk"))==null||$.addEventListener("click",()=>{const _=Ge();if(At()){To(_);return}Fi(_.apkUrl||Fn()),I(`Downloading RDM Official APK v${_.latestVersion}...`)}),(w=t("btnCheckAppUpdate"))==null||w.addEventListener("click",async()=>{var L;I("Checking for latest update...");const _=await gr();if(V(),(L=_==null?void 0:_.otaResult)!=null&&L.updated){I(`App updated silently to OTA v${_.otaResult.otaVersion||""}`);return}await $n(!0)}),(M=t("btnRetrySync"))==null||M.addEventListener("click",async()=>{await yt(),V()}),(P=t("btnInstallWebApp"))==null||P.addEventListener("click",async()=>{await Xo()&&(V(),I("App installed"))});const i=()=>{_e({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await ji(),v.drawerOpen=!1,v.portalMode="public",v.portalPlayerId=null,v.screen==="playerPortal"?it({screen:"playerAuth"},{replace:!0}):V(),I("Player profile locked")}})};(C=t("btnPlayerLogout"))==null||C.addEventListener("click",i),(O=t("btnMorePlayerLogout"))==null||O.addEventListener("click",i),(R=t("btnLogout"))==null||R.addEventListener("click",()=>{_e({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const _=v.portalMode==="admin";await Gi(),v.drawerOpen=!1,v.portalMode="public",v.portalPlayerId=null,_?it({screen:"portalAuth"},{replace:!0}):v.screen==="admin"?it({screen:"public",publicTab:"home"},{replace:!0}):V(),I("Signed out")}})}),(E=t("btnTogglePw"))==null||E.addEventListener("click",()=>{const _=t("loginPassword"),L=t("btnTogglePw");if(!_||!L)return;const D=_.type==="password";_.type=D?"text":"password",L.textContent=D?"Hide":"Show"}),(N=t("rdmPortalAuthForm"))==null||N.addEventListener("submit",async _=>{var D;_.preventDefault();const L=((D=t("loginPassword"))==null?void 0:D.value)||"";v.loginBusy=!0,v.loginError="",V();try{const Y=await yl(L);v.loginBusy=!1,I(Y.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),it({screen:"admin",adminTab:"overview"},{replace:!0})}catch(Y){v.loginBusy=!1;const K=String((Y==null?void 0:Y.code)||(Y==null?void 0:Y.message)||"");K==="INVALID_ADMIN_PASSWORD"||K==="PASSWORD_REQUIRED"?v.loginError="Incorrect Admin password. Please enter the correct password.":v.loginError="Unable to unlock Admin Panel. Please try again.",V()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(_=>{_.addEventListener("click",()=>{v.playerAuthTab=_.dataset.playerAuthTab==="firebase"?"firebase":"password",v.playerLoginError="",V()})}),(q=t("playerLoginSelect"))==null||q.addEventListener("change",_=>{const L=String(_.target.value||"RDM001").toUpperCase();v.playerAuthSelectedId=L,v.playerLoginError="";const D=f.players.find(Y=>Y.id===L);if(D){const Y=Ne(D.image),K=t("playerLoginAvatar");K&&(K.src=Y.src,K.className=Y.cls,K.alt=D.name);const J=t("playerLoginMeta");J&&(J.textContent=`${Mt[D.id]||D.id} · ${D.id}`);const et=t("playerLoginTitle");et&&(et.textContent=k(D.name));const at=t("playerLoginRole");at&&(at.textContent=k(D.role))}}),(x=t("btnTogglePlayerPw"))==null||x.addEventListener("click",()=>{const _=t("playerLoginPassword"),L=t("btnTogglePlayerPw");if(!_||!L)return;const D=_.type==="password";_.type=D?"text":"password",L.textContent=D?"Hide":"Show"}),(j=t("btnTogglePlayerFbPw"))==null||j.addEventListener("click",()=>{const _=t("playerFbPassword"),L=t("btnTogglePlayerFbPw");if(!_||!L)return;const D=_.type==="password";_.type=D?"text":"password",L.textContent=D?"Hide":"Show"}),(X=t("btnPlayerForgotPw"))==null||X.addEventListener("click",()=>{var L,D;const _=((D=(L=t("playerFbEmail"))==null?void 0:L.value)==null?void 0:D.trim())||"";ke({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:_,required:!0}],submitLabel:"Send Reset Link",onSubmit:async Y=>{await Sl(Y.email),I("Password reset email sent")}})}),(A=t("rdmPlayerPasswordForm"))==null||A.addEventListener("submit",async _=>{var Y,K;_.preventDefault();const L=((Y=t("playerLoginSelect"))==null?void 0:Y.value)||v.playerAuthSelectedId||"RDM001",D=((K=t("playerLoginPassword"))==null?void 0:K.value)||"";v.playerAuthSelectedId=L,v.playerLoginBusy=!0,v.playerLoginError="",V();try{const J=await gl(L,D);v.playerLoginBusy=!1,v.portalMode="player",v.portalPlayerId=J.playerId;const et=f.players.find(at=>at.id===J.playerId);I(`${k((et==null?void 0:et.name)||J.playerId)} profile unlocked`),it({screen:"playerPortal"},{replace:!0})}catch(J){v.playerLoginBusy=!1;const et=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(et==="INVALID_PLAYER_PASSWORD"||et==="PASSWORD_REQUIRED"){const at=f.players.find(tt=>tt.id===L);v.playerLoginError=`Incorrect password for ${k((at==null?void 0:at.name)||L)}. Please try again.`}else v.playerLoginError="Unable to unlock player profile. Please try again.";V()}}),(B=t("rdmPlayerFirebaseForm"))==null||B.addEventListener("submit",async _=>{var Y,K,J;_.preventDefault();const L=((K=(Y=t("playerFbEmail"))==null?void 0:Y.value)==null?void 0:K.trim())||"",D=((J=t("playerFbPassword"))==null?void 0:J.value)||"";v.playerLoginBusy=!0,v.playerLoginError="",V();try{const et=await vl(L,D);v.playerLoginBusy=!1,v.portalMode="player",v.portalPlayerId=et.playerId;const at=f.players.find(tt=>tt.id===et.playerId);I(`Signed in as ${k((at==null?void 0:at.name)||et.playerId)}`),it({screen:"playerPortal"},{replace:!0})}catch(et){v.playerLoginBusy=!1;const at=String((et==null?void 0:et.message)||(et==null?void 0:et.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(at)?v.playerLoginError="Invalid email or password. Please check your credentials.":v.playerLoginError=at||"Unable to sign in with Firebase account.",V()}}),ch(),document.querySelectorAll("[data-public-tab]").forEach(_=>{_.addEventListener("click",()=>{it({screen:"public",publicTab:_.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(_=>{_.addEventListener("click",()=>{it({screen:"subpage",morePage:_.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(_=>{_.addEventListener("click",()=>{_.dataset.openPlayer&&it({screen:"playerDetail",detailPlayerId:_.dataset.openPlayer})}),_.tagName!=="BUTTON"&&_.addEventListener("keydown",L=>{(L.key==="Enter"||L.key===" ")&&_.dataset.openPlayer&&(L.preventDefault(),it({screen:"playerDetail",detailPlayerId:_.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(_=>{_.addEventListener("click",()=>{ph(_.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(_=>{_.addEventListener("click",()=>{Co(_.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(_=>{_.addEventListener("click",()=>{Ia(_.dataset.openLiveScorer||"")})}),(T=t("btnDownloadDetailCard"))==null||T.addEventListener("click",async()=>{const _=f.players.find(L=>L.id===v.detailPlayerId);if(_)try{await Ji({player:_,brandLogo:dt()})}catch{I("Unable to export profile card")}});const s=t("squadSearchInput");s&&s.addEventListener("input",_=>{const L=_.target.selectionStart;v.squadQuery=_.target.value,V();const D=document.getElementById("squadSearchInput");if(D){D.focus();try{D.setSelectionRange(L,L)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(_=>{_.addEventListener("click",()=>{v.squadFilter=_.dataset.squadFilter,V()})}),document.querySelectorAll("[data-matches-sub]").forEach(_=>{_.addEventListener("click",()=>{v.matchesSubTab=_.dataset.matchesSub,V()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(_=>{_.addEventListener("click",()=>{v.matchesStatusFilter=_.dataset.matchesStatusFilter||"ALL",V()})}),document.querySelectorAll("[data-gallery-album]").forEach(_=>{_.addEventListener("click",()=>{v.galleryAlbum=_.dataset.galleryAlbum,V()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(_=>{_.addEventListener("click",()=>{const D=f.gallery.filter(Y=>{const K=String(Y.album||"MEMORIES").toUpperCase();return v.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(K):K===v.galleryAlbum})[Number(_.dataset.zoomGallery)];D!=null&&D.image&&wr(D.image,k(D.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(_=>{_.addEventListener("click",()=>wr(_.dataset.zoomSrc,_.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(_=>{_.addEventListener("click",()=>Oi(_.dataset.extUrl))}),dh()}function Wt(t){ke({title:`Connect Sync · ${k(t.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async e=>{const n=await Jr(e.email,e.password);if(n.role!=="admin"&&n.playerId!==t.id)throw await ji(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${t.id}`);V(),I("Cloud sync connected")}})}function ch(){var i,s,o,l,c,d,p,m;const t=v.portalPlayerId||Xt();if(v.screen!=="playerPortal"||!t||!Ee(t)&&!ot())return;const e=f.players.find(u=>u.id===t);if(!e)return;const n=u=>document.getElementById(u),r=()=>Qr(e.id)?!0:(Wt(e),!1);(i=n("btnPlayerPortalVerify"))==null||i.addEventListener("click",()=>Wt(e)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{try{await Ji({player:e,brandLogo:dt()})}catch{I("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&El({onSaveDataUrl:async u=>{try{await De(e.id,{image:u}),V(),I("Profile photo updated live")}catch(b){if($e(b)){Wt(e);return}throw b}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;_e({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await De(e.id,{image:""}),V(),I("Photo reset to RDM logo")},onPermissionDenied:()=>Wt(e)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let u=null;ke({title:`Edit ${k(e.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:e.jersey||""},{name:"nick",label:"Nickname",value:e.nick||""},{name:"bio",label:"Bio",type:"textarea",value:e.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async b=>{u={jersey:b.jersey,nick:b.nick,bio:b.bio},await De(e.id,u),V(),I("Profile updated live")},onPermissionDenied:()=>Wt(e)})});const a=async u=>{if(r())try{await zi(e.id,u),V(),I(`Availability: ${u}`)}catch(b){if($e(b)){Wt(e);return}I((b==null?void 0:b.message)||"Failed to save availability")}};(d=n("btnPortalAvailYes"))==null||d.addEventListener("click",()=>a("AVAILABLE")),(p=n("btnPortalAvailNo"))==null||p.addEventListener("click",()=>a("UNAVAILABLE")),(m=n("btnPortalAddSocial"))==null||m.addEventListener("click",()=>{if(!r())return;const u=Array.isArray(e.socials)?e.socials:[];if(u.length>=3)return I("Maximum 3 social links allowed");ke({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async b=>{const S=gt(b.url);if(!S)throw new Error("Valid https:// link required");const g=[...u,{name:b.name,url:S}].slice(0,3);await De(e.id,{socials:g}),V(),I("Social link added live")},onPermissionDenied:()=>Wt(e)})}),document.querySelectorAll("[data-portal-ext]").forEach(u=>{u.addEventListener("click",()=>Oi(u.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(u=>{u.addEventListener("click",()=>{if(!r())return;const b=Number(u.dataset.portalDelSocial),S=Array.isArray(e.socials)?[...e.socials]:[];S.splice(b,1),_e({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await De(e.id,{socials:S}),V(),I("Social link removed")},onPermissionDenied:()=>Wt(e)})})})}function dh(){var t,e;ot()&&(document.querySelectorAll("[data-admin-tab]").forEach(n=>{n.addEventListener("click",()=>{it({screen:"admin",adminTab:n.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(n=>{n.addEventListener("click",()=>uh(n.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(n=>{n.addEventListener("click",()=>{const r=f.players.find(a=>a.id===n.dataset.adminEditPlayer);r&&lt({title:`Edit ${k(r.name)}`,fields:[{name:"name",label:"Player Name",value:r.name,required:!0},{name:"role",label:"Role",value:r.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:r.detail,rows:3},{name:"jersey",label:"Jersey Number",value:r.jersey||""},{name:"nick",label:"Nickname",value:r.nick||""},{name:"bio",label:"Bio",type:"textarea",value:r.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async a=>{const i={...a};a.photo&&(i.image=await ne(a.photo,700,.74)),await _l(r.id,i),V(),I("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminRemovePlayer,a=f.players.find(s=>s.id===r),i=async()=>{await Al(r),V(),I("Player removed")};_e({title:"Remove Player",message:`Remove ${k((a==null?void 0:a.name)||r)} (${r}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:i,onPermissionDenied:()=>Vt(i)})})}),(t=document.getElementById("btnAdminConnectFirebase"))==null||t.addEventListener("click",()=>{Vt()}),(e=document.getElementById("btnAdminConnectFirebaseBanner"))==null||e.addEventListener("click",()=>{Vt()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminEditStats,a=f.players.find(s=>s.id===r),i=f.stats.find(s=>s.playerId===r)||{};lt({title:`Stats · ${k((a==null?void 0:a.name)||r)}`,fields:[{name:"matches",label:"Matches",type:"number",value:i.matches||0},{name:"runs",label:"Runs",type:"number",value:i.runs||0},{name:"highScore",label:"High Score",type:"number",value:i.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:i.wickets||0},{name:"fours",label:"Fours",type:"number",value:i.fours||0},{name:"sixes",label:"Sixes",type:"number",value:i.sixes||0},{name:"fifties",label:"50s",type:"number",value:i.fifties||0},{name:"hundreds",label:"100s",type:"number",value:i.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:i.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:i.economy||0},{name:"bestBowling",label:"Best Bowling",value:i.bestBowling||""},{name:"season",label:"Season",value:i.season||"2027"}],onSubmit:async s=>{const o=l=>Number(l||0)||0;await ct("PlayerStats",r,{playerId:r,matches:o(s.matches),runs:o(s.runs),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),V(),I("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(n=>{n.addEventListener("click",()=>{var i;const r=n.dataset.adminAvail,a=((i=f.availability.find(s=>s.playerId===r))==null?void 0:i.status)||"AVAILABLE";lt({title:`Availability · ${r}`,fields:[{name:"status",label:"Status",type:"select",value:a,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await zi(r,s.status),V(),I("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(n=>{n.addEventListener("click",()=>{const r=f.matches.find(a=>a._docId===n.dataset.adminEditMatch);r&&Ro(r)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(n=>{n.addEventListener("click",()=>{const r=f.lineups.find(a=>a._docId===n.dataset.adminEditLineup);r&&lt({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:r.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:r.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(r.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(r.subs||[]).join(",")}],onSubmit:async a=>{const i=l=>[...new Set(String(l||"").split(",").map(c=>c.trim().toUpperCase()).filter(c=>/^RDM\d{3}$/.test(c)))],s=i(a.players).slice(0,11),o=i(a.subs).filter(l=>!s.includes(l));if(s.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await ct("PlayingXI",r._docId,{title:a.title,match:a.match,players:s,subs:o,createdMs:r.createdMs||Date.now()}),V(),I("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditItem||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="Tournaments"){const o=f.tournaments.find(l=>l._docId===s);if(!o)return;lt({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async l=>{await ct("Tournaments",o._docId,{name:String(l.name||"").trim(),season:String(l.season||"").trim(),status:String(l.status||"UPCOMING").trim(),position:String(l.position||"").trim(),venueName:String(l.venueName||"").trim(),venue:String(l.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),V(),I("Tournament updated")}})}else if(i==="TeamRecords"){const o=f.records.find(l=>l._docId===s);if(!o)return;lt({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async l=>{await ct("TeamRecords",o._docId,{title:String(l.title||"").trim(),value:String(l.value||"").trim(),player:String(l.player||"").trim(),season:String(l.season||"").trim(),createdMs:o.createdMs||Date.now()}),V(),I("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditPost||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="News"){const o=f.news.find(l=>l._docId===s);if(!o)return;lt({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await ct("News",o._docId,{title:l.title,text:l.text,pinned:!!l.pinned,createdMs:o.createdMs||Date.now()}),V(),I("News updated")}})}else if(i==="Updates"){const o=f.updates.find(l=>l._docId===s);if(!o)return;lt({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await ct("Updates",o._docId,{category:l.category,title:l.title,text:l.text,url:l.url,pinned:!!l.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),V(),I("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(n=>{n.addEventListener("click",()=>{const r=f.honours.find(a=>a._docId===n.dataset.adminEditHonour);r&&lt({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:r.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:r.title||"",required:!0},{name:"sub",label:"Tournament Name",value:r.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await ne(a.photo,900,.78):r.image||W.logoPath;await ct("Honours",r._docId,{year:String(a.year||"").trim(),title:String(a.title||"").trim(),sub:String(a.sub||"").trim(),image:i,order:r.order||99}),V(),I("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(n=>{n.addEventListener("click",()=>{const r=f.gallery.find(a=>a._docId===n.dataset.adminEditGallery);r&&lt({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:r.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(r.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await ne(a.photo,960,.72):r.image;await ct("Gallery",r._docId,{image:i,caption:a.caption,album:a.album,createdMs:r.createdMs||Date.now()}),V(),I("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(n=>{n.addEventListener("click",()=>{const r=f.socials.find(a=>a._docId===n.dataset.adminEditSocial);r&&lt({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:r.name||"",required:!0},{name:"displayName",label:"Display Title",value:r.displayName||r.name||""},{name:"url",label:"URL",value:r.url||"",placeholder:"https://..."}],onSubmit:async a=>{await ct("Socials",r._docId,{name:a.name.toUpperCase(),displayName:a.displayName||a.name,url:a.url,icon:r.icon||"↗",order:r.order||9}),V(),I("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(n=>{n.addEventListener("click",async()=>{const r=String(n.dataset.adminPin||"").split(":"),a=r[0]||"",i=r[1]||"",s=r[2]||"0";if(!a||!i)return;const o=async()=>{await Rl(a,i,s==="1"),V(),I(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(l){if($e(l)){Vt(o);return}I((l==null?void 0:l.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminDel||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(!i||!s){I("Invalid record identifier");return}const o=async()=>{await Ml(i,s),V(),I("Deleted")};_e({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>Vt(o)})})}))}function Vt(t){ke({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async e=>{await wl(e.email,e.password),typeof t=="function"?await t():(V(),I("Firebase Cloud Sync connected"))}})}function lt(t){let e=null;ke({...t,onSubmit:async n=>(e=n,await t.onSubmit(n)),onPermissionDenied:()=>Vt(async()=>{e&&typeof t.onSubmit=="function"&&await t.onSubmit(e)})})}function Ro(t=null){lt({title:t?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(t==null?void 0:t.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(t==null?void 0:t.matchStatus)||(t==null?void 0:t.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(t==null?void 0:t.date)||""},{name:"time",label:"Time",type:"time",value:(t==null?void 0:t.time)||""},{name:"venueName",label:"Venue / Ground",value:(t==null?void 0:t.venueName)||(t==null?void 0:t.venue)||""},{name:"ourScore",label:"RDM Score",value:(t==null?void 0:t.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(t==null?void 0:t.oppScore)||""},{name:"result",label:"Result (if completed)",value:(t==null?void 0:t.result)||""},{name:"potm",label:"Player of the Match",value:(t==null?void 0:t.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(t==null?void 0:t.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async e=>{await ct("Matches",(t==null?void 0:t._docId)||null,{...e,venue:e.venueName,status:e.matchStatus==="COMPLETED"?"RESULT":e.matchStatus,createdMs:(t==null?void 0:t.createdMs)||Date.now()}),V(),I("Match saved")}})}function uh(t){if(t==="liveScorer")return Ia("");if(t==="addMatch")return Ro(null);if(t==="addNews")return lt({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async e=>{await ct("News",null,{title:e.title,text:e.text,pinned:!!e.pinned,createdMs:Date.now()}),V(),I("News added")}});if(t==="addUpdate")return lt({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async e=>{await ct("Updates",null,{category:e.category,title:e.title,text:e.text,url:e.url,pinned:!!e.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),V(),I("Update saved")}});if(t==="addGallery")return lt({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async e=>{if(!e.photo)throw new Error("Image required");const n=await ne(e.photo,960,.72);await ct("Gallery",null,{image:n,caption:e.caption,album:e.album,createdMs:Date.now()}),V(),I("Photo uploaded")}});if(t==="addPlayer"){const e=f.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...e)+1).padStart(3,"0")}`;return lt({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await ne(r.photo,700,.74):"";await ct("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,order:f.players.length+1,active:!0}),V(),I("Player added")}})}if(t==="addLineup")return lt({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async e=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(e.players).slice(0,11),a=n(e.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await ct("PlayingXI",null,{title:e.title,match:e.match,players:r,subs:a,createdMs:Date.now()}),V(),I("Playing XI published")}});if(t==="addHonour")return lt({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.photo?await ne(e.photo,900,.78):W.logoPath;await ct("Honours",null,{year:String(e.year||"").trim(),title:String(e.title||"").trim(),sub:String(e.sub||"").trim(),image:n,order:f.honours.length+1}),V(),I("Honour saved")}});if(t==="addTournament")return lt({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async e=>{await ct("Tournaments",null,{name:String(e.name||"").trim(),season:String(e.season||"").trim(),status:String(e.status||"UPCOMING").trim(),position:String(e.position||"").trim(),venueName:String(e.venueName||"").trim(),venue:String(e.venueName||"").trim(),createdMs:Date.now()}),V(),I("Tournament added")}});if(t==="addRecord")return lt({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async e=>{await ct("TeamRecords",null,{...e,createdMs:Date.now()}),V(),I("Record saved")}});if(t==="editAppConfig")return lt({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:qn(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(f.appVersionCode||st.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:f.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Fn(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Gp()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!f.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async e=>{const n=e.logoPhoto?await ne(e.logoPhoto,600,.8):"";await kl({appVersion:e.appVersion,appVersionCode:e.appVersionCode,updateNotes:e.updateNotes,forceUpdate:!!e.forceUpdate,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,logo:n}),V(),I("APK update settings synced to all devices")}});if(t==="addSocial")return lt({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async e=>{await ct("Socials",null,{name:e.name.toUpperCase(),displayName:e.displayName||e.name,url:e.url,icon:"↗",order:f.socials.length+1}),V(),I("Social channel added")}})}function ph(t=""){const n=Ca(f.players,f.stats,f.matches,f.achievements).ranked;if(!n.length){I("No squad players available to compare");return}let r=t&&n.some(s=>s.p.id===t)?t:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(u=>u.p.id===r)||n[0],o=n.find(u=>u.p.id===a)||n[Math.min(1,n.length-1)]||s,l=tn(s.p.image,dt()),c=tn(o.p.image,dt()),d=u=>n.map(b=>`
      <option value="${h(b.p.id)}" ${b.p.id===u?"selected":""}>${h(k(b.p.name))} (${h(Mt[b.p.id]||b.p.id)})</option>
    `).join(""),m=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([u,b,S,g,y,$])=>{const w=Number(y!==void 0?y:b),M=Number($!==void 0?$:S);let P=!1,C=!1;return g==="high"||g==="none"&&y!==void 0?w>M?P=!0:M>w&&(C=!0):g==="low"&&w>0&&M>0&&(w<M?P=!0:M<w&&(C=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${P?" is-leader":""}">${h(String(b))}</div>
          <div class="compareMetricLabel">${h(u)}</div>
          <div class="compareVal num${C?" is-leader":""}">${h(String(S))}</div>
        </div>
      `}).join("");return`
      <div class="comparePickerRow">
        <label class="fieldBlock">
          <span>Player A</span>
          <select id="cmpSelectA">${d(s.p.id)}</select>
        </label>
        <label class="fieldBlock">
          <span>Player B</span>
          <select id="cmpSelectB">${d(o.p.id)}</select>
        </label>
      </div>
      <div class="compareCardsRow">
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${h(l.src)}" alt="${h(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${s.potmCount>0?Ze(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(k(s.p.name))}</strong>
            <span>${h(k(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${o.potmCount>0?Ze(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(k(o.p.name))}</strong>
            <span>${h(k(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${m}</div>
    `};Zr({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,o.innerHTML=i(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",p=>{a=p.target.value,o.innerHTML=i(),l()})};l()}})}const qr="RDM_SCORER_UNDO_";function dr(t){if(!t)return[];try{const e=localStorage.getItem(`${qr}${t}`),n=e?JSON.parse(e):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ci(t,e){if(t)try{localStorage.setItem(`${qr}${t}`,JSON.stringify(e.slice(-120)))}catch{try{localStorage.setItem(`${qr}${t}`,JSON.stringify(e.slice(-30)))}catch{}}}function Ti(t){var n,r,a,i;const e=new Set;return f.players.forEach(s=>{s!=null&&s.name&&e.add(k(s.name))}),(((n=t==null?void 0:t.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((r=t==null?void 0:t.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((a=t==null?void 0:t.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),(((i=t==null?void 0:t.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&e.add(s.n)}),[...e].map(s=>`<option value="${h(s)}">`).join("")}function hh(t,e=new Set){var i,s,o,l;const n=[],r=new Set([...e].map(c=>String(c).toLowerCase())),a=c=>{const d=String(c||"").trim();if(!d)return;const p=d.toLowerCase();r.has(p)||(r.add(p),n.push(d))};return f.players.forEach(c=>a(k((c==null?void 0:c.name)||""))),(((i=t==null?void 0:t.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=t==null?void 0:t.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=t==null?void 0:t.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=t==null?void 0:t.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function Eo(t,e){const n=Hp(t,e);try{if(navigator.share){await navigator.share({title:`RDM vs ${k(t.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),I("Scorecard summary copied to share!")}catch{I("Unable to copy scorecard")}}function Co(t){const e=()=>f.matches.find(s=>s._docId===t),n=e();if(!n){I("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Pt(s)==="LIVE",c=k(s.opponent||"Opponent"),d=Re(s),p=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),m=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),u=Cp(s.partnerships||""),b=(y,$,w,M)=>!y||!y.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h($)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${y.map(P=>{var R;const C=P.b>0?(P.r/P.b*100).toFixed(1):"0.0",O=l&&((R=d.live)==null?void 0:R.str)&&P.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${h(P.n)}${O?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(P.out||"not out")}</div></td><td><strong>${P.r}</strong></td><td>${P.b}</td><td>${P.f4}</td><td>${P.f6}</td><td>${C}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${M} (Wd ${w.wd}, Nb ${w.nb}, B ${w.b}, Lb ${w.lb}${w.p?`, Pen ${w.p}`:""})</div>
        </div>
      `,S=(y,$)=>!y||!y.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h($)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${y.map(w=>{const M=w.b>0?(w.r/(w.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(w.n)}</strong></td><td>${$t(w.b)}</td><td>${w.m}</td><td>${w.r}</td><td><strong>${w.w}</strong></td><td>${M}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const y=d.lastCompletedOver;g=`
        <div class="liveStrategyBanner ${d.tone==="win"?"is-win":d.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${h(d.equation)}</div>
          <div class="liveStrategyVerdict">${h(d.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${d.rdmMomentumPct}%</span>
            <span>Match Momentum · ${h(d.phase)}</span>
            <span>${h(c)} ${d.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${d.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${d.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${h(d.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${h(d.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${d.target>0?d.target:d.projectedScore}</strong><span>${d.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${d.partnership.r} (${d.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${d.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${h(d.live.str||"TBA")}</strong>
              <small>${d.strikerRow?`${d.strikerRow.r} (${d.strikerRow.b}b, ${d.strikerRow.f4}×4, ${d.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${h(d.live.nstr||"TBA")}</strong>
              <small>${d.nonStrikerRow?`${d.nonStrikerRow.r} (${d.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${h(d.live.bwl||"TBA")}</strong>
              <small>${d.bowlerRow?`${$t(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(Hn).join("")}
            </div>
          `:""}
          ${y?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${y.o} · ${h(y.b)}): <strong>${y.r} run${y.r===1?"":"s"}</strong>, ${y.w} wkt · Score: <strong>${y.t}/${y.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${h([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(s.tossWinner)} opted to ${h(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${h(k(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${h(k(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const y=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,$=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&$.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const w=$.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${$.map(C=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${C.w}${C.w===1?"st":C.w===2?"nd":C.w===3?"rd":"th"} wkt</strong> · ${h(C.b1)} &amp; ${h(C.b2)}${C.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${C.r} (${C.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",M=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${h(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${h(c)}:</strong> ${h(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",P=y?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.bowling)}</pre></div>`:""}
        ${u?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(u)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.fow)}</pre></div>`:""}
      `;g=y?`${b(d.batters.R,"RDM",d.rSide.x,p)}${S(d.bowlers.O,c)}${b(d.batters.O,c,d.oSide.x,m)}${S(d.bowlers.R,"RDM")}${w}${M}`:P||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=Wp(d,c);else{const y=[...d.recentBalls].reverse().filter(w=>a==="BOUNDARY"?w.code==="4"||w.code==="6":a==="WICKET"?w.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${y.length?`<div class="stackList">${y.map(w=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${Hn(w.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${h(w.over)} · ${h(w.text||w.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${h(w.bowler||"")} to ${h(w.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${h(d.ourDisplay)}</span>
        <span>${h(c)}: ${h(d.oppDisplay)}</span>
      </div>
      <div class="filterRow" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${r==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Graphs</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${g}
      <div class="liveActionBar" style="margin-top:12px;justify-content:space-between;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${ot()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};Zr({title:`RDM vs ${k(n.opponent||"Opponent")}`,subtitle:`${Pt(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var m,u;l.querySelectorAll("[data-live-sc-tab]").forEach(b=>{b.addEventListener("click",()=>{r=b.dataset.liveScTab||"strategy";const S=e();S&&(l.innerHTML=i(S),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(b=>{b.addEventListener("click",()=>{a=b.dataset.ballFilter||"ALL";const S=e();S&&(l.innerHTML=i(S),c())})}),(m=l.querySelector("[data-sheet-share-scorecard]"))==null||m.addEventListener("click",()=>{const b=e();b&&Eo(b,Re(b))}),(u=l.querySelector("[data-sheet-open-scorer]"))==null||u.addEventListener("click",()=>{o(),Ia(t)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const m=e();m&&(l.innerHTML=i(m),c())};window.addEventListener("rdm-matches-updated",d);const p=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),p.disconnect())});p.observe(document.body,{childList:!0})}})}function Ia(t=""){if(!ot()){I("Unlock Admin Panel to use Live Scorer");return}let e=t||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>f.matches.find(m=>m._docId===e)||null,l=m=>bo(m)||Ur(m),c=(m,u)=>{if(!m||!u)return;const b=dr(m);b.push(JSON.stringify(u)),Ci(m,b)},d=()=>{var S,g;const m=f.matches.filter(y=>Pt(y)!=="CANCELLED"),u=(S=f.players[0])!=null&&S.name?k(f.players[0].name):"Rehan Akhtar",b=(g=f.players[2])!=null&&g.name?k(f.players[2].name):"Saif Ali";return`
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match (Quick Setup)</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                ${[6,8,10,12,15,20].map(y=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;padding:2px 8px;" data-qs-overs="${y}">${y}</button>`).join("")}
              </div>
              <input name="overs" id="qsOversInput" type="number" min="1" max="50" value="20" required>
            </label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Toss Winner</span>
              <select name="tossWinner" id="qsTossWinner">
                <option value="RDM">RDM</option>
                <option value="OPP">Opponent</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Elected To</span>
              <select name="tossDecision" id="qsTossDecision">
                <option value="BAT">Bat First</option>
                <option value="BOWL">Bowl First</option>
              </select>
            </label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Batting First</span>
              <select name="battingSide" id="qsBattingSide">
                <option value="RDM">RDM Batting</option>
                <option value="OPP">Opponent Batting</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Venue</span><input name="venueName" value="Mahuawan Ground"></label>
          </div>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${h(u)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${h(b)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${Ti(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${m.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${m.slice(0,10).map(y=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${h(k(y.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${h(k(y.matchStatus||y.status||"Match"))} · ${h(y.ourScore||"0/0")} vs ${h(y.oppScore||"0/0")} · ${h(y.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${h(y._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=m=>{const u=l(m),b=Re(m),S=k(m.opponent||"Opponent"),g=dr(e).length,y=Ti(u),$=b.batKey,w=$==="R"?"O":"R",M=(u.bt[$]||[]).filter(x=>x.out==="retired hurt"||x.out==="not out"&&x.n!==u.str&&x.n!==u.nstr),P=(u.bw[w]||[]).map(x=>x.n).filter(x=>x&&x.toLowerCase()!==(u.bwl||"").toLowerCase()),C=new Set((u.bt[$]||[]).filter(x=>x.out&&x.out!=="not out"&&x.out!=="retired hurt").map(x=>x.n)),O=hh(u,C),R=n!=="NONE"?`
      <div class="kdmModBanner">
        <div>
          <strong>${n==="WD"?"Wide Ball + Runs":n==="NB"?"No Ball + Runs":n==="B"?"Bye Runs":"Leg Bye Runs"}</strong>
          <span>Tap a run button below (${n==="WD"?"0 = 1wd":n==="NB"?"0 = 1nb, 4 = 5nb":"1–6 runs"})</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${n==="NB"?`<button type="button" class="btnSecondary btnSm" id="btnToggleNbBye" style="min-height:32px;font-size:0.72rem;${r?"border-color:var(--brand-blue);color:var(--brand-text);":""}">${r?"✓ Bye off NB":"Bat off NB"}</button>`:""}
          <button type="button" class="btnSecondary btnSm" id="btnClearExtraMod" style="min-height:32px;">✕ Normal</button>
        </div>
      </div>
    `:"",E=b.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${P.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${P.slice(0,6).map(x=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(x)}">${h(x)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",N=a==="STR"?`Edit / Change Striker (${u.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${u.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${u.bwl||"TBA"})`:"",q=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(N)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(a==="STR"?u.str:a==="NSTR"?u.nstr:u.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${O.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${O.slice(0,8).map(x=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(x)}">${h(x)}</button>`).join("")}
          </div>
        `:""}
        <div class="liveActionBar" style="margin-top:0;">
          <button type="button" class="btnPrimary btnSm" id="btnEditSlotRename">Rename Current</button>
          <button type="button" class="btnSecondary btnSm" id="btnEditSlotReplace">Switch Player</button>
        </div>
      </div>
    `:"";return`
      <datalist id="rdmScorerPlayers">${y}</datalist>

      <div class="scorerPanelBox kdmScoreHero" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${u.inn} · ${u.bat==="RDM"?"RDM Batting":`${h(S)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${u.ov} Ov${u.tgt>0?` · Target ${u.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(b.ourDisplay)}</span>
          <span>${h(S)}: ${h(b.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${b.tone==="win"?"is-win":b.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(b.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(b.crrText)}${b.target>0?` · RRR ${h(b.rrrText)}`:""} · P'ship ${u.pt.r} (${u.pt.b}b)</div>
        </div>
        ${u.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${u.cor||0}r)</span>${u.co.map(Hn).join("")}</div>`:""}
      </div>

      ${E}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${a==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${h(u.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${b.strikerRow?`${b.strikerRow.r} (${b.strikerRow.b}) · ${b.strikerRow.f4}×4 ${b.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${h(u.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${b.nonStrikerRow?`${b.nonStrikerRow.r} (${b.nonStrikerRow.b}) · ${b.nonStrikerRow.f4}×4 ${b.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${h(u.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${b.bowlerRow?`${$t(b.bowlerRow.b)}-${b.bowlerRow.m}-${b.bowlerRow.r}-${b.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${q}
      ${R}

      <div class="scorerPadGrid">
        <button type="button" class="scorerBtn" data-score-runs="0">${n==="NONE"?"0":"+0"}</button>
        <button type="button" class="scorerBtn" data-score-runs="1">${n==="NONE"?"1":"+1"}</button>
        <button type="button" class="scorerBtn" data-score-runs="2">${n==="NONE"?"2":"+2"}</button>
        <button type="button" class="scorerBtn" data-score-runs="3">${n==="NONE"?"3":"+3"}</button>
        <button type="button" class="scorerBtn is-boundary" data-score-runs="4">${n==="NONE"?"4":"+4"}</button>
        <button type="button" class="scorerBtn is-six" data-score-runs="6">${n==="NONE"?"6":"+6"}</button>
      </div>

      <div class="kdmExtrasBar">
        <button type="button" class="scorerBtn is-extra ${n==="WD"?"is-activeMod":""}" data-toggle-extra="WD">Wide</button>
        <button type="button" class="scorerBtn is-extra ${n==="NB"?"is-activeMod":""}" data-toggle-extra="NB">No Ball</button>
        <button type="button" class="scorerBtn is-extra ${n==="B"?"is-activeMod":""}" data-toggle-extra="B">Bye</button>
        <button type="button" class="scorerBtn is-extra ${n==="LB"?"is-activeMod":""}" data-toggle-extra="LB">Leg Bye</button>
        <button type="button" class="scorerBtn is-wicket" id="btnScrToggleWicket">WICKET</button>
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${g?"":"disabled"}>↶ Undo (${g})</button>
      </div>

      <div class="kdmUtilityRow">
        <button type="button" class="btnSecondary btnSm" id="btnScrSwapStrike">⇄ Swap</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrRetireToggle">Retire Hurt</button>
        <button type="button" class="btnSecondary btnSm" id="btnScrPenaltyToggle">+5 Penalty</button>
        <button type="button" class="btnSecondary btnSm" data-score-custom-5>5 Runs</button>
      </div>

      ${i==="WICKET"?`
        <div class="scorerPanelBox" style="border-color:rgba(220,38,38,0.45);">
          <strong style="display:block;font-size:0.84rem;color:#dc2626;margin-bottom:8px;">Record Wicket</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Dismissal Type</span>
              <select id="scrDismissal">
                <option value="b">Bowled</option>
                <option value="c">Caught</option>
                <option value="c&b">Caught &amp; Bowled</option>
                <option value="lbw">LBW</option>
                <option value="run out">Run Out</option>
                <option value="st">Stumped</option>
                <option value="hit wicket">Hit Wicket</option>
                <option value="retired out">Retired Out</option>
              </select>
            </label>
            <label class="fieldBlock" id="scrOutBatterWrap" style="display:none;"><span>Who Got Out?</span>
              <select id="scrOutSide">
                <option value="STR">Striker (${h(u.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${h(u.nstr||"Non-Striker")})</option>
              </select>
            </label>
          </div>
          <div class="scorerCreaseGrid" style="margin-top:6px;">
            <label class="fieldBlock"><span>Fielder / Keeper (optional)</span><input id="scrFielder" list="rdmScorerPlayers" placeholder="Fielder name"></label>
            <label class="fieldBlock"><span>Runs on this ball</span>
              <select id="scrWicketRuns">
                <option value="0">0 runs</option>
                <option value="1">1 run (crossed)</option>
                <option value="2">2 runs</option>
                <option value="3">3 runs</option>
              </select>
            </label>
          </div>
          <div style="margin-top:6px;">
            <label class="fieldBlock"><span>Next Batter</span><input id="scrNextBatter" list="rdmScorerPlayers" placeholder="Incoming batter"></label>
            ${M.length?`<div class="kdmChipRow" style="margin-top:4px;">${M.map(x=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(x.n)}">${h(x.n)} (resume)</button>`).join("")}</div>`:""}
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnDanger btnSm" id="btnScrConfirmWicket">Confirm Wicket</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${i==="RETIRE"?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Retire Hurt (No Wicket Lost)</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Retiring Batter</span>
              <select id="scrRetireWho">
                <option value="STR">Striker (${h(u.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${h(u.nstr||"Non-Striker")})</option>
              </select>
            </label>
            <label class="fieldBlock"><span>Replacement Batter</span><input id="scrRetireNext" list="rdmScorerPlayers" placeholder="Incoming batter"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmRetire">Confirm Retire Hurt</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${i==="PENALTY"?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Award Penalty Runs</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Penalty Runs</span><input id="scrPenaltyRuns" type="number" min="1" max="20" value="5"></label>
            <label class="fieldBlock"><span>Reason (optional)</span><input id="scrPenaltyNote" placeholder="e.g. Helmet hit / Slow over rate"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmPenalty">Add Penalty Runs</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${i==="INNINGS"?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(u.bat==="RDM"?u.s.R.r:u.s.O.r)+1})</strong>
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>New Striker</span><input id="scrInnStriker" list="rdmScorerPlayers" placeholder="Striker"></label>
            <label class="fieldBlock"><span>New Non-Striker</span><input id="scrInnNonStriker" list="rdmScorerPlayers" placeholder="Non-striker"></label>
          </div>
          <label class="fieldBlock" style="margin-top:6px;"><span>Opening Bowler</span><input id="scrInnBowler" list="rdmScorerPlayers" placeholder="Bowler"></label>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmInnings">Start 2nd Innings</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      ${i==="FINISH"?`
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${h(m.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${u.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};Zr({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:e&&o()?p(o()):d(),onReady:(m,u)=>{const b=m.querySelector(".customSheetBody"),S=()=>{const $=e?o():null;b.innerHTML=$?p($):d(),y()},g=async($,w={})=>{if(s||!e)return;const M=o();if(M){s=!0;try{const P=Ei(M,$,w);await Ka(e,P),V(),S(),w.complete&&I("Match completed & synced live!")}catch(P){$e(P)?Vt(()=>S()):I((P==null?void 0:P.message)||"Unable to sync ball")}finally{s=!1}}},y=()=>{var P,C,O,R,E,N,q,x,j,X,A,B,T,_,L,D,Y,K,J,et,at,tt,mt,kt;const $=b.querySelector("#liveQuickStartForm");if($){b.querySelectorAll("[data-qs-overs]").forEach(F=>{F.addEventListener("click",()=>{const G=b.querySelector("#qsOversInput");G&&(G.value=F.dataset.qsOvers)})});const U=()=>{var Q,nt;const F=(Q=b.querySelector("#qsTossWinner"))==null?void 0:Q.value,G=(nt=b.querySelector("#qsTossDecision"))==null?void 0:nt.value,z=b.querySelector("#qsBattingSide");z&&F&&G&&(z.value=F==="RDM"&&G==="BAT"||F==="OPP"&&G==="BOWL"?"RDM":"OPP")};(P=b.querySelector("#qsTossWinner"))==null||P.addEventListener("change",U),(C=b.querySelector("#qsTossDecision"))==null||C.addEventListener("change",U),$.addEventListener("submit",async F=>{if(F.preventDefault(),!s){s=!0;try{const G=new FormData($),z=String(G.get("opponent")||"").trim(),Q=Math.max(1,Math.min(50,Number(G.get("overs"))||20)),nt=String(G.get("tossWinner")||"RDM"),Qt=String(G.get("tossDecision")||"BAT"),ue=String(G.get("battingSide")||"RDM"),Le=String(G.get("venueName")||"Mahuawan Ground").trim(),ln=String(G.get("striker")||"").trim(),cn=String(G.get("nonStriker")||"").trim(),dn=String(G.get("bowler")||"").trim(),pe={opponent:z,overs:Q,tossWinner:nt==="OPP"?"OPPONENT":"RDM",tossDecision:Qt==="BOWL"?"BOWLING":"BATTING",venueName:Le,venue:Le,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},un=Ur(pe,{battingSide:ue,oversLimit:Q,tossWinner:nt,tossDecision:Qt,striker:ln,nonStriker:cn,bowler:dn}),pn={...pe,...Ei(pe,un)};e=await Ka(null,pn),V(),S(),I("Live match started!")}catch(G){$e(G)?Vt(()=>S()):I((G==null?void 0:G.message)||"Unable to start live match")}finally{s=!1}}})}b.querySelectorAll("[data-pick-live-match]").forEach(U=>{U.addEventListener("click",()=>{e=U.dataset.pickLiveMatch,S()})});const w=o();if(!w)return;b.querySelectorAll("[data-tap-edit-slot]").forEach(U=>{U.addEventListener("click",()=>{const F=U.dataset.tapEditSlot;a=a===F?"":F,S()})}),(O=b.querySelector("#btnCloseEditSlot"))==null||O.addEventListener("click",()=>{a="",S()}),b.querySelectorAll("[data-fill-edit-name]").forEach(U=>{U.addEventListener("click",()=>{const F=b.querySelector("#inpEditSlotName");F&&(F.value=U.dataset.fillEditName)})});const M=async U=>{var Q,nt;const F=(nt=(Q=b.querySelector("#inpEditSlotName"))==null?void 0:Q.value)==null?void 0:nt.trim();if(!F){I("Enter a player name");return}const G=l(w);c(e,G);const z=cr(G,a,F,U);a="",await g(z),I(U==="RENAME"?"Player renamed":"Player switched")};(R=b.querySelector("#btnEditSlotRename"))==null||R.addEventListener("click",()=>M("RENAME")),(E=b.querySelector("#btnEditSlotReplace"))==null||E.addEventListener("click",()=>M("REPLACE")),b.querySelectorAll("[data-quick-next-bowler]").forEach(U=>{U.addEventListener("click",async()=>{const F=l(w);c(e,F),await g(cr(F,"BWL",U.dataset.quickNextBowler,"REPLACE")),I(`Bowler: ${U.dataset.quickNextBowler}`)})}),(N=b.querySelector("#btnConfirmNextBowler"))==null||N.addEventListener("click",async()=>{var G,z;const U=(z=(G=b.querySelector("#inpNextBowlerPrompt"))==null?void 0:G.value)==null?void 0:z.trim();if(!U){I("Select next bowler");return}const F=l(w);c(e,F),await g(cr(F,"BWL",U,"REPLACE"))}),b.querySelectorAll("[data-toggle-extra]").forEach(U=>{U.addEventListener("click",()=>{const F=U.dataset.toggleExtra;n=n===F?"NONE":F,n!=="NB"&&(r=!1),S()})}),(q=b.querySelector("#btnClearExtraMod"))==null||q.addEventListener("click",()=>{n="NONE",r=!1,S()}),(x=b.querySelector("#btnToggleNbBye"))==null||x.addEventListener("click",()=>{r=!r,S()}),b.querySelectorAll("[data-score-runs]").forEach(U=>{U.addEventListener("click",async()=>{const F=Number(U.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&F===0){I("Bye/Leg Bye needs at least 1 run");return}const G=l(w);c(e,G);const z=gn(G,{runs:F,extraType:n,nbBye:r});n="NONE",r=!1,await g(z)})}),(j=b.querySelector("[data-score-custom-5]"))==null||j.addEventListener("click",async()=>{const U=l(w);c(e,U);const F=gn(U,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(F)}),(X=b.querySelector("#btnScrSwapStrike"))==null||X.addEventListener("click",async()=>{const U=l(w);c(e,U),await g(Lp(U))}),(A=b.querySelector("#btnScrUndo"))==null||A.addEventListener("click",async()=>{const U=dr(e),F=U.pop();F&&(Ci(e,U),await g(JSON.parse(F)),I("Undid last action"))}),b.querySelectorAll("[data-close-subpanel]").forEach(U=>{U.addEventListener("click",()=>{i="",S()})}),(B=b.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",S()}),(T=b.querySelector("#scrDismissal"))==null||T.addEventListener("change",U=>{const F=b.querySelector("#scrOutBatterWrap");F&&(F.style.display=U.target.value==="run out"?"block":"none")}),b.querySelectorAll("[data-fill-next-batter]").forEach(U=>{U.addEventListener("click",()=>{const F=b.querySelector("#scrNextBatter");F&&(F.value=U.dataset.fillNextBatter)})}),(_=b.querySelector("#btnScrConfirmWicket"))==null||_.addEventListener("click",async()=>{var Le,ln,cn,dn,pe,un,pn;const U=l(w),F=((Le=b.querySelector("#scrDismissal"))==null?void 0:Le.value)||"b",G=((ln=b.querySelector("#scrOutSide"))==null?void 0:ln.value)||"STR",z=((dn=(cn=b.querySelector("#scrFielder"))==null?void 0:cn.value)==null?void 0:dn.trim())||"",Q=Number((pe=b.querySelector("#scrWicketRuns"))==null?void 0:pe.value)||0,nt=((pn=(un=b.querySelector("#scrNextBatter"))==null?void 0:un.value)==null?void 0:pn.trim())||"";c(e,U),i="";const Qt=n;n="NONE",r=!1;const ue=gn(U,{runs:Q,extraType:Qt,isWicket:!0,dismissal:F,fielder:z,outSide:G,nextBatter:nt});await g(ue)}),(L=b.querySelector("#btnScrRetireToggle"))==null||L.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",S()}),(D=b.querySelector("#btnScrConfirmRetire"))==null||D.addEventListener("click",async()=>{var z,Q,nt;const U=l(w),F=((z=b.querySelector("#scrRetireWho"))==null?void 0:z.value)||"STR",G=((nt=(Q=b.querySelector("#scrRetireNext"))==null?void 0:Q.value)==null?void 0:nt.trim())||"";c(e,U),i="",await g(Dp(U,{who:F,nextBatter:G}))}),(Y=b.querySelector("#btnScrPenaltyToggle"))==null||Y.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",S()}),(K=b.querySelector("#btnScrConfirmPenalty"))==null||K.addEventListener("click",async()=>{var z,Q,nt;const U=l(w),F=Math.max(1,Number((z=b.querySelector("#scrPenaltyRuns"))==null?void 0:z.value)||5),G=((nt=(Q=b.querySelector("#scrPenaltyNote"))==null?void 0:Q.value)==null?void 0:nt.trim())||"";c(e,U),i="",await g(gn(U,{runs:F,extraType:"PEN",commentary:G?`Penalty +${F} (${G})`:""}))}),(J=b.querySelector("#btnScrSwitchInnings"))==null||J.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",S()}),(et=b.querySelector("#btnScrConfirmInnings"))==null||et.addEventListener("click",async()=>{var G,z,Q,nt,Qt,ue;const U=l(w);c(e,U),i="";const F=Bp(U,{striker:((z=(G=b.querySelector("#scrInnStriker"))==null?void 0:G.value)==null?void 0:z.trim())||"",nonStriker:((nt=(Q=b.querySelector("#scrInnNonStriker"))==null?void 0:Q.value)==null?void 0:nt.trim())||"",bowler:((ue=(Qt=b.querySelector("#scrInnBowler"))==null?void 0:Qt.value)==null?void 0:ue.trim())||""});await g(F),I("2nd Innings started")}),(at=b.querySelector("#btnScrFinishToggle"))==null||at.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",S()}),(tt=b.querySelector("#btnScrConfirmFinish"))==null||tt.addEventListener("click",async()=>{var z,Q,nt;const U=l(w),F=((z=b.querySelector("#scrFinishResult"))==null?void 0:z.value)||"",G=((nt=(Q=b.querySelector("#scrFinishPotm"))==null?void 0:Q.value)==null?void 0:nt.trim())||"";i="",await g(U,{complete:!0,result:F,potm:G}),u()}),(mt=b.querySelector("#btnScrShare"))==null||mt.addEventListener("click",()=>{Eo(w,Re(w))}),(kt=b.querySelector("#btnScrViewPublic"))==null||kt.addEventListener("click",()=>{u(),Co(e)})};y()}})}async function To(t){const e=At(),n=e?await Zo():!0;Cl({currentVersion:t.currentVersion,currentCode:t.currentCode,latestVersion:t.latestVersion,latestCode:t.latestCode,notes:t.notes,forceUpdate:t.forceUpdate,isNative:e,needsInstallPermission:e&&!n,onOpenPermissionSettings:()=>tl(),onSubscribeProgress:r=>rl(r),onDownload:async()=>e?await nl(t.apkUrl||Fn()):(Fi(t.apkUrl||Fn()),I(`Downloading RDM Official APK v${t.latestVersion}...`),{started:!0})})}async function $n(t=!1){const e=Ge();if(!e.hasUpdate)return t&&I(`You are on the latest version (v${e.currentVersion} · Code ${e.currentCode})`),!1;const n=await dl({checkResult:e,forcePrompt:t,onPrompt:r=>To(r)});return!!(n!=null&&n.prompted)}function mh(){if(go())return;const t=Date.now();if(t-v.lastBackPressAt<2e3){Qo();return}v.lastBackPressAt=t,I("Press back again to exit RDM Official")}function fh(){const t=document.getElementById("rdmWelcomeSplash");if(!t)return;const e=()=>{!t||t.dataset.done==="1"||(t.dataset.done="1",t.classList.add("is-leaving"),setTimeout(()=>{try{t.remove()}catch{}},380))};t.addEventListener("click",e,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(e,n?60:1450)}async function bh(){Fe(v.theme),fh(),requestAnimationFrame(()=>hn());try{const n=new URLSearchParams(window.location.search).get("key")||"";if(n.trim()){const r=await Io(n);(r==null?void 0:r.role)==="admin"?(v.portalMode="admin",v.screen="portalAuth"):(r==null?void 0:r.role)==="player"&&r.playerId&&(v.portalMode="player",v.portalPlayerId=r.playerId,v.screen="playerPortal")}}catch{}const t=yo();rt.length=0,rt.push(t);try{window.history.replaceState({rdmIdx:0},"",we(t))}catch{}window.addEventListener("popstate",()=>{if(vr()){Yi();try{window.history.pushState({rdmIdx:rt.length-1},"",we(rt[rt.length-1]))}catch{}return}if(v.drawerOpen){Ht(!1);try{window.history.pushState({rdmIdx:rt.length-1},"",we(rt[rt.length-1]))}catch{}return}rt.length>1&&(rt.pop(),Da(rt[rt.length-1]))}),await Jo(mh),window.addEventListener("rdm-pwa-ready",()=>{(v.screen==="public"&&v.publicTab==="more"||v.screen==="subpage"&&v.morePage==="download")&&V()}),await yt();let e=Date.now();gr().then(n=>{var r;(r=n==null?void 0:n.otaResult)!=null&&r.updated&&I(`Updated silently to v${n.otaResult.otaVersion||""}`),$n(!1)}).catch(()=>{}),al(()=>{const n=Date.now();n-e<3e4||(e=n,gr().then(()=>{$n(!1)}).catch(()=>{}))}),bl(()=>{const n=document.activeElement,r=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT");!vr()&&!r&&(V(),$n(!1))}),$l(({role:n,playerId:r,verified:a})=>{if(a&&n==="player"&&r&&(v.portalPlayerId=r,v.screen==="playerAuth")){v.portalMode="player",it({screen:"playerPortal"},{replace:!0}),hn();return}v.portalMode==="admin"?a&&n==="admin"?it({screen:"admin",adminTab:"overview"},{replace:!0}):it({screen:"portalAuth"},{replace:!0}):v.screen==="portalAuth"&&a&&n==="admin"?it({screen:"admin",adminTab:"overview"},{replace:!0}):v.screen==="admin"&&!(a&&n==="admin")?it({screen:"portalAuth"},{replace:!0}):v.screen==="playerPortal"&&!(Ee(v.portalPlayerId||Xt())||ot())?it({screen:"playerAuth"},{replace:!0}):V(),hn()}),setTimeout(()=>hn(),1200)}bh();export{Hr as W};
