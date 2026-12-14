(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const fe={versionName:"1.3.1",versionCode:6},Zi="https://rehandominatorsmahuawan.github.io/metadata.json",il="https://rehandominatorsmahuawan.github.io/version.json",sl="https://rehandominatorsmahuawan.github.io/ota/manifest.json",ol=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],ni={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function es(e=""){const t=String(e||"").trim();if(!t)return"";const n=t.toLowerCase();return Object.prototype.hasOwnProperty.call(ni,n)?ni[n]:t}function Ar(e="0.0.0",t="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(e),a=n(t),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const V={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:fe.versionName,metadataUrl:Zi,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Fe={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Mr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},it=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((e,t)=>{var n,r;return{id:e[0],name:e[1],role:e[2],detail:e[3],jersey:e[4],image:"",nick:((n=Mr[e[0]])==null?void 0:n.nick)||"",bio:((r=Mr[e[0]])==null?void 0:r.bio)||"",socials:[],order:t+1,_docId:e[0]}}),wn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Sn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function _(e=""){const t=String(e??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!t)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=t.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function h(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ae(e=""){const t=String(e||"").trim();return/^https?:\/\//i.test(t)?t:""}function Lt(e=""){const t=String(e||"").trim();return!!(!t||/^data:image\/svg\+xml/i.test(t)||/^data:image\//i.test(t)&&t.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(t))}function na(e,t=""){const n=String(e||"").trim();return Lt(n)?t&&!Lt(t)?t:V.logoPath:n}const ra=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],ts=new Map(ra.map(e=>[e.id,e]));function aa(e){return e==="copper"||e==="leather"||e==="turf"||e==="azure"||e==="alabaster"||e==="daylight"?"crimson":e==="carbon"||e==="night"?"floodlight":ts.has(e)?e:"crimson"}function ns(e){return ts.get(aa(e))||ra[0]}async function ll(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Ft;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Ft||(Ft={}));class mr extends Error{constructor(t,n,r){super(t),this.message=t,this.code=n,this.data=r}}const cl=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},dl=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>t!==null?t.name:cl(e),i=()=>a()!=="web",s=p=>{const f=c.get(p);return!!(f!=null&&f.platforms.has(a())||o(p))},o=p=>{var f;return(f=n.PluginHeaders)===null||f===void 0?void 0:f.find(u=>u.name===p)},l=p=>e.console.error(p),c=new Map,d=(p,f={})=>{const u=c.get(p);if(u)return console.warn(`Capacitor plugin "${p}" already registered. Cannot register plugins twice.`),u.proxy;const b=a(),$=o(p);let g;const v=async()=>(!g&&b in f?g=typeof f[b]=="function"?g=await f[b]():g=f[b]:t!==null&&!g&&"web"in f&&(g=typeof f.web=="function"?g=await f.web():g=f.web),g),x=(M,C)=>{var B,U;if($){const P=$==null?void 0:$.methods.find(O=>C===O.name);if(P)return P.rtype==="promise"?O=>n.nativePromise(p,C.toString(),O):(O,ee)=>n.nativeCallback(p,C.toString(),O,ee);if(M)return(B=M[C])===null||B===void 0?void 0:B.bind(M)}else{if(M)return(U=M[C])===null||U===void 0?void 0:U.bind(M);throw new mr(`"${p}" plugin is not implemented on ${b}`,Ft.Unimplemented)}},S=M=>{let C;const B=(...U)=>{const P=v().then(O=>{const ee=x(O,M);if(ee){const R=ee(...U);return C=R==null?void 0:R.remove,R}else throw new mr(`"${p}.${M}()" is not implemented on ${b}`,Ft.Unimplemented)});return M==="addListener"&&(P.remove=async()=>C()),P};return B.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(B,"name",{value:M,writable:!1,configurable:!1}),B},E=S("addListener"),A=S("removeListener"),T=(M,C)=>{const B=E({eventName:M},C).then(O=>O),U=async()=>{const O=await B;await A({eventName:M,callbackId:O})},P=new Promise(O=>B.then(()=>O({remove:U})));return P.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await U()},P},W=new Proxy({},{get(M,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return $?T:E;case"removeListener":return A;default:return S(C)}}});return r[p]=W,c.set(p,{name:p,proxy:W,platforms:new Set([...Object.keys(f),...$?[b]:[]])}),W};return n.convertFileSrc||(n.convertFileSrc=p=>p),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=mr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},ul=e=>e.Capacitor=dl(e),xe=ul(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ze=xe.registerPlugin;class ia{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(n);const i=this.windowListeners[t];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,r){const a=this.listeners[t];if(!a){if(r){let i=this.retainedEventArguments[t];i||(i=[]),i.push(n),this.retainedEventArguments[t]=i}return}a.forEach(i=>i(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(t="not implemented"){return new xe.Exception(t,Ft.Unimplemented)}unavailable(t="not available"){return new xe.Exception(t,Ft.Unavailable)}async removeListener(t,n){const r=this.listeners[t];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(r=>{this.notifyListeners(t,r)}))}}const ri=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ai=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class pl extends ia{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ai(a).trim(),i=ai(i).trim(),n[a]=i}),n}async setCookie(t){try{const n=ri(t.key),r=ri(t.value),a=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",i=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}Ze("CapacitorCookies",{web:()=>new pl});const hl=async e=>new Promise((t,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(e)}),fl=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=e[t[s]],a),{})},ml=(e,t=!0)=>e?Object.entries(e).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,bl=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=fl(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(e.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const i=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(e.data))i.append(o,e.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class yl extends ia{async request(t){const n=bl(t,t.webFetchExtra),r=ml(t.params,t.shouldEncodeUrlParams),a=r?`${t.url}?${r}`:t.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?t:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await hl(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const d={};return i.headers.forEach((p,f)=>{d[f]=p}),{data:l,headers:d,status:i.status,url:i.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}Ze("CapacitorHttp",{web:()=>new yl});var ii;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ii||(ii={}));var si;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(si||(si={}));class gl extends ia{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ze("SystemBars",{web:()=>new gl});const vl="modulepreload",wl=function(e,t){return new URL(e,t).href},oi={},sa=function(t,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(d=>{if(d=wl(d,r),d in oi)return;oi[d]=!0;const p=d.endsWith(".css"),f=p?'[rel="stylesheet"]':"";if(!!r)for(let $=o.length-1;$>=0;$--){const g=o[$];if(g.href===d&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${f}`))return;const b=document.createElement("link");if(b.rel=p?"stylesheet":vl,p||(b.as="script"),b.crossOrigin="",b.href=d,c&&b.setAttribute("nonce",c),document.head.appendChild(b),p)return new Promise(($,g)=>{b.addEventListener("load",$),b.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return t().catch(i)})},oa=Ze("App",{web:()=>sa(()=>import("./web-DCyCHdXH.js"),[],import.meta.url).then(e=>new e.AppWeb)});var Dn;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Dn||(Dn={}));var li;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(li||(li={}));const br=Ze("StatusBar"),Sl=Ze("SplashScreen",{web:()=>sa(()=>import("./web-DUPhtotO.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var ci;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(ci||(ci={}));var di;(function(e){e.Body="body",e.Ionic="ionic",e.Native="native",e.None="none"})(di||(di={}));const ui=Ze("Keyboard"),rs=Ze("Browser",{web:()=>sa(()=>import("./web-Ceg1hkiy.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),ke=xe.isNativePlatform()?Ze("RdmUpdater"):null;let pi=!1,Ct=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Ct=e,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function Be(){return xe.isNativePlatform()&&xe.getPlatform()==="android"}function ot(){return xe.isNativePlatform()}function as(){return!xe.isNativePlatform()&&!!Ct}async function $l(){if(!Ct)return!1;try{await Ct.prompt();const e=await Ct.userChoice;if((e==null?void 0:e.outcome)==="accepted")return Ct=null,!0}catch{}return!1}async function is(e="crimson"){const t=ns(e),n=t.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!xe.isNativePlatform())try{await br.setOverlaysWebView({overlay:!1}),await br.setBackgroundColor({color:n}),await br.setStyle({style:t.dark?Dn.Dark:Dn.Light})}catch{}}async function kl(e){const t=localStorage.getItem("rdm-app-theme")||"crimson";if(await is(t),xe.isNativePlatform()){try{ui.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),ui.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!pi&&typeof e=="function"){pi=!0;try{oa.addListener("backButton",({canGoBack:n})=>{e({canGoBack:n})})}catch{}}}}async function An(){if(xe.isNativePlatform())try{await Sl.hide({fadeOutDuration:220})}catch{}}async function xl(){if(xe.isNativePlatform())try{await oa.exitApp()}catch{}}async function ss(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(xe.isNativePlatform())try{return await rs.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function os(){if(!Be()||!ke)return null;try{return await ke.getVersionInfo()}catch{return null}}async function _l(){if(!Be()||!ke)return!1;try{const e=await ke.canInstallPackages();return!!(e!=null&&e.allowed)}catch{return!1}}async function Pl(){if(!Be()||!ke)return!1;try{const e=await ke.openInstallPermissionSettings();return!!(e!=null&&e.opened)}catch{return!1}}async function Al(e){if(!Be()||!ke)return{updated:!1};try{return await ke.checkAndApplyOta({manifestUrl:e})}catch(t){return{updated:!1,error:(t==null?void 0:t.message)||"OTA check failed"}}}async function Ml(e){const t=String(e).trim();if(!/^https:\/\//i.test(t))throw new Error("HTTPS APK download URL is required.");if(!Be()||!ke)throw new Error("Native APK updater is only available inside the Android app.");return await ke.downloadAndInstallApk({url:t})}function Rl(e){if(!Be()||!ke||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=ke.addListener("apkDownloadProgress",a=>{n||e(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}function El(e){if(!xe.isNativePlatform()||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=oa.addListener("appStateChange",({isActive:a})=>{a&&!n&&e()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}async function ls(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(Be()&&ke)return await ke.downloadAndInstallApk({url:t});if(xe.isNativePlatform())try{return await rs.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function Cl({dataUrl:e,blob:t=null,fileName:n="RDM-Player-Card.png"}){const r=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_");if(Be()&&ke){const o=await ke.saveImageToGallery({dataUrl:e,fileName:r});if(o!=null&&o.saved)return{ok:!0,method:o.shared?"share":"gallery",fileName:o.fileName||r}}let a=e,i=!1;t&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(a=URL.createObjectURL(t),i=!0);const s=document.createElement("a");return s.href=a,s.download=r,s.rel="noopener noreferrer",document.body.appendChild(s),s.click(),s.remove(),i&&setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},5e3),{ok:!0,method:"download",fileName:r}}const cn=Zi;function Rr(e,t){const n=String(e||"").trim();return/^https?:\/\//i.test(n)?n:t}function dn(e){const t=Number(e);return Number.isInteger(t)&&t>0?t:0}function Tl(e,t){const n=String(e||"").trim()||"0.0.0",r=dn(t);return`rdm-dismiss-update-${n}-${r}`}function Nl(e,t={}){var l,c;if(!e||typeof e!="object")return null;const n=e.versionCode??e.apkVersionCode??e.androidVersionCode??e.appVersionCode??((l=e.version)==null?void 0:l.versionCode),r=dn(n),a=e.versionName??e.apkVersionName??e.appVersion??((c=e.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(t.versionName||fe.versionName).trim(),o=dn(t.versionCode)||fe.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:Rr(e.apkDownloadUrl||e.downloadUrl||e.apkUrl,t.apkDownloadUrl||V.apkDownloadUrl),apkReleasesUrl:Rr(e.apkReleasesUrl||e.releasesUrl,t.apkReleasesUrl||V.apkReleasesUrl),notes:String(e.notes||e.updateNotes||"").trim(),forceUpdate:!!e.forceUpdate,source:"metadata.json"}}function Ll({metadataUrl:e=cn,isNative:t=ot(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=Rr(e,cn),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(t||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||t&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function cs({metadataUrl:e=cn,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=ot(),fallback:a=fe}={}){if(typeof t!="function")return null;const i=Ll({metadataUrl:e,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await t(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),p=Nl(d,a);if(p)return{...p,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function ds({installedVersionCode:e=fe.versionCode,installedVersionName:t=fe.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(e)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&t?Ar(t,r)<0:!1}async function Bl({metadataUrl:e=cn,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=os,installedFallback:a=fe,isNative:i=ot()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=dn(s==null?void 0:s.versionCode)||dn(a==null?void 0:a.versionCode)||fe.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||fe.versionName).trim(),c=await cs({metadataUrl:e,fetchImpl:t,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl}});return c?{ok:!0,hasUpdate:ds({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||cn}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:V.apkDownloadUrl,releasesUrl:V.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Dl(e,t=typeof sessionStorage<"u"?sessionStorage:null){if(!e||!t)return!1;try{const n=Tl(e.latestVersion||e.latestVersionName,e.latestCode||e.latestVersionCode),r=`rdm-dismiss-update-${e.latestVersion||e.latestVersionName}`;return t.getItem(n)==="1"||t.getItem(r)==="1"}catch{return!1}}async function Il({checkResult:e=null,forcePrompt:t=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=e||await Bl(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!t&&!i.forceUpdate&&Dl(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const Ol="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Er="rdm_apk_admin_unlocked_v1",Cr="rdm_apk_player_unlocked_v1",us={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function Fl(e){function t(p,f){return p>>>f|p<<32-f}const n=Math.pow,r=n(2,32);let a="";const i=[],s=e.length*8,o=[],l=[];let c=0;const d={};for(let p=2;c<64;p++)if(!d[p]){for(let f=0;f<313;f+=p)d[f]=p;o[c]=n(p,.5)*r|0,l[c++]=n(p,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let p=0;p<e.length;p++){const f=e.charCodeAt(p);i[p>>2]|=f<<(3-p)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let p=0;p<i.length;){const f=i.slice(p,p+=16),u=o.slice(0);for(let b=0;b<64;b++){const $=f[b-15],g=f[b-2],v=o[0],x=o[4],S=o[7]+(t(x,6)^t(x,11)^t(x,25))+(x&o[5]^~x&o[6])+l[b]+(f[b]=b<16?f[b]:f[b-16]+(t($,7)^t($,18)^$>>>3)+f[b-7]+(t(g,17)^t(g,19)^g>>>10)|0),E=(t(v,2)^t(v,13)^t(v,22))+(v&o[1]^v&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+S|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=S+E|0}for(let b=0;b<8;b++)o[b]=o[b]+u[b]|0}for(let p=0;p<8;p++)for(let f=3;f+1;f--){const u=o[p]>>f*8&255;a+=(u<16?0:"")+u.toString(16)}return a}async function Tr(e){var r,a;const t=String(e??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return Fl(n)}function Ul(){try{return localStorage.getItem(Er)==="1"}catch{return!1}}function la(e){try{e?localStorage.setItem(Er,"1"):localStorage.removeItem(Er)}catch{}}function ql(){try{const e=String(localStorage.getItem(Cr)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(us,e)?e:null}catch{return null}}function $n(e){try{e?localStorage.setItem(Cr,String(e).trim().toUpperCase()):localStorage.removeItem(Cr)}catch{}}function ct(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function De(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function ca(){var e,t,n,r;return((r=(n=(t=(e=window.firebase)==null?void 0:e.firestore)==null?void 0:t.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const Hl=/\s*\[\[RDM_BEST\]\]\s*/g,Wl={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function da(e){return String(e??"").replace(Hl," ").replace(/[ \t]+\n/g,`
`).trim()}function ps(e){const t={};if(!e||typeof e!="object")return t;for(const[n,r]of Object.entries(e))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(t[n]=r));return t}function Pe(e,t,{includeTimestamp:n=!0}={}){const r=ps(t);if(e==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES";if("isBestMatch"in r||"bestMatch"in r||typeof r.note=="string"&&/\[\[RDM_BEST\]\]/.test(r.note)){const l=da(r.note||"");r.note=s?`${l}${l?" ":""}[[RDM_BEST]]`.slice(0,4e3):l.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(e==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}e==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),e==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=Wl[e],i={};if(Array.isArray(a))for(const s of a)s in r&&r[s]!==void 0&&r[s]!==null&&(i[s]=r[s]);else Object.assign(i,r);return n&&!("updatedAt"in i)&&(i.updatedAt=ca()),i}function Ut(e){const t=String((e==null?void 0:e.code)||""),n=String((e==null?void 0:e.message)||"");return t==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function et(e){if(Ut(e)){const t=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return t.code="permission-denied",t}return e instanceof Error?e:new Error(String((e==null?void 0:e.message)||"Sync failed"))}const Se=e=>{const n={...e.data()||{},_docId:e.id};return typeof n.note=="string"&&/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0,n.note=da(n.note)),n},m={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:Ul(),apkPlayerId:ql(),user:null,account:null,role:"guest",playerId:null,brandLogo:V.logoPath,apkDownloadUrl:V.apkDownloadUrl,apkReleasesUrl:V.apkReleasesUrl,appVersion:fe.versionName,appVersionCode:fe.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:it.map(e=>({...e})),matches:[],news:[],updates:[],honours:wn.map(e=>({...e})),gallery:[],socials:Sn.map(e=>({...e})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function ft(){return!!(m.user&&m.account&&m.account.active===!0&&m.account.role==="admin"&&m.role==="admin")}function me(){return!!(ft()||m.apkAdminUnlocked)}function ua(e=""){return!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId)?!1:e?m.playerId===e:!0}function dt(){return ua()?m.playerId:m.apkPlayerId?m.apkPlayerId:null}function Kt(e=""){const t=dt();return t?e?t===e:!0:!1}function hs(){const e=dt();return e&&m.players.find(t=>t.id===e)||null}function Vl(e,t,n){const r=new Map(it.map((l,c)=>[l.id,c+1])),a=new Map(it.map(l=>[l.id,l])),i=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return e.length>0?(s=e.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Lt(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:i(l),_docId:l._docId||l.id}}),it.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=it.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...t].sort((l,c)=>{const d=i(l)-i(c);if(d!==0)return d;const p=n&&l._docId===n?1:0,f=n&&c._docId===n?1:0;return p-f}).forEach(l=>{const c=s.find(u=>u.id===l.playerId);if(!c)return;const d=i(l),p=Number(c._teamUpdatedMs||0);d===0||p===0||d>=p?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Lt(l.image)?"":String(l.image))):!c.image&&l.image&&!Lt(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Mr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let pa=[],ha=[],Rt=[];function Nr(){var t,n;const e=((n=(t=ct())==null?void 0:t.currentUser)==null?void 0:n.uid)||"";m.players=Vl(pa,ha,e)}function jl(e){const t=De();if(!t)return()=>{};Rt.forEach(i=>{try{i()}catch{}}),Rt=[];let n=null;const r=()=>{typeof e=="function"&&(clearTimeout(n),n=setTimeout(()=>{m.ready=!0,e()},50))},a=(i,s)=>{try{const o=t.collection(i).onSnapshot(l=>{s(l.docs.map(Se)),r()},()=>{});Rt.push(o)}catch{}};a("TeamPlayers",i=>{pa=i,Nr()}),a("PlayerProfiles",i=>{ha=i,Nr()}),a("Matches",i=>{if(m.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{m.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{m.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):wn.map(s=>({...s}))}),a("Gallery",i=>{m.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{m.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):Sn.map(s=>({...s}))}),a("PlayerStats",i=>{m.stats=i}),a("Achievements",i=>{m.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{m.availability=i}),a("PlayingXI",i=>{m.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{m.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{m.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{m.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{m.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=t.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(ys(s.data()||{}),r())},()=>{});Rt.push(i)}catch{}return()=>{clearTimeout(n),Rt.forEach(i=>{try{i()}catch{}}),Rt=[]}}async function $e(){const e=De();if(!e)return m.loadError="Firebase is unavailable. Check your internet connection and retry.",m.ready=!0,!1;m.loadingData=!0,m.loadError="";try{const[t,n,r,a,i,s,o,l,c,d,p,f,u,b,$]=await Promise.all([e.collection("TeamPlayers").get(),e.collection("Matches").get(),e.collection("News").get(),e.collection("Honours").get(),e.collection("Gallery").get(),e.collection("Socials").get(),e.collection("PlayerProfiles").get(),e.collection("PlayerStats").get(),e.collection("Achievements").get(),e.collection("Availability").get(),e.collection("PlayingXI").get(),e.collection("TeamRecords").get(),e.collection("Tournaments").get(),e.collection("Opponents").get(),e.collection("Updates").get()]);pa=t.docs.map(Se),ha=o.docs.map(Se),Nr(),m.matches=n.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.news=r.docs.map(Se).sort((g,v)=>(v.pinned?1:0)-(g.pinned?1:0)||(v.createdMs||0)-(g.createdMs||0)),m.honours=a.empty?wn.map(g=>({...g})):a.docs.map(Se).sort((g,v)=>(g.order||999)-(v.order||999)),m.gallery=i.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.socials=s.empty?Sn.map(g=>({...g})):s.docs.map(Se).sort((g,v)=>(g.order||999)-(v.order||999)),m.stats=l.docs.map(Se),m.achievements=c.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.availability=d.docs.map(Se),m.lineups=p.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.records=f.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.tournaments=u.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.opponents=b.docs.map(Se).sort((g,v)=>(v.createdMs||0)-(g.createdMs||0)),m.updates=$.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Se).sort((g,v)=>(v.pinned?1:0)-(g.pinned?1:0)||(v.createdMs||0)-(g.createdMs||0));try{const g=await e.collection("BrandSettings").doc("main").get();g.exists&&ys(g.data()||{})}catch{m.brandLogo=V.logoPath}return m.ready=!0,!0}catch(t){return console.error("Club data load failed",t),m.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",m.ready=!0,!1}finally{m.loadingData=!1}}async function fa(e){var r,a,i,s;const t=ct(),n=De();if(!e||!n)return m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(e.uid).get();if(!o.exists)return await((r=t==null?void 0:t.signOut)==null?void 0:r.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=t==null?void 0:t.signOut)==null?void 0:a.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return m.user=e,m.account=l,m.role="admin",m.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(m.players.some(p=>p.id===c)||it.some(p=>p.id===c))?(m.user=e,m.account=l,m.role="player",m.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=t==null?void 0:t.signOut)==null?void 0:i.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=t==null?void 0:t.signOut)==null?void 0:s.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function ma(e,t){const n=ct();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=es(e),a=String(t||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await fa(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await $e(),s}async function Gl(e){const t=String(e||"");if(!t){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await Tr(t);if(!(n?n===Ol:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}m.apkAdminUnlocked=!0,m.role="admin",la(!0);let a=ft();const i=ct();if(i&&!a)for(const s of ol)try{const o=await i.signInWithEmailAndPassword(s,t),l=await fa(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await $e()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function zl(e,t){const n=String(e).trim().toUpperCase(),r=us[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(t||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await Tr(a),o=i!==a?await Tr(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}m.apkPlayerId=n,$n(n),me()||(m.role="player",m.playerId=n);try{await $e()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:ua(n)}}async function Kl(e,t){const n=await ma(e,t);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return m.apkPlayerId=n.playerId,$n(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function Yl(e,t){const n=await ma(e,t);if(n.role!=="admin"){await ms();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return m.apkAdminUnlocked=!0,m.role="admin",la(!0),n}async function Xl(e){const t=ct();if(!t)throw new Error("FIREBASE_UNAVAILABLE");const n=es(e);if(!n)throw new Error("EMAIL_REQUIRED");await t.sendPasswordResetEmail(n)}async function fs(){if(m.apkPlayerId=null,$n(null),m.role==="player"||m.account&&m.account.role==="player"){const e=ct();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null}m.apkAdminUnlocked?(m.role="admin",m.playerId=null):(m.role="guest",m.playerId=null)}async function ms(){m.apkAdminUnlocked=!1,m.apkPlayerId=null,la(!1),$n(null);const e=ct();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null,m.role="guest",m.playerId=null}function Jl(e){const t=ct();return t?t.onAuthStateChanged(async n=>{if(!n){if(m.user=null,m.account=null,m.apkAdminUnlocked){m.role="admin",m.playerId=null,m.authChecked=!0,e({role:"admin",verified:!0});return}if(m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,m.authChecked=!0,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}m.role="guest",m.playerId=null,m.authChecked=!0,e({role:"guest",verified:!1});return}const r=await fa(n);if(m.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(m.apkPlayerId=r.playerId,$n(r.playerId)),!r.ok&&m.apkAdminUnlocked){m.role="admin",e({role:"admin",verified:!0});return}if(!r.ok&&m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}e({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(m.authChecked=!0,m.apkAdminUnlocked?(m.role="admin",e({role:"admin",verified:!0})):m.apkPlayerId?(m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0})):e({role:"guest",verified:!1}),()=>{})}function ba(e){return e?me()||dt()===e?!0:!!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId===e):!1}async function Zt(e,t){const n=De();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!ba(e))throw new Error("NOT_ALLOWED");const r=m.players.find(o=>o.id===e)||it.find(o=>o.id===e);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${e}`,i=Array.isArray(t.socials)?t.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:e,jersey:String(t.jersey??r.jersey??"").trim(),nick:String(t.nick??r.nick??"").trim(),bio:String(t.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:ca()};"image"in t&&(s.image=String(t.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Pe("PlayerProfiles",s),{merge:!0}),"jersey"in t||"image"in t){const o=Pe("TeamPlayers",{id:e,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in t?{image:s.image}:{}});try{await n.collection("TeamPlayers").doc(e).set(o,{merge:!0})}catch{}}await $e()}catch(o){throw et(o)}}async function bs(e,t){const n=De();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(t||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!ba(e))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(e).set(Pe("Availability",{playerId:e,status:r}),{merge:!0}),await $e()}catch(a){throw et(a)}}async function ge(e,t,n){const r=De();if(!r||!me())throw new Error("ADMIN_REQUIRED");const a=Pe(e,n),i=t&&!String(t).startsWith("loc_")?String(t):"";try{if((e==="Honours"||e==="Socials")&&(await r.collection(e).limit(1).get()).empty){const o=e==="Honours"?wn:Sn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:d,...p}=c;l.set(r.collection(e).doc(d),Pe(e,p),{merge:!0})}}),await l.commit()}i?await r.collection(e).doc(i).set(a,{merge:!0}):await r.collection(e).add(Pe(e,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await $e()}catch(s){throw et(s)}}async function hi(e,t){const n=De();if(!n||!me())throw new Error("ADMIN_REQUIRED");const r=Pe("Matches",t),a=e&&!String(e).startsWith("loc_")?String(e):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(Pe("Matches",{...t,createdMs:(t==null?void 0:t.createdMs)||Date.now()}))).id;const s={...t};typeof s.note=="string"&&/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0,s.note=da(s.note));const o=m.matches.findIndex(l=>l._docId===i||e&&l._docId===e);if(o>=0?m.matches[o]={...m.matches[o],...s,_docId:i}:m.matches.unshift({...s,_docId:i,createdMs:t.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw et(i)}}async function Ql(e,t){const n=De();if(!n||!me())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=m.players.find(c=>c.id===e),i=Array.isArray(t.socials)?t.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],s=Pe("TeamPlayers",{id:e,name:String(t.name||"").trim(),role:String(t.role||"").trim(),detail:String(t.detail||"").trim(),jersey:String(t.jersey||"").trim(),active:!0,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}}),o=(a==null?void 0:a._profileUid)||`profile_${e}`,l=Pe("PlayerProfiles",{playerId:e,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(t.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(t.bio??(a==null?void 0:a.bio)??"").trim(),socials:i,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}});try{await n.collection("TeamPlayers").doc(e).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(o).set(l,{merge:!0}),await $e()}catch(c){throw et(c)}}async function Zl(e){const t=De();if(!t||!me())throw new Error("ADMIN_REQUIRED");const n=Number(e.appVersionCode),r=Pe("BrandSettings",{appVersion:String(e.appVersion||V.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:m.appVersionCode||fe.versionCode,updateNotes:String(e.updateNotes??"").trim(),forceUpdate:!!e.forceUpdate,apkDownloadUrl:String(e.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(e.apkReleasesUrl||V.apkReleasesUrl).trim(),updatedMs:Date.now(),...e.logo?{logo:String(e.logo)}:{}});try{await t.collection("BrandSettings").doc("main").set(r,{merge:!0}),await $e()}catch(a){throw et(a)}}function ys(e){e&&(e.logo&&!Lt(e.logo)&&(m.brandLogo=e.logo),e.apkDownloadUrl&&/^https?:\/\//i.test(String(e.apkDownloadUrl).trim())&&(m.apkDownloadUrl=String(e.apkDownloadUrl).trim()),e.apkReleasesUrl&&/^https?:\/\//i.test(String(e.apkReleasesUrl).trim())&&(m.apkReleasesUrl=String(e.apkReleasesUrl).trim()),e.appVersion&&(m.appVersion=String(e.appVersion).trim()),Number.isFinite(Number(e.appVersionCode))&&(m.appVersionCode=Number(e.appVersionCode)),"updateNotes"in e&&(m.updateNotes=String(e.updateNotes||"")),"forceUpdate"in e&&(m.forceUpdate=!!e.forceUpdate))}async function ec(){const e=await os();return e&&(e.versionName||e.versionCode)&&(m.nativeVersionName=String(e.versionName||fe.versionName).trim(),m.nativeVersionCode=Number(e.versionCode)||fe.versionCode,m.otaBuild=Number(e.otaBuild)||0,m.otaVersion=String(e.otaVersion||""),m.canInstallPackages=!!e.canInstallPackages),e}function un(){var i;const e=m.nativeVersionName||fe.versionName,t=Number(m.nativeVersionCode)||fe.versionCode,n=[];(m.appVersion||m.appVersionCode)&&n.push({versionName:m.appVersion||e,versionCode:Number(m.appVersionCode)||t,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:m.updateNotes||"",forceUpdate:!!m.forceUpdate}),m.remoteVersionInfo&&n.push(m.remoteVersionInfo);let r={versionName:e,versionCode:t,apkDownloadUrl:m.apkDownloadUrl||V.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||V.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Ar(r.versionName,o)<0,d=Ar(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:ds({installedVersionCode:t,installedVersionName:e,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:e,currentCode:t,otaBuild:Number(m.otaBuild)||0,otaVersion:m.otaVersion||"",canInstallPackages:!!m.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=m.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function tc(){await ec().catch(()=>null);const e=await cs({isNative:ot()}).catch(()=>null);if(e)return m.remoteVersionInfo={versionName:e.versionName,versionCode:e.versionCode,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,notes:e.notes,forceUpdate:!!e.forceUpdate,source:"metadata.json"},un();const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),5e3):null,r=[];!ot()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${il}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:t==null?void 0:t.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){m.remoteVersionInfo={versionName:String(s.versionName||fe.versionName).trim(),versionCode:Number(s.versionCode)||fe.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||V.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||V.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),un()}async function Lr(){const e=await Al(sl).catch(()=>({updated:!1})),t=await tc();return{otaResult:e,apkUpdate:t}}async function nc(e,t){const n=De();if(!n||!me()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if((e==="Honours"||e==="Socials")&&(await n.collection(e).limit(1).get()).empty){const a=e==="Honours"?wn:Sn,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(t)){const{_docId:o,...l}=s;i.set(n.collection(e).doc(o),ps({...l,updatedAt:ca()}),{merge:!0})}}),await i.commit(),await $e();return}await n.collection(e).doc(String(t)).delete(),await $e()}catch(r){throw et(r)}}async function rc(e){const t=De();if(!t||!me()||!e)throw new Error("ADMIN_REQUIRED");const n=it.some(r=>r.id===e);try{n?await t.collection("TeamPlayers").doc(e).set(Pe("TeamPlayers",{id:e,active:!1,updatedMs:Date.now()}),{merge:!0}):await t.collection("TeamPlayers").doc(e).delete(),await $e()}catch(r){throw et(r)}}async function ac(e,t,n){const r=De();if(!r||!me()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if(n){const a=await r.collection(e).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==t&&i.set(s.ref,Pe(e,{pinned:!1}),{merge:!0})}),await i.commit()}}await r.collection(e).doc(t).set(Pe(e,{pinned:!!n}),{merge:!0}),await $e()}catch(a){throw et(a)}}function mt(e,t=960,n=.74){return new Promise((r,a)=>{if(!e)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,t/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(e)})}let on=[];function I(e){const t=document.getElementById("rdmToast");t&&(t.textContent=String(e||""),t.classList.add("show"),clearTimeout(t._timer),t._timer=setTimeout(()=>t.classList.remove("show"),2200))}function Et(){return on.length>0}function gs(){const e=on.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function kt(e){return on.push(e),()=>{on=on.filter(t=>t!==e),e.isConnected&&(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function vs(e){return(e==null?void 0:e.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((e==null?void 0:e.message)||""))}function qt({title:e,message:t,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${h(e)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${h(t)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${h(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=kt(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(d){if(vs(d)&&typeof i=="function"){o(),i(d);return}c.disabled=!1,I((d==null?void 0:d.message)||"Action failed")}}}function Ht({title:e,subtitle:t="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",p=h(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <textarea name="${h(c.name)}" rows="${c.rows||4}" placeholder="${h(c.placeholder||"")}" ${d}>${p}</textarea>
        </label>
      `;if(c.type==="select"){const f=(c.options||[]).map(u=>{const b=typeof u=="object"?u.value:u,$=typeof u=="object"?u.label:u,g=String(b)===String(c.value??"")?"selected":"";return`<option value="${h(b)}" ${g}>${h($)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${h(c.label)}</span>
          <select name="${h(c.name)}">${f}</select>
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
          <h3>${h(e)}</h3>
          ${t?`<p class="sheetSub">${h(t)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${h(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=kt(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,p=d.querySelector('[type="submit"]');p.disabled=!0;try{const f={};n.forEach(u=>{var $;const b=d.elements[u.name];b&&(u.type==="checkbox"?f[u.name]=b.checked:u.type==="file"?f[u.name]=(($=b.files)==null?void 0:$[0])||null:u.type==="textarea"?f[u.name]=String(b.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):f[u.name]=String(b.value??"").trim())}),await a(f),l()}catch(f){if(vs(f)&&typeof i=="function"){l(),i(f);return}p.disabled=!1,I((f==null?void 0:f.message)||"Save failed")}}}function yr({currentTheme:e,onSelectTheme:t}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
    <div class="sheetCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>App Appearance</h3>
          <p class="sheetSub">20 curated stadium &amp; editorial palettes</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="themeChoiceList">
        ${ra.map(a=>`
          <button type="button" class="themeChoiceRow ${e===a.id?"active":""}" data-pick-theme="${a.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${a.swatches.map(i=>`<span style="background:${i}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${h(a.label)}</strong>
              <span>${h(a.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${e===a.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=kt(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{t(a.dataset.pickTheme),r()})})}function fi(e,t=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${h(t||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${h(e)}" alt="${h(t||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=kt(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function ic({onSaveDataUrl:e}){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
          <div class="sheetCard cropSheet" role="dialog" aria-modal="true">
            <div class="sheetHandle"></div>
            <div class="sheetHeader">
              <div>
                <h3>Adjust Profile Photo</h3>
                <p class="sheetSub">Drag to center and slide zoom</p>
              </div>
              <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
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
        `,document.body.appendChild(s);const o=kt(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),p={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},f=()=>{d.clearRect(0,0,300,300);const b=Math.max(300/i.width,300/i.height)*p.scale,$=i.width*b,g=i.height*b,v=(300-$)/2+p.x,x=(300-g)/2+p.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(i,v,x,$,g),d.restore()};f(),c.oninput=u=>{p.scale=Number(u.target.value)||1,f()},l.onpointerdown=u=>{p.drag=!0,p.lx=u.clientX,p.ly=u.clientY,l.setPointerCapture(u.pointerId)},l.onpointermove=u=>{p.drag&&(p.x+=u.clientX-p.lx,p.y+=u.clientY-p.ly,p.lx=u.clientX,p.ly=u.clientY,f())},l.onpointerup=()=>{p.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",u=>{u.target===s&&o()}),s.querySelector("[data-save]").onclick=async u=>{const b=u.currentTarget;b.disabled=!0;try{const $=document.createElement("canvas");$.width=320,$.height=320,$.getContext("2d").drawImage(l,0,0,320,320);const g=$.toDataURL("image/jpeg",.72);await e(g),o()}catch($){b.disabled=!1,I(($==null?void 0:$.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},t.click()}async function ws({player:e,stat:t=null,availability:n="",potmCount:r=0,brandLogo:a}){var ei;try{(ei=document.fonts)!=null&&ei.ready&&await Promise.race([document.fonts.ready,new Promise(Y=>setTimeout(Y,400))])}catch{}const i=1080,o=document.createElement("canvas").getContext("2d"),l=(Y,ie,pe,ue)=>{Y.font=ue;const Ge=String(ie||"").replace(/\r/g,"").split(`
`),ce=[];for(const Te of Ge){const At=Te.trim();if(!At){ce.length&&ce[ce.length-1]!==""&&ce.push("");continue}const hr=At.split(/\s+/);let ze="";for(const Qt of hr){const ti=ze?`${ze} ${Qt}`:Qt;if(Y.measureText(ti).width<=pe)ze=ti;else if(ze&&ce.push(ze),Y.measureText(Qt).width<=pe)ze=Qt;else{let Mt="";for(const fr of Qt)Y.measureText(Mt+fr).width<=pe?Mt+=fr:(Mt&&ce.push(Mt),Mt=fr);ze=Mt}}ze&&ce.push(ze)}for(;ce.length&&ce[ce.length-1]==="";)ce.pop();return ce},c=Fe[e.id]||e.id,d=_(e.name||"RDM Player"),p=_(e.role||"Squad Member"),f=_(e.detail||""),u=_(e.nick||""),b=_(n||"Squad Member"),$=_(e.bio||""),g=(Array.isArray(e.socials)?e.socials:[]).filter(Y=>Y&&(typeof Y=="string"||Y.url||Y.name)),v=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),x=f?l(o,f,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],S=$?l(o,$,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],E=Math.max(1,v.length)*56,A=x.length?x.length*32+12:0,T=u?34:0,W=r>0?44:0,M=440+E+A+T+W,C=114,B=386,U=S.length?96+S.length*32:120,P=g.length?Math.ceil(g.length/2):0,O=P?88+P*80:0,ee=110,R=68,L=24;let N=24+M+L+C+L+B+L+U;O&&(N+=L+O),N+=L+ee;const k=Math.max(1520,N+88),D=document.createElement("canvas");D.width=i,D.height=k;const y=D.getContext("2d"),Q=Y=>new Promise((ie,pe)=>{const ue=new Image;ue.crossOrigin="anonymous",ue.onload=()=>ie(ue),ue.onerror=pe,ue.src=Y}),X=(Y,ie,pe,ue,Ge)=>{const ce=Math.min(Ge,pe/2,ue/2);y.beginPath(),y.moveTo(Y+ce,ie),y.arcTo(Y+pe,ie,Y+pe,ie+ue,ce),y.arcTo(Y+pe,ie+ue,Y,ie+ue,ce),y.arcTo(Y,ie+ue,Y,ie,ce),y.arcTo(Y,ie,Y+pe,ie,ce),y.closePath()},K=(Y,ie,pe,ue,Ge,ce,Te,At=1.5)=>{X(Y,ie,pe,ue,Ge),ce&&(y.fillStyle=ce,y.fill()),Te&&(y.strokeStyle=Te,y.lineWidth=At,y.stroke())},Z=y.createLinearGradient(0,0,0,k);Z.addColorStop(0,"#E9EAF0"),Z.addColorStop(.45,"#F5F5F7"),Z.addColorStop(1,"#E6E7ED"),y.fillStyle=Z,y.fillRect(0,0,i,k);const se=y.createRadialGradient(i/2,160,40,i/2,160,560);se.addColorStop(0,"rgba(200, 30, 37, 0.10)"),se.addColorStop(1,"rgba(200, 30, 37, 0)"),y.fillStyle=se,y.fillRect(0,0,i,720),y.save(),y.shadowColor="rgba(15, 23, 42, 0.14)",y.shadowBlur=42,y.shadowOffsetY=16,K(44,44,i-88,k-88,44,"#FFFFFF",null),y.restore(),K(44,44,i-88,k-88,44,null,"#DCDCE3",2);const q=68,ae=R,le=i-136;y.save(),X(q,ae,le,M,34),y.clip();const F=y.createLinearGradient(q,ae,q+le,ae+M);F.addColorStop(0,"#101217"),F.addColorStop(.55,"#1D0A10"),F.addColorStop(1,"#2D0D16"),y.fillStyle=F,y.fillRect(q,ae,le,M);const H=y.createRadialGradient(i/2,ae+250,20,i/2,ae+250,340);H.addColorStop(0,"rgba(225, 29, 72, 0.28)"),H.addColorStop(1,"rgba(225, 29, 72, 0)"),y.fillStyle=H,y.fillRect(q,ae,le,M);let z=null;try{z=await Q(a||V.logoPath)}catch{}z&&(y.save(),y.beginPath(),y.arc(q+60,ae+56,28,0,Math.PI*2),y.fillStyle="#9E9E9E",y.fill(),y.clip(),y.drawImage(z,q+32,ae+28,56,56),y.restore(),y.strokeStyle="rgba(255,255,255,0.28)",y.lineWidth=2,y.beginPath(),y.arc(q+60,ae+56,28,0,Math.PI*2),y.stroke()),y.textAlign="left",y.fillStyle="#FFFFFF",y.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Rehan Dominators Mahuawan",q+102,ae+52),y.fillStyle="rgba(255, 255, 255, 0.68)",y.font='600 15px "Plus Jakarta Sans", sans-serif',y.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",q+102,ae+75);const J=`${c} · ${e.id}`;y.font='700 16px "JetBrains Mono", monospace';const ne=Math.max(150,y.measureText(J).width+36);K(q+le-ne-30,ae+34,ne,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),y.textAlign="center",y.fillStyle="#F8FAFC",y.fillText(J,q+le-ne/2-30,ae+60);let te=null;try{te=await Q(na(e.image,a))}catch{te=z}const Re=ae+236,Ee=118;if(te){y.save(),y.beginPath(),y.arc(i/2,Re,Ee,0,Math.PI*2),y.fillStyle="#18181B",y.fill(),y.clip();const Y=Math.max(Ee*2/te.width,Ee*2/te.height);y.drawImage(te,i/2-te.width*Y/2,Re-te.height*Y/2,te.width*Y,te.height*Y),y.restore()}y.strokeStyle="#E11D48",y.lineWidth=6,y.beginPath(),y.arc(i/2,Re,Ee+5,0,Math.PI*2),y.stroke(),y.strokeStyle="rgba(255,255,255,0.22)",y.lineWidth=2,y.beginPath(),y.arc(i/2,Re,Ee+13,0,Math.PI*2),y.stroke(),y.font='700 18px "Plus Jakarta Sans", sans-serif';const tt=Math.min(le-80,Math.max(200,y.measureText(p).width+48));K(i/2-tt/2,ae+372,tt,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),y.fillStyle="#FECDD3",y.textAlign="center",y.fillText(p,i/2,ae+397);let _e=ae+462;y.fillStyle="#FFFFFF",y.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const Y of v)y.fillText(Y,i/2,_e),_e+=56;if(r>0){const Y=`★ ${r}× Player of the Match`;y.font='700 17px "Plus Jakarta Sans", sans-serif';const ie=Math.max(210,y.measureText(Y).width+40);K(i/2-ie/2,_e-22,ie,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),y.fillStyle="#FDE68A",y.fillText(Y,i/2,_e+2),_e+=44}if(u&&(y.fillStyle="rgba(255, 255, 255, 0.78)",y.font='600 19px "Plus Jakarta Sans", sans-serif',y.fillText(`Nickname: "${u}"`,i/2,_e),_e+=34),x.length){y.fillStyle="rgba(255, 255, 255, 0.86)",y.font='500 22px "Plus Jakarta Sans", sans-serif';for(const Y of x)y.fillText(Y,i/2,_e+6),_e+=32}y.restore(),K(q,ae,le,M,34,null,"rgba(255,255,255,0.12)",1.5);let oe=ae+M+L;const xt=[["PLAYER CODE",c],["SQUAD ID",e.id||"—"],["JERSEY NO",e.jersey?`#${e.jersey}`:"—"],["MATCH STATUS",b]],Ce=(le-36)/4;xt.forEach(([Y,ie],pe)=>{const ue=q+pe*(Ce+12);K(ue,oe,Ce,C,22,"#F5F5F7","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#C81E25",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(Y,ue+Ce/2,oe+38),y.fillStyle="#0F172A",y.font=ie.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',y.fillText(ie,ue+Ce/2,oe+78,Ce-20)}),oe+=C+L,K(q,oe,le,B,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("PERFORMANCE RECORD",q+28,oe+38),y.fillStyle="#0F172A",y.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Verified Career Statistics",q+28,oe+70),y.textAlign="right",y.fillStyle="#64748B",y.font='600 15px "JetBrains Mono", monospace',y.fillText(t?"OFFICIAL MATCH STATS":"SEASON LOG READY",q+le-28,oe+56);const _t=[["MATCHES",String(Number((t==null?void 0:t.matches)||0))],["RUNS SCORED",String(Number((t==null?void 0:t.runs)||0))],["HIGH SCORE",String(Number((t==null?void 0:t.highScore)||0))],["WICKETS",String(Number((t==null?void 0:t.wickets)||0))]],je=(le-56-36)/4,Pn=oe+94;_t.forEach(([Y,ie],pe)=>{const ue=q+28+pe*(je+12);K(ue,Pn,je,118,20,"#FFFFFF","#E4E4EA",1.5),y.textAlign="center",y.fillStyle="#0F172A",y.font='700 42px "Outfit", sans-serif',y.fillText(ie,ue+je/2,Pn+62),y.fillStyle="#64748B",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(Y,ue+je/2,Pn+94)});const el=[["4s / 6s",`${Number((t==null?void 0:t.fours)||0)} / ${Number((t==null?void 0:t.sixes)||0)}`],["50s / 100s",`${Number((t==null?void 0:t.fifties)||0)} / ${Number((t==null?void 0:t.hundreds)||0)}`],["STRIKE RATE",String(Number((t==null?void 0:t.strikeRate)||0))],["ECONOMY",String(Number((t==null?void 0:t.economy)||0))],["BEST BOWLING",String((t==null?void 0:t.bestBowling)||"—")],["POTM AWARDS",String(r)]],pr=(le-56-24)/3,tl=Pn+134;if(el.forEach(([Y,ie],pe)=>{const ue=pe%3,Ge=Math.floor(pe/3),ce=q+28+ue*(pr+12),Te=tl+Ge*68;K(ce,Te,pr,58,16,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#64748B",y.font='700 13px "Plus Jakarta Sans", sans-serif',y.fillText(Y,ce+16,Te+34),y.textAlign="right",y.fillStyle="#0F172A",y.font='700 18px "JetBrains Mono", monospace',y.fillText(ie,ce+pr-16,Te+35)}),oe+=B+L,K(q,oe,le,U,28,"#F5F5F7","#E4E4EA",1.5),K(q+24,oe+26,6,U-52,3,"#C81E25",null),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("ABOUT PLAYER",q+44,oe+42),y.fillStyle="#0F172A",y.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("Player Biography & Squad Profile",q+44,oe+70),S.length){y.fillStyle="#334155",y.font='500 22px "Plus Jakarta Sans", sans-serif';let Y=oe+104;for(const ie of S)ie&&y.fillText(ie,q+44,Y),Y+=32}else y.fillStyle="#475569",y.font='500 21px "Plus Jakarta Sans", sans-serif',y.fillText(`Official squad member of Rehan Dominators Mahuawan (${p}).`,q+44,oe+102);if(oe+=U+L,O){K(q,oe,le,O,28,"#F5F5F7","#E4E4EA",1.5),y.textAlign="left",y.fillStyle="#C81E25",y.font='700 14px "Plus Jakarta Sans", sans-serif',y.fillText("OFFICIAL CONNECTIONS",q+28,oe+38),y.fillStyle="#0F172A",y.font='700 22px "Outfit", sans-serif',y.fillText("Verified Social Profiles",q+28,oe+66);const Y=(le-56-14)/2;g.forEach((ie,pe)=>{const ue=pe%2,Ge=Math.floor(pe/2),ce=q+28+ue*(Y+14),Te=oe+84+Ge*74,At=_(typeof ie=="string"?`Social ${pe+1}`:ie.name||`Social ${pe+1}`),hr=String(typeof ie=="string"?ie:ie.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");K(ce,Te,Y,64,18,"#FFFFFF","#E4E4EA",1.2),y.textAlign="left",y.fillStyle="#0F172A",y.font='700 17px "Plus Jakarta Sans", sans-serif',y.fillText(At,ce+18,Te+27,Y-36),y.fillStyle="#64748B",y.font='500 14px "JetBrains Mono", monospace',y.fillText(hr||"Verified RDM Link",ce+18,Te+49,Y-36)}),oe+=O+L}y.strokeStyle="#E4E4EA",y.lineWidth=1.5,y.beginPath(),y.moveTo(q,oe+4),y.lineTo(q+le,oe+4),y.stroke(),y.textAlign="center",y.fillStyle="#B45309",y.font='700 18px "Outfit", "Plus Jakarta Sans", sans-serif',y.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",i/2,oe+44),y.fillStyle="#64748B",y.font='600 14px "JetBrains Mono", monospace',y.fillText("REHAN DOMINATORS MAHUWAN · OFFICIAL PLAYER IDENTITY CARD · EST. 2024",i/2,oe+74);const nl=`${e.id}-${String(e.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`,rl=await new Promise(Y=>D.toBlob(Y,"image/png")),al=D.toDataURL("image/png"),Pt=await Cl({dataUrl:al,blob:rl,fileName:nl});(Pt==null?void 0:Pt.method)==="gallery"?I("Player card saved to Gallery"):(Pt==null?void 0:Pt.method)==="share"?I("Select Save / Photos to store card"):I("Player card saved to Gallery / Downloads")}function sc({currentVersion:e,currentCode:t=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const p=document.createElement("div");p.id="rdmUpdateSheetOverlay",p.className="sheetOverlay show";let f=!!(s&&o);const u=s?f?"Allow App Updates Setting":`Update App In-Place (v${h(n)})`:`Download APK v${h(n)}`,b=Number(t)>0?` (Code ${Number(t)})`:"",$=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};p.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true" aria-label="App Update Available">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <span class="sectionKicker">New Version Available</span>
          <h3>${s?"Update RDM Official":"Update RDM Official APK"}</h3>
        </div>
        ${i?"":'<button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>'}
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="metaCode">Installed: v${h(e)}${h(b)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${h(n)}${h($)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${h(a||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
      <div class="updatePermBox" id="rdmUpdatePermBox" style="${f?"":"display:none;"}">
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
  `,document.body.appendChild(p);const v=kt(p),x=p.querySelector("#rdmUpdatePermBox"),S=p.querySelector("#rdmUpdateProgressWrap"),E=p.querySelector("#rdmUpdateStatusText"),A=p.querySelector("#rdmUpdatePercentText"),T=p.querySelector("#rdmUpdateProgressFill"),W=p.querySelector("#rdmUpdateErrorBox"),M=p.querySelector("[data-download]"),C=p.querySelector("[data-later]");let B=()=>{};const U=()=>{B(),v()};typeof d=="function"&&(B=d(({percent:O=0,downloadedBytes:ee=0,totalBytes:R=0})=>{S.style.display="block",W.style.display="none";const L=Math.max(0,Math.min(100,Number(O)||0));T.style.width=`${L}%`,A.textContent=`${L}%`;const N=(ee/(1024*1024)).toFixed(1);if(R>0){const k=(R/1048576).toFixed(1);E.textContent=L>=100?"Verifying & opening Android updater...":`Downloading ${N} / ${k} MB...`}else E.textContent=`Downloading ${N} MB...`}));const P=p.querySelector("[data-close-sheet]");P&&!i&&(P.onclick=()=>{g(),U()}),C&&(C.onclick=()=>{g(),U()}),i||p.addEventListener("click",O=>{O.target===p&&(g(),U())}),M.onclick=async()=>{if(W.style.display="none",s&&f){f=!1,x.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||U();return}M.disabled=!0,M.textContent="Downloading Update...",S.style.display="block",E.textContent="Starting secure download...";try{const O=await(l==null?void 0:l());if(O&&O.needsPermission){f=!0,x.style.display="flex",S.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}E.textContent="Installer ready. Confirm Update on Android prompt.",A.textContent="100%",T.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,i||setTimeout(()=>U(),900)}catch(O){M.disabled=!1,M.textContent=`Retry Update (v${n})`,W.textContent=(O==null?void 0:O.message)||"Unable to download update. Please check your connection and try again.",W.style.display="block"}}}function ya({title:e,subtitle:t="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${h(e)}</h3>
          ${t?`<p class="sheetSub">${h(t)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(i);const s=kt(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function ln(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Ss(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function ga(e){let t,n,r;e.length!==2?(t=ln,n=(o,l)=>ln(e(o),l),r=(o,l)=>e(o)-l):(t=e===ln||e===Ss?e:oc,n=e,r=e);function a(o,l,c=0,d=o.length){if(c<d){if(t(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<0?c=p+1:d=p}while(c<d)}return c}function i(o,l,c=0,d=o.length){if(c<d){if(t(l,l)!==0)return d;do{const p=c+d>>>1;n(o[p],l)<=0?c=p+1:d=p}while(c<d)}return c}function s(o,l,c=0,d=o.length){const p=a(o,l,c,d-1);return p>c&&r(o[p-1],l)>-r(o[p],l)?p-1:p}return{left:a,center:s,right:i}}function oc(){return 0}function lc(e){return e===null?NaN:+e}const cc=ga(ln),Br=cc.right;ga(lc).center;class Dr extends Map{constructor(t,n=pc){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,a]of t)this.set(r,a)}get(t){return super.get(mi(this,t))}has(t){return super.has(mi(this,t))}set(t,n){return super.set(dc(this,t),n)}delete(t){return super.delete(uc(this,t))}}function mi({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function dc({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function uc({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function pc(e){return e!==null&&typeof e=="object"?e.valueOf():e}const hc=Math.sqrt(50),fc=Math.sqrt(10),mc=Math.sqrt(2);function In(e,t,n){const r=(t-e)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=hc?10:i>=fc?5:i>=mc?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(e*c),l=Math.round(t*c),o/c<e&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(e/c),l=Math.round(t/c),o*c<e&&++o,l*c>t&&--l),l<o&&.5<=n&&n<2?In(e,t,n*2):[o,l,c]}function $s(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[a,i,s]=r?In(t,e,n):In(e,t,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function On(e,t,n){return t=+t,e=+e,n=+n,In(e,t,n)[2]}function ks(e,t,n){t=+t,e=+e,n=+n;const r=t<e,a=r?On(t,e,n):On(e,t,n);return(r?-1:1)*(a<0?1/-a:a)}function xs(e,t,n){e=+e,t=+t,n=(a=arguments.length)<2?(t=e,e=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((t-e)/n))|0,i=new Array(a);++r<a;)i[r]=e+r*n;return i}function bc(e){return e}var yc=4,bi=1e-6;function gc(e){return"translate(0,"+e+")"}function vc(e){return t=>+e(t)}function wc(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function Sc(){return!this.__axis}function $c(e,t){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",p=gc;function f(u){var b=r??(t.ticks?t.ticks.apply(t,n):t.domain()),$=a??(t.tickFormat?t.tickFormat.apply(t,n):bc),g=Math.max(i,0)+o,v=t.range(),x=+v[0]+l,S=+v[v.length-1]+l,E=(t.bandwidth?wc:vc)(t.copy(),l),A=u.selection?u.selection():u,T=A.selectAll(".domain").data([null]),W=A.selectAll(".tick").data(b,t).order(),M=W.exit(),C=W.enter().append("g").attr("class","tick"),B=W.select("line"),U=W.select("text");T=T.merge(T.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),W=W.merge(C),B=B.merge(C.append("line").attr("stroke","currentColor").attr(d+"2",c*i)),U=U.merge(C.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),u!==A&&(T=T.transition(u),W=W.transition(u),B=B.transition(u),U=U.transition(u),M=M.transition(u).attr("opacity",bi).attr("transform",function(P){return isFinite(P=E(P))?p(P+l):this.getAttribute("transform")}),C.attr("opacity",bi).attr("transform",function(P){var O=this.parentNode.__axis;return p((O&&isFinite(O=O(P))?O:E(P))+l)})),M.remove(),T.attr("d",s?"M"+c*s+","+x+"H"+l+"V"+S+"H"+c*s:"M"+l+","+x+"V"+S),W.attr("opacity",1).attr("transform",function(P){return p(E(P)+l)}),B.attr(d+"2",c*i),U.attr(d,c*g).text($),A.filter(Sc).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),A.each(function(){this.__axis=E})}return f.scale=function(u){return arguments.length?(t=u,f):t},f.ticks=function(){return n=Array.from(arguments),f},f.tickArguments=function(u){return arguments.length?(n=u==null?[]:Array.from(u),f):n.slice()},f.tickValues=function(u){return arguments.length?(r=u==null?null:Array.from(u),f):r&&r.slice()},f.tickFormat=function(u){return arguments.length?(a=u,f):a},f.tickSize=function(u){return arguments.length?(i=s=+u,f):i},f.tickSizeInner=function(u){return arguments.length?(i=+u,f):i},f.tickSizeOuter=function(u){return arguments.length?(s=+u,f):s},f.tickPadding=function(u){return arguments.length?(o=+u,f):o},f.offset=function(u){return arguments.length?(l=+u,f):l},f}function _s(e){return $c(yc,e)}var kc={value:()=>{}};function va(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new Nn(n)}function Nn(e){this._=e}function xc(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}Nn.prototype=va.prototype={constructor:Nn,on:function(e,t){var n=this._,r=xc(e+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(e=r[i]).type)&&(a=_c(n[a],e.name)))return a;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(a=(e=r[i]).type)n[a]=yi(n[a],e.name,t);else if(t==null)for(a in n)n[a]=yi(n[a],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new Nn(e)},call:function(e,t){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,a=i.length;r<a;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],a=0,i=r.length;a<i;++a)r[a].value.apply(t,n)}};function _c(e,t){for(var n=0,r=e.length,a;n<r;++n)if((a=e[n]).name===t)return a.value}function yi(e,t,n){for(var r=0,a=e.length;r<a;++r)if(e[r].name===t){e[r]=kc,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var Ir="http://www.w3.org/1999/xhtml",Or={svg:"http://www.w3.org/2000/svg",xhtml:Ir,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function kn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Or.hasOwnProperty(t)?{space:Or[t],local:e}:e}function Pc(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Ir&&t.documentElement.namespaceURI===Ir?t.createElement(e):t.createElementNS(n,e)}}function Ac(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function wa(e){var t=kn(e);return(t.local?Ac:Pc)(t)}function Mc(){}function rr(e){return e==null?Mc:function(){return this.querySelector(e)}}function Rc(e){typeof e!="function"&&(e=rr(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new Me(r,this._parents)}function Ec(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Cc(){return[]}function Sa(e){return e==null?Cc:function(){return this.querySelectorAll(e)}}function Tc(e){return function(){return Ec(e.apply(this,arguments))}}function Nc(e){typeof e=="function"?e=Tc(e):e=Sa(e);for(var t=this._groups,n=t.length,r=[],a=[],i=0;i<n;++i)for(var s=t[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(e.call(l,l.__data__,c,s)),a.push(l));return new Me(r,a)}function $a(e){return function(){return this.matches(e)}}function Ps(e){return function(t){return t.matches(e)}}var Lc=Array.prototype.find;function Bc(e){return function(){return Lc.call(this.children,e)}}function Dc(){return this.firstElementChild}function Ic(e){return this.select(e==null?Dc:Bc(typeof e=="function"?e:Ps(e)))}var Oc=Array.prototype.filter;function Fc(){return Array.from(this.children)}function Uc(e){return function(){return Oc.call(this.children,e)}}function qc(e){return this.selectAll(e==null?Fc:Uc(typeof e=="function"?e:Ps(e)))}function Hc(e){typeof e!="function"&&(e=$a(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new Me(r,this._parents)}function As(e){return new Array(e.length)}function Wc(){return new Me(this._enter||this._groups.map(As),this._parents)}function Fn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Fn.prototype={constructor:Fn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Vc(e){return function(){return e}}function jc(e,t,n,r,a,i){for(var s=0,o,l=t.length,c=i.length;s<c;++s)(o=t[s])?(o.__data__=i[s],r[s]=o):n[s]=new Fn(e,i[s]);for(;s<l;++s)(o=t[s])&&(a[s]=o)}function Gc(e,t,n,r,a,i,s){var o,l,c=new Map,d=t.length,p=i.length,f=new Array(d),u;for(o=0;o<d;++o)(l=t[o])&&(f[o]=u=s.call(l,l.__data__,o,t)+"",c.has(u)?a[o]=l:c.set(u,l));for(o=0;o<p;++o)u=s.call(e,i[o],o,i)+"",(l=c.get(u))?(r[o]=l,l.__data__=i[o],c.delete(u)):n[o]=new Fn(e,i[o]);for(o=0;o<d;++o)(l=t[o])&&c.get(f[o])===l&&(a[o]=l)}function zc(e){return e.__data__}function Kc(e,t){if(!arguments.length)return Array.from(this,zc);var n=t?Gc:jc,r=this._parents,a=this._groups;typeof e!="function"&&(e=Vc(e));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],p=a[c],f=p.length,u=Yc(e.call(d,d&&d.__data__,c,r)),b=u.length,$=o[c]=new Array(b),g=s[c]=new Array(b),v=l[c]=new Array(f);n(d,p,$,g,v,u,t);for(var x=0,S=0,E,A;x<b;++x)if(E=$[x]){for(x>=S&&(S=x+1);!(A=g[S])&&++S<b;);E._next=A||null}}return s=new Me(s,r),s._enter=o,s._exit=l,s}function Yc(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Xc(){return new Me(this._exit||this._groups.map(As),this._parents)}function Jc(e,t,n){var r=this.enter(),a=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(a=t(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function Qc(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],d=r[l],p=c.length,f=o[l]=new Array(p),u,b=0;b<p;++b)(u=c[b]||d[b])&&(f[b]=u);for(;l<a;++l)o[l]=n[l];return new Me(o,this._parents)}function Zc(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function ed(e){e||(e=td);function t(p,f){return p&&f?e(p.__data__,f.__data__):!p-!f}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Me(a,this._parents).order()}function td(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function nd(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function rd(){return Array.from(this)}function ad(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function id(){let e=0;for(const t of this)++e;return e}function sd(){return!this.node()}function od(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var a=t[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&e.call(o,o.__data__,i,a);return this}function ld(e){return function(){this.removeAttribute(e)}}function cd(e){return function(){this.removeAttributeNS(e.space,e.local)}}function dd(e,t){return function(){this.setAttribute(e,t)}}function ud(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function pd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function hd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function fd(e,t){var n=kn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?cd:ld:typeof t=="function"?n.local?hd:pd:n.local?ud:dd)(n,t))}function ka(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function md(e){return function(){this.style.removeProperty(e)}}function bd(e,t,n){return function(){this.style.setProperty(e,t,n)}}function yd(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function gd(e,t,n){return arguments.length>1?this.each((t==null?md:typeof t=="function"?yd:bd)(e,t,n??"")):vt(this.node(),e)}function vt(e,t){return e.style.getPropertyValue(t)||ka(e).getComputedStyle(e,null).getPropertyValue(t)}function vd(e){return function(){delete this[e]}}function wd(e,t){return function(){this[e]=t}}function Sd(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function $d(e,t){return arguments.length>1?this.each((t==null?vd:typeof t=="function"?Sd:wd)(e,t)):this.node()[e]}function Ms(e){return e.trim().split(/^|\s+/)}function xa(e){return e.classList||new Rs(e)}function Rs(e){this._node=e,this._names=Ms(e.getAttribute("class")||"")}Rs.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Es(e,t){for(var n=xa(e),r=-1,a=t.length;++r<a;)n.add(t[r])}function Cs(e,t){for(var n=xa(e),r=-1,a=t.length;++r<a;)n.remove(t[r])}function kd(e){return function(){Es(this,e)}}function xd(e){return function(){Cs(this,e)}}function _d(e,t){return function(){(t.apply(this,arguments)?Es:Cs)(this,e)}}function Pd(e,t){var n=Ms(e+"");if(arguments.length<2){for(var r=xa(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof t=="function"?_d:t?kd:xd)(n,t))}function Ad(){this.textContent=""}function Md(e){return function(){this.textContent=e}}function Rd(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Ed(e){return arguments.length?this.each(e==null?Ad:(typeof e=="function"?Rd:Md)(e)):this.node().textContent}function Cd(){this.innerHTML=""}function Td(e){return function(){this.innerHTML=e}}function Nd(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function Ld(e){return arguments.length?this.each(e==null?Cd:(typeof e=="function"?Nd:Td)(e)):this.node().innerHTML}function Bd(){this.nextSibling&&this.parentNode.appendChild(this)}function Dd(){return this.each(Bd)}function Id(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Od(){return this.each(Id)}function Fd(e){var t=typeof e=="function"?e:wa(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function Ud(){return null}function qd(e,t){var n=typeof e=="function"?e:wa(e),r=t==null?Ud:typeof t=="function"?t:rr(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Hd(){var e=this.parentNode;e&&e.removeChild(this)}function Wd(){return this.each(Hd)}function Vd(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function jd(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Gd(e){return this.select(e?jd:Vd)}function zd(e){return arguments.length?this.property("__data__",e):this.node().__data__}function Kd(e){return function(t){e.call(this,t,this.__data__)}}function Yd(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function Xd(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,a=t.length,i;n<a;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function Jd(e,t,n){return function(){var r=this.__on,a,i=Kd(t);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===e.type&&a.name===e.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=t;return}}this.addEventListener(e.type,i,n),a={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(a):this.__on=[a]}}function Qd(e,t,n){var r=Yd(e+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(a=0,d=o[l];a<i;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(o=t?Jd:Xd,a=0;a<i;++a)this.each(o(r[a],t,n));return this}function Ts(e,t,n){var r=ka(e),a=r.CustomEvent;typeof a=="function"?a=new a(t,n):(a=r.document.createEvent("Event"),n?(a.initEvent(t,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(t,!1,!1)),e.dispatchEvent(a)}function Zd(e,t){return function(){return Ts(this,e,t)}}function eu(e,t){return function(){return Ts(this,e,t.apply(this,arguments))}}function tu(e,t){return this.each((typeof t=="function"?eu:Zd)(e,t))}function*nu(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var Ns=[null];function Me(e,t){this._groups=e,this._parents=t}function Yt(){return new Me([[document.documentElement]],Ns)}function ru(){return this}Me.prototype=Yt.prototype={constructor:Me,select:Rc,selectAll:Nc,selectChild:Ic,selectChildren:qc,filter:Hc,data:Kc,enter:Wc,exit:Xc,join:Jc,merge:Qc,selection:ru,order:Zc,sort:ed,call:nd,nodes:rd,node:ad,size:id,empty:sd,each:od,attr:fd,style:gd,property:$d,classed:Pd,text:Ed,html:Ld,raise:Dd,lower:Od,append:Fd,insert:qd,remove:Wd,clone:Gd,datum:zd,on:Qd,dispatch:tu,[Symbol.iterator]:nu};function Ls(e){return typeof e=="string"?new Me([[document.querySelector(e)]],[document.documentElement]):new Me([[e]],Ns)}var au=0;function gi(){this._="@"+(++au).toString(36)}gi.prototype={constructor:gi,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Xt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function xn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function ut(){}var wt=.7,Wt=1/wt,Bt="\\s*([+-]?\\d+)\\s*",pn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",He="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",iu=/^#([0-9a-f]{3,8})$/,su=new RegExp(`^rgb\\(${Bt},${Bt},${Bt}\\)$`),ou=new RegExp(`^rgb\\(${He},${He},${He}\\)$`),lu=new RegExp(`^rgba\\(${Bt},${Bt},${Bt},${pn}\\)$`),cu=new RegExp(`^rgba\\(${He},${He},${He},${pn}\\)$`),du=new RegExp(`^hsl\\(${pn},${He},${He}\\)$`),uu=new RegExp(`^hsla\\(${pn},${He},${He},${pn}\\)$`),vi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Xt(ut,lt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:wi,formatHex:wi,formatHex8:pu,formatHsl:hu,formatRgb:Si,toString:Si});function wi(){return this.rgb().formatHex()}function pu(){return this.rgb().formatHex8()}function hu(){return Bs(this).formatHsl()}function Si(){return this.rgb().formatRgb()}function lt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=iu.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?$i(t):n===3?new we(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Mn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Mn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=su.exec(e))?new we(t[1],t[2],t[3],1):(t=ou.exec(e))?new we(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=lu.exec(e))?Mn(t[1],t[2],t[3],t[4]):(t=cu.exec(e))?Mn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=du.exec(e))?_i(t[1],t[2]/100,t[3]/100,1):(t=uu.exec(e))?_i(t[1],t[2]/100,t[3]/100,t[4]):vi.hasOwnProperty(e)?$i(vi[e]):e==="transparent"?new we(NaN,NaN,NaN,0):null}function $i(e){return new we(e>>16&255,e>>8&255,e&255,1)}function Mn(e,t,n,r){return r<=0&&(e=t=n=NaN),new we(e,t,n,r)}function _a(e){return e instanceof ut||(e=lt(e)),e?(e=e.rgb(),new we(e.r,e.g,e.b,e.opacity)):new we}function Un(e,t,n,r){return arguments.length===1?_a(e):new we(e,t,n,r??1)}function we(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Xt(we,Un,xn(ut,{brighter(e){return e=e==null?Wt:Math.pow(Wt,e),new we(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?wt:Math.pow(wt,e),new we(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new we(yt(this.r),yt(this.g),yt(this.b),qn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:ki,formatHex:ki,formatHex8:fu,formatRgb:xi,toString:xi}));function ki(){return`#${bt(this.r)}${bt(this.g)}${bt(this.b)}`}function fu(){return`#${bt(this.r)}${bt(this.g)}${bt(this.b)}${bt((isNaN(this.opacity)?1:this.opacity)*255)}`}function xi(){const e=qn(this.opacity);return`${e===1?"rgb(":"rgba("}${yt(this.r)}, ${yt(this.g)}, ${yt(this.b)}${e===1?")":`, ${e})`}`}function qn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function yt(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function bt(e){return e=yt(e),(e<16?"0":"")+e.toString(16)}function _i(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Ie(e,t,n,r)}function Bs(e){if(e instanceof Ie)return new Ie(e.h,e.s,e.l,e.opacity);if(e instanceof ut||(e=lt(e)),!e)return new Ie;if(e instanceof Ie)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,a=Math.min(t,n,r),i=Math.max(t,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(t===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-t)/o+2:s=(t-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new Ie(s,o,l,e.opacity)}function Ds(e,t,n,r){return arguments.length===1?Bs(e):new Ie(e,t,n,r??1)}function Ie(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(Ie,Ds,xn(ut,{brighter(e){return e=e==null?Wt:Math.pow(Wt,e),new Ie(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?wt:Math.pow(wt,e),new Ie(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,a=2*n-r;return new we(gr(e>=240?e-240:e+120,a,r),gr(e,a,r),gr(e<120?e+240:e-120,a,r),this.opacity)},clamp(){return new Ie(Pi(this.h),Rn(this.s),Rn(this.l),qn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=qn(this.opacity);return`${e===1?"hsl(":"hsla("}${Pi(this.h)}, ${Rn(this.s)*100}%, ${Rn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Pi(e){return e=(e||0)%360,e<0?e+360:e}function Rn(e){return Math.max(0,Math.min(1,e||0))}function gr(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Is=Math.PI/180,Os=180/Math.PI,Hn=18,Fs=.96422,Us=1,qs=.82521,Hs=4/29,Dt=6/29,Ws=3*Dt*Dt,mu=Dt*Dt*Dt;function Vs(e){if(e instanceof We)return new We(e.l,e.a,e.b,e.opacity);if(e instanceof Xe)return zs(e);e instanceof we||(e=_a(e));var t=$r(e.r),n=$r(e.g),r=$r(e.b),a=vr((.2225045*t+.7168786*n+.0606169*r)/Us),i,s;return t===n&&n===r?i=s=a:(i=vr((.4360747*t+.3850649*n+.1430804*r)/Fs),s=vr((.0139322*t+.0971045*n+.7141733*r)/qs)),new We(116*a-16,500*(i-a),200*(a-s),e.opacity)}function js(e,t,n,r){return arguments.length===1?Vs(e):new We(e,t,n,r??1)}function We(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Xt(We,js,xn(ut,{brighter(e){return new We(this.l+Hn*(e??1),this.a,this.b,this.opacity)},darker(e){return new We(this.l-Hn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Fs*wr(t),e=Us*wr(e),n=qs*wr(n),new we(Sr(3.1338561*t-1.6168667*e-.4906146*n),Sr(-.9787684*t+1.9161415*e+.033454*n),Sr(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function vr(e){return e>mu?Math.pow(e,1/3):e/Ws+Hs}function wr(e){return e>Dt?e*e*e:Ws*(e-Hs)}function Sr(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function $r(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function bu(e){if(e instanceof Xe)return new Xe(e.h,e.c,e.l,e.opacity);if(e instanceof We||(e=Vs(e)),e.a===0&&e.b===0)return new Xe(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Os;return new Xe(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function Gs(e,t,n,r){return arguments.length===1?bu(e):new Xe(e,t,n,r??1)}function Xe(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function zs(e){if(isNaN(e.h))return new We(e.l,0,0,e.opacity);var t=e.h*Is;return new We(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Xt(Xe,Gs,xn(ut,{brighter(e){return new Xe(this.h,this.c,this.l+Hn*(e??1),this.opacity)},darker(e){return new Xe(this.h,this.c,this.l-Hn*(e??1),this.opacity)},rgb(){return zs(this).rgb()}}));var Ks=-.14861,Pa=1.78277,Aa=-.29227,ar=-.90649,hn=1.97294,Ai=hn*ar,Mi=hn*Pa,Ri=Pa*Aa-ar*Ks;function yu(e){if(e instanceof gt)return new gt(e.h,e.s,e.l,e.opacity);e instanceof we||(e=_a(e));var t=e.r/255,n=e.g/255,r=e.b/255,a=(Ri*r+Ai*t-Mi*n)/(Ri+Ai-Mi),i=r-a,s=(hn*(n-a)-Aa*i)/ar,o=Math.sqrt(s*s+i*i)/(hn*a*(1-a)),l=o?Math.atan2(s,i)*Os-120:NaN;return new gt(l<0?l+360:l,o,a,e.opacity)}function Wn(e,t,n,r){return arguments.length===1?yu(e):new gt(e,t,n,r??1)}function gt(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Xt(gt,Wn,xn(ut,{brighter(e){return e=e==null?Wt:Math.pow(Wt,e),new gt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?wt:Math.pow(wt,e),new gt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Is,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),a=Math.sin(e);return new we(255*(t+n*(Ks*r+Pa*a)),255*(t+n*(Aa*r+ar*a)),255*(t+n*(hn*r)),this.opacity)}}));var ir=e=>()=>e;function Ys(e,t){return function(n){return e+n*t}}function gu(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function vu(e,t){var n=t-e;return n?Ys(e,n>180||n<-180?n-360*Math.round(n/360):n):ir(isNaN(e)?t:e)}function wu(e){return(e=+e)==1?It:function(t,n){return n-t?gu(t,n,e):ir(isNaN(t)?n:t)}}function It(e,t){var n=t-e;return n?Ys(e,n):ir(isNaN(e)?t:e)}var fn=(function e(t){var n=wu(t);function r(a,i){var s=n((a=Un(a)).r,(i=Un(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=It(a.opacity,i.opacity);return function(d){return a.r=s(d),a.g=o(d),a.b=l(d),a.opacity=c(d),a+""}}return r.gamma=e,r})(1);function Xs(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=e[a]*(1-i)+t[a]*i;return r}}function Su(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $u(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=sr(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function Js(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Ne(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function Qs(e,t){var n={},r={},a;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(a in t)a in e?n[a]=sr(e[a],t[a]):r[a]=t[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var Fr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,kr=new RegExp(Fr.source,"g");function ku(e){return function(){return e}}function xu(e){return function(t){return e(t)+""}}function Ma(e,t){var n=Fr.lastIndex=kr.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(e=e+"",t=t+"";(r=Fr.exec(e))&&(a=kr.exec(t));)(i=a.index)>n&&(i=t.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:Ne(r,a)})),n=kr.lastIndex;return n<t.length&&(i=t.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?xu(l[0].x):ku(t):(t=l.length,function(c){for(var d=0,p;d<t;++d)o[(p=l[d]).i]=p.x(c);return o.join("")})}function sr(e,t){var n=typeof t,r;return t==null||n==="boolean"?ir(t):(n==="number"?Ne:n==="string"?(r=lt(t))?(t=r,fn):Ma:t instanceof lt?fn:t instanceof Date?Js:Su(t)?Xs:Array.isArray(t)?$u:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?Qs:Ne)(e,t)}function Zs(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var Ei=180/Math.PI,Ur={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function eo(e,t,n,r,a,i){var s,o,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),e*r<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(t,e)*Ei,skewX:Math.atan(l)*Ei,scaleX:s,scaleY:o}}var En;function _u(e){const t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Ur:eo(t.a,t.b,t.c,t.d,t.e,t.f)}function Pu(e){return e==null||(En||(En=document.createElementNS("http://www.w3.org/2000/svg","g")),En.setAttribute("transform",e),!(e=En.transform.baseVal.consolidate()))?Ur:(e=e.matrix,eo(e.a,e.b,e.c,e.d,e.e,e.f))}function to(e,t,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,d,p,f,u,b){if(c!==p||d!==f){var $=u.push("translate(",null,t,null,n);b.push({i:$-4,x:Ne(c,p)},{i:$-2,x:Ne(d,f)})}else(p||f)&&u.push("translate("+p+t+f+n)}function s(c,d,p,f){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),f.push({i:p.push(a(p)+"rotate(",null,r)-2,x:Ne(c,d)})):d&&p.push(a(p)+"rotate("+d+r)}function o(c,d,p,f){c!==d?f.push({i:p.push(a(p)+"skewX(",null,r)-2,x:Ne(c,d)}):d&&p.push(a(p)+"skewX("+d+r)}function l(c,d,p,f,u,b){if(c!==p||d!==f){var $=u.push(a(u)+"scale(",null,",",null,")");b.push({i:$-4,x:Ne(c,p)},{i:$-2,x:Ne(d,f)})}else(p!==1||f!==1)&&u.push(a(u)+"scale("+p+","+f+")")}return function(c,d){var p=[],f=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,p,f),s(c.rotate,d.rotate,p,f),o(c.skewX,d.skewX,p,f),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,p,f),c=d=null,function(u){for(var b=-1,$=f.length,g;++b<$;)p[(g=f[b]).i]=g.x(u);return p.join("")}}}var no=to(_u,"px, ","px)","deg)"),ro=to(Pu,", ",")",")"),Au=1e-12;function Ci(e){return((e=Math.exp(e))+1/e)/2}function Mu(e){return((e=Math.exp(e))-1/e)/2}function Ru(e){return((e=Math.exp(2*e))-1)/(e+1)}(function e(t,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],d=s[0],p=s[1],f=s[2],u=d-o,b=p-l,$=u*u+b*b,g,v;if($<Au)v=Math.log(f/c)/t,g=function(W){return[o+W*u,l+W*b,c*Math.exp(t*W*v)]};else{var x=Math.sqrt($),S=(f*f-c*c+r*$)/(2*c*n*x),E=(f*f-c*c-r*$)/(2*f*n*x),A=Math.log(Math.sqrt(S*S+1)-S),T=Math.log(Math.sqrt(E*E+1)-E);v=(T-A)/t,g=function(W){var M=W*v,C=Ci(A),B=c/(n*x)*(C*Ru(t*M+A)-Mu(A));return[o+B*u,l+B*b,c*C/Ci(t*M+A)]}}return g.duration=Math.abs(v)*1e3*t/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return e(s,o,l)},a})(Math.SQRT2,2,4);function ao(e){return(function t(n){n=+n;function r(a,i){var s=e((a=Wn(a)).h,(i=Wn(i)).h),o=It(a.s,i.s),l=It(a.l,i.l),c=It(a.opacity,i.opacity);return function(d){return a.h=s(d),a.s=o(d),a.l=l(Math.pow(d,n)),a.opacity=c(d),a+""}}return r.gamma=t,r})(1)}ao(vu);ao(It);var Vt=0,tn=0,en=0,io=1e3,Vn,nn,jn=0,St=0,or=0,mn=typeof performance=="object"&&performance.now?performance:Date,so=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function lr(){return St||(so(Eu),St=mn.now()+or)}function Eu(){St=0}function Gn(){this._call=this._time=this._next=null}Gn.prototype=Ra.prototype={constructor:Gn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?lr():+n)+(t==null?0:+t),!this._next&&nn!==this&&(nn?nn._next=this:Vn=this,nn=this),this._call=e,this._time=n,qr()},stop:function(){this._call&&(this._call=null,this._time=1/0,qr())}};function Ra(e,t,n){var r=new Gn;return r.restart(e,t,n),r}function oo(){lr(),++Vt;for(var e=Vn,t;e;)(t=St-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Vt}function Ti(){St=(jn=mn.now())+or,Vt=tn=0;try{oo()}finally{Vt=0,Tu(),St=0}}function Cu(){var e=mn.now(),t=e-jn;t>io&&(or-=t,jn=e)}function Tu(){for(var e,t=Vn,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Vn=n);nn=e,qr(r)}function qr(e){if(!Vt){tn&&(tn=clearTimeout(tn));var t=e-St;t>24?(e<1/0&&(tn=setTimeout(Ti,Math.ceil(e-mn.now()-or)+1)),en&&(en=clearInterval(en))):(en||(jn=mn.now(),en=setInterval(Cu,io)),Vt=1,so(Ti))}}function Hr(e,t,n){var r=new Gn;return t=t==null?0:+t,r.restart(a=>{r.stop(),e(a+t)},t,n),r}function Wr(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Ea=3;(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Ea);(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Ea);(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Ea);function zn(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Ca=1.70158;(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Ca);(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Ca);(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Ca);var jt=2*Math.PI,Ta=1,Na=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=jt);function a(i){return t*zn(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return e(i,n*jt)},a.period=function(i){return e(t,i)},a})(Ta,Na);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=jt);function a(i){return 1-t*zn(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return e(i,n*jt)},a.period=function(i){return e(t,i)},a})(Ta,Na);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=jt);function a(i){return((i=i*2-1)<0?t*zn(-i)*Math.sin((r-i)/n):2-t*zn(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return e(i,n*jt)},a.period=function(i){return e(t,i)},a})(Ta,Na);var Nu=va("start","end","cancel","interrupt"),Lu=[],lo=0,Ni=1,Vr=2,Ln=3,Li=4,jr=5,Bn=6;function cr(e,t,n,r,a,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;Bu(e,n,{name:t,index:r,group:a,on:Nu,tween:Lu,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:lo})}function La(e,t){var n=qe(e,t);if(n.state>lo)throw new Error("too late; already scheduled");return n}function Ve(e,t){var n=qe(e,t);if(n.state>Ln)throw new Error("too late; already running");return n}function qe(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function Bu(e,t,n){var r=e.__transition,a;r[t]=n,n.timer=Ra(i,0,n.time);function i(c){n.state=Ni,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,p,f,u;if(n.state!==Ni)return l();for(d in r)if(u=r[d],u.name===n.name){if(u.state===Ln)return Hr(s);u.state===Li?(u.state=Bn,u.timer.stop(),u.on.call("interrupt",e,e.__data__,u.index,u.group),delete r[d]):+d<t&&(u.state=Bn,u.timer.stop(),u.on.call("cancel",e,e.__data__,u.index,u.group),delete r[d])}if(Hr(function(){n.state===Ln&&(n.state=Li,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Vr,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Vr){for(n.state=Ln,a=new Array(f=n.tween.length),d=0,p=-1;d<f;++d)(u=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(a[++p]=u);a.length=p+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=jr,1),p=-1,f=a.length;++p<f;)a[p].call(e,d);n.state===jr&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Bn,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function co(e,t){var n=e.__transition,r,a,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((r=n[s]).name!==t){i=!1;continue}a=r.state>Vr&&r.state<jr,r.state=Bn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[s]}i&&delete e.__transition}}function Du(e){return this.each(function(){co(this,e)})}function Iu(e,t){var n,r;return function(){var a=Ve(this,e),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===t){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function Ou(e,t,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=Ve(this,e),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:t,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===t){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function Fu(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=qe(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===e)return s.value;return null}return this.each((t==null?Iu:Ou)(n,e,t))}function Ba(e,t,n){var r=e._id;return e.each(function(){var a=Ve(this,r);(a.value||(a.value={}))[t]=n.apply(this,arguments)}),function(a){return qe(a,r).value[t]}}function uo(e,t){var n;return(typeof t=="number"?Ne:t instanceof lt?fn:(n=lt(t))?(t=n,fn):Ma)(e,t)}function Uu(e){return function(){this.removeAttribute(e)}}function qu(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Hu(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttribute(e);return s===a?null:s===r?i:i=t(r=s,n)}}function Wu(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===a?null:s===r?i:i=t(r=s,n)}}function Vu(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function ju(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function Gu(e,t){var n=kn(e),r=n==="transform"?ro:uo;return this.attrTween(e,typeof t=="function"?(n.local?ju:Vu)(n,r,Ba(this,"attr."+e,t)):t==null?(n.local?qu:Uu)(n):(n.local?Wu:Hu)(n,r,t))}function zu(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function Ku(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Yu(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Ku(e,i)),n}return a._value=t,a}function Xu(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&zu(e,i)),n}return a._value=t,a}function Ju(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=kn(e);return this.tween(n,(r.local?Yu:Xu)(r,t))}function Qu(e,t){return function(){La(this,e).delay=+t.apply(this,arguments)}}function Zu(e,t){return t=+t,function(){La(this,e).delay=t}}function ep(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Qu:Zu)(t,e)):qe(this.node(),t).delay}function tp(e,t){return function(){Ve(this,e).duration=+t.apply(this,arguments)}}function np(e,t){return t=+t,function(){Ve(this,e).duration=t}}function rp(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?tp:np)(t,e)):qe(this.node(),t).duration}function ap(e,t){if(typeof t!="function")throw new Error;return function(){Ve(this,e).ease=t}}function ip(e){var t=this._id;return arguments.length?this.each(ap(t,e)):qe(this.node(),t).ease}function sp(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;Ve(this,e).ease=n}}function op(e){if(typeof e!="function")throw new Error;return this.each(sp(this._id,e))}function lp(e){typeof e!="function"&&(e=$a(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new Je(r,this._parents,this._name,this._id)}function cp(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=t[o],c=n[o],d=l.length,p=s[o]=new Array(d),f,u=0;u<d;++u)(f=l[u]||c[u])&&(p[u]=f);for(;o<r;++o)s[o]=t[o];return new Je(s,this._parents,this._name,this._id)}function dp(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function up(e,t,n){var r,a,i=dp(t)?La:Ve;return function(){var s=i(this,e),o=s.on;o!==r&&(a=(r=o).copy()).on(t,n),s.on=a}}function pp(e,t){var n=this._id;return arguments.length<2?qe(this.node(),n).on.on(e):this.each(up(n,e,t))}function hp(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function fp(){return this.on("end.remove",hp(this._id))}function mp(e){var t=this._name,n=this._id;typeof e!="function"&&(e=rr(e));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),d,p,f=0;f<l;++f)(d=o[f])&&(p=e.call(d,d.__data__,f,o))&&("__data__"in d&&(p.__data__=d.__data__),c[f]=p,cr(c[f],t,n,f,c,qe(d,n)));return new Je(i,this._parents,t,n)}function bp(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Sa(e));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,d,p=0;p<c;++p)if(d=l[p]){for(var f=e.call(d,d.__data__,p,l),u,b=qe(d,n),$=0,g=f.length;$<g;++$)(u=f[$])&&cr(u,t,n,$,f,b);i.push(f),s.push(d)}return new Je(i,s,t,n)}var yp=Yt.prototype.constructor;function gp(){return new yp(this._groups,this._parents)}function vp(e,t){var n,r,a;return function(){var i=vt(this,e),s=(this.style.removeProperty(e),vt(this,e));return i===s?null:i===n&&s===r?a:a=t(n=i,r=s)}}function po(e){return function(){this.style.removeProperty(e)}}function wp(e,t,n){var r,a=n+"",i;return function(){var s=vt(this,e);return s===a?null:s===r?i:i=t(r=s,n)}}function Sp(e,t,n){var r,a,i;return function(){var s=vt(this,e),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(e),vt(this,e))),s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o))}}function $p(e,t){var n,r,a,i="style."+t,s="end."+i,o;return function(){var l=Ve(this,e),c=l.on,d=l.value[i]==null?o||(o=po(t)):void 0;(c!==n||a!==d)&&(r=(n=c).copy()).on(s,a=d),l.on=r}}function kp(e,t,n){var r=(e+="")=="transform"?no:uo;return t==null?this.styleTween(e,vp(e,r)).on("end.style."+e,po(e)):typeof t=="function"?this.styleTween(e,Sp(e,r,Ba(this,"style."+e,t))).each($p(this._id,e)):this.styleTween(e,wp(e,r,t),n).on("end.style."+e,null)}function xp(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function _p(e,t,n){var r,a;function i(){var s=t.apply(this,arguments);return s!==a&&(r=(a=s)&&xp(e,s,n)),r}return i._value=t,i}function Pp(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,_p(e,t,n??""))}function Ap(e){return function(){this.textContent=e}}function Mp(e){return function(){var t=e(this);this.textContent=t??""}}function Rp(e){return this.tween("text",typeof e=="function"?Mp(Ba(this,"text",e)):Ap(e==null?"":e+""))}function Ep(e){return function(t){this.textContent=e.call(this,t)}}function Cp(e){var t,n;function r(){var a=e.apply(this,arguments);return a!==n&&(t=(n=a)&&Ep(a)),t}return r._value=e,r}function Tp(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Cp(e))}function Np(){for(var e=this._name,t=this._id,n=ho(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=qe(l,t);cr(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Je(r,this._parents,e,n)}function Lp(){var e,t,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=Ve(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(o),t._.interrupt.push(o),t._.end.push(l)),c.on=t}),a===0&&i()})}var Bp=0;function Je(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function ho(){return++Bp}var Ke=Yt.prototype;Je.prototype={constructor:Je,select:mp,selectAll:bp,selectChild:Ke.selectChild,selectChildren:Ke.selectChildren,filter:lp,merge:cp,selection:gp,transition:Np,call:Ke.call,nodes:Ke.nodes,node:Ke.node,size:Ke.size,empty:Ke.empty,each:Ke.each,on:pp,attr:Gu,attrTween:Ju,style:kp,styleTween:Pp,text:Rp,textTween:Tp,remove:fp,tween:Fu,delay:ep,duration:rp,ease:ip,easeVarying:op,end:Lp,[Symbol.iterator]:Ke[Symbol.iterator]};var Dp={time:null,delay:0,duration:250,ease:Wr};function Ip(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function Op(e){var t,n;e instanceof Je?(t=e._id,e=e._name):(t=ho(),(n=Dp).time=lr(),e=e==null?null:e+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&cr(l,e,t,c,s,n||Ip(l,t));return new Je(r,this._parents,e,t)}Yt.prototype.interrupt=Du;Yt.prototype.transition=Op;const rn=Math.PI,Gr=2*rn,ht=1e-6,Fp=Gr-ht;function fo(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Up(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return fo;const n=10**t;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function mo(e,t,n,r){return e===n&&t===r}function qp(e){const t=Math.floor(e);if(!(t<=15))return mo;const n=10**t,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class bo{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?fo:Up(t),this._equal=t==null?mo:qp(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,a){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(t,n,r,a,i,s){this._append`C${+t},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(t,n,r,a,i){if(t=+t,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-t,c=a-n,d=s-t,p=o-n,f=d*d+p*p;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(f>ht)if(!(Math.abs(p*l-c*d)>ht)||!i)this._append`L${this._x1=t},${this._y1=n}`;else{let u=r-s,b=a-o,$=l*l+c*c,g=u*u+b*b,v=Math.sqrt($),x=Math.sqrt(f),S=i*Math.tan((rn-Math.acos(($+f-g)/(2*v*x)))/2),E=S/x,A=S/v;Math.abs(E-1)>ht&&this._append`L${t+E*d},${n+E*p}`,this._append`A${i},${i},0,0,${+(p*u>d*b)},${this._x1=t+A*l},${this._y1=n+A*c}`}}arc(t,n,r,a,i,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=t+o,d=n+l,p=1^s,f=s?a-i:i-a;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>ht||Math.abs(this._y1-d)>ht)&&this._append`L${c},${d}`,!!r){if(f<0&&(f=f%Gr+Gr),f>Fp)this._append`A${r},${r},0,1,${p},${t-o},${n-l}A${r},${r},0,1,${p},${this._x1=c},${this._y1=d}`;else if(f>ht){const u=t+r*Math.cos(i),b=n+r*Math.sin(i);if(f>=rn&&this._equal(c,d,u,b)){f/=2;let $=a+f;this._append`A${r},${r},0,${+(f>=rn)},${p},${t+r*Math.cos($)},${n+r*Math.sin($)}`}this._append`A${r},${r},0,${+(f>=rn)},${p},${this._x1=u},${this._y1=b}`}}}rect(t,n,r,a){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function Hp(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Kn(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Gt(e){return e=Kn(Math.abs(e)),e?e[1]:NaN}function Wp(e,t){return function(n,r){for(var a=n.length,i=[],s=0,o=e[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=e[s=(s+1)%e.length];return i.reverse().join(t)}}function Vp(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var jp=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function bn(e){if(!(t=jp.exec(e)))throw new Error("invalid format: "+e);var t;return new dr({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}bn.prototype=dr.prototype;function dr(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}dr.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function Gp(e){e:for(var t=e.length,n=1,r=-1,a;n<t;++n)switch(e[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(a+1):e}var Yn;function zp(e,t){var n=Kn(e,t);if(!n)return Yn=void 0,e.toPrecision(t);var r=n[0],a=n[1],i=a-(Yn=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+Kn(e,Math.max(0,t+i-1))[0]}function Bi(e,t){var n=Kn(e,t);if(!n)return e+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var Di={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:Hp,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>Bi(e*100,t),r:Bi,s:zp,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function Ii(e){return e}var Oi=Array.prototype.map,Fi=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function yo(e){var t=e.grouping===void 0||e.thousands===void 0?Ii:Wp(Oi.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",a=e.decimal===void 0?".":e.decimal+"",i=e.numerals===void 0?Ii:Vp(Oi.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",o=e.minus===void 0?"−":e.minus+"",l=e.nan===void 0?"NaN":e.nan+"";function c(p,f){p=bn(p);var u=p.fill,b=p.align,$=p.sign,g=p.symbol,v=p.zero,x=p.width,S=p.comma,E=p.precision,A=p.trim,T=p.type;T==="n"?(S=!0,T="g"):Di[T]||(E===void 0&&(E=12),A=!0,T="g"),(v||u==="0"&&b==="=")&&(v=!0,u="0",b="=");var W=(f&&f.prefix!==void 0?f.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(T)?"0"+T.toLowerCase():""),M=(g==="$"?r:/[%p]/.test(T)?s:"")+(f&&f.suffix!==void 0?f.suffix:""),C=Di[T],B=/[defgprs%]/.test(T);E=E===void 0?6:/[gprs]/.test(T)?Math.max(1,Math.min(21,E)):Math.max(0,Math.min(20,E));function U(P){var O=W,ee=M,R,L,N;if(T==="c")ee=C(P)+ee,P="";else{P=+P;var k=P<0||1/P<0;if(P=isNaN(P)?l:C(Math.abs(P),E),A&&(P=Gp(P)),k&&+P==0&&$!=="+"&&(k=!1),O=(k?$==="("?$:o:$==="-"||$==="("?"":$)+O,ee=(T==="s"&&!isNaN(P)&&Yn!==void 0?Fi[8+Yn/3]:"")+ee+(k&&$==="("?")":""),B){for(R=-1,L=P.length;++R<L;)if(N=P.charCodeAt(R),48>N||N>57){ee=(N===46?a+P.slice(R+1):P.slice(R))+ee,P=P.slice(0,R);break}}}S&&!v&&(P=t(P,1/0));var D=O.length+P.length+ee.length,y=D<x?new Array(x-D+1).join(u):"";switch(S&&v&&(P=t(y+P,y.length?x-ee.length:1/0),y=""),b){case"<":P=O+P+ee+y;break;case"=":P=O+y+P+ee;break;case"^":P=y.slice(0,D=y.length>>1)+O+P+ee+y.slice(D);break;default:P=y+O+P+ee;break}return i(P)}return U.toString=function(){return p+""},U}function d(p,f){var u=Math.max(-8,Math.min(8,Math.floor(Gt(f)/3)))*3,b=Math.pow(10,-u),$=c((p=bn(p),p.type="f",p),{suffix:Fi[8+u/3]});return function(g){return $(b*g)}}return{format:c,formatPrefix:d}}var Cn,Da,Ia;go({thousands:",",grouping:[3],currency:["$",""]});function go(e){return Cn=yo(e),Da=Cn.format,Ia=Cn.formatPrefix,Cn}function vo(e){return Math.max(0,-Gt(Math.abs(e)))}function wo(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Gt(t)/3)))*3-Gt(Math.abs(e)))}function So(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Gt(t)-Gt(e))+1}function Oa(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}const zr=Symbol("implicit");function Fa(){var e=new Dr,t=[],n=[],r=zr;function a(i){let s=e.get(i);if(s===void 0){if(r!==zr)return r;e.set(i,s=t.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return t.slice();t=[],e=new Dr;for(const s of i)e.has(s)||e.set(s,t.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return Fa(t,n).unknown(r)},Oa.apply(a,arguments),a}function Ua(){var e=Fa().unknown(void 0),t=e.domain,n=e.range,r=0,a=1,i,s,o=!1,l=0,c=0,d=.5;delete e.unknown;function p(){var f=t().length,u=a<r,b=u?a:r,$=u?r:a;i=($-b)/Math.max(1,f-l+c*2),o&&(i=Math.floor(i)),b+=($-b-i*(f-l))*d,s=i*(1-l),o&&(b=Math.round(b),s=Math.round(s));var g=xs(f).map(function(v){return b+i*v});return n(u?g.reverse():g)}return e.domain=function(f){return arguments.length?(t(f),p()):t()},e.range=function(f){return arguments.length?([r,a]=f,r=+r,a=+a,p()):[r,a]},e.rangeRound=function(f){return[r,a]=f,r=+r,a=+a,o=!0,p()},e.bandwidth=function(){return s},e.step=function(){return i},e.round=function(f){return arguments.length?(o=!!f,p()):o},e.padding=function(f){return arguments.length?(l=Math.min(1,c=+f),p()):l},e.paddingInner=function(f){return arguments.length?(l=Math.min(1,f),p()):l},e.paddingOuter=function(f){return arguments.length?(c=+f,p()):c},e.align=function(f){return arguments.length?(d=Math.max(0,Math.min(1,f)),p()):d},e.copy=function(){return Ua(t(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(d)},Oa.apply(p(),arguments)}function $o(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return $o(t())},e}function Kr(){return $o(Ua.apply(null,arguments).paddingInner(1))}function Kp(e){return function(){return e}}function Yp(e){return+e}var Ui=[0,1];function Tt(e){return e}function Yr(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:Kp(isNaN(t)?NaN:.5)}function Xp(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function Jp(e,t,n){var r=e[0],a=e[1],i=t[0],s=t[1];return a<r?(r=Yr(a,r),i=n(s,i)):(r=Yr(r,a),i=n(i,s)),function(o){return i(r(o))}}function Qp(e,t,n){var r=Math.min(e.length,t.length)-1,a=new Array(r),i=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)a[s]=Yr(e[s],e[s+1]),i[s]=n(t[s],t[s+1]);return function(o){var l=Br(e,o,1,r)-1;return i[l](a[l](o))}}function Zp(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function eh(){var e=Ui,t=Ui,n=sr,r,a,i,s=Tt,o,l,c;function d(){var f=Math.min(e.length,t.length);return s!==Tt&&(s=Xp(e[0],e[f-1])),o=f>2?Qp:Jp,l=c=null,p}function p(f){return f==null||isNaN(f=+f)?i:(l||(l=o(e.map(r),t,n)))(r(s(f)))}return p.invert=function(f){return s(a((c||(c=o(t,e.map(r),Ne)))(f)))},p.domain=function(f){return arguments.length?(e=Array.from(f,Yp),d()):e.slice()},p.range=function(f){return arguments.length?(t=Array.from(f),d()):t.slice()},p.rangeRound=function(f){return t=Array.from(f),n=Zs,d()},p.clamp=function(f){return arguments.length?(s=f?!0:Tt,d()):s!==Tt},p.interpolate=function(f){return arguments.length?(n=f,d()):n},p.unknown=function(f){return arguments.length?(i=f,p):i},function(f,u){return r=f,a=u,d()}}function th(){return eh()(Tt,Tt)}function ko(e,t,n,r){var a=ks(e,t,n),i;switch(r=bn(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(i=wo(a,s))&&(r.precision=i),Ia(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=So(a,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=vo(a))&&(r.precision=i-(r.type==="%")*2);break}}return Da(r)}function nh(e){var t=e.domain;return e.ticks=function(n){var r=t();return $s(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var a=t();return ko(a[0],a[a.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);d-- >0;){if(c=On(s,o,n),c===l)return r[a]=s,r[i]=o,t(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return e},e}function qa(){var e=th();return e.copy=function(){return Zp(e,qa())},Oa.apply(e,arguments),nh(e)}function ve(e){return function(){return e}}const qi=1e-12;function xo(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new bo(t)}function _o(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Po(e){this._context=e}Po.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function Ha(e){return new Po(e)}function Ao(e){return e[0]}function Mo(e){return e[1]}function Wa(e,t){var n=ve(!0),r=null,a=Ha,i=null,s=xo(o);e=typeof e=="function"?e:e===void 0?Ao:ve(e),t=typeof t=="function"?t:t===void 0?Mo:ve(t);function o(l){var c,d=(l=_o(l)).length,p,f=!1,u;for(r==null&&(i=a(u=s())),c=0;c<=d;++c)!(c<d&&n(p=l[c],c,l))===f&&((f=!f)?i.lineStart():i.lineEnd()),f&&i.point(+e(p,c,l),+t(p,c,l));if(u)return i=null,u+""||null}return o.x=function(l){return arguments.length?(e=typeof l=="function"?l:ve(+l),o):e},o.y=function(l){return arguments.length?(t=typeof l=="function"?l:ve(+l),o):t},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:ve(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function Ro(e,t,n){var r=null,a=ve(!0),i=null,s=Ha,o=null,l=xo(c);e=typeof e=="function"?e:e===void 0?Ao:ve(+e),t=typeof t=="function"?t:ve(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?Mo:ve(+n);function c(p){var f,u,b,$=(p=_o(p)).length,g,v=!1,x,S=new Array($),E=new Array($);for(i==null&&(o=s(x=l())),f=0;f<=$;++f){if(!(f<$&&a(g=p[f],f,p))===v)if(v=!v)u=f,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),b=f-1;b>=u;--b)o.point(S[b],E[b]);o.lineEnd(),o.areaEnd()}v&&(S[f]=+e(g,f,p),E[f]=+t(g,f,p),o.point(r?+r(g,f,p):S[f],n?+n(g,f,p):E[f]))}if(x)return o=null,x+""||null}function d(){return Wa().defined(a).curve(s).context(i)}return c.x=function(p){return arguments.length?(e=typeof p=="function"?p:ve(+p),r=null,c):e},c.x0=function(p){return arguments.length?(e=typeof p=="function"?p:ve(+p),c):e},c.x1=function(p){return arguments.length?(r=p==null?null:typeof p=="function"?p:ve(+p),c):r},c.y=function(p){return arguments.length?(t=typeof p=="function"?p:ve(+p),n=null,c):t},c.y0=function(p){return arguments.length?(t=typeof p=="function"?p:ve(+p),c):t},c.y1=function(p){return arguments.length?(n=p==null?null:typeof p=="function"?p:ve(+p),c):n},c.lineX0=c.lineY0=function(){return d().x(e).y(t)},c.lineY1=function(){return d().x(e).y(n)},c.lineX1=function(){return d().x(r).y(t)},c.defined=function(p){return arguments.length?(a=typeof p=="function"?p:ve(!!p),c):a},c.curve=function(p){return arguments.length?(s=p,i!=null&&(o=s(i)),c):s},c.context=function(p){return arguments.length?(p==null?i=o=null:o=s(i=p),c):i},c}function Xn(){}function Hi(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function Va(e){this._context=e}Va.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Hi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Hi(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function Eo(e,t){this._basis=new Va(e),this._beta=t}Eo.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],a=t[0],i=e[n]-r,s=t[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(r+l*i),this._beta*t[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};(function e(t){function n(r){return t===1?new Va(r):new Eo(r,t)}return n.beta=function(r){return e(+r)},n})(.85);function Jn(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function ja(e,t){this._context=e,this._k=(1-t)/6}ja.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:Jn(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:Jn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ja(r,t)}return n.tension=function(r){return e(+r)},n})(0);function Ga(e,t){this._context=e,this._k=(1-t)/6}Ga.prototype={areaStart:Xn,areaEnd:Xn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Jn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new Ga(r,t)}return n.tension=function(r){return e(+r)},n})(0);function za(e,t){this._context=e,this._k=(1-t)/6}za.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Jn(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new za(r,t)}return n.tension=function(r){return e(+r)},n})(0);function Ka(e,t,n){var r=e._x1,a=e._y1,i=e._x2,s=e._y2;if(e._l01_a>qi){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,l=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/l,a=(a*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/l}if(e._l23_a>qi){var c=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,d=3*e._l23_a*(e._l23_a+e._l12_a);i=(i*c+e._x1*e._l23_2a-t*e._l12_2a)/d,s=(s*c+e._y1*e._l23_2a-n*e._l12_2a)/d}e._context.bezierCurveTo(r,a,i,s,e._x2,e._y2)}function Co(e,t){this._context=e,this._alpha=t}Co.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:Ka(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Co(r,t):new ja(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function To(e,t){this._context=e,this._alpha=t}To.prototype={areaStart:Xn,areaEnd:Xn,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Ka(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new To(r,t):new Ga(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function No(e,t){this._context=e,this._alpha=t}No.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Ka(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new No(r,t):new za(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Wi(e){return e<0?-1:1}function Vi(e,t,n){var r=e._x1-e._x0,a=t-e._x1,i=(e._y1-e._y0)/(r||a<0&&-0),s=(n-e._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(Wi(i)+Wi(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function ji(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function xr(e,t,n){var r=e._x0,a=e._y0,i=e._x1,s=e._y1,o=(i-r)/3;e._context.bezierCurveTo(r+o,a+o*t,i-o,s-o*n,i,s)}function Qn(e){this._context=e}Qn.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:xr(this,this._t0,ji(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,xr(this,ji(this,n=Vi(this,e,t)),n);break;default:xr(this,this._t0,n=Vi(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};Object.create(Qn.prototype).point=function(e,t){Qn.prototype.point.call(this,t,e)};function Xr(e){return new Qn(e)}function Nt(e,t,n){this.k=e,this.x=t,this.y=n}Nt.prototype={constructor:Nt,scale:function(e){return e===1?this:new Nt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Nt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Nt.prototype;const rh=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:dr,InternMap:Dr,Path:bo,ZoomTransform:Nt,area:Ro,ascending:ln,axisLeft:_s,bisect:Br,bisectRight:Br,bisector:ga,color:lt,creator:wa,cubehelix:Wn,curveLinear:Ha,curveMonotoneX:Xr,descending:Ss,dispatch:va,easeCubic:Wr,easeCubicInOut:Wr,get format(){return Da},formatDefaultLocale:go,formatLocale:yo,get formatPrefix(){return Ia},formatSpecifier:bn,hcl:Gs,hsl:Ds,interpolate:sr,interpolateDate:Js,interpolateNumber:Ne,interpolateNumberArray:Xs,interpolateObject:Qs,interpolateRgb:fn,interpolateRound:Zs,interpolateString:Ma,interpolateTransformCss:no,interpolateTransformSvg:ro,interrupt:co,lab:js,line:Wa,matcher:$a,namespace:kn,namespaces:Or,now:lr,precisionFixed:vo,precisionPrefix:wo,precisionRound:So,range:xs,rgb:Un,scaleBand:Ua,scaleImplicit:zr,scaleLinear:qa,scaleOrdinal:Fa,scalePoint:Kr,select:Ls,selection:Yt,selector:rr,selectorAll:Sa,style:vt,tickFormat:ko,tickIncrement:On,tickStep:ks,ticks:$s,timeout:Hr,timer:Ra,timerFlush:oo,window:ka},Symbol.toStringTag,{value:"Module"}));function pt(e){const t=Number(e);return Number.isFinite(t)?t:0}function Gi(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!t)return null;let n=Number(t[1]);const r=Number(t[2]),a=Number(t[3]||0),i=(t[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function ah(e){var p;if(!e)return null;const t=e.scheduledAt??e.startTime??e.dateTime??e.date??e.matchDate;if(t&&typeof t=="object"){if(typeof t.toDate=="function"){const f=t.toDate();return isNaN((p=f==null?void 0:f.getTime)==null?void 0:p.call(f))?null:f}if(typeof t.seconds=="number"){const f=new Date(t.seconds*1e3);return isNaN(f.getTime())?null:f}}const n=String(t||"").trim();if(!n)return null;const r=String(e.time??e.matchTime??"").trim(),a=Gi(r),i=Gi(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const f=new Date(n);if(!isNaN(f.getTime()))return f}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&d.setHours(9,0,0,0),d)}function Oe(e){if(!e)return"UPCOMING";const t=String(e.matchStatus||e.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(t))return"LIVE";if(/CANCEL/.test(t))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(t))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(t))return e.result&&!/CANCEL/i.test(String(e.result))?"COMPLETED":"UPCOMING";const n=[t,e.result,e.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(e.ourScore||"").trim()&&String(e.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function yn(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Lo(e){if(!e)return null;const t=Oe(e);if(t==="CANCELLED"||t==="UPCOMING"||t==="LIVE")return null;const n=String(e.opponent||"").trim().toUpperCase(),r=d=>{const p=String(d||"").trim().toUpperCase();if(!p)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(p))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(p))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(p)||n&&p.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(p)&&!/\bRDM\b/.test(p))return"LOSS";const f=p.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(f){const u=f[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!u||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(u)?"WIN":"LOSS"}return null},a=r(e.result);if(a)return a;const i=r(e.status||e.matchStatus);if(i)return i;const s=String(e.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=yn(e.ourScore),c=yn(e.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Bo(e){const t=Array.isArray(e)?e:[],n={ALL:t.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];t.forEach((S,E)=>{var W;const A=Oe(S);A==="LIVE"?n.LIVE++:A==="COMPLETED"?n.COMPLETED++:A==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const T=Lo(S);if(T==="WIN"?r++:T==="LOSS"?a++:T==="TIE"?i++:T==="NO_RESULT"&&s++,T==="WIN"||T==="LOSS"||T==="TIE"||T==="NO_RESULT"){const M=ah(S),C=(M==null?void 0:M.getTime())||Number(S.createdMs||0)||t.length-E,B=String(S.date||S.matchDate||"").trim();let U="";if(M&&!isNaN(M.getTime()))U=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(B)U=B;else if(S.updatedAt&&typeof S.updatedAt.toDate=="function"){const O=S.updatedAt.toDate();isNaN((W=O==null?void 0:O.getTime)==null?void 0:W.call(O))||(U=O.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(S.createdMs||0)>0&&(U=new Date(Number(S.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const P=T==="WIN"?"W":T==="LOSS"?"L":T==="TIE"?"T":"NR";l.push({code:P,outcome:T,ts:C,date:B,dateLabel:U||"Result logged",opponent:String(S.opponent||"Opponent").trim()||"Opponent",venue:String(S.venueName||S.venue||"").trim(),potm:String(S.potm||"").trim(),ourScore:String(S.ourScore||"").trim(),oppScore:String(S.oppScore||"").trim(),result:String(S.result||S.margin||S.note||"").trim()})}if(A==="COMPLETED"||A==="LIVE"){const M=yn(S.ourScore);M&&M.runs>=0&&String(S.ourScore||"").trim()&&(!o||M.runs>o.runs||M.runs===o.runs&&(M.wickets??99)<(o.wickets??99))&&(o={runs:M.runs,wickets:M.wickets,display:String(S.ourScore).trim(),opponent:S.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+a+i,p=d>0?d:c>s?c-s:0,f=p>0?Math.round(r/p*1e3)/10:null,u=f===null?"—":Number.isInteger(f)?`${f}%`:`${f.toFixed(1)}%`;l.sort((S,E)=>E.ts-S.ts);let b=0;for(const S of l)if(S.outcome!=="NO_RESULT")if(S.outcome==="WIN")b++;else break;const $=l.slice(0,5);let g=0,v=0;const x=[...l.slice(0,8)].reverse().map((S,E)=>{S.outcome==="WIN"?(g++,v++):(S.outcome==="LOSS"||S.outcome==="TIE")&&v++;const A=v>0?Math.round(g/v*1e3)/10:g>0?100:50;return{...S,index:E+1,runningWinPct:A}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:d,winStreak:b,winPctNum:f,winPctText:u,highestScore:o,recentForm:$,recentTrend:x}}function Do(e){const t=(e||[]).filter(i=>{const s=Oe(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!t.length)return null;const n=t.find(i=>i.isBestMatch===!0||i.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(i.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:t.length};const a=t.map((i,s)=>{const o=yn(i.ourScore),l=yn(i.oppScore),d=Lo(i)==="WIN",p=(o==null?void 0:o.runs)||0,f=(l==null?void 0:l.runs)||0,u=p+f,b=o&&l?Math.abs(p-f):null,$=b!==null&&b<=15,g=d&&b!==null&&b>=40;let v=0;d&&(v+=1e3),v+=u,$&&(v+=120),g&&(v+=80),i.potm&&(v+=60),i.batting&&(v+=40),i.bowling&&(v+=40);let x="Top Logged Match Result";return d&&$?x="Thriller Victory · Narrow Margin Contest":d&&g?x="Commanding RDM Victory":d&&p>0?x=`RDM Victory · ${p} Runs Scored`:i.potm?x=`Standout Performance · POTM ${_(i.potm)}`:u>0&&(x=`High-Scoring Match · ${u} Combined Runs`),{match:i,pts:v,reason:x,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:t.length}}function Ya(e,t,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(e||[]).map(l=>{const c=(t||[]).filter(v=>v.playerId===l.id).reduce((v,x)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(E=>{v[E]=pt(v[E])+pt(x[E])}),v.highScore=Math.max(pt(v.highScore),pt(x.highScore)),v.strikeRate=Math.max(pt(v.strikeRate),pt(x.strikeRate));const S=pt(x.economy);return S>0&&(v.economy=v.economy>0?Math.min(v.economy,S):S),x.bestBowling&&(v.bestBowling=x.bestBowling),v},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=a(l.name),p=a(l.id),f=(n||[]).filter(v=>{const x=a(v.potm);return x&&(d&&x.includes(d)||p&&x.includes(p))}).length,u=(r||[]).filter(v=>{if(!/player of the match|potm/i.test(`${v.title||""} ${v.detail||""}`))return!1;const x=a(v.playerName);return x&&(d&&x.includes(d)||p&&x.includes(p))}).length,b=Math.max(f,u),$=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+b*30,g=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||b>0;return{p:l,s:c,potmCount:b,mvpPoints:$,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Io(e,t){const n=String(e||"").trim();if(!n||!Array.isArray(t)||!t.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=t.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=t.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function gn(e=1,t="Player of the Match"){const n=Number(e)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${h(t)}" aria-label="${h(t)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${h(String(e))}×</span>`:""}</span>`}function Xa(e="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${h(e)}</span>`}function vn(e,t=""){const n=na(e,t),r=n===t||n===V.logoPath;return{src:n,isCrest:r}}function ih(e,t){if(!e||!rh)return;const n=Array.isArray(t==null?void 0:t.recentTrend)?t.recentTrend:[],r=Ls(e);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),p="rdmTrendAreaGrad",f=d.append("linearGradient").attr("id",p).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");f.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),f.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),f.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const u=c.append("g").attr("transform",`translate(${s.left},${s.top})`),b=qa().domain([0,100]).range([l,0]);u.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",R=>R===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",R=>b(R)).attr("y2",R=>b(R));const $=_s(b).tickValues([0,50,100]).tickFormat(R=>`${R}%`).tickSize(0).tickPadding(8);if(u.append("g").attr("class","rdmD3Axis").call($).select(".domain").remove(),!n.length){const R=["M1","M2","M3","M4","M5"],L=Kr().domain(R).range([28,o-28]);u.selectAll("text.rdmD3XLabel").data(R).join("text").attr("class","rdmD3XLabel").attr("x",N=>L(N)).attr("y",l+20).attr("text-anchor","middle").text(N=>N),u.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",b(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const v=n.map((R,L)=>L),x=Kr().domain(v).range(n.length===1?[o/2,o/2]:[30,o-30]),S=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),E=R=>R.code==="W"?l*.86:R.code==="T"?l*.52:R.code==="NR"?l*.36:l*.24,A=R=>R.code==="W"?"is-win":R.code==="L"?"is-loss":R.code==="T"?"is-tie":"is-nr";if(u.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",R=>`rdmD3Stem ${A(R)}`).attr("x",(R,L)=>x(L)-S/2).attr("y",R=>l-E(R)).attr("width",S).attr("height",R=>E(R)).attr("rx",5),n.length>1){const R=Ro().x((N,k)=>x(k)).y0(l).y1(N=>b(N.runningWinPct)).curve(Xr);u.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${p})`).attr("d",R);const L=Wa().x((N,k)=>x(k)).y(N=>b(N.runningWinPct)).curve(Xr);u.append("path").datum(n).attr("class","rdmD3Line").attr("d",L)}const T=R=>{const L=_(R||"Opp");return L.length>10?L.slice(0,9)+"…":L};u.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(R,L)=>`rdmD3XLabel${L===n.length-1?" is-latest":""}`).attr("x",(R,L)=>x(L)).attr("y",l+20).attr("text-anchor","middle").text((R,L)=>`M${L+1} · ${T(R.opponent)}`);const W=u.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=e.querySelector(".matchTrendTooltip"),C=R=>{if(u.selectAll("rect.rdmD3Stem").classed("is-hovered",(L,N)=>N===R),u.selectAll("g.rdmD3Node").classed("is-hovered",(L,N)=>N===R),R>=0&&R<n.length){const L=x(R);W.attr("x1",L).attr("x2",L).style("opacity",1)}else W.style("opacity",0)},B=(R,L)=>{if(!M)return;C(L);const N=_(R.opponent||"Opponent"),k=R.dateLabel||R.date||"Result logged",D=R.venue?_(R.venue):"",y=R.ourScore||R.oppScore?`RDM ${R.ourScore||"—"} vs ${R.oppScore||"—"}`:"",Q=R.code==="W"?"WIN":R.code==="L"?"LOSS":R.code==="T"?"TIE":"NR",X=R.result?_(R.result):R.code==="W"?"RDM Won":R.code==="L"?"RDM Lost":R.code==="T"?"Match Tied":"No Result",K=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${h(N)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${h(k)}</strong></div>`];D&&K.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${h(D)}</strong></div>`),y&&K.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${h(y)}</strong></div>`);const Z=R.potm?`<span>POTM: <b>${h(_(R.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${A(R)}">${h(Q)}</b><span class="matchTrendTipMatchNum">Match ${L+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${K.join("")}</div><div class="matchTrendTipMeta">${h(X)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${h(String(R.runningWinPct))}%</b></span>${Z}</div>`,M.hidden=!1;const se=(s.left+x(L))/a*100,q=(s.top+b(R.runningWinPct))/i*100,ae=q<50;M.classList.toggle("is-below",ae),M.style.left=`${Math.min(78,Math.max(22,se))}%`,M.style.top=ae?`${Math.min(84,q+11)}%`:`${Math.max(14,q-9)}%`},U=()=>{C(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},P=n.length>1?(o-60)/(n.length-1):o,O=n.length>1?Math.max(44,P):o;u.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(R,L)=>x(L)-O/2).attr("y",0).attr("width",O).attr("height",l).on("mouseenter",function(R,L){B(L,n.indexOf(L))}).on("click",function(R,L){const N=n.indexOf(L);M&&!M.hidden&&M.dataset.activeIdx===String(N)?(U(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(N)),B(L,N))});const ee=u.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(R,L)=>`rdmD3Node ${A(R)}${L===n.length-1?" is-latest":""}`).attr("transform",(R,L)=>`translate(${x(L)},${b(R.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(R,L)=>`Match ${L+1}, Opponent ${_(R.opponent)}, Date ${R.dateLabel||"logged date"}, Result ${R.code}, running win rate ${R.runningWinPct}%`);ee.append("circle").attr("class","rdmD3Hit").attr("r",16),ee.append("circle").attr("class","rdmD3Dot").attr("r",(R,L)=>L===n.length-1?7:5.5),ee.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(R=>R.code),ee.on("mouseenter focus",function(R,L){B(L,n.indexOf(L))}).on("click",function(R,L){const N=n.indexOf(L);M&&!M.hidden&&M.dataset.activeIdx===String(N)?(U(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(N)),B(L,N))}).on("blur",()=>{M&&delete M.dataset.activeIdx,U()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,U()})}const Oo=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function re(e,t=""){return String(e??t).trim()}function j(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function sh(e=""){return String(e||"").replace(Oo,"").trim()}function Le(e=0){const t=Math.max(0,Math.floor(Number(e)||0));return`${Math.floor(t/6)}.${t%6}`}function Jr(e="0"){const t=String(e??"").trim();if(!t)return 0;const n=t.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function Qr(e="",t=0){const n=String(e||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(t)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))}}function Ue(e="RDM"){return String(e||"RDM").toUpperCase().startsWith("O")?"O":"R"}function _n(e){return e==="R"?"O":"R"}function $t(e){return JSON.parse(JSON.stringify(e))}function zi(e="",t="",n=0,r=0){const a=Qr(e,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:Jr(t),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function Ki(e){return!e||!e.n?null:{n:re(e.n),r:j(e.r),b:j(e.b),f4:j(e.f4),f6:j(e.f6),out:re(e.out,"not out")}}function Yi(e){return!e||!e.n?null:{n:re(e.n),b:j(e.b),m:j(e.m),r:j(e.r),w:j(e.w)}}function oh(e){return!e||typeof e!="object"?null:{i:j(e.i,1)===2?2:1,k:Ue(e.k||"R"),w:Math.max(1,j(e.w,1)),b1:re(e.b1,"Batter 1"),b2:re(e.b2,"Batter 2"),r:Math.max(0,j(e.r)),b:Math.max(0,j(e.b))}}function lh(e){return!e||typeof e!="object"?null:{i:j(e.i,1)===2?2:1,k:Ue(e.k||"R"),o:Math.max(1,j(e.o,1)),b:re(e.b,"Bowler"),r:Math.max(0,j(e.r)),w:Math.max(0,j(e.w)),m:e.m?1:0,t:Math.max(0,j(e.t)),wt:Math.max(0,j(e.wt)),c:Array.isArray(e.c)?e.c.map(String).slice(0,14):[]}}function Zr(e={},t={}){const n=Math.max(1,Math.min(50,j(t.oversLimit??e.overs,20)||20)),r=re(e.opponent,"Opponent");let a=re(t.battingSide);const i=re(t.tossWinner??e.tossWinner).toUpperCase(),s=re(t.tossDecision??e.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=Ue(a),l=zi(e.ourScore,e.ourOvers,e.ourWickets,e.ourExtras),c=zi(e.oppScore,e.oppOvers,e.oppWickets,e.oppExtras),d=j(t.innings,l.b>0&&c.b>0?2:1)===2?2:1,p=j(t.target,d===2?o==="R"?c.r+1:l.r+1:0),f=re(t.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),u=re(t.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),b=re(t.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),$={R:[],O:[]},g={R:[],O:[]};f&&$[o].push({n:f,r:0,b:0,f4:0,f6:0,out:"not out"}),u&&u.toLowerCase()!==f.toLowerCase()&&$[o].push({n:u,r:0,b:0,f4:0,f6:0,out:"not out"});const v=_n(o);return b&&g[v].push({n:b,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:p,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:f,nstr:u,bwl:b,s:{R:l,O:c},pt:{r:0,b:0,b1:f,b2:u},co:[],cor:0,cow:0,rb:[],bt:$,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:re(t.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Fo(e={}){var r,a,i,s,o,l,c,d,p,f,u,b,$,g,v,x,S,E,A,T,W,M;if(!e||typeof e!="object")return null;const n=String(e.partnerships||"").match(Oo);if(!n)return null;try{const C=JSON.parse(n[1]);if(!C||typeof C!="object")return null;const B=Zr(e,{innings:C.inn,battingSide:C.bat,oversLimit:C.ov??e.overs,target:C.tgt,tossWinner:C.tw,tossDecision:C.td,striker:C.str,nonStriker:C.nstr,bowler:C.bwl,lastEvent:C.ev}),U=((r=C.s)==null?void 0:r.R)||{},P=((a=C.s)==null?void 0:a.O)||{};return B.s={R:{r:j(U.r,B.s.R.r),w:j(U.w,B.s.R.w),b:j(U.b,B.s.R.b),x:{wd:j((i=U.x)==null?void 0:i.wd),nb:j((s=U.x)==null?void 0:s.nb),b:j((o=U.x)==null?void 0:o.b),lb:j((l=U.x)==null?void 0:l.lb),p:j((c=U.x)==null?void 0:c.p)}},O:{r:j(P.r,B.s.O.r),w:j(P.w,B.s.O.w),b:j(P.b,B.s.O.b),x:{wd:j((d=P.x)==null?void 0:d.wd),nb:j((p=P.x)==null?void 0:p.nb),b:j((f=P.x)==null?void 0:f.b),lb:j((u=P.x)==null?void 0:u.lb),p:j((b=P.x)==null?void 0:b.p)}}},B.pt={r:j(($=C.pt)==null?void 0:$.r),b:j((g=C.pt)==null?void 0:g.b),b1:re((v=C.pt)==null?void 0:v.b1,B.str),b2:re((x=C.pt)==null?void 0:x.b2,B.nstr)},B.co=Array.isArray(C.co)?C.co.map(String).slice(-14):[],B.cor=j(C.cor),B.cow=j(C.cow),B.rb=Array.isArray(C.rb)?C.rb.map(String).slice(-30):[],B.bt={R:Array.isArray((S=C.bt)==null?void 0:S.R)?C.bt.R.map(Ki).filter(Boolean).slice(0,12):B.bt.R,O:Array.isArray((E=C.bt)==null?void 0:E.O)?C.bt.O.map(Ki).filter(Boolean).slice(0,12):B.bt.O},B.bw={R:Array.isArray((A=C.bw)==null?void 0:A.R)?C.bw.R.map(Yi).filter(Boolean).slice(0,10):B.bw.R,O:Array.isArray((T=C.bw)==null?void 0:T.O)?C.bw.O.map(Yi).filter(Boolean).slice(0,10):B.bw.O},B.fw={R:Array.isArray((W=C.fw)==null?void 0:W.R)?C.fw.R.map(String).slice(0,10):[],O:Array.isArray((M=C.fw)==null?void 0:M.O)?C.fw.O.map(String).slice(0,10):[]},B.ph=Array.isArray(C.ph)?C.ph.map(oh).filter(Boolean).slice(0,20):[],B.oh=Array.isArray(C.oh)?C.oh.map(lh).filter(Boolean).slice(0,100):[],B.oc=C.oc?1:0,B.ts=j(C.ts,Date.now()),B}catch{return null}}function st(e,t,n){const r=re(n);if(!r)return null;const a=e.bt[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function Ja(e,t,n){const r=re(n);if(!r)return null;const a=e.bw[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function ch(e){const t=$t(e),n=t.str;return t.str=t.nstr,t.nstr=n,t.ts=Date.now(),t}function _r(e,t,n,r="RENAME"){var c,d;const a=re(n);if(!a)return $t(e);const i=$t(e),s=Ue(i.bat),o=_n(s),l=String(t||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const p=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&p){const f=i.bt[s].find(u=>u.n.toLowerCase()===p.toLowerCase());f&&(f.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===p.toLowerCase()&&(i.pt.b1=a),(d=i.pt)!=null&&d.b2&&i.pt.b2.toLowerCase()===p.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(u=>{u.k===s&&u.b1.toLowerCase()===p.toLowerCase()&&(u.b1=a),u.k===s&&u.b2.toLowerCase()===p.toLowerCase()&&(u.b2=a)})}l==="STR"?i.str=a:i.nstr=a,st(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const p=i.bwl;if(r==="RENAME"&&p){const f=i.bw[o].find(u=>u.n.toLowerCase()===p.toLowerCase());f&&(f.n=a),(i.oh||[]).forEach(u=>{u.k===s&&u.b.toLowerCase()===p.toLowerCase()&&(u.b=a)})}i.bwl=a,Ja(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function dh(e,{who:t="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=$t(e),i=Ue(a.bat),s=String(t||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=re(r,"retired hurt"))}const l=re(n);return l&&st(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function uh(e,t,n){const r=Math.max(0,j(e));return n?t==="WD"?r>0?`W+${1+r}wd`:"W+wd":t==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":t==="WD"?`${1+r}wd`:t==="NB"?`${1+r}nb`:t==="B"?`${Math.max(1,r)}b`:t==="LB"?`${Math.max(1,r)}lb`:t==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Tn(e,{runs:t=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:p="",commentary:f=""}={}){const u=$t(e),b=Ue(u.bat),$=_n(b);d&&(u.str=re(d)),p&&(u.nstr=re(p)),c&&(u.bwl=re(c));const g=u.s[b],v=st(u,b,u.str),x=st(u,b,u.nstr),S=Ja(u,$,u.bwl),E=String(n||"NONE").toUpperCase(),A=Math.max(0,Math.min(12,Math.floor(Number(t)||0))),T=E==="WD",W=E==="NB",M=E==="B",C=E==="LB",B=E==="PEN",U=!T&&!W&&!B;let P=A,O=0,ee=0,R=0,L=0;if(B){const q=Math.max(1,A||5);P=q,g.x.p=j(g.x.p)+q}else if(T)L=1+A,P=L,R=L,g.x.wd+=L;else if(W)L=1,P=1+A,O=r?0:A,ee=1,R=1+(r?0:A),g.x.nb+=1,r&&A>0&&(g.x.b+=A);else if(M){const q=Math.max(1,A);P=q,ee=1,g.x.b+=q}else if(C){const q=Math.max(1,A);P=q,ee=1,g.x.lb+=q}else P=A,O=A,ee=1,R=A;g.r+=P,U&&(g.b+=1),u.pt.r+=P,U&&(u.pt.b+=1),u.pt.b1||(u.pt.b1=u.str),u.pt.b2||(u.pt.b2=u.nstr),v&&(v.r+=O,v.b+=ee,O===4&&(v.f4+=1),O===6&&(v.f6+=1)),S&&(S.r+=R,U&&(S.b+=1));const N=M||C?Math.max(1,A):B?Math.max(1,A||5):A,k=uh(N,E,a);u.co.push(k),u.cor=j(u.cor)+P,a&&(u.cow=j(u.cow)+1),u.oc=0;const D=Le(g.b),y=u.str||"Batter",Q=u.nstr||"Batter 2",X=u.bwl||"Bowler",K=re(s);let Z=y;if(a){g.w=Math.min(10,g.w+1);const q=re(i,"b").toLowerCase(),ae=/run\s*out/i.test(q),le=/retire/i.test(q),F=ae&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";Z=F==="NSTR"?Q:y;const H=F==="NSTR"?x:v;S&&!ae&&!le&&(S.w+=1),H&&(le?H.out="retired out":ae?H.out=K?`run out (${K})`:"run out":q==="c&b"||/c\s*&\s*b/i.test(q)?H.out=`c & b ${X}`:/caught|^c$/i.test(q)?H.out=K?`c ${K} b ${X}`:`c sub b ${X}`:/lbw/i.test(q)?H.out=`lbw b ${X}`:/stump|^st$/i.test(q)?H.out=K?`st ${K} b ${X}`:`st b ${X}`:/hit/i.test(q)?H.out=`hit wicket b ${X}`:H.out=`b ${X}`),u.fw[b].push(`${g.r}-${g.w} (${Z}, ${D} ov)`),u.ph=u.ph||[],u.ph.push({i:u.inn,k:b,w:g.w,b1:u.pt.b1||y,b2:u.pt.b2||Q,r:u.pt.r,b:u.pt.b});const z=re(l);if(F==="NSTR"?(u.nstr=z,z&&st(u,b,z)):(u.str=z,z&&st(u,b,z)),A%2===1&&u.str&&u.nstr){const J=u.str;u.str=u.nstr,u.nstr=J}u.pt={r:0,b:0,b1:u.str||"Batter 1",b2:u.nstr||"Batter 2"}}else if(A%2===1&&u.str&&u.nstr){const q=u.str;u.str=u.nstr,u.nstr=q}const se=f?re(f):a?`WICKET! ${Z} out (${D} ov)`:B?`Penalty +${P} runs`:T?`Wide ball${A>0?` + ${A}`:""} (${L} extra${L>1?"s":""})`:W?`No ball + ${A} run${A===1?"":"s"}`:M?`${N} Bye${N>1?"s":""}`:C?`${N} Leg Bye${N>1?"s":""}`:A===6?`SIX! ${y} hits 6 off ${X}`:A===4?`FOUR! ${y} hits 4 off ${X}`:A===0?`Dot ball · ${X} to ${y}`:`${A} run${A===1?"":"s"} · ${y}`;if(u.rb.push(`${D}|${k}|${y}|${X}|${se.slice(0,60)}`),u.rb.length>30&&(u.rb=u.rb.slice(-30)),u.ev=`${D} · ${se}`,U&&g.b>0&&g.b%6===0){const q=Math.floor(g.b/6),ae=u.co.slice(),le=ae.length>=6&&j(u.cor)===0;if(le&&S&&(S.m+=1),u.oh=u.oh||[],u.oh.push({i:u.inn,k:b,o:q,b:X,r:j(u.cor),w:j(u.cow),m:le?1:0,t:g.r,wt:g.w,c:ae.slice(0,14)}),u.str&&u.nstr){const F=u.str;u.str=u.nstr,u.nstr=F}u.co=[],u.cor=0,u.cow=0,u.oc=1}return u.ts=Date.now(),u}function ph(e,{striker:t="",nonStriker:n="",bowler:r=""}={}){const a=$t(e),i=Ue(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:j(a.cor),w:j(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=_n(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=re(t),a.nstr=re(n),a.bwl=re(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&st(a,o,a.str),a.nstr&&st(a,o,a.nstr),a.bwl&&Ja(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function ea(e){return j(e==null?void 0:e.wd)+j(e==null?void 0:e.nb)+j(e==null?void 0:e.b)+j(e==null?void 0:e.lb)+j(e==null?void 0:e.p)}function hh(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bt[a]||[],o=e.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=Ue(e.bat),d=s.map(u=>{const b=u.b>0?(u.r/u.b*100).toFixed(1):"0.0",$=c===a&&e.str&&u.n.toLowerCase()===e.str.toLowerCase()?"*":"";return`${u.n}${$} — ${u.r} (${u.b}b, ${u.f4}×4, ${u.f6}×6, SR ${b}) [${u.out}]`}),p=ea(o.x),f=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${p} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${f})`),n.push(`[${i} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",t.toUpperCase()),n.join(`

`).slice(0,7900)}function fh(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=Le(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",t.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function mh(e,t="Opponent"){var r,a;const n=[];return(r=e.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${e.fw.R.join(`
`)}`),(a=e.fw.O)!=null&&a.length&&n.push(`[${t.toUpperCase()} FOW]
${e.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function bh(e){var i,s,o;const t=[];(e.str||e.nstr)&&t.push(`${e.str||"Batter 1"} & ${e.nstr||"Batter 2"}: ${e.pt.r} (${e.pt.b} balls)`),e.ev&&t.push(e.ev);const n=t.join(`
`),r=$t(e);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function Xi(e={},t,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=re(e.opponent,"Opponent"),o=t.s.R,l=t.s.O,c=ea(o.x),d=ea(l.x),p={overs:t.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:Le(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:Le(l.b),oppWickets:l.w,oppExtras:d,batting:hh(t,s),bowling:fh(t,s),fow:mh(t,s),partnerships:bh(t),updatedMs:Date.now()};if(t.tw&&(p.tossWinner=t.tw==="OPP"?"OPPONENT":"RDM"),t.td&&(p.tossDecision=t.td==="BOWL"?"BOWLING":"BATTING"),n){let f=re(r),u=re(a);f||(o.r>l.r?(f="RDM WON",u||(u=Ue(t.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(f="RDM LOST",u||(u=Ue(t.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):f="TIE"),p.result=f,u&&(p.margin=u),i!==void 0&&(p.potm=re(i))}return p}function zt(e={}){var q,ae,le,F,H,z;const t=re(e.opponent,"Opponent"),n=Fo(e),r=Math.max(1,j((n==null?void 0:n.ov)??e.overs,20)||20),a=r*6,i=Qr(e.ourScore,e.ourWickets),s=Qr(e.oppScore,e.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:Jr(e.ourOvers),x:{wd:j(e.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:Jr(e.oppOvers),x:{wd:j(e.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?Ue(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,p=c==="R"?l:o,f=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),u=(n==null?void 0:n.tgt)||(f===2&&p.r>0?p.r+1:0),b=c==="R"?"RDM":t,$=c==="R"?t:"RDM",g=d.b>0?d.r/(d.b/6):0,v=Math.max(0,a-d.b),x=Math.max(0,10-d.w);let S=0,E=0,A="",T="",W="neutral",M=50,C=d.b>0?Math.round(g*r):r*8;C=Math.max(d.r,C);const B=a>0?d.b/a:0,U=B<=.3?"Powerplay":B<=.75?"Middle Overs":"Death Overs";if(f===2&&u>0)if(S=Math.max(0,u-d.r),E=v>0?S/(v/6):S>0?99.99:0,S===0)A=`${b} reached the target of ${u}!`,T=`${b} Winning Target Achieved`,W=c==="R"?"win":"loss",M=c==="R"?98:2;else if(v===0||x===0)A=`${$} defend ${u-1} · Short by ${S} run${S===1?"":"s"}`,T=`${$} Ahead at Close`,W=c==="R"?"loss":"win",M=c==="R"?5:95;else{A=`${b} need ${S} run${S===1?"":"s"} from ${v} ball${v===1?"":"s"} · RRR ${E.toFixed(2)}`;const J=(g||E)-E,ne=(x-5)*4.5,te=Math.max(6,Math.min(94,Math.round(50+J*9+ne)));M=c==="R"?te:100-te,E<=6.5&&x>=5?(T=`${b} in Control · Easy Chase`,W=c==="R"?"win":"loss"):J>=.75&&x>=4?(T=`${b} Ahead of Required Rate`,W=c==="R"?"win":"loss"):E>12||x<=2?(T=`${$} on Top · Steep Ask (${E.toFixed(2)} RPO)`,W=c==="R"?"loss":"win"):(T=`Tight Finish · ${E.toFixed(2)} RPO Required`,W="neutral")}else{A=`${b} ${d.r}/${d.w} (${Le(d.b)} / ${r} ov) · Proj ${C}`;const ne=(g||0)-7.5,te=Math.max(15,Math.min(85,Math.round(50+ne*5+(x-6)*3)));M=c==="R"?te:100-te,g>=9&&x>=5?(T=`${U} Acceleration · Projected ${C}`,W=c==="R"?"win":"loss"):d.w>=5&&B<.6?(T=`Rebuilding Under Pressure · ${x} wkts left`,W=c==="R"?"loss":"win"):(T=`${U} · Current Rate ${g.toFixed(2)} RPO`,W="neutral")}const P=((n==null?void 0:n.rb)||[]).map(J=>{const ne=String(J).split("|");return{over:ne[0]||"",code:ne[1]||"",batter:ne[2]||"",bowler:ne[3]||"",text:ne[4]||""}}),O=J=>{const te=String(J||"").toLowerCase().match(/(\d+)/);return te?Number(te[1]):0},ee=P.slice(-6),R=P.slice(-12),L=ee.reduce((J,ne)=>J+O(ne.code),0),N=R.reduce((J,ne)=>J+O(ne.code),0),k=ee.filter(J=>J.code.startsWith("W")).length,D=((ae=(q=n==null?void 0:n.bt)==null?void 0:q[c])==null?void 0:ae.find(J=>J.n.toLowerCase()===(n.str||"").toLowerCase()))||null,y=((F=(le=n==null?void 0:n.bt)==null?void 0:le[c])==null?void 0:F.find(J=>J.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,Q=_n(c),X=((z=(H=n==null?void 0:n.bw)==null?void 0:H[Q])==null?void 0:z.find(J=>J.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,K=(n==null?void 0:n.oh)||[],Z=K.length?K[K.length-1]:null,se=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:f,batKey:c,battingTeam:b,bowlingTeam:$,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${Le(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${Le(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:E,rrrText:E>0?E.toFixed(2):"—",target:u,runsNeeded:S,ballsRemaining:v,wicketsInHand:x,projectedScore:C,phase:U,equation:A,verdict:T,tone:W,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:se,lastCompletedOver:Z,overHistory:K,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:P,last6Runs:L,last6Wkts:k,last12Runs:N,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:D,nonStrikerRow:y,bowlerRow:X,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function yh(e,t="Opponent"){var L;const n=Array.isArray(e==null?void 0:e.overHistory)?e.overHistory.slice():[],r=e==null?void 0:e.live,a=(e==null?void 0:e.batKey)||"R",i=a==="R"?e.rSide:e.oSide,s=n.map(N=>({...N}));r&&((L=r.co)!=null&&L.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:j(r.cor),w:j(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(N=>N.k==="R").sort((N,k)=>N.o-k.o),l=s.filter(N=>N.k==="O").sort((N,k)=>N.o-k.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,d=c===o?"RDM":t,p=Math.max(12,...c.map(N=>N.r)),f=520,u=158,b=28,$=24,g=16,v=f-b-12,x=u-$-g,S=Math.max(12,Math.min(34,v/Math.max(1,c.length))),E=Math.max(3,Math.min(8,S*.22)),A=Math.max(8,S-E),T=c.map((N,k)=>{const D=b+k*S+E*.5,y=Math.max(2,N.r/p*x),Q=g+x-y,X=N.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",K=N.w>0?`<circle cx="${(D+A/2).toFixed(1)}" cy="${Math.max(7,Q-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(D+A/2).toFixed(1)}" y="${Math.max(10,Q-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${N.w}</text>`:"";return`
      <rect x="${D.toFixed(1)}" y="${Q.toFixed(1)}" width="${A.toFixed(1)}" height="${y.toFixed(1)}" rx="3" fill="${X}" opacity="0.9"></rect>
      <text x="${(D+A/2).toFixed(1)}" y="${(g+x+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${N.o}</text>
      ${K}
    `}).join(""),W=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${f} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${b}" y1="${g}" x2="${b}" y2="${g+x}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${b}" y1="${g+x}" x2="${f-8}" y2="${g+x}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${b-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${p}</text>
        <text x="${b-4}" y="${g+x*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(p/2)}</text>
        <text x="${b-4}" y="${g+x}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${T}
      </svg>
    </div>
  `,M=Math.max(1,...o.map(N=>N.o),...l.map(N=>N.o)),C=Math.max(20,...o.map(N=>N.t),...l.map(N=>N.t)),B=N=>{if(!N.length)return"";const k=[[b,g+x]];return N.forEach(D=>{const y=b+D.o/M*(v-8),Q=g+x-D.t/C*x;k.push([y,Q])}),k.map(D=>`${D[0].toFixed(1)},${D[1].toFixed(1)}`).join(" ")},U=B(o),P=B(l),O=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+t+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${f} ${u}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${b}" y1="${g}" x2="${b}" y2="${g+x}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${b}" y1="${g+x}" x2="${f-8}" y2="${g+x}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${b-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${C}</text>
        <text x="${b-4}" y="${g+x*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(C/2)}</text>
        <text x="${b-4}" y="${g+x}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${U?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${U}"/>`:""}
        ${P?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${U?"5 3":""}" points="${P}"/>`:""}
      </svg>
    </div>
  `,R=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...s].reverse().map(N=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${N.k==="R"?"RDM":t} · Ov ${N.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${N.b||"Bowler"} · ${N.r}r, ${N.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(N.c||[]).map(k=>`<span class="ballChip ${k.startsWith("W")?"is-wicket":k==="4"?"is-four":k==="6"?"is-six":/wd|nb|b|lb|pen/i.test(k)?"is-extra":""}">${k}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${N.t}/${N.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${W}${O}${R}`}function gh(e={},t=null){const n=t||zt(e),r=re(e.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,e.date||e.venueName||e.venue?`📅 ${[e.date,e.venueName||e.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",e.result?`🏆 *Result:* ${e.result}${e.margin?" "+e.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.r-d.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,p)=>p.w-d.w||d.r-p.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${Le(d.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const w={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:wh(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},de=[];function Uo(){return{screen:w.screen,publicTab:w.publicTab,matchesSubTab:w.matchesSubTab,detailPlayerId:w.detailPlayerId,morePage:w.morePage,adminTab:w.adminTab,playerAuthSelectedId:w.playerAuthSelectedId}}function vh(e,t){return e&&t&&e.screen===t.screen&&e.publicTab===t.publicTab&&e.matchesSubTab===t.matchesSubTab&&e.detailPlayerId===t.detailPlayerId&&e.morePage===t.morePage&&e.adminTab===t.adminTab&&e.playerAuthSelectedId===t.playerAuthSelectedId}function Ot(e){return e.screen==="playerDetail"&&e.detailPlayerId?`#player-${e.detailPlayerId}`:e.screen==="subpage"?`#section-${e.morePage}`:e.screen==="playerPortal"&&w.portalPlayerId?`#portal-${w.portalPlayerId}`:e.screen==="playerAuth"?"#player-login":e.screen==="portalAuth"?"#portal-verify":e.screen==="admin"?`#admin-${e.adminTab}`:`#${e.publicTab||"home"}`}function Qa(e){w.screen=e.screen,w.publicTab=e.publicTab||"home",w.matchesSubTab=e.matchesSubTab||"fixtures",w.detailPlayerId=e.detailPlayerId||null,w.morePage=e.morePage||"news",w.adminTab=e.adminTab||"overview",e.playerAuthSelectedId&&(w.playerAuthSelectedId=e.playerAuthSelectedId),w.drawerOpen=!1,G(),window.scrollTo({top:0,behavior:"auto"})}function he(e,{push:t=!0,replace:n=!1}={}){if(e.screen==="admin"&&(me()||(e={...e,screen:"portalAuth"})),e.screen==="playerPortal"){const i=e.portalPlayerId||w.portalPlayerId||dt();!i||!Kt(i)&&!me()?e={screen:"playerAuth",playerAuthSelectedId:i||w.playerAuthSelectedId||"RDM001"}:(w.portalMode="player",w.portalPlayerId=i)}e.screen,e.screen;const r={...Uo(),...e},a=de[de.length-1];if(!vh(a,r)){if(n&&de.length>0){de[de.length-1]=r;try{window.history.replaceState({rdmIdx:de.length-1},"",Ot(r))}catch{}}else if(t||de.length===0){de.push(r),de.length>24&&de.shift();try{window.history.pushState({rdmIdx:de.length-1},"",Ot(r))}catch{}}}Qa(r)}function rt(e){w.drawerOpen=!!e;const t=document.getElementById("drawerOverlay");if(t){const n=t.querySelector(".drawerPanel");n&&(n.style.transform=""),t.classList.remove("dragging"),t.classList.toggle("open",w.drawerOpen),t.setAttribute("aria-hidden",w.drawerOpen?"false":"true")}else G()}function qo(){if(Et())return gs(),!0;if(w.drawerOpen)return rt(!1),!0;if(de.length>1){de.pop();const e=de[de.length-1];try{window.history.replaceState({rdmIdx:de.length-1},"",Ot(e))}catch{}return Qa(e),!0}return!1}function wh(){try{const e=localStorage.getItem("rdm-app-theme")||"crimson",t=aa(e);return t!==e&&localStorage.setItem("rdm-app-theme",t),t}catch{return"crimson"}}function Sh(e){return ns(e).label}function an(e){const t=aa(e);w.theme=t,document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("rdm-app-theme",t)}catch{}is(t),G()}function ye(){return m.brandLogo||V.logoPath}function Zn(){return Ae(m.apkDownloadUrl)||V.apkDownloadUrl}function $h(){return Ae(m.apkReleasesUrl)||V.apkReleasesUrl}function er(){return String(m.nativeVersionName||m.appVersion||fe.versionName||V.appVersion||"1.3.1").replace(/^v/i,"")}function Jt(e){const t=na(e,ye()),n=t===ye()||t===V.logoPath;return{src:t,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Ye(e){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[e]||""}function ur(e){return{home:Ye("home"),squad:Ye("squad"),matches:Ye("matches"),gallery:Ye("gallery"),more:Ye("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[e]||""}function Qe({title:e="RDM Official",showBack:t=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=t?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=r||'<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>';return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${i}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${h(ye())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            <span class="topBrandText">${h(e)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${a.map(([l,c])=>`
              <button type="button" class="topNavLink ${w.screen==="public"&&w.publicTab===l?"active":""}" data-public-tab="${l}">${c}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${`<div class="topBarActions">${o}</div>`}
      </div>
    </header>
  `}function kh(){const e=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["about","About RDM"],["download","Get Android App"]],t=hs(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${t?`My Portal · ${h(_(t.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${me()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${w.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${w.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${h(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${e.map(([a,i])=>`
            <button type="button" class="drawerNavBtn ${w.screen==="subpage"&&w.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${ur(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${h(Sh(w.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function tr(){const e=hs();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${h(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
          <div>
            <strong>${h(_(V.orgName))}</strong>
            <span>${h(V.location)} · Est. ${h(V.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${h(V.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${e?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function Ho(e="player"){const t=e==="admin";return`
    <footer class="portalSingleFooter" aria-label="${t?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${h(ye())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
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
  `}function xh(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([t,n])=>`
          <button type="button" class="navTabBtn ${w.screen==="public"&&w.publicTab===t?"active":""}" data-public-tab="${t}" aria-current="${w.screen==="public"&&w.publicTab===t?"page":"false"}">
            <span class="navIconPill">${Ye(t)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function Wo(e,{compact:t=!1}={}){if(!e||!e.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=e.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(_).join(" · "),a=[n.result,n.margin].filter(Boolean).map(_).join(" · ")||_(n.note||"Completed Match"),i=n.potm?Io(n.potm,m.players):null,s=_(i?i.name:n.potm||""),o=vn((i==null?void 0:i.image)||"",ye()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${h(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        ${gn(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${Xa("Player of the Match")}
        <strong>${h(s)}</strong>
        ${i!=null&&i.role?`<small>${h(_(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${h(e.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${h(_(n.opponent||"Opponent"))}</h3>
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
            <span>${h(_(n.opponent||"Opponent"))}</span>
            <strong class="num">${h(n.oppScore||"—")}${n.oppOvers?` (${h(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${h(a)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${t?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function _h(){const e=Do(m.matches),n=Ya(m.players,m.stats,m.matches,m.achievements).bestPlayer;let r="";if(n){const a=vn(n.p.image,ye()),i=n.potmCount>0?gn(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?Xa(`${n.potmCount}× Player of the Match`):"",o=Fe[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${h(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${h(a.src)}" alt="${h(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${i}
          </div>
          <div class="mvpIdentity">
            <small class="num">${h(n.p.id)} · ${h(o)} · ${h(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${h(_(n.p.name))}</h3>
            <b>${h(_(n.p.role))}</b>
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
        ${Wo(e,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Ph(){const e=m.matches.find(f=>Oe(f)==="LIVE"),t=e||m.matches.find(f=>Oe(f)==="UPCOMING"),n=m.matches.find(f=>Oe(f)==="COMPLETED"),r=e||t||n,a=m.updates.find(f=>f.pinned)||m.updates[0],i=m.news.find(f=>f.pinned)||m.news[0],s=a||i,o=m.players.find(f=>f.id==="RDM001")||m.players[0],l=m.players.find(f=>f.id==="RDM003"),c=m.players.find(f=>f.id==="RDM006"),d=[o,l,c].filter(Boolean),p=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${e?"Live Matchday":t?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${h(r.date||"Scheduled")}${r.time?" · "+h(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${h(_(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${h(_(r.venueName||r.venue||V.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${m.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${h(_(V.motto))}</div>
      <div class="heroTicketBottom">
        <span>${h(V.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${m.loadError?`<div class="infoBanner"><span>${h(m.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${h(V.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${h(ye())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${h(V.founded)}</span>
              <h1 class="heroDisplayTitle">${h(_(V.orgName))}</h1>
              <p>${h(V.locationLabel)} · Limited Overs &amp; T20</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroToolbarActions">
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
              <button type="button" class="heroGhostBtn" data-public-tab="matches">Match Centre</button>
            </div>
          </div>
        </div>
        ${p}
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn is-featured" data-public-tab="squad">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Ye("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${ur("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Ye("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Ye("gallery")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.gallery.length}</strong>
          <span class="kpiLabel">Gallery Photos</span>
        </div>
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
          ${t||n?Vo(t||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${s?h(_(s.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${s?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(_(s.text||""))}</p>
            ${s.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${h(s.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${a!=null&&a.url&&Ae(a.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ae(a.url))}">Open Link</button>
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
        ${d.map(f=>{const u=Jt(f.image),b=Fe[f.id]||f.id;return`
            <button type="button" class="leaderCard" data-open-player="${h(f.id)}">
              <div class="leaderCardTop">
                <img class="${u.cls}" src="${h(u.src)}" alt="${h(f.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
                <span class="metaCode">${h(f.jersey?"#"+f.jersey:b)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${h(_(f.role))}</div>
                <div class="leaderCardTitle">${h(_(f.name))}</div>
                ${f.detail?`<div class="leaderCardSub">${h(_(f.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${_h()}
  `}function nr(e){const t=String(e||"").trim(),n=t.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(t)&&(r+=" is-extra"),`<span class="${r}">${h(t)}</span>`}function Vo(e){var f,u,b,$,g,v;const t=Oe(e),n=t==="LIVE",r=_(e.matchStatus||e.status||"Match"),a=[e.date,e.time,e.venueName||e.venue].filter(Boolean).map(_).join(" · "),i=e.potm?Io(e.potm,m.players):null,s=_(i?i.name:e.potm||""),o=i?vn(i.image,ye()):null,l=n||e.ourScore||e.oppScore||e.batting||e.bowling||e.partnerships?zt(e):null,c=!!(e._docId&&(n||l!=null&&l.hasLiveState||e.ourScore||e.oppScore||e.batting||e.bowling)),d=!!(me()&&e._docId&&(n||t==="UPCOMING")),p=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${h(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${h(l.crrText)}${l.target>0?` · RRR ${h(l.rrrText)}`:` · ${h(l.phase)}`} · ${h(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${h(((f=l.live)==null?void 0:f.str)||((u=l.strikerRow)==null?void 0:u.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${h(((b=l.live)==null?void 0:b.nstr)||(($=l.nonStrikerRow)==null?void 0:$.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${h(((g=l.live)==null?void 0:g.bwl)||((v=l.bowlerRow)==null?void 0:v.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${Le(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(nr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${h(_(e.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${h(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${h(a)}</div>`:""}
      ${e.ourScore||e.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${h(e.ourScore||"0/0")}${e.ourOvers?` (${h(e.ourOvers)})`:""}</span>
          <span>${h(_(e.opponent||"Opp"))}: ${h(e.oppScore||"0/0")}${e.oppOvers?` (${h(e.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${p}
      ${e.result||e.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${h(_(e.result?`${e.result}${e.margin?" · "+e.margin:""}`:e.note))}</p>`:""}
      ${e.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${h(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${h(o.src)}" alt="${h(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${gn(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${Xa("Player of the Match")}
            <strong>${h(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${h(s)}</p>`:""}
      ${c||d?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${h(e._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${h(e._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function Ah(){const e=w.squadQuery.trim().toLowerCase(),t=m.players.filter(n=>{const r=String(n.role||"").toUpperCase();return w.squadFilter==="ALL"||w.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||w.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||w.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?e?`${n.name} ${n.role} ${n.detail} ${n.id} ${Fe[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(e):!0:!1});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Official Roster</span>
        <h2 class="sectionTitle">RDM Squad</h2>
        <p class="sectionSub"><span class="num">${m.players.length}</span> registered players</p>
      </div>
      <button type="button" class="btnSecondary btnSm" data-compare-players="">Compare Players</button>
    </div>

    <div class="searchBoxWrap">
      <svg class="searchBoxIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${h(w.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${w.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="squadGrid">
        ${t.map(n=>{const r=Fe[n.id]||n.id,a=Jt(n.image);return`
            <button type="button" class="playerCard" data-open-player="${h(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${h(a.src)}" alt="${h(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${h(r)}${n.jersey?" · #"+h(n.jersey):""}</span>
                <h3>${h(_(n.name))}</h3>
                <div class="playerCardRole">${h(_(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${h(_(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Mh(e){const t=e.winPctNum===null?"":e.winPctNum>=50?" is-win":" is-loss",n=e.live>0?" is-live":"",r=e.totalFixtures>0?`${e.totalFixtures} Total Fixture${e.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${e.losses} Lost`];e.ties>0&&a.push(`${e.ties} Tied`),e.noResult>0&&a.push(`${e.noResult} NR`);const i=e.decided>0?`${e.wins} of ${e.decided} decided`:e.played>0?"No decided results yet":"Awaiting results",s=e.winPctNum===null?0:Math.min(100,Math.max(0,e.winPctNum)),o=e.live>0?`${e.live} Live`:String(e.upcoming),l=e.live>0?"Live & Upcoming":"Upcoming Fixtures",c=e.live>0?`${e.upcoming} Scheduled Next`:e.cancelled>0?`${e.cancelled} Cancelled`:"Scheduled Next",d=e.highestScore?e.highestScore.display:"—",p=e.highestScore?`vs ${_(e.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",f=e.recentTrend,u=f.filter(E=>E.code==="W").length,b=f.filter(E=>E.code==="L").length,$=f.filter(E=>E.code==="T").length,g=f.length?`Win / Loss Trend · Last ${f.length} Match${f.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",v=f.length?`${u}W · ${b}L${$?` · ${$}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",x=e.winStreak>0?"is-hot":"is-neutral",S=e.winStreak>0?`${e.winStreak}W`:e.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${e.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${h(r)}</small>
      </div>
      <div class="matchSummaryItem${e.wins>0?" is-win":""}">
        <strong class="num">${e.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${h(a.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${t}">
        <strong class="num">${h(e.winPctText)}</strong>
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
            <small class="matchSummarySub">${h(v)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${x}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${h(S)}</strong>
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
  `}function Rh(){let e="";if(w.matchesSubTab==="fixtures"){const t=Bo(m.matches),n=Do(m.matches),r=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],a=m.matches.filter(i=>{const s=Oe(i);return w.matchesStatusFilter==="ALL"||s===w.matchesStatusFilter});e=`
      ${Mh(t)}
      ${n?`<div style="margin-bottom:4px;">${Wo(n,{compact:!1})}</div>`:""}
      ${m.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${w.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${Vo(i)}</article>`).join("")}</div>`:`<div class="emptyState">${m.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else w.matchesSubTab==="xi"?e=jo():e=Go();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([t,n])=>`<button type="button" class="segTab ${w.matchesSubTab===t?"active":""}" data-matches-sub="${t}">${n}</button>`).join("")}
    </div>
    ${e}
  `}function jo(){return m.lineups.length?`<div class="stackList">${m.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${h(_(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${h(_(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((t,n)=>{const r=m.players.find(i=>i.id===t),a=`${n+1}. ${_((r==null?void 0:r.name)||t)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${h(t)}">${h(a)}</button>`:`<div style="padding:6px 8px;">${h(a)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(t=>{var n;return h(_(((n=m.players.find(r=>r.id===t))==null?void 0:n.name)||t))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function Go(){return m.tournaments.length>0||m.records.length>0||m.opponents.length>0?`
    <div class="stackList">
      ${m.tournaments.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(_(t.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(_(t.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[t.season,t.position,t.venueName||t.venue].filter(Boolean).map(_).join(" · ")}</p>
          ${t.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${h(t.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${m.records.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${h(_(t.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${h(_(t.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(_(t.value||""))}${t.player?" · "+h(_(t.player)):""}</p>
        </article>
      `).join("")}
      ${m.opponents.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${h(_(t.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(t.played||0)} Played · ${Number(t.won||0)} Won · ${Number(t.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Eh(){return`
    <div class="honoursGrid">
      ${m.honours.map(e=>{const t=e.image||ye(),n=!e.image||t===ye()||t===V.logoPath||/rdm-logo/i.test(t);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${h(t)}" data-zoom-cap="${h(`${e.year} · ${e.title} — ${e.sub}`)}">
            <img class="${n?"is-crest":""}" src="${h(t)}" alt="${h(e.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${h(e.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${h(_(e.title))}</h3>
            <p class="honourCardSub">${h(_(e.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function Ch(){const e=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],t=m.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return w.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===w.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${e.map(n=>`<button type="button" class="segTab ${w.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${h(n==="ALL"?"All Photos":_(n))}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="galleryGrid">
        ${t.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${h(n.image)}" alt="${h(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${h(_(n.album||"Memories"))}</strong>
              <span>${h(_(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${ur("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${m.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function zo(){const e=a=>{const i=String(a||"").toLowerCase();return i.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':i.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':i.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':i.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':i.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},t=Ae(V.captainContactUrl),n=new Set,r=[];return t&&(n.add(t.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${V.captainPhoneDisplay}`,actionLabel:"Message",url:t})),m.socials.forEach(a=>{const i=Ae(a.url);if(!i||n.has(i.toLowerCase()))return;n.add(i.toLowerCase());const s=_(a.displayName||a.name||"Official Channel"),o=_(a.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:i})}),`
    <div class="socialChannelList">
      ${r.map(a=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${e(a.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${h(a.label)}</strong>
              ${a.sub?`<span>${h(a.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${h(a.url)}"><span>${h(a.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Th(){const e=as();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Hub &amp; Preferences</span>
        <h2 class="sectionTitle">Settings &amp; More</h2>
        <p class="sectionSub">Team sections, official channels &amp; app updates.</p>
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
            <span class="moreQuickIcon" aria-hidden="true">${ur(n)}</span>
            <strong>${h(r)}</strong>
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
      ${zo()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${h(er())}${m.otaBuild?` · OTA #${m.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${ot()?`Installed Build v${h(m.nativeVersionName||fe.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${e?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Nh(){const e=m.players.find(o=>o.id===w.detailPlayerId);if(!e)return`
      ${Qe({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${tr()}
    `;const t=Jt(e.image),n=m.stats.find(o=>o.playerId===e.id),r=m.availability.find(o=>o.playerId===e.id),a=Fe[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).filter(o=>Ae((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${Qe({title:_(e.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${t.cls}" src="${h(t.src)}" alt="${h(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(a)} · ${h(e.id)}${e.jersey?" · #"+h(e.jersey):""}</span>
          <h1 class="fullProfileName">${h(_(e.name))}</h1>
          <div class="fullProfileRole">${h(_(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(_(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(_(e.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${h(_(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${h(e.id)}">${Kt(e.id)||me()?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${e.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${h(_(e.bio))}</p>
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
            ${i.map((o,l)=>{const c=Ae(typeof o=="string"?o:o.url),d=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${h(c)}">${h(_(d))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${tr()}
  `}function Lh(){var r;const t={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[w.morePage]||"Team Info";let n="";if(w.morePage==="news")n=m.news.length?`<div class="stackList">${m.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(_(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(_(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(w.morePage==="updates")n=m.updates.length?`<div class="stackList">${m.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(_(a.category||"Official Update"))}${a.date?" · "+h(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${h(_(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${h(_(a.text||""))}</p>
            ${a.url&&Ae(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${h(Ae(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(w.morePage==="xi")n=jo();else if(w.morePage==="records"){const i=Ya(m.players,m.stats,m.matches,m.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${h(((r=i==null?void 0:i.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${i?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${h(_(i.p.name))}</strong> · ${i.mvpPoints} MVP Pts (${i.s.runs} Runs, ${i.s.wickets} Wkts, ${i.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(m.records.length?`<div class="stackList">${m.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${h(_(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${h(_(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${h(_(o.value||""))}${o.player?" · "+h(_(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(w.morePage==="tournaments")n=Go();else if(w.morePage==="honours")n=Eh();else if(w.morePage==="socials")n=zo();else if(w.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${h(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${h(V.founded)} · ${h(V.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${h(_(V.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${h(V.motto)}</p>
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
    `;else{const a=as(),i=un(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${h(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${ot()?`You are running the native RDM Official Android App (v${h(i.currentVersion)}${h(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${h(i.latestVersion)} ready — ${h(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${ot()?`Installed: v${h(i.currentVersion)} (Code ${Number(i.currentCode)||fe.versionCode})${h(s)}`:`Web Version: v${h(i.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${h(i.latestVersion)} (Code ${Number(i.latestCode)||fe.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${Be()?i.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${h(i.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${h(i.latestVersion)})</button>`}
          <button type="button" class="${Be()&&!i.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${Qe({title:t,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${h(t)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${tr()}
  `}function Ko(){return`
    ${Qe({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${h(ye())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${w.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(w.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${w.loginBusy?"disabled":""}>
            ${w.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function Yo(){const e=m.players.length?m.players:[],t=e.find(s=>s.id===w.playerAuthSelectedId)||e[0]||null,n=(t==null?void 0:t.id)||w.playerAuthSelectedId||"RDM001",r=Jt(t==null?void 0:t.image),a=Fe[n]||n,i=w.playerAuthTab!=="firebase";return`
    ${Qe({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${h(r.src)}" alt="${h((t==null?void 0:t.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${h(a)} · ${h(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${t?h(_(t.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${t?h(_(t.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${i?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${i?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${i?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${i?"false":"true"}">Firebase Account</button>
        </div>

        ${w.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${h(w.playerLoginError)}</div>`:""}

        ${i?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${e.map(s=>{const o=Fe[s.id]||s.id;return`<option value="${h(s.id)}" ${s.id===n?"selected":""}>${h(_(s.name))} · ${h(s.id)} (${h(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${w.playerLoginBusy?"disabled":""}>
              ${w.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${w.playerLoginBusy?"disabled":""}>
              ${w.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function Bh(){var c,d;const e=w.portalPlayerId||dt();if(!e||!Kt(e)&&!me())return Yo();const t=m.players.find(p=>p.id===e);if(!t)return`
      ${Qe({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=Jt(t.image),r=m.stats.find(p=>p.playerId===t.id),a=((c=m.availability.find(p=>p.playerId===t.id))==null?void 0:c.status)||"NOT SET",i=Fe[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).map((p,f)=>typeof p=="string"?{name:`Social ${f+1}`,url:p}:{name:(p==null?void 0:p.name)||`Social ${f+1}`,url:(p==null?void 0:p.url)||""}).filter(p=>Ae(p.url)),o=ua(t.id)||ft(),l=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${Qe({title:`${_(t.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">
      <div class="infoBanner">
        <span>${o?`Cloud Sync Active (${h(((d=m.user)==null?void 0:d.email)||"Verified")}) — Edits update Website &amp; Android App live.`:`Player Session Unlocked (${h(i)}) — Edits sync live to Website &amp; Android App.`}</span>
        ${o?"":'<div class="rowActions"><button type="button" class="btnSecondary btnSm" id="btnPlayerPortalVerify">Connect Sync</button></div>'}
      </div>

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${h(n.src)}" alt="${h(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${h(i)} · ${h(t.id)}${t.jersey?" · #"+h(t.jersey):""}</span>
          <h1 class="fullProfileName">${h(_(t.name))}</h1>
          <div class="fullProfileRole">${h(_(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${h(_(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${h(_(t.nick))}</p>`:""}
        </div>
        <div class="profileCardActions">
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${h(_(a))}</p>
          </div>
          <div class="equalBtnGrid availEqualGrid">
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${t.jersey?"#"+h(t.jersey):"Not set"} · <strong>Nickname:</strong> ${t.nick?h(_(t.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${t.bio?h(_(t.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((p,f)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(_(p.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(p.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${h(Ae(p.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${f}">Remove</button>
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
    ${Ho("player")}
  `}function Dh(){if(!me())return Ko();let e="";return w.adminTab==="overview"?e=`
      <div class="kpiStripGrid">
        <div class="factBox"><strong class="num">${m.players.length}</strong><span>Squad Players</span></div>
        <div class="factBox"><strong class="num">${m.matches.length}</strong><span>Matches</span></div>
        <div class="factBox"><strong class="num">${m.news.length+m.updates.length}</strong><span>News &amp; Updates</span></div>
        <div class="factBox"><strong class="num">${m.gallery.length}</strong><span>Gallery Photos</span></div>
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
            <span class="sectionKicker">APK Admin v${h(er())} · ${ft()?"Firebase Cloud Sync Live":"Local Admin Unlocked"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">${ft()?"Every change published here saves to Firebase and updates Website, PWA, and all installed Android APKs in real time.":"APK Admin unlocked with password. Connect Firebase Cloud Sync once if live cloud rules require signed-in Firebase Admin Auth."}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${ft()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
          </div>
        </div>
      </div>
    `:w.adminTab==="squad"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${m.players.map(t=>{var r;const n=((r=m.availability.find(a=>a.playerId===t.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${h(_(t.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(t.id)} · ${h(_(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${h(t.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${h(t.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${h(t.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${h(t.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:w.adminTab==="matches"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Matches (${m.matches.length})</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="liveScorer">Live Scorer</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addMatch">+ Match</button>
          </div>
        </div>
        ${m.matches.length?m.matches.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">RDM vs ${h(_(t.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${h(_(t.matchStatus||t.status||"Match"))} · ${h(t.date||"Date TBA")}${t.ourScore||t.oppScore?` · ${h(t.ourScore||"0/0")} vs ${h(t.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${h(t._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No matches yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Playing XI (${m.lineups.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addLineup">+ Lineup</button>
        </div>
        ${m.lineups.length?m.lineups.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(_(t.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${h(_(t.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No lineups yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Tournaments &amp; Records (${m.tournaments.length+m.records.length})</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addTournament">+ Tournament</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Record</button>
          </div>
        </div>
        ${[...m.tournaments.map(t=>({_col:"Tournaments",_docId:t._docId,title:t.name||"Tournament",sub:[t.season,t.status,t.position].filter(Boolean).join(" · ")})),...m.records.map(t=>({_col:"TeamRecords",_docId:t._docId,title:t.title||"Record",sub:[t.value,t.player,t.season].filter(Boolean).join(" · ")}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${h(_(t.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(t._col)}${t.sub?" · "+h(_(t.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${h(t._col)}:${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${h(t._col)}:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No tournaments or records added yet.</p>'}
      </div>
    `:e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">News &amp; Official Updates</h3>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btnPrimary btnSm" data-admin-action="addNews">+ News</button>
            <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Update</button>
          </div>
        </div>
        ${[...m.news.map(t=>({...t,_col:"News"})),...m.updates.map(t=>({...t,_col:"Updates"}))].map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.9rem;">${t.pinned?"[Pinned] ":""}${h(_(t.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${h(t._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${h(t._col)}:${h(t._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${h(t._col)}:${h(t._docId)}:${t.pinned?"0":"1"}">${t.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${h(t._col)}:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${m.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${m.honours.length?m.honours.map(t=>{const n=t.image||ye(),r=!t.image||n===ye()||n===V.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(n)}" alt="${h(t.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${h(t.year||"")} · ${h(_(t.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(_(t.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${h(t._docId)}">Delete</button>
            </div>
          </div>`}).join(""):'<p class="sectionSub">No honours yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Gallery Photos (${m.gallery.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addGallery">+ Photo</button>
        </div>
        ${m.gallery.length?m.gallery.map(t=>`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${h(t.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${h(_(t.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${h(_(t.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No gallery photos yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Social Channels</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addSocial">+ Social</button>
        </div>
        ${m.socials.map(t=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${h(_(t.displayName||t.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${h(t.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${h(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${h(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${h(er())} (Code ${h(String(m.appVersionCode||fe.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${Qe({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      ${ft()?"":`
        <div class="infoBanner">
          <span><strong>Local Admin Mode:</strong> Connect Firebase Cloud Sync once if deleting or saving records returns a permission error.</span>
          <button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebaseBanner">Connect Sync</button>
        </div>
      `}
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([t,n])=>`<button type="button" class="segTab ${w.adminTab===t?"active":""}" data-admin-tab="${t}">${n}</button>`).join("")}
      </div>
      ${e}
    </div>
    ${Ho("admin")}
  `}function Ih(){let e="";return w.publicTab==="home"?e=Ph():w.publicTab==="squad"?e=Ah():w.publicTab==="matches"?e=Rh():w.publicTab==="gallery"?e=Ch():e=Th(),`
    ${Qe({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${e}</div>
    ${tr()}
    ${xh()}
  `}function G(){const e=document.getElementById("appViewport");if(!e)return;let t="";if(w.screen==="playerDetail"?t=Nh():w.screen==="subpage"?t=Lh():w.screen==="playerPortal"?t=Bh():w.screen==="playerAuth"?t=Yo():w.screen==="portalAuth"?t=Ko():w.screen==="admin"?t=Dh():t=Ih(),e.innerHTML=t+kh(),Oh(),w.screen==="public"&&w.publicTab==="matches"&&w.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&ih(n,Bo(m.matches))}}function Oh(){var o,l,c,d,p,f,u,b,$,g,v,x,S,E,A,T,W,M,C,B,U,P,O,ee,R,L,N;const e=k=>document.getElementById(k);(o=e("btnStepBack"))==null||o.addEventListener("click",()=>{qo()||he({screen:"public",publicTab:"home"})}),(l=e("btnOpenDrawer"))==null||l.addEventListener("click",()=>{rt(!0)});const t=e("drawerOverlay"),n=e("drawerPanel");if(t==null||t.addEventListener("click",k=>{k.target.id==="drawerOverlay"&&rt(!1)}),t&&n){let k=0,D=0,y=!1;n.addEventListener("touchstart",X=>{!w.drawerOpen||X.touches.length!==1||(k=X.touches[0].clientX,D=0,y=!0,t.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",X=>{if(!y||X.touches.length!==1)return;const K=X.touches[0].clientX-k;D=Math.min(0,K),n.style.transform=`translateX(${D}px)`},{passive:!0});const Q=()=>{y&&(y=!1,t.classList.remove("dragging"),n.style.transform="",D<=-68&&rt(!1))};n.addEventListener("touchend",Q,{passive:!0}),n.addEventListener("touchcancel",Q,{passive:!0})}(c=e("btnPickTheme"))==null||c.addEventListener("click",()=>{yr({currentTheme:w.theme,onSelectTheme:an})}),document.querySelectorAll("[data-pick-theme]").forEach(k=>{k.addEventListener("click",()=>{yr({currentTheme:w.theme,onSelectTheme:an})})}),(d=e("btnDrawerTheme"))==null||d.addEventListener("click",()=>{rt(!1),yr({currentTheme:w.theme,onSelectTheme:an})}),document.querySelectorAll("[data-quick-theme]").forEach(k=>{k.addEventListener("click",()=>an(k.dataset.quickTheme))}),(p=e("btnBrandHome"))==null||p.addEventListener("click",()=>{he({screen:"public",publicTab:"home"})}),(f=e("btnPortalPublicView"))==null||f.addEventListener("click",()=>{he({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(k=>{k.addEventListener("click",()=>{he({screen:"public",publicTab:"home"})})});const r=(k=null)=>{var y;rt(!1);const D=dt();if(k&&(Kt(k)||me())){w.portalMode="player",w.portalPlayerId=k,he({screen:"playerPortal"});return}if(!k&&D){w.portalMode="player",w.portalPlayerId=D,he({screen:"playerPortal"});return}w.playerLoginError="",w.playerAuthSelectedId=k||w.playerAuthSelectedId||((y=m.players[0])==null?void 0:y.id)||"RDM001",he({screen:"playerAuth",playerAuthSelectedId:w.playerAuthSelectedId})};(u=e("btnOpenPlayerPortal"))==null||u.addEventListener("click",()=>r()),(b=e("btnFooterPlayerPortal"))==null||b.addEventListener("click",()=>r()),($=e("btnDetailPlayerPortal"))==null||$.addEventListener("click",()=>{var D;const k=((D=e("btnDetailPlayerPortal"))==null?void 0:D.dataset.detailLoginPlayer)||w.detailPlayerId;r(k)});const a=()=>{rt(!1),he({screen:me()?"admin":"portalAuth",adminTab:"overview"})};(g=e("btnOpenAdminPortal"))==null||g.addEventListener("click",a),(v=e("btnFooterAdminPortal"))==null||v.addEventListener("click",a),(x=e("btnDownloadLatestApk"))==null||x.addEventListener("click",()=>{const k=un();if(Be()){Zo(k);return}ls(k.apkUrl||Zn()),I(`Downloading RDM Official APK v${k.latestVersion}...`)}),(S=e("btnCheckAppUpdate"))==null||S.addEventListener("click",async()=>{var D;I("Checking for latest update...");const k=await Lr();if(G(),(D=k==null?void 0:k.otaResult)!=null&&D.updated){I(`App updated silently to OTA v${k.otaResult.otaVersion||""}`);return}await sn(!0)}),(E=e("btnRetrySync"))==null||E.addEventListener("click",async()=>{await $e(),G()}),(A=e("btnInstallWebApp"))==null||A.addEventListener("click",async()=>{await $l()&&(G(),I("App installed"))});const i=()=>{qt({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await fs(),w.drawerOpen=!1,w.portalMode="public",w.portalPlayerId=null,w.screen==="playerPortal"?he({screen:"playerAuth"},{replace:!0}):G(),I("Player profile locked")}})};(T=e("btnPlayerLogout"))==null||T.addEventListener("click",i),(W=e("btnMorePlayerLogout"))==null||W.addEventListener("click",i),(M=e("btnLogout"))==null||M.addEventListener("click",()=>{qt({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const k=w.portalMode==="admin";await ms(),w.drawerOpen=!1,w.portalMode="public",w.portalPlayerId=null,k?he({screen:"portalAuth"},{replace:!0}):w.screen==="admin"?he({screen:"public",publicTab:"home"},{replace:!0}):G(),I("Signed out")}})}),(C=e("btnTogglePw"))==null||C.addEventListener("click",()=>{const k=e("loginPassword"),D=e("btnTogglePw");if(!k||!D)return;const y=k.type==="password";k.type=y?"text":"password",D.textContent=y?"Hide":"Show"}),(B=e("rdmPortalAuthForm"))==null||B.addEventListener("submit",async k=>{var y;k.preventDefault();const D=((y=e("loginPassword"))==null?void 0:y.value)||"";w.loginBusy=!0,w.loginError="",G();try{const Q=await Gl(D);w.loginBusy=!1,I(Q.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),he({screen:"admin",adminTab:"overview"},{replace:!0})}catch(Q){w.loginBusy=!1;const X=String((Q==null?void 0:Q.code)||(Q==null?void 0:Q.message)||"");X==="INVALID_ADMIN_PASSWORD"||X==="PASSWORD_REQUIRED"?w.loginError="Incorrect Admin password. Please enter the correct password.":w.loginError="Unable to unlock Admin Panel. Please try again.",G()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(k=>{k.addEventListener("click",()=>{w.playerAuthTab=k.dataset.playerAuthTab==="firebase"?"firebase":"password",w.playerLoginError="",G()})}),(U=e("playerLoginSelect"))==null||U.addEventListener("change",k=>{const D=String(k.target.value||"RDM001").toUpperCase();w.playerAuthSelectedId=D,w.playerLoginError="";const y=m.players.find(Q=>Q.id===D);if(y){const Q=Jt(y.image),X=e("playerLoginAvatar");X&&(X.src=Q.src,X.className=Q.cls,X.alt=y.name);const K=e("playerLoginMeta");K&&(K.textContent=`${Fe[y.id]||y.id} · ${y.id}`);const Z=e("playerLoginTitle");Z&&(Z.textContent=_(y.name));const se=e("playerLoginRole");se&&(se.textContent=_(y.role))}}),(P=e("btnTogglePlayerPw"))==null||P.addEventListener("click",()=>{const k=e("playerLoginPassword"),D=e("btnTogglePlayerPw");if(!k||!D)return;const y=k.type==="password";k.type=y?"text":"password",D.textContent=y?"Hide":"Show"}),(O=e("btnTogglePlayerFbPw"))==null||O.addEventListener("click",()=>{const k=e("playerFbPassword"),D=e("btnTogglePlayerFbPw");if(!k||!D)return;const y=k.type==="password";k.type=y?"text":"password",D.textContent=y?"Hide":"Show"}),(ee=e("btnPlayerForgotPw"))==null||ee.addEventListener("click",()=>{var D,y;const k=((y=(D=e("playerFbEmail"))==null?void 0:D.value)==null?void 0:y.trim())||"";Ht({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:k,required:!0}],submitLabel:"Send Reset Link",onSubmit:async Q=>{await Xl(Q.email),I("Password reset email sent")}})}),(R=e("rdmPlayerPasswordForm"))==null||R.addEventListener("submit",async k=>{var Q,X;k.preventDefault();const D=((Q=e("playerLoginSelect"))==null?void 0:Q.value)||w.playerAuthSelectedId||"RDM001",y=((X=e("playerLoginPassword"))==null?void 0:X.value)||"";w.playerAuthSelectedId=D,w.playerLoginBusy=!0,w.playerLoginError="",G();try{const K=await zl(D,y);w.playerLoginBusy=!1,w.portalMode="player",w.portalPlayerId=K.playerId;const Z=m.players.find(se=>se.id===K.playerId);I(`${_((Z==null?void 0:Z.name)||K.playerId)} profile unlocked`),he({screen:"playerPortal"},{replace:!0})}catch(K){w.playerLoginBusy=!1;const Z=String((K==null?void 0:K.code)||(K==null?void 0:K.message)||"");if(Z==="INVALID_PLAYER_PASSWORD"||Z==="PASSWORD_REQUIRED"){const se=m.players.find(q=>q.id===D);w.playerLoginError=`Incorrect password for ${_((se==null?void 0:se.name)||D)}. Please try again.`}else w.playerLoginError="Unable to unlock player profile. Please try again.";G()}}),(L=e("rdmPlayerFirebaseForm"))==null||L.addEventListener("submit",async k=>{var Q,X,K;k.preventDefault();const D=((X=(Q=e("playerFbEmail"))==null?void 0:Q.value)==null?void 0:X.trim())||"",y=((K=e("playerFbPassword"))==null?void 0:K.value)||"";w.playerLoginBusy=!0,w.playerLoginError="",G();try{const Z=await Kl(D,y);w.playerLoginBusy=!1,w.portalMode="player",w.portalPlayerId=Z.playerId;const se=m.players.find(q=>q.id===Z.playerId);I(`Signed in as ${_((se==null?void 0:se.name)||Z.playerId)}`),he({screen:"playerPortal"},{replace:!0})}catch(Z){w.playerLoginBusy=!1;const se=String((Z==null?void 0:Z.message)||(Z==null?void 0:Z.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(se)?w.playerLoginError="Invalid email or password. Please check your credentials.":w.playerLoginError=se||"Unable to sign in with Firebase account.",G()}}),Fh(),document.querySelectorAll("[data-public-tab]").forEach(k=>{k.addEventListener("click",()=>{he({screen:"public",publicTab:k.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(k=>{k.addEventListener("click",()=>{he({screen:"subpage",morePage:k.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(k=>{k.addEventListener("click",()=>{k.dataset.openPlayer&&he({screen:"playerDetail",detailPlayerId:k.dataset.openPlayer})}),k.tagName!=="BUTTON"&&k.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&k.dataset.openPlayer&&(D.preventDefault(),he({screen:"playerDetail",detailPlayerId:k.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(k=>{k.addEventListener("click",()=>{Hh(k.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(k=>{k.addEventListener("click",()=>{Qo(k.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(k=>{k.addEventListener("click",()=>{Za(k.dataset.openLiveScorer||"")})}),(N=e("btnDownloadDetailCard"))==null||N.addEventListener("click",async()=>{var D;const k=m.players.find(y=>y.id===w.detailPlayerId);if(k)try{const y=m.stats.find(Z=>Z.playerId===k.id)||null,Q=((D=m.availability.find(Z=>Z.playerId===k.id))==null?void 0:D.status)||"",X=String(k.name||"").trim().toUpperCase(),K=m.matches.filter(Z=>{const se=String((Z==null?void 0:Z.potm)||"").trim().toUpperCase();return se&&(se===k.id.toUpperCase()||X&&se===X)}).length;await ws({player:k,stat:y,availability:Q,potmCount:K,brandLogo:ye()})}catch{I("Unable to export profile card")}});const s=e("squadSearchInput");s&&s.addEventListener("input",k=>{const D=k.target.selectionStart;w.squadQuery=k.target.value,G();const y=document.getElementById("squadSearchInput");if(y){y.focus();try{y.setSelectionRange(D,D)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(k=>{k.addEventListener("click",()=>{w.squadFilter=k.dataset.squadFilter,G()})}),document.querySelectorAll("[data-matches-sub]").forEach(k=>{k.addEventListener("click",()=>{w.matchesSubTab=k.dataset.matchesSub,G()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(k=>{k.addEventListener("click",()=>{w.matchesStatusFilter=k.dataset.matchesStatusFilter||"ALL",G()})}),document.querySelectorAll("[data-gallery-album]").forEach(k=>{k.addEventListener("click",()=>{w.galleryAlbum=k.dataset.galleryAlbum,G()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(k=>{k.addEventListener("click",()=>{const y=m.gallery.filter(Q=>{const X=String(Q.album||"MEMORIES").toUpperCase();return w.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(X):X===w.galleryAlbum})[Number(k.dataset.zoomGallery)];y!=null&&y.image&&fi(y.image,_(y.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(k=>{k.addEventListener("click",()=>fi(k.dataset.zoomSrc,k.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(k=>{k.addEventListener("click",()=>ss(k.dataset.extUrl))}),Uh()}function nt(e){Ht({title:`Connect Sync · ${_(e.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async t=>{const n=await ma(t.email,t.password);if(n.role!=="admin"&&n.playerId!==e.id)throw await fs(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${e.id}`);G(),I("Cloud sync connected")}})}function Fh(){var i,s,o,l,c,d,p,f;const e=w.portalPlayerId||dt();if(w.screen!=="playerPortal"||!e||!Kt(e)&&!me())return;const t=m.players.find(u=>u.id===e);if(!t)return;const n=u=>document.getElementById(u),r=()=>ba(t.id)?!0:(nt(t),!1);(i=n("btnPlayerPortalVerify"))==null||i.addEventListener("click",()=>nt(t)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{var u;try{const b=m.stats.find(x=>x.playerId===t.id)||null,$=((u=m.availability.find(x=>x.playerId===t.id))==null?void 0:u.status)||"",g=String(t.name||"").trim().toUpperCase(),v=m.matches.filter(x=>{const S=String((x==null?void 0:x.potm)||"").trim().toUpperCase();return S&&(S===t.id.toUpperCase()||g&&S===g)}).length;await ws({player:t,stat:b,availability:$,potmCount:v,brandLogo:ye()})}catch{I("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&ic({onSaveDataUrl:async u=>{try{await Zt(t.id,{image:u}),G(),I("Profile photo updated live")}catch(b){if(Ut(b)){nt(t);return}throw b}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;qt({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Zt(t.id,{image:""}),G(),I("Photo reset to RDM logo")},onPermissionDenied:()=>nt(t)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let u=null;Ht({title:`Edit ${_(t.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:t.jersey||""},{name:"nick",label:"Nickname",value:t.nick||""},{name:"bio",label:"Bio",type:"textarea",value:t.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async b=>{u={jersey:b.jersey,nick:b.nick,bio:b.bio},await Zt(t.id,u),G(),I("Profile updated live")},onPermissionDenied:()=>nt(t)})});const a=async u=>{if(r())try{await bs(t.id,u),G(),I(`Availability: ${u}`)}catch(b){if(Ut(b)){nt(t);return}I((b==null?void 0:b.message)||"Failed to save availability")}};(d=n("btnPortalAvailYes"))==null||d.addEventListener("click",()=>a("AVAILABLE")),(p=n("btnPortalAvailNo"))==null||p.addEventListener("click",()=>a("UNAVAILABLE")),(f=n("btnPortalAddSocial"))==null||f.addEventListener("click",()=>{if(!r())return;const u=Array.isArray(t.socials)?t.socials:[];if(u.length>=3)return I("Maximum 3 social links allowed");Ht({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async b=>{const $=Ae(b.url);if(!$)throw new Error("Valid https:// link required");const g=[...u,{name:b.name,url:$}].slice(0,3);await Zt(t.id,{socials:g}),G(),I("Social link added live")},onPermissionDenied:()=>nt(t)})}),document.querySelectorAll("[data-portal-ext]").forEach(u=>{u.addEventListener("click",()=>ss(u.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(u=>{u.addEventListener("click",()=>{if(!r())return;const b=Number(u.dataset.portalDelSocial),$=Array.isArray(t.socials)?[...t.socials]:[];$.splice(b,1),qt({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Zt(t.id,{socials:$}),G(),I("Social link removed")},onPermissionDenied:()=>nt(t)})})})}function Uh(){var e,t;me()&&(document.querySelectorAll("[data-admin-tab]").forEach(n=>{n.addEventListener("click",()=>{he({screen:"admin",adminTab:n.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(n=>{n.addEventListener("click",()=>qh(n.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(n=>{n.addEventListener("click",()=>{const r=m.players.find(a=>a.id===n.dataset.adminEditPlayer);r&&be({title:`Edit ${_(r.name)}`,fields:[{name:"name",label:"Player Name",value:r.name,required:!0},{name:"role",label:"Role",value:r.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:r.detail,rows:3},{name:"jersey",label:"Jersey Number",value:r.jersey||""},{name:"nick",label:"Nickname",value:r.nick||""},{name:"bio",label:"Bio",type:"textarea",value:r.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async a=>{const i={...a};a.photo&&(i.image=await mt(a.photo,700,.74)),await Ql(r.id,i),G(),I("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminRemovePlayer,a=m.players.find(s=>s.id===r),i=async()=>{await rc(r),G(),I("Player removed")};qt({title:"Remove Player",message:`Remove ${_((a==null?void 0:a.name)||r)} (${r}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:i,onPermissionDenied:()=>at(i)})})}),(e=document.getElementById("btnAdminConnectFirebase"))==null||e.addEventListener("click",()=>{at()}),(t=document.getElementById("btnAdminConnectFirebaseBanner"))==null||t.addEventListener("click",()=>{at()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.adminEditStats,a=m.players.find(s=>s.id===r),i=m.stats.find(s=>s.playerId===r)||{};be({title:`Stats · ${_((a==null?void 0:a.name)||r)}`,fields:[{name:"matches",label:"Matches",type:"number",value:i.matches||0},{name:"runs",label:"Runs",type:"number",value:i.runs||0},{name:"highScore",label:"High Score",type:"number",value:i.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:i.wickets||0},{name:"fours",label:"Fours",type:"number",value:i.fours||0},{name:"sixes",label:"Sixes",type:"number",value:i.sixes||0},{name:"fifties",label:"50s",type:"number",value:i.fifties||0},{name:"hundreds",label:"100s",type:"number",value:i.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:i.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:i.economy||0},{name:"bestBowling",label:"Best Bowling",value:i.bestBowling||""},{name:"season",label:"Season",value:i.season||"2027"}],onSubmit:async s=>{const o=l=>Number(l||0)||0;await ge("PlayerStats",r,{playerId:r,matches:o(s.matches),runs:o(s.runs),highScore:o(s.highScore),wickets:o(s.wickets),fours:o(s.fours),sixes:o(s.sixes),fifties:o(s.fifties),hundreds:o(s.hundreds),strikeRate:o(s.strikeRate),economy:o(s.economy),bestBowling:String(s.bestBowling||"").trim(),season:String(s.season||"2027").trim()}),G(),I("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(n=>{n.addEventListener("click",()=>{var i;const r=n.dataset.adminAvail,a=((i=m.availability.find(s=>s.playerId===r))==null?void 0:i.status)||"AVAILABLE";be({title:`Availability · ${r}`,fields:[{name:"status",label:"Status",type:"select",value:a,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async s=>{await bs(r,s.status),G(),I("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(n=>{n.addEventListener("click",()=>{const r=m.matches.find(a=>a._docId===n.dataset.adminEditMatch);r&&Xo(r)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(n=>{n.addEventListener("click",()=>{const r=m.lineups.find(a=>a._docId===n.dataset.adminEditLineup);r&&be({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:r.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:r.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(r.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(r.subs||[]).join(",")}],onSubmit:async a=>{const i=l=>[...new Set(String(l||"").split(",").map(c=>c.trim().toUpperCase()).filter(c=>/^RDM\d{3}$/.test(c)))],s=i(a.players).slice(0,11),o=i(a.subs).filter(l=>!s.includes(l));if(s.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await ge("PlayingXI",r._docId,{title:a.title,match:a.match,players:s,subs:o,createdMs:r.createdMs||Date.now()}),G(),I("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditItem||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="Tournaments"){const o=m.tournaments.find(l=>l._docId===s);if(!o)return;be({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:o.name||"",required:!0},{name:"season",label:"Season / Year",value:o.season||""},{name:"status",label:"Status",type:"select",value:o.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:o.position||""},{name:"venueName",label:"Venue",value:o.venueName||o.venue||""}],onSubmit:async l=>{await ge("Tournaments",o._docId,{name:String(l.name||"").trim(),season:String(l.season||"").trim(),status:String(l.status||"UPCOMING").trim(),position:String(l.position||"").trim(),venueName:String(l.venueName||"").trim(),venue:String(l.venueName||"").trim(),createdMs:o.createdMs||Date.now()}),G(),I("Tournament updated")}})}else if(i==="TeamRecords"){const o=m.records.find(l=>l._docId===s);if(!o)return;be({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:o.title||"",required:!0},{name:"value",label:"Record Value",value:o.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:o.player||""},{name:"season",label:"Season / Year",value:o.season||""}],onSubmit:async l=>{await ge("TeamRecords",o._docId,{title:String(l.title||"").trim(),value:String(l.value||"").trim(),player:String(l.player||"").trim(),season:String(l.season||"").trim(),createdMs:o.createdMs||Date.now()}),G(),I("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminEditPost||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(i==="News"){const o=m.news.find(l=>l._docId===s);if(!o)return;be({title:"Edit Team News",fields:[{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await ge("News",o._docId,{title:l.title,text:l.text,pinned:!!l.pinned,createdMs:o.createdMs||Date.now()}),G(),I("News updated")}})}else if(i==="Updates"){const o=m.updates.find(l=>l._docId===s);if(!o)return;be({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:o.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:o.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:o.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:o.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!o.pinned}],onSubmit:async l=>{await ge("Updates",o._docId,{category:l.category,title:l.title,text:l.text,url:l.url,pinned:!!l.pinned,date:o.date||new Date().toISOString().slice(0,10),createdMs:o.createdMs||Date.now()}),G(),I("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(n=>{n.addEventListener("click",()=>{const r=m.honours.find(a=>a._docId===n.dataset.adminEditHonour);r&&be({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:r.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:r.title||"",required:!0},{name:"sub",label:"Tournament Name",value:r.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await mt(a.photo,900,.78):r.image||V.logoPath;await ge("Honours",r._docId,{year:String(a.year||"").trim(),title:String(a.title||"").trim(),sub:String(a.sub||"").trim(),image:i,order:r.order||99}),G(),I("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(n=>{n.addEventListener("click",()=>{const r=m.gallery.find(a=>a._docId===n.dataset.adminEditGallery);r&&be({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:r.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(r.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async a=>{const i=a.photo?await mt(a.photo,960,.72):r.image;await ge("Gallery",r._docId,{image:i,caption:a.caption,album:a.album,createdMs:r.createdMs||Date.now()}),G(),I("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(n=>{n.addEventListener("click",()=>{const r=m.socials.find(a=>a._docId===n.dataset.adminEditSocial);r&&be({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:r.name||"",required:!0},{name:"displayName",label:"Display Title",value:r.displayName||r.name||""},{name:"url",label:"URL",value:r.url||"",placeholder:"https://..."}],onSubmit:async a=>{await ge("Socials",r._docId,{name:a.name.toUpperCase(),displayName:a.displayName||a.name,url:a.url,icon:r.icon==="↗"?"":r.icon||"",order:r.order||9}),G(),I("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(n=>{n.addEventListener("click",async()=>{const r=String(n.dataset.adminPin||"").split(":"),a=r[0]||"",i=r[1]||"",s=r[2]||"0";if(!a||!i)return;const o=async()=>{await ac(a,i,s==="1"),G(),I(s==="1"?"Pinned to Home":"Unpinned")};try{await o()}catch(l){if(Ut(l)){at(o);return}I((l==null?void 0:l.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(n=>{n.addEventListener("click",()=>{const r=String(n.dataset.adminDel||""),a=r.indexOf(":"),i=a>0?r.slice(0,a):"",s=a>0?r.slice(a+1):"";if(!i||!s){I("Invalid record identifier");return}const o=async()=>{await nc(i,s),G(),I("Deleted")};qt({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:o,onPermissionDenied:()=>at(o)})})}))}function at(e){Ht({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async t=>{await Yl(t.email,t.password),typeof e=="function"?await e():(G(),I("Firebase Cloud Sync connected"))}})}function be(e){let t=null;Ht({...e,onSubmit:async n=>(t=n,await e.onSubmit(n)),onPermissionDenied:()=>at(async()=>{t&&typeof e.onSubmit=="function"&&await e.onSubmit(t)})})}function Xo(e=null){be({title:e?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(e==null?void 0:e.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(e==null?void 0:e.matchStatus)||(e==null?void 0:e.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(e==null?void 0:e.date)||""},{name:"time",label:"Time",type:"time",value:(e==null?void 0:e.time)||""},{name:"venueName",label:"Venue / Ground",value:(e==null?void 0:e.venueName)||(e==null?void 0:e.venue)||""},{name:"ourScore",label:"RDM Score",value:(e==null?void 0:e.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(e==null?void 0:e.oppScore)||""},{name:"result",label:"Result (if completed)",value:(e==null?void 0:e.result)||""},{name:"potm",label:"Player of the Match",value:(e==null?void 0:e.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(e==null?void 0:e.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async t=>{await ge("Matches",(e==null?void 0:e._docId)||null,{...t,venue:t.venueName,status:t.matchStatus==="COMPLETED"?"RESULT":t.matchStatus,createdMs:(e==null?void 0:e.createdMs)||Date.now()}),G(),I("Match saved")}})}function qh(e){if(e==="liveScorer")return Za("");if(e==="addMatch")return Xo(null);if(e==="addNews")return be({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async t=>{await ge("News",null,{title:t.title,text:t.text,pinned:!!t.pinned,createdMs:Date.now()}),G(),I("News added")}});if(e==="addUpdate")return be({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async t=>{await ge("Updates",null,{category:t.category,title:t.title,text:t.text,url:t.url,pinned:!!t.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),G(),I("Update saved")}});if(e==="addGallery")return be({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async t=>{if(!t.photo)throw new Error("Image required");const n=await mt(t.photo,960,.72);await ge("Gallery",null,{image:n,caption:t.caption,album:t.album,createdMs:Date.now()}),G(),I("Photo uploaded")}});if(e==="addPlayer"){const t=m.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...t)+1).padStart(3,"0")}`;return be({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await mt(r.photo,700,.74):"",i=Date.now();await ge("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:m.players.length+1,active:!0,createdMs:i,updatedMs:i}),G(),I("Player added")}})}if(e==="addLineup")return be({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async t=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(t.players).slice(0,11),a=n(t.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await ge("PlayingXI",null,{title:t.title,match:t.match,players:r,subs:a,createdMs:Date.now()}),G(),I("Playing XI published")}});if(e==="addHonour")return be({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.photo?await mt(t.photo,900,.78):V.logoPath;await ge("Honours",null,{year:String(t.year||"").trim(),title:String(t.title||"").trim(),sub:String(t.sub||"").trim(),image:n,order:m.honours.length+1}),G(),I("Honour saved")}});if(e==="addTournament")return be({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async t=>{await ge("Tournaments",null,{name:String(t.name||"").trim(),season:String(t.season||"").trim(),status:String(t.status||"UPCOMING").trim(),position:String(t.position||"").trim(),venueName:String(t.venueName||"").trim(),venue:String(t.venueName||"").trim(),createdMs:Date.now()}),G(),I("Tournament added")}});if(e==="addRecord")return be({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async t=>{await ge("TeamRecords",null,{...t,createdMs:Date.now()}),G(),I("Record saved")}});if(e==="editAppConfig")return be({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:er(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(m.appVersionCode||fe.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:m.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:Zn(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:$h()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!m.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.logoPhoto?await mt(t.logoPhoto,600,.8):"";await Zl({appVersion:t.appVersion,appVersionCode:t.appVersionCode,updateNotes:t.updateNotes,forceUpdate:!!t.forceUpdate,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,logo:n}),G(),I("APK update settings synced to all devices")}});if(e==="addSocial")return be({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async t=>{await ge("Socials",null,{name:t.name.toUpperCase(),displayName:t.displayName||t.name,url:t.url,icon:"",order:m.socials.length+1}),G(),I("Social channel added")}})}function Hh(e=""){const n=Ya(m.players,m.stats,m.matches,m.achievements).ranked;if(!n.length){I("No squad players available to compare");return}let r=e&&n.some(s=>s.p.id===e)?e:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(u=>u.p.id===r)||n[0],o=n.find(u=>u.p.id===a)||n[Math.min(1,n.length-1)]||s,l=vn(s.p.image,ye()),c=vn(o.p.image,ye()),d=u=>n.map(b=>`
      <option value="${h(b.p.id)}" ${b.p.id===u?"selected":""}>${h(_(b.p.name))} (${h(Fe[b.p.id]||b.p.id)})</option>
    `).join(""),f=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([u,b,$,g,v,x])=>{const S=Number(v!==void 0?v:b),E=Number(x!==void 0?x:$);let A=!1,T=!1;return g==="high"||g==="none"&&v!==void 0?S>E?A=!0:E>S&&(T=!0):g==="low"&&S>0&&E>0&&(S<E?A=!0:E<S&&(T=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${A?" is-leader":""}">${h(String(b))}</div>
          <div class="compareMetricLabel">${h(u)}</div>
          <div class="compareVal num${T?" is-leader":""}">${h(String($))}</div>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${h(l.src)}" alt="${h(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${s.potmCount>0?gn(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(_(s.p.name))}</strong>
            <span>${h(_(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${h(c.src)}" alt="${h(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${V.logoPath}'">
            ${o.potmCount>0?gn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${h(_(o.p.name))}</strong>
            <span>${h(_(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${f}</div>
    `};ya({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",p=>{r=p.target.value,o.innerHTML=i(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",p=>{a=p.target.value,o.innerHTML=i(),l()})};l()}})}const ta="RDM_SCORER_UNDO_";function Pr(e){if(!e)return[];try{const t=localStorage.getItem(`${ta}${e}`),n=t?JSON.parse(t):[];return Array.isArray(n)?n:[]}catch{return[]}}function Ji(e,t){if(e)try{localStorage.setItem(`${ta}${e}`,JSON.stringify(t.slice(-120)))}catch{try{localStorage.setItem(`${ta}${e}`,JSON.stringify(t.slice(-30)))}catch{}}}function Qi(e){var n,r,a,i;const t=new Set;return m.players.forEach(s=>{s!=null&&s.name&&t.add(_(s.name))}),(((n=e==null?void 0:e.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((r=e==null?void 0:e.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((a=e==null?void 0:e.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((i=e==null?void 0:e.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),[...t].map(s=>`<option value="${h(s)}">`).join("")}function Wh(e,t=new Set){var i,s,o,l;const n=[],r=new Set([...t].map(c=>String(c).toLowerCase())),a=c=>{const d=String(c||"").trim();if(!d)return;const p=d.toLowerCase();r.has(p)||(r.add(p),n.push(d))};return m.players.forEach(c=>a(_((c==null?void 0:c.name)||""))),(((i=e==null?void 0:e.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=e==null?void 0:e.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=e==null?void 0:e.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=e==null?void 0:e.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function Jo(e,t){const n=gh(e,t);try{if(navigator.share){await navigator.share({title:`RDM vs ${_(e.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),I("Scorecard summary copied to share!")}catch{I("Unable to copy scorecard")}}function Qo(e){const t=()=>m.matches.find(s=>s._docId===e),n=t();if(!n){I("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Oe(s)==="LIVE",c=_(s.opponent||"Opponent"),d=zt(s),p=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),f=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),u=sh(s.partnerships||""),b=(v,x,S,E)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(x)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${v.map(A=>{var M;const T=A.b>0?(A.r/A.b*100).toFixed(1):"0.0",W=l&&((M=d.live)==null?void 0:M.str)&&A.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${h(A.n)}${W?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${h(A.out||"not out")}</div></td><td><strong>${A.r}</strong></td><td>${A.b}</td><td>${A.f4}</td><td>${A.f6}</td><td>${T}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${E} (Wd ${S.wd}, Nb ${S.nb}, B ${S.b}, Lb ${S.lb}${S.p?`, Pen ${S.p}`:""})</div>
        </div>
      `,$=(v,x)=>!v||!v.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${h(x)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${v.map(S=>{const E=S.b>0?(S.r/(S.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${h(S.n)}</strong></td><td>${Le(S.b)}</td><td>${S.m}</td><td>${S.r}</td><td><strong>${S.w}</strong></td><td>${E}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const v=d.lastCompletedOver;g=`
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
              <small>${d.bowlerRow?`${Le(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(nr).join("")}
            </div>
          `:""}
          ${v?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${v.o} · ${h(v.b)}): <strong>${v.r} run${v.r===1?"":"s"}</strong>, ${v.w} wkt · Score: <strong>${v.t}/${v.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${h([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${h(s.tossWinner)} opted to ${h(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${h(_(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${h(_(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const v=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,x=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&x.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const S=x.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${x.map(T=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${T.w}${T.w===1?"st":T.w===2?"nd":T.w===3?"rd":"th"} wkt</strong> · ${h(T.b1)} &amp; ${h(T.b2)}${T.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${T.r} (${T.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",E=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${h(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${h(c)}:</strong> ${h(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",A=v?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.bowling)}</pre></div>`:""}
        ${u?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(u)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${h(s.fow)}</pre></div>`:""}
      `;g=v?`${b(d.batters.R,"RDM",d.rSide.x,p)}${$(d.bowlers.O,c)}${b(d.batters.O,c,d.oSide.x,f)}${$(d.bowlers.R,"RDM")}${S}${E}`:A||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=yh(d,c);else{const v=[...d.recentBalls].reverse().filter(S=>a==="BOUNDARY"?S.code==="4"||S.code==="6":a==="WICKET"?S.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${v.length?`<div class="stackList">${v.map(S=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${nr(S.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${h(S.over)} · ${h(S.text||S.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${h(S.bowler||"")} to ${h(S.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${h(d.ourDisplay)}</span>
        <span>${h(c)}: ${h(d.oppDisplay)}</span>
      </div>
      <div class="filterRow filterRowAuto" style="margin-bottom:10px;">
        <button type="button" class="segTab ${r==="strategy"?"active":""}" data-live-sc-tab="strategy">Summary</button>
        <button type="button" class="segTab ${r==="scorecard"?"active":""}" data-live-sc-tab="scorecard">Scorecard</button>
        <button type="button" class="segTab ${r==="graphs"?"active":""}" data-live-sc-tab="graphs">Overs &amp; Stats</button>
        <button type="button" class="segTab ${r==="balls"?"active":""}" data-live-sc-tab="balls">Balls</button>
      </div>
      ${g}
      <div class="liveActionBar" style="margin-top:12px;justify-content:space-between;">
        <button type="button" class="btnSecondary btnSm" data-sheet-share-scorecard>Share Scorecard</button>
        ${me()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};ya({title:`RDM vs ${_(n.opponent||"Opponent")}`,subtitle:`${Oe(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var f,u;l.querySelectorAll("[data-live-sc-tab]").forEach(b=>{b.addEventListener("click",()=>{r=b.dataset.liveScTab||"strategy";const $=t();$&&(l.innerHTML=i($),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(b=>{b.addEventListener("click",()=>{a=b.dataset.ballFilter||"ALL";const $=t();$&&(l.innerHTML=i($),c())})}),(f=l.querySelector("[data-sheet-share-scorecard]"))==null||f.addEventListener("click",()=>{const b=t();b&&Jo(b,zt(b))}),(u=l.querySelector("[data-sheet-open-scorer]"))==null||u.addEventListener("click",()=>{o(),Za(e)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const f=t();f&&(l.innerHTML=i(f),c())};window.addEventListener("rdm-matches-updated",d);const p=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),p.disconnect())});p.observe(document.body,{childList:!0})}})}function Za(e=""){if(!me()){I("Unlock Admin Panel to use Live Scorer");return}let t=e||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>m.matches.find(f=>f._docId===t)||null,l=f=>Fo(f)||Zr(f),c=(f,u)=>{if(!f||!u)return;const b=Pr(f);b.push(JSON.stringify(u)),Ji(f,b)},d=()=>{var $,g;const f=m.matches.filter(v=>Oe(v)!=="CANCELLED"),u=($=m.players[0])!=null&&$.name?_(m.players[0].name):"Rehan Akhtar",b=(g=m.players[2])!=null&&g.name?_(m.players[2].name):"Saif Ali";return`
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match (Quick Setup)</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                ${[6,8,10,12,15,20].map(v=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;padding:2px 8px;" data-qs-overs="${v}">${v}</button>`).join("")}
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
          <datalist id="rdmScorerPlayers">${Qi(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${f.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${f.slice(0,10).map(v=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${h(_(v.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${h(_(v.matchStatus||v.status||"Match"))} · ${h(v.ourScore||"0/0")} vs ${h(v.oppScore||"0/0")} · ${h(v.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${h(v._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},p=f=>{const u=l(f),b=zt(f),$=_(f.opponent||"Opponent"),g=Pr(t).length,v=Qi(u),x=b.batKey,S=x==="R"?"O":"R",E=(u.bt[x]||[]).filter(P=>P.out==="retired hurt"||P.out==="not out"&&P.n!==u.str&&P.n!==u.nstr),A=(u.bw[S]||[]).map(P=>P.n).filter(P=>P&&P.toLowerCase()!==(u.bwl||"").toLowerCase()),T=new Set((u.bt[x]||[]).filter(P=>P.out&&P.out!=="not out"&&P.out!=="retired hurt").map(P=>P.n)),W=Wh(u,T),M=n!=="NONE"?`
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
    `:"",C=b.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${A.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${A.slice(0,6).map(P=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${h(P)}">${h(P)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",B=a==="STR"?`Edit / Change Striker (${u.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${u.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${u.bwl||"TBA"})`:"",U=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${h(B)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${h(a==="STR"?u.str:a==="NSTR"?u.nstr:u.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${W.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${W.slice(0,8).map(P=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${h(P)}">${h(P)}</button>`).join("")}
          </div>
        `:""}
        <div class="liveActionBar" style="margin-top:0;">
          <button type="button" class="btnPrimary btnSm" id="btnEditSlotRename">Rename Current</button>
          <button type="button" class="btnSecondary btnSm" id="btnEditSlotReplace">Switch Player</button>
        </div>
      </div>
    `:"";return`
      <datalist id="rdmScorerPlayers">${v}</datalist>

      <div class="scorerPanelBox kdmScoreHero" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${u.inn} · ${u.bat==="RDM"?"RDM Batting":`${h($)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${u.ov} Ov${u.tgt>0?` · Target ${u.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${h(b.ourDisplay)}</span>
          <span>${h($)}: ${h(b.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${b.tone==="win"?"is-win":b.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${h(b.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${h(b.crrText)}${b.target>0?` · RRR ${h(b.rrrText)}`:""} · P'ship ${u.pt.r} (${u.pt.b}b)</div>
        </div>
        ${u.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${u.cor||0}r)</span>${u.co.map(nr).join("")}</div>`:""}
      </div>

      ${C}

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
          <div class="kdmCreaseStat num">${b.bowlerRow?`${Le(b.bowlerRow.b)}-${b.bowlerRow.m}-${b.bowlerRow.r}-${b.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${U}
      ${M}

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
            ${E.length?`<div class="kdmChipRow" style="margin-top:4px;">${E.map(P=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${h(P.n)}">${h(P.n)} (resume)</button>`).join("")}</div>`:""}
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${h(f.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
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
    `};ya({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:t&&o()?p(o()):d(),onReady:(f,u)=>{const b=f.querySelector(".customSheetBody"),$=()=>{const x=t?o():null;b.innerHTML=x?p(x):d(),v()},g=async(x,S={})=>{if(s||!t)return;const E=o();if(E){s=!0;try{const A=Xi(E,x,S);await hi(t,A),G(),$(),S.complete&&I("Match completed & synced live!")}catch(A){Ut(A)?at(()=>$()):I((A==null?void 0:A.message)||"Unable to sync ball")}finally{s=!1}}},v=()=>{var A,T,W,M,C,B,U,P,O,ee,R,L,N,k,D,y,Q,X,K,Z,se,q,ae,le;const x=b.querySelector("#liveQuickStartForm");if(x){b.querySelectorAll("[data-qs-overs]").forEach(H=>{H.addEventListener("click",()=>{const z=b.querySelector("#qsOversInput");z&&(z.value=H.dataset.qsOvers)})});const F=()=>{var ne,te;const H=(ne=b.querySelector("#qsTossWinner"))==null?void 0:ne.value,z=(te=b.querySelector("#qsTossDecision"))==null?void 0:te.value,J=b.querySelector("#qsBattingSide");J&&H&&z&&(J.value=H==="RDM"&&z==="BAT"||H==="OPP"&&z==="BOWL"?"RDM":"OPP")};(A=b.querySelector("#qsTossWinner"))==null||A.addEventListener("change",F),(T=b.querySelector("#qsTossDecision"))==null||T.addEventListener("change",F),x.addEventListener("submit",async H=>{if(H.preventDefault(),!s){s=!0;try{const z=new FormData(x),J=String(z.get("opponent")||"").trim(),ne=Math.max(1,Math.min(50,Number(z.get("overs"))||20)),te=String(z.get("tossWinner")||"RDM"),Re=String(z.get("tossDecision")||"BAT"),Ee=String(z.get("battingSide")||"RDM"),tt=String(z.get("venueName")||"Mahuawan Ground").trim(),_e=String(z.get("striker")||"").trim(),oe=String(z.get("nonStriker")||"").trim(),xt=String(z.get("bowler")||"").trim(),Ce={opponent:J,overs:ne,tossWinner:te==="OPP"?"OPPONENT":"RDM",tossDecision:Re==="BOWL"?"BOWLING":"BATTING",venueName:tt,venue:tt,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},_t=Zr(Ce,{battingSide:Ee,oversLimit:ne,tossWinner:te,tossDecision:Re,striker:_e,nonStriker:oe,bowler:xt}),je={...Ce,...Xi(Ce,_t)};t=await hi(null,je),G(),$(),I("Live match started!")}catch(z){Ut(z)?at(()=>$()):I((z==null?void 0:z.message)||"Unable to start live match")}finally{s=!1}}})}b.querySelectorAll("[data-pick-live-match]").forEach(F=>{F.addEventListener("click",()=>{t=F.dataset.pickLiveMatch,$()})});const S=o();if(!S)return;b.querySelectorAll("[data-tap-edit-slot]").forEach(F=>{F.addEventListener("click",()=>{const H=F.dataset.tapEditSlot;a=a===H?"":H,$()})}),(W=b.querySelector("#btnCloseEditSlot"))==null||W.addEventListener("click",()=>{a="",$()}),b.querySelectorAll("[data-fill-edit-name]").forEach(F=>{F.addEventListener("click",()=>{const H=b.querySelector("#inpEditSlotName");H&&(H.value=F.dataset.fillEditName)})});const E=async F=>{var ne,te;const H=(te=(ne=b.querySelector("#inpEditSlotName"))==null?void 0:ne.value)==null?void 0:te.trim();if(!H){I("Enter a player name");return}const z=l(S);c(t,z);const J=_r(z,a,H,F);a="",await g(J),I(F==="RENAME"?"Player renamed":"Player switched")};(M=b.querySelector("#btnEditSlotRename"))==null||M.addEventListener("click",()=>E("RENAME")),(C=b.querySelector("#btnEditSlotReplace"))==null||C.addEventListener("click",()=>E("REPLACE")),b.querySelectorAll("[data-quick-next-bowler]").forEach(F=>{F.addEventListener("click",async()=>{const H=l(S);c(t,H),await g(_r(H,"BWL",F.dataset.quickNextBowler,"REPLACE")),I(`Bowler: ${F.dataset.quickNextBowler}`)})}),(B=b.querySelector("#btnConfirmNextBowler"))==null||B.addEventListener("click",async()=>{var z,J;const F=(J=(z=b.querySelector("#inpNextBowlerPrompt"))==null?void 0:z.value)==null?void 0:J.trim();if(!F){I("Select next bowler");return}const H=l(S);c(t,H),await g(_r(H,"BWL",F,"REPLACE"))}),b.querySelectorAll("[data-toggle-extra]").forEach(F=>{F.addEventListener("click",()=>{const H=F.dataset.toggleExtra;n=n===H?"NONE":H,n!=="NB"&&(r=!1),$()})}),(U=b.querySelector("#btnClearExtraMod"))==null||U.addEventListener("click",()=>{n="NONE",r=!1,$()}),(P=b.querySelector("#btnToggleNbBye"))==null||P.addEventListener("click",()=>{r=!r,$()}),b.querySelectorAll("[data-score-runs]").forEach(F=>{F.addEventListener("click",async()=>{const H=Number(F.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&H===0){I("Bye/Leg Bye needs at least 1 run");return}const z=l(S);c(t,z);const J=Tn(z,{runs:H,extraType:n,nbBye:r});n="NONE",r=!1,await g(J)})}),(O=b.querySelector("[data-score-custom-5]"))==null||O.addEventListener("click",async()=>{const F=l(S);c(t,F);const H=Tn(F,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(H)}),(ee=b.querySelector("#btnScrSwapStrike"))==null||ee.addEventListener("click",async()=>{const F=l(S);c(t,F),await g(ch(F))}),(R=b.querySelector("#btnScrUndo"))==null||R.addEventListener("click",async()=>{const F=Pr(t),H=F.pop();H&&(Ji(t,F),await g(JSON.parse(H)),I("Undid last action"))}),b.querySelectorAll("[data-close-subpanel]").forEach(F=>{F.addEventListener("click",()=>{i="",$()})}),(L=b.querySelector("#btnScrToggleWicket"))==null||L.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",$()}),(N=b.querySelector("#scrDismissal"))==null||N.addEventListener("change",F=>{const H=b.querySelector("#scrOutBatterWrap");H&&(H.style.display=F.target.value==="run out"?"block":"none")}),b.querySelectorAll("[data-fill-next-batter]").forEach(F=>{F.addEventListener("click",()=>{const H=b.querySelector("#scrNextBatter");H&&(H.value=F.dataset.fillNextBatter)})}),(k=b.querySelector("#btnScrConfirmWicket"))==null||k.addEventListener("click",async()=>{var tt,_e,oe,xt,Ce,_t,je;const F=l(S),H=((tt=b.querySelector("#scrDismissal"))==null?void 0:tt.value)||"b",z=((_e=b.querySelector("#scrOutSide"))==null?void 0:_e.value)||"STR",J=((xt=(oe=b.querySelector("#scrFielder"))==null?void 0:oe.value)==null?void 0:xt.trim())||"",ne=Number((Ce=b.querySelector("#scrWicketRuns"))==null?void 0:Ce.value)||0,te=((je=(_t=b.querySelector("#scrNextBatter"))==null?void 0:_t.value)==null?void 0:je.trim())||"";c(t,F),i="";const Re=n;n="NONE",r=!1;const Ee=Tn(F,{runs:ne,extraType:Re,isWicket:!0,dismissal:H,fielder:J,outSide:z,nextBatter:te});await g(Ee)}),(D=b.querySelector("#btnScrRetireToggle"))==null||D.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",$()}),(y=b.querySelector("#btnScrConfirmRetire"))==null||y.addEventListener("click",async()=>{var J,ne,te;const F=l(S),H=((J=b.querySelector("#scrRetireWho"))==null?void 0:J.value)||"STR",z=((te=(ne=b.querySelector("#scrRetireNext"))==null?void 0:ne.value)==null?void 0:te.trim())||"";c(t,F),i="",await g(dh(F,{who:H,nextBatter:z}))}),(Q=b.querySelector("#btnScrPenaltyToggle"))==null||Q.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",$()}),(X=b.querySelector("#btnScrConfirmPenalty"))==null||X.addEventListener("click",async()=>{var J,ne,te;const F=l(S),H=Math.max(1,Number((J=b.querySelector("#scrPenaltyRuns"))==null?void 0:J.value)||5),z=((te=(ne=b.querySelector("#scrPenaltyNote"))==null?void 0:ne.value)==null?void 0:te.trim())||"";c(t,F),i="",await g(Tn(F,{runs:H,extraType:"PEN",commentary:z?`Penalty +${H} (${z})`:""}))}),(K=b.querySelector("#btnScrSwitchInnings"))==null||K.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",$()}),(Z=b.querySelector("#btnScrConfirmInnings"))==null||Z.addEventListener("click",async()=>{var z,J,ne,te,Re,Ee;const F=l(S);c(t,F),i="";const H=ph(F,{striker:((J=(z=b.querySelector("#scrInnStriker"))==null?void 0:z.value)==null?void 0:J.trim())||"",nonStriker:((te=(ne=b.querySelector("#scrInnNonStriker"))==null?void 0:ne.value)==null?void 0:te.trim())||"",bowler:((Ee=(Re=b.querySelector("#scrInnBowler"))==null?void 0:Re.value)==null?void 0:Ee.trim())||""});await g(H),I("2nd Innings started")}),(se=b.querySelector("#btnScrFinishToggle"))==null||se.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",$()}),(q=b.querySelector("#btnScrConfirmFinish"))==null||q.addEventListener("click",async()=>{var J,ne,te;const F=l(S),H=((J=b.querySelector("#scrFinishResult"))==null?void 0:J.value)||"",z=((te=(ne=b.querySelector("#scrFinishPotm"))==null?void 0:ne.value)==null?void 0:te.trim())||"";i="",await g(F,{complete:!0,result:H,potm:z}),u()}),(ae=b.querySelector("#btnScrShare"))==null||ae.addEventListener("click",()=>{Jo(S,zt(S))}),(le=b.querySelector("#btnScrViewPublic"))==null||le.addEventListener("click",()=>{u(),Qo(t)})};v()}})}async function Zo(e){const t=Be(),n=t?await _l():!0;sc({currentVersion:e.currentVersion,currentCode:e.currentCode,latestVersion:e.latestVersion,latestCode:e.latestCode,notes:e.notes,forceUpdate:e.forceUpdate,isNative:t,needsInstallPermission:t&&!n,onOpenPermissionSettings:()=>Pl(),onSubscribeProgress:r=>Rl(r),onDownload:async()=>t?await Ml(e.apkUrl||Zn()):(ls(e.apkUrl||Zn()),I(`Downloading RDM Official APK v${e.latestVersion}...`),{started:!0})})}async function sn(e=!1){const t=un();if(!t.hasUpdate)return e&&I(`You are on the latest version (v${t.currentVersion} · Code ${t.currentCode})`),!1;const n=await Il({checkResult:t,forcePrompt:e,onPrompt:r=>Zo(r)});return!!(n!=null&&n.prompted)}function Vh(){if(qo())return;const e=Date.now();if(e-w.lastBackPressAt<2e3){xl();return}w.lastBackPressAt=e,I("Press back again to exit RDM Official")}function jh(){const e=document.getElementById("rdmWelcomeSplash");if(!e)return;const t=()=>{!e||e.dataset.done==="1"||(e.dataset.done="1",e.classList.add("is-leaving"),setTimeout(()=>{try{e.remove()}catch{}},380))};e.addEventListener("click",t,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(t,n?60:1450)}async function Gh(){an(w.theme),jh(),requestAnimationFrame(()=>An());try{const r=new URLSearchParams(window.location.search).get("key")||"";if(r.trim()){const a=await ll(r);(a==null?void 0:a.role)==="admin"?(w.portalMode="admin",w.screen="portalAuth"):(a==null?void 0:a.role)==="player"&&a.playerId&&(w.portalMode="player",w.portalPlayerId=a.playerId,w.screen="playerPortal")}}catch{}const e=Uo();de.length=0,de.push(e);try{window.history.replaceState({rdmIdx:0},"",Ot(e))}catch{}window.addEventListener("popstate",()=>{if(Et()){gs();try{window.history.pushState({rdmIdx:de.length-1},"",Ot(de[de.length-1]))}catch{}return}if(w.drawerOpen){rt(!1);try{window.history.pushState({rdmIdx:de.length-1},"",Ot(de[de.length-1]))}catch{}return}de.length>1&&(de.pop(),Qa(de[de.length-1]))}),await kl(Vh),window.addEventListener("rdm-pwa-ready",()=>{(w.screen==="public"&&w.publicTab==="more"||w.screen==="subpage"&&w.morePage==="download")&&G()}),await $e();let t=Date.now(),n=!1;Lr().then(r=>{var a;(a=r==null?void 0:r.otaResult)!=null&&a.updated&&I(`Updated silently to v${r.otaResult.otaVersion||""}`),sn(!1)}).catch(()=>{}),El(()=>{$e().then(()=>{Et()?n=!0:G()}).catch(()=>{});const r=Date.now();r-t<3e4||(t=r,Lr().then(()=>{sn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{$e().then(()=>{Et()?n=!0:G()}).catch(()=>{})}),window.addEventListener("rdm-overlay-closed",()=>{n&&!Et()&&(n=!1,G(),sn(!1))}),jl(()=>{const r=document.activeElement,a=r&&(r.tagName==="INPUT"||r.tagName==="TEXTAREA"||r.tagName==="SELECT");!Et()&&!a?(n=!1,G(),sn(!1)):n=!0}),Jl(({role:r,playerId:a,verified:i})=>{if(i&&r==="player"&&a&&(w.portalPlayerId=a,w.screen==="playerAuth")){w.portalMode="player",he({screen:"playerPortal"},{replace:!0}),An();return}w.portalMode==="admin"?i&&r==="admin"?he({screen:"admin",adminTab:"overview"},{replace:!0}):he({screen:"portalAuth"},{replace:!0}):w.screen==="portalAuth"&&i&&r==="admin"?he({screen:"admin",adminTab:"overview"},{replace:!0}):w.screen==="admin"&&!(i&&r==="admin")?he({screen:"portalAuth"},{replace:!0}):w.screen==="playerPortal"&&!(Kt(w.portalPlayerId||dt())||me())?he({screen:"playerAuth"},{replace:!0}):G(),An()}),setTimeout(()=>An(),1200)}Gh();export{ia as W};
