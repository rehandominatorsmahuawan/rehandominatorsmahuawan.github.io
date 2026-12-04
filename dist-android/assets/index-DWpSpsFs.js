(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const ne={versionName:"1.3.0",versionCode:5},gi="https://rehandominatorsmahuawan.github.io/metadata.json",yo="https://rehandominatorsmahuawan.github.io/version.json",go="https://rehandominatorsmahuawan.github.io/ota/manifest.json",vo=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],_a={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function vi(e=""){const t=String(e||"").trim();if(!t)return"";const n=t.toLowerCase();return Object.prototype.hasOwnProperty.call(_a,n)?_a[n]:t}function Yn(e="0.0.0",t="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(e),i=n(t),a=Math.max(r.length,i.length,3);for(let s=0;s<a;s++){const o=r[s]||0,l=i[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const I={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:ne.versionName,metadataUrl:gi,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cobalt_stadium_1795345341929.jpg",heritageImagePath:"src/assets/images/craft_willow_cobalt_1795345340935.jpg"},ve={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Jn={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},qe=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((e,t)=>{var n,r;return{id:e[0],name:e[1],role:e[2],detail:e[3],jersey:e[4],image:"",nick:((n=Jn[e[0]])==null?void 0:n.nick)||"",bio:((r=Jn[e[0]])==null?void 0:r.bio)||"",socials:[],order:t+1,_docId:e[0]}}),zt=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Gt=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function _(e=""){const t=String(e??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!t)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=t.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,i=>n[i]||i);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(a,s,o,l)=>{var u;const c=((u=l.slice(o).match(/^[a-z]+/i))==null?void 0:u[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,a=>a.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function p(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function ue(e=""){const t=String(e||"").trim();return/^https?:\/\//i.test(t)?t:""}function Nt(e=""){const t=String(e||"").trim();return!!(!t||/^data:image\/svg\+xml/i.test(t)||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(t))}function Pr(e,t=""){const n=String(e||"").trim();return Nt(n)?t&&!Nt(t)?t:I.logoPath:n}async function wo(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var mt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(mt||(mt={}));class Un extends Error{constructor(t,n,r){super(t),this.message=t,this.code=n,this.data=r}}const So=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},_o=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t!==null?t.name:So(e),a=()=>i()!=="web",s=d=>{const h=c.get(d);return!!(h!=null&&h.platforms.has(i())||o(d))},o=d=>{var h;return(h=n.PluginHeaders)===null||h===void 0?void 0:h.find(f=>f.name===d)},l=d=>e.console.error(d),c=new Map,u=(d,h={})=>{const f=c.get(d);if(f)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),f.proxy;const b=i(),w=o(d);let v;const y=async()=>(!v&&b in h?v=typeof h[b]=="function"?v=await h[b]():v=h[b]:t!==null&&!v&&"web"in h&&(v=typeof h.web=="function"?v=await h.web():v=h.web),v),S=(M,q)=>{var V,F;if(w){const R=w==null?void 0:w.methods.find(U=>q===U.name);if(R)return R.rtype==="promise"?U=>n.nativePromise(d,q.toString(),U):(U,W)=>n.nativeCallback(d,q.toString(),U,W);if(M)return(V=M[q])===null||V===void 0?void 0:V.bind(M)}else{if(M)return(F=M[q])===null||F===void 0?void 0:F.bind(M);throw new Un(`"${d}" plugin is not implemented on ${b}`,mt.Unimplemented)}},$=M=>{let q;const V=(...F)=>{const R=y().then(U=>{const W=S(U,M);if(W){const x=W(...F);return q=x==null?void 0:x.remove,x}else throw new Un(`"${d}.${M}()" is not implemented on ${b}`,mt.Unimplemented)});return M==="addListener"&&(R.remove=async()=>q()),R};return V.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(V,"name",{value:M,writable:!1,configurable:!1}),V},P=$("addListener"),A=$("removeListener"),C=(M,q)=>{const V=P({eventName:M},q).then(U=>U),F=async()=>{const U=await V;await A({eventName:M,callbackId:U})},R=new Promise(U=>V.then(()=>U({remove:F})));return R.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await F()},R},T=new Proxy({},{get(M,q){switch(q){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return w?C:P;case"removeListener":return A;default:return $(q)}}});return r[d]=T,c.set(d,{name:d,proxy:T,platforms:new Set([...Object.keys(h),...w?[b]:[]])}),T};return n.convertFileSrc||(n.convertFileSrc=d=>d),n.getPlatform=i,n.handleError=l,n.isNativePlatform=a,n.isPluginAvailable=s,n.registerPlugin=u,n.Exception=Un,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},$o=e=>e.Capacitor=_o(e),pe=$o(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ie=pe.registerPlugin;class xr{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(n);const a=this.windowListeners[t];a&&!a.registered&&this.addWindowListener(a),r&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,r){const i=this.listeners[t];if(!i){if(r){let a=this.retainedEventArguments[t];a||(a=[]),a.push(n),this.retainedEventArguments[t]=a}return}i.forEach(a=>a(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(t="not implemented"){return new pe.Exception(t,mt.Unimplemented)}unavailable(t="not available"){return new pe.Exception(t,mt.Unavailable)}async removeListener(t,n){const r=this.listeners[t];if(!r)return;const i=r.indexOf(n);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(r=>{this.notifyListeners(t,r)}))}}const $a=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ka=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class ko extends xr{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[i,a]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=ka(i).trim(),a=ka(a).trim(),n[i]=a}),n}async setCookie(t){try{const n=$a(t.key),r=$a(t.value),i=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",a=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${r||""}${i}; path=${a}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}Ie("CapacitorCookies",{web:()=>new ko});const Po=async e=>new Promise((t,n)=>{const r=new FileReader;r.onload=()=>{const i=r.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>n(i),r.readAsDataURL(e)}),xo=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(i=>i.toLocaleLowerCase()).reduce((i,a,s)=>(i[a]=e[t[s]],i),{})},Ao=(e,t=!0)=>e?Object.entries(e).reduce((r,i)=>{const[a,s]=i;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${a}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(s):s,l=`${a}=${o}`),`${r}&${l}`},"").substr(1):null,Mo=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),i=xo(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(i.includes("application/x-www-form-urlencoded")){const a=new URLSearchParams;for(const[s,o]of Object.entries(e.data||{}))a.set(s,o);n.body=a.toString()}else if(i.includes("multipart/form-data")||e.data instanceof FormData){const a=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{a.append(l,o)});else for(const o of Object.keys(e.data))a.append(o,e.data[o]);n.body=a;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(i.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class Co extends xr{async request(t){const n=Mo(t,t.webFetchExtra),r=Ao(t.params,t.shouldEncodeUrlParams),i=r?`${t.url}?${r}`:t.url,a=await fetch(i,n),s=a.headers.get("content-type")||"";let{responseType:o="text"}=a.ok?t:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await a.blob(),l=await Po(c);break;case"json":l=await a.json();break;case"document":case"text":default:l=await a.text()}const u={};return a.headers.forEach((d,h)=>{u[h]=d}),{data:l,headers:u,status:a.status,url:a.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}Ie("CapacitorHttp",{web:()=>new Co});var Pa;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Pa||(Pa={}));var xa;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(xa||(xa={}));class Ro extends xr{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ie("SystemBars",{web:()=>new Ro});const Eo="modulepreload",To=function(e,t){return new URL(e,t).href},Aa={},Ar=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){let s=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=s(n.map(u=>{if(u=To(u,r),u in Aa)return;Aa[u]=!0;const d=u.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!r)for(let w=o.length-1;w>=0;w--){const v=o[w];if(v.href===u&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const b=document.createElement("link");if(b.rel=d?"stylesheet":Eo,d||(b.as="script"),b.crossOrigin="",b.href=u,c&&b.setAttribute("nonce",c),document.head.appendChild(b),d)return new Promise((w,v)=>{b.addEventListener("load",w),b.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return i.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Mr=Ie("App",{web:()=>Ar(()=>import("./web-CilfNK0d.js"),[],import.meta.url).then(e=>new e.AppWeb)});var dn;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(dn||(dn={}));var Ma;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(Ma||(Ma={}));const Fn=Ie("StatusBar"),Lo=Ie("SplashScreen",{web:()=>Ar(()=>import("./web-DCGXIG8a.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var Ca;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Ca||(Ca={}));var Ra;(function(e){e.Body="body",e.Ionic="ionic",e.Native="native",e.None="none"})(Ra||(Ra={}));const Ea=Ie("Keyboard"),wi=Ie("Browser",{web:()=>Ar(()=>import("./web-Xk0qB8rm.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),fe=pe.isNativePlatform()?Ie("RdmUpdater"):null;let Ta=!1,ot=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ot=e,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function $e(){return pe.isNativePlatform()&&pe.getPlatform()==="android"}function Ve(){return pe.isNativePlatform()}function Si(){return!pe.isNativePlatform()&&!!ot}async function No(){if(!ot)return!1;try{await ot.prompt();const e=await ot.userChoice;if((e==null?void 0:e.outcome)==="accepted")return ot=null,!0}catch{}return!1}async function _i(e="royal"){const t=e==="night"||e==="carbon"||e==="floodlight"?"floodlight":e==="emerald"?"emerald":e==="copper"||e==="crimson"?"crimson":"royal",n={royal:"#F5F7FB",floodlight:"#070C18",emerald:"#F6F9F7",crimson:"#FAF7F6"},r=n[t]||n.royal,i=document.getElementById("rdmThemeMeta");if(i&&(i.content=r),!!pe.isNativePlatform())try{await Fn.setOverlaysWebView({overlay:!1}),await Fn.setBackgroundColor({color:r}),await Fn.setStyle({style:t==="floodlight"?dn.Dark:dn.Light})}catch{}}async function Do(e){const t=localStorage.getItem("rdm-app-theme")||"royal";if(await _i(t),pe.isNativePlatform()){try{Ea.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),Ea.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!Ta&&typeof e=="function"){Ta=!0;try{Mr.addListener("backButton",({canGoBack:n})=>{e({canGoBack:n})})}catch{}}}}async function Zt(){if(pe.isNativePlatform())try{await Lo.hide({fadeOutDuration:220})}catch{}}async function Io(){if(pe.isNativePlatform())try{await Mr.exitApp()}catch{}}async function $i(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(pe.isNativePlatform())try{return await wi.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function ki(){if(!$e()||!fe)return null;try{return await fe.getVersionInfo()}catch{return null}}async function Oo(){if(!$e()||!fe)return!1;try{const e=await fe.canInstallPackages();return!!(e!=null&&e.allowed)}catch{return!1}}async function Bo(){if(!$e()||!fe)return!1;try{const e=await fe.openInstallPermissionSettings();return!!(e!=null&&e.opened)}catch{return!1}}async function Uo(e){if(!$e()||!fe)return{updated:!1};try{return await fe.checkAndApplyOta({manifestUrl:e})}catch(t){return{updated:!1,error:(t==null?void 0:t.message)||"OTA check failed"}}}async function Fo(e){const t=String(e).trim();if(!/^https:\/\//i.test(t))throw new Error("HTTPS APK download URL is required.");if(!$e()||!fe)throw new Error("Native APK updater is only available inside the Android app.");return await fe.downloadAndInstallApk({url:t})}function Ho(e){if(!$e()||!fe||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=fe.addListener("apkDownloadProgress",i=>{n||e(i||{})});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else t=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}function qo(e){if(!pe.isNativePlatform()||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=Mr.addListener("appStateChange",({isActive:i})=>{i&&!n&&e()});Promise.resolve(r).then(i=>{var a;if(n)try{(a=i==null?void 0:i.remove)==null||a.call(i)}catch{}else t=i}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}async function Pi(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if($e()&&fe)return await fe.downloadAndInstallApk({url:t});if(pe.isNativePlatform())try{return await wi.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}const Dt=gi;function Qn(e,t){const n=String(e||"").trim();return/^https?:\/\//i.test(n)?n:t}function It(e){const t=Number(e);return Number.isInteger(t)&&t>0?t:0}function Vo(e,t){const n=String(e||"").trim()||"0.0.0",r=It(t);return`rdm-dismiss-update-${n}-${r}`}function Wo(e,t={}){var l,c;if(!e||typeof e!="object")return null;const n=e.versionCode??e.apkVersionCode??e.androidVersionCode??e.appVersionCode??((l=e.version)==null?void 0:l.versionCode),r=It(n),i=e.versionName??e.apkVersionName??e.appVersion??((c=e.version)==null?void 0:c.versionName),a=String(i||"").trim();if(!r&&!a)return null;const s=String(t.versionName||ne.versionName).trim(),o=It(t.versionCode)||ne.versionCode;return{versionCode:r||o,versionName:a||s,apkDownloadUrl:Qn(e.apkDownloadUrl||e.downloadUrl||e.apkUrl,t.apkDownloadUrl||I.apkDownloadUrl),apkReleasesUrl:Qn(e.apkReleasesUrl||e.releasesUrl,t.apkReleasesUrl||I.apkReleasesUrl),notes:String(e.notes||e.updateNotes||"").trim(),forceUpdate:!!e.forceUpdate,source:"metadata.json"}}function jo({metadataUrl:e=Dt,isNative:t=Ve(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:i=Date.now()}={}){const a=Qn(e,Dt),s=c=>`${c}${c.includes("?")?"&":"?"}t=${i}`,o=[];return!(t||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||t&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(a)),[...new Set(o)]}async function xi({metadataUrl:e=Dt,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=Ve(),fallback:i=ne}={}){if(typeof t!="function")return null;const a=jo({metadataUrl:e,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of a)try{const c=await t(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const u=await c.json(),d=Wo(u,i);if(d)return{...d,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function Ai({installedVersionCode:e=ne.versionCode,installedVersionName:t=ne.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const i=Number(e)||0,a=Number(n)||0;if(a>0&&i>0){if(a>i)return!0;if(a<i)return!1}return r&&t?Yn(t,r)<0:!1}async function zo({metadataUrl:e=Dt,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=ki,installedFallback:i=ne,isNative:a=Ve()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=It(s==null?void 0:s.versionCode)||It(i==null?void 0:i.versionCode)||ne.versionCode,l=String((s==null?void 0:s.versionName)||(i==null?void 0:i.versionName)||ne.versionName).trim(),c=await xi({metadataUrl:e,fetchImpl:t,timeoutMs:n,isNative:a,fallback:{versionCode:o,versionName:l,apkDownloadUrl:I.apkDownloadUrl,apkReleasesUrl:I.apkReleasesUrl}});return c?{ok:!0,hasUpdate:Ai({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||Dt}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:I.apkDownloadUrl,releasesUrl:I.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Go(e,t=typeof sessionStorage<"u"?sessionStorage:null){if(!e||!t)return!1;try{const n=Vo(e.latestVersion||e.latestVersionName,e.latestCode||e.latestVersionCode),r=`rdm-dismiss-update-${e.latestVersion||e.latestVersionName}`;return t.getItem(n)==="1"||t.getItem(r)==="1"}catch{return!1}}async function Ko({checkResult:e=null,forcePrompt:t=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...i}={}){const a=e||await zo(i);return!a||!a.hasUpdate?{prompted:!1,result:a}:!t&&!a.forceUpdate&&Go(a,r)?{prompted:!1,dismissed:!0,result:a}:typeof n=="function"?(await n(a),{prompted:!0,result:a}):{prompted:!1,result:a}}const Xo="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Zn="rdm_apk_admin_unlocked_v1",er="rdm_apk_player_unlocked_v1",Mi={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Yo(e){function t(d,h){return d>>>h|d<<32-h}const n=Math.pow,r=n(2,32);let i="";const a=[],s=e.length*8,o=[],l=[];let c=0;const u={};for(let d=2;c<64;d++)if(!u[d]){for(let h=0;h<313;h+=d)u[h]=d;o[c]=n(d,.5)*r|0,l[c++]=n(d,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let d=0;d<e.length;d++){const h=e.charCodeAt(d);a[d>>2]|=h<<(3-d)%4*8}a[a.length]=s/r|0,a[a.length]=s;for(let d=0;d<a.length;){const h=a.slice(d,d+=16),f=o.slice(0);for(let b=0;b<64;b++){const w=h[b-15],v=h[b-2],y=o[0],S=o[4],$=o[7]+(t(S,6)^t(S,11)^t(S,25))+(S&o[5]^~S&o[6])+l[b]+(h[b]=b<16?h[b]:h[b-16]+(t(w,7)^t(w,18)^w>>>3)+h[b-7]+(t(v,17)^t(v,19)^v>>>10)|0),P=(t(y,2)^t(y,13)^t(y,22))+(y&o[1]^y&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+$|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=$+P|0}for(let b=0;b<8;b++)o[b]=o[b]+f[b]|0}for(let d=0;d<8;d++)for(let h=3;h+1;h--){const f=o[d]>>h*8&255;i+=(f<16?0:"")+f.toString(16)}return i}async function tr(e){var r,i;const t=String(e??"");try{if((i=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&i.digest){const a=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(a),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return Yo(n)}function Jo(){try{return localStorage.getItem(Zn)==="1"}catch{return!1}}function Cr(e){try{e?localStorage.setItem(Zn,"1"):localStorage.removeItem(Zn)}catch{}}function Qo(){try{const e=String(localStorage.getItem(er)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(Mi,e)?e:null}catch{return null}}function Kt(e){try{e?localStorage.setItem(er,String(e).trim().toUpperCase()):localStorage.removeItem(er)}catch{}}function je(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function we(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function be(){var e,t,n,r;return((r=(n=(t=(e=window.firebase)==null?void 0:e.firestore)==null?void 0:t.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}function Te(e){const t={};if(!e||typeof e!="object")return t;for(const[n,r]of Object.entries(e))n==="_docId"||n==="_profileUid"||n==="_col"||r!=null&&(t[n]=r);return t}function ft(e){const t=String((e==null?void 0:e.code)||""),n=String((e==null?void 0:e.message)||"");return t==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function Oe(e){if(ft(e)){const t=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return t.code="permission-denied",t}return e instanceof Error?e:new Error(String((e==null?void 0:e.message)||"Sync failed"))}const de=e=>({...e.data(),_docId:e.id}),m={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Jo(),apkPlayerId:Qo(),user:null,account:null,role:"guest",playerId:null,brandLogo:I.logoPath,apkDownloadUrl:I.apkDownloadUrl,apkReleasesUrl:I.apkReleasesUrl,appVersion:ne.versionName,appVersionCode:ne.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:qe.map(e=>({...e})),matches:[],news:[],updates:[],honours:zt.map(e=>({...e})),gallery:[],socials:Gt.map(e=>({...e})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function Ye(){return!!(m.user&&m.account&&m.account.active===!0&&m.account.role==="admin"&&m.role==="admin")}function ee(){return!!(Ye()||m.apkAdminUnlocked)}function Rr(e=""){return!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId)?!1:e?m.playerId===e:!0}function ze(){return Rr()?m.playerId:m.apkPlayerId?m.apkPlayerId:null}function _t(e=""){const t=ze();return t?e?t===e:!0:!1}function Er(){const e=ze();return e&&m.players.find(t=>t.id===e)||null}function Zo(e,t,n){const r=new Map(qe.map((l,c)=>[l.id,c+1])),i=new Map(qe.map(l=>[l.id,l]));let a;e.length>0?(a=e.map(l=>{const c=i.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Nt(l.image)?"":l.image||"",nick:"",bio:"",socials:[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_docId:l._docId||l.id}}),qe.forEach(l=>{a.some(c=>c.id===l.id)||a.push({...l})})):a=qe.map(l=>({...l})),a.sort((l,c)=>(l.order||999)-(c.order||999));const s=l=>{var c,u;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((u=l==null?void 0:l.updatedAt)==null?void 0:u.seconds)=="number"?l.updatedAt.seconds*1e3:0};return[...t].sort((l,c)=>{const u=s(l)-s(c);if(u!==0)return u;const d=n&&l._docId===n?1:0,h=n&&c._docId===n?1:0;return d-h}).forEach(l=>{const c=a.find(u=>u.id===l.playerId);c&&("jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Nt(l.image)?"":String(l.image)),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId)}),a.forEach(l=>{const c=Jn[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),a.filter(l=>l.active!==!1)}let Tr=[],Lr=[],st=[];function nr(){var t,n;const e=((n=(t=je())==null?void 0:t.currentUser)==null?void 0:n.uid)||"";m.players=Zo(Tr,Lr,e)}function el(e){const t=we();if(!t)return()=>{};st.forEach(a=>{try{a()}catch{}}),st=[];let n=null;const r=()=>{typeof e=="function"&&(clearTimeout(n),n=setTimeout(()=>{m.ready=!0,e()},50))},i=(a,s)=>{try{const o=t.collection(a).onSnapshot(l=>{s(l.docs.map(de)),r()},()=>{});st.push(o)}catch{}};i("TeamPlayers",a=>{Tr=a,nr()}),i("PlayerProfiles",a=>{Lr=a,nr()}),i("Matches",a=>{if(m.matches=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),i("News",a=>{m.news=a.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),i("Honours",a=>{m.honours=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):zt.map(s=>({...s}))}),i("Gallery",a=>{m.gallery=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Socials",a=>{m.socials=a.length?a.sort((s,o)=>(s.order||999)-(o.order||999)):Gt.map(s=>({...s}))}),i("PlayerStats",a=>{m.stats=a}),i("Achievements",a=>{m.achievements=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Availability",a=>{m.availability=a}),i("PlayingXI",a=>{m.lineups=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("TeamRecords",a=>{m.records=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Tournaments",a=>{m.tournaments=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Opponents",a=>{m.opponents=a.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),i("Updates",a=>{m.updates=a.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const a=t.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(Ti(s.data()||{}),r())},()=>{});st.push(a)}catch{}return()=>{clearTimeout(n),st.forEach(a=>{try{a()}catch{}}),st=[]}}async function he(){const e=we();if(!e)return m.loadError="Firebase is unavailable. Check your internet connection and retry.",m.ready=!0,!1;m.loadingData=!0,m.loadError="";try{const[t,n,r,i,a,s,o,l,c,u,d,h,f,b,w]=await Promise.all([e.collection("TeamPlayers").get(),e.collection("Matches").get(),e.collection("News").get(),e.collection("Honours").get(),e.collection("Gallery").get(),e.collection("Socials").get(),e.collection("PlayerProfiles").get(),e.collection("PlayerStats").get(),e.collection("Achievements").get(),e.collection("Availability").get(),e.collection("PlayingXI").get(),e.collection("TeamRecords").get(),e.collection("Tournaments").get(),e.collection("Opponents").get(),e.collection("Updates").get()]);Tr=t.docs.map(de),Lr=o.docs.map(de),nr(),m.matches=n.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.news=r.docs.map(de).sort((v,y)=>(y.pinned?1:0)-(v.pinned?1:0)||(y.createdMs||0)-(v.createdMs||0)),m.honours=i.empty?zt.map(v=>({...v})):i.docs.map(de).sort((v,y)=>(v.order||999)-(y.order||999)),m.gallery=a.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.socials=s.empty?Gt.map(v=>({...v})):s.docs.map(de).sort((v,y)=>(v.order||999)-(y.order||999)),m.stats=l.docs.map(de),m.achievements=c.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.availability=u.docs.map(de),m.lineups=d.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.records=h.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.tournaments=f.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.opponents=b.docs.map(de).sort((v,y)=>(y.createdMs||0)-(v.createdMs||0)),m.updates=w.docs.filter(v=>v.id!=="_news_updates_swap_v1").map(de).sort((v,y)=>(y.pinned?1:0)-(v.pinned?1:0)||(y.createdMs||0)-(v.createdMs||0));try{const v=await e.collection("BrandSettings").doc("main").get();v.exists&&Ti(v.data()||{})}catch{m.brandLogo=I.logoPath}return m.ready=!0,!0}catch(t){return console.error("Club data load failed",t),m.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",m.ready=!0,!1}finally{m.loadingData=!1}}async function Nr(e){var r,i,a,s;const t=je(),n=we();if(!e||!n)return m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(e.uid).get();if(!o.exists)return await((r=t==null?void 0:t.signOut)==null?void 0:r.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((i=t==null?void 0:t.signOut)==null?void 0:i.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return m.user=e,m.account=l,m.role="admin",m.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(m.players.some(d=>d.id===c)||qe.some(d=>d.id===c))?(m.user=e,m.account=l,m.role="player",m.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((a=t==null?void 0:t.signOut)==null?void 0:a.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=t==null?void 0:t.signOut)==null?void 0:s.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function Dr(e,t){const n=je();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=vi(e),i=String(t||"");if(!r||!i)throw new Error("EMAIL_PASSWORD_REQUIRED");const a=await n.signInWithEmailAndPassword(r,i),s=await Nr(a.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await he(),s}async function tl(e){const t=String(e||"");if(!t){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await tr(t);if(!(n?n===Xo:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}m.apkAdminUnlocked=!0,m.role="admin",Cr(!0);let i=Ye();const a=je();if(a&&!i)for(const s of vo)try{const o=await a.signInWithEmailAndPassword(s,t),l=await Nr(o.user);if(l.ok&&l.role==="admin"){i=!0;break}}catch{}try{await he()}catch{}return{ok:!0,role:"admin",cloudSynced:i}}async function nl(e,t){const n=String(e).trim().toUpperCase(),r=Mi[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const i=String(t||""),a=i.trim();if(!a){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await tr(i),o=a!==i?await tr(a):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}m.apkPlayerId=n,Kt(n),ee()||(m.role="player",m.playerId=n);try{await he()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:Rr(n)}}async function rl(e,t){const n=await Dr(e,t);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const i=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw i.code="NOT_PLAYER_ACCOUNT",i}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return m.apkPlayerId=n.playerId,Kt(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function al(e,t){const n=await Dr(e,t);if(n.role!=="admin"){await Ri();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return m.apkAdminUnlocked=!0,m.role="admin",Cr(!0),n}async function il(e){const t=je();if(!t)throw new Error("FIREBASE_UNAVAILABLE");const n=vi(e);if(!n)throw new Error("EMAIL_REQUIRED");await t.sendPasswordResetEmail(n)}async function Ci(){if(m.apkPlayerId=null,Kt(null),m.role==="player"||m.account&&m.account.role==="player"){const e=je();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null}m.apkAdminUnlocked?(m.role="admin",m.playerId=null):(m.role="guest",m.playerId=null)}async function Ri(){m.apkAdminUnlocked=!1,m.apkPlayerId=null,Cr(!1),Kt(null);const e=je();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null,m.role="guest",m.playerId=null}function sl(e){const t=je();return t?t.onAuthStateChanged(async n=>{if(!n){if(m.user=null,m.account=null,m.apkAdminUnlocked){m.role="admin",m.playerId=null,m.authChecked=!0,e({role:"admin",verified:!0});return}if(m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,m.authChecked=!0,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}m.role="guest",m.playerId=null,m.authChecked=!0,e({role:"guest",verified:!1});return}const r=await Nr(n);if(m.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(m.apkPlayerId=r.playerId,Kt(r.playerId)),!r.ok&&m.apkAdminUnlocked){m.role="admin",e({role:"admin",verified:!0});return}if(!r.ok&&m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}e({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(m.authChecked=!0,m.apkAdminUnlocked?(m.role="admin",e({role:"admin",verified:!0})):m.apkPlayerId?(m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0})):e({role:"guest",verified:!1}),()=>{})}function Ir(e){return e?ee()||ze()===e?!0:!!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId===e):!1}async function xt(e,t){const n=we();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!Ir(e))throw new Error("NOT_ALLOWED");const r=m.players.find(o=>o.id===e)||qe.find(o=>o.id===e);if(!r)throw new Error("PLAYER_NOT_FOUND");const i=r._profileUid||`profile_${e}`,a=Array.isArray(t.socials)?t.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:e,jersey:String(t.jersey??r.jersey??"").trim(),nick:String(t.nick??r.nick??"").trim(),bio:String(t.bio??r.bio??"").trim(),socials:a,updatedMs:Date.now(),updatedAt:be()};"image"in t&&(s.image=String(t.image||""));try{if(await n.collection("PlayerProfiles").doc(i).set(Te(s),{merge:!0}),"jersey"in t||"image"in t){const o=Te({id:e,jersey:s.jersey,updatedMs:s.updatedMs,updatedAt:be()});"image"in t&&(o.image=s.image);try{await n.collection("TeamPlayers").doc(e).set(o,{merge:!0})}catch{}}await he()}catch(o){throw Oe(o)}}async function Ei(e,t){const n=we();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(t||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!Ir(e))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(e).set({playerId:e,status:r,updatedAt:be()},{merge:!0}),await he()}catch(i){throw Oe(i)}}async function se(e,t,n){const r=we();if(!r||!ee())throw new Error("ADMIN_REQUIRED");const i=Te({...n,updatedAt:be()}),a=t&&!String(t).startsWith("loc_")?String(t):"";try{if((e==="Honours"||e==="Socials")&&(await r.collection(e).limit(1).get()).empty){const o=e==="Honours"?zt:Gt,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==a){const{_docId:u,...d}=c;l.set(r.collection(e).doc(u),Te({...d,updatedAt:be()}),{merge:!0})}}),await l.commit()}a?await r.collection(e).doc(a).set(i,{merge:!0}):await r.collection(e).add({...i,createdMs:i.createdMs||Date.now()}),await he()}catch(s){throw Oe(s)}}async function La(e,t){const n=we();if(!n||!ee())throw new Error("ADMIN_REQUIRED");const r=Te({...t,updatedAt:be()}),i=e&&!String(e).startsWith("loc_")?String(e):"";try{let a=i;i?await n.collection("Matches").doc(i).set(r,{merge:!0}):a=(await n.collection("Matches").add({...r,createdMs:r.createdMs||Date.now()})).id;const s=m.matches.findIndex(o=>o._docId===a||e&&o._docId===e);if(s>=0?m.matches[s]={...m.matches[s],...t,_docId:a}:m.matches.unshift({...t,_docId:a,createdMs:t.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return a}catch(a){throw Oe(a)}}async function ol(e,t){const n=we();if(!n||!ee())throw new Error("ADMIN_REQUIRED");const r=Te({id:e,name:String(t.name||"").trim(),role:String(t.role||"").trim(),detail:String(t.detail||"").trim(),jersey:String(t.jersey||"").trim(),active:!0,updatedAt:be()});"image"in t&&t.image!==void 0&&t.image!==null&&(r.image=String(t.image));const i=m.players.find(o=>o.id===e),a=(i==null?void 0:i._profileUid)||`profile_${e}`,s=Te({playerId:e,jersey:r.jersey,nick:String(t.nick??(i==null?void 0:i.nick)??"").trim(),bio:String(t.bio??(i==null?void 0:i.bio)??"").trim(),updatedMs:Date.now(),updatedAt:be()});"image"in t&&t.image!==void 0&&t.image!==null&&(s.image=String(t.image));try{await n.collection("TeamPlayers").doc(e).set(r,{merge:!0}),await n.collection("PlayerProfiles").doc(a).set(s,{merge:!0}),await he()}catch(o){throw Oe(o)}}async function ll(e){const t=we();if(!t||!ee())throw new Error("ADMIN_REQUIRED");const n=Number(e.appVersionCode),r=Te({appVersion:String(e.appVersion||I.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:m.appVersionCode||ne.versionCode,updateNotes:String(e.updateNotes??"").trim(),forceUpdate:!!e.forceUpdate,apkDownloadUrl:String(e.apkDownloadUrl||I.apkDownloadUrl).trim(),apkReleasesUrl:String(e.apkReleasesUrl||I.apkReleasesUrl).trim(),updatedMs:Date.now(),updatedAt:be()});e.logo&&(r.logo=String(e.logo));try{await t.collection("BrandSettings").doc("main").set(r,{merge:!0}),await he()}catch(i){throw Oe(i)}}function Ti(e){e&&(e.logo&&!Nt(e.logo)&&(m.brandLogo=e.logo),e.apkDownloadUrl&&/^https?:\/\//i.test(String(e.apkDownloadUrl).trim())&&(m.apkDownloadUrl=String(e.apkDownloadUrl).trim()),e.apkReleasesUrl&&/^https?:\/\//i.test(String(e.apkReleasesUrl).trim())&&(m.apkReleasesUrl=String(e.apkReleasesUrl).trim()),e.appVersion&&(m.appVersion=String(e.appVersion).trim()),Number.isFinite(Number(e.appVersionCode))&&(m.appVersionCode=Number(e.appVersionCode)),"updateNotes"in e&&(m.updateNotes=String(e.updateNotes||"")),"forceUpdate"in e&&(m.forceUpdate=!!e.forceUpdate))}async function cl(){const e=await ki();return e&&(e.versionName||e.versionCode)&&(m.nativeVersionName=String(e.versionName||ne.versionName).trim(),m.nativeVersionCode=Number(e.versionCode)||ne.versionCode,m.otaBuild=Number(e.otaBuild)||0,m.otaVersion=String(e.otaVersion||""),m.canInstallPackages=!!e.canInstallPackages),e}function Ot(){var a;const e=m.nativeVersionName||ne.versionName,t=Number(m.nativeVersionCode)||ne.versionCode,n=[];(m.appVersion||m.appVersionCode)&&n.push({versionName:m.appVersion||e,versionCode:Number(m.appVersionCode)||t,apkDownloadUrl:m.apkDownloadUrl||I.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||I.apkReleasesUrl,notes:m.updateNotes||"",forceUpdate:!!m.forceUpdate}),m.remoteVersionInfo&&n.push(m.remoteVersionInfo);let r={versionName:e,versionCode:t,apkDownloadUrl:m.apkDownloadUrl||I.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||I.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Yn(r.versionName,o)<0,u=Yn(r.versionName,o)===0&&l>r.versionCode;(c||u||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:Ai({installedVersionCode:t,installedVersionName:e,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:e,currentCode:t,otaBuild:Number(m.otaBuild)||0,otaVersion:m.otaVersion||"",canInstallPackages:!!m.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((a=m.remoteVersionInfo)==null?void 0:a.source)||"metadata.json"}}async function dl(){await cl().catch(()=>null);const e=await xi({isNative:Ve()}).catch(()=>null);if(e)return m.remoteVersionInfo={versionName:e.versionName,versionCode:e.versionCode,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,notes:e.notes,forceUpdate:!!e.forceUpdate,source:"metadata.json"},Ot();const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),5e3):null,r=[];!Ve()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${yo}?t=${Date.now()}`);for(const i of r)try{const a=await fetch(i,{cache:"no-store",signal:t==null?void 0:t.signal});if(!a.ok)continue;const s=await a.json();if(s&&(s.versionName||s.versionCode)){m.remoteVersionInfo={versionName:String(s.versionName||ne.versionName).trim(),versionCode:Number(s.versionCode)||ne.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||I.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||I.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),Ot()}async function rr(){const e=await Uo(go).catch(()=>({updated:!1})),t=await dl();return{otaResult:e,apkUpdate:t}}async function ul(e,t){const n=we();if(!n||!ee()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if((e==="Honours"||e==="Socials")&&(await n.collection(e).limit(1).get()).empty){const i=e==="Honours"?zt:Gt,a=n.batch();i.forEach(s=>{if(s._docId&&s._docId!==String(t)){const{_docId:o,...l}=s;a.set(n.collection(e).doc(o),Te({...l,updatedAt:be()}),{merge:!0})}}),await a.commit(),await he();return}await n.collection(e).doc(String(t)).delete(),await he()}catch(r){throw Oe(r)}}async function pl(e){const t=we();if(!t||!ee()||!e)throw new Error("ADMIN_REQUIRED");const n=qe.some(r=>r.id===e);try{n?await t.collection("TeamPlayers").doc(e).set({id:e,active:!1,updatedAt:be()},{merge:!0}):await t.collection("TeamPlayers").doc(e).delete(),await he()}catch(r){throw Oe(r)}}async function hl(e,t,n){const r=we();if(!r||!ee()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if(n){const i=await r.collection(e).where("pinned","==",!0).get();if(!i.empty){const a=r.batch();i.docs.forEach(s=>{s.id!==t&&a.set(s.ref,{pinned:!1,updatedAt:be()},{merge:!0})}),await a.commit()}}await r.collection(e).doc(t).set({pinned:!!n,updatedAt:be()},{merge:!0}),await he()}catch(i){throw Oe(i)}}function Je(e,t=960,n=.74){return new Promise((r,i)=>{if(!e)return r("");const a=new FileReader;a.onerror=()=>i(new Error("READ_FAILED")),a.onload=()=>{const s=new Image;s.onerror=()=>i(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,t/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return i(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=a.result},a.readAsDataURL(e)})}let Tt=[];function L(e){const t=document.getElementById("rdmToast");t&&(t.textContent=String(e||""),t.classList.add("show"),clearTimeout(t._timer),t._timer=setTimeout(()=>t.classList.remove("show"),2200))}function ar(){return Tt.length>0}function Li(){const e=Tt.pop();return e&&e.isConnected?(e.remove(),!0):!1}function it(e){return Tt.push(e),()=>{Tt=Tt.filter(t=>t!==e),e.isConnected&&e.remove()}}function Ni(e){return(e==null?void 0:e.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((e==null?void 0:e.message)||""))}function bt({title:e,message:t,confirmLabel:n="Confirm",danger:r=!1,onConfirm:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
  `,document.body.appendChild(s);const o=it(s);s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await i(),o()}catch(u){if(Ni(u)&&typeof a=="function"){o(),a(u);return}c.disabled=!1,L((u==null?void 0:u.message)||"Action failed")}}}function yt({title:e,subtitle:t="",fields:n,submitLabel:r="Save",onSubmit:i,onPermissionDenied:a}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const u=c.required?"required":"",d=p(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${p(c.label)}</span>
          <textarea name="${p(c.name)}" rows="${c.rows||4}" placeholder="${p(c.placeholder||"")}" ${u}>${d}</textarea>
        </label>
      `;if(c.type==="select"){const h=(c.options||[]).map(f=>{const b=typeof f=="object"?f.value:f,w=typeof f=="object"?f.label:f,v=String(b)===String(c.value??"")?"selected":"";return`<option value="${p(b)}" ${v}>${p(w)}</option>`}).join("");return`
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
  `,document.body.appendChild(s);const l=it(s);s.querySelector("[data-cancel]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const u=c.currentTarget,d=u.querySelector('[type="submit"]');d.disabled=!0;try{const h={};n.forEach(f=>{var w;const b=u.elements[f.name];b&&(f.type==="checkbox"?h[f.name]=b.checked:f.type==="file"?h[f.name]=((w=b.files)==null?void 0:w[0])||null:f.type==="textarea"?h[f.name]=String(b.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):h[f.name]=String(b.value??"").trim())}),await i(h),l()}catch(h){if(Ni(h)&&typeof a=="function"){l(),a(h);return}d.disabled=!1,L((h==null?void 0:h.message)||"Save failed")}}}function Hn({currentTheme:e,onSelectTheme:t}){const n=document.createElement("div");n.className="sheetOverlay show";const r=[{id:"royal",name:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"floodlight",name:"Floodlight Navy",desc:"Deep Stadium Navy & Championship Gold",swatches:["#070C18","#0F172A","#2563EB"]},{id:"emerald",name:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]},{id:"crimson",name:"Test Crimson",desc:"Editorial Chalk & Cricket Leather Crimson",swatches:["#FAF7F6","#FFFFFF","#9F1239"]}];n.innerHTML=`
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
  `,document.body.appendChild(n);const i=it(n);n.addEventListener("click",a=>{a.target===n&&i()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{t(a.dataset.pickTheme),i()})})}function ir(e,t=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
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
  `,document.body.appendChild(n);const r=it(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",i=>{(i.target===n||i.target.classList.contains("lightboxCanvas"))&&r()})}function ml({onSaveDataUrl:e}){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var i;const n=(i=t.files)==null?void 0:i[0];if(!n)return;const r=new FileReader;r.onload=()=>{const a=new Image;a.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=it(s),l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),u=l.getContext("2d"),d={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},h=()=>{u.clearRect(0,0,300,300);const b=Math.max(300/a.width,300/a.height)*d.scale,w=a.width*b,v=a.height*b,y=(300-w)/2+d.x,S=(300-v)/2+d.y;u.save(),u.beginPath(),u.arc(150,150,146,0,Math.PI*2),u.clip(),u.drawImage(a,y,S,w,v),u.restore()};h(),c.oninput=f=>{d.scale=Number(f.target.value)||1,h()},l.onpointerdown=f=>{d.drag=!0,d.lx=f.clientX,d.ly=f.clientY,l.setPointerCapture(f.pointerId)},l.onpointermove=f=>{d.drag&&(d.x+=f.clientX-d.lx,d.y+=f.clientY-d.ly,d.lx=f.clientX,d.ly=f.clientY,h())},l.onpointerup=()=>{d.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",f=>{f.target===s&&o()}),s.querySelector("[data-save]").onclick=async f=>{const b=f.currentTarget;b.disabled=!0;try{const w=document.createElement("canvas");w.width=320,w.height=320,w.getContext("2d").drawImage(l,0,0,320,320);const v=w.toDataURL("image/jpeg",.72);await e(v),o()}catch(w){b.disabled=!1,L((w==null?void 0:w.message)||"Photo save failed")}}},a.src=r.result},r.readAsDataURL(n)},t.click()}async function Di({player:e,brandLogo:t}){var w,v;const i=document.createElement("canvas");i.width=1080,i.height=1350;const a=i.getContext("2d"),s=y=>new Promise((S,$)=>{const P=new Image;P.crossOrigin="anonymous",P.onload=()=>S(P),P.onerror=$,P.src=y}),o=(y,S,$,P,A,C,T)=>{a.beginPath(),a.moveTo(y+A,S),a.arcTo(y+$,S,y+$,S+P,A),a.arcTo(y+$,S+P,y,S+P,A),a.arcTo(y,S+P,y,S,A),a.arcTo(y,S,y+$,S,A),a.closePath(),C&&(a.fillStyle=C,a.fill()),T&&(a.strokeStyle=T,a.lineWidth=2,a.stroke())},l=a.createLinearGradient(0,0,1080,1350);l.addColorStop(0,"#F5F7FB"),l.addColorStop(1,"#E8EEF8"),a.fillStyle=l,a.fillRect(0,0,1080,1350),o(40,40,1e3,1270,28,"#FFFFFF","#DCE4F0"),o(80,80,920,8,4,"#1D4ED8",null);let c=null;try{c=await s(t||I.logoPath)}catch{}c&&a.drawImage(c,84,120,74,74),a.textAlign="left",a.fillStyle="#0B1324",a.font='700 34px "Outfit", "Plus Jakarta Sans", sans-serif',a.fillText("REHAN DOMINATORS MAHUAWAN",176,156),a.fillStyle="#576780",a.font='600 18px "Plus Jakarta Sans", sans-serif',a.fillText("MAHUAWAN · GOPALGANJ · BIHAR",176,186);let u=null;try{u=await s(Pr(e.image,t))}catch{u=c}if(u){a.save(),a.beginPath(),a.arc(1080/2,370,140,0,Math.PI*2),a.clip();const y=Math.max(280/u.width,280/u.height);a.drawImage(u,1080/2-u.width*y/2,370-u.height*y/2,u.width*y,u.height*y),a.restore(),a.strokeStyle="#1D4ED8",a.lineWidth=8,a.beginPath(),a.arc(1080/2,370,146,0,Math.PI*2),a.stroke()}a.textAlign="center",a.fillStyle="#0B1324",a.font='700 58px "Outfit", "Plus Jakarta Sans", sans-serif',a.fillText(_(e.name),1080/2,580),o(120,620,840,124,18,"#F5F7FB","#DCE4F0"),a.fillStyle="#1D4ED8",a.font='700 16px "Plus Jakarta Sans", sans-serif',a.fillText("PLAYER CODE",330,662),a.fillText("JERSEY NUMBER",750,662),a.fillStyle="#0B1324",a.font='700 30px "JetBrains Mono", monospace',a.fillText(ve[e.id]||e.id,330,708),a.fillText(e.jersey?`#${e.jersey}`:"—",750,708),o(120,774,840,140,18,"#EAEFF7","#DCE4F0"),a.fillStyle="#1D4ED8",a.font='700 24px "Plus Jakarta Sans", sans-serif',a.fillText(_(e.role||""),1080/2,828),a.fillStyle="#27344D",a.font='600 20px "Plus Jakarta Sans", sans-serif',a.fillText(_(e.detail||"").slice(0,66),1080/2,872),a.fillStyle="#B45309",a.font='700 18px "Plus Jakarta Sans", sans-serif',a.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",1080/2,1234),a.fillStyle="#576780",a.font='600 15px "JetBrains Mono", monospace',a.fillText("RDM OFFICIAL · PLAYER IDENTITY CARD",1080/2,1266);const d=`${e.id}-${String(e.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`,h=await new Promise(y=>i.toBlob(y,"image/png"));if(h&&typeof navigator<"u"&&typeof navigator.share=="function"&&typeof File=="function")try{const y=new File([h],d,{type:"image/png"});if(typeof navigator.canShare=="function"?navigator.canShare({files:[y]}):!0){await navigator.share({files:[y],title:`${_(e.name)} · RDM Player Card`,text:`${_(e.name)} (${ve[e.id]||e.id}) — Rehan Dominators Mahuawan`}),L("Player card ready to save or share");return}}catch(y){if(y&&y.name==="AbortError")return}const f=i.toDataURL("image/png");if(!!!((v=(w=window.Capacitor)==null?void 0:w.isNativePlatform)!=null&&v.call(w))){const y=document.createElement("a");y.href=f,y.download=d,document.body.appendChild(y),y.click(),y.remove(),L("Player card downloaded");return}ir(f,`${_(e.name)} · RDM Player Card`),L("Player card generated")}function fl({currentVersion:e,currentCode:t=0,latestVersion:n,latestCode:r=0,notes:i,forceUpdate:a=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:u}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const d=document.createElement("div");d.id="rdmUpdateSheetOverlay",d.className="sheetOverlay show";let h=!!(s&&o);const f=s?h?"Allow App Updates Setting":`Update App In-Place (v${p(n)})`:`Download APK v${p(n)}`,b=Number(t)>0?` (Code ${Number(t)})`:"",w=Number(r)>0?` (Code ${Number(r)})`:"",v=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};d.innerHTML=`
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
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${p(n)}${p(w)}</span>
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
        <button type="button" class="btnPrimary" data-download>${f}</button>
      </div>
    </div>
  `,document.body.appendChild(d);const y=it(d),S=d.querySelector("#rdmUpdatePermBox"),$=d.querySelector("#rdmUpdateProgressWrap"),P=d.querySelector("#rdmUpdateStatusText"),A=d.querySelector("#rdmUpdatePercentText"),C=d.querySelector("#rdmUpdateProgressFill"),T=d.querySelector("#rdmUpdateErrorBox"),M=d.querySelector("[data-download]"),q=d.querySelector("[data-later]");let V=()=>{};const F=()=>{V(),y()};typeof u=="function"&&(V=u(({percent:R=0,downloadedBytes:U=0,totalBytes:W=0})=>{$.style.display="block",T.style.display="none";const x=Math.max(0,Math.min(100,Number(R)||0));C.style.width=`${x}%`,A.textContent=`${x}%`;const N=(U/(1024*1024)).toFixed(1);if(W>0){const E=(W/1048576).toFixed(1);P.textContent=x>=100?"Verifying & opening Android updater...":`Downloading ${N} / ${E} MB...`}else P.textContent=`Downloading ${N} MB...`})),q&&(q.onclick=()=>{v(),F()}),a||d.addEventListener("click",R=>{R.target===d&&(v(),F())}),M.onclick=async()=>{if(T.style.display="none",s&&h){h=!1,S.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),a||F();return}M.disabled=!0,M.textContent="Downloading Update...",$.style.display="block",P.textContent="Starting secure download...";try{const R=await(l==null?void 0:l());if(R&&R.needsPermission){h=!0,S.style.display="flex",$.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}P.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",C.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,a||setTimeout(()=>F(),900)}catch(R){M.disabled=!1,M.textContent=`Retry Update (v${n})`,T.textContent=(R==null?void 0:R.message)||"Unable to download update. Please check your connection and try again.",T.style.display="block"}}}function Or({title:e,subtitle:t="",bodyHtml:n="",wide:r=!1,onReady:i}){const a=document.createElement("div");a.className="sheetOverlay show",a.innerHTML=`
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
  `,document.body.appendChild(a);const s=it(a);return a.querySelector("[data-close-sheet]").onclick=s,a.addEventListener("click",o=>{o.target===a&&s()}),typeof i=="function"&&i(a,s),s}function Lt(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Ii(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Br(e){let t,n,r;e.length!==2?(t=Lt,n=(o,l)=>Lt(e(o),l),r=(o,l)=>e(o)-l):(t=e===Lt||e===Ii?e:bl,n=e,r=e);function i(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<0?c=d+1:u=d}while(c<u)}return c}function a(o,l,c=0,u=o.length){if(c<u){if(t(l,l)!==0)return u;do{const d=c+u>>>1;n(o[d],l)<=0?c=d+1:u=d}while(c<u)}return c}function s(o,l,c=0,u=o.length){const d=i(o,l,c,u-1);return d>c&&r(o[d-1],l)>-r(o[d],l)?d-1:d}return{left:i,center:s,right:a}}function bl(){return 0}function yl(e){return e===null?NaN:+e}const gl=Br(Lt),sr=gl.right;Br(yl).center;class or extends Map{constructor(t,n=Sl){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,i]of t)this.set(r,i)}get(t){return super.get(Na(this,t))}has(t){return super.has(Na(this,t))}set(t,n){return super.set(vl(this,t),n)}delete(t){return super.delete(wl(this,t))}}function Na({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function vl({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function wl({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function Sl(e){return e!==null&&typeof e=="object"?e.valueOf():e}const _l=Math.sqrt(50),$l=Math.sqrt(10),kl=Math.sqrt(2);function un(e,t,n){const r=(t-e)/Math.max(0,n),i=Math.floor(Math.log10(r)),a=r/Math.pow(10,i),s=a>=_l?10:a>=$l?5:a>=kl?2:1;let o,l,c;return i<0?(c=Math.pow(10,-i)/s,o=Math.round(e*c),l=Math.round(t*c),o/c<e&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,i)*s,o=Math.round(e/c),l=Math.round(t/c),o*c<e&&++o,l*c>t&&--l),l<o&&.5<=n&&n<2?un(e,t,n*2):[o,l,c]}function Oi(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[i,a,s]=r?un(t,e,n):un(e,t,n);if(!(a>=i))return[];const o=a-i+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(a-c)/-s;else for(let c=0;c<o;++c)l[c]=(a-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(i+c)/-s;else for(let c=0;c<o;++c)l[c]=(i+c)*s;return l}function pn(e,t,n){return t=+t,e=+e,n=+n,un(e,t,n)[2]}function Bi(e,t,n){t=+t,e=+e,n=+n;const r=t<e,i=r?pn(t,e,n):pn(e,t,n);return(r?-1:1)*(i<0?1/-i:i)}function Ui(e,t,n){e=+e,t=+t,n=(i=arguments.length)<2?(t=e,e=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((t-e)/n))|0,a=new Array(i);++r<i;)a[r]=e+r*n;return a}function Pl(e){return e}var xl=4,Da=1e-6;function Al(e){return"translate(0,"+e+")"}function Ml(e){return t=>+e(t)}function Cl(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function Rl(){return!this.__axis}function El(e,t){var n=[],r=null,i=null,a=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,u="x",d=Al;function h(f){var b=r??(t.ticks?t.ticks.apply(t,n):t.domain()),w=i??(t.tickFormat?t.tickFormat.apply(t,n):Pl),v=Math.max(a,0)+o,y=t.range(),S=+y[0]+l,$=+y[y.length-1]+l,P=(t.bandwidth?Cl:Ml)(t.copy(),l),A=f.selection?f.selection():f,C=A.selectAll(".domain").data([null]),T=A.selectAll(".tick").data(b,t).order(),M=T.exit(),q=T.enter().append("g").attr("class","tick"),V=T.select("line"),F=T.select("text");C=C.merge(C.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),T=T.merge(q),V=V.merge(q.append("line").attr("stroke","currentColor").attr(u+"2",c*a)),F=F.merge(q.append("text").attr("fill","currentColor").attr(u,c*v).attr("dy","0.32em")),f!==A&&(C=C.transition(f),T=T.transition(f),V=V.transition(f),F=F.transition(f),M=M.transition(f).attr("opacity",Da).attr("transform",function(R){return isFinite(R=P(R))?d(R+l):this.getAttribute("transform")}),q.attr("opacity",Da).attr("transform",function(R){var U=this.parentNode.__axis;return d((U&&isFinite(U=U(R))?U:P(R))+l)})),M.remove(),C.attr("d",s?"M"+c*s+","+S+"H"+l+"V"+$+"H"+c*s:"M"+l+","+S+"V"+$),T.attr("opacity",1).attr("transform",function(R){return d(P(R)+l)}),V.attr(u+"2",c*a),F.attr(u,c*v).text(w),A.filter(Rl).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=P})}return h.scale=function(f){return arguments.length?(t=f,h):t},h.ticks=function(){return n=Array.from(arguments),h},h.tickArguments=function(f){return arguments.length?(n=f==null?[]:Array.from(f),h):n.slice()},h.tickValues=function(f){return arguments.length?(r=f==null?null:Array.from(f),h):r&&r.slice()},h.tickFormat=function(f){return arguments.length?(i=f,h):i},h.tickSize=function(f){return arguments.length?(a=s=+f,h):a},h.tickSizeInner=function(f){return arguments.length?(a=+f,h):a},h.tickSizeOuter=function(f){return arguments.length?(s=+f,h):s},h.tickPadding=function(f){return arguments.length?(o=+f,h):o},h.offset=function(f){return arguments.length?(l=+f,h):l},h}function Fi(e){return El(xl,e)}var Tl={value:()=>{}};function Ur(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new sn(n)}function sn(e){this._=e}function Ll(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",i=n.indexOf(".");if(i>=0&&(r=n.slice(i+1),n=n.slice(0,i)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}sn.prototype=Ur.prototype={constructor:sn,on:function(e,t){var n=this._,r=Ll(e+"",n),i,a=-1,s=r.length;if(arguments.length<2){for(;++a<s;)if((i=(e=r[a]).type)&&(i=Nl(n[i],e.name)))return i;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++a<s;)if(i=(e=r[a]).type)n[i]=Ia(n[i],e.name,t);else if(t==null)for(i in n)n[i]=Ia(n[i],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new sn(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=new Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function Nl(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function Ia(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=Tl,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var lr="http://www.w3.org/1999/xhtml",cr={svg:"http://www.w3.org/2000/svg",xhtml:lr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function Xt(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),cr.hasOwnProperty(t)?{space:cr[t],local:e}:e}function Dl(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===lr&&t.documentElement.namespaceURI===lr?t.createElement(e):t.createElementNS(n,e)}}function Il(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Fr(e){var t=Xt(e);return(t.local?Il:Dl)(t)}function Ol(){}function En(e){return e==null?Ol:function(){return this.querySelector(e)}}function Bl(e){typeof e!="function"&&(e=En(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=new Array(s),l,c,u=0;u<s;++u)(l=a[u])&&(c=e.call(l,l.__data__,u,a))&&("__data__"in l&&(c.__data__=l.__data__),o[u]=c);return new ye(r,this._parents)}function Ul(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Fl(){return[]}function Hr(e){return e==null?Fl:function(){return this.querySelectorAll(e)}}function Hl(e){return function(){return Ul(e.apply(this,arguments))}}function ql(e){typeof e=="function"?e=Hl(e):e=Hr(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var s=t[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(e.call(l,l.__data__,c,s)),i.push(l));return new ye(r,i)}function qr(e){return function(){return this.matches(e)}}function Hi(e){return function(t){return t.matches(e)}}var Vl=Array.prototype.find;function Wl(e){return function(){return Vl.call(this.children,e)}}function jl(){return this.firstElementChild}function zl(e){return this.select(e==null?jl:Wl(typeof e=="function"?e:Hi(e)))}var Gl=Array.prototype.filter;function Kl(){return Array.from(this.children)}function Xl(e){return function(){return Gl.call(this.children,e)}}function Yl(e){return this.selectAll(e==null?Kl:Xl(typeof e=="function"?e:Hi(e)))}function Jl(e){typeof e!="function"&&(e=qr(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&e.call(l,l.__data__,c,a)&&o.push(l);return new ye(r,this._parents)}function qi(e){return new Array(e.length)}function Ql(){return new ye(this._enter||this._groups.map(qi),this._parents)}function hn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}hn.prototype={constructor:hn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Zl(e){return function(){return e}}function ec(e,t,n,r,i,a){for(var s=0,o,l=t.length,c=a.length;s<c;++s)(o=t[s])?(o.__data__=a[s],r[s]=o):n[s]=new hn(e,a[s]);for(;s<l;++s)(o=t[s])&&(i[s]=o)}function tc(e,t,n,r,i,a,s){var o,l,c=new Map,u=t.length,d=a.length,h=new Array(u),f;for(o=0;o<u;++o)(l=t[o])&&(h[o]=f=s.call(l,l.__data__,o,t)+"",c.has(f)?i[o]=l:c.set(f,l));for(o=0;o<d;++o)f=s.call(e,a[o],o,a)+"",(l=c.get(f))?(r[o]=l,l.__data__=a[o],c.delete(f)):n[o]=new hn(e,a[o]);for(o=0;o<u;++o)(l=t[o])&&c.get(h[o])===l&&(i[o]=l)}function nc(e){return e.__data__}function rc(e,t){if(!arguments.length)return Array.from(this,nc);var n=t?tc:ec,r=this._parents,i=this._groups;typeof e!="function"&&(e=Zl(e));for(var a=i.length,s=new Array(a),o=new Array(a),l=new Array(a),c=0;c<a;++c){var u=r[c],d=i[c],h=d.length,f=ac(e.call(u,u&&u.__data__,c,r)),b=f.length,w=o[c]=new Array(b),v=s[c]=new Array(b),y=l[c]=new Array(h);n(u,d,w,v,y,f,t);for(var S=0,$=0,P,A;S<b;++S)if(P=w[S]){for(S>=$&&($=S+1);!(A=v[$])&&++$<b;);P._next=A||null}}return s=new ye(s,r),s._enter=o,s._exit=l,s}function ac(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function ic(){return new ye(this._exit||this._groups.map(qi),this._parents)}function sc(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(i=t(i),i&&(i=i.selection())),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function oc(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,s=Math.min(i,a),o=new Array(i),l=0;l<s;++l)for(var c=n[l],u=r[l],d=c.length,h=o[l]=new Array(d),f,b=0;b<d;++b)(f=c[b]||u[b])&&(h[b]=f);for(;l<i;++l)o[l]=n[l];return new ye(o,this._parents)}function lc(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],s;--i>=0;)(s=r[i])&&(a&&s.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(s,a),a=s);return this}function cc(e){e||(e=dc);function t(d,h){return d&&h?e(d.__data__,h.__data__):!d-!h}for(var n=this._groups,r=n.length,i=new Array(r),a=0;a<r;++a){for(var s=n[a],o=s.length,l=i[a]=new Array(o),c,u=0;u<o;++u)(c=s[u])&&(l[u]=c);l.sort(t)}return new ye(i,this._parents).order()}function dc(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function uc(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function pc(){return Array.from(this)}function hc(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var s=r[i];if(s)return s}return null}function mc(){let e=0;for(const t of this)++e;return e}function fc(){return!this.node()}function bc(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,s=i.length,o;a<s;++a)(o=i[a])&&e.call(o,o.__data__,a,i);return this}function yc(e){return function(){this.removeAttribute(e)}}function gc(e){return function(){this.removeAttributeNS(e.space,e.local)}}function vc(e,t){return function(){this.setAttribute(e,t)}}function wc(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Sc(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function _c(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function $c(e,t){var n=Xt(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?gc:yc:typeof t=="function"?n.local?_c:Sc:n.local?wc:vc)(n,t))}function Vr(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function kc(e){return function(){this.style.removeProperty(e)}}function Pc(e,t,n){return function(){this.style.setProperty(e,t,n)}}function xc(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Ac(e,t,n){return arguments.length>1?this.each((t==null?kc:typeof t=="function"?xc:Pc)(e,t,n??"")):nt(this.node(),e)}function nt(e,t){return e.style.getPropertyValue(t)||Vr(e).getComputedStyle(e,null).getPropertyValue(t)}function Mc(e){return function(){delete this[e]}}function Cc(e,t){return function(){this[e]=t}}function Rc(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Ec(e,t){return arguments.length>1?this.each((t==null?Mc:typeof t=="function"?Rc:Cc)(e,t)):this.node()[e]}function Vi(e){return e.trim().split(/^|\s+/)}function Wr(e){return e.classList||new Wi(e)}function Wi(e){this._node=e,this._names=Vi(e.getAttribute("class")||"")}Wi.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function ji(e,t){for(var n=Wr(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function zi(e,t){for(var n=Wr(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function Tc(e){return function(){ji(this,e)}}function Lc(e){return function(){zi(this,e)}}function Nc(e,t){return function(){(t.apply(this,arguments)?ji:zi)(this,e)}}function Dc(e,t){var n=Vi(e+"");if(arguments.length<2){for(var r=Wr(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t=="function"?Nc:t?Tc:Lc)(n,t))}function Ic(){this.textContent=""}function Oc(e){return function(){this.textContent=e}}function Bc(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Uc(e){return arguments.length?this.each(e==null?Ic:(typeof e=="function"?Bc:Oc)(e)):this.node().textContent}function Fc(){this.innerHTML=""}function Hc(e){return function(){this.innerHTML=e}}function qc(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Vc(e){return arguments.length?this.each(e==null?Fc:(typeof e=="function"?qc:Hc)(e)):this.node().innerHTML}function Wc(){this.nextSibling&&this.parentNode.appendChild(this)}function jc(){return this.each(Wc)}function zc(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Gc(){return this.each(zc)}function Kc(e){var t=typeof e=="function"?e:Fr(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Xc(){return null}function Yc(e,t){var n=typeof e=="function"?e:Fr(e),r=t==null?Xc:typeof t=="function"?t:En(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Jc(){var e=this.parentNode;e&&e.removeChild(this)}function Qc(){return this.each(Jc)}function Zc(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function ed(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function td(e){return this.select(e?ed:Zc)}function nd(e){return arguments.length?this.property("__data__",e):this.node().__data__}function rd(e){return function(t){e.call(this,t,this.__data__)}}function ad(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function id(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function sd(e,t,n){return function(){var r=this.__on,i,a=rd(t);if(r){for(var s=0,o=r.length;s<o;++s)if((i=r[s]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function od(e,t,n){var r=ad(e+""),i,a=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,u;l<c;++l)for(i=0,u=o[l];i<a;++i)if((s=r[i]).type===u.type&&s.name===u.name)return u.value}return}for(o=t?sd:id,i=0;i<a;++i)this.each(o(r[i],t,n));return this}function Gi(e,t,n){var r=Vr(e),i=r.CustomEvent;typeof i=="function"?i=new i(t,n):(i=r.document.createEvent("Event"),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function ld(e,t){return function(){return Gi(this,e,t)}}function cd(e,t){return function(){return Gi(this,e,t.apply(this,arguments))}}function dd(e,t){return this.each((typeof t=="function"?cd:ld)(e,t))}function*ud(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,s;i<a;++i)(s=r[i])&&(yield s)}var Ki=[null];function ye(e,t){this._groups=e,this._parents=t}function $t(){return new ye([[document.documentElement]],Ki)}function pd(){return this}ye.prototype=$t.prototype={constructor:ye,select:Bl,selectAll:ql,selectChild:zl,selectChildren:Yl,filter:Jl,data:rc,enter:Ql,exit:ic,join:sc,merge:oc,selection:pd,order:lc,sort:cc,call:uc,nodes:pc,node:hc,size:mc,empty:fc,each:bc,attr:$c,style:Ac,property:Ec,classed:Dc,text:Uc,html:Vc,raise:jc,lower:Gc,append:Kc,insert:Yc,remove:Qc,clone:td,datum:nd,on:od,dispatch:dd,[Symbol.iterator]:ud};function Xi(e){return typeof e=="string"?new ye([[document.querySelector(e)]],[document.documentElement]):new ye([[e]],Ki)}var hd=0;function Oa(){this._="@"+(++hd).toString(36)}Oa.prototype={constructor:Oa,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function kt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function Yt(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Ge(){}var rt=.7,gt=1/rt,dt="\\s*([+-]?\\d+)\\s*",Bt="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",Pe="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",md=/^#([0-9a-f]{3,8})$/,fd=new RegExp(`^rgb\\(${dt},${dt},${dt}\\)$`),bd=new RegExp(`^rgb\\(${Pe},${Pe},${Pe}\\)$`),yd=new RegExp(`^rgba\\(${dt},${dt},${dt},${Bt}\\)$`),gd=new RegExp(`^rgba\\(${Pe},${Pe},${Pe},${Bt}\\)$`),vd=new RegExp(`^hsl\\(${Bt},${Pe},${Pe}\\)$`),wd=new RegExp(`^hsla\\(${Bt},${Pe},${Pe},${Bt}\\)$`),Ba={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};kt(Ge,We,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ua,formatHex:Ua,formatHex8:Sd,formatHsl:_d,formatRgb:Fa,toString:Fa});function Ua(){return this.rgb().formatHex()}function Sd(){return this.rgb().formatHex8()}function _d(){return Yi(this).formatHsl()}function Fa(){return this.rgb().formatRgb()}function We(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=md.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Ha(t):n===3?new le(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?en(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?en(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=fd.exec(e))?new le(t[1],t[2],t[3],1):(t=bd.exec(e))?new le(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=yd.exec(e))?en(t[1],t[2],t[3],t[4]):(t=gd.exec(e))?en(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=vd.exec(e))?Wa(t[1],t[2]/100,t[3]/100,1):(t=wd.exec(e))?Wa(t[1],t[2]/100,t[3]/100,t[4]):Ba.hasOwnProperty(e)?Ha(Ba[e]):e==="transparent"?new le(NaN,NaN,NaN,0):null}function Ha(e){return new le(e>>16&255,e>>8&255,e&255,1)}function en(e,t,n,r){return r<=0&&(e=t=n=NaN),new le(e,t,n,r)}function jr(e){return e instanceof Ge||(e=We(e)),e?(e=e.rgb(),new le(e.r,e.g,e.b,e.opacity)):new le}function mn(e,t,n,r){return arguments.length===1?jr(e):new le(e,t,n,r??1)}function le(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}kt(le,mn,Yt(Ge,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new le(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new le(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new le(Ze(this.r),Ze(this.g),Ze(this.b),fn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:qa,formatHex:qa,formatHex8:$d,formatRgb:Va,toString:Va}));function qa(){return`#${Qe(this.r)}${Qe(this.g)}${Qe(this.b)}`}function $d(){return`#${Qe(this.r)}${Qe(this.g)}${Qe(this.b)}${Qe((isNaN(this.opacity)?1:this.opacity)*255)}`}function Va(){const e=fn(this.opacity);return`${e===1?"rgb(":"rgba("}${Ze(this.r)}, ${Ze(this.g)}, ${Ze(this.b)}${e===1?")":`, ${e})`}`}function fn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function Ze(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function Qe(e){return e=Ze(e),(e<16?"0":"")+e.toString(16)}function Wa(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Se(e,t,n,r)}function Yi(e){if(e instanceof Se)return new Se(e.h,e.s,e.l,e.opacity);if(e instanceof Ge||(e=We(e)),!e)return new Se;if(e instanceof Se)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),s=NaN,o=a-i,l=(a+i)/2;return o?(t===a?s=(n-r)/o+(n<r)*6:n===a?s=(r-t)/o+2:s=(t-n)/o+4,o/=l<.5?a+i:2-a-i,s*=60):o=l>0&&l<1?0:s,new Se(s,o,l,e.opacity)}function Ji(e,t,n,r){return arguments.length===1?Yi(e):new Se(e,t,n,r??1)}function Se(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}kt(Se,Ji,Yt(Ge,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new Se(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new Se(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new le(qn(e>=240?e-240:e+120,i,r),qn(e,i,r),qn(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new Se(ja(this.h),tn(this.s),tn(this.l),fn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=fn(this.opacity);return`${e===1?"hsl(":"hsla("}${ja(this.h)}, ${tn(this.s)*100}%, ${tn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function ja(e){return e=(e||0)%360,e<0?e+360:e}function tn(e){return Math.max(0,Math.min(1,e||0))}function qn(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Qi=Math.PI/180,Zi=180/Math.PI,bn=18,es=.96422,ts=1,ns=.82521,rs=4/29,ut=6/29,as=3*ut*ut,kd=ut*ut*ut;function is(e){if(e instanceof xe)return new xe(e.l,e.a,e.b,e.opacity);if(e instanceof Ee)return ls(e);e instanceof le||(e=jr(e));var t=zn(e.r),n=zn(e.g),r=zn(e.b),i=Vn((.2225045*t+.7168786*n+.0606169*r)/ts),a,s;return t===n&&n===r?a=s=i:(a=Vn((.4360747*t+.3850649*n+.1430804*r)/es),s=Vn((.0139322*t+.0971045*n+.7141733*r)/ns)),new xe(116*i-16,500*(a-i),200*(i-s),e.opacity)}function ss(e,t,n,r){return arguments.length===1?is(e):new xe(e,t,n,r??1)}function xe(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}kt(xe,ss,Yt(Ge,{brighter(e){return new xe(this.l+bn*(e??1),this.a,this.b,this.opacity)},darker(e){return new xe(this.l-bn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=es*Wn(t),e=ts*Wn(e),n=ns*Wn(n),new le(jn(3.1338561*t-1.6168667*e-.4906146*n),jn(-.9787684*t+1.9161415*e+.033454*n),jn(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function Vn(e){return e>kd?Math.pow(e,1/3):e/as+rs}function Wn(e){return e>ut?e*e*e:as*(e-rs)}function jn(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function zn(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Pd(e){if(e instanceof Ee)return new Ee(e.h,e.c,e.l,e.opacity);if(e instanceof xe||(e=is(e)),e.a===0&&e.b===0)return new Ee(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Zi;return new Ee(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function os(e,t,n,r){return arguments.length===1?Pd(e):new Ee(e,t,n,r??1)}function Ee(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function ls(e){if(isNaN(e.h))return new xe(e.l,0,0,e.opacity);var t=e.h*Qi;return new xe(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}kt(Ee,os,Yt(Ge,{brighter(e){return new Ee(this.h,this.c,this.l+bn*(e??1),this.opacity)},darker(e){return new Ee(this.h,this.c,this.l-bn*(e??1),this.opacity)},rgb(){return ls(this).rgb()}}));var cs=-.14861,zr=1.78277,Gr=-.29227,Tn=-.90649,Ut=1.97294,za=Ut*Tn,Ga=Ut*zr,Ka=zr*Gr-Tn*cs;function xd(e){if(e instanceof et)return new et(e.h,e.s,e.l,e.opacity);e instanceof le||(e=jr(e));var t=e.r/255,n=e.g/255,r=e.b/255,i=(Ka*r+za*t-Ga*n)/(Ka+za-Ga),a=r-i,s=(Ut*(n-i)-Gr*a)/Tn,o=Math.sqrt(s*s+a*a)/(Ut*i*(1-i)),l=o?Math.atan2(s,a)*Zi-120:NaN;return new et(l<0?l+360:l,o,i,e.opacity)}function yn(e,t,n,r){return arguments.length===1?xd(e):new et(e,t,n,r??1)}function et(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}kt(et,yn,Yt(Ge,{brighter(e){return e=e==null?gt:Math.pow(gt,e),new et(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?rt:Math.pow(rt,e),new et(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Qi,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),i=Math.sin(e);return new le(255*(t+n*(cs*r+zr*i)),255*(t+n*(Gr*r+Tn*i)),255*(t+n*(Ut*r)),this.opacity)}}));var Ln=e=>()=>e;function ds(e,t){return function(n){return e+n*t}}function Ad(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Md(e,t){var n=t-e;return n?ds(e,n>180||n<-180?n-360*Math.round(n/360):n):Ln(isNaN(e)?t:e)}function Cd(e){return(e=+e)==1?pt:function(t,n){return n-t?Ad(t,n,e):Ln(isNaN(t)?n:t)}}function pt(e,t){var n=t-e;return n?ds(e,n):Ln(isNaN(e)?t:e)}var Ft=(function e(t){var n=Cd(t);function r(i,a){var s=n((i=mn(i)).r,(a=mn(a)).r),o=n(i.g,a.g),l=n(i.b,a.b),c=pt(i.opacity,a.opacity);return function(u){return i.r=s(u),i.g=o(u),i.b=l(u),i.opacity=c(u),i+""}}return r.gamma=e,r})(1);function us(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),i;return function(a){for(i=0;i<n;++i)r[i]=e[i]*(1-a)+t[i]*a;return r}}function Rd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ed(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,i=new Array(r),a=new Array(n),s;for(s=0;s<r;++s)i[s]=Nn(e[s],t[s]);for(;s<n;++s)a[s]=t[s];return function(o){for(s=0;s<r;++s)a[s]=i[s](o);return a}}function ps(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function ge(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function hs(e,t){var n={},r={},i;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(i in t)i in e?n[i]=Nn(e[i],t[i]):r[i]=t[i];return function(a){for(i in n)r[i]=n[i](a);return r}}var dr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Gn=new RegExp(dr.source,"g");function Td(e){return function(){return e}}function Ld(e){return function(t){return e(t)+""}}function Kr(e,t){var n=dr.lastIndex=Gn.lastIndex=0,r,i,a,s=-1,o=[],l=[];for(e=e+"",t=t+"";(r=dr.exec(e))&&(i=Gn.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),o[s]?o[s]+=a:o[++s]=a),(r=r[0])===(i=i[0])?o[s]?o[s]+=i:o[++s]=i:(o[++s]=null,l.push({i:s,x:ge(r,i)})),n=Gn.lastIndex;return n<t.length&&(a=t.slice(n),o[s]?o[s]+=a:o[++s]=a),o.length<2?l[0]?Ld(l[0].x):Td(t):(t=l.length,function(c){for(var u=0,d;u<t;++u)o[(d=l[u]).i]=d.x(c);return o.join("")})}function Nn(e,t){var n=typeof t,r;return t==null||n==="boolean"?Ln(t):(n==="number"?ge:n==="string"?(r=We(t))?(t=r,Ft):Kr:t instanceof We?Ft:t instanceof Date?ps:Rd(t)?us:Array.isArray(t)?Ed:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?hs:ge)(e,t)}function ms(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var Xa=180/Math.PI,ur={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function fs(e,t,n,r,i,a){var s,o,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),e*r<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*Xa,skewX:Math.atan(l)*Xa,scaleX:s,scaleY:o}}var nn;function Nd(e){const t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?ur:fs(t.a,t.b,t.c,t.d,t.e,t.f)}function Dd(e){return e==null||(nn||(nn=document.createElementNS("http://www.w3.org/2000/svg","g")),nn.setAttribute("transform",e),!(e=nn.transform.baseVal.consolidate()))?ur:(e=e.matrix,fs(e.a,e.b,e.c,e.d,e.e,e.f))}function bs(e,t,n,r){function i(c){return c.length?c.pop()+" ":""}function a(c,u,d,h,f,b){if(c!==d||u!==h){var w=f.push("translate(",null,t,null,n);b.push({i:w-4,x:ge(c,d)},{i:w-2,x:ge(u,h)})}else(d||h)&&f.push("translate("+d+t+h+n)}function s(c,u,d,h){c!==u?(c-u>180?u+=360:u-c>180&&(c+=360),h.push({i:d.push(i(d)+"rotate(",null,r)-2,x:ge(c,u)})):u&&d.push(i(d)+"rotate("+u+r)}function o(c,u,d,h){c!==u?h.push({i:d.push(i(d)+"skewX(",null,r)-2,x:ge(c,u)}):u&&d.push(i(d)+"skewX("+u+r)}function l(c,u,d,h,f,b){if(c!==d||u!==h){var w=f.push(i(f)+"scale(",null,",",null,")");b.push({i:w-4,x:ge(c,d)},{i:w-2,x:ge(u,h)})}else(d!==1||h!==1)&&f.push(i(f)+"scale("+d+","+h+")")}return function(c,u){var d=[],h=[];return c=e(c),u=e(u),a(c.translateX,c.translateY,u.translateX,u.translateY,d,h),s(c.rotate,u.rotate,d,h),o(c.skewX,u.skewX,d,h),l(c.scaleX,c.scaleY,u.scaleX,u.scaleY,d,h),c=u=null,function(f){for(var b=-1,w=h.length,v;++b<w;)d[(v=h[b]).i]=v.x(f);return d.join("")}}}var ys=bs(Nd,"px, ","px)","deg)"),gs=bs(Dd,", ",")",")"),Id=1e-12;function Ya(e){return((e=Math.exp(e))+1/e)/2}function Od(e){return((e=Math.exp(e))-1/e)/2}function Bd(e){return((e=Math.exp(2*e))-1)/(e+1)}(function e(t,n,r){function i(a,s){var o=a[0],l=a[1],c=a[2],u=s[0],d=s[1],h=s[2],f=u-o,b=d-l,w=f*f+b*b,v,y;if(w<Id)y=Math.log(h/c)/t,v=function(T){return[o+T*f,l+T*b,c*Math.exp(t*T*y)]};else{var S=Math.sqrt(w),$=(h*h-c*c+r*w)/(2*c*n*S),P=(h*h-c*c-r*w)/(2*h*n*S),A=Math.log(Math.sqrt($*$+1)-$),C=Math.log(Math.sqrt(P*P+1)-P);y=(C-A)/t,v=function(T){var M=T*y,q=Ya(A),V=c/(n*S)*(q*Bd(t*M+A)-Od(A));return[o+V*f,l+V*b,c*q/Ya(t*M+A)]}}return v.duration=Math.abs(y)*1e3*t/Math.SQRT2,v}return i.rho=function(a){var s=Math.max(.001,+a),o=s*s,l=o*o;return e(s,o,l)},i})(Math.SQRT2,2,4);function vs(e){return(function t(n){n=+n;function r(i,a){var s=e((i=yn(i)).h,(a=yn(a)).h),o=pt(i.s,a.s),l=pt(i.l,a.l),c=pt(i.opacity,a.opacity);return function(u){return i.h=s(u),i.s=o(u),i.l=l(Math.pow(u,n)),i.opacity=c(u),i+""}}return r.gamma=t,r})(1)}vs(Md);vs(pt);var vt=0,Mt=0,At=0,ws=1e3,gn,Ct,vn=0,at=0,Dn=0,Ht=typeof performance=="object"&&performance.now?performance:Date,Ss=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function In(){return at||(Ss(Ud),at=Ht.now()+Dn)}function Ud(){at=0}function wn(){this._call=this._time=this._next=null}wn.prototype=Xr.prototype={constructor:wn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?In():+n)+(t==null?0:+t),!this._next&&Ct!==this&&(Ct?Ct._next=this:gn=this,Ct=this),this._call=e,this._time=n,pr()},stop:function(){this._call&&(this._call=null,this._time=1/0,pr())}};function Xr(e,t,n){var r=new wn;return r.restart(e,t,n),r}function _s(){In(),++vt;for(var e=gn,t;e;)(t=at-e._time)>=0&&e._call.call(void 0,t),e=e._next;--vt}function Ja(){at=(vn=Ht.now())+Dn,vt=Mt=0;try{_s()}finally{vt=0,Hd(),at=0}}function Fd(){var e=Ht.now(),t=e-vn;t>ws&&(Dn-=t,vn=e)}function Hd(){for(var e,t=gn,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:gn=n);Ct=e,pr(r)}function pr(e){if(!vt){Mt&&(Mt=clearTimeout(Mt));var t=e-at;t>24?(e<1/0&&(Mt=setTimeout(Ja,Math.ceil(e-Ht.now()-Dn)+1)),At&&(At=clearInterval(At))):(At||(vn=Ht.now(),At=setInterval(Fd,ws)),vt=1,Ss(Ja))}}function hr(e,t,n){var r=new wn;return t=t==null?0:+t,r.restart(i=>{r.stop(),e(i+t)},t,n),r}function mr(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Yr=3;(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Yr);(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Yr);(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Yr);function Sn(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Jr=1.70158;(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Jr);(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Jr);(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Jr);var wt=2*Math.PI,Qr=1,Zr=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function i(a){return t*Sn(- --a)*Math.sin((r-a)/n)}return i.amplitude=function(a){return e(a,n*wt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function i(a){return 1-t*Sn(a=+a)*Math.sin((a+r)/n)}return i.amplitude=function(a){return e(a,n*wt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=wt);function i(a){return((a=a*2-1)<0?t*Sn(-a)*Math.sin((r-a)/n):2-t*Sn(a)*Math.sin((r+a)/n))/2}return i.amplitude=function(a){return e(a,n*wt)},i.period=function(a){return e(t,a)},i})(Qr,Zr);var qd=Ur("start","end","cancel","interrupt"),Vd=[],$s=0,Qa=1,fr=2,on=3,Za=4,br=5,ln=6;function On(e,t,n,r,i,a){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Wd(e,n,{name:t,index:r,group:i,on:qd,tween:Vd,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:$s})}function ea(e,t){var n=ke(e,t);if(n.state>$s)throw new Error("too late; already scheduled");return n}function Me(e,t){var n=ke(e,t);if(n.state>on)throw new Error("too late; already running");return n}function ke(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Wd(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=Xr(a,0,n.time);function a(c){n.state=Qa,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var u,d,h,f;if(n.state!==Qa)return l();for(u in r)if(f=r[u],f.name===n.name){if(f.state===on)return hr(s);f.state===Za?(f.state=ln,f.timer.stop(),f.on.call("interrupt",e,e.__data__,f.index,f.group),delete r[u]):+u<t&&(f.state=ln,f.timer.stop(),f.on.call("cancel",e,e.__data__,f.index,f.group),delete r[u])}if(hr(function(){n.state===on&&(n.state=Za,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=fr,n.on.call("start",e,e.__data__,n.index,n.group),n.state===fr){for(n.state=on,i=new Array(h=n.tween.length),u=0,d=-1;u<h;++u)(f=n.tween[u].value.call(e,e.__data__,n.index,n.group))&&(i[++d]=f);i.length=d+1}}function o(c){for(var u=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=br,1),d=-1,h=i.length;++d<h;)i[d].call(e,u);n.state===br&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=ln,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function ks(e,t){var n=e.__transition,r,i,a=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((r=n[s]).name!==t){a=!1;continue}i=r.state>fr&&r.state<br,r.state=ln,r.timer.stop(),r.on.call(i?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[s]}a&&delete e.__transition}}function jd(e){return this.each(function(){ks(this,e)})}function zd(e,t){var n,r;return function(){var i=Me(this,e),a=i.tween;if(a!==n){r=n=a;for(var s=0,o=r.length;s<o;++s)if(r[s].name===t){r=r.slice(),r.splice(s,1);break}}i.tween=r}}function Gd(e,t,n){var r,i;if(typeof n!="function")throw new Error;return function(){var a=Me(this,e),s=a.tween;if(s!==r){i=(r=s).slice();for(var o={name:t,value:n},l=0,c=i.length;l<c;++l)if(i[l].name===t){i[l]=o;break}l===c&&i.push(o)}a.tween=i}}function Kd(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=ke(this.node(),n).tween,i=0,a=r.length,s;i<a;++i)if((s=r[i]).name===e)return s.value;return null}return this.each((t==null?zd:Gd)(n,e,t))}function ta(e,t,n){var r=e._id;return e.each(function(){var i=Me(this,r);(i.value||(i.value={}))[t]=n.apply(this,arguments)}),function(i){return ke(i,r).value[t]}}function Ps(e,t){var n;return(typeof t=="number"?ge:t instanceof We?Ft:(n=We(t))?(t=n,Ft):Kr)(e,t)}function Xd(e){return function(){this.removeAttribute(e)}}function Yd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Jd(e,t,n){var r,i=n+"",a;return function(){var s=this.getAttribute(e);return s===i?null:s===r?a:a=t(r=s,n)}}function Qd(e,t,n){var r,i=n+"",a;return function(){var s=this.getAttributeNS(e.space,e.local);return s===i?null:s===r?a:a=t(r=s,n)}}function Zd(e,t,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o)))}}function eu(e,t,n){var r,i,a;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=o+"",s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o)))}}function tu(e,t){var n=Xt(e),r=n==="transform"?gs:Ps;return this.attrTween(e,typeof t=="function"?(n.local?eu:Zd)(n,r,ta(this,"attr."+e,t)):t==null?(n.local?Yd:Xd)(n):(n.local?Qd:Jd)(n,r,t))}function nu(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function ru(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function au(e,t){var n,r;function i(){var a=t.apply(this,arguments);return a!==r&&(n=(r=a)&&ru(e,a)),n}return i._value=t,i}function iu(e,t){var n,r;function i(){var a=t.apply(this,arguments);return a!==r&&(n=(r=a)&&nu(e,a)),n}return i._value=t,i}function su(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=Xt(e);return this.tween(n,(r.local?au:iu)(r,t))}function ou(e,t){return function(){ea(this,e).delay=+t.apply(this,arguments)}}function lu(e,t){return t=+t,function(){ea(this,e).delay=t}}function cu(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?ou:lu)(t,e)):ke(this.node(),t).delay}function du(e,t){return function(){Me(this,e).duration=+t.apply(this,arguments)}}function uu(e,t){return t=+t,function(){Me(this,e).duration=t}}function pu(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?du:uu)(t,e)):ke(this.node(),t).duration}function hu(e,t){if(typeof t!="function")throw new Error;return function(){Me(this,e).ease=t}}function mu(e){var t=this._id;return arguments.length?this.each(hu(t,e)):ke(this.node(),t).ease}function fu(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Me(this,e).ease=n}}function bu(e){if(typeof e!="function")throw new Error;return this.each(fu(this._id,e))}function yu(e){typeof e!="function"&&(e=qr(e));for(var t=this._groups,n=t.length,r=new Array(n),i=0;i<n;++i)for(var a=t[i],s=a.length,o=r[i]=[],l,c=0;c<s;++c)(l=a[c])&&e.call(l,l.__data__,c,a)&&o.push(l);return new Le(r,this._parents,this._name,this._id)}function gu(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),s=new Array(r),o=0;o<a;++o)for(var l=t[o],c=n[o],u=l.length,d=s[o]=new Array(u),h,f=0;f<u;++f)(h=l[f]||c[f])&&(d[f]=h);for(;o<r;++o)s[o]=t[o];return new Le(s,this._parents,this._name,this._id)}function vu(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function wu(e,t,n){var r,i,a=vu(t)?ea:Me;return function(){var s=a(this,e),o=s.on;o!==r&&(i=(r=o).copy()).on(t,n),s.on=i}}function Su(e,t){var n=this._id;return arguments.length<2?ke(this.node(),n).on.on(e):this.each(wu(n,e,t))}function _u(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function $u(){return this.on("end.remove",_u(this._id))}function ku(e){var t=this._name,n=this._id;typeof e!="function"&&(e=En(e));for(var r=this._groups,i=r.length,a=new Array(i),s=0;s<i;++s)for(var o=r[s],l=o.length,c=a[s]=new Array(l),u,d,h=0;h<l;++h)(u=o[h])&&(d=e.call(u,u.__data__,h,o))&&("__data__"in u&&(d.__data__=u.__data__),c[h]=d,On(c[h],t,n,h,c,ke(u,n)));return new Le(a,this._parents,t,n)}function Pu(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Hr(e));for(var r=this._groups,i=r.length,a=[],s=[],o=0;o<i;++o)for(var l=r[o],c=l.length,u,d=0;d<c;++d)if(u=l[d]){for(var h=e.call(u,u.__data__,d,l),f,b=ke(u,n),w=0,v=h.length;w<v;++w)(f=h[w])&&On(f,t,n,w,h,b);a.push(h),s.push(u)}return new Le(a,s,t,n)}var xu=$t.prototype.constructor;function Au(){return new xu(this._groups,this._parents)}function Mu(e,t){var n,r,i;return function(){var a=nt(this,e),s=(this.style.removeProperty(e),nt(this,e));return a===s?null:a===n&&s===r?i:i=t(n=a,r=s)}}function xs(e){return function(){this.style.removeProperty(e)}}function Cu(e,t,n){var r,i=n+"",a;return function(){var s=nt(this,e);return s===i?null:s===r?a:a=t(r=s,n)}}function Ru(e,t,n){var r,i,a;return function(){var s=nt(this,e),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(e),nt(this,e))),s===l?null:s===r&&l===i?a:(i=l,a=t(r=s,o))}}function Eu(e,t){var n,r,i,a="style."+t,s="end."+a,o;return function(){var l=Me(this,e),c=l.on,u=l.value[a]==null?o||(o=xs(t)):void 0;(c!==n||i!==u)&&(r=(n=c).copy()).on(s,i=u),l.on=r}}function Tu(e,t,n){var r=(e+="")=="transform"?ys:Ps;return t==null?this.styleTween(e,Mu(e,r)).on("end.style."+e,xs(e)):typeof t=="function"?this.styleTween(e,Ru(e,r,ta(this,"style."+e,t))).each(Eu(this._id,e)):this.styleTween(e,Cu(e,r,t),n).on("end.style."+e,null)}function Lu(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function Nu(e,t,n){var r,i;function a(){var s=t.apply(this,arguments);return s!==i&&(r=(i=s)&&Lu(e,s,n)),r}return a._value=t,a}function Du(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,Nu(e,t,n??""))}function Iu(e){return function(){this.textContent=e}}function Ou(e){return function(){var t=e(this);this.textContent=t??""}}function Bu(e){return this.tween("text",typeof e=="function"?Ou(ta(this,"text",e)):Iu(e==null?"":e+""))}function Uu(e){return function(t){this.textContent=e.call(this,t)}}function Fu(e){var t,n;function r(){var i=e.apply(this,arguments);return i!==n&&(t=(n=i)&&Uu(i)),t}return r._value=e,r}function Hu(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Fu(e))}function qu(){for(var e=this._name,t=this._id,n=As(),r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var u=ke(l,t);On(l,e,n,c,s,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new Le(r,this._parents,e,n)}function Vu(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,s){var o={value:s},l={value:function(){--i===0&&a()}};n.each(function(){var c=Me(this,r),u=c.on;u!==e&&(t=(e=u).copy(),t._.cancel.push(o),t._.interrupt.push(o),t._.end.push(l)),c.on=t}),i===0&&a()})}var Wu=0;function Le(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function As(){return++Wu}var Ce=$t.prototype;Le.prototype={constructor:Le,select:ku,selectAll:Pu,selectChild:Ce.selectChild,selectChildren:Ce.selectChildren,filter:yu,merge:gu,selection:Au,transition:qu,call:Ce.call,nodes:Ce.nodes,node:Ce.node,size:Ce.size,empty:Ce.empty,each:Ce.each,on:Su,attr:tu,attrTween:su,style:Tu,styleTween:Du,text:Bu,textTween:Hu,remove:$u,tween:Kd,delay:cu,duration:pu,ease:mu,easeVarying:bu,end:Vu,[Symbol.iterator]:Ce[Symbol.iterator]};var ju={time:null,delay:0,duration:250,ease:mr};function zu(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Gu(e){var t,n;e instanceof Le?(t=e._id,e=e._name):(t=As(),(n=ju).time=In(),e=e==null?null:e+"");for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var s=r[a],o=s.length,l,c=0;c<o;++c)(l=s[c])&&On(l,e,t,c,s,n||zu(l,t));return new Le(r,this._parents,e,t)}$t.prototype.interrupt=jd;$t.prototype.transition=Gu;const Rt=Math.PI,yr=2*Rt,Xe=1e-6,Ku=yr-Xe;function Ms(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Xu(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return Ms;const n=10**t;return function(r){this._+=r[0];for(let i=1,a=r.length;i<a;++i)this._+=Math.round(arguments[i]*n)/n+r[i]}}function Cs(e,t,n,r){return e===n&&t===r}function Yu(e){const t=Math.floor(e);if(!(t<=15))return Cs;const n=10**t,r=function(i){return Math.round(i*n)};return function(i,a,s,o){return r(i)===r(s)&&r(a)===r(o)}}class Rs{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?Ms:Xu(t),this._equal=t==null?Cs:Yu(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,i){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+i}`}bezierCurveTo(t,n,r,i,a,s){this._append`C${+t},${+n},${+r},${+i},${this._x1=+a},${this._y1=+s}`}arcTo(t,n,r,i,a){if(t=+t,n=+n,r=+r,i=+i,a=+a,a<0)throw new Error(`negative radius: ${a}`);let s=this._x1,o=this._y1,l=r-t,c=i-n,u=s-t,d=o-n,h=u*u+d*d;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(h>Xe)if(!(Math.abs(d*l-c*u)>Xe)||!a)this._append`L${this._x1=t},${this._y1=n}`;else{let f=r-s,b=i-o,w=l*l+c*c,v=f*f+b*b,y=Math.sqrt(w),S=Math.sqrt(h),$=a*Math.tan((Rt-Math.acos((w+h-v)/(2*y*S)))/2),P=$/S,A=$/y;Math.abs(P-1)>Xe&&this._append`L${t+P*u},${n+P*d}`,this._append`A${a},${a},0,0,${+(d*f>u*b)},${this._x1=t+A*l},${this._y1=n+A*c}`}}arc(t,n,r,i,a,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(i),l=r*Math.sin(i),c=t+o,u=n+l,d=1^s,h=s?i-a:a-i;if(this._x1===null?this._append`M${c},${u}`:(Math.abs(this._x1-c)>Xe||Math.abs(this._y1-u)>Xe)&&this._append`L${c},${u}`,!!r){if(h<0&&(h=h%yr+yr),h>Ku)this._append`A${r},${r},0,1,${d},${t-o},${n-l}A${r},${r},0,1,${d},${this._x1=c},${this._y1=u}`;else if(h>Xe){const f=t+r*Math.cos(a),b=n+r*Math.sin(a);if(h>=Rt&&this._equal(c,u,f,b)){h/=2;let w=i+h;this._append`A${r},${r},0,${+(h>=Rt)},${d},${t+r*Math.cos(w)},${n+r*Math.sin(w)}`}this._append`A${r},${r},0,${+(h>=Rt)},${d},${this._x1=f},${this._y1=b}`}}}rect(t,n,r,i){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+i}h${-r}Z`}toString(){return this._}}function Ju(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function _n(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function St(e){return e=_n(Math.abs(e)),e?e[1]:NaN}function Qu(e,t){return function(n,r){for(var i=n.length,a=[],s=0,o=e[0],l=0;i>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),a.push(n.substring(i-=o,i+o)),!((l+=o+1)>r));)o=e[s=(s+1)%e.length];return a.reverse().join(t)}}function Zu(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var ep=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function qt(e){if(!(t=ep.exec(e)))throw new Error("invalid format: "+e);var t;return new Bn({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}qt.prototype=Bn.prototype;function Bn(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}Bn.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function tp(e){e:for(var t=e.length,n=1,r=-1,i;n<t;++n)switch(e[n]){case".":r=i=n;break;case"0":r===0&&(r=n),i=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(i+1):e}var $n;function np(e,t){var n=_n(e,t);if(!n)return $n=void 0,e.toPrecision(t);var r=n[0],i=n[1],a=i-($n=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,s=r.length;return a===s?r:a>s?r+new Array(a-s+1).join("0"):a>0?r.slice(0,a)+"."+r.slice(a):"0."+new Array(1-a).join("0")+_n(e,Math.max(0,t+a-1))[0]}function ei(e,t){var n=_n(e,t);if(!n)return e+"";var r=n[0],i=n[1];return i<0?"0."+new Array(-i).join("0")+r:r.length>i+1?r.slice(0,i+1)+"."+r.slice(i+1):r+new Array(i-r.length+2).join("0")}var ti={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:Ju,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>ei(e*100,t),r:ei,s:np,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function ni(e){return e}var ri=Array.prototype.map,ai=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Es(e){var t=e.grouping===void 0||e.thousands===void 0?ni:Qu(ri.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",i=e.decimal===void 0?".":e.decimal+"",a=e.numerals===void 0?ni:Zu(ri.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",o=e.minus===void 0?"−":e.minus+"",l=e.nan===void 0?"NaN":e.nan+"";function c(d,h){d=qt(d);var f=d.fill,b=d.align,w=d.sign,v=d.symbol,y=d.zero,S=d.width,$=d.comma,P=d.precision,A=d.trim,C=d.type;C==="n"?($=!0,C="g"):ti[C]||(P===void 0&&(P=12),A=!0,C="g"),(y||f==="0"&&b==="=")&&(y=!0,f="0",b="=");var T=(h&&h.prefix!==void 0?h.prefix:"")+(v==="$"?n:v==="#"&&/[boxX]/.test(C)?"0"+C.toLowerCase():""),M=(v==="$"?r:/[%p]/.test(C)?s:"")+(h&&h.suffix!==void 0?h.suffix:""),q=ti[C],V=/[defgprs%]/.test(C);P=P===void 0?6:/[gprs]/.test(C)?Math.max(1,Math.min(21,P)):Math.max(0,Math.min(20,P));function F(R){var U=T,W=M,x,N,E;if(C==="c")W=q(R)+W,R="";else{R=+R;var H=R<0||1/R<0;if(R=isNaN(R)?l:q(Math.abs(R),P),A&&(R=tp(R)),H&&+R==0&&w!=="+"&&(H=!1),U=(H?w==="("?w:o:w==="-"||w==="("?"":w)+U,W=(C==="s"&&!isNaN(R)&&$n!==void 0?ai[8+$n/3]:"")+W+(H&&w==="("?")":""),V){for(x=-1,N=R.length;++x<N;)if(E=R.charCodeAt(x),48>E||E>57){W=(E===46?i+R.slice(x+1):R.slice(x))+W,R=R.slice(0,x);break}}}$&&!y&&(R=t(R,1/0));var j=U.length+R.length+W.length,K=j<S?new Array(S-j+1).join(f):"";switch($&&y&&(R=t(K+R,K.length?S-W.length:1/0),K=""),b){case"<":R=U+R+W+K;break;case"=":R=U+K+R+W;break;case"^":R=K.slice(0,j=K.length>>1)+U+R+W+K.slice(j);break;default:R=K+U+R+W;break}return a(R)}return F.toString=function(){return d+""},F}function u(d,h){var f=Math.max(-8,Math.min(8,Math.floor(St(h)/3)))*3,b=Math.pow(10,-f),w=c((d=qt(d),d.type="f",d),{suffix:ai[8+f/3]});return function(v){return w(b*v)}}return{format:c,formatPrefix:u}}var rn,na,ra;Ts({thousands:",",grouping:[3],currency:["$",""]});function Ts(e){return rn=Es(e),na=rn.format,ra=rn.formatPrefix,rn}function Ls(e){return Math.max(0,-St(Math.abs(e)))}function Ns(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(St(t)/3)))*3-St(Math.abs(e)))}function Ds(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,St(t)-St(e))+1}function aa(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}const gr=Symbol("implicit");function ia(){var e=new or,t=[],n=[],r=gr;function i(a){let s=e.get(a);if(s===void 0){if(r!==gr)return r;e.set(a,s=t.push(a)-1)}return n[s%n.length]}return i.domain=function(a){if(!arguments.length)return t.slice();t=[],e=new or;for(const s of a)e.has(s)||e.set(s,t.push(s)-1);return i},i.range=function(a){return arguments.length?(n=Array.from(a),i):n.slice()},i.unknown=function(a){return arguments.length?(r=a,i):r},i.copy=function(){return ia(t,n).unknown(r)},aa.apply(i,arguments),i}function sa(){var e=ia().unknown(void 0),t=e.domain,n=e.range,r=0,i=1,a,s,o=!1,l=0,c=0,u=.5;delete e.unknown;function d(){var h=t().length,f=i<r,b=f?i:r,w=f?r:i;a=(w-b)/Math.max(1,h-l+c*2),o&&(a=Math.floor(a)),b+=(w-b-a*(h-l))*u,s=a*(1-l),o&&(b=Math.round(b),s=Math.round(s));var v=Ui(h).map(function(y){return b+a*y});return n(f?v.reverse():v)}return e.domain=function(h){return arguments.length?(t(h),d()):t()},e.range=function(h){return arguments.length?([r,i]=h,r=+r,i=+i,d()):[r,i]},e.rangeRound=function(h){return[r,i]=h,r=+r,i=+i,o=!0,d()},e.bandwidth=function(){return s},e.step=function(){return a},e.round=function(h){return arguments.length?(o=!!h,d()):o},e.padding=function(h){return arguments.length?(l=Math.min(1,c=+h),d()):l},e.paddingInner=function(h){return arguments.length?(l=Math.min(1,h),d()):l},e.paddingOuter=function(h){return arguments.length?(c=+h,d()):c},e.align=function(h){return arguments.length?(u=Math.max(0,Math.min(1,h)),d()):u},e.copy=function(){return sa(t(),[r,i]).round(o).paddingInner(l).paddingOuter(c).align(u)},aa.apply(d(),arguments)}function Is(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return Is(t())},e}function vr(){return Is(sa.apply(null,arguments).paddingInner(1))}function rp(e){return function(){return e}}function ap(e){return+e}var ii=[0,1];function lt(e){return e}function wr(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:rp(isNaN(t)?NaN:.5)}function ip(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function sp(e,t,n){var r=e[0],i=e[1],a=t[0],s=t[1];return i<r?(r=wr(i,r),a=n(s,a)):(r=wr(r,i),a=n(a,s)),function(o){return a(r(o))}}function op(e,t,n){var r=Math.min(e.length,t.length)-1,i=new Array(r),a=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)i[s]=wr(e[s],e[s+1]),a[s]=n(t[s],t[s+1]);return function(o){var l=sr(e,o,1,r)-1;return a[l](i[l](o))}}function lp(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function cp(){var e=ii,t=ii,n=Nn,r,i,a,s=lt,o,l,c;function u(){var h=Math.min(e.length,t.length);return s!==lt&&(s=ip(e[0],e[h-1])),o=h>2?op:sp,l=c=null,d}function d(h){return h==null||isNaN(h=+h)?a:(l||(l=o(e.map(r),t,n)))(r(s(h)))}return d.invert=function(h){return s(i((c||(c=o(t,e.map(r),ge)))(h)))},d.domain=function(h){return arguments.length?(e=Array.from(h,ap),u()):e.slice()},d.range=function(h){return arguments.length?(t=Array.from(h),u()):t.slice()},d.rangeRound=function(h){return t=Array.from(h),n=ms,u()},d.clamp=function(h){return arguments.length?(s=h?!0:lt,u()):s!==lt},d.interpolate=function(h){return arguments.length?(n=h,u()):n},d.unknown=function(h){return arguments.length?(a=h,d):a},function(h,f){return r=h,i=f,u()}}function dp(){return cp()(lt,lt)}function Os(e,t,n,r){var i=Bi(e,t,n),a;switch(r=qt(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(a=Ns(i,s))&&(r.precision=a),ra(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(a=Ds(i,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=a-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(a=Ls(i))&&(r.precision=a-(r.type==="%")*2);break}}return na(r)}function up(e){var t=e.domain;return e.ticks=function(n){var r=t();return Oi(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var i=t();return Os(i[0],i[i.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),i=0,a=r.length-1,s=r[i],o=r[a],l,c,u=10;for(o<s&&(c=s,s=o,o=c,c=i,i=a,a=c);u-- >0;){if(c=pn(s,o,n),c===l)return r[i]=s,r[a]=o,t(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return e},e}function oa(){var e=dp();return e.copy=function(){return lp(e,oa())},aa.apply(e,arguments),up(e)}function oe(e){return function(){return e}}const si=1e-12;function Bs(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new Rs(t)}function Us(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Fs(e){this._context=e}Fs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function la(e){return new Fs(e)}function Hs(e){return e[0]}function qs(e){return e[1]}function ca(e,t){var n=oe(!0),r=null,i=la,a=null,s=Bs(o);e=typeof e=="function"?e:e===void 0?Hs:oe(e),t=typeof t=="function"?t:t===void 0?qs:oe(t);function o(l){var c,u=(l=Us(l)).length,d,h=!1,f;for(r==null&&(a=i(f=s())),c=0;c<=u;++c)!(c<u&&n(d=l[c],c,l))===h&&((h=!h)?a.lineStart():a.lineEnd()),h&&a.point(+e(d,c,l),+t(d,c,l));if(f)return a=null,f+""||null}return o.x=function(l){return arguments.length?(e=typeof l=="function"?l:oe(+l),o):e},o.y=function(l){return arguments.length?(t=typeof l=="function"?l:oe(+l),o):t},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:oe(!!l),o):n},o.curve=function(l){return arguments.length?(i=l,r!=null&&(a=i(r)),o):i},o.context=function(l){return arguments.length?(l==null?r=a=null:a=i(r=l),o):r},o}function Vs(e,t,n){var r=null,i=oe(!0),a=null,s=la,o=null,l=Bs(c);e=typeof e=="function"?e:e===void 0?Hs:oe(+e),t=typeof t=="function"?t:oe(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?qs:oe(+n);function c(d){var h,f,b,w=(d=Us(d)).length,v,y=!1,S,$=new Array(w),P=new Array(w);for(a==null&&(o=s(S=l())),h=0;h<=w;++h){if(!(h<w&&i(v=d[h],h,d))===y)if(y=!y)f=h,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),b=h-1;b>=f;--b)o.point($[b],P[b]);o.lineEnd(),o.areaEnd()}y&&($[h]=+e(v,h,d),P[h]=+t(v,h,d),o.point(r?+r(v,h,d):$[h],n?+n(v,h,d):P[h]))}if(S)return o=null,S+""||null}function u(){return ca().defined(i).curve(s).context(a)}return c.x=function(d){return arguments.length?(e=typeof d=="function"?d:oe(+d),r=null,c):e},c.x0=function(d){return arguments.length?(e=typeof d=="function"?d:oe(+d),c):e},c.x1=function(d){return arguments.length?(r=d==null?null:typeof d=="function"?d:oe(+d),c):r},c.y=function(d){return arguments.length?(t=typeof d=="function"?d:oe(+d),n=null,c):t},c.y0=function(d){return arguments.length?(t=typeof d=="function"?d:oe(+d),c):t},c.y1=function(d){return arguments.length?(n=d==null?null:typeof d=="function"?d:oe(+d),c):n},c.lineX0=c.lineY0=function(){return u().x(e).y(t)},c.lineY1=function(){return u().x(e).y(n)},c.lineX1=function(){return u().x(r).y(t)},c.defined=function(d){return arguments.length?(i=typeof d=="function"?d:oe(!!d),c):i},c.curve=function(d){return arguments.length?(s=d,a!=null&&(o=s(a)),c):s},c.context=function(d){return arguments.length?(d==null?a=o=null:o=s(a=d),c):a},c}function kn(){}function oi(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function da(e){this._context=e}da.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:oi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:oi(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function Ws(e,t){this._basis=new da(e),this._beta=t}Ws.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,s=t[n]-i,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(r+l*a),this._beta*t[o]+(1-this._beta)*(i+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};(function e(t){function n(r){return t===1?new da(r):new Ws(r,t)}return n.beta=function(r){return e(+r)},n})(.85);function Pn(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function ua(e,t){this._context=e,this._k=(1-t)/6}ua.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Pn(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:Pn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ua(r,t)}return n.tension=function(r){return e(+r)},n})(0);function pa(e,t){this._context=e,this._k=(1-t)/6}pa.prototype={areaStart:kn,areaEnd:kn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Pn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new pa(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ha(e,t){this._context=e,this._k=(1-t)/6}ha.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Pn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ha(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ma(e,t,n){var r=e._x1,i=e._y1,a=e._x2,s=e._y2;if(e._l01_a>si){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,l=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/l,i=(i*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/l}if(e._l23_a>si){var c=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,u=3*e._l23_a*(e._l23_a+e._l12_a);a=(a*c+e._x1*e._l23_2a-t*e._l12_2a)/u,s=(s*c+e._y1*e._l23_2a-n*e._l12_2a)/u}e._context.bezierCurveTo(r,i,a,s,e._x2,e._y2)}function js(e,t){this._context=e,this._alpha=t}js.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:ma(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new js(r,t):new ua(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function zs(e,t){this._context=e,this._alpha=t}zs.prototype={areaStart:kn,areaEnd:kn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:ma(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new zs(r,t):new pa(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Gs(e,t){this._context=e,this._alpha=t}Gs.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ma(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Gs(r,t):new ha(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function li(e){return e<0?-1:1}function ci(e,t,n){var r=e._x1-e._x0,i=t-e._x1,a=(e._y1-e._y0)/(r||i<0&&-0),s=(n-e._y1)/(i||r<0&&-0),o=(a*i+s*r)/(r+i);return(li(a)+li(s))*Math.min(Math.abs(a),Math.abs(s),.5*Math.abs(o))||0}function di(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Kn(e,t,n){var r=e._x0,i=e._y0,a=e._x1,s=e._y1,o=(a-r)/3;e._context.bezierCurveTo(r+o,i+o*t,a-o,s-o*n,a,s)}function xn(e){this._context=e}xn.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Kn(this,this._t0,di(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Kn(this,di(this,n=ci(this,e,t)),n);break;default:Kn(this,this._t0,n=ci(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};Object.create(xn.prototype).point=function(e,t){xn.prototype.point.call(this,t,e)};function Sr(e){return new xn(e)}function ct(e,t,n){this.k=e,this.x=t,this.y=n}ct.prototype={constructor:ct,scale:function(e){return e===1?this:new ct(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new ct(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};ct.prototype;const pp=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:Bn,InternMap:or,Path:Rs,ZoomTransform:ct,area:Vs,ascending:Lt,axisLeft:Fi,bisect:sr,bisectRight:sr,bisector:Br,color:We,creator:Fr,cubehelix:yn,curveLinear:la,curveMonotoneX:Sr,descending:Ii,dispatch:Ur,easeCubic:mr,easeCubicInOut:mr,get format(){return na},formatDefaultLocale:Ts,formatLocale:Es,get formatPrefix(){return ra},formatSpecifier:qt,hcl:os,hsl:Ji,interpolate:Nn,interpolateDate:ps,interpolateNumber:ge,interpolateNumberArray:us,interpolateObject:hs,interpolateRgb:Ft,interpolateRound:ms,interpolateString:Kr,interpolateTransformCss:ys,interpolateTransformSvg:gs,interrupt:ks,lab:ss,line:ca,matcher:qr,namespace:Xt,namespaces:cr,now:In,precisionFixed:Ls,precisionPrefix:Ns,precisionRound:Ds,range:Ui,rgb:mn,scaleBand:sa,scaleImplicit:gr,scaleLinear:oa,scaleOrdinal:ia,scalePoint:vr,select:Xi,selection:$t,selector:En,selectorAll:Hr,style:nt,tickFormat:Os,tickIncrement:pn,tickStep:Bi,ticks:Oi,timeout:hr,timer:Xr,timerFlush:_s,window:Vr},Symbol.toStringTag,{value:"Module"}));function Ke(e){const t=Number(e);return Number.isFinite(t)?t:0}function ui(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!t)return null;let n=Number(t[1]);const r=Number(t[2]),i=Number(t[3]||0),a=(t[4]||"").toUpperCase();return a==="PM"&&n<12&&(n+=12),a==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:i}}function hp(e){var d;if(!e)return null;const t=e.scheduledAt??e.startTime??e.dateTime??e.date??e.matchDate;if(t&&typeof t=="object"){if(typeof t.toDate=="function"){const h=t.toDate();return isNaN((d=h==null?void 0:h.getTime)==null?void 0:d.call(h))?null:h}if(typeof t.seconds=="number"){const h=new Date(t.seconds*1e3);return isNaN(h.getTime())?null:h}}const n=String(t||"").trim();if(!n)return null;const r=String(e.time??e.matchTime??"").trim(),i=ui(r),a=ui(n),s=i||a||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!i){const h=new Date(n);if(!isNaN(h.getTime()))return h}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,u=new Date(c);return isNaN(u.getTime())?null:(i&&!/\d{1,2}:\d{2}/.test(n)?u.setHours(i.hh,i.mm,i.ss,0):!i&&!a&&u.setHours(9,0,0,0),u)}function _e(e){if(!e)return"UPCOMING";const t=String(e.matchStatus||e.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(t))return"LIVE";if(/CANCEL/.test(t))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(t))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(t))return e.result&&!/CANCEL/i.test(String(e.result))?"COMPLETED":"UPCOMING";const n=[t,e.result,e.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(e.ourScore||"").trim()&&String(e.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function Vt(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Ks(e){if(!e)return null;const t=_e(e);if(t==="CANCELLED"||t==="UPCOMING"||t==="LIVE")return null;const n=String(e.opponent||"").trim().toUpperCase(),r=u=>{const d=String(u||"").trim().toUpperCase();if(!d)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(d))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(d))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(d)||n&&d.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(d)&&!/\bRDM\b/.test(d))return"LOSS";const h=d.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(h){const f=h[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!f||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(f)?"WIN":"LOSS"}return null},i=r(e.result);if(i)return i;const a=r(e.status||e.matchStatus);if(a)return a;const s=String(e.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=Vt(e.ourScore),c=Vt(e.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Xs(e){const t=Array.isArray(e)?e:[],n={ALL:t.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,i=0,a=0,s=0,o=null;const l=[];t.forEach(($,P)=>{var T;const A=_e($);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const C=Ks($);if(C==="WIN"?r++:C==="LOSS"?i++:C==="TIE"?a++:C==="NO_RESULT"&&s++,C==="WIN"||C==="LOSS"||C==="TIE"||C==="NO_RESULT"){const M=hp($),q=(M==null?void 0:M.getTime())||Number($.createdMs||0)||t.length-P,V=String($.date||$.matchDate||"").trim();let F="";if(M&&!isNaN(M.getTime()))F=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(V)F=V;else if($.updatedAt&&typeof $.updatedAt.toDate=="function"){const U=$.updatedAt.toDate();isNaN((T=U==null?void 0:U.getTime)==null?void 0:T.call(U))||(F=U.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number($.createdMs||0)>0&&(F=new Date(Number($.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const R=C==="WIN"?"W":C==="LOSS"?"L":C==="TIE"?"T":"NR";l.push({code:R,outcome:C,ts:q,date:V,dateLabel:F||"Result logged",opponent:String($.opponent||"Opponent").trim()||"Opponent",venue:String($.venueName||$.venue||"").trim(),potm:String($.potm||"").trim(),ourScore:String($.ourScore||"").trim(),oppScore:String($.oppScore||"").trim(),result:String($.result||$.margin||$.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const M=Vt($.ourScore);M&&M.runs>=0&&String($.ourScore||"").trim()&&(!o||M.runs>o.runs||M.runs===o.runs&&(M.wickets??99)<(o.wickets??99))&&(o={runs:M.runs,wickets:M.wickets,display:String($.ourScore).trim(),opponent:$.opponent||"Opponent"})}});const c=n.COMPLETED,u=r+i+a,d=u>0?u:c>s?c-s:0,h=d>0?Math.round(r/d*1e3)/10:null,f=h===null?"—":Number.isInteger(h)?`${h}%`:`${h.toFixed(1)}%`;l.sort(($,P)=>P.ts-$.ts);let b=0;for(const $ of l)if($.outcome!=="NO_RESULT")if($.outcome==="WIN")b++;else break;const w=l.slice(0,5);let v=0,y=0;const S=[...l.slice(0,8)].reverse().map(($,P)=>{$.outcome==="WIN"?(v++,y++):($.outcome==="LOSS"||$.outcome==="TIE")&&y++;const A=y>0?Math.round(v/y*1e3)/10:v>0?100:50;return{...$,index:P+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:i,ties:a,noResult:s,decided:u,winStreak:b,winPctNum:h,winPctText:f,highestScore:o,recentForm:w,recentTrend:S}}function Ys(e){const t=(e||[]).filter(a=>{const s=_e(a);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(a.result||a.ourScore||a.oppScore||a.potm)});if(!t.length)return null;const n=t.find(a=>a.isBestMatch===!0||a.bestMatch===!0);if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:t.length};const i=t.map((a,s)=>{const o=Vt(a.ourScore),l=Vt(a.oppScore),u=Ks(a)==="WIN",d=(o==null?void 0:o.runs)||0,h=(l==null?void 0:l.runs)||0,f=d+h,b=o&&l?Math.abs(d-h):null,w=b!==null&&b<=15,v=u&&b!==null&&b>=40;let y=0;u&&(y+=1e3),y+=f,w&&(y+=120),v&&(y+=80),a.potm&&(y+=60),a.batting&&(y+=40),a.bowling&&(y+=40);let S="Top Logged Match Result";return u&&w?S="Thriller Victory · Narrow Margin Contest":u&&v?S="Commanding RDM Victory":u&&d>0?S=`RDM Victory · ${d} Runs Scored`:a.potm?S=`Standout Performance · POTM ${_(a.potm)}`:f>0&&(S=`High-Scoring Match · ${f} Combined Runs`),{match:a,pts:y,reason:S,idx:s}}).sort((a,s)=>s.pts-a.pts||a.idx-s.idx)[0];return{match:i.match,reason:i.reason,completedCount:t.length}}function fa(e,t,n,r){var o;const i=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(e||[]).map(l=>{const c=(t||[]).filter(y=>y.playerId===l.id).reduce((y,S)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(P=>{y[P]=Ke(y[P])+Ke(S[P])}),y.highScore=Math.max(Ke(y.highScore),Ke(S.highScore)),y.strikeRate=Math.max(Ke(y.strikeRate),Ke(S.strikeRate));const $=Ke(S.economy);return $>0&&(y.economy=y.economy>0?Math.min(y.economy,$):$),S.bestBowling&&(y.bestBowling=S.bestBowling),y},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),u=i(l.name),d=i(l.id),h=(n||[]).filter(y=>{const S=i(y.potm);return S&&(u&&S.includes(u)||d&&S.includes(d))}).length,f=(r||[]).filter(y=>{if(!/player of the match|potm/i.test(`${y.title||""} ${y.detail||""}`))return!1;const S=i(y.playerName);return S&&(u&&S.includes(u)||d&&S.includes(d))}).length,b=Math.max(h,f),w=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+b*30,v=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||b>0;return{p:l,s:c,potmCount:b,mvpPoints:w,hasPerformance:v}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Js(e,t){const n=String(e||"").trim();if(!n||!Array.isArray(t)||!t.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),i=r(n);if(!i)return null;const a=t.find(o=>r(o.id)===i||r(o.name)===i);if(a)return a;const s=t.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(i.includes(l)||l.includes(i))||c&&i.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function Wt(e=1,t="Player of the Match"){const n=Number(e)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${p(t)}" aria-label="${p(t)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${p(String(e))}×</span>`:""}</span>`}function ba(e="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${p(e)}</span>`}function jt(e,t=""){const n=Pr(e,t),r=n===t||n===I.logoPath;return{src:n,isCrest:r}}function mp(e,t){if(!e||!pp)return;const n=Array.isArray(t==null?void 0:t.recentTrend)?t.recentTrend:[],r=Xi(e);r.selectAll("svg.matchTrendSvg").remove();const i=680,a=168,s={top:20,right:24,bottom:32,left:42},o=i-s.left-s.right,l=a-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${i} ${a}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),u=c.append("defs"),d="rdmTrendAreaGrad",h=u.append("linearGradient").attr("id",d).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");h.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),h.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),h.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const f=c.append("g").attr("transform",`translate(${s.left},${s.top})`),b=oa().domain([0,100]).range([l,0]);f.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",x=>x===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",x=>b(x)).attr("y2",x=>b(x));const w=Fi(b).tickValues([0,50,100]).tickFormat(x=>`${x}%`).tickSize(0).tickPadding(8);if(f.append("g").attr("class","rdmD3Axis").call(w).select(".domain").remove(),!n.length){const x=["M1","M2","M3","M4","M5"],N=vr().domain(x).range([28,o-28]);f.selectAll("text.rdmD3XLabel").data(x).join("text").attr("class","rdmD3XLabel").attr("x",E=>N(E)).attr("y",l+20).attr("text-anchor","middle").text(E=>E),f.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",b(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const y=n.map((x,N)=>N),S=vr().domain(y).range(n.length===1?[o/2,o/2]:[30,o-30]),$=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),P=x=>x.code==="W"?l*.86:x.code==="T"?l*.52:x.code==="NR"?l*.36:l*.24,A=x=>x.code==="W"?"is-win":x.code==="L"?"is-loss":x.code==="T"?"is-tie":"is-nr";if(f.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",x=>`rdmD3Stem ${A(x)}`).attr("x",(x,N)=>S(N)-$/2).attr("y",x=>l-P(x)).attr("width",$).attr("height",x=>P(x)).attr("rx",5),n.length>1){const x=Vs().x((E,H)=>S(H)).y0(l).y1(E=>b(E.runningWinPct)).curve(Sr);f.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${d})`).attr("d",x);const N=ca().x((E,H)=>S(H)).y(E=>b(E.runningWinPct)).curve(Sr);f.append("path").datum(n).attr("class","rdmD3Line").attr("d",N)}const C=x=>{const N=_(x||"Opp");return N.length>10?N.slice(0,9)+"…":N};f.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(x,N)=>`rdmD3XLabel${N===n.length-1?" is-latest":""}`).attr("x",(x,N)=>S(N)).attr("y",l+20).attr("text-anchor","middle").text((x,N)=>`M${N+1} · ${C(x.opponent)}`);const T=f.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=e.querySelector(".matchTrendTooltip"),q=x=>{if(f.selectAll("rect.rdmD3Stem").classed("is-hovered",(N,E)=>E===x),f.selectAll("g.rdmD3Node").classed("is-hovered",(N,E)=>E===x),x>=0&&x<n.length){const N=S(x);T.attr("x1",N).attr("x2",N).style("opacity",1)}else T.style("opacity",0)},V=(x,N)=>{if(!M)return;q(N);const E=_(x.opponent||"Opponent"),H=x.dateLabel||x.date||"Result logged",j=x.venue?_(x.venue):"",K=x.ourScore||x.oppScore?`RDM ${x.ourScore||"—"} vs ${x.oppScore||"—"}`:"",k=x.code==="W"?"WIN":x.code==="L"?"LOSS":x.code==="T"?"TIE":"NR",D=x.result?_(x.result):x.code==="W"?"RDM Won":x.code==="L"?"RDM Lost":x.code==="T"?"Match Tied":"No Result",O=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${p(E)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${p(H)}</strong></div>`];j&&O.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${p(j)}</strong></div>`),K&&O.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${p(K)}</strong></div>`);const z=x.potm?`<span>POTM: <b>${p(_(x.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(x)}">${p(k)}</b><span class="matchTrendTipMatchNum">Match ${N+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${O.join("")}</div><div class="matchTrendTipMeta">${p(D)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${p(String(x.runningWinPct))}%</b></span>${z}</div>`,M.hidden=!1;const Y=(s.left+S(N))/i*100,J=(s.top+b(x.runningWinPct))/a*100,Q=J<50;M.classList.toggle("is-below",Q),M.style.left=`${Math.min(78,Math.max(22,Y))}%`,M.style.top=Q?`${Math.min(84,J+11)}%`:`${Math.max(14,J-9)}%`},F=()=>{q(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},R=n.length>1?(o-60)/(n.length-1):o,U=n.length>1?Math.max(44,R):o;f.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(x,N)=>S(N)-U/2).attr("y",0).attr("width",U).attr("height",l).on("mouseenter",function(x,N){V(N,n.indexOf(N))}).on("click",function(x,N){const E=n.indexOf(N);M&&!M.hidden&&M.dataset.activeIdx===String(E)?(F(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(E)),V(N,E))});const W=f.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(x,N)=>`rdmD3Node ${A(x)}${N===n.length-1?" is-latest":""}`).attr("transform",(x,N)=>`translate(${S(N)},${b(x.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(x,N)=>`Match ${N+1}, Opponent ${_(x.opponent)}, Date ${x.dateLabel||"logged date"}, Result ${x.code}, running win rate ${x.runningWinPct}%`);W.append("circle").attr("class","rdmD3Hit").attr("r",16),W.append("circle").attr("class","rdmD3Dot").attr("r",(x,N)=>N===n.length-1?7:5.5),W.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(x=>x.code),W.on("mouseenter focus",function(x,N){V(N,n.indexOf(N))}).on("click",function(x,N){const E=n.indexOf(N);M&&!M.hidden&&M.dataset.activeIdx===String(E)?(F(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(E)),V(N,E))}).on("blur",()=>{M&&delete M.dataset.activeIdx,F()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,F()})}const Qs=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function X(e,t=""){return String(e??t).trim()}function G(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function fp(e=""){return String(e||"").replace(Qs,"").trim()}function Ae(e=0){const t=Math.max(0,Math.floor(Number(e)||0));return`${Math.floor(t/6)}.${t%6}`}function _r(e="0"){const t=String(e??"").trim();if(!t)return 0;const n=t.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,i=Math.min(5,Number(n[2])||0);return r*6+i}function $r(e="",t=0){const n=String(e||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(t)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))}}function Ne(e="RDM"){return String(e||"RDM").toUpperCase().startsWith("O")?"O":"R"}function Jt(e){return e==="R"?"O":"R"}function Qt(e){return JSON.parse(JSON.stringify(e))}function pi(e="",t="",n=0,r=0){const i=$r(e,n),a=Math.max(0,Math.floor(Number(r)||0));return{r:i.runs,w:i.wickets,b:_r(t),x:{wd:a,nb:0,b:0,lb:0}}}function hi(e){return!e||!e.n?null:{n:X(e.n),r:G(e.r),b:G(e.b),f4:G(e.f4),f6:G(e.f6),out:X(e.out,"not out")}}function mi(e){return!e||!e.n?null:{n:X(e.n),b:G(e.b),m:G(e.m),r:G(e.r),w:G(e.w)}}function kr(e={},t={}){const n=Math.max(1,Math.min(50,G(t.oversLimit??e.overs,20)||20)),r=X(e.opponent,"Opponent");let i=X(t.battingSide);if(!i){const v=X(e.tossWinner).toUpperCase(),y=X(e.tossDecision).toUpperCase();v==="RDM"&&y==="BOWLING"||v==="OPPONENT"&&y==="BATTING"?i="OPP":i="RDM"}const a=Ne(i),s=pi(e.ourScore,e.ourOvers,e.ourWickets,e.ourExtras),o=pi(e.oppScore,e.oppOvers,e.oppWickets,e.oppExtras),l=G(t.innings,s.b>0&&o.b>0?2:1)===2?2:1,c=G(t.target,l===2?a==="R"?o.r+1:s.r+1:0),u=X(t.striker,a==="R"?"Rehan Akhtar":`${r} Batter 1`),d=X(t.nonStriker,a==="R"?"Saif Ali":`${r} Batter 2`),h=X(t.bowler,a==="R"?`${r} Bowler 1`:"Rehan Akhtar"),f={R:[],O:[]},b={R:[],O:[]};u&&f[a].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"}),d&&d.toLowerCase()!==u.toLowerCase()&&f[a].push({n:d,r:0,b:0,f4:0,f6:0,out:"not out"});const w=Jt(a);return h&&b[w].push({n:h,b:0,m:0,r:0,w:0}),{v:1,inn:l,bat:a==="R"?"RDM":"OPP",ov:n,tgt:c,str:u,nstr:d,bwl:h,s:{R:s,O:o},pt:{r:0,b:0},co:[],rb:[],bt:f,bw:b,fw:{R:[],O:[]},ev:X(t.lastEvent,`Match live · ${a==="R"?"RDM":r} batting`),ts:Date.now()}}function Zs(e={}){var r,i,a,s,o,l,c,u,d,h,f,b,w,v,y,S,$,P;if(!e||typeof e!="object")return null;const n=String(e.partnerships||"").match(Qs);if(!n)return null;try{const A=JSON.parse(n[1]);if(!A||typeof A!="object")return null;const C=kr(e,{innings:A.inn,battingSide:A.bat,oversLimit:A.ov??e.overs,target:A.tgt,striker:A.str,nonStriker:A.nstr,bowler:A.bwl,lastEvent:A.ev}),T=((r=A.s)==null?void 0:r.R)||{},M=((i=A.s)==null?void 0:i.O)||{};return C.s={R:{r:G(T.r,C.s.R.r),w:G(T.w,C.s.R.w),b:G(T.b,C.s.R.b),x:{wd:G((a=T.x)==null?void 0:a.wd),nb:G((s=T.x)==null?void 0:s.nb),b:G((o=T.x)==null?void 0:o.b),lb:G((l=T.x)==null?void 0:l.lb)}},O:{r:G(M.r,C.s.O.r),w:G(M.w,C.s.O.w),b:G(M.b,C.s.O.b),x:{wd:G((c=M.x)==null?void 0:c.wd),nb:G((u=M.x)==null?void 0:u.nb),b:G((d=M.x)==null?void 0:d.b),lb:G((h=M.x)==null?void 0:h.lb)}}},C.pt={r:G((f=A.pt)==null?void 0:f.r),b:G((b=A.pt)==null?void 0:b.b)},C.co=Array.isArray(A.co)?A.co.map(String).slice(-12):[],C.rb=Array.isArray(A.rb)?A.rb.map(String).slice(-24):[],C.bt={R:Array.isArray((w=A.bt)==null?void 0:w.R)?A.bt.R.map(hi).filter(Boolean).slice(0,12):C.bt.R,O:Array.isArray((v=A.bt)==null?void 0:v.O)?A.bt.O.map(hi).filter(Boolean).slice(0,12):C.bt.O},C.bw={R:Array.isArray((y=A.bw)==null?void 0:y.R)?A.bw.R.map(mi).filter(Boolean).slice(0,10):C.bw.R,O:Array.isArray((S=A.bw)==null?void 0:S.O)?A.bw.O.map(mi).filter(Boolean).slice(0,10):C.bw.O},C.fw={R:Array.isArray(($=A.fw)==null?void 0:$.R)?A.fw.R.map(String).slice(0,10):[],O:Array.isArray((P=A.fw)==null?void 0:P.O)?A.fw.O.map(String).slice(0,10):[]},C.ts=G(A.ts,Date.now()),C}catch{return null}}function tt(e,t,n){const r=X(n);if(!r)return null;const i=e.bt[t];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},i.length<12&&i.push(a)),a}function ya(e,t,n){const r=X(n);if(!r)return null;const i=e.bw[t];let a=i.find(s=>s.n.toLowerCase()===r.toLowerCase());return a||(a={n:r,b:0,m:0,r:0,w:0},i.length<10&&i.push(a)),a}function bp(e){const t=Qt(e),n=t.str;return t.str=t.nstr,t.nstr=n,t.ts=Date.now(),t}function fi(e,{striker:t,nonStriker:n,bowler:r,battingSide:i,oversLimit:a,target:s}={}){const o=Qt(e);a!==void 0&&(o.ov=Math.max(1,Math.min(50,G(a,o.ov)||o.ov))),s!==void 0&&(o.tgt=Math.max(0,G(s,o.tgt))),i&&(o.bat=Ne(i)==="R"?"RDM":"OPP");const l=Ne(o.bat),c=Jt(l);return t!==void 0&&(o.str=X(t),tt(o,l,o.str)),n!==void 0&&(o.nstr=X(n),tt(o,l,o.nstr)),r!==void 0&&(o.bwl=X(r),ya(o,c,o.bwl)),o.ts=Date.now(),o}function yp(e,t,n){const r=Math.max(0,G(e));return n?r>0?`W+${r}`:"W":t==="WD"?`${1+r}wd`:t==="NB"?`${1+r}nb`:t==="B"?`${Math.max(1,r)}b`:t==="LB"?`${Math.max(1,r)}lb`:String(r)}function Xn(e,{runs:t=0,extraType:n="NONE",isWicket:r=!1,dismissal:i="b",nextBatter:a="",bowler:s="",striker:o="",nonStriker:l="",commentary:c=""}={}){const u=Qt(e),d=Ne(u.bat),h=Jt(d);o&&(u.str=X(o)),l&&(u.nstr=X(l)),s&&(u.bwl=X(s));const f=u.s[d],b=tt(u,d,u.str);tt(u,d,u.nstr);const w=ya(u,h,u.bwl),v=String(n||"NONE").toUpperCase(),y=Math.max(0,Math.min(7,Math.floor(Number(t)||0))),S=v==="WD",$=v==="NB",P=v==="B",A=v==="LB",C=!S&&!$;let T=y,M=0,q=0,V=0,F=0;if(S)F=1+y,T=F,V=F,f.x.wd+=F;else if($)F=1,T=1+y,M=y,q=1,V=1+y,f.x.nb+=1;else if(P){const E=Math.max(1,y);T=E,q=1,f.x.b+=E}else if(A){const E=Math.max(1,y);T=E,q=1,f.x.lb+=E}else T=y,M=y,q=1,V=y;f.r+=T,C&&(f.b+=1),u.pt.r+=T,C&&(u.pt.b+=1),b&&(b.r+=M,b.b+=q,M===4&&(b.f4+=1),M===6&&(b.f6+=1)),w&&(w.r+=V,C&&(w.b+=1));const R=yp(P||A?Math.max(1,y):y,v,r);u.co.push(R);const U=Ae(f.b),W=u.str||"Batter",x=u.bwl||"Bowler";if(r){f.w=Math.min(10,f.w+1);const E=X(i,"out"),H=/run\s*out/i.test(E);w&&!H&&(w.w+=1),b&&(H?b.out="run out":/caught|c\b/i.test(E)?b.out=`c & b ${x}`.replace(/^c & b/,"c sub b"):/lbw/i.test(E)?b.out=`lbw b ${x}`:/stump/i.test(E)?b.out=`st b ${x}`:b.out=`b ${x}`),u.fw[d].push(`${f.r}-${f.w} (${W}, ${U} ov)`),u.pt={r:0,b:0};const j=X(a);j?(u.str=j,tt(u,d,j)):u.str=""}else if(y%2===1&&u.str&&u.nstr){const E=u.str;u.str=u.nstr,u.nstr=E}const N=c?X(c):r?`WICKET! ${W} out (${U} ov)`:S?`Wide ball (${F} extra${F>1?"s":""})`:$?`No ball + ${y} run${y===1?"":"s"}`:y===6?`SIX! ${W} hits 6 off ${x}`:y===4?`FOUR! ${W} hits 4 off ${x}`:y===0?`Dot ball · ${x} to ${W}`:`${y} run${y===1?"":"s"} · ${W}`;if(u.rb.push(`${U}|${R}|${W}|${x}|${N.slice(0,60)}`),u.rb.length>24&&(u.rb=u.rb.slice(-24)),u.ev=`${U} · ${N}`,C&&f.b>0&&f.b%6===0){const E=u.co.slice();if(E.length>=6&&E.every(j=>j==="0"||j==="W")&&w&&(w.m+=1),u.str&&u.nstr){const j=u.str;u.str=u.nstr,u.nstr=j}u.co=[]}return u.ts=Date.now(),u}function gp(e,{striker:t="",nonStriker:n="",bowler:r=""}={}){const i=Qt(e),a=Ne(i.bat),s=Jt(a),o=i.s[a].r;return i.inn=2,i.bat=s==="R"?"RDM":"OPP",i.tgt=o+1,i.co=[],i.pt={r:0,b:0},i.str=X(t),i.nstr=X(n),i.bwl=X(r),i.str&&tt(i,s,i.str),i.nstr&&tt(i,s,i.nstr),i.bwl&&ya(i,a,i.bwl),i.ev=`2nd Innings started · Target ${i.tgt}`,i.ts=Date.now(),i}function vp(e,t="Opponent"){const n=[],r=(i,a)=>{const s=e.bt[i]||[],o=e.s[i];if(!(s.length>0||o.r>0||o.b>0))return;const c=Ne(e.bat),u=s.map(h=>{const f=h.b>0?(h.r/h.b*100).toFixed(1):"0.0",b=c===i&&e.str&&h.n.toLowerCase()===e.str.toLowerCase()?"*":"";return`${h.n}${b} — ${h.r} (${h.b}b, ${h.f4}×4, ${h.f6}×6, SR ${f}) [${h.out}]`}),d=o.x.wd+o.x.nb+o.x.b+o.x.lb;u.push(`Extras: ${d} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb})`),n.push(`[${a} BATTING]
${u.join(`
`)}`)};return r("R","RDM"),r("O",t.toUpperCase()),n.join(`

`).slice(0,7900)}function wp(e,t="Opponent"){const n=[],r=(i,a)=>{const s=e.bw[i]||[];if(!s.length)return;const o=s.map(l=>{const c=Ae(l.b),u=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${u})`});n.push(`[${a} BOWLING]
${o.join(`
`)}`)};return r("O",t.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Sp(e,t="Opponent"){var r,i;const n=[];return(r=e.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${e.fw.R.join(`
`)}`),(i=e.fw.O)!=null&&i.length&&n.push(`[${t.toUpperCase()} FOW]
${e.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function _p(e){const t=[];(e.str||e.nstr)&&t.push(`${e.str||"Batter 1"} & ${e.nstr||"Batter 2"}: ${e.pt.r} (${e.pt.b} balls)`),e.ev&&t.push(e.ev);const n=t.join(`
`),r=Qt(e);let i=JSON.stringify(r);for(;n.length+i.length+18>3800&&r.rb.length>4;)r.rb.shift(),i=JSON.stringify(r);return n.length+i.length+18>3850&&(r.rb=r.rb.slice(-6),i=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${i}]]`.slice(0,3980)}function bi(e={},t,{complete:n=!1,result:r="",margin:i="",potm:a=""}={}){const s=X(e.opponent,"Opponent"),o=t.s.R,l=t.s.O,c=o.x.wd+o.x.nb+o.x.b+o.x.lb,u=l.x.wd+l.x.nb+l.x.b+l.x.lb,d={overs:t.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Ae(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Ae(l.b),oppWickets:l.w,oppExtras:u,batting:vp(t,s),bowling:wp(t,s),fow:Sp(t,s),partnerships:_p(t),updatedMs:Date.now()};if(n){let h=X(r),f=X(i);h||(o.r>l.r?(h="RDM WON",f||(f=Ne(t.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(h="RDM LOST",f||(f=Ne(t.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):h="TIE"),d.result=h,f&&(d.margin=f),a!==void 0&&(d.potm=X(a))}return d}function ga(e={}){var O,z,Y,J,Q,ie;const t=X(e.opponent,"Opponent"),n=Zs(e),r=Math.max(1,G((n==null?void 0:n.ov)??e.overs,20)||20),i=r*6,a=$r(e.ourScore,e.ourWickets),s=$r(e.oppScore,e.oppWickets),o=n?n.s.R:{r:a.runs,w:a.wickets,b:_r(e.ourOvers),x:{wd:G(e.ourExtras),nb:0,b:0,lb:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:_r(e.oppOvers),x:{wd:G(e.oppExtras),nb:0,b:0,lb:0}},c=n?Ne(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",u=c==="R"?o:l,d=c==="R"?l:o,h=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),f=(n==null?void 0:n.tgt)||(h===2&&d.r>0?d.r+1:0),b=c==="R"?"RDM":t,w=c==="R"?t:"RDM",v=u.b>0?u.r/(u.b/6):0,y=Math.max(0,i-u.b),S=Math.max(0,10-u.w);let $=0,P=0,A="",C="",T="neutral",M=50,q=u.b>0?Math.round(v*r):r*8;q=Math.max(u.r,q);const V=i>0?u.b/i:0,F=V<=.3?"Powerplay":V<=.75?"Middle Overs":"Death Overs";if(h===2&&f>0)if($=Math.max(0,f-u.r),P=y>0?$/(y/6):$>0?99.99:0,$===0)A=`${b} reached the target of ${f}!`,C=`${b} Winning Target Achieved`,T=c==="R"?"win":"loss",M=c==="R"?98:2;else if(y===0||S===0)A=`${w} defend ${f-1} · Short by ${$} run${$===1?"":"s"}`,C=`${w} Ahead at Close`,T=c==="R"?"loss":"win",M=c==="R"?5:95;else{A=`${b} need ${$} run${$===1?"":"s"} from ${y} ball${y===1?"":"s"} · RRR ${P.toFixed(2)}`;const re=(v||P)-P,me=(S-5)*4.5,Be=Math.max(6,Math.min(94,Math.round(50+re*9+me)));M=c==="R"?Be:100-Be,P<=6.5&&S>=5?(C=`${b} in Control · Easy Chase`,T=c==="R"?"win":"loss"):re>=.75&&S>=4?(C=`${b} Ahead of Required Rate`,T=c==="R"?"win":"loss"):P>12||S<=2?(C=`${w} on Top · Steep Ask (${P.toFixed(2)} RPO)`,T=c==="R"?"loss":"win"):(C=`Tight Finish · ${P.toFixed(2)} RPO Required`,T="neutral")}else{A=`${b} ${u.r}/${u.w} (${Ae(u.b)} / ${r} ov) · Proj ${q}`;const me=(v||0)-7.5,Be=Math.max(15,Math.min(85,Math.round(50+me*5+(S-6)*3)));M=c==="R"?Be:100-Be,v>=9&&S>=5?(C=`${F} Acceleration · Projected ${q}`,T=c==="R"?"win":"loss"):u.w>=5&&V<.6?(C=`Rebuilding Under Pressure · ${S} wkts left`,T=c==="R"?"loss":"win"):(C=`${F} · Current Rate ${v.toFixed(2)} RPO`,T="neutral")}const R=((n==null?void 0:n.rb)||[]).map(re=>{const me=String(re).split("|");return{over:me[0]||"",code:me[1]||"",batter:me[2]||"",bowler:me[3]||"",text:me[4]||""}}),U=re=>{const Be=String(re||"").toLowerCase().match(/(\d+)/);return Be?Number(Be[1]):0},W=R.slice(-6),x=R.slice(-12),N=W.reduce((re,me)=>re+U(me.code),0),E=x.reduce((re,me)=>re+U(me.code),0),H=W.filter(re=>re.code.startsWith("W")).length,j=((z=(O=n==null?void 0:n.bt)==null?void 0:O[c])==null?void 0:z.find(re=>re.n.toLowerCase()===(n.str||"").toLowerCase()))||null,K=((J=(Y=n==null?void 0:n.bt)==null?void 0:Y[c])==null?void 0:J.find(re=>re.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,k=Jt(c),D=((ie=(Q=n==null?void 0:n.bw)==null?void 0:Q[k])==null?void 0:ie.find(re=>re.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null;return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:i,innings:h,batKey:c,battingTeam:b,bowlingTeam:w,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Ae(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Ae(l.b)} ov)`,crr:v,crrText:v.toFixed(2),rrr:P,rrrText:P>0?P.toFixed(2):"—",target:f,runsNeeded:$,ballsRemaining:y,wicketsInHand:S,projectedScore:q,phase:F,equation:A,verdict:C,tone:T,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],recentBalls:R,last6Runs:N,last6Wkts:H,last12Runs:E,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:j,nonStrikerRow:K,bowlerRow:D,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}const va=[{id:"royal",label:"Royal Cobalt",desc:"Crisp Daylight Frost & Midnight Cobalt",swatches:["#F5F7FB","#FFFFFF","#1D4ED8"]},{id:"floodlight",label:"Floodlight Navy",desc:"Deep Stadium Navy & Championship Gold",swatches:["#070C18","#0F172A","#2563EB"]},{id:"emerald",label:"Pavilion Emerald",desc:"Classic Turf Mint & Pavilion Emerald",swatches:["#F6F9F7","#FFFFFF","#0F5132"]},{id:"crimson",label:"Test Crimson",desc:"Editorial Chalk & Cricket Leather Crimson",swatches:["#FAF7F6","#FFFFFF","#9F1239"]}],g={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:kp(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},Z=[];function eo(){return{screen:g.screen,publicTab:g.publicTab,matchesSubTab:g.matchesSubTab,detailPlayerId:g.detailPlayerId,morePage:g.morePage,adminTab:g.adminTab,playerAuthSelectedId:g.playerAuthSelectedId}}function $p(e,t){return e&&t&&e.screen===t.screen&&e.publicTab===t.publicTab&&e.matchesSubTab===t.matchesSubTab&&e.detailPlayerId===t.detailPlayerId&&e.morePage===t.morePage&&e.adminTab===t.adminTab&&e.playerAuthSelectedId===t.playerAuthSelectedId}function ht(e){return e.screen==="playerDetail"&&e.detailPlayerId?`#player-${e.detailPlayerId}`:e.screen==="subpage"?`#section-${e.morePage}`:e.screen==="playerPortal"&&g.portalPlayerId?`#portal-${g.portalPlayerId}`:e.screen==="playerAuth"?"#player-login":e.screen==="portalAuth"?"#portal-verify":e.screen==="admin"?`#admin-${e.adminTab}`:`#${e.publicTab||"home"}`}function wa(e){g.screen=e.screen,g.publicTab=e.publicTab||"home",g.matchesSubTab=e.matchesSubTab||"fixtures",g.detailPlayerId=e.detailPlayerId||null,g.morePage=e.morePage||"news",g.adminTab=e.adminTab||"overview",e.playerAuthSelectedId&&(g.playerAuthSelectedId=e.playerAuthSelectedId),g.drawerOpen=!1,B(),window.scrollTo({top:0,behavior:"auto"})}function te(e,{push:t=!0,replace:n=!1}={}){if(e.screen==="admin"&&(ee()||(e={...e,screen:"portalAuth"})),e.screen==="playerPortal"){const a=e.portalPlayerId||g.portalPlayerId||ze();!a||!_t(a)&&!ee()?e={screen:"playerAuth",playerAuthSelectedId:a||g.playerAuthSelectedId||"RDM001"}:(g.portalMode="player",g.portalPlayerId=a)}e.screen,e.screen;const r={...eo(),...e},i=Z[Z.length-1];if(!$p(i,r)){if(n&&Z.length>0){Z[Z.length-1]=r;try{window.history.replaceState({rdmIdx:Z.length-1},"",ht(r))}catch{}}else if(t||Z.length===0){Z.push(r),Z.length>24&&Z.shift();try{window.history.pushState({rdmIdx:Z.length-1},"",ht(r))}catch{}}}wa(r)}function Fe(e){g.drawerOpen=!!e;const t=document.getElementById("drawerOverlay");if(t){const n=t.querySelector(".drawerPanel");n&&(n.style.transform=""),t.classList.remove("dragging"),t.classList.toggle("open",g.drawerOpen),t.setAttribute("aria-hidden",g.drawerOpen?"false":"true")}else B()}function to(){if(ar())return Li(),!0;if(g.drawerOpen)return Fe(!1),!0;if(Z.length>1){Z.pop();const e=Z[Z.length-1];try{window.history.replaceState({rdmIdx:Z.length-1},"",ht(e))}catch{}return wa(e),!0}return!1}function no(e){return e==="leather"||e==="turf"||e==="azure"||e==="alabaster"||e==="daylight"?"royal":e==="carbon"||e==="night"?"floodlight":e==="copper"?"crimson":va.some(t=>t.id===e)?e:"royal"}function kp(){try{const e=localStorage.getItem("rdm-app-theme")||"royal",t=no(e);return t!==e&&localStorage.setItem("rdm-app-theme",t),t}catch{return"royal"}}function ro(e){var t;return((t=va.find(n=>n.id===e))==null?void 0:t.label)||"Royal Cobalt"}function Et(e){const t=no(e);g.theme=t,document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("rdm-app-theme",t)}catch{}_i(t),B()}function ce(){return m.brandLogo||I.logoPath}function An(){return ue(m.apkDownloadUrl)||I.apkDownloadUrl}function Pp(){return ue(m.apkReleasesUrl)||I.apkReleasesUrl}function Mn(){return String(m.nativeVersionName||m.appVersion||ne.versionName||I.appVersion||"1.3.0").replace(/^v/i,"")}function Pt(e){const t=Pr(e,ce()),n=t===ce()||t===I.logoPath;return{src:t,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Re(e){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[e]||""}function ao(e){return{home:Re("home"),squad:Re("squad"),matches:Re("matches"),gallery:Re("gallery"),more:Re("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[e]||""}function De({title:e="RDM Official",showBack:t=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const i=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],a=t?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=r||'<button type="button" class="topActionBtn" id="btnPickTheme"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-15.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 6.34 1.41-1.41M17.66 6.34l1.41-1.41"/></svg><span>Theme</span></button>';return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${a}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${p(ce())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
            <span class="topBrandText">${p(e)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${i.map(([l,c])=>`
              <button type="button" class="topNavLink ${g.screen==="public"&&g.publicTab===l?"active":""}" data-public-tab="${l}">${c}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        <div class="topBarActions">
          ${o}
        </div>
      </div>
    </header>
  `}function xp(){const e=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"],["download","Get Android App"]],t=Er(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${t?`My Portal · ${p(_(t.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${ee()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${g.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${g.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${p(ce())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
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
                <span class="drawerNavIcon" aria-hidden="true">${ao(i)}</span>
                <span>${a}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${p(ro(g.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function Cn(){const e=Er();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${p(ce())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
          <div>
            <strong>${p(_(I.orgName))}</strong>
            <span>${p(I.location)} · Est. ${p(I.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${p(I.captainContactUrl)}">WhatsApp Captain ↗</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${e?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function io(e="player"){const t=e==="admin";return`
    <footer class="portalSingleFooter" aria-label="${t?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${p(ce())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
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
  `}function Ap(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([t,n])=>`
          <button type="button" class="navTabBtn ${g.screen==="public"&&g.publicTab===t?"active":""}" data-public-tab="${t}" aria-current="${g.screen==="public"&&g.publicTab===t?"page":"false"}">
            <span class="navIconPill">${Re(t)}</span>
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
    `;const n=e.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(_).join(" · "),i=[n.result,n.margin].filter(Boolean).map(_).join(" · ")||_(n.note||"Completed Match"),a=n.potm?Js(n.potm,m.players):null,s=_(a?a.name:n.potm||""),o=jt((a==null?void 0:a.image)||"",ce()),l=n.potm?`
    <div class="spotlightPotmRow${a?" is-clickable":""}"${a?` role="button" tabindex="0" data-open-player="${p(a.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${p(o.src)}" alt="${p(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
        ${Wt(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ba("Player of the Match")}
        <strong>${p(s)}</strong>
        ${a!=null&&a.role?`<small>${p(_(a.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${p(e.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${p(_(n.opponent||"Opponent"))}</h3>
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
            <span>${p(_(n.opponent||"Opponent"))}</span>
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
  `}function Mp(){const e=Ys(m.matches),n=fa(m.players,m.stats,m.matches,m.achievements).bestPlayer;let r="";if(n){const i=jt(n.p.image,ce()),a=n.potmCount>0?Wt(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?ba(`${n.potmCount}× Player of the Match`):"",o=ve[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${p(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${i.isCrest?"is-crest":"is-photo"}" src="${p(i.src)}" alt="${p(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
            ${a}
          </div>
          <div class="mvpIdentity">
            <small class="num">${p(n.p.id)} · ${p(o)} · ${p(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${p(_(n.p.name))}</h3>
            <b>${p(_(n.p.role))}</b>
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
  `}function Cp(){const e=m.matches.find(u=>_e(u)==="LIVE"),t=e||m.matches.find(u=>_e(u)==="UPCOMING"),n=m.matches.find(u=>_e(u)==="COMPLETED"),r=m.updates.find(u=>u.pinned)||m.updates[0],i=m.news.find(u=>u.pinned)||m.news[0],a=r||i,s=m.players.find(u=>u.id==="RDM001")||m.players[0],o=m.players.find(u=>u.id==="RDM003"),l=m.players.find(u=>u.id==="RDM006"),c=[s,o,l].filter(Boolean);return`
    ${m.loadError?`<div class="infoBanner"><span>${p(m.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${p(I.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroBannerCopy">
              <span class="heroEyebrow">OFFICIAL CRICKET TEAM · EST. ${p(I.founded)}</span>
              <h1 class="heroDisplayTitle">${p(I.orgName)}</h1>
              <p>${p(I.motto)}</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroBannerMeta">
              <span>${p(I.locationLabel)}</span>
              <span aria-hidden="true">·</span>
              <span>Limited Overs &amp; T20</span>
            </div>
            <div class="heroToolbarActions">
              <button type="button" class="heroGhostBtn" data-open-subpage="news">Team News</button>
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
            </div>
          </div>
        </div>
        <aside class="heroDossierCard" aria-label="Team Almanac">
          <div class="heroDossierHead">
            <span>Official Almanac</span>
            <strong>RDM · ${p(I.founded)}</strong>
          </div>
          <div class="heroDossierStats">
            <div>
              <strong>2× MPL</strong>
              <span>Champions</span>
            </div>
            <div>
              <strong class="num">${m.players.length}</strong>
              <span>Active Roster</span>
            </div>
            <div>
              <strong>T20 / LO</strong>
              <span>Formats</span>
            </div>
            <div>
              <strong>Rehan Akhtar</strong>
              <span>Captain (RA08)</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn" data-public-tab="squad">
        <div>
          <strong class="kpiValue num">${m.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Re("squad")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div>
          <strong class="kpiValue num">${m.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${ao("honours")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div>
          <strong class="kpiValue num">${m.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Re("matches")}</span>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div>
          <strong class="kpiValue num">${m.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
        <span class="kpiIconBox" aria-hidden="true">${Re("gallery")}</span>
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
              <h2 class="sectionTitle">${a?p(_(a.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${a?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p(_(a.text||""))}</p>
            ${a.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${p(a.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${r!=null&&r.url&&ue(r.url)?`
          <div style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${p(ue(r.url))}">Open Link ↗</button>
          </div>
        `:""}
      </article>
    </div>

    ${Mp()}

    <section>
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Team Leadership</span>
          <h2 class="sectionTitle">Leading the Dominators</h2>
        </div>
        <button type="button" class="btnGhost btnSm" data-public-tab="squad">Full Squad ›</button>
      </div>
      <div class="leaderRow">
        ${c.map(u=>{const d=Pt(u.image);return`
            <button type="button" class="leaderCard" data-open-player="${p(u.id)}">
              <img class="${d.cls}" src="${p(d.src)}" alt="${p(u.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
              <div>
                <div class="leaderCardMeta">${p(_(u.role))}</div>
                <div class="leaderCardTitle">${p(_(u.name))}</div>
                ${u.detail?`<div class="leaderCardSub">${p(_(u.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>
  `}function Rn(e){const t=String(e||"").trim(),n=t.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(t)&&(r+=" is-extra"),`<span class="${r}">${p(t)}</span>`}function oo(e){var h,f,b,w,v,y;const t=_e(e),n=t==="LIVE",r=_(e.matchStatus||e.status||"Match"),i=[e.date,e.time,e.venueName||e.venue].filter(Boolean).map(_).join(" · "),a=e.potm?Js(e.potm,m.players):null,s=_(a?a.name:e.potm||""),o=a?jt(a.image,ce()):null,l=n||e.ourScore||e.oppScore||e.batting||e.bowling||e.partnerships?ga(e):null,c=!!(e._docId&&(n||l!=null&&l.hasLiveState||e.ourScore||e.oppScore||e.batting||e.bowling)),u=!!(ee()&&e._docId&&(n||t==="UPCOMING")),d=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${p(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${p(l.crrText)}${l.target>0?` · RRR ${p(l.rrrText)}`:` · ${p(l.phase)}`} · ${p(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${p(((h=l.live)==null?void 0:h.str)||((f=l.strikerRow)==null?void 0:f.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${p(((b=l.live)==null?void 0:b.nstr)||((w=l.nonStrikerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${p(((v=l.live)==null?void 0:v.bwl)||((y=l.bowlerRow)==null?void 0:y.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${Ae(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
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
        <strong>RDM vs ${p(_(e.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${p(r)}</span>`}
      </div>
      ${i?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${p(i)}</div>`:""}
      ${e.ourScore||e.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${p(e.ourScore||"0/0")}${e.ourOvers?` (${p(e.ourOvers)})`:""}</span>
          <span>${p(_(e.opponent||"Opp"))}: ${p(e.oppScore||"0/0")}${e.oppOvers?` (${p(e.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${d}
      ${e.result||e.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${p(_(e.result?`${e.result}${e.margin?" · "+e.margin:""}`:e.note))}</p>`:""}
      ${e.potm?a?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${p(a.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${p(o.src)}" alt="${p(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
            ${Wt(1,`Player of the Match: ${s}`)}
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
  `}function Rp(){const e=g.squadQuery.trim().toLowerCase(),t=m.players.filter(n=>{const r=String(n.role||"").toUpperCase();return g.squadFilter==="ALL"||g.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||g.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||g.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?e?`${n.name} ${n.role} ${n.detail} ${n.id} ${ve[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(e):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${m.players.length}</span> registered players</p>
      </div>
    </div>

    <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${p(g.squadQuery)}">

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${g.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="squadGrid">
        ${t.map(n=>{const r=ve[n.id]||n.id,i=Pt(n.image);return`
            <button type="button" class="playerCard" data-open-player="${p(n.id)}">
              <img class="playerCardAvatar ${i.cls}" src="${p(i.src)}" alt="${p(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${p(r)}${n.jersey?" · #"+p(n.jersey):""}</span>
                <h3>${p(_(n.name))}</h3>
                <div class="playerCardRole">${p(_(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${p(_(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Ep(e){const t=e.winPctNum===null?"":e.winPctNum>=50?" is-win":" is-loss",n=e.live>0?" is-live":"",r=e.totalFixtures>0?`${e.totalFixtures} Total Fixture${e.totalFixtures===1?"":"s"}`:"Synced with Firestore",i=[`${e.losses} Lost`];e.ties>0&&i.push(`${e.ties} Tied`),e.noResult>0&&i.push(`${e.noResult} NR`);const a=e.decided>0?`${e.wins} of ${e.decided} decided`:e.played>0?"No decided results yet":"Awaiting results",s=e.winPctNum===null?0:Math.min(100,Math.max(0,e.winPctNum)),o=e.live>0?`${e.live} Live`:String(e.upcoming),l=e.live>0?"Live & Upcoming":"Upcoming Fixtures",c=e.live>0?`${e.upcoming} Scheduled Next`:e.cancelled>0?`${e.cancelled} Cancelled`:"Scheduled Next",u=e.highestScore?e.highestScore.display:"—",d=e.highestScore?`vs ${_(e.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",h=e.recentTrend,f=h.filter(P=>P.code==="W").length,b=h.filter(P=>P.code==="L").length,w=h.filter(P=>P.code==="T").length,v=h.length?`Win / Loss Trend · Last ${h.length} Match${h.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",y=h.length?`${f}W · ${b}L${w?` · ${w}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",S=e.winStreak>0?"is-hot":"is-neutral",$=e.winStreak>0?`${e.winStreak}W`:e.decided>0?"0":"—";return`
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
            <div class="matchWinStreakBadge ${S}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${p($)}</strong>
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
  `}function Tp(){let e="";if(g.matchesSubTab==="fixtures"){const t=Xs(m.matches),n=Ys(m.matches),r=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],i=m.matches.filter(a=>{const s=_e(a);return g.matchesStatusFilter==="ALL"||s===g.matchesStatusFilter});e=`
      ${Ep(t)}
      ${n?`<div style="margin-bottom:4px;">${so(n,{compact:!1})}</div>`:""}
      ${m.matches.length?`
        <div class="filterRow">
          ${r.map(([a,s,o])=>`<button type="button" class="segTab ${g.matchesStatusFilter===a?"active":""}" data-matches-status-filter="${a}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${i.length?`<div class="stackList">${i.map(a=>`<article class="surfaceCard">${oo(a)}</article>`).join("")}</div>`:`<div class="emptyState">${m.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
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
  `}function lo(){return m.lineups.length?`<div class="stackList">${m.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${p(_(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${p(_(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((t,n)=>{const r=m.players.find(a=>a.id===t),i=`${n+1}. ${_((r==null?void 0:r.name)||t)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${p(t)}">${p(i)}</button>`:`<div style="padding:6px 8px;">${p(i)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(t=>{var n;return p(_(((n=m.players.find(r=>r.id===t))==null?void 0:n.name)||t))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function co(){return m.tournaments.length>0||m.records.length>0||m.opponents.length>0?`
    <div class="stackList">
      ${m.tournaments.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${p(_(t.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${p(_(t.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[t.season,t.position,t.venueName||t.venue].filter(Boolean).map(_).join(" · ")}</p>
          ${t.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${p(t.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${m.records.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${p(_(t.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${p(_(t.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${p(_(t.value||""))}${t.player?" · "+p(_(t.player)):""}</p>
        </article>
      `).join("")}
      ${m.opponents.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${p(_(t.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(t.played||0)} Played · ${Number(t.won||0)} Won · ${Number(t.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function uo(){return`
    <div class="honoursGrid">
      ${m.honours.map(e=>`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${p(e.image||ce())}" data-zoom-cap="${p(`${e.year} · ${e.title} — ${e.sub}`)}">
            <img src="${p(e.image||ce())}" alt="${p(e.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${p(e.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${p(_(e.title))}</h3>
            <p class="honourCardSub">${p(_(e.sub))}</p>
          </div>
        </article>
      `).join("")}
    </div>
  `}function Lp(){const e=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],t=m.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return g.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===g.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${e.map(n=>`<button type="button" class="segTab ${g.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${p(_(n))}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="galleryGrid">
        ${t.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${p(n.image)}" alt="${p(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${p(_(n.album||"Memories"))}</strong>
              <span>${p(_(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <div class="sectionHeader" style="margin-top:8px;">
      <div>
        <span class="sectionKicker">Trophy Cabinet</span>
        <h2 class="sectionTitle">Team Honours</h2>
      </div>
    </div>
    ${uo()}
  `}function Np(){const e=Si(),t=Er();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Preferences &amp; Team Channels</span>
        <h2 class="sectionTitle">Settings &amp; More</h2>
        <p class="sectionSub">Use the top-left menu drawer to browse News, Records, Playing XI, and Team History.</p>
      </div>
    </div>

    ${`
      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:12px;">
          <div>
            <span class="sectionKicker">Team Portals</span>
            <h3 class="sectionTitle" style="font-size:1.25rem;">Account &amp; Profile Login</h3>
            <p class="sectionSub">Access your personal Player Profile Portal or Management Admin Console inside the app.</p>
          </div>
        </div>
        <div class="portalAccessGrid">
          ${`
            <div class="portalAccessCard">
              <div>
                <span class="sectionKicker">${t?`Signed In · ${p(ve[t.id]||t.id)}`:"Squad Member"}</span>
                <h4>${t?p(_(t.name)):"Player Profile Login"}</h4>
                <p>${t?"Update your profile photo, jersey number, nickname, bio, socials, and match availability.":"Sign in with your player password or Firebase account to edit your own profile live."}</p>
              </div>
              <div class="rowActions">
                <button type="button" class="btnPrimary btnSm" id="btnMorePlayerPortal">${t?"Open My Portal":"Player Login"}</button>
                ${t?'<button type="button" class="btnSecondary btnSm" id="btnMorePlayerLogout">Sign Out</button>':""}
              </div>
            </div>
          `}
          ${`
            <div class="portalAccessCard">
              <div>
                <span class="sectionKicker">${ee()?"Unlocked · Live Sync":"Management"}</span>
                <h4>Admin Panel</h4>
                <p>${ee()?"Manage squad roster, matches, Playing XI, gallery, honours, and APK updates.":"Unlock the team admin console to publish matches, lineups, and squad changes."}</p>
              </div>
              <div class="rowActions">
                <button type="button" class="btnSecondary btnSm" id="btnMoreAdminPortal">${ee()?"Open Admin Console":"Admin Login"}</button>
              </div>
            </div>
          `}
        </div>
      </section>
    `}

    <section class="surfaceCard">
      <div class="sectionHeader" style="margin-bottom:12px;">
        <div>
          <span class="sectionKicker">Theme Studio</span>
          <h3 class="sectionTitle" style="font-size:1.25rem;">Appearance &amp; Palette</h3>
          <p class="sectionSub">Active: ${p(ro(g.theme))}</p>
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

    <section class="surfaceCard">
      <span class="sectionKicker">Connect</span>
      <h3 class="sectionTitle" style="font-size:1.22rem;margin-bottom:10px;">Official Channels &amp; Contact</h3>
      <div class="linkRowWrap">
        <button type="button" class="linkActionBtn" data-ext-url="${p(I.captainContactUrl)}">WhatsApp Captain ↗</button>
        ${m.socials.filter(n=>ue(n.url)).map(n=>`
          <button type="button" class="linkActionBtn" data-ext-url="${p(ue(n.url))}">${p(_(n.displayName||n.name))} ↗</button>
        `).join("")}
      </div>
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${p(Mn())}${m.otaBuild?` · OTA #${m.otaBuild}`:""}</span>
          <h3 class="sectionTitle" style="font-size:1.22rem;">App &amp; Sync</h3>
          <p class="sectionSub">${Ve()?`Installed Build v${p(m.nativeVersionName||ne.versionName)} · Auto-Update Active`:"Sync live team data or open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates ›</button>
          <button type="button" class="btnSecondary btnSm" id="btnRefreshClub">Sync Team Data</button>
          ${e?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Dp(){const e=m.players.find(o=>o.id===g.detailPlayerId);if(!e)return`
      ${De({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${Cn()}
    `;const t=Pt(e.image),n=m.stats.find(o=>o.playerId===e.id),r=m.availability.find(o=>o.playerId===e.id),i=ve[e.id]||e.id,a=(Array.isArray(e.socials)?e.socials:[]).filter(o=>ue((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${De({title:_(e.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${t.cls}" src="${p(t.src)}" alt="${p(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
        <div>
          <span class="metaCode">${p(i)} · ${p(e.id)}${e.jersey?" · #"+p(e.jersey):""}</span>
          <h1 class="fullProfileName">${p(_(e.name))}</h1>
          <div class="fullProfileRole">${p(_(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${p(_(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${p(_(e.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${p(_(r.status))}</p>`:""}
        </div>
        <div class="rowActions" style="justify-content:center;">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${p(e.id)}">${_t(e.id)||ee()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${e.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle" style="font-size:1.25rem;margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${p(_(e.bio))}</p>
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
            ${a.map((o,l)=>{const c=ue(typeof o=="string"?o:o.url),u=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${p(c)}">${p(_(u))} ↗</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${Cn()}
  `}function Ip(){var r;const t={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[g.morePage]||"Team Info";let n="";if(g.morePage==="news")n=m.news.length?`<div class="stackList">${m.news.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${i.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle richText" style="font-size:1.25rem;margin-bottom:6px;">${p(_(i.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p(_(i.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(g.morePage==="updates")n=m.updates.length?`<div class="stackList">${m.updates.map(i=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${p(_(i.category||"Official Update"))}${i.date?" · "+p(i.date):""}</span>
            <h3 class="sectionTitle richText" style="font-size:1.25rem;margin-bottom:6px;">${p(_(i.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${p(_(i.text||""))}</p>
            ${i.url&&ue(i.url)?`<div style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${p(ue(i.url))}">Open Link ↗</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(g.morePage==="xi")n=lo();else if(g.morePage==="records"){const a=fa(m.players,m.stats,m.matches,m.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle" style="font-size:1.2rem;">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${p(((r=a==null?void 0:a.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${a?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${p(_(a.p.name))}</strong> · ${a.mvpPoints} MVP Pts (${a.s.runs} Runs, ${a.s.wickets} Wkts, ${a.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(m.records.length?`<div class="stackList">${m.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${p(_(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle" style="font-size:1.22rem;margin-bottom:4px;">${p(_(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${p(_(o.value||""))}${o.player?" · "+p(_(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(g.morePage==="tournaments")n=co();else if(g.morePage==="honours")n=uo();else if(g.morePage==="socials"){const i='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',a=o=>{const l=String(o||"").toLowerCase();return l.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>':l.includes("instagram")?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>':l.includes("facebook")?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>':l.includes("youtube")?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15 10 9"/></svg>':l.includes("telegram")?'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'};n=`
      <div class="socialChannelList">
        ${[{label:"WhatsApp Captain",sub:"Direct Team Desk",url:ue(I.captainContactUrl)},...m.socials.filter(o=>ue(o.url)).map(o=>{const l=_(o.displayName||o.name),c=o.displayName&&o.name&&o.displayName.toLowerCase()!==o.name.toLowerCase()?_(o.name):"";return{label:l,sub:c,url:ue(o.url)}})].filter(o=>o.url).map(o=>`
          <article class="socialRowCard">
            <div class="socialRowLeft">
              <div class="socialRowIcon" aria-hidden="true">${a(o.label)}</div>
              <div class="socialRowMeta">
                <strong>${p(o.label)}</strong>
                ${o.sub?`<span>${p(o.sub)}</span>`:""}
              </div>
            </div>
            <button type="button" class="btnPrimary btnSm" data-ext-url="${p(o.url)}"><span>Open</span>${i}</button>
          </article>
        `).join("")}
      </div>
    `}else if(g.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${p(ce())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:68px;height:68px;border-radius:50%;background:#FFFFFF;border:1.5px solid var(--border-strong);object-fit:cover;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${p(I.founded)} · ${p(I.locationLabel)}</span>
            <h3 class="sectionTitle">${p(_(I.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${p(I.motto)}</p>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;color:var(--ink-secondary);font-size:0.93rem;line-height:1.72;">
          <p class="richText" style="margin:0;">Founded in 2024 in the cricket-loving village of Mahuawan in Gopalganj district, Bihar, Rehan Dominators Mahuawan (RDM) began with a clear vision: to turn raw grassroots cricket talent into a structured, fearless, and respected competitive side. What started on local grounds with lifelong friends quickly grew into one of the most organized and passionate village-to-district cricket units in the region.</p>
          <p class="richText" style="margin:0;">At the heart of RDM is our founding philosophy — One Team, One Dream, One Domination. Every match day is built on brotherhood, respect for the game, disciplined training, and total commitment in all three departments. Whether defending a modest total under pressure or chasing targets in front of local supporters, every player wears the RDM crest with pride and accountability.</p>
          <p class="richText" style="margin:0;">Guided on the field by Captain Rehan Alam (#45), Vice-Captain Saif Ali, and Wicketkeeper-Batsman Soaib Akhtar, our 17-member active roster blends explosive top-order stroke makers, dependable middle-order finishers, sharp all-rounders, and strike bowlers capable of turning any contest around. Together, the core squad has built an identity defined by teamwork and composure in crunch overs.</p>
          <p class="richText" style="margin:0;">RDM’s competitive pedigree is marked by landmark achievements in regional tournaments — highlighted by lifting the Mahuawan Premier League (MPL) Championship Trophy in 2024 and finishing as MPL Runner-Up in 2025. Each season adds new milestones, head-to-head rivalries, individual records, and unforgettable team memories celebrated across our community.</p>
          <p class="richText" style="margin:0;">Our official Website, installable Web App (PWA), and Android APK keep players, management, and fans connected through one live digital platform. From instant match fixtures, verified career statistics, Playing XI announcements, and downloadable player identity cards to real-time news and direct team channels, RDM Official brings every update directly to your pocket.</p>
        </div>
      </div>
    `;else{const i=Si(),a=Ot(),s=a.otaBuild?` · OTA #${a.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${p(a.latestVersion)}</span>
        <h3 class="sectionTitle" style="font-size:1.35rem;margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${Ve()?`You are running the native RDM Official Android App (v${p(a.currentVersion)}${p(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${a.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${p(a.latestVersion)} ready — ${p(a.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${Ve()?`Installed: v${p(a.currentVersion)} (Code ${Number(a.currentCode)||ne.versionCode})${p(s)}`:`Web Version: v${p(a.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${p(a.latestVersion)} (Code ${Number(a.latestCode)||ne.versionCode})</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          ${$e()?a.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${p(a.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${p(a.latestVersion)})</button>`}
          <button type="button" class="${$e()&&!a.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${i?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${De({title:t,showBack:!0,showPublicNav:!0})}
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
    ${De({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${p(ce())}" alt="RDM Crest" referrerPolicy="no-referrer">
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
  `}function ho(){const e=m.players.length?m.players:[],t=e.find(s=>s.id===g.playerAuthSelectedId)||e[0]||null,n=(t==null?void 0:t.id)||g.playerAuthSelectedId||"RDM001",r=Pt(t==null?void 0:t.image),i=ve[n]||n,a=g.playerAuthTab!=="firebase";return`
    ${De({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${p(r.src)}" alt="${p((t==null?void 0:t.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${p(i)} · ${p(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${t?p(_(t.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${t?p(_(t.role)):"Sign in to manage your RDM player profile"}</p>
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
                ${e.map(s=>{const o=ve[s.id]||s.id;return`<option value="${p(s.id)}" ${s.id===n?"selected":""}>${p(_(s.name))} · ${p(s.id)} (${p(o)})</option>`}).join("")}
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
  `}function Op(){var c,u;const e=g.portalPlayerId||ze();if(!e||!_t(e)&&!ee())return ho();const t=m.players.find(d=>d.id===e);if(!t)return`
      ${De({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=Pt(t.image),r=m.stats.find(d=>d.playerId===t.id),i=((c=m.availability.find(d=>d.playerId===t.id))==null?void 0:c.status)||"NOT SET",a=ve[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).map((d,h)=>typeof d=="string"?{name:`Social ${h+1}`,url:d}:{name:(d==null?void 0:d.name)||`Social ${h+1}`,url:(d==null?void 0:d.url)||""}).filter(d=>ue(d.url)),o=Rr(t.id)||Ye(),l=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${De({title:`${_(t.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">
      <div class="infoBanner">
        <span>${o?`Cloud Sync Active (${p(((u=m.user)==null?void 0:u.email)||"Verified")}) — Edits update Website &amp; Android App live.`:`Player Session Unlocked (${p(a)}) — Edits sync live to Website &amp; Android App.`}</span>
        ${o?"":'<div class="rowActions"><button type="button" class="btnSecondary btnSm" id="btnPlayerPortalVerify">Connect Sync</button></div>'}
      </div>

      <section class="fullProfileHero">
        <img class="fullProfileAvatar ${n.cls}" src="${p(n.src)}" alt="${p(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
        <div>
          <span class="metaCode">${p(a)} · ${p(t.id)}${t.jersey?" · #"+p(t.jersey):""}</span>
          <h1 class="fullProfileName">${p(_(t.name))}</h1>
          <div class="fullProfileRole">${p(_(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${p(_(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${p(_(t.nick))}</p>`:""}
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${p(_(i))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${t.jersey?"#"+p(t.jersey):"Not set"} · <strong>Nickname:</strong> ${t.nick?p(_(t.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${t.bio?p(_(t.bio)):"No bio added yet."}</p>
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
              <strong style="display:block;font-size:0.88rem;">${p(_(d.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${p(d.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${p(ue(d.url))}">Open</button>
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
  `}function Bp(){if(!ee())return po();let e="";return g.adminTab==="overview"?e=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${m.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${m.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${m.news.length+m.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${m.gallery.length}</strong><span>Gallery Photos</span></div>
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
            <span class="sectionKicker">APK Admin v${p(Mn())} · ${Ye()?"Firebase Cloud Sync Live":"Local Admin Unlocked"}</span>
            <h3 class="sectionTitle" style="font-size:1.22rem;">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">${Ye()?"Every change published here saves to Firebase and updates Website, PWA, and all installed Android APKs in real time.":"APK Admin unlocked with password. Connect Firebase Cloud Sync once if live cloud rules require signed-in Firebase Admin Auth."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${Ye()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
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
          ${m.players.map(t=>{var r;const n=((r=m.availability.find(i=>i.playerId===t.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${p(_(t.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${p(t.id)} · ${p(_(n))}</span>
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
          <h3 class="sectionTitle" style="font-size:1.25rem;">Matches (${m.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${m.matches.length?m.matches.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${p(_(t.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${p(_(t.matchStatus||t.status||"Match"))} · ${p(t.date||"Date TBA")}${t.ourScore||t.oppScore?` · ${p(t.ourScore||"0/0")} vs ${p(t.oppScore||"0/0")}`:""}</span>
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
          <h3 class="sectionTitle" style="font-size:1.25rem;">Playing XI (${m.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${m.lineups.length?m.lineups.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${p(_(t.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${p(_(t.match||""))}</span>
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
          <h3 class="sectionTitle" style="font-size:1.25rem;">Tournaments &amp; Records (${m.tournaments.length+m.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...m.tournaments.map(t=>({_col:"Tournaments",_docId:t._docId,title:t.name||"Tournament",sub:[t.season,t.status,t.position].filter(Boolean).join(" · ")})),...m.records.map(t=>({_col:"TeamRecords",_docId:t._docId,title:t.title||"Record",sub:[t.value,t.player,t.season].filter(Boolean).join(" · ")}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${p(_(t.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${p(t._col)}${t.sub?" · "+p(_(t.sub)):""}</span>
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
        ${[...m.news.map(t=>({...t,_col:"News"})),...m.updates.map(t=>({...t,_col:"Updates"}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${t.pinned?"[Pinned] ":""}${p(_(t.title||"Item"))}</strong>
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
          <h3 class="sectionTitle" style="font-size:1.25rem;">Team Honours (${m.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${m.honours.length?m.honours.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${p(t.image||ce())}" alt="${p(t.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'" style="width:44px;height:44px;border-radius:10px;object-fit:contain;background:var(--bg-subtle);border:1px solid var(--border-hairline);padding:3px;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${p(t.year||"")} · ${p(_(t.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${p(_(t.sub||""))}</span>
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
          <h3 class="sectionTitle" style="font-size:1.25rem;">Gallery Photos (${m.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${m.gallery.length?m.gallery.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${p(t.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${p(_(t.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${p(_(t.album||"MEMORIES"))}</span>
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
        ${m.socials.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${p(_(t.displayName||t.name))}</strong>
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
            <p class="sectionSub">Latest APK: v${p(Mn())} (Code ${p(String(m.appVersionCode||ne.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${De({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      ${Ye()?"":`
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
  `}function Up(){let e="";return g.publicTab==="home"?e=Cp():g.publicTab==="squad"?e=Rp():g.publicTab==="matches"?e=Tp():g.publicTab==="gallery"?e=Lp():e=Np(),`
    ${De({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${e}</div>
    ${Cn()}
    ${Ap()}
  `}function B(){const e=document.getElementById("appViewport");if(!e)return;let t="";if(g.screen==="playerDetail"?t=Dp():g.screen==="subpage"?t=Ip():g.screen==="playerPortal"?t=Op():g.screen==="playerAuth"?t=ho():g.screen==="portalAuth"?t=po():g.screen==="admin"?t=Bp():t=Up(),e.innerHTML=t+xp(),Fp(),g.screen==="public"&&g.publicTab==="matches"&&g.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&mp(n,Xs(m.matches))}}function Fp(){var o,l,c,u,d,h,f,b,w,v,y,S,$,P,A,C,T,M,q,V,F,R,U,W,x,N,E,H,j,K;const e=k=>document.getElementById(k);(o=e("btnStepBack"))==null||o.addEventListener("click",()=>{to()||te({screen:"public",publicTab:"home"})}),(l=e("btnOpenDrawer"))==null||l.addEventListener("click",()=>{Fe(!0)});const t=e("drawerOverlay"),n=e("drawerPanel");if(t==null||t.addEventListener("click",k=>{k.target.id==="drawerOverlay"&&Fe(!1)}),t&&n){let k=0,D=0,O=!1;n.addEventListener("touchstart",Y=>{!g.drawerOpen||Y.touches.length!==1||(k=Y.touches[0].clientX,D=0,O=!0,t.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",Y=>{if(!O||Y.touches.length!==1)return;const J=Y.touches[0].clientX-k;D=Math.min(0,J),n.style.transform=`translateX(${D}px)`},{passive:!0});const z=()=>{O&&(O=!1,t.classList.remove("dragging"),n.style.transform="",D<=-68&&Fe(!1))};n.addEventListener("touchend",z,{passive:!0}),n.addEventListener("touchcancel",z,{passive:!0})}(c=e("btnPickTheme"))==null||c.addEventListener("click",()=>{Hn({currentTheme:g.theme,onSelectTheme:Et})}),document.querySelectorAll("[data-pick-theme]").forEach(k=>{k.addEventListener("click",()=>{Hn({currentTheme:g.theme,onSelectTheme:Et})})}),(u=e("btnDrawerTheme"))==null||u.addEventListener("click",()=>{Fe(!1),Hn({currentTheme:g.theme,onSelectTheme:Et})}),document.querySelectorAll("[data-quick-theme]").forEach(k=>{k.addEventListener("click",()=>Et(k.dataset.quickTheme))}),(d=e("btnBrandHome"))==null||d.addEventListener("click",()=>{te({screen:"public",publicTab:"home"})}),(h=e("btnPortalPublicView"))==null||h.addEventListener("click",()=>{te({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(k=>{k.addEventListener("click",()=>{te({screen:"public",publicTab:"home"})})});const r=(k=null)=>{var O;Fe(!1);const D=ze();if(k&&(_t(k)||ee())){g.portalMode="player",g.portalPlayerId=k,te({screen:"playerPortal"});return}if(!k&&D){g.portalMode="player",g.portalPlayerId=D,te({screen:"playerPortal"});return}g.playerLoginError="",g.playerAuthSelectedId=k||g.playerAuthSelectedId||((O=m.players[0])==null?void 0:O.id)||"RDM001",te({screen:"playerAuth",playerAuthSelectedId:g.playerAuthSelectedId})};(f=e("btnOpenPlayerPortal"))==null||f.addEventListener("click",()=>r()),(b=e("btnFooterPlayerPortal"))==null||b.addEventListener("click",()=>r()),(w=e("btnMorePlayerPortal"))==null||w.addEventListener("click",()=>r()),(v=e("btnDetailPlayerPortal"))==null||v.addEventListener("click",()=>{var D;const k=((D=e("btnDetailPlayerPortal"))==null?void 0:D.dataset.detailLoginPlayer)||g.detailPlayerId;r(k)});const i=()=>{Fe(!1),te({screen:ee()?"admin":"portalAuth",adminTab:"overview"})};(y=e("btnOpenAdminPortal"))==null||y.addEventListener("click",i),(S=e("btnFooterAdminPortal"))==null||S.addEventListener("click",i),($=e("btnMoreAdminPortal"))==null||$.addEventListener("click",i),(P=e("btnDownloadLatestApk"))==null||P.addEventListener("click",()=>{const k=Ot();if($e()){bo(k);return}Pi(k.apkUrl||An()),L(`Downloading RDM Official APK v${k.latestVersion}...`)}),(A=e("btnCheckAppUpdate"))==null||A.addEventListener("click",async()=>{var D;L("Checking for latest update...");const k=await rr();if(B(),(D=k==null?void 0:k.otaResult)!=null&&D.updated){L(`App updated silently to OTA v${k.otaResult.otaVersion||""}`);return}await cn(!0)}),(C=e("btnRefreshClub"))==null||C.addEventListener("click",async()=>{L("Syncing team data..."),await he(),B(),L("Team data synced")}),(T=e("btnRetrySync"))==null||T.addEventListener("click",async()=>{await he(),B()}),(M=e("btnInstallWebApp"))==null||M.addEventListener("click",async()=>{await No()&&(B(),L("App installed"))});const a=()=>{bt({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await Ci(),g.drawerOpen=!1,g.portalMode="public",g.portalPlayerId=null,g.screen==="playerPortal"?te({screen:"playerAuth"},{replace:!0}):B(),L("Player profile locked")}})};(q=e("btnPlayerLogout"))==null||q.addEventListener("click",a),(V=e("btnMorePlayerLogout"))==null||V.addEventListener("click",a),(F=e("btnLogout"))==null||F.addEventListener("click",()=>{bt({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const k=g.portalMode==="admin";await Ri(),g.drawerOpen=!1,g.portalMode="public",g.portalPlayerId=null,k?te({screen:"portalAuth"},{replace:!0}):g.screen==="admin"?te({screen:"public",publicTab:"home"},{replace:!0}):B(),L("Signed out")}})}),(R=e("btnTogglePw"))==null||R.addEventListener("click",()=>{const k=e("loginPassword"),D=e("btnTogglePw");if(!k||!D)return;const O=k.type==="password";k.type=O?"text":"password",D.textContent=O?"Hide":"Show"}),(U=e("rdmPortalAuthForm"))==null||U.addEventListener("submit",async k=>{var O;k.preventDefault();const D=((O=e("loginPassword"))==null?void 0:O.value)||"";g.loginBusy=!0,g.loginError="",B();try{const z=await tl(D);g.loginBusy=!1,L(z.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),te({screen:"admin",adminTab:"overview"},{replace:!0})}catch(z){g.loginBusy=!1;const Y=String((z==null?void 0:z.code)||(z==null?void 0:z.message)||"");Y==="INVALID_ADMIN_PASSWORD"||Y==="PASSWORD_REQUIRED"?g.loginError="Incorrect Admin password. Please enter the correct password.":g.loginError="Unable to unlock Admin Panel. Please try again.",B()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(k=>{k.addEventListener("click",()=>{g.playerAuthTab=k.dataset.playerAuthTab==="firebase"?"firebase":"password",g.playerLoginError="",B()})}),(W=e("playerLoginSelect"))==null||W.addEventListener("change",k=>{const D=String(k.target.value||"RDM001").toUpperCase();g.playerAuthSelectedId=D,g.playerLoginError="";const O=m.players.find(z=>z.id===D);if(O){const z=Pt(O.image),Y=e("playerLoginAvatar");Y&&(Y.src=z.src,Y.className=z.cls,Y.alt=O.name);const J=e("playerLoginMeta");J&&(J.textContent=`${ve[O.id]||O.id} · ${O.id}`);const Q=e("playerLoginTitle");Q&&(Q.textContent=_(O.name));const ie=e("playerLoginRole");ie&&(ie.textContent=_(O.role))}}),(x=e("btnTogglePlayerPw"))==null||x.addEventListener("click",()=>{const k=e("playerLoginPassword"),D=e("btnTogglePlayerPw");if(!k||!D)return;const O=k.type==="password";k.type=O?"text":"password",D.textContent=O?"Hide":"Show"}),(N=e("btnTogglePlayerFbPw"))==null||N.addEventListener("click",()=>{const k=e("playerFbPassword"),D=e("btnTogglePlayerFbPw");if(!k||!D)return;const O=k.type==="password";k.type=O?"text":"password",D.textContent=O?"Hide":"Show"}),(E=e("btnPlayerForgotPw"))==null||E.addEventListener("click",()=>{var D,O;const k=((O=(D=e("playerFbEmail"))==null?void 0:D.value)==null?void 0:O.trim())||"";yt({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:k,required:!0}],submitLabel:"Send Reset Link",onSubmit:async z=>{await il(z.email),L("Password reset email sent")}})}),(H=e("rdmPlayerPasswordForm"))==null||H.addEventListener("submit",async k=>{var z,Y;k.preventDefault();const D=((z=e("playerLoginSelect"))==null?void 0:z.value)||g.playerAuthSelectedId||"RDM001",O=((Y=e("playerLoginPassword"))==null?void 0:Y.value)||"";g.playerAuthSelectedId=D,g.playerLoginBusy=!0,g.playerLoginError="",B();try{const J=await nl(D,O);g.playerLoginBusy=!1,g.portalMode="player",g.portalPlayerId=J.playerId;const Q=m.players.find(ie=>ie.id===J.playerId);L(`${_((Q==null?void 0:Q.name)||J.playerId)} profile unlocked`),te({screen:"playerPortal"},{replace:!0})}catch(J){g.playerLoginBusy=!1;const Q=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(Q==="INVALID_PLAYER_PASSWORD"||Q==="PASSWORD_REQUIRED"){const ie=m.players.find(re=>re.id===D);g.playerLoginError=`Incorrect password for ${_((ie==null?void 0:ie.name)||D)}. Please try again.`}else g.playerLoginError="Unable to unlock player profile. Please try again.";B()}}),(j=e("rdmPlayerFirebaseForm"))==null||j.addEventListener("submit",async k=>{var z,Y,J;k.preventDefault();const D=((Y=(z=e("playerFbEmail"))==null?void 0:z.value)==null?void 0:Y.trim())||"",O=((J=e("playerFbPassword"))==null?void 0:J.value)||"";g.playerLoginBusy=!0,g.playerLoginError="",B();try{const Q=await rl(D,O);g.playerLoginBusy=!1,g.portalMode="player",g.portalPlayerId=Q.playerId;const ie=m.players.find(re=>re.id===Q.playerId);L(`Signed in as ${_((ie==null?void 0:ie.name)||Q.playerId)}`),te({screen:"playerPortal"},{replace:!0})}catch(Q){g.playerLoginBusy=!1;const ie=String((Q==null?void 0:Q.message)||(Q==null?void 0:Q.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(ie)?g.playerLoginError="Invalid email or password. Please check your credentials.":g.playerLoginError=ie||"Unable to sign in with Firebase account.",B()}}),Hp(),document.querySelectorAll("[data-public-tab]").forEach(k=>{k.addEventListener("click",()=>{te({screen:"public",publicTab:k.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(k=>{k.addEventListener("click",()=>{te({screen:"subpage",morePage:k.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(k=>{k.addEventListener("click",()=>{k.dataset.openPlayer&&te({screen:"playerDetail",detailPlayerId:k.dataset.openPlayer})}),k.tagName!=="BUTTON"&&k.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&k.dataset.openPlayer&&(D.preventDefault(),te({screen:"playerDetail",detailPlayerId:k.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(k=>{k.addEventListener("click",()=>{Wp(k.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(k=>{k.addEventListener("click",()=>{fo(k.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(k=>{k.addEventListener("click",()=>{Sa(k.dataset.openLiveScorer||"")})}),(K=e("btnDownloadDetailCard"))==null||K.addEventListener("click",async()=>{const k=m.players.find(D=>D.id===g.detailPlayerId);if(k)try{await Di({player:k,brandLogo:ce()})}catch{L("Unable to export profile card")}});const s=e("squadSearchInput");s&&s.addEventListener("input",k=>{const D=k.target.selectionStart;g.squadQuery=k.target.value,B();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(D,D)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(k=>{k.addEventListener("click",()=>{g.squadFilter=k.dataset.squadFilter,B()})}),document.querySelectorAll("[data-matches-sub]").forEach(k=>{k.addEventListener("click",()=>{g.matchesSubTab=k.dataset.matchesSub,B()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(k=>{k.addEventListener("click",()=>{g.matchesStatusFilter=k.dataset.matchesStatusFilter||"ALL",B()})}),document.querySelectorAll("[data-gallery-album]").forEach(k=>{k.addEventListener("click",()=>{g.galleryAlbum=k.dataset.galleryAlbum,B()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(k=>{k.addEventListener("click",()=>{const O=m.gallery.filter(z=>{const Y=String(z.album||"MEMORIES").toUpperCase();return g.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(Y):Y===g.galleryAlbum})[Number(k.dataset.zoomGallery)];O!=null&&O.image&&ir(O.image,_(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(k=>{k.addEventListener("click",()=>ir(k.dataset.zoomSrc,k.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(k=>{k.addEventListener("click",()=>$i(k.dataset.extUrl))}),qp()}function Ue(e){yt({title:`Connect Sync · ${_(e.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async t=>{const n=await Dr(t.email,t.password);if(n.role!=="admin"&&n.playerId!==e.id)throw await Ci(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${e.id}`);B(),L("Cloud sync connected")}})}function Hp(){var a,s,o,l,c,u,d,h;const e=g.portalPlayerId||ze();if(g.screen!=="playerPortal"||!e||!_t(e)&&!ee())return;const t=m.players.find(f=>f.id===e);if(!t)return;const n=f=>document.getElementById(f),r=()=>Ir(t.id)?!0:(Ue(t),!1);(a=n("btnPlayerPortalVerify"))==null||a.addEventListener("click",()=>Ue(t)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{try{await Di({player:t,brandLogo:ce()})}catch{L("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&ml({onSaveDataUrl:async f=>{try{await xt(t.id,{image:f}),B(),L("Profile photo updated live")}catch(b){if(ft(b)){Ue(t);return}throw b}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;bt({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await xt(t.id,{image:""}),B(),L("Photo reset to RDM logo")},onPermissionDenied:()=>Ue(t)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let f=null;yt({title:`Edit ${_(t.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:t.jersey||""},{name:"nick",label:"Nickname",value:t.nick||""},{name:"bio",label:"Bio",type:"textarea",value:t.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async b=>{f={jersey:b.jersey,nick:b.nick,bio:b.bio},await xt(t.id,f),B(),L("Profile updated live")},onPermissionDenied:()=>Ue(t)})});const i=async f=>{if(r())try{await Ei(t.id,f),B(),L(`Availability: ${f}`)}catch(b){if(ft(b)){Ue(t);return}L((b==null?void 0:b.message)||"Failed to save availability")}};(u=n("btnPortalAvailYes"))==null||u.addEventListener("click",()=>i("AVAILABLE")),(d=n("btnPortalAvailNo"))==null||d.addEventListener("click",()=>i("UNAVAILABLE")),(h=n("btnPortalAddSocial"))==null||h.addEventListener("click",()=>{if(!r())return;const f=Array.isArray(t.socials)?t.socials:[];if(f.length>=3)return L("Maximum 3 social links allowed");yt({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async b=>{const w=ue(b.url);if(!w)throw new Error("Valid https:// link required");const v=[...f,{name:b.name,url:w}].slice(0,3);await xt(t.id,{socials:v}),B(),L("Social link added live")},onPermissionDenied:()=>Ue(t)})}),document.querySelectorAll("[data-portal-ext]").forEach(f=>{f.addEventListener("click",()=>$i(f.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(f=>{f.addEventListener("click",()=>{if(!r())return;const b=Number(f.dataset.portalDelSocial),w=Array.isArray(t.socials)?[...t.socials]:[];w.splice(b,1),bt({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await xt(t.id,{socials:w}),B(),L("Social link removed")},onPermissionDenied:()=>Ue(t)})})})}function qp(){var e,t;ee()&&(document.querySelectorAll("[data-admin-tab]").forEach(n=>{n.addEventListener("click",()=>{te({screen:"admin",adminTab:n.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(n=>{n.addEventListener("click",()=>Vp(n.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(n=>{n.addEventListener("click",()=>{const r=m.players.find(i=>i.id===n.dataset.adminEditPlayer);r&&ae({title:`Edit ${_(r.name)}`,fields:[{name:"name",label:"Player Name",value:r.name,required:!0},{name:"role",label:"Role",value:r.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:r.detail,rows:3},{name:"jersey",label:"Jersey Number",value:r.jersey||""},{name:"nick",label:"Nickname",value:r.nick||""},{name:"bio",label:"Bio",type:"textarea",value:r.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async i=>{const a={...i};i.photo&&(a.image=await Je(i.photo,700,.74)),await ol(r.id,a),B(),L("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminRemovePlayer,i=m.players.find(s=>s.id===r),a=async()=>{await pl(r),B(),L("Player removed")};bt({title:"Remove Player",message:`Remove ${_((i==null?void 0:i.name)||r)} (${r}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>He(a)})})}),(e=document.getElementById("btnAdminConnectFirebase"))==null||e.addEventListener("click",()=>{He()}),(t=document.getElementById("btnAdminConnectFirebaseBanner"))==null||t.addEventListener("click",()=>{He()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminEditStats,i=m.players.find(s=>s.id===r),a=m.stats.find(s=>s.playerId===r)||{};ae({title:`Stats · ${_((i==null?void 0:i.name)||r)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async s=>{const o=l=>Number(l||0)||0;await se("PlayerStats",r,{playerId:r,matches:o(s.matches),runs:o(s.runs),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),B(),L("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(n=>{n.addEventListener("click",()=>{var a;const r=n.dataset.adminAvail,i=((a=m.availability.find(s=>s.playerId===r))==null?void 0:a.status)||"AVAILABLE";ae({title:`Availability · ${r}`,fields:[{name:"status",label:"Status",type:"select",value:i,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await Ei(r,s.status),B(),L("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(n=>{n.addEventListener("click",()=>{const r=m.matches.find(i=>i._docId===n.dataset.adminEditMatch);r&&mo(r)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(n=>{n.addEventListener("click",()=>{const r=m.lineups.find(i=>i._docId===n.dataset.adminEditLineup);r&&ae({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:r.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:r.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(r.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(r.subs||[]).join(",")}],onSubmit:async i=>{const a=l=>[...new Set(String(l||"").split(",").map(c=>c.trim().toUpperCase()).filter(c=>/^RDM\d{3}$/.test(c)))],s=a(i.players).slice(0,11),o=a(i.subs).filter(l=>!s.includes(l));if(s.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await se("PlayingXI",r._docId,{title:i.title,match:i.match,players:s,subs:o,createdMs:r.createdMs||Date.now()}),B(),L("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditItem||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(a==="Tournaments"){const o=m.tournaments.find(l=>l._docId===s);if(!o)return;ae({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async l=>{await se("Tournaments",o._docId,{name:String(l.name||"").trim(),season:String(l.season||"").trim(),status:String(l.status||"UPCOMING").trim(),position:String(l.position||"").trim(),venueName:String(l.venueName||"").trim(),venue:String(l.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),B(),L("Tournament updated")}})}else if(a==="TeamRecords"){const o=m.records.find(l=>l._docId===s);if(!o)return;ae({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async l=>{await se("TeamRecords",o._docId,{title:String(l.title||"").trim(),value:String(l.value||"").trim(),player:String(l.player||"").trim(),season:String(l.season||"").trim(),createdMs:o.createdMs||Date.now()}),B(),L("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditPost||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(a==="News"){const o=m.news.find(l=>l._docId===s);if(!o)return;ae({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await se("News",o._docId,{title:l.title,text:l.text,pinned:!!l.pinned,createdMs:o.createdMs||Date.now()}),B(),L("News updated")}})}else if(a==="Updates"){const o=m.updates.find(l=>l._docId===s);if(!o)return;ae({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await se("Updates",o._docId,{category:l.category,title:l.title,text:l.text,url:l.url,pinned:!!l.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),B(),L("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(n=>{n.addEventListener("click",()=>{const r=m.honours.find(i=>i._docId===n.dataset.adminEditHonour);r&&ae({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:r.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:r.title||"",required:!0},{name:"sub",label:"Tournament Name",value:r.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async i=>{const a=i.photo?await Je(i.photo,900,.78):r.image||I.logoPath;await se("Honours",r._docId,{year:String(i.year||"").trim(),title:String(i.title||"").trim(),sub:String(i.sub||"").trim(),image:a,order:r.order||99}),B(),L("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(n=>{n.addEventListener("click",()=>{const r=m.gallery.find(i=>i._docId===n.dataset.adminEditGallery);r&&ae({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:r.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(r.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async i=>{const a=i.photo?await Je(i.photo,960,.72):r.image;await se("Gallery",r._docId,{image:a,caption:i.caption,album:i.album,createdMs:r.createdMs||Date.now()}),B(),L("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(n=>{n.addEventListener("click",()=>{const r=m.socials.find(i=>i._docId===n.dataset.adminEditSocial);r&&ae({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:r.name||"",required:!0},{name:"displayName",label:"Display Title",value:r.displayName||r.name||""},{name:"url",label:"URL",value:r.url||"",placeholder:"https://..."}],onSubmit:async i=>{await se("Socials",r._docId,{name:i.name.toUpperCase(),displayName:i.displayName||i.name,url:i.url,icon:r.icon||"↗",order:r.order||9}),B(),L("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(n=>{n.addEventListener("click",async()=>{const r=String(n.dataset.adminPin||"").split(":"),i=r[0]||"",a=r[1]||"",s=r[2]||"0";if(!i||!a)return;const o=async()=>{await hl(i,a,s==="1"),B(),L(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(l){if(ft(l)){He(o);return}L((l==null?void 0:l.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminDel||""),i=r.indexOf(":"),a=i>0?r.slice(0,i):"",s=i>0?r.slice(i+1):"";if(!a||!s){L("Invalid record identifier");return}const o=async()=>{await ul(a,s),B(),L("Deleted")};bt({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>He(o)})})}))}function He(e){yt({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async t=>{await al(t.email,t.password),typeof e=="function"?await e():(B(),L("Firebase Cloud Sync connected"))}})}function ae(e){let t=null;yt({...e,onSubmit:async n=>(t=n,await e.onSubmit(n)),onPermissionDenied:()=>He(async()=>{t&&typeof e.onSubmit=="function"&&await e.onSubmit(t)})})}function mo(e=null){ae({title:e?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(e==null?void 0:e.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(e==null?void 0:e.matchStatus)||(e==null?void 0:e.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(e==null?void 0:e.date)||""},{name:"time",label:"Time",type:"time",value:(e==null?void 0:e.time)||""},{name:"venueName",label:"Venue / Ground",value:(e==null?void 0:e.venueName)||(e==null?void 0:e.venue)||""},{name:"ourScore",label:"RDM Score",value:(e==null?void 0:e.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(e==null?void 0:e.oppScore)||""},{name:"result",label:"Result (if completed)",value:(e==null?void 0:e.result)||""},{name:"potm",label:"Player of the Match",value:(e==null?void 0:e.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(e==null?void 0:e.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async t=>{await se("Matches",(e==null?void 0:e._docId)||null,{...t,venue:t.venueName,status:t.matchStatus==="COMPLETED"?"RESULT":t.matchStatus,createdMs:(e==null?void 0:e.createdMs)||Date.now()}),B(),L("Match saved")}})}function Vp(e){if(e==="liveScorer")return Sa("");if(e==="addMatch")return mo(null);if(e==="addNews")return ae({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async t=>{await se("News",null,{title:t.title,text:t.text,pinned:!!t.pinned,createdMs:Date.now()}),B(),L("News added")}});if(e==="addUpdate")return ae({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async t=>{await se("Updates",null,{category:t.category,title:t.title,text:t.text,url:t.url,pinned:!!t.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),B(),L("Update saved")}});if(e==="addGallery")return ae({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async t=>{if(!t.photo)throw new Error("Image required");const n=await Je(t.photo,960,.72);await se("Gallery",null,{image:n,caption:t.caption,album:t.album,createdMs:Date.now()}),B(),L("Photo uploaded")}});if(e==="addPlayer"){const t=m.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...t)+1).padStart(3,"0")}`;return ae({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const i=r.photo?await Je(r.photo,700,.74):"";await se("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:i,order:m.players.length+1,active:!0}),B(),L("Player added")}})}if(e==="addLineup")return ae({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async t=>{const n=a=>[...new Set(String(a||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(t.players).slice(0,11),i=n(t.subs).filter(a=>!r.includes(a));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await se("PlayingXI",null,{title:t.title,match:t.match,players:r,subs:i,createdMs:Date.now()}),B(),L("Playing XI published")}});if(e==="addHonour")return ae({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.photo?await Je(t.photo,900,.78):I.logoPath;await se("Honours",null,{year:String(t.year||"").trim(),title:String(t.title||"").trim(),sub:String(t.sub||"").trim(),image:n,order:m.honours.length+1}),B(),L("Honour saved")}});if(e==="addTournament")return ae({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async t=>{await se("Tournaments",null,{name:String(t.name||"").trim(),season:String(t.season||"").trim(),status:String(t.status||"UPCOMING").trim(),position:String(t.position||"").trim(),venueName:String(t.venueName||"").trim(),venue:String(t.venueName||"").trim(),createdMs:Date.now()}),B(),L("Tournament added")}});if(e==="addRecord")return ae({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async t=>{await se("TeamRecords",null,{...t,createdMs:Date.now()}),B(),L("Record saved")}});if(e==="editAppConfig")return ae({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:Mn(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(m.appVersionCode||ne.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:m.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:An(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Pp()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!m.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.logoPhoto?await Je(t.logoPhoto,600,.8):"";await ll({appVersion:t.appVersion,appVersionCode:t.appVersionCode,updateNotes:t.updateNotes,forceUpdate:!!t.forceUpdate,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,logo:n}),B(),L("APK update settings synced to all devices")}});if(e==="addSocial")return ae({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async t=>{await se("Socials",null,{name:t.name.toUpperCase(),displayName:t.displayName||t.name,url:t.url,icon:"↗",order:m.socials.length+1}),B(),L("Social channel added")}})}function Wp(e=""){const n=fa(m.players,m.stats,m.matches,m.achievements).ranked;if(!n.length){L("No squad players available to compare");return}let r=e&&n.some(s=>s.p.id===e)?e:n[0].p.id,i=(n.find(s=>s.p.id!==r)||n[0]).p.id;const a=()=>{const s=n.find(f=>f.p.id===r)||n[0],o=n.find(f=>f.p.id===i)||n[Math.min(1,n.length-1)]||s,l=jt(s.p.image,ce()),c=jt(o.p.image,ce()),u=f=>n.map(b=>`
      <option value="${p(b.p.id)}" ${b.p.id===f?"selected":""}>${p(_(b.p.name))} (${p(ve[b.p.id]||b.p.id)})</option>
    `).join(""),h=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([f,b,w,v,y,S])=>{const $=Number(y!==void 0?y:b),P=Number(S!==void 0?S:w);let A=!1,C=!1;return v==="high"||v==="none"&&y!==void 0?$>P?A=!0:P>$&&(C=!0):v==="low"&&$>0&&P>0&&($<P?A=!0:P<$&&(C=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${p(String(b))}</div>
          <div class="compareMetricLabel">${p(f)}</div>
          <div class="compareVal num${C?" is-leader":""}">${p(String(w))}</div>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${p(l.src)}" alt="${p(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
            ${s.potmCount>0?Wt(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${p(_(s.p.name))}</strong>
            <span>${p(_(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${p(c.src)}" alt="${p(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${I.logoPath}'">
            ${o.potmCount>0?Wt(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${p(_(o.p.name))}</strong>
            <span>${p(_(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${h}</div>
    `};Or({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:a(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,u;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",d=>{r=d.target.value,o.innerHTML=a(),l()}),(u=o.querySelector("#cmpSelectB"))==null||u.addEventListener("change",d=>{i=d.target.value,o.innerHTML=a(),l()})};l()}})}const an=new Map;function yi(e){var n,r,i,a;const t=new Set;return m.players.forEach(s=>{s!=null&&s.name&&t.add(_(s.name))}),(((n=e==null?void 0:e.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((r=e==null?void 0:e.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((i=e==null?void 0:e.bw)==null?void 0:i.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((a=e==null?void 0:e.bw)==null?void 0:a.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),[...t].map(s=>`<option value="${p(s)}">`).join("")}function fo(e){const t=()=>m.matches.find(a=>a._docId===e),n=t();if(!n){L("Match not found");return}let r="strategy";const i=a=>{const o=_e(a)==="LIVE",l=_(a.opponent||"Opponent"),c=ga(a),u=c.rSide.x.wd+c.rSide.x.nb+c.rSide.x.b+c.rSide.x.lb,d=c.oSide.x.wd+c.oSide.x.nb+c.oSide.x.b+c.oSide.x.lb,h=fp(a.partnerships||""),f=(v,y,S,$)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${p(y)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${v.map(P=>{var T;const A=P.b>0?(P.r/P.b*100).toFixed(1):"0.0",C=o&&((T=c.live)==null?void 0:T.str)&&P.n.toLowerCase()===c.live.str.toLowerCase();return`<tr><td><strong>${p(P.n)}${C?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${p(P.out||"not out")}</div></td><td><strong>${P.r}</strong></td><td>${P.b}</td><td>${P.f4}</td><td>${P.f6}</td><td>${A}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${$} (Wd ${S.wd}, Nb ${S.nb}, B ${S.b}, Lb ${S.lb})</div>
        </div>
      `,b=(v,y)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${p(y)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${v.map(S=>{const $=S.b>0?(S.r/(S.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${p(S.n)}</strong></td><td>${Ae(S.b)}</td><td>${S.m}</td><td>${S.r}</td><td><strong>${S.w}</strong></td><td>${$}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let w="";if(r==="strategy")w=`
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
              <small>${c.bowlerRow?`${Ae(c.bowlerRow.b)}-${c.bowlerRow.m}-${c.bowlerRow.r}-${c.bowlerRow.w}`:"Bowling"}</small>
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
          ${a.result?`<div><strong>Result:</strong> ${p(_(`${a.result}${a.margin?" · "+a.margin:""}`))}</div>`:""}
          ${a.potm?`<div><strong>Player of the Match:</strong> ${p(_(a.potm))}</div>`:""}
        </div>
      `;else if(r==="scorecard"){const v=c.batters.R.length||c.batters.O.length||c.bowlers.R.length||c.bowlers.O.length,y=c.fow.R.length||c.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${c.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${p(c.fow.R.join(" · "))}</div>`:""}
          ${c.fow.O.length?`<div><strong>${p(l)}:</strong> ${p(c.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",S=v?"":`
        ${a.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.batting)}</pre></div>`:""}
        ${a.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.bowling)}</pre></div>`:""}
        ${h?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(h)}</pre></div>`:""}
        ${a.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${p(a.fow)}</pre></div>`:""}
      `;w=v?`${f(c.batters.R,"RDM",c.rSide.x,u)}${b(c.bowlers.O,l)}${f(c.batters.O,l,c.oSide.x,d)}${b(c.bowlers.R,"RDM")}${y}`:S||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else{const v=[...c.recentBalls].reverse();w=v.length?`<div class="stackList">${v.map(y=>`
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
      ${w}
      ${ee()?'<div class="liveActionBar" style="margin-top:12px;"><button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button></div>':""}
    `};Or({title:`RDM vs ${_(n.opponent||"Opponent")}`,subtitle:`${_e(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Strategy"}`,wide:!0,bodyHtml:i(n),onReady:(a,s)=>{const o=a.querySelector(".customSheetBody"),l=()=>{var d;o.querySelectorAll("[data-live-sc-tab]").forEach(h=>{h.addEventListener("click",()=>{r=h.dataset.liveScTab||"strategy";const f=t();f&&(o.innerHTML=i(f),l())})}),(d=o.querySelector("[data-sheet-open-scorer]"))==null||d.addEventListener("click",()=>{s(),Sa(e)})};l();const c=()=>{if(!a.isConnected){window.removeEventListener("rdm-matches-updated",c);return}const d=t();d&&(o.innerHTML=i(d),l())};window.addEventListener("rdm-matches-updated",c);const u=new MutationObserver(()=>{a.isConnected||(window.removeEventListener("rdm-matches-updated",c),u.disconnect())});u.observe(document.body,{childList:!0})}})}function Sa(e=""){if(!ee()){L("Unlock Admin Panel to use Live Scorer");return}let t=e||"",n=!1,r=!1,i=!1,a=!1;const s=()=>m.matches.find(d=>d._docId===t)||null,o=d=>Zs(d)||kr(d),l=(d,h)=>{if(!d||!h)return;const f=an.get(d)||[];f.push(JSON.stringify(h)),f.length>30&&f.shift(),an.set(d,f)},c=()=>{var b,w;const d=m.matches.filter(v=>_e(v)!=="CANCELLED"),h=(b=m.players[0])!=null&&b.name?_(m.players[0].name):"Rehan Akhtar",f=(w=m.players[2])!=null&&w.name?_(m.players[2].name):"Saif Ali";return`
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
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${p(f)}" required></label>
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
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${p(_(v.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${p(_(v.matchStatus||v.status||"Match"))} · ${p(v.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${p(v._docId)}">Score</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},u=d=>{const h=o(d),f=ga(d),b=_(d.opponent||"Opponent"),w=(an.get(t)||[]).length;return`
      <datalist id="rdmScorerPlayers">${yi(h)}</datalist>
      <div class="scorerPanelBox" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${h.inn} · ${h.bat==="RDM"?"RDM Batting":`${p(b)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${h.ov} Ov${h.tgt>0?` · Target ${h.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${p(f.ourDisplay)}</span>
          <span>${p(b)}: ${p(f.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${f.tone==="win"?"is-win":f.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${p(f.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${p(f.crrText)}${f.target>0?` · RRR ${p(f.rrrText)}`:""} · P'ship ${h.pt.r} (${h.pt.b}b)</div>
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
        <button type="button" class="scorerBtn is-extra" id="btnScrUndo" ${w?"":"disabled"}>↶ Undo (${w})</button>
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
    `};Or({title:"Live Match Scorer",subtitle:"Ball-by-ball scorer · Real-time sync to Website & APK",wide:!0,bodyHtml:t&&s()?u(s()):c(),onReady:(d,h)=>{const f=d.querySelector(".customSheetBody"),b=()=>{const S=t?s():null;f.innerHTML=S?u(S):c(),y()},w=async(S,$={})=>{if(a||!t)return;const P=s();if(P){a=!0;try{const A=bi(P,S,$);await La(t,A),B(),b(),$.complete&&L("Match completed & synced live!")}catch(A){ft(A)?He(()=>b()):L((A==null?void 0:A.message)||"Unable to sync ball")}finally{a=!1}}},v=S=>{var $,P,A;return{striker:((($=f.querySelector("#scrStriker"))==null?void 0:$.value)??S.str).trim(),nonStriker:(((P=f.querySelector("#scrNonStriker"))==null?void 0:P.value)??S.nstr).trim(),bowler:(((A=f.querySelector("#scrBowler"))==null?void 0:A.value)??S.bwl).trim()}},y=()=>{var P,A,C,T,M,q,V,F,R,U,W,x,N;const S=f.querySelector("#liveQuickStartForm");S&&S.addEventListener("submit",async E=>{if(E.preventDefault(),!a){a=!0;try{const H=new FormData(S),j=String(H.get("opponent")||"").trim(),K=Math.max(1,Math.min(50,Number(H.get("overs"))||20)),k=String(H.get("battingSide")||"RDM"),D=String(H.get("venueName")||"Mahuawan Ground").trim(),O=String(H.get("striker")||"").trim(),z=String(H.get("nonStriker")||"").trim(),Y=String(H.get("bowler")||"").trim(),J={opponent:j,overs:K,venueName:D,venue:D,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Q=kr(J,{battingSide:k,oversLimit:K,striker:O,nonStriker:z,bowler:Y}),ie={...J,...bi(J,Q)};t=await La(null,ie),B(),b(),L("Live match started!")}catch(H){ft(H)?He(()=>b()):L((H==null?void 0:H.message)||"Unable to start live match")}finally{a=!1}}}),f.querySelectorAll("[data-pick-live-match]").forEach(E=>{E.addEventListener("click",()=>{t=E.dataset.pickLiveMatch,b()})});const $=s();$&&((P=f.querySelector("#btnScrSwapStrike"))==null||P.addEventListener("click",async()=>{const E=o($),H=v(E),j=fi(E,H);l(t,j),await w(bp(j))}),(A=f.querySelector("#btnScrApplyCrease"))==null||A.addEventListener("click",async()=>{const E=o($),H=v(E);l(t,E),await w(fi(E,H)),L("Crease players updated")}),f.querySelectorAll("[data-score-runs]").forEach(E=>{E.addEventListener("click",async()=>{const H=Number(E.dataset.scoreRuns)||0,j=o($),K=v(j);l(t,j);const k=Xn(j,{runs:H,extraType:"NONE",...K});await w(k)})}),f.querySelectorAll("[data-score-extra]").forEach(E=>{E.addEventListener("click",async()=>{const H=E.dataset.scoreExtra,j=o($),K=v(j);l(t,j);const k=Xn(j,{runs:H==="B"||H==="LB"?1:0,extraType:H,...K});await w(k)})}),(C=f.querySelector("#btnScrUndo"))==null||C.addEventListener("click",async()=>{const H=(an.get(t)||[]).pop();H&&(await w(JSON.parse(H)),L("Last ball undone"))}),(T=f.querySelector("#btnScrToggleWicket"))==null||T.addEventListener("click",()=>{n=!n,r=!1,i=!1,b()}),(M=f.querySelector("#btnScrCancelWicket"))==null||M.addEventListener("click",()=>{n=!1,b()}),(q=f.querySelector("#btnScrConfirmWicket"))==null||q.addEventListener("click",async()=>{var D,O,z;const E=o($),H=v(E),j=((D=f.querySelector("#scrDismissal"))==null?void 0:D.value)||"b",K=((z=(O=f.querySelector("#scrNextBatter"))==null?void 0:O.value)==null?void 0:z.trim())||"";l(t,E),n=!1;const k=Xn(E,{runs:0,extraType:"NONE",isWicket:!0,dismissal:j,nextBatter:K,...H});await w(k)}),(V=f.querySelector("#btnScrSwitchInnings"))==null||V.addEventListener("click",()=>{r=!r,n=!1,i=!1,b()}),(F=f.querySelector("#btnScrCancelInnings"))==null||F.addEventListener("click",()=>{r=!1,b()}),(R=f.querySelector("#btnScrConfirmInnings"))==null||R.addEventListener("click",async()=>{var j,K,k,D,O,z;const E=o($);l(t,E),r=!1;const H=gp(E,{striker:((K=(j=f.querySelector("#scrInnStriker"))==null?void 0:j.value)==null?void 0:K.trim())||"",nonStriker:((D=(k=f.querySelector("#scrInnNonStriker"))==null?void 0:k.value)==null?void 0:D.trim())||"",bowler:((z=(O=f.querySelector("#scrInnBowler"))==null?void 0:O.value)==null?void 0:z.trim())||""});await w(H),L("2nd Innings started")}),(U=f.querySelector("#btnScrFinishToggle"))==null||U.addEventListener("click",()=>{i=!i,n=!1,r=!1,b()}),(W=f.querySelector("#btnScrCancelFinish"))==null||W.addEventListener("click",()=>{i=!1,b()}),(x=f.querySelector("#btnScrConfirmFinish"))==null||x.addEventListener("click",async()=>{var K,k,D;const E=o($),H=((K=f.querySelector("#scrFinishResult"))==null?void 0:K.value)||"",j=((D=(k=f.querySelector("#scrFinishPotm"))==null?void 0:k.value)==null?void 0:D.trim())||"";i=!1,await w(E,{complete:!0,result:H,potm:j}),h()}),(N=f.querySelector("#btnScrViewPublic"))==null||N.addEventListener("click",()=>{h(),fo(t)}))};y()}})}async function bo(e){const t=$e(),n=t?await Oo():!0;fl({currentVersion:e.currentVersion,currentCode:e.currentCode,latestVersion:e.latestVersion,latestCode:e.latestCode,notes:e.notes,forceUpdate:e.forceUpdate,isNative:t,needsInstallPermission:t&&!n,onOpenPermissionSettings:()=>Bo(),onSubscribeProgress:r=>Ho(r),onDownload:async()=>t?await Fo(e.apkUrl||An()):(Pi(e.apkUrl||An()),L(`Downloading RDM Official APK v${e.latestVersion}...`),{started:!0})})}async function cn(e=!1){const t=Ot();if(!t.hasUpdate)return e&&L(`You are on the latest version (v${t.currentVersion} · Code ${t.currentCode})`),!1;const n=await Ko({checkResult:t,forcePrompt:e,onPrompt:r=>bo(r)});return!!(n!=null&&n.prompted)}function jp(){if(to())return;const e=Date.now();if(e-g.lastBackPressAt<2e3){Io();return}g.lastBackPressAt=e,L("Press back again to exit RDM Official")}function zp(){const e=document.getElementById("rdmWelcomeSplash");if(!e)return;const t=()=>{!e||e.dataset.done==="1"||(e.dataset.done="1",e.classList.add("is-leaving"),setTimeout(()=>{try{e.remove()}catch{}},380))};e.addEventListener("click",t,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(t,n?60:1450)}async function Gp(){Et(g.theme),zp(),requestAnimationFrame(()=>Zt());try{const n=new URLSearchParams(window.location.search).get("key")||"";if(n.trim()){const r=await wo(n);(r==null?void 0:r.role)==="admin"?(g.portalMode="admin",g.screen="portalAuth"):(r==null?void 0:r.role)==="player"&&r.playerId&&(g.portalMode="player",g.portalPlayerId=r.playerId,g.screen="playerPortal")}}catch{}const e=eo();Z.length=0,Z.push(e);try{window.history.replaceState({rdmIdx:0},"",ht(e))}catch{}window.addEventListener("popstate",()=>{if(ar()){Li();try{window.history.pushState({rdmIdx:Z.length-1},"",ht(Z[Z.length-1]))}catch{}return}if(g.drawerOpen){Fe(!1);try{window.history.pushState({rdmIdx:Z.length-1},"",ht(Z[Z.length-1]))}catch{}return}Z.length>1&&(Z.pop(),wa(Z[Z.length-1]))}),await Do(jp),window.addEventListener("rdm-pwa-ready",()=>{(g.screen==="public"&&g.publicTab==="more"||g.screen==="subpage"&&g.morePage==="download")&&B()}),await he();let t=Date.now();rr().then(n=>{var r;(r=n==null?void 0:n.otaResult)!=null&&r.updated&&L(`Updated silently to v${n.otaResult.otaVersion||""}`),cn(!1)}).catch(()=>{}),qo(()=>{const n=Date.now();n-t<3e4||(t=n,rr().then(()=>{cn(!1)}).catch(()=>{}))}),el(()=>{const n=document.activeElement,r=n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT");!ar()&&!r&&(B(),cn(!1))}),sl(({role:n,playerId:r,verified:i})=>{if(i&&n==="player"&&r&&(g.portalPlayerId=r,g.screen==="playerAuth")){g.portalMode="player",te({screen:"playerPortal"},{replace:!0}),Zt();return}g.portalMode==="admin"?i&&n==="admin"?te({screen:"admin",adminTab:"overview"},{replace:!0}):te({screen:"portalAuth"},{replace:!0}):g.screen==="portalAuth"&&i&&n==="admin"?te({screen:"admin",adminTab:"overview"},{replace:!0}):g.screen==="admin"&&!(i&&n==="admin")?te({screen:"portalAuth"},{replace:!0}):g.screen==="playerPortal"&&!(_t(g.portalPlayerId||ze())||ee())?te({screen:"playerAuth"},{replace:!0}):B(),Zt()}),setTimeout(()=>Zt(),1200)}Gp();export{xr as W};
