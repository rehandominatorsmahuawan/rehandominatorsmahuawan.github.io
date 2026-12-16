(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=n(a);fetch(a.href,i)}})();const fe={versionName:"1.3.1",versionCode:6},ss="https://rehandominatorsmahuawan.github.io/metadata.json",gl="https://rehandominatorsmahuawan.github.io/version.json",vl="https://rehandominatorsmahuawan.github.io/ota/manifest.json",wl=["rehanalam7124517@gmail.com","rehahalam7124517@gmail.com","admin@rdm-official.in"],ci={"rdm.admin":"admin@rdm-official.in","rdm-admin":"admin@rdm-official.in",admin:"admin@rdm-official.in"};function os(e=""){const t=String(e||"").trim();if(!t)return"";const n=t.toLowerCase();return Object.prototype.hasOwnProperty.call(ci,n)?ci[n]:t}function Tr(e="0.0.0",t="0.0.0"){const n=s=>String(s||"").replace(/^v/i,"").split(/[^0-9]+/).filter(Boolean).map(Number),r=n(e),a=n(t),i=Math.max(r.length,a.length,3);for(let s=0;s<i;s++){const o=r[s]||0,l=a[s]||0;if(o<l)return-1;if(o>l)return 1}return 0}const W={appName:"RDM Official",orgName:"REHAN DOMINATORS MAHUAWAN",shortName:"RDM",location:"MAHUAWAN • GOPALGANJ • BIHAR",locationLabel:"Mahuawan, Gopalganj, Bihar",founded:"2024",motto:"ONE TEAM • ONE DREAM • ONE DOMINATION",tagline:"YOUR TEAM. YOUR PRIDE. YOUR GAME.",subtitle:"THE HOME OF REHAN DOMINATORS MAHUAWAN",captainContactUrl:"https://wa.me/918521254605",captainPhoneDisplay:"+91 85212 54605",appVersion:fe.versionName,metadataUrl:ss,apkDownloadUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest/download/RDM-Official.apk",apkReleasesUrl:"https://github.com/RehanDominatorsMahuawan/RehanDominatorsMahuawan.github.io/releases/latest",websiteUrl:"https://rehandominatorsmahuawan.github.io/",logoPath:"assets/rdm-logo.png",heroImagePath:"src/assets/images/hero_cricket_stadium_action_1796305990277.jpg",heritageImagePath:"src/assets/images/craft_cricket_gear_editorial_1796305990590.jpg"},Ue={RDM001:"RA08",RDM003:"SA-V",RDM006:"SO-WK",RDM004:"AKA",RDM002:"ASI",RDM007:"WSM",RDM008:"JBD",RDM010:"GLM",RDM011:"SHA57",RDM005:"SAL02",RDM012:"LKY",RDM016:"KLF",RDM009:"SKH",RDM013:"ABS",RDM014:"SBA",RDM015:"ZSN",RDM017:"JVD"},Nr={RDM001:{nick:"The Skipper",bio:"Captain and all-rounder who leads from the front with discipline, confidence and team-first cricket."},RDM002:{nick:"The Anchor",bio:"A reliable top-order batsman who values a solid start, smart shot selection and steady runs."},RDM003:{nick:"The Game Changer",bio:"Vice-captain and all-rounder who brings flexibility, energy and impact through every phase of the game."},RDM004:{nick:"The Attacker",bio:"An aggressive strike opener and fast-bowling all-rounder built to set the tempo and deliver under pressure."},RDM005:{nick:"The Finisher",bio:"A calm middle-order batsman who backs his shots and looks to finish innings with confidence."},RDM006:{nick:"The Gloveman",bio:"The team main wicket-keeper and a versatile batsman who adds energy, awareness and balance to the team."},RDM007:{nick:"The Complete Package",bio:"A top-order all-rounder who can contribute with bat and ball across every phase of the match."},RDM008:{nick:"The Middle Rock",bio:"A dependable middle-order batsman focused on building partnerships and keeping the innings moving."},RDM009:{nick:"The Closer",bio:"A finisher who enjoys pressure moments and looks to give the team a strong end to the innings."},RDM010:{nick:"The Impact Player",bio:"A useful all-rounder and finisher who can change momentum with quick runs and emergency bowling."},RDM011:{nick:"The Middle Order Maestro",bio:"A right-handed middle-order batsman who adds stability and depth to the batting line-up."},RDM012:{nick:"The All-Rounder",bio:"A versatile all-rounder who can contribute with bat or ball when the team needs him."},RDM013:{nick:"The Utility Ace",bio:"A flexible all-rounder who can finish with the bat and handle important middle or death overs."},RDM014:{nick:"The Power Finisher",bio:"A batsman with a finisher role who looks to add quick runs and impact."},RDM015:{nick:"The Last-Over Hitter",bio:"A finisher who plays with intent in high-pressure batting moments."},RDM016:{nick:"The Lefty",bio:"A left-handed middle-order batsman who adds variety and balance to the batting line-up."},RDM017:{nick:"The Finisher",bio:"A right-handed batsman who specialises in the finisher role and looks to close innings strongly."}},it=[["RDM001","Rehan Akhtar","Captain • All-Rounder","Right-Handed • Right-Arm Fast • Middle Order • Middle Overs","08"],["RDM003","Saif Ali","Vice-Captain • All-Rounder","Both-Handed • Fast • Non-Striker Opener • All Phases",""],["RDM006","Soaib Akhtar","Wicket-Keeper • Batsman","Right-Handed • Left-Arm Fast • Top Order • Finisher",""],["RDM004","Akib Ansari","All-Rounder","Right-Handed • Fast • Striker Opener • Middle + Death",""],["RDM002","Asif Ali","Batsman","Right-Handed • Top Order",""],["RDM007","Wasim","All-Rounder","Right-Handed • Fast • Top Order • All Phases",""],["RDM008","Jubed","Batsman","Right-Handed • Middle Order",""],["RDM010","Gulam","All-Rounder","Right-Handed • Fast • Finisher • Emergency Bowling",""],["RDM011","Sahil Ansari","Batsman","Right-Handed • Middle Order","57"],["RDM005","Sahil Ali","Batsman","Right-Handed • Middle Order • Finisher","02"],["RDM012","Lucky","All-Rounder","Right-Handed • Fast • Middle Order • Middle Overs",""],["RDM016","Kaif Lefty","Batsman","Left-Handed • Middle Order",""],["RDM009","SK. Hanif","Batsman","Right-Handed • Finisher",""],["RDM013","Abushad","All-Rounder","Right-Handed • Fast • Middle Order + Finisher • Middle + Death",""],["RDM014","Sabre Alam","Batsman","Right-Handed • Finisher",""],["RDM015","Zishan","Batsman","Right-Handed • Finisher",""],["RDM017","Javed","Batsman","Right-Handed • Finisher",""]].map((e,t)=>{var n,r;return{id:e[0],name:e[1],role:e[2],detail:e[3],jersey:e[4],image:"",nick:((n=Nr[e[0]])==null?void 0:n.nick)||"",bio:((r=Nr[e[0]])==null?void 0:r.bio)||"",socials:[],order:t+1,_docId:e[0]}}),wn=[{_docId:"h01",year:"2024",title:"Winner",sub:"Mahuawan Premier League 1",image:"assets/trophy-2024.png",order:1},{_docId:"h02",year:"2025",title:"Winner",sub:"Mahuawan Premier League 2",image:"assets/trophy-2025.png",order:2},{_docId:"h03",year:"2026",title:"Runner-Up",sub:"Tournament Name • To Be Added",image:"assets/trophy-2026.png",order:3}],Sn=[{_docId:"youtube",name:"YOUTUBE",displayName:"RDM YouTube",url:"https://www.youtube.com/@rehan_dominators_mahuawan",icon:"▶",order:1},{_docId:"telegram",name:"TELEGRAM",displayName:"RDM Telegram",url:"https://t.me/rehandominatorsmahuawan",icon:"✈",order:2},{_docId:"whatsapp",name:"WHATSAPP",displayName:"RDM WhatsApp Channel",url:"https://whatsapp.com/channel/0029Vb8icRM3WHTQGQtM4G3j",icon:"◉",order:3},{_docId:"instagram",name:"INSTAGRAM",displayName:"RDM Instagram",url:"",icon:"IG",order:4},{_docId:"facebook",name:"FACEBOOK",displayName:"RDM Facebook",url:"",icon:"f",order:5}];function x(e=""){const t=String(e??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,"");if(!t)return"";const n={"ᴀ":"A",ʙ:"B","ᴄ":"C","ᴅ":"D","ᴇ":"E","ꜰ":"F",ɢ:"G",ʜ:"H",ɪ:"I","ᴊ":"J","ᴋ":"K",ʟ:"L","ᴍ":"M",ɴ:"N","ᴏ":"O","ᴘ":"P",ǫ:"Q",ʀ:"R","ꜱ":"S","ᴛ":"T","ᴜ":"U","ᴠ":"V","ᴡ":"W",ʏ:"Y","ᴢ":"Z"},r=t.replace(/[ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡʏᴢ]/g,a=>n[a]||a);return/^(RDM\d+|RA\d+|SA-V|SO-WK|AKA|ASI|WSM|JBD|GLM|SHA\d+|SAL\d+|LKY|KLF|SKH|ABS|SBA|ZSN|JVD)$/i.test(r)?r.toUpperCase():r===r.toUpperCase()&&/[A-Z]{2,}/.test(r)&&r.length>4?r.toLowerCase().replace(/\b([a-z])/g,(i,s,o,l)=>{var d;const c=((d=l.slice(o).match(/^[a-z]+/i))==null?void 0:d[0])||"";return o>0&&l[o-1]!==`
`&&["and","or","of","the","in","on","to","for","at","by","vs","is"].includes(c.toLowerCase())?c.toLowerCase().charAt(0):s.toUpperCase()}).replace(/\b(Rdm|Xi|H2h|Mpl|Potm|Nr)\b/gi,i=>i.toUpperCase()).replace(/\bSk\./gi,"SK."):r}function f(e=""){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Ne(e=""){const t=String(e||"").trim();return/^https?:\/\//i.test(t)?t:""}function Ct(e=""){const t=String(e||"").trim();return!!(!t||/^data:image\/svg\+xml/i.test(t)||/^data:image\//i.test(t)&&t.length<4e3||/(?:logo\.jpg|CRICKET_YOUR_TAGLINE_HERE|rdm_crest_emblem|^assets\/(?:rehan\.png|players\/))/i.test(t))}function la(e,t=""){const n=String(e||"").trim();return Ct(n)?t&&!Ct(t)?t:W.logoPath:n}const ca=[{id:"crimson",label:"RDM Crimson",desc:"Mineral Chalk & RDM Crimson",dark:!1,statusBg:"#F5F5F7",swatches:["#F5F5F7","#FFFFFF","#D11924"]},{id:"floodlight",label:"Floodlight Carbon",desc:"Stadium Night & Match Crimson",dark:!0,statusBg:"#050608",swatches:["#050608","#111319","#E11D2E"]},{id:"royal",label:"Royal Cobalt",desc:"Daylight Frost & Midnight Cobalt",dark:!1,statusBg:"#F4F6FB",swatches:["#F4F6FB","#FFFFFF","#1D4ED8"]},{id:"emerald",label:"Pavilion Emerald",desc:"Turf Mint & Pavilion Green",dark:!1,statusBg:"#F4F7F5",swatches:["#F4F7F5","#FFFFFF","#0F5132"]},{id:"saffron",label:"Bharat Saffron",desc:"Warm Ivory & Championship Saffron",dark:!1,statusBg:"#FDF8F3",swatches:["#FDF8F3","#FFFFFF","#EA580C"]},{id:"gold",label:"Trophy Gold",desc:"Alabaster Cream & Heritage Gold",dark:!1,statusBg:"#FAF7EF",swatches:["#FAF7EF","#FFFFFF","#B45309"]},{id:"violet",label:"Imperial Plum",desc:"Lavender Mist & Royal Violet",dark:!1,statusBg:"#F6F4FB",swatches:["#F6F4FB","#FFFFFF","#6D28D9"]},{id:"teal",label:"Coastal Teal",desc:"Seafoam Pearl & Ocean Teal",dark:!1,statusBg:"#F2F8F8",swatches:["#F2F8F8","#FFFFFF","#0F766E"]},{id:"rose",label:"Sunset Rose",desc:"Blush Porcelain & Match Rose",dark:!1,statusBg:"#FDF4F6",swatches:["#FDF4F6","#FFFFFF","#BE123C"]},{id:"indigo",label:"Deccan Indigo",desc:"Crisp Silver & Deep Indigo",dark:!1,statusBg:"#F4F5FA",swatches:["#F4F5FA","#FFFFFF","#4338CA"]},{id:"jade",label:"Outfield Jade",desc:"Morning Dew & Botanical Jade",dark:!1,statusBg:"#F2FAF6",swatches:["#F2FAF6","#FFFFFF","#047857"]},{id:"amber",label:"Pitch Terracotta",desc:"Warm Clay & Burnt Sienna",dark:!1,statusBg:"#FBF5F1",swatches:["#FBF5F1","#FFFFFF","#C2410C"]},{id:"cyan",label:"Glacier Cyan",desc:"Arctic Frost & Electric Sky",dark:!1,statusBg:"#F2F8FC",swatches:["#F2F8FC","#FFFFFF","#0284C7"]},{id:"obsidian",label:"Obsidian Gold",desc:"Deep Onyx & Championship Gold",dark:!0,statusBg:"#08080A",swatches:["#08080A","#141310","#D97706"]},{id:"midnight",label:"Midnight Sapphire",desc:"Night Sky & Electric Blue",dark:!0,statusBg:"#060A14",swatches:["#060A14","#0F172A","#3B82F6"]},{id:"turf-night",label:"Night Outfield",desc:"Floodlit Turf & Neon Emerald",dark:!0,statusBg:"#050C09",swatches:["#050C09","#0C1A13","#10B981"]},{id:"amethyst",label:"Dusk Amethyst",desc:"Deep Slate & Luminous Violet",dark:!0,statusBg:"#090711",swatches:["#090711","#141022","#8B5CF6"]},{id:"ember",label:"Volcanic Ember",desc:"Charcoal Ash & Solar Orange",dark:!0,statusBg:"#0B0706",swatches:["#0B0706","#19110E","#F97316"]},{id:"arctic-dark",label:"Nordic Cyber",desc:"Dark Graphite & Arctic Cyan",dark:!0,statusBg:"#060B0E",swatches:["#060B0E","#0F1920","#06B6D4"]},{id:"graphite",label:"Titanium Pro",desc:"Space Titanium & Pure Silver",dark:!0,statusBg:"#090A0D",swatches:["#090A0D","#16181F","#52525B"]}],ls=new Map(ca.map(e=>[e.id,e]));function da(e){return e==="copper"||e==="leather"||e==="turf"||e==="azure"||e==="alabaster"||e==="daylight"?"crimson":e==="carbon"||e==="night"?"floodlight":ls.has(e)?e:"crimson"}function cs(e){return ls.get(da(e))||ca[0]}async function Sl(){return null}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Dt;(function(e){e.Unimplemented="UNIMPLEMENTED",e.Unavailable="UNAVAILABLE"})(Dt||(Dt={}));class vr extends Error{constructor(t,n,r){super(t),this.message=t,this.code=n,this.data=r}}const $l=e=>{var t,n;return e!=null&&e.androidBridge?"android":!((n=(t=e==null?void 0:e.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||n===void 0)&&n.bridge?"ios":"web"},kl=e=>{const t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},a=()=>t!==null?t.name:$l(e),i=()=>a()!=="web",s=u=>{const h=c.get(u);return!!(h!=null&&h.platforms.has(a())||o(u))},o=u=>{var h;return(h=n.PluginHeaders)===null||h===void 0?void 0:h.find(p=>p.name===u)},l=u=>e.console.error(u),c=new Map,d=(u,h={})=>{const p=c.get(u);if(p)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),p.proxy;const y=a(),$=o(u);let g;const w=async()=>(!g&&y in h?g=typeof h[y]=="function"?g=await h[y]():g=h[y]:t!==null&&!g&&"web"in h&&(g=typeof h.web=="function"?g=await h.web():g=h.web),g),k=(M,C)=>{var D,H;if($){const _=$==null?void 0:$.methods.find(q=>C===q.name);if(_)return _.rtype==="promise"?q=>n.nativePromise(u,C.toString(),q):(q,re)=>n.nativeCallback(u,C.toString(),q,re);if(M)return(D=M[C])===null||D===void 0?void 0:D.bind(M)}else{if(M)return(H=M[C])===null||H===void 0?void 0:H.bind(M);throw new vr(`"${u}" plugin is not implemented on ${y}`,Dt.Unimplemented)}},v=M=>{let C;const D=(...H)=>{const _=w().then(q=>{const re=k(q,M);if(re){const E=re(...H);return C=E==null?void 0:E.remove,E}else throw new vr(`"${u}.${M}()" is not implemented on ${y}`,Dt.Unimplemented)});return M==="addListener"&&(_.remove=async()=>C()),_};return D.toString=()=>`${M.toString()}() { [capacitor code] }`,Object.defineProperty(D,"name",{value:M,writable:!1,configurable:!1}),D},A=v("addListener"),P=v("removeListener"),N=(M,C)=>{const D=A({eventName:M},C).then(q=>q),H=async()=>{const q=await D;await P({eventName:M,callbackId:q})},_=new Promise(q=>D.then(()=>q({remove:H})));return _.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await H()},_},j=new Proxy({},{get(M,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return $?N:A;case"removeListener":return P;default:return v(C)}}});return r[u]=j,c.set(u,{name:u,proxy:j,platforms:new Set([...Object.keys(h),...$?[y]:[]])}),j};return n.convertFileSrc||(n.convertFileSrc=u=>u),n.getPlatform=a,n.handleError=l,n.isNativePlatform=i,n.isPluginAvailable=s,n.registerPlugin=d,n.Exception=vr,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},xl=e=>e.Capacitor=kl(e),Me=xl(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),tt=Me.registerPlugin;class ua{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,n){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(n);const i=this.windowListeners[t];i&&!i.registered&&this.addWindowListener(i),r&&this.sendRetainedArgumentsForEvent(t);const s=async()=>this.removeListener(t,n);return Promise.resolve({remove:s})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,n,r){const a=this.listeners[t];if(!a){if(r){let i=this.retainedEventArguments[t];i||(i=[]),i.push(n),this.retainedEventArguments[t]=i}return}a.forEach(i=>i(n))}hasListeners(t){var n;return!!(!((n=this.listeners[t])===null||n===void 0)&&n.length)}registerWindowListener(t,n){this.windowListeners[n]={registered:!1,windowEventName:t,pluginEventName:n,handler:r=>{this.notifyListeners(n,r)}}}unimplemented(t="not implemented"){return new Me.Exception(t,Dt.Unimplemented)}unavailable(t="not available"){return new Me.Exception(t,Dt.Unavailable)}async removeListener(t,n){const r=this.listeners[t];if(!r)return;const a=r.indexOf(n);a!==-1&&this.listeners[t].splice(a,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const n=this.retainedEventArguments[t];n&&(delete this.retainedEventArguments[t],n.forEach(r=>{this.notifyListeners(t,r)}))}}const di=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ui=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class _l extends ua{async getCookies(){const t=document.cookie,n={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[a,i]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");a=ui(a).trim(),i=ui(i).trim(),n[a]=i}),n}async setCookie(t){try{const n=di(t.key),r=di(t.value),a=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",i=(t.path||"/").replace("path=",""),s=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${n}=${r||""}${a}; path=${i}; ${s};`}catch(n){return Promise.reject(n)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(n){return Promise.reject(n)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const n of t)document.cookie=n.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}tt("CapacitorCookies",{web:()=>new _l});const Pl=async e=>new Promise((t,n)=>{const r=new FileReader;r.onload=()=>{const a=r.result;t(a.indexOf(",")>=0?a.split(",")[1]:a)},r.onerror=a=>n(a),r.readAsDataURL(e)}),Al=(e={})=>{const t=Object.keys(e);return Object.keys(e).map(a=>a.toLocaleLowerCase()).reduce((a,i,s)=>(a[i]=e[t[s]],a),{})},Ml=(e,t=!0)=>e?Object.entries(e).reduce((r,a)=>{const[i,s]=a;let o,l;return Array.isArray(s)?(l="",s.forEach(c=>{o=t?encodeURIComponent(c):c,l+=`${i}=${o}&`}),l.slice(0,-1)):(o=t?encodeURIComponent(s):s,l=`${i}=${o}`),`${r}&${l}`},"").substr(1):null,El=(e,t={})=>{const n=Object.assign({method:e.method||"GET",headers:e.headers},t),a=Al(e.headers)["content-type"]||"";if(typeof e.data=="string")n.body=e.data;else if(a.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[s,o]of Object.entries(e.data||{}))i.set(s,o);n.body=i.toString()}else if(a.includes("multipart/form-data")||e.data instanceof FormData){const i=new FormData;if(e.data instanceof FormData)e.data.forEach((o,l)=>{i.append(l,o)});else for(const o of Object.keys(e.data))i.append(o,e.data[o]);n.body=i;const s=new Headers(n.headers);s.delete("content-type"),n.headers=s}else(a.includes("application/json")||typeof e.data=="object")&&(n.body=JSON.stringify(e.data));return n};class Rl extends ua{async request(t){const n=El(t,t.webFetchExtra),r=Ml(t.params,t.shouldEncodeUrlParams),a=r?`${t.url}?${r}`:t.url,i=await fetch(a,n),s=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?t:{};s.includes("application/json")&&(o="json");let l,c;switch(o){case"arraybuffer":case"blob":c=await i.blob(),l=await Pl(c);break;case"json":l=await i.json();break;case"document":case"text":default:l=await i.text()}const d={};return i.headers.forEach((u,h)=>{d[h]=u}),{data:l,headers:d,status:i.status,url:i.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}tt("CapacitorHttp",{web:()=>new Rl});var pi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(pi||(pi={}));var hi;(function(e){e.StatusBar="StatusBar",e.NavigationBar="NavigationBar"})(hi||(hi={}));class Cl extends ua{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}tt("SystemBars",{web:()=>new Cl});const Tl="modulepreload",Nl=function(e,t){return new URL(e,t).href},fi={},pa=function(t,n,r){let a=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=s(n.map(d=>{if(d=Nl(d,r),d in fi)return;fi[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!r)for(let $=o.length-1;$>=0;$--){const g=o[$];if(g.href===d&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const y=document.createElement("link");if(y.rel=u?"stylesheet":Tl,u||(y.as="script"),y.crossOrigin="",y.href=d,c&&y.setAttribute("nonce",c),document.head.appendChild(y),u)return new Promise(($,g)=>{y.addEventListener("load",$),y.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return a.then(s=>{for(const o of s||[])o.status==="rejected"&&i(o.reason);return t().catch(i)})},ha=tt("App",{web:()=>pa(()=>import("./web-Cd9nL_8D.js"),[],import.meta.url).then(e=>new e.AppWeb)});var Un;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(Un||(Un={}));var mi;(function(e){e.None="NONE",e.Slide="SLIDE",e.Fade="FADE"})(mi||(mi={}));const wr=tt("StatusBar"),Ll=tt("SplashScreen",{web:()=>pa(()=>import("./web-Bm7vaMz-.js"),[],import.meta.url).then(e=>new e.SplashScreenWeb)});var bi;(function(e){e.Dark="DARK",e.Light="LIGHT",e.Default="DEFAULT"})(bi||(bi={}));var yi;(function(e){e.Body="body",e.Ionic="ionic",e.Native="native",e.None="none"})(yi||(yi={}));const gi=tt("Keyboard"),ds=tt("Browser",{web:()=>pa(()=>import("./web-Bg36IaTT.js"),[],import.meta.url).then(e=>new e.BrowserWeb)}),ue=Me.isNativePlatform()?tt("RdmUpdater"):null;let vi=!1,Mt=null;typeof window<"u"&&window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),Mt=e,window.dispatchEvent(new CustomEvent("rdm-pwa-ready"))});function be(){return Me.isNativePlatform()&&Me.getPlatform()==="android"}function ot(){return Me.isNativePlatform()}function us(){return!Me.isNativePlatform()&&!!Mt}async function Bl(){if(!Mt)return!1;try{await Mt.prompt();const e=await Mt.userChoice;if((e==null?void 0:e.outcome)==="accepted")return Mt=null,!0}catch{}return!1}async function ps(e="crimson"){const t=cs(e),n=t.statusBg||"#F5F5F7",r=document.getElementById("rdmThemeMeta");if(r&&(r.content=n),!!Me.isNativePlatform())try{await wr.setOverlaysWebView({overlay:!1}),await wr.setBackgroundColor({color:n}),await wr.setStyle({style:t.dark?Un.Dark:Un.Light})}catch{}}async function Dl(e){const t=localStorage.getItem("rdm-app-theme")||"crimson";if(await ps(t),Me.isNativePlatform()){try{gi.addListener("keyboardWillShow",()=>{document.body.classList.add("keyboard-open");const n=document.activeElement;n&&typeof n.scrollIntoView=="function"&&setTimeout(()=>{try{n.scrollIntoView({behavior:"smooth",block:"center"})}catch{}},120)}),gi.addListener("keyboardWillHide",()=>{document.body.classList.remove("keyboard-open")})}catch{}if(!vi&&typeof e=="function"){vi=!0;try{ha.addListener("backButton",({canGoBack:n})=>{e({canGoBack:n})})}catch{}}}}async function Rn(){if(Me.isNativePlatform())try{await Ll.hide({fadeOutDuration:220})}catch{}}async function Il(){if(Me.isNativePlatform())try{await ha.exitApp()}catch{}}async function fa(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(Me.isNativePlatform())try{return await ds.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.target="_blank",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}async function hs(){if(!be()||!ue)return null;try{return await ue.getVersionInfo()}catch{return null}}async function Ol(){if(!be()||!ue)return!1;try{const e=await ue.canInstallPackages();return!!(e!=null&&e.allowed)}catch{return!1}}async function ma(){if(!be()||!ue)return!1;try{const e=await ue.openInstallPermissionSettings();return!!(e!=null&&e.opened)}catch{return!1}}async function Fl(e){if(!be()||!ue)return{updated:!1};try{return await ue.checkAndApplyOta({manifestUrl:e})}catch(t){return{updated:!1,error:(t==null?void 0:t.message)||"OTA check failed"}}}async function Ul(e){const t=String(e).trim();if(!/^https:\/\//i.test(t))throw new Error("HTTPS APK download URL is required.");if(!be()||!ue)throw new Error("Native APK updater is only available inside the Android app.");return await ue.downloadAndInstallApk({url:t})}function ql(e){if(!be()||!ue||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=ue.addListener("apkDownloadProgress",a=>{n||e(a||{})});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}function Hl(e){if(!Me.isNativePlatform()||typeof e!="function")return()=>{};let t=null,n=!1;try{const r=ha.addListener("appStateChange",({isActive:a})=>{a&&!n&&e()});Promise.resolve(r).then(a=>{var i;if(n)try{(i=a==null?void 0:a.remove)==null||i.call(a)}catch{}else t=a}).catch(()=>{})}catch{}return()=>{var r;n=!0;try{(r=t==null?void 0:t.remove)==null||r.call(t)}catch{}}}async function fs(e){const t=String(e||"").trim();if(!/^https?:\/\//i.test(t))return!1;if(be()&&ue)return await ue.downloadAndInstallApk({url:t});if(Me.isNativePlatform())try{return await ds.open({url:t,presentationStyle:"popover"}),!0}catch{}const n=document.createElement("a");return n.href=t,n.download="RDM-Official.apk",n.rel="noopener noreferrer",document.body.appendChild(n),n.click(),n.remove(),!0}function Wl(e){return new Promise(t=>{if(!e||typeof FileReader>"u")return t("");try{const n=new FileReader;n.onload=()=>t(String(n.result||"")),n.onerror=()=>t(""),n.readAsDataURL(e)}catch{t("")}})}function Vl(e,t="image/png"){try{const n=String(e||"").split(",");if(n.length<2)return null;const r=/^data:([^;]+);base64/i.exec(n[0]),a=r?r[1]:t,i=atob(n[1]),s=new Uint8Array(i.length);for(let o=0;o<i.length;o++)s[o]=i.charCodeAt(o);return new Blob([s],{type:a})}catch{return null}}async function jl({dataUrl:e,blob:t=null,fileName:n="RDM-Player-Card.png",playerId:r=""}){var d;const a=String(n||"RDM-Player-Card.png").replace(/[^a-zA-Z0-9._-]/g,"_"),i=e||(t?await Wl(t):""),s=t||(i?Vl(i):null);if(be()&&ue&&i)try{const u=await ue.saveImageToGallery({dataUrl:i,fileName:a});if(u!=null&&u.saved)return{ok:!0,method:u.shared?"share":"gallery",fileName:u.fileName||a}}catch{}if(typeof window<"u"&&((d=window.RdmAndroidBridge)!=null&&d.saveImageToGallery)&&i)try{if(window.RdmAndroidBridge.saveImageToGallery(i,a))return{ok:!0,method:"gallery",fileName:a}}catch{}if(s&&typeof File<"u"&&typeof navigator<"u"&&typeof navigator.share=="function")try{const u=new File([s],a,{type:s.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[u]}))return await navigator.share({files:[u],title:a,text:"Rehan Dominators Mahuawan — Player Card"}),{ok:!0,method:"share",fileName:a}}catch(u){if(u&&u.name==="AbortError")return{ok:!1,method:"cancelled",fileName:a}}if(Me.isNativePlatform())return{ok:!1,method:"preview",dataUrl:i,blob:s,fileName:a,playerId:String(r||"").trim()};let o=i||"",l=!1;if(s&&typeof URL<"u"&&typeof URL.createObjectURL=="function"&&(o=URL.createObjectURL(s),l=!0),!o)throw new Error("Unable to generate image file");const c=document.createElement("a");return c.href=o,c.download=a,c.rel="noopener noreferrer",document.body.appendChild(c),c.click(),c.remove(),l&&setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},1e4),{ok:!0,method:"downloads",fileName:a}}async function sn(){if(be()&&ue)try{const t=await ue.getPermissionStates();return{notifications:!!(t!=null&&t.notifications),media:!!(t!=null&&t.media),camera:!!(t!=null&&t.camera),installUpdates:!!(t!=null&&t.installUpdates),allRuntimeGranted:!!(t!=null&&t.allRuntimeGranted),native:!0}}catch{}const e=typeof Notification<"u"?Notification.permission:"unsupported";return{notifications:e==="granted",notificationState:e,media:!0,camera:!0,installUpdates:!0,allRuntimeGranted:e==="granted",native:!1}}async function Lr(){if(be()&&ue)try{return await ue.requestRdmPermissions(),await new Promise(e=>setTimeout(e,350)),await sn()}catch{}if(typeof Notification<"u"&&typeof Notification.requestPermission=="function")try{await Notification.requestPermission()}catch{}return await sn()}async function ms(){if(be()&&ue)try{const e=await ue.openAppSettings();return!!(e!=null&&e.opened)}catch{}return!1}async function Gl({title:e,body:t,tag:n="updates",id:r}){var s;const a=String(e||"Rehan Dominators Mahuawan"),i=String(t||"New update available in RDM Official.");if(be()&&ue)try{const o=await ue.showNotification({title:a,body:i,tag:n,id:Number(r)||Math.floor(Date.now()%1e5)});if(o!=null&&o.posted)return!0}catch{}if(typeof Notification<"u"&&Notification.permission==="granted")try{if((s=navigator.serviceWorker)!=null&&s.ready){const o=await navigator.serviceWorker.ready;if(o!=null&&o.showNotification)return await o.showNotification(a,{body:i,icon:"/assets/rdm-logo.png",badge:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}return new Notification(a,{body:i,icon:"/assets/rdm-logo.png",tag:`rdm-${n}`}),!0}catch{}return!1}async function bs(){if(!be()||!ue)return!1;try{const e=await ue.syncNotificationBaseline();return!!(e!=null&&e.scheduled)}catch{return!1}}const on=ss;function Br(e,t){const n=String(e||"").trim();return/^https?:\/\//i.test(n)?n:t}function ln(e){const t=Number(e);return Number.isInteger(t)&&t>0?t:0}function zl(e,t){const n=String(e||"").trim()||"0.0.0",r=ln(t);return`rdm-dismiss-update-${n}-${r}`}function Kl(e,t={}){var l,c;if(!e||typeof e!="object")return null;const n=e.versionCode??e.apkVersionCode??e.androidVersionCode??e.appVersionCode??((l=e.version)==null?void 0:l.versionCode),r=ln(n),a=e.versionName??e.apkVersionName??e.appVersion??((c=e.version)==null?void 0:c.versionName),i=String(a||"").trim();if(!r&&!i)return null;const s=String(t.versionName||fe.versionName).trim(),o=ln(t.versionCode)||fe.versionCode;return{versionCode:r||o,versionName:i||s,apkDownloadUrl:Br(e.apkDownloadUrl||e.downloadUrl||e.apkUrl,t.apkDownloadUrl||W.apkDownloadUrl),apkReleasesUrl:Br(e.apkReleasesUrl||e.releasesUrl,t.apkReleasesUrl||W.apkReleasesUrl),notes:String(e.notes||e.updateNotes||"").trim(),forceUpdate:!!e.forceUpdate,source:"metadata.json"}}function Yl({metadataUrl:e=on,isNative:t=ot(),protocol:n=typeof window<"u"?window.location.protocol:"",hostname:r=typeof window<"u"?window.location.hostname:"",cacheBust:a=Date.now()}={}){const i=Br(e,on),s=c=>`${c}${c.includes("?")?"&":"?"}t=${a}`,o=[];return!(t||/^capacitor:/i.test(n)||r==="localhost"&&!n.startsWith("http:")||t&&r==="localhost")&&/^https?:$/i.test(n)&&o.push(s("./metadata.json")),o.push(s(i)),[...new Set(o)]}async function ys({metadataUrl:e=on,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,isNative:r=ot(),fallback:a=fe}={}){if(typeof t!="function")return null;const i=Yl({metadataUrl:e,isNative:r}),s=typeof AbortController<"u"?new AbortController:null,o=s?setTimeout(()=>s.abort(),n):null;try{for(const l of i)try{const c=await t(l,{cache:"no-store",signal:s==null?void 0:s.signal});if(!c||!c.ok)continue;const d=await c.json(),u=Kl(d,a);if(u)return{...u,fetchedFrom:l.split("?")[0]}}catch{}}finally{o&&clearTimeout(o)}return null}function gs({installedVersionCode:e=fe.versionCode,installedVersionName:t=fe.versionName,remoteVersionCode:n=0,remoteVersionName:r=""}={}){const a=Number(e)||0,i=Number(n)||0;if(i>0&&a>0){if(i>a)return!0;if(i<a)return!1}return r&&t?Tr(t,r)<0:!1}async function Xl({metadataUrl:e=on,fetchImpl:t=typeof fetch=="function"?fetch:null,timeoutMs:n=5500,getInstalledInfo:r=hs,installedFallback:a=fe,isNative:i=ot()}={}){const s=await Promise.resolve().then(()=>typeof r=="function"?r():null).catch(()=>null),o=ln(s==null?void 0:s.versionCode)||ln(a==null?void 0:a.versionCode)||fe.versionCode,l=String((s==null?void 0:s.versionName)||(a==null?void 0:a.versionName)||fe.versionName).trim(),c=await ys({metadataUrl:e,fetchImpl:t,timeoutMs:n,isNative:i,fallback:{versionCode:o,versionName:l,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl}});return c?{ok:!0,hasUpdate:gs({installedVersionCode:o,installedVersionName:l,remoteVersionCode:c.versionCode,remoteVersionName:c.versionName}),installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:c.versionCode,latestVersionName:c.versionName,latestCode:c.versionCode,latestVersion:c.versionName,apkUrl:c.apkDownloadUrl,releasesUrl:c.apkReleasesUrl,notes:c.notes||"A newer version of RDM Official Android APK is ready to download and install.",forceUpdate:!!c.forceUpdate,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:c.fetchedFrom||on}:{ok:!1,hasUpdate:!1,installedVersionCode:o,installedVersionName:l,currentCode:o,currentVersion:l,latestVersionCode:o,latestVersionName:l,latestCode:o,latestVersion:l,apkUrl:W.apkDownloadUrl,releasesUrl:W.apkReleasesUrl,notes:"",forceUpdate:!1,otaBuild:Number(s==null?void 0:s.otaBuild)||0,otaVersion:String((s==null?void 0:s.otaVersion)||""),canInstallPackages:!!(s!=null&&s.canInstallPackages),source:"metadata.json",fetchedFrom:""}}function Jl(e,t=typeof sessionStorage<"u"?sessionStorage:null){if(!e||!t)return!1;try{const n=zl(e.latestVersion||e.latestVersionName,e.latestCode||e.latestVersionCode),r=`rdm-dismiss-update-${e.latestVersion||e.latestVersionName}`;return t.getItem(n)==="1"||t.getItem(r)==="1"}catch{return!1}}async function Ql({checkResult:e=null,forcePrompt:t=!1,onPrompt:n,storage:r=typeof sessionStorage<"u"?sessionStorage:null,...a}={}){const i=e||await Xl(a);return!i||!i.hasUpdate?{prompted:!1,result:i}:!t&&!i.forceUpdate&&Jl(i,r)?{prompted:!1,dismissed:!0,result:i}:typeof n=="function"?(await n(i),{prompted:!0,result:i}):{prompted:!1,result:i}}const Zl="73442ec47da8d19de47638438c8563bb266e880cf4ce8cafa5579ed20d2b94be",Dr="rdm_apk_admin_unlocked_v1",Ir="rdm_apk_player_unlocked_v1",vs={RDM001:"6fb67b0874290083bb94886486ada2535de541c56fca8eb91b7134bb5014019a",RDM002:"0df79a87814b5ff72554d539b8d94d6592ae84e8145cda22111ee55ffa8876a0",RDM003:"c13d891485885373a0c125b510bf6491c3f22e115da1c1b8f0ab95cabdf572d9",RDM004:"f71cf8dbeb14f2e8c69484f6ff80d20b1402943f084f713e590ea9abb6afe2fc",RDM005:"561ba1e989a02839b4ed929616fb54fb8cb6414cee6b5e43434162151b853c8d",RDM006:"6ce4bb6723456794764b11952958ead6e243848a389cf97ab13040e4d56389b9",RDM007:"1fefa430168b7419ae9b7596b9ae51d25989d81a89f7981afe6bc21f69a22353",RDM008:"b391f2d79a5827d539596a1005111febf86a0e2324c6265c700a3020188122cb",RDM009:"d7bb73041868d2bc129b7d7935e28524d5d168f1d6beb1b2c56efef08fb2194d",RDM010:"48ddb3c347f15fc29dd161e6ac9f988827731db86fd78b6a6a9833c977e2aecb",RDM011:"7f88a18f219f70c47ad1ba9f00ab03bcd710d426aa42a43064ac80dd66cd80e9",RDM012:"d1ff943fd5199f473569af348a31630842b0b935b4da36e94ec47b9a431f2355",RDM013:"23a060a79f69510bee9ad34ed809f96336ad606d5e9f14436253460194569145",RDM014:"f06575828bd55e8aceaeab8af0b48d93a6d6b9f714f68ea7717de532a7f9073f",RDM015:"41d5c7c2a1bda007fc24ce1fa8f911ce69e457251733b74d12c9c10ae496dc53",RDM016:"e44b33be11c30c3ec35638ddde517ad1338c88557f80f795f0c5b05e5552a6a0",RDM017:"2b4eff690afa58c019fee95e6bddf75880f48315fc4f83bbb7f9214ca8b25790"};function ec(e){function t(u,h){return u>>>h|u<<32-h}const n=Math.pow,r=n(2,32);let a="";const i=[],s=e.length*8,o=[],l=[];let c=0;const d={};for(let u=2;c<64;u++)if(!d[u]){for(let h=0;h<313;h+=u)d[h]=u;o[c]=n(u,.5)*r|0,l[c++]=n(u,1/3)*r|0}for(e+="";e.length%64-56;)e+="\0";for(let u=0;u<e.length;u++){const h=e.charCodeAt(u);i[u>>2]|=h<<(3-u)%4*8}i[i.length]=s/r|0,i[i.length]=s;for(let u=0;u<i.length;){const h=i.slice(u,u+=16),p=o.slice(0);for(let y=0;y<64;y++){const $=h[y-15],g=h[y-2],w=o[0],k=o[4],v=o[7]+(t(k,6)^t(k,11)^t(k,25))+(k&o[5]^~k&o[6])+l[y]+(h[y]=y<16?h[y]:h[y-16]+(t($,7)^t($,18)^$>>>3)+h[y-7]+(t(g,17)^t(g,19)^g>>>10)|0),A=(t(w,2)^t(w,13)^t(w,22))+(w&o[1]^w&o[2]^o[1]&o[2]);o[7]=o[6],o[6]=o[5],o[5]=o[4],o[4]=o[3]+v|0,o[3]=o[2],o[2]=o[1],o[1]=o[0],o[0]=v+A|0}for(let y=0;y<8;y++)o[y]=o[y]+p[y]|0}for(let u=0;u<8;u++)for(let h=3;h+1;h--){const p=o[u]>>h*8&255;a+=(p<16?0:"")+p.toString(16)}return a}async function Or(e){var r,a;const t=String(e??"");try{if((a=(r=globalThis.crypto)==null?void 0:r.subtle)!=null&&a.digest){const i=await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(i),s=>s.toString(16).padStart(2,"0")).join("")}}catch{}const n=unescape(encodeURIComponent(t));return ec(n)}function tc(){try{return localStorage.getItem(Dr)==="1"}catch{return!1}}function ba(e){try{e?localStorage.setItem(Dr,"1"):localStorage.removeItem(Dr)}catch{}}function nc(){try{const e=String(localStorage.getItem(Ir)||"").trim().toUpperCase();return Object.prototype.hasOwnProperty.call(vs,e)?e:null}catch{return null}}function $n(e){try{e?localStorage.setItem(Ir,String(e).trim().toUpperCase()):localStorage.removeItem(Ir)}catch{}}function ct(){return window.rdmAuth||(typeof rdmAuth<"u"?rdmAuth:null)}function Ie(){return window.rdmDB||(typeof rdmDB<"u"?rdmDB:null)}function ya(){var e,t,n,r;return((r=(n=(t=(e=window.firebase)==null?void 0:e.firestore)==null?void 0:t.FieldValue)==null?void 0:n.serverTimestamp)==null?void 0:r.call(n))||new Date}const rc=/\s*\[\[RDM_BEST\]\]\s*/g,ac={TeamPlayers:["id","name","role","detail","jersey","image","order","active","nick","bio","socials","pass","createdMs","updatedMs","updatedAt"],PlayerProfiles:["playerId","name","role","detail","jersey","nick","bio","image","socials","updatedMs","updatedAt"],Matches:["opponent","matchType","date","time","matchDate","matchTime","dateTime","scheduledAt","startTime","overs","matchStatus","status","tossWinner","tossDecision","venueName","venue","area","district","state","latitude","longitude","venueType","pitchType","official","tournament","note","ourScore","oppScore","ourOvers","oppOvers","result","margin","potm","ourWickets","oppWickets","ourExtras","oppExtras","batting","bowling","partnerships","fow","createdMs","updatedMs","updatedAt"],News:["title","text","pinned","createdMs","updatedMs","updatedAt"],Updates:["category","title","text","date","url","pinned","createdMs","updatedMs","updatedAt","done","doneAt"],Honours:["year","title","sub","image","order","createdMs","updatedAt"],Gallery:["image","caption","album","createdMs","updatedAt"],Socials:["name","displayName","url","icon","image","order","createdMs","updatedAt"],PlayerStats:["playerId","matches","runs","wickets","highScore","bestBowling","fours","sixes","fifties","hundreds","runOuts","strikeRate","economy","ballsFaced","last5","season","updatedMs","updatedAt"],Achievements:["title","playerName","detail","season","createdMs","updatedAt"],Availability:["playerId","status","updatedAt"],PlayingXI:["title","match","players","subs","createdMs","updatedAt"],TeamRecords:["recordType","category","season","title","value","player","player2","wicket","opponent","date","note","createdMs","updatedAt"],Tournaments:["name","season","status","position","startDate","endDate","dates","organizer","teams","matches","wins","losses","draws","venueName","venue","area","district","state","latitude","longitude","fixtures","createdMs","updatedAt"],Opponents:["name","played","won","lost","createdMs","updatedAt"],BrandSettings:["logo","favicon","appIcon","socialPreview","brandVersion","appVersion","appVersionCode","updateNotes","forceUpdate","apkDownloadUrl","apkReleasesUrl","updatedMs","updatedAt"]};function ga(e){return String(e??"").replace(rc," ").replace(/[ \t]+\n/g,`
`).trim()}function ws(e){const t={};if(!e||typeof e!="object")return t;for(const[n,r]of Object.entries(e))n==="_docId"||n==="_profileUid"||n==="_col"||n==="_pending"||r!=null&&(typeof r=="number"&&!Number.isFinite(r)||(t[n]=r));return t}function Te(e,t,{includeTimestamp:n=!0}={}){const r=ws(t);if(e==="Matches"){const s=r.isBestMatch===!0||r.bestMatch===!0||String(r.isBestMatch||"").toUpperCase()==="YES";if("isBestMatch"in r||"bestMatch"in r||typeof r.note=="string"&&/\[\[RDM_BEST\]\]/.test(r.note)){const l=ga(r.note||"");r.note=s?`${l}${l?" ":""}[[RDM_BEST]]`.slice(0,4e3):l.slice(0,4e3)}delete r.isBestMatch,delete r.bestMatch,typeof r.opponent=="string"&&(r.opponent=r.opponent.slice(0,160)),typeof r.note=="string"&&(r.note=r.note.slice(0,4e3)),typeof r.batting=="string"&&(r.batting=r.batting.slice(0,8e3)),typeof r.bowling=="string"&&(r.bowling=r.bowling.slice(0,8e3)),typeof r.partnerships=="string"&&(r.partnerships=r.partnerships.slice(0,4e3)),typeof r.fow=="string"&&(r.fow=r.fow.slice(0,4e3))}if(e==="Availability"){const s=String(r.status||"AVAILABLE").toUpperCase();r.status=["AVAILABLE","UNAVAILABLE","NOT SET"].includes(s)?s:"AVAILABLE"}e==="PlayerProfiles"&&Array.isArray(r.socials)&&(r.socials=r.socials.slice(0,3)),e==="PlayingXI"&&(Array.isArray(r.players)&&(r.players=r.players.slice(0,15)),Array.isArray(r.subs)&&(r.subs=r.subs.slice(0,15)));const a=ac[e],i={};if(Array.isArray(a))for(const s of a)s in r&&r[s]!==void 0&&r[s]!==null&&(i[s]=r[s]);else Object.assign(i,r);return n&&!("updatedAt"in i)&&(i.updatedAt=ya()),i}function It(e){const t=String((e==null?void 0:e.code)||""),n=String((e==null?void 0:e.message)||"");return t==="permission-denied"||/Missing or insufficient permissions|Missing cloud permissions/i.test(n)}function nt(e){if(It(e)){const t=new Error("Missing cloud permissions: connect Firebase Cloud Sync below or publish updated firestore.rules.");return t.code="permission-denied",t}return e instanceof Error?e:new Error(String((e==null?void 0:e.message)||"Sync failed"))}const Pe=e=>{const n={...e.data()||{},_docId:e.id};return typeof n.note=="string"&&/\[\[RDM_BEST\]\]/.test(n.note)&&(n.isBestMatch=!0,n.bestMatch=!0,n.note=ga(n.note)),n},m={ready:!1,loadingData:!1,loadError:"",authChecked:!1,apkAdminUnlocked:tc(),apkPlayerId:nc(),user:null,account:null,role:"guest",playerId:null,brandLogo:W.logoPath,apkDownloadUrl:W.apkDownloadUrl,apkReleasesUrl:W.apkReleasesUrl,appVersion:fe.versionName,appVersionCode:fe.versionCode,nativeVersionName:null,nativeVersionCode:null,otaBuild:0,otaVersion:"",canInstallPackages:!1,updateNotes:"",forceUpdate:!1,remoteVersionInfo:null,players:it.map(e=>({...e})),matches:[],news:[],updates:[],honours:wn.map(e=>({...e})),gallery:[],socials:Sn.map(e=>({...e})),stats:[],achievements:[],availability:[],lineups:[],records:[],tournaments:[],opponents:[]};function cn(){return!!(m.user&&m.account&&m.account.active===!0&&m.account.role==="admin"&&m.role==="admin")}function ke(){return!!(cn()||m.apkAdminUnlocked)}function va(e=""){return!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId)?!1:e?m.playerId===e:!0}function Qe(){return va()?m.playerId:m.apkPlayerId?m.apkPlayerId:null}function St(e=""){const t=Qe();return t?e?t===e:!0:!1}function Ss(){const e=Qe();return e&&m.players.find(t=>t.id===e)||null}function ic(e,t,n){const r=new Map(it.map((l,c)=>[l.id,c+1])),a=new Map(it.map(l=>[l.id,l])),i=l=>{var c,d;return typeof(l==null?void 0:l.updatedMs)=="number"?l.updatedMs:typeof((c=l==null?void 0:l.updatedAt)==null?void 0:c.toMillis)=="function"?l.updatedAt.toMillis():typeof((d=l==null?void 0:l.updatedAt)==null?void 0:d.seconds)=="number"?l.updatedAt.seconds*1e3:0};let s;return e.length>0?(s=e.map(l=>{const c=a.get(l.id);return{id:l.id,name:l.name||(c==null?void 0:c.name)||l.id,role:l.role||(c==null?void 0:c.role)||"",detail:l.detail||(c==null?void 0:c.detail)||"",jersey:l.jersey??(c==null?void 0:c.jersey)??"",image:Ct(l.image)?"":l.image||"",nick:l.nick?String(l.nick):"",bio:l.bio?String(l.bio):"",socials:Array.isArray(l.socials)?l.socials.slice(0,3):[],order:typeof l.order=="number"?l.order:r.get(l.id)||999,active:l.active!==!1,_teamUpdatedMs:i(l),_docId:l._docId||l.id}}),it.forEach(l=>{s.some(c=>c.id===l.id)||s.push({...l,_teamUpdatedMs:0})})):s=it.map(l=>({...l,_teamUpdatedMs:0})),s.sort((l,c)=>(l.order||999)-(c.order||999)),[...t].sort((l,c)=>{const d=i(l)-i(c);if(d!==0)return d;const u=n&&l._docId===n?1:0,h=n&&c._docId===n?1:0;return u-h}).forEach(l=>{const c=s.find(p=>p.id===l.playerId);if(!c)return;const d=i(l),u=Number(c._teamUpdatedMs||0);d===0||u===0||d>=u?("name"in l&&l.name&&(c.name=String(l.name)),"role"in l&&l.role&&(c.role=String(l.role)),"detail"in l&&l.detail!==void 0&&l.detail!==null&&(c.detail=String(l.detail)),"jersey"in l&&l.jersey!==void 0&&l.jersey!==null&&(c.jersey=String(l.jersey)),"image"in l&&l.image!==void 0&&l.image!==null&&(c.image=Ct(l.image)?"":String(l.image))):!c.image&&l.image&&!Ct(l.image)&&(c.image=String(l.image)),"nick"in l&&l.nick!==void 0&&l.nick!==null&&(c.nick=String(l.nick),c._nickCustom=!0),"bio"in l&&l.bio!==void 0&&l.bio!==null&&(c.bio=String(l.bio),c._bioCustom=!0),Array.isArray(l.socials)&&(c.socials=l.socials.slice(0,3)),c._profileUid=l._docId}),s.forEach(l=>{const c=Nr[l.id];c&&(!l._nickCustom&&!l.nick&&(l.nick=c.nick),!l._bioCustom&&!l.bio&&(l.bio=c.bio))}),s.filter(l=>l.active!==!1)}let wa=[],Sa=[],At=[];function Fr(){var t,n;const e=((n=(t=ct())==null?void 0:t.currentUser)==null?void 0:n.uid)||"";m.players=ic(wa,Sa,e)}function sc(e){const t=Ie();if(!t)return()=>{};At.forEach(i=>{try{i()}catch{}}),At=[];let n=null;const r=()=>{typeof e=="function"&&(clearTimeout(n),n=setTimeout(()=>{m.ready=!0,e()},50))},a=(i,s)=>{try{const o=t.collection(i).onSnapshot(l=>{s(l.docs.map(Pe)),r()},()=>{});At.push(o)}catch{}};a("TeamPlayers",i=>{wa=i,Fr()}),a("PlayerProfiles",i=>{Sa=i,Fr()}),a("Matches",i=>{if(m.matches=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0)),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}}),a("News",i=>{m.news=i.sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))}),a("Honours",i=>{m.honours=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):wn.map(s=>({...s}))}),a("Gallery",i=>{m.gallery=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Socials",i=>{m.socials=i.length?i.sort((s,o)=>(s.order||999)-(o.order||999)):Sn.map(s=>({...s}))}),a("PlayerStats",i=>{m.stats=i}),a("Achievements",i=>{m.achievements=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Availability",i=>{m.availability=i}),a("PlayingXI",i=>{m.lineups=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("TeamRecords",i=>{m.records=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Tournaments",i=>{m.tournaments=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Opponents",i=>{m.opponents=i.sort((s,o)=>(o.createdMs||0)-(s.createdMs||0))}),a("Updates",i=>{m.updates=i.filter(s=>s._docId!=="_news_updates_swap_v1").sort((s,o)=>(o.pinned?1:0)-(s.pinned?1:0)||(o.createdMs||0)-(s.createdMs||0))});try{const i=t.collection("BrandSettings").doc("main").onSnapshot(s=>{s.exists&&(_s(s.data()||{}),r())},()=>{});At.push(i)}catch{}return()=>{clearTimeout(n),At.forEach(i=>{try{i()}catch{}}),At=[]}}async function Ae(){const e=Ie();if(!e)return m.loadError="Firebase is unavailable. Check your internet connection and retry.",m.ready=!0,!1;m.loadingData=!0,m.loadError="";try{const[t,n,r,a,i,s,o,l,c,d,u,h,p,y,$]=await Promise.all([e.collection("TeamPlayers").get(),e.collection("Matches").get(),e.collection("News").get(),e.collection("Honours").get(),e.collection("Gallery").get(),e.collection("Socials").get(),e.collection("PlayerProfiles").get(),e.collection("PlayerStats").get(),e.collection("Achievements").get(),e.collection("Availability").get(),e.collection("PlayingXI").get(),e.collection("TeamRecords").get(),e.collection("Tournaments").get(),e.collection("Opponents").get(),e.collection("Updates").get()]);wa=t.docs.map(Pe),Sa=o.docs.map(Pe),Fr(),m.matches=n.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.news=r.docs.map(Pe).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0)),m.honours=a.empty?wn.map(g=>({...g})):a.docs.map(Pe).sort((g,w)=>(g.order||999)-(w.order||999)),m.gallery=i.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.socials=s.empty?Sn.map(g=>({...g})):s.docs.map(Pe).sort((g,w)=>(g.order||999)-(w.order||999)),m.stats=l.docs.map(Pe),m.achievements=c.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.availability=d.docs.map(Pe),m.lineups=u.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.records=h.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.tournaments=p.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.opponents=y.docs.map(Pe).sort((g,w)=>(w.createdMs||0)-(g.createdMs||0)),m.updates=$.docs.filter(g=>g.id!=="_news_updates_swap_v1").map(Pe).sort((g,w)=>(w.pinned?1:0)-(g.pinned?1:0)||(w.createdMs||0)-(g.createdMs||0));try{const g=await e.collection("BrandSettings").doc("main").get();g.exists&&_s(g.data()||{})}catch{m.brandLogo=W.logoPath}return m.ready=!0,!0}catch(t){return console.error("Club data load failed",t),m.loadError="Unable to sync live team data from Firebase. Showing bundled squad roster.",m.ready=!0,!1}finally{m.loadingData=!1}}async function $a(e){var r,a,i,s;const t=ct(),n=Ie();if(!e||!n)return m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NOT_SIGNED_IN"};try{const o=await n.collection("Accounts").doc(e.uid).get();if(!o.exists)return await((r=t==null?void 0:t.signOut)==null?void 0:r.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"NO_ACCOUNT_RECORD"};const l=o.data()||{};if(l.active!==!0)return await((a=t==null?void 0:t.signOut)==null?void 0:a.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"ACCOUNT_INACTIVE"};if(l.role==="admin")return m.user=e,m.account=l,m.role="admin",m.playerId=l.playerId||null,{ok:!0,role:"admin",account:l};const c=typeof l.playerId=="string"?l.playerId.trim():"";return c&&(m.players.some(u=>u.id===c)||it.some(u=>u.id===c))?(m.user=e,m.account=l,m.role="player",m.playerId=c,{ok:!0,role:"player",playerId:c,account:l}):(await((i=t==null?void 0:t.signOut)==null?void 0:i.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:"INVALID_ROLE_MAPPING"})}catch(o){return console.error("Account verification failed",o),await((s=t==null?void 0:t.signOut)==null?void 0:s.call(t)),m.user=null,m.account=null,m.role="guest",m.playerId=null,{ok:!1,reason:(o==null?void 0:o.code)||"VERIFICATION_ERROR"}}}async function ka(e,t){const n=ct();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=os(e),a=String(t||"");if(!r||!a)throw new Error("EMAIL_PASSWORD_REQUIRED");const i=await n.signInWithEmailAndPassword(r,a),s=await $a(i.user);if(!s.ok){const o=new Error(s.reason||"ACCOUNT_NOT_AUTHORIZED");throw o.code=s.reason,o}return await Ae(),s}async function oc(e){const t=String(e||"");if(!t){const s=new Error("PASSWORD_REQUIRED");throw s.code="PASSWORD_REQUIRED",s}const n=await Or(t);if(!(n?n===Zl:!1)){const s=new Error("INVALID_ADMIN_PASSWORD");throw s.code="INVALID_ADMIN_PASSWORD",s}m.apkAdminUnlocked=!0,m.role="admin",ba(!0);let a=cn();const i=ct();if(i&&!a)for(const s of wl)try{const o=await i.signInWithEmailAndPassword(s,t),l=await $a(o.user);if(l.ok&&l.role==="admin"){a=!0;break}}catch{}try{await Ae()}catch{}return{ok:!0,role:"admin",cloudSynced:a}}async function lc(e,t){const n=String(e).trim().toUpperCase(),r=vs[n];if(!r){const c=new Error("INVALID_PLAYER_ID");throw c.code="INVALID_PLAYER_ID",c}const a=String(t||""),i=a.trim();if(!i){const c=new Error("PASSWORD_REQUIRED");throw c.code="PASSWORD_REQUIRED",c}const s=await Or(a),o=i!==a?await Or(i):s;if(!(s===r||o===r)){const c=new Error("INVALID_PLAYER_PASSWORD");throw c.code="INVALID_PLAYER_PASSWORD",c}m.apkPlayerId=n,$n(n),ke()||(m.role="player",m.playerId=n);try{await Ae()}catch{}return{ok:!0,role:"player",playerId:n,cloudSynced:va(n)}}async function cc(e,t){const n=await ka(e,t);if(n.role!=="player"||!n.playerId){if(n.role==="admin"){const a=new Error("This is an Admin account. Use Admin Panel login or choose your Player profile.");throw a.code="NOT_PLAYER_ACCOUNT",a}const r=new Error("This Firebase account is not linked to an active Player profile.");throw r.code="NOT_PLAYER_ACCOUNT",r}return m.apkPlayerId=n.playerId,$n(n.playerId),{ok:!0,role:"player",playerId:n.playerId,cloudSynced:!0}}async function dc(e,t){const n=await ka(e,t);if(n.role!=="admin"){await ks();const r=new Error("This Firebase account is not an active Admin in Accounts/{uid}.");throw r.code="NOT_ADMIN_ACCOUNT",r}return m.apkAdminUnlocked=!0,m.role="admin",ba(!0),n}async function uc(e){const t=ct();if(!t)throw new Error("FIREBASE_UNAVAILABLE");const n=os(e);if(!n)throw new Error("EMAIL_REQUIRED");await t.sendPasswordResetEmail(n)}async function $s(){if(m.apkPlayerId=null,$n(null),m.role==="player"||m.account&&m.account.role==="player"){const e=ct();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null}m.apkAdminUnlocked?(m.role="admin",m.playerId=null):(m.role="guest",m.playerId=null)}async function ks(){m.apkAdminUnlocked=!1,m.apkPlayerId=null,ba(!1),$n(null);const e=ct();if(e)try{await e.signOut()}catch{}m.user=null,m.account=null,m.role="guest",m.playerId=null}function pc(e){const t=ct();return t?t.onAuthStateChanged(async n=>{if(!n){if(m.user=null,m.account=null,m.apkAdminUnlocked){m.role="admin",m.playerId=null,m.authChecked=!0,e({role:"admin",verified:!0});return}if(m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,m.authChecked=!0,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}m.role="guest",m.playerId=null,m.authChecked=!0,e({role:"guest",verified:!1});return}const r=await $a(n);if(m.authChecked=!0,r.ok&&r.role==="player"&&r.playerId&&(m.apkPlayerId=r.playerId,$n(r.playerId)),!r.ok&&m.apkAdminUnlocked){m.role="admin",e({role:"admin",verified:!0});return}if(!r.ok&&m.apkPlayerId){m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0});return}e({role:r.ok?r.role:"guest",playerId:r.ok?r.playerId:null,verified:r.ok,reason:r.ok?"":r.reason})}):(m.authChecked=!0,m.apkAdminUnlocked?(m.role="admin",e({role:"admin",verified:!0})):m.apkPlayerId?(m.role="player",m.playerId=m.apkPlayerId,e({role:"player",playerId:m.apkPlayerId,verified:!0})):e({role:"guest",verified:!1}),()=>{})}function xa(e){return e?ke()||Qe()===e?!0:!!(m.user&&m.account&&m.account.active===!0&&m.role==="player"&&m.playerId===e):!1}async function Yt(e,t){const n=Ie();if(!n)throw new Error("FIREBASE_UNAVAILABLE");if(!xa(e))throw new Error("NOT_ALLOWED");const r=m.players.find(o=>o.id===e)||it.find(o=>o.id===e);if(!r)throw new Error("PLAYER_NOT_FOUND");const a=r._profileUid||`profile_${e}`,i=Array.isArray(t.socials)?t.socials.slice(0,3).map(o=>({name:String((o==null?void 0:o.name)||"").trim()||"Social",url:String((o==null?void 0:o.url)||"").trim()})):(r.socials||[]).slice(0,3),s={playerId:e,jersey:String(t.jersey??r.jersey??"").trim(),nick:String(t.nick??r.nick??"").trim(),bio:String(t.bio??r.bio??"").trim(),socials:i,updatedMs:Date.now(),updatedAt:ya()};"image"in t&&(s.image=String(t.image||""));try{if(await n.collection("PlayerProfiles").doc(a).set(Te("PlayerProfiles",s),{merge:!0}),"jersey"in t||"image"in t){const o=Te("TeamPlayers",{id:e,jersey:s.jersey,updatedMs:s.updatedMs,..."image"in t?{image:s.image}:{}});try{await n.collection("TeamPlayers").doc(e).set(o,{merge:!0})}catch{}}await Ae()}catch(o){throw nt(o)}}async function xs(e,t){const n=Ie();if(!n)throw new Error("FIREBASE_UNAVAILABLE");const r=String(t||"").toUpperCase();if(!["AVAILABLE","UNAVAILABLE"].includes(r))throw new Error("INVALID_STATUS");if(!xa(e))throw new Error("NOT_ALLOWED");try{await n.collection("Availability").doc(e).set(Te("Availability",{playerId:e,status:r}),{merge:!0}),await Ae()}catch(a){throw nt(a)}}async function we(e,t,n){const r=Ie();if(!r||!ke())throw new Error("ADMIN_REQUIRED");const a=Te(e,n),i=t&&!String(t).startsWith("loc_")?String(t):"";try{if((e==="Honours"||e==="Socials")&&(await r.collection(e).limit(1).get()).empty){const o=e==="Honours"?wn:Sn,l=r.batch();o.forEach(c=>{if(c._docId&&c._docId!==i){const{_docId:d,...u}=c;l.set(r.collection(e).doc(d),Te(e,u),{merge:!0})}}),await l.commit()}i?await r.collection(e).doc(i).set(a,{merge:!0}):await r.collection(e).add(Te(e,{...n,createdMs:(n==null?void 0:n.createdMs)||Date.now()})),await Ae()}catch(s){throw nt(s)}}async function wi(e,t){const n=Ie();if(!n||!ke())throw new Error("ADMIN_REQUIRED");const r=Te("Matches",t),a=e&&!String(e).startsWith("loc_")?String(e):"";try{let i=a;a?await n.collection("Matches").doc(a).set(r,{merge:!0}):i=(await n.collection("Matches").add(Te("Matches",{...t,createdMs:(t==null?void 0:t.createdMs)||Date.now()}))).id;const s={...t};typeof s.note=="string"&&/\[\[RDM_BEST\]\]/.test(s.note)&&(s.isBestMatch=!0,s.bestMatch=!0,s.note=ga(s.note));const o=m.matches.findIndex(l=>l._docId===i||e&&l._docId===e);if(o>=0?m.matches[o]={...m.matches[o],...s,_docId:i}:m.matches.unshift({...s,_docId:i,createdMs:t.createdMs||Date.now()}),typeof window<"u")try{window.dispatchEvent(new CustomEvent("rdm-matches-updated"))}catch{}return i}catch(i){throw nt(i)}}async function hc(e,t){const n=Ie();if(!n||!ke())throw new Error("ADMIN_REQUIRED");const r=Date.now(),a=m.players.find(c=>c.id===e),i=Array.isArray(t.socials)?t.socials.slice(0,3):Array.isArray(a==null?void 0:a.socials)?a.socials.slice(0,3):[],s=Te("TeamPlayers",{id:e,name:String(t.name||"").trim(),role:String(t.role||"").trim(),detail:String(t.detail||"").trim(),jersey:String(t.jersey||"").trim(),active:!0,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}}),o=(a==null?void 0:a._profileUid)||`profile_${e}`,l=Te("PlayerProfiles",{playerId:e,name:s.name,role:s.role,detail:s.detail,jersey:s.jersey,nick:String(t.nick??(a==null?void 0:a.nick)??"").trim(),bio:String(t.bio??(a==null?void 0:a.bio)??"").trim(),socials:i,updatedMs:r,..."image"in t&&t.image!==void 0&&t.image!==null?{image:String(t.image)}:{}});try{await n.collection("TeamPlayers").doc(e).set(s,{merge:!0}),await n.collection("PlayerProfiles").doc(o).set(l,{merge:!0}),await Ae()}catch(c){throw nt(c)}}async function fc(e){const t=Ie();if(!t||!ke())throw new Error("ADMIN_REQUIRED");const n=Number(e.appVersionCode),r=Te("BrandSettings",{appVersion:String(e.appVersion||W.appVersion).trim(),appVersionCode:Number.isFinite(n)&&n>0?n:m.appVersionCode||fe.versionCode,updateNotes:String(e.updateNotes??"").trim(),forceUpdate:!!e.forceUpdate,apkDownloadUrl:String(e.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(e.apkReleasesUrl||W.apkReleasesUrl).trim(),updatedMs:Date.now(),...e.logo?{logo:String(e.logo)}:{}});try{await t.collection("BrandSettings").doc("main").set(r,{merge:!0}),await Ae()}catch(a){throw nt(a)}}function _s(e){e&&(e.logo&&!Ct(e.logo)&&(m.brandLogo=e.logo),e.apkDownloadUrl&&/^https?:\/\//i.test(String(e.apkDownloadUrl).trim())&&(m.apkDownloadUrl=String(e.apkDownloadUrl).trim()),e.apkReleasesUrl&&/^https?:\/\//i.test(String(e.apkReleasesUrl).trim())&&(m.apkReleasesUrl=String(e.apkReleasesUrl).trim()),e.appVersion&&(m.appVersion=String(e.appVersion).trim()),Number.isFinite(Number(e.appVersionCode))&&(m.appVersionCode=Number(e.appVersionCode)),"updateNotes"in e&&(m.updateNotes=String(e.updateNotes||"")),"forceUpdate"in e&&(m.forceUpdate=!!e.forceUpdate))}async function mc(){const e=await hs();return e&&(e.versionName||e.versionCode)&&(m.nativeVersionName=String(e.versionName||fe.versionName).trim(),m.nativeVersionCode=Number(e.versionCode)||fe.versionCode,m.otaBuild=Number(e.otaBuild)||0,m.otaVersion=String(e.otaVersion||""),m.canInstallPackages=!!e.canInstallPackages),e}function dn(){var i;const e=m.nativeVersionName||fe.versionName,t=Number(m.nativeVersionCode)||fe.versionCode,n=[];(m.appVersion||m.appVersionCode)&&n.push({versionName:m.appVersion||e,versionCode:Number(m.appVersionCode)||t,apkDownloadUrl:m.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||W.apkReleasesUrl,notes:m.updateNotes||"",forceUpdate:!!m.forceUpdate}),m.remoteVersionInfo&&n.push(m.remoteVersionInfo);let r={versionName:e,versionCode:t,apkDownloadUrl:m.apkDownloadUrl||W.apkDownloadUrl,apkReleasesUrl:m.apkReleasesUrl||W.apkReleasesUrl,notes:"",forceUpdate:!1};return n.forEach(s=>{const o=String(s.versionName||"0.0.0").trim(),l=Number(s.versionCode)||0,c=Tr(r.versionName,o)<0,d=Tr(r.versionName,o)===0&&l>r.versionCode;(c||d||l>r.versionCode)&&(r={versionName:o||r.versionName,versionCode:Math.max(l,r.versionCode),apkDownloadUrl:/^https?:\/\//i.test(String(s.apkDownloadUrl||""))?String(s.apkDownloadUrl).trim():r.apkDownloadUrl,apkReleasesUrl:/^https?:\/\//i.test(String(s.apkReleasesUrl||""))?String(s.apkReleasesUrl).trim():r.apkReleasesUrl,notes:s.notes||r.notes,forceUpdate:!!(s.forceUpdate||r.forceUpdate)})}),{hasUpdate:gs({installedVersionCode:t,installedVersionName:e,remoteVersionCode:r.versionCode,remoteVersionName:r.versionName}),currentVersion:e,currentCode:t,otaBuild:Number(m.otaBuild)||0,otaVersion:m.otaVersion||"",canInstallPackages:!!m.canInstallPackages,latestVersion:r.versionName,latestCode:r.versionCode,apkUrl:r.apkDownloadUrl,releasesUrl:r.apkReleasesUrl,notes:r.notes||"A newer version of RDM Official Android APK is ready with automatic in-app update support.",forceUpdate:r.forceUpdate,source:((i=m.remoteVersionInfo)==null?void 0:i.source)||"metadata.json"}}async function bc(){await mc().catch(()=>null);const e=await ys({isNative:ot()}).catch(()=>null);if(e)return m.remoteVersionInfo={versionName:e.versionName,versionCode:e.versionCode,apkDownloadUrl:e.apkDownloadUrl,apkReleasesUrl:e.apkReleasesUrl,notes:e.notes,forceUpdate:!!e.forceUpdate,source:"metadata.json"},dn();const t=typeof AbortController<"u"?new AbortController:null,n=t?setTimeout(()=>t.abort(),5e3):null,r=[];!ot()&&typeof window<"u"&&/^https?:$/i.test(window.location.protocol)&&r.push(`./version.json?t=${Date.now()}`),r.push(`${gl}?t=${Date.now()}`);for(const a of r)try{const i=await fetch(a,{cache:"no-store",signal:t==null?void 0:t.signal});if(!i.ok)continue;const s=await i.json();if(s&&(s.versionName||s.versionCode)){m.remoteVersionInfo={versionName:String(s.versionName||fe.versionName).trim(),versionCode:Number(s.versionCode)||fe.versionCode,apkDownloadUrl:String(s.apkDownloadUrl||W.apkDownloadUrl).trim(),apkReleasesUrl:String(s.apkReleasesUrl||W.apkReleasesUrl).trim(),notes:String(s.notes||""),forceUpdate:!!s.forceUpdate,source:"version.json"};break}}catch{}return n&&clearTimeout(n),dn()}async function Ur(){const e=await Fl(vl).catch(()=>({updated:!1})),t=await bc();return{otaResult:e,apkUpdate:t}}async function yc(e,t){const n=Ie();if(!n||!ke()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if((e==="Honours"||e==="Socials")&&(await n.collection(e).limit(1).get()).empty){const a=e==="Honours"?wn:Sn,i=n.batch();a.forEach(s=>{if(s._docId&&s._docId!==String(t)){const{_docId:o,...l}=s;i.set(n.collection(e).doc(o),ws({...l,updatedAt:ya()}),{merge:!0})}}),await i.commit(),await Ae();return}await n.collection(e).doc(String(t)).delete(),await Ae()}catch(r){throw nt(r)}}async function gc(e){const t=Ie();if(!t||!ke()||!e)throw new Error("ADMIN_REQUIRED");const n=it.some(r=>r.id===e);try{n?await t.collection("TeamPlayers").doc(e).set(Te("TeamPlayers",{id:e,active:!1,updatedMs:Date.now()}),{merge:!0}):await t.collection("TeamPlayers").doc(e).delete(),await Ae()}catch(r){throw nt(r)}}async function vc(e,t,n){const r=Ie();if(!r||!ke()||!t)throw new Error("ADMIN_REQUIRED");if(!String(t).startsWith("loc_"))try{if(n){const a=await r.collection(e).where("pinned","==",!0).get();if(!a.empty){const i=r.batch();a.docs.forEach(s=>{s.id!==t&&i.set(s.ref,Te(e,{pinned:!1}),{merge:!0})}),await i.commit()}}await r.collection(e).doc(t).set(Te(e,{pinned:!!n}),{merge:!0}),await Ae()}catch(a){throw nt(a)}}function bt(e,t=960,n=.74){return new Promise((r,a)=>{if(!e)return r("");const i=new FileReader;i.onerror=()=>a(new Error("READ_FAILED")),i.onload=()=>{const s=new Image;s.onerror=()=>a(new Error("IMAGE_INVALID")),s.onload=()=>{const o=Math.min(1,t/Math.max(s.width,s.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(s.width*o)),l.height=Math.max(1,Math.round(s.height*o)),l.getContext("2d").drawImage(s,0,0,l.width,l.height);let c=l.toDataURL("image/jpeg",n);if(c.length>72e4&&(c=l.toDataURL("image/jpeg",.56)),c.length>9e5)return a(new Error("IMAGE_TOO_LARGE"));r(c)},s.src=i.result},i.readAsDataURL(e)})}const Sr="rdm-notify-baseline-v1",or="rdm-alerts-history-v1",Ps="rdm-perm-prompted-v1",wc=40;function As(e,t){try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function un(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function Sc(){try{return localStorage.getItem(Ps)!=="1"}catch{return!1}}function Jt(){try{localStorage.setItem(Ps,"1")}catch{}}function kn(){const e=As(or,[]);return Array.isArray(e)?e:[]}function Ms(){return kn().filter(e=>!e.read).length}function Es(){const e=kn().map(t=>({...t,read:!0}));un(or,e),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function Rs(){un(or,[]),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function $c(e){if(!e.length)return;const t=kn(),n=[...e,...t].slice(0,wc);un(or,n),window.dispatchEvent(new CustomEvent("rdm-alerts-updated"))}function kc(e){const t={};return(e.matches||[]).forEach(n=>{const r=String(n._docId||n.id||"");if(!r)return;const a=String(n.matchStatus||n.status||n.result||"").trim(),i=[n.ourScore,n.oppScore].filter(Boolean).join(" vs ");t[`match:${r}`]={sig:`${n.opponent||""}|${a}|${i}|${n.date||""}|${n.potm||""}|${n.updatedMs||n.createdMs||""}`,title:`Match Alert · vs ${n.opponent||"Opponent"}`,body:n.result||i||`${n.date||"Schedule updated"}${n.venueName?" · "+n.venueName:""}`,tag:"matches",target:{screen:"public",publicTab:"matches"}}}),(e.news||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`news:${r}`]={sig:`${n.title||""}|${n.text||""}|${n.pinned?"1":"0"}|${n.updatedMs||n.createdMs||""}`,title:`Team News · ${n.title||"New Notice"}`,body:n.text||"Tap to read the latest team announcement.",tag:"news",target:{screen:"subpage",morePage:"news"}})}),(e.updates||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`update:${r}`]={sig:`${n.category||""}|${n.title||""}|${n.text||""}|${n.date||""}|${n.updatedMs||n.createdMs||""}`,title:`${n.category||"Official Update"} · ${n.title||"RDM Notice"}`,body:n.text||"Official club notice posted.",tag:"updates",target:{screen:"subpage",morePage:"updates"}})}),(e.honours||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`honour:${r}`]={sig:`${n.year||""}|${n.title||""}|${n.sub||""}`,title:`Team Honour · ${n.title||"Achievement"}`,body:`${n.year?n.year+" · ":""}${n.sub||"New team honour added."}`,tag:"honours",target:{screen:"subpage",morePage:"honours"}})}),(e.lineups||[]).forEach(n=>{const r=String(n._docId||n.id||n.title||"");r&&(t[`xi:${r}`]={sig:`${n.title||""}|${n.match||""}|${(n.players||[]).join(",")}|${(n.subs||[]).join(",")}`,title:`Playing XI · ${n.title||"Lineup Announced"}`,body:n.match?`Match: ${n.match}`:"Official matchday squad announced.",tag:"xi",target:{screen:"subpage",morePage:"xi"}})}),(e.tournaments||[]).forEach(n=>{const r=String(n._docId||n.id||n.name||"");r&&(t[`tourn:${r}`]={sig:`${n.name||""}|${n.status||""}|${n.position||""}|${n.wins||0}-${n.losses||0}`,title:`Tournament · ${n.name||"Competition Update"}`,body:`${n.status||""} ${n.position?"· "+n.position:""}`.trim()||"Tournament standing updated.",tag:"tournaments",target:{screen:"subpage",morePage:"tournaments"}})}),(e.gallery||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(t[`gallery:${r}`]={sig:`${n.album||""}|${n.caption||""}`,title:"Team Gallery · New Photo",body:n.caption||"New photo added to the RDM gallery.",tag:"gallery",target:{screen:"public",publicTab:"gallery"}})}),(e.records||[]).forEach(n=>{const r=String(n._docId||n.id||"");r&&(t[`record:${r}`]={sig:`${n.title||""}|${n.value||""}|${n.player||""}`,title:`Team Record · ${n.title||"New Milestone"}`,body:`${n.value||""}${n.player?" · "+n.player:""}`.trim()||"Team record updated.",tag:"records",target:{screen:"subpage",morePage:"records"}})}),(e.players||[]).forEach(n=>{const r=String(n.id||n._docId||"");r&&(t[`player:${r}`]={sig:`${n.name||""}|${n.role||""}|${n.jersey||""}`,title:`Squad Update · ${n.name||"Player"}`,body:`${n.role||"Squad member"}${n.jersey?" · Jersey #"+n.jersey:""}`,tag:"squad",target:{screen:"playerDetail",detailPlayerId:n.id}})}),t}async function Cn(e){var o,l,c;if(!e||!((o=e.players)!=null&&o.length)&&!((l=e.matches)!=null&&l.length)&&!((c=e.news)!=null&&c.length))return;const t=kc(e),n=As(Sr,null);if(!n||!n.initialized){const d={};Object.keys(t).forEach(u=>{d[u]=t[u].sig}),un(Sr,{initialized:!0,signatures:d,updatedAt:Date.now()});return}const r=n.signatures||{},a=[],i=Date.now();Object.entries(t).forEach(([d,u])=>{const h=r[d];h!==u.sig&&(h===void 0||!d.startsWith("player:"))&&a.push({id:`${d}:${i}`,title:u.title,body:u.body,tag:u.tag,target:u.target,timeMs:i,read:!1})});const s={};if(Object.keys(t).forEach(d=>{s[d]=t[d].sig}),un(Sr,{initialized:!0,signatures:s,updatedAt:i}),a.length){$c(a);const d=a.slice(0,3);for(let u=0;u<d.length;u++){const h=d[u];await Gl({title:h.title,body:h.body,tag:h.tag,id:Math.floor(i%1e5+u)})}}}let rn=[];function I(e){const t=document.getElementById("rdmToast");t&&(t.textContent=String(e||""),t.classList.add("show"),clearTimeout(t._timer),t._timer=setTimeout(()=>t.classList.remove("show"),2200))}function ft(){return rn.length>0}function Cs(){const e=rn.pop();return e&&e.isConnected?(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")),!0):!1}function rt(e){return rn.push(e),()=>{rn=rn.filter(t=>t!==e),e.isConnected&&(e.remove(),window.dispatchEvent(new CustomEvent("rdm-overlay-closed")))}}function Ts(e){return(e==null?void 0:e.code)==="permission-denied"||/Missing (?:or insufficient|cloud) permissions/i.test(String((e==null?void 0:e.message)||""))}function Ot({title:e,message:t,confirmLabel:n="Confirm",danger:r=!1,onConfirm:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
    <div class="sheetCard confirmCard" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <h3>${f(e)}</h3>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <p class="confirmMessage">${f(t)}</p>
      <div class="sheetActions">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="button" class="${r?"btnDanger":"btnPrimary"}" data-ok>${f(n)}</button>
      </div>
    </div>
  `,document.body.appendChild(s);const o=rt(s);s.querySelector("[data-cancel]").onclick=o,s.querySelector("[data-close-sheet]").onclick=o,s.addEventListener("click",l=>{l.target===s&&o()}),s.querySelector("[data-ok]").onclick=async l=>{const c=l.currentTarget;c.disabled=!0;try{await a(),o()}catch(d){if(Ts(d)&&typeof i=="function"){o(),i(d);return}c.disabled=!1,I((d==null?void 0:d.message)||"Action failed")}}}function Ft({title:e,subtitle:t="",fields:n,submitLabel:r="Save",onSubmit:a,onPermissionDenied:i}){const s=document.createElement("div");s.className="sheetOverlay show";const o=n.map(c=>{const d=c.required?"required":"",u=f(c.value??"");if(c.type==="textarea")return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <textarea name="${f(c.name)}" rows="${c.rows||4}" placeholder="${f(c.placeholder||"")}" ${d}>${u}</textarea>
        </label>
      `;if(c.type==="select"){const h=(c.options||[]).map(p=>{const y=typeof p=="object"?p.value:p,$=typeof p=="object"?p.label:p,g=String(y)===String(c.value??"")?"selected":"";return`<option value="${f(y)}" ${g}>${f($)}</option>`}).join("");return`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <select name="${f(c.name)}">${h}</select>
        </label>
      `}return c.type==="checkbox"?`
        <label class="checkboxRow">
          <input type="checkbox" name="${f(c.name)}" ${c.checked?"checked":""}>
          <span>${f(c.label)}</span>
        </label>
      `:c.type==="file"?`
        <label class="fieldBlock">
          <span>${f(c.label)}</span>
          <input type="file" name="${f(c.name)}" accept="image/*" ${d}>
        </label>
      `:`
      <label class="fieldBlock">
        <span>${f(c.label)}</span>
        <input type="${f(c.type||"text")}" name="${f(c.name)}" value="${u}" placeholder="${f(c.placeholder||"")}" ${d}>
      </label>
    `}).join("");s.innerHTML=`
    <form class="sheetCard formSheet" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${f(e)}</h3>
          ${t?`<p class="sheetSub">${f(t)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="formStack">${o}</div>
      <div class="sheetFooterSticky">
        <button type="button" class="btnSecondary" data-cancel>Cancel</button>
        <button type="submit" class="btnPrimary">${f(r)}</button>
      </div>
    </form>
  `,document.body.appendChild(s);const l=rt(s);s.querySelector("[data-cancel]").onclick=l,s.querySelector("[data-close-sheet]").onclick=l,s.addEventListener("click",c=>{c.target===s&&l()}),s.querySelector("form").onsubmit=async c=>{c.preventDefault();const d=c.currentTarget,u=d.querySelector('[type="submit"]');u.disabled=!0;try{const h={};n.forEach(p=>{var $;const y=d.elements[p.name];y&&(p.type==="checkbox"?h[p.name]=y.checked:p.type==="file"?h[p.name]=(($=y.files)==null?void 0:$[0])||null:p.type==="textarea"?h[p.name]=String(y.value??"").replace(/\r\n?/g,`
`).replace(/^\n+|\s+$/g,""):h[p.name]=String(y.value??"").trim())}),await a(h),l()}catch(h){if(Ts(h)&&typeof i=="function"){l(),i(h);return}u.disabled=!1,I((h==null?void 0:h.message)||"Save failed")}}}function $r({currentTheme:e,onSelectTheme:t}){const n=document.createElement("div");n.className="sheetOverlay show",n.innerHTML=`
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
        ${ca.map(a=>`
          <button type="button" class="themeChoiceRow ${e===a.id?"active":""}" data-pick-theme="${a.id}">
            <div class="themeSwatchGroup" aria-hidden="true">
              ${a.swatches.map(i=>`<span style="background:${i}"></span>`).join("")}
            </div>
            <div class="themeChoiceCopy">
              <strong>${f(a.label)}</strong>
              <span>${f(a.desc)}</span>
            </div>
            <span class="themeChoiceCheck">${e===a.id?"Active":"Apply"}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `,document.body.appendChild(n);const r=rt(n);n.querySelector("[data-close-sheet]").onclick=r,n.addEventListener("click",a=>{a.target===n&&r()}),n.querySelectorAll("[data-pick-theme]").forEach(a=>{a.addEventListener("click",()=>{t(a.dataset.pickTheme),r()})})}function Si(e,t=""){const n=document.createElement("div");n.className="lightboxOverlay show",n.innerHTML=`
    <div class="lightboxTopBar">
      <div class="lightboxLeft">
        <button type="button" class="iconCloseBtn darkSurface" aria-label="Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="lightboxCaption">${f(t||"Team Gallery")}</span>
      </div>
    </div>
    <div class="lightboxCanvas">
      <img src="${f(e)}" alt="${f(t||"Gallery image")}" referrerPolicy="no-referrer">
    </div>
  `,document.body.appendChild(n);const r=rt(n);n.querySelector(".iconCloseBtn").onclick=r,n.addEventListener("click",a=>{(a.target===n||a.target.classList.contains("lightboxCanvas"))&&r()})}function xc({onSaveDataUrl:e}){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=()=>{var a;const n=(a=t.files)==null?void 0:a[0];if(!n)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const s=document.createElement("div");s.className="sheetOverlay show",s.innerHTML=`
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
        `,document.body.appendChild(s);const o=rt(s);s.querySelector("[data-close-sheet]").onclick=o;const l=s.querySelector("#rdmCropCanvas"),c=s.querySelector("#rdmCropZoom"),d=l.getContext("2d"),u={scale:1,x:0,y:0,drag:!1,lx:0,ly:0},h=()=>{d.clearRect(0,0,300,300);const y=Math.max(300/i.width,300/i.height)*u.scale,$=i.width*y,g=i.height*y,w=(300-$)/2+u.x,k=(300-g)/2+u.y;d.save(),d.beginPath(),d.arc(150,150,146,0,Math.PI*2),d.clip(),d.drawImage(i,w,k,$,g),d.restore()};h(),c.oninput=p=>{u.scale=Number(p.target.value)||1,h()},l.onpointerdown=p=>{u.drag=!0,u.lx=p.clientX,u.ly=p.clientY,l.setPointerCapture(p.pointerId)},l.onpointermove=p=>{u.drag&&(u.x+=p.clientX-u.lx,u.y+=p.clientY-u.ly,u.lx=p.clientX,u.ly=p.clientY,h())},l.onpointerup=()=>{u.drag=!1},s.querySelector("[data-cancel]").onclick=o,s.addEventListener("click",p=>{p.target===s&&o()}),s.querySelector("[data-save]").onclick=async p=>{const y=p.currentTarget;y.disabled=!0;try{const $=document.createElement("canvas");$.width=320,$.height=320,$.getContext("2d").drawImage(l,0,0,320,320);const g=$.toDataURL("image/jpeg",.72);await e(g),o()}catch($){y.disabled=!1,I(($==null?void 0:$.message)||"Photo save failed")}}},i.src=r.result},r.readAsDataURL(n)},t.click()}async function Ns({player:e,stat:t=null,availability:n="",potmCount:r=0,brandLogo:a}){var X;try{(X=document.fonts)!=null&&X.ready&&await Promise.race([document.fonts.ready,new Promise(Y=>setTimeout(Y,400))])}catch{}const i=1080,o=document.createElement("canvas").getContext("2d"),l=(Y,J,U,ee)=>{Y.font=ee;const K=String(J||"").replace(/\r/g,"").split(`
`),R=[];for(const T of K){const V=T.trim();if(!V){R.length&&R[R.length-1]!==""&&R.push("");continue}const Q=V.split(/\s+/);let Z="";for(const ae of Q){const Ee=Z?`${Z} ${ae}`:ae;if(Y.measureText(Ee).width<=U)Z=Ee;else if(Z&&R.push(Z),Y.measureText(ae).width<=U)Z=ae;else{let pe="";for(const xe of ae)Y.measureText(pe+xe).width<=U?pe+=xe:(pe&&R.push(pe),pe=xe);Z=pe}}Z&&R.push(Z)}for(;R.length&&R[R.length-1]==="";)R.pop();return R},c=Ue[e.id]||e.id,d=x(e.name||"RDM Player"),u=x(e.role||"Squad Member"),h=x(e.detail||""),p=x(e.nick||""),y=x(n||"Squad Member"),$=x(e.bio||""),g=(Array.isArray(e.socials)?e.socials:[]).filter(Y=>Y&&(typeof Y=="string"||Y.url||Y.name)),w=l(o,d,840,'700 48px "Outfit", "Plus Jakarta Sans", sans-serif'),k=h?l(o,h,820,'500 22px "Plus Jakarta Sans", sans-serif'):[],v=$?l(o,$,856,'500 22px "Plus Jakarta Sans", sans-serif'):[],A=Math.max(1,w.length)*56,P=k.length?k.length*32+12:0,N=p?34:0,j=r>0?44:0,M=440+A+P+N+j,C=114,D=386,H=v.length?96+v.length*32:120,_=g.length?Math.ceil(g.length/2):0,q=_?88+_*80:0,re=110,E=68,B=24;let L=24+M+B+C+B+D+B+H;q&&(L+=B+q),L+=B+re;const ne=Math.max(1520,L+88),ie=document.createElement("canvas");ie.width=i,ie.height=ne;const b=ie.getContext("2d"),F=async Y=>{const J=String(Y||"").trim();if(!J)throw new Error("empty image");const U=ee=>new Promise((K,R)=>{const T=new Image;!ee.startsWith("data:")&&!ee.startsWith("blob:")&&(T.crossOrigin="anonymous");const V=setTimeout(()=>R(new Error("image timeout")),6500);T.onload=()=>{clearTimeout(V),K(T)},T.onerror=()=>{clearTimeout(V),R(new Error("image load failed"))},T.src=ee});if(/^https?:\/\//i.test(J)&&typeof fetch=="function"){const ee=typeof AbortController<"u"?new AbortController:null,K=ee?setTimeout(()=>{try{ee.abort()}catch{}},6e3):null;try{const R=await fetch(J,{mode:"cors",credentials:"omit",cache:"no-store",signal:ee==null?void 0:ee.signal});if(R.ok){const T=await R.blob(),V=URL.createObjectURL(T);return O.push(V),await U(V)}}catch{}finally{K&&clearTimeout(K)}}return await U(J)},O=[];try{const Y=(te,se,he,ve,pt)=>{const _e=Math.min(pt,he/2,ve/2);b.beginPath(),b.moveTo(te+_e,se),b.arcTo(te+he,se,te+he,se+ve,_e),b.arcTo(te+he,se+ve,te,se+ve,_e),b.arcTo(te,se+ve,te,se,_e),b.arcTo(te,se,te+he,se,_e),b.closePath()},J=(te,se,he,ve,pt,_e,Ve,gr=1.5)=>{Y(te,se,he,ve,pt),_e&&(b.fillStyle=_e,b.fill()),Ve&&(b.strokeStyle=Ve,b.lineWidth=gr,b.stroke())},U=b.createLinearGradient(0,0,0,ne);U.addColorStop(0,"#E9EAF0"),U.addColorStop(.45,"#F5F5F7"),U.addColorStop(1,"#E6E7ED"),b.fillStyle=U,b.fillRect(0,0,i,ne);const ee=b.createRadialGradient(i/2,160,40,i/2,160,560);ee.addColorStop(0,"rgba(200, 30, 37, 0.10)"),ee.addColorStop(1,"rgba(200, 30, 37, 0)"),b.fillStyle=ee,b.fillRect(0,0,i,720),b.save(),b.shadowColor="rgba(15, 23, 42, 0.14)",b.shadowBlur=42,b.shadowOffsetY=16,J(44,44,i-88,ne-88,44,"#FFFFFF",null),b.restore(),J(44,44,i-88,ne-88,44,null,"#DCDCE3",2);const K=68,R=E,T=i-136;b.save(),Y(K,R,T,M,34),b.clip();const V=b.createLinearGradient(K,R,K+T,R+M);V.addColorStop(0,"#101217"),V.addColorStop(.55,"#1D0A10"),V.addColorStop(1,"#2D0D16"),b.fillStyle=V,b.fillRect(K,R,T,M);const Q=b.createRadialGradient(i/2,R+250,20,i/2,R+250,340);Q.addColorStop(0,"rgba(225, 29, 72, 0.28)"),Q.addColorStop(1,"rgba(225, 29, 72, 0)"),b.fillStyle=Q,b.fillRect(K,R,T,M);let Z=null;try{Z=await F(a||W.logoPath)}catch{try{Z=await F(W.logoPath)}catch{}}Z?(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#9E9E9E",b.fill(),b.clip(),b.drawImage(Z,K+32,R+28,56,56),b.restore()):(b.save(),b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.fillStyle="#C81E25",b.fill(),b.fillStyle="#FFFFFF",b.font='700 18px "Outfit", sans-serif',b.textAlign="center",b.fillText("RDM",K+60,R+62),b.restore()),b.strokeStyle="rgba(255,255,255,0.28)",b.lineWidth=2,b.beginPath(),b.arc(K+60,R+56,28,0,Math.PI*2),b.stroke(),b.textAlign="left",b.fillStyle="#FFFFFF",b.font='700 24px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Rehan Dominators Mahuawan",K+102,R+52),b.fillStyle="rgba(255, 255, 255, 0.68)",b.font='600 15px "Plus Jakarta Sans", sans-serif',b.fillText("Official Cricket Team · Mahuawan, Gopalganj, Bihar",K+102,R+75);const ae=`${c} · ${e.id}`;b.font='700 16px "JetBrains Mono", monospace';const Ee=Math.max(150,b.measureText(ae).width+36);J(K+T-Ee-30,R+34,Ee,40,20,"rgba(255,255,255,0.10)","rgba(255,255,255,0.22)",1.5),b.textAlign="center",b.fillStyle="#F8FAFC",b.fillText(ae,K+T-Ee/2-30,R+60);let pe=null;try{pe=await F(la(e.image,a))}catch{pe=Z}const xe=R+236,Re=118;if(b.save(),b.beginPath(),b.arc(i/2,xe,Re,0,Math.PI*2),b.fillStyle="#18181B",b.fill(),b.clip(),pe){const te=Math.max(Re*2/pe.width,Re*2/pe.height);b.drawImage(pe,i/2-pe.width*te/2,xe-pe.height*te/2,pe.width*te,pe.height*te)}else{const te=d.split(/\s+/).filter(Boolean).slice(0,2).map(se=>se[0].toUpperCase()).join("")||"RD";b.fillStyle="#E11D48",b.fillRect(i/2-Re,xe-Re,Re*2,Re*2),b.fillStyle="#FFFFFF",b.font='700 72px "Outfit", sans-serif',b.textAlign="center",b.fillText(te,i/2,xe+24)}b.restore(),b.strokeStyle="#E11D48",b.lineWidth=6,b.beginPath(),b.arc(i/2,xe,Re+5,0,Math.PI*2),b.stroke(),b.strokeStyle="rgba(255,255,255,0.22)",b.lineWidth=2,b.beginPath(),b.arc(i/2,xe,Re+13,0,Math.PI*2),b.stroke(),b.font='700 18px "Plus Jakarta Sans", sans-serif';const ut=Math.min(T-80,Math.max(200,b.measureText(u).width+48));J(i/2-ut/2,R+372,ut,38,19,"rgba(225, 29, 72, 0.24)","rgba(253, 164, 175, 0.45)",1.5),b.fillStyle="#FECDD3",b.textAlign="center",b.fillText(u,i/2,R+397);let Ce=R+462;b.fillStyle="#FFFFFF",b.font='700 48px "Outfit", "Plus Jakarta Sans", sans-serif';for(const te of w)b.fillText(te,i/2,Ce),Ce+=56;if(r>0){const te=`★ ${r}× Player of the Match`;b.font='700 17px "Plus Jakarta Sans", sans-serif';const se=Math.max(210,b.measureText(te).width+40);J(i/2-se/2,Ce-22,se,36,18,"rgba(245, 158, 11, 0.22)","rgba(251, 191, 36, 0.5)",1.5),b.fillStyle="#FDE68A",b.fillText(te,i/2,Ce+2),Ce+=44}if(p&&(b.fillStyle="rgba(255, 255, 255, 0.78)",b.font='600 19px "Plus Jakarta Sans", sans-serif',b.fillText(`Nickname: "${p}"`,i/2,Ce),Ce+=34),k.length){b.fillStyle="rgba(255, 255, 255, 0.86)",b.font='500 22px "Plus Jakarta Sans", sans-serif';for(const te of k)b.fillText(te,i/2,Ce+6),Ce+=32}b.restore(),J(K,R,T,M,34,null,"rgba(255,255,255,0.12)",1.5);let le=R+M+B;const Pt=[["PLAYER CODE",c],["SQUAD ID",e.id||"—"],["JERSEY NO",e.jersey?`#${e.jersey}`:"—"],["MATCH STATUS",y]],We=(T-36)/4;Pt.forEach(([te,se],he)=>{const ve=K+he*(We+12);J(ve,le,We,C,22,"#F5F5F7","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#C81E25",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(te,ve+We/2,le+38),b.fillStyle="#0F172A",b.font=se.length>10?'700 20px "Outfit", sans-serif':'700 24px "JetBrains Mono", monospace',b.fillText(se,ve+We/2,le+78,We-20)}),le+=C+B,J(K,le,T,D,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("PERFORMANCE RECORD",K+28,le+38),b.fillStyle="#0F172A",b.font='700 26px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Verified Career Statistics",K+28,le+70),b.textAlign="right",b.fillStyle="#64748B",b.font='600 15px "JetBrains Mono", monospace',b.fillText(t?"OFFICIAL MATCH STATS":"SEASON LOG READY",K+T-28,le+56);const fl=[["MATCHES",String(Number((t==null?void 0:t.matches)||0))],["RUNS SCORED",String(Number((t==null?void 0:t.runs)||0))],["HIGH SCORE",String(Number((t==null?void 0:t.highScore)||0))],["WICKETS",String(Number((t==null?void 0:t.wickets)||0))]],An=(T-56-36)/4,Mn=le+94;fl.forEach(([te,se],he)=>{const ve=K+28+he*(An+12);J(ve,Mn,An,118,20,"#FFFFFF","#E4E4EA",1.5),b.textAlign="center",b.fillStyle="#0F172A",b.font='700 42px "Outfit", sans-serif',b.fillText(se,ve+An/2,Mn+62),b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(te,ve+An/2,Mn+94)});const ml=[["4s / 6s",`${Number((t==null?void 0:t.fours)||0)} / ${Number((t==null?void 0:t.sixes)||0)}`],["50s / 100s",`${Number((t==null?void 0:t.fifties)||0)} / ${Number((t==null?void 0:t.hundreds)||0)}`],["STRIKE RATE",String(Number((t==null?void 0:t.strikeRate)||0))],["ECONOMY",String(Number((t==null?void 0:t.economy)||0))],["BEST BOWLING",String((t==null?void 0:t.bestBowling)||"—")],["POTM AWARDS",String(r)]],yr=(T-56-24)/3,bl=Mn+134;if(ml.forEach(([te,se],he)=>{const ve=he%3,pt=Math.floor(he/3),_e=K+28+ve*(yr+12),Ve=bl+pt*68;J(_e,Ve,yr,58,16,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#64748B",b.font='700 13px "Plus Jakarta Sans", sans-serif',b.fillText(te,_e+16,Ve+34),b.textAlign="right",b.fillStyle="#0F172A",b.font='700 18px "JetBrains Mono", monospace',b.fillText(se,_e+yr-16,Ve+35)}),le+=D+B,J(K,le,T,H,28,"#F5F5F7","#E4E4EA",1.5),J(K+24,le+26,6,H-52,3,"#C81E25",null),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("ABOUT PLAYER",K+44,le+42),b.fillStyle="#0F172A",b.font='700 22px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("Player Biography & Squad Profile",K+44,le+70),v.length){b.fillStyle="#334155",b.font='500 22px "Plus Jakarta Sans", sans-serif';let te=le+104;for(const se of v)se&&b.fillText(se,K+44,te),te+=32}else b.fillStyle="#475569",b.font='500 21px "Plus Jakarta Sans", sans-serif',b.fillText(`Official squad member of Rehan Dominators Mahuawan (${u}).`,K+44,le+102);if(le+=H+B,q){J(K,le,T,q,28,"#F5F5F7","#E4E4EA",1.5),b.textAlign="left",b.fillStyle="#C81E25",b.font='700 14px "Plus Jakarta Sans", sans-serif',b.fillText("OFFICIAL CONNECTIONS",K+28,le+38),b.fillStyle="#0F172A",b.font='700 22px "Outfit", sans-serif',b.fillText("Verified Social Profiles",K+28,le+66);const te=(T-56-14)/2;g.forEach((se,he)=>{const ve=he%2,pt=Math.floor(he/2),_e=K+28+ve*(te+14),Ve=le+84+pt*74,gr=x(typeof se=="string"?`Social ${he+1}`:se.name||`Social ${he+1}`),yl=String(typeof se=="string"?se:se.url||"").replace(/^https?:\/\//i,"").replace(/\/$/,"");J(_e,Ve,te,64,18,"#FFFFFF","#E4E4EA",1.2),b.textAlign="left",b.fillStyle="#0F172A",b.font='700 17px "Plus Jakarta Sans", sans-serif',b.fillText(gr,_e+18,Ve+27,te-36),b.fillStyle="#64748B",b.font='500 14px "JetBrains Mono", monospace',b.fillText(yl||"Verified RDM Link",_e+18,Ve+49,te-36)}),le+=q+B}b.strokeStyle="#E4E4EA",b.lineWidth=1.5,b.beginPath(),b.moveTo(K,le+4),b.lineTo(K+T,le+4),b.stroke(),b.textAlign="center",b.fillStyle="#B45309",b.font='700 18px "Outfit", "Plus Jakarta Sans", sans-serif',b.fillText("ONE TEAM · ONE DREAM · ONE DOMINATION",i/2,le+44),b.fillStyle="#64748B",b.font='600 14px "JetBrains Mono", monospace',b.fillText("REHAN DOMINATORS MAHUWAN · OFFICIAL PLAYER IDENTITY CARD · EST. 2024",i/2,le+74);const li=`${e.id}-${String(e.name||"PLAYER").replace(/\s+/g,"-")}-RDM-CARD.png`;let Kt=null;try{Kt=await new Promise(te=>{try{ie.toBlob(te,"image/png")}catch{te(null)}})}catch{}let En="";try{En=ie.toDataURL("image/png")}catch{Kt&&typeof FileReader<"u"&&(En=await new Promise(se=>{const he=new FileReader;he.onload=()=>se(String(he.result||"")),he.onerror=()=>se(""),he.readAsDataURL(Kt)}))}const ge=await jl({dataUrl:En,blob:Kt,fileName:li,playerId:e.id});(ge==null?void 0:ge.method)==="gallery"?I("Player card saved to Gallery"):(ge==null?void 0:ge.method)==="share"?I("Choose Photos / Gallery to save card"):(ge==null?void 0:ge.method)==="downloads"?I("Player card saved to Downloads"):(ge==null?void 0:ge.method)==="cancelled"?I("Card save cancelled"):(ge==null?void 0:ge.method)==="preview"?_c({dataUrl:ge.dataUrl||En,blob:ge.blob||Kt,fileName:ge.fileName||li,playerName:d,playerId:ge.playerId||e.id}):I("Unable to save card to Gallery")}finally{setTimeout(()=>{O.forEach(Y=>{try{URL.revokeObjectURL(Y)}catch{}})},4e3)}}function _c({dataUrl:e,blob:t,fileName:n,playerName:r="Player",playerId:a=""}){var c,d;const i=document.createElement("div");i.className="sheetOverlay show";const s=e||(t&&typeof URL<"u"?URL.createObjectURL(t):""),o=a?`${W.websiteUrl}?downloadCard=${encodeURIComponent(a)}`:W.websiteUrl;i.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${f(r)} · Player Card</h3>
          <p class="sheetSub">Tap Open in Chrome to save PNG immediately, or update the APK once for direct 1-tap Gallery saving.</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="cardPreviewImgWrap">
        <img src="${f(s)}" alt="${f(r)} Card">
      </div>
      <div class="equalBtnGrid">
        <button type="button" class="btnPrimary btnSm" id="btnCardOpenChrome">Open in Chrome &amp; Save</button>
        <button type="button" class="btnSecondary btnSm" id="btnCardPreviewShare">Share / Save via App</button>
      </div>
    </div>
  `,document.body.appendChild(i);const l=rt(i);i.querySelector("[data-close-sheet]").onclick=l,i.addEventListener("click",u=>{u.target===i&&l()}),(c=i.querySelector("#btnCardOpenChrome"))==null||c.addEventListener("click",async()=>{await fa(o)||I("Unable to open browser — check internet connection")}),(d=i.querySelector("#btnCardPreviewShare"))==null||d.addEventListener("click",async()=>{var u;try{if(typeof window<"u"&&((u=window.RdmAndroidBridge)!=null&&u.saveImageToGallery)&&e&&window.RdmAndroidBridge.saveImageToGallery(e,n||"RDM-Player-Card.png")){I("Player card saved to Gallery"),l();return}if(t&&typeof File<"u"&&navigator.share){const h=new File([t],n||"RDM-Player-Card.png",{type:t.type||"image/png"});if(typeof navigator.canShare!="function"||navigator.canShare({files:[h]})){await navigator.share({files:[h],title:n||"RDM Player Card"}),I("Choose Photos / Gallery to save card"),l();return}}}catch(h){if(h&&h.name==="AbortError")return}I('Use "Open in Chrome & Save" or install latest APK update for direct Gallery save')})}function Ls({perms:e={},alerts:t=[],isNative:n=!1,onAllowAll:r,onOpenAppSettings:a,onOpenInstallSettings:i,onMarkAllRead:s,onClearAlerts:o,onOpenAlertTarget:l}){var p,y,$,g,w;const c=document.createElement("div");c.className="sheetOverlay show";const d=[{label:"Live Notifications",desc:"Match updates, team news, official notices & squad alerts",granted:!!e.notifications},{label:"Photos & Gallery Storage",desc:"Save HD Player Cards and view gallery photos",granted:!!e.media},{label:"Camera Access",desc:"Capture and crop your player profile photo",granted:!!e.camera},...n?[{label:"In-App APK Updates",desc:"Install official RDM updates directly without losing data",granted:!!e.installUpdates}]:[]],u=k=>k.length?`
      <div class="alertList">
        ${k.map((v,A)=>`
          <button type="button" class="alertRow ${v.read?"":"is-unread"}" data-alert-idx="${A}">
            <div class="alertRowTop">
              <strong>${f(x(v.title||"RDM Update"))}</strong>
              <span>${v.timeMs?new Date(v.timeMs).toLocaleDateString():"Now"}</span>
            </div>
            <p>${f(x(v.body||""))}</p>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState" style="padding:18px;">No recent alerts yet. Live team updates will appear here automatically.</div>';c.innerHTML=`
    <div class="sheetCard is-wide" role="dialog" aria-modal="true" aria-label="Alerts & Permissions">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>Alerts &amp; App Permissions</h3>
          <p class="sheetSub">Live match &amp; notice alerts + device permissions</p>
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>

      <div class="permList">
        ${d.map(k=>`
          <div class="permRow">
            <div class="permCopy">
              <strong>${f(k.label)}</strong>
              <span>${f(k.desc)}</span>
            </div>
            <span class="permBadge ${k.granted?"is-ok":"is-needed"}">${k.granted?"Allowed":"Needed"}</span>
          </div>
        `).join("")}
      </div>

      <div class="equalBtnGrid" style="margin-top:12px;">
        <button type="button" class="btnPrimary btnSm" data-allow-all>Allow All Permissions</button>
        ${n?'<button type="button" class="btnSecondary btnSm" data-open-settings>App Settings</button>':""}
        ${n&&!e.installUpdates?'<button type="button" class="btnSecondary btnSm" data-install-perm>Allow App Updates</button>':""}
      </div>

      <div class="sectionHeader" style="margin:18px 0 8px;">
        <div>
          <span class="sectionKicker">Notification Inbox</span>
          <h4 class="sectionTitle is-sub" style="margin:0;">Recent Live Alerts</h4>
        </div>
        <div class="rowActions">
          <button type="button" class="btnGhost btnSm" data-mark-read>Mark Read</button>
          <button type="button" class="btnGhost btnSm" data-clear-alerts>Clear</button>
        </div>
      </div>
      <div id="rdmAlertsInboxWrap">${u(t)}</div>
    </div>
  `,document.body.appendChild(c);const h=rt(c);c.querySelector("[data-close-sheet]").onclick=h,c.addEventListener("click",k=>{k.target===c&&h()}),(p=c.querySelector("[data-allow-all]"))==null||p.addEventListener("click",async k=>{const v=k.currentTarget;v.disabled=!0;try{const A=await(r==null?void 0:r());I(A!=null&&A.notifications?"All permissions updated":"Please allow permissions when prompted"),h()}catch{v.disabled=!1}}),(y=c.querySelector("[data-open-settings]"))==null||y.addEventListener("click",()=>{a==null||a()}),($=c.querySelector("[data-install-perm]"))==null||$.addEventListener("click",()=>{i==null||i()}),(g=c.querySelector("[data-mark-read]"))==null||g.addEventListener("click",()=>{s==null||s(),c.querySelectorAll(".alertRow.is-unread").forEach(k=>k.classList.remove("is-unread")),I("All alerts marked read")}),(w=c.querySelector("[data-clear-alerts]"))==null||w.addEventListener("click",()=>{o==null||o();const k=c.querySelector("#rdmAlertsInboxWrap");k&&(k.innerHTML=u([])),I("Alerts cleared")}),c.querySelectorAll("[data-alert-idx]").forEach(k=>{k.addEventListener("click",()=>{const v=t[Number(k.dataset.alertIdx)];s==null||s(),h(),v!=null&&v.target&&typeof l=="function"&&l(v.target)})})}function Pc({currentVersion:e,currentCode:t=0,latestVersion:n,latestCode:r=0,notes:a,forceUpdate:i=!1,isNative:s=!1,needsInstallPermission:o=!1,onDownload:l,onOpenPermissionSettings:c,onSubscribeProgress:d}){if(document.getElementById("rdmUpdateSheetOverlay"))return;const u=document.createElement("div");u.id="rdmUpdateSheetOverlay",u.className="sheetOverlay show";let h=!!(s&&o);const p=s?h?"Allow App Updates Setting":`Update App In-Place (v${f(n)})`:`Download APK v${f(n)}`,y=Number(t)>0?` (Code ${Number(t)})`:"",$=Number(r)>0?` (Code ${Number(r)})`:"",g=()=>{try{sessionStorage.setItem(`rdm-dismiss-update-${n}-${Number(r)||0}`,"1"),sessionStorage.setItem(`rdm-dismiss-update-${n}`,"1")}catch{}};u.innerHTML=`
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
        <span class="metaCode">Installed: v${f(e)}${f(y)}</span>
        <span class="metaCode" style="color:var(--brand-text);">Latest: v${f(n)}${f($)}</span>
      </div>
      <p class="confirmMessage richText" style="margin-bottom:12px;">${f(a||"A newer version of RDM Official Android App is ready to install right inside the app without uninstalling.")}</p>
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
      <div class="sheetActions"${i?' style="grid-template-columns:1fr;"':""}>
        ${i?"":'<button type="button" class="btnSecondary" data-later>Later</button>'}
        <button type="button" class="btnPrimary" data-download>${p}</button>
      </div>
    </div>
  `,document.body.appendChild(u);const w=rt(u),k=u.querySelector("#rdmUpdatePermBox"),v=u.querySelector("#rdmUpdateProgressWrap"),A=u.querySelector("#rdmUpdateStatusText"),P=u.querySelector("#rdmUpdatePercentText"),N=u.querySelector("#rdmUpdateProgressFill"),j=u.querySelector("#rdmUpdateErrorBox"),M=u.querySelector("[data-download]"),C=u.querySelector("[data-later]");let D=()=>{};const H=()=>{D(),w()};typeof d=="function"&&(D=d(({percent:q=0,downloadedBytes:re=0,totalBytes:E=0})=>{v.style.display="block",j.style.display="none";const B=Math.max(0,Math.min(100,Number(q)||0));N.style.width=`${B}%`,P.textContent=`${B}%`;const L=(re/(1024*1024)).toFixed(1);if(E>0){const ne=(E/1048576).toFixed(1);A.textContent=B>=100?"Verifying & opening Android updater...":`Downloading ${L} / ${ne} MB...`}else A.textContent=`Downloading ${L} MB...`}));const _=u.querySelector("[data-close-sheet]");_&&!i&&(_.onclick=()=>{g(),H()}),C&&(C.onclick=()=>{g(),H()}),i||u.addEventListener("click",q=>{q.target===u&&(g(),H())}),M.onclick=async()=>{if(j.style.display="none",s&&h){h=!1,k.style.display="none",M.textContent=`Update App In-Place (v${n})`,typeof c=="function"&&await c();return}if(!s){typeof l=="function"&&l(),i||H();return}M.disabled=!0,M.textContent="Downloading Update...",v.style.display="block",A.textContent="Starting secure download...";try{const q=await(l==null?void 0:l());if(q&&q.needsPermission){h=!0,k.style.display="flex",v.style.display="none",M.disabled=!1,M.textContent="Allow App Updates Setting";return}A.textContent="Installer ready. Confirm Update on Android prompt.",P.textContent="100%",N.style.width="100%",M.disabled=!1,M.textContent=`Install Update v${n}`,i||setTimeout(()=>H(),900)}catch(q){M.disabled=!1,M.textContent=`Retry Update (v${n})`,j.textContent=(q==null?void 0:q.message)||"Unable to download update. Please check your connection and try again.",j.style.display="block"}}}function _a({title:e,subtitle:t="",bodyHtml:n="",wide:r=!1,onReady:a}){const i=document.createElement("div");i.className="sheetOverlay show",i.innerHTML=`
    <div class="sheetCard${r?" is-wide":""}" role="dialog" aria-modal="true">
      <div class="sheetHandle"></div>
      <div class="sheetHeader">
        <div>
          <h3>${f(e)}</h3>
          ${t?`<p class="sheetSub">${f(t)}</p>`:""}
        </div>
        <button type="button" class="iconCloseBtn" data-close-sheet aria-label="Close"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
      <div class="customSheetBody">${n}</div>
    </div>
  `,document.body.appendChild(i);const s=rt(i);return i.querySelector("[data-close-sheet]").onclick=s,i.addEventListener("click",o=>{o.target===i&&s()}),typeof a=="function"&&a(i,s),s}function an(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Bs(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Pa(e){let t,n,r;e.length!==2?(t=an,n=(o,l)=>an(e(o),l),r=(o,l)=>e(o)-l):(t=e===an||e===Bs?e:Ac,n=e,r=e);function a(o,l,c=0,d=o.length){if(c<d){if(t(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<0?c=u+1:d=u}while(c<d)}return c}function i(o,l,c=0,d=o.length){if(c<d){if(t(l,l)!==0)return d;do{const u=c+d>>>1;n(o[u],l)<=0?c=u+1:d=u}while(c<d)}return c}function s(o,l,c=0,d=o.length){const u=a(o,l,c,d-1);return u>c&&r(o[u-1],l)>-r(o[u],l)?u-1:u}return{left:a,center:s,right:i}}function Ac(){return 0}function Mc(e){return e===null?NaN:+e}const Ec=Pa(an),qr=Ec.right;Pa(Mc).center;class Hr extends Map{constructor(t,n=Tc){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:n}}),t!=null)for(const[r,a]of t)this.set(r,a)}get(t){return super.get($i(this,t))}has(t){return super.has($i(this,t))}set(t,n){return super.set(Rc(this,t),n)}delete(t){return super.delete(Cc(this,t))}}function $i({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):n}function Rc({_intern:e,_key:t},n){const r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function Cc({_intern:e,_key:t},n){const r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function Tc(e){return e!==null&&typeof e=="object"?e.valueOf():e}const Nc=Math.sqrt(50),Lc=Math.sqrt(10),Bc=Math.sqrt(2);function qn(e,t,n){const r=(t-e)/Math.max(0,n),a=Math.floor(Math.log10(r)),i=r/Math.pow(10,a),s=i>=Nc?10:i>=Lc?5:i>=Bc?2:1;let o,l,c;return a<0?(c=Math.pow(10,-a)/s,o=Math.round(e*c),l=Math.round(t*c),o/c<e&&++o,l/c>t&&--l,c=-c):(c=Math.pow(10,a)*s,o=Math.round(e/c),l=Math.round(t/c),o*c<e&&++o,l*c>t&&--l),l<o&&.5<=n&&n<2?qn(e,t,n*2):[o,l,c]}function Ds(e,t,n){if(t=+t,e=+e,n=+n,!(n>0))return[];if(e===t)return[e];const r=t<e,[a,i,s]=r?qn(t,e,n):qn(e,t,n);if(!(i>=a))return[];const o=i-a+1,l=new Array(o);if(r)if(s<0)for(let c=0;c<o;++c)l[c]=(i-c)/-s;else for(let c=0;c<o;++c)l[c]=(i-c)*s;else if(s<0)for(let c=0;c<o;++c)l[c]=(a+c)/-s;else for(let c=0;c<o;++c)l[c]=(a+c)*s;return l}function Hn(e,t,n){return t=+t,e=+e,n=+n,qn(e,t,n)[2]}function Is(e,t,n){t=+t,e=+e,n=+n;const r=t<e,a=r?Hn(t,e,n):Hn(e,t,n);return(r?-1:1)*(a<0?1/-a:a)}function Os(e,t,n){e=+e,t=+t,n=(a=arguments.length)<2?(t=e,e=0,1):a<3?1:+n;for(var r=-1,a=Math.max(0,Math.ceil((t-e)/n))|0,i=new Array(a);++r<a;)i[r]=e+r*n;return i}function Dc(e){return e}var Ic=4,ki=1e-6;function Oc(e){return"translate(0,"+e+")"}function Fc(e){return t=>+e(t)}function Uc(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function qc(){return!this.__axis}function Hc(e,t){var n=[],r=null,a=null,i=6,s=6,o=3,l=typeof window<"u"&&window.devicePixelRatio>1?0:.5,c=-1,d="x",u=Oc;function h(p){var y=r??(t.ticks?t.ticks.apply(t,n):t.domain()),$=a??(t.tickFormat?t.tickFormat.apply(t,n):Dc),g=Math.max(i,0)+o,w=t.range(),k=+w[0]+l,v=+w[w.length-1]+l,A=(t.bandwidth?Uc:Fc)(t.copy(),l),P=p.selection?p.selection():p,N=P.selectAll(".domain").data([null]),j=P.selectAll(".tick").data(y,t).order(),M=j.exit(),C=j.enter().append("g").attr("class","tick"),D=j.select("line"),H=j.select("text");N=N.merge(N.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),j=j.merge(C),D=D.merge(C.append("line").attr("stroke","currentColor").attr(d+"2",c*i)),H=H.merge(C.append("text").attr("fill","currentColor").attr(d,c*g).attr("dy","0.32em")),p!==P&&(N=N.transition(p),j=j.transition(p),D=D.transition(p),H=H.transition(p),M=M.transition(p).attr("opacity",ki).attr("transform",function(_){return isFinite(_=A(_))?u(_+l):this.getAttribute("transform")}),C.attr("opacity",ki).attr("transform",function(_){var q=this.parentNode.__axis;return u((q&&isFinite(q=q(_))?q:A(_))+l)})),M.remove(),N.attr("d",s?"M"+c*s+","+k+"H"+l+"V"+v+"H"+c*s:"M"+l+","+k+"V"+v),j.attr("opacity",1).attr("transform",function(_){return u(A(_)+l)}),D.attr(d+"2",c*i),H.attr(d,c*g).text($),P.filter(qc).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor","end"),P.each(function(){this.__axis=A})}return h.scale=function(p){return arguments.length?(t=p,h):t},h.ticks=function(){return n=Array.from(arguments),h},h.tickArguments=function(p){return arguments.length?(n=p==null?[]:Array.from(p),h):n.slice()},h.tickValues=function(p){return arguments.length?(r=p==null?null:Array.from(p),h):r&&r.slice()},h.tickFormat=function(p){return arguments.length?(a=p,h):a},h.tickSize=function(p){return arguments.length?(i=s=+p,h):i},h.tickSizeInner=function(p){return arguments.length?(i=+p,h):i},h.tickSizeOuter=function(p){return arguments.length?(s=+p,h):s},h.tickPadding=function(p){return arguments.length?(o=+p,h):o},h.offset=function(p){return arguments.length?(l=+p,h):l},h}function Fs(e){return Hc(Ic,e)}var Wc={value:()=>{}};function Aa(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+"")||r in n||/[\s.]/.test(r))throw new Error("illegal type: "+r);n[r]=[]}return new In(n)}function In(e){this._=e}function Vc(e,t){return e.trim().split(/^|\s+/).map(function(n){var r="",a=n.indexOf(".");if(a>=0&&(r=n.slice(a+1),n=n.slice(0,a)),n&&!t.hasOwnProperty(n))throw new Error("unknown type: "+n);return{type:n,name:r}})}In.prototype=Aa.prototype={constructor:In,on:function(e,t){var n=this._,r=Vc(e+"",n),a,i=-1,s=r.length;if(arguments.length<2){for(;++i<s;)if((a=(e=r[i]).type)&&(a=jc(n[a],e.name)))return a;return}if(t!=null&&typeof t!="function")throw new Error("invalid callback: "+t);for(;++i<s;)if(a=(e=r[i]).type)n[a]=xi(n[a],e.name,t);else if(t==null)for(a in n)n[a]=xi(n[a],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new In(e)},call:function(e,t){if((a=arguments.length-2)>0)for(var n=new Array(a),r=0,a,i;r<a;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(i=this._[e],r=0,a=i.length;r<a;++r)i[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw new Error("unknown type: "+e);for(var r=this._[e],a=0,i=r.length;a<i;++a)r[a].value.apply(t,n)}};function jc(e,t){for(var n=0,r=e.length,a;n<r;++n)if((a=e[n]).name===t)return a.value}function xi(e,t,n){for(var r=0,a=e.length;r<a;++r)if(e[r].name===t){e[r]=Wc,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var Wr="http://www.w3.org/1999/xhtml",Vr={svg:"http://www.w3.org/2000/svg",xhtml:Wr,xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};function xn(e){var t=e+="",n=t.indexOf(":");return n>=0&&(t=e.slice(0,n))!=="xmlns"&&(e=e.slice(n+1)),Vr.hasOwnProperty(t)?{space:Vr[t],local:e}:e}function Gc(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===Wr&&t.documentElement.namespaceURI===Wr?t.createElement(e):t.createElementNS(n,e)}}function zc(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function Ma(e){var t=xn(e);return(t.local?zc:Gc)(t)}function Kc(){}function lr(e){return e==null?Kc:function(){return this.querySelector(e)}}function Yc(e){typeof e!="function"&&(e=lr(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=new Array(s),l,c,d=0;d<s;++d)(l=i[d])&&(c=e.call(l,l.__data__,d,i))&&("__data__"in l&&(c.__data__=l.__data__),o[d]=c);return new Le(r,this._parents)}function Xc(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function Jc(){return[]}function Ea(e){return e==null?Jc:function(){return this.querySelectorAll(e)}}function Qc(e){return function(){return Xc(e.apply(this,arguments))}}function Zc(e){typeof e=="function"?e=Qc(e):e=Ea(e);for(var t=this._groups,n=t.length,r=[],a=[],i=0;i<n;++i)for(var s=t[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&(r.push(e.call(l,l.__data__,c,s)),a.push(l));return new Le(r,a)}function Ra(e){return function(){return this.matches(e)}}function Us(e){return function(t){return t.matches(e)}}var ed=Array.prototype.find;function td(e){return function(){return ed.call(this.children,e)}}function nd(){return this.firstElementChild}function rd(e){return this.select(e==null?nd:td(typeof e=="function"?e:Us(e)))}var ad=Array.prototype.filter;function id(){return Array.from(this.children)}function sd(e){return function(){return ad.call(this.children,e)}}function od(e){return this.selectAll(e==null?id:sd(typeof e=="function"?e:Us(e)))}function ld(e){typeof e!="function"&&(e=Ra(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new Le(r,this._parents)}function qs(e){return new Array(e.length)}function cd(){return new Le(this._enter||this._groups.map(qs),this._parents)}function Wn(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Wn.prototype={constructor:Wn,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function dd(e){return function(){return e}}function ud(e,t,n,r,a,i){for(var s=0,o,l=t.length,c=i.length;s<c;++s)(o=t[s])?(o.__data__=i[s],r[s]=o):n[s]=new Wn(e,i[s]);for(;s<l;++s)(o=t[s])&&(a[s]=o)}function pd(e,t,n,r,a,i,s){var o,l,c=new Map,d=t.length,u=i.length,h=new Array(d),p;for(o=0;o<d;++o)(l=t[o])&&(h[o]=p=s.call(l,l.__data__,o,t)+"",c.has(p)?a[o]=l:c.set(p,l));for(o=0;o<u;++o)p=s.call(e,i[o],o,i)+"",(l=c.get(p))?(r[o]=l,l.__data__=i[o],c.delete(p)):n[o]=new Wn(e,i[o]);for(o=0;o<d;++o)(l=t[o])&&c.get(h[o])===l&&(a[o]=l)}function hd(e){return e.__data__}function fd(e,t){if(!arguments.length)return Array.from(this,hd);var n=t?pd:ud,r=this._parents,a=this._groups;typeof e!="function"&&(e=dd(e));for(var i=a.length,s=new Array(i),o=new Array(i),l=new Array(i),c=0;c<i;++c){var d=r[c],u=a[c],h=u.length,p=md(e.call(d,d&&d.__data__,c,r)),y=p.length,$=o[c]=new Array(y),g=s[c]=new Array(y),w=l[c]=new Array(h);n(d,u,$,g,w,p,t);for(var k=0,v=0,A,P;k<y;++k)if(A=$[k]){for(k>=v&&(v=k+1);!(P=g[v])&&++v<y;);A._next=P||null}}return s=new Le(s,r),s._enter=o,s._exit=l,s}function md(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function bd(){return new Le(this._exit||this._groups.map(qs),this._parents)}function yd(e,t,n){var r=this.enter(),a=this,i=this.exit();return typeof e=="function"?(r=e(r),r&&(r=r.selection())):r=r.append(e+""),t!=null&&(a=t(a),a&&(a=a.selection())),n==null?i.remove():n(i),r&&a?r.merge(a).order():a}function gd(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,a=n.length,i=r.length,s=Math.min(a,i),o=new Array(a),l=0;l<s;++l)for(var c=n[l],d=r[l],u=c.length,h=o[l]=new Array(u),p,y=0;y<u;++y)(p=c[y]||d[y])&&(h[y]=p);for(;l<a;++l)o[l]=n[l];return new Le(o,this._parents)}function vd(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],a=r.length-1,i=r[a],s;--a>=0;)(s=r[a])&&(i&&s.compareDocumentPosition(i)^4&&i.parentNode.insertBefore(s,i),i=s);return this}function wd(e){e||(e=Sd);function t(u,h){return u&&h?e(u.__data__,h.__data__):!u-!h}for(var n=this._groups,r=n.length,a=new Array(r),i=0;i<r;++i){for(var s=n[i],o=s.length,l=a[i]=new Array(o),c,d=0;d<o;++d)(c=s[d])&&(l[d]=c);l.sort(t)}return new Le(a,this._parents).order()}function Sd(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function $d(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function kd(){return Array.from(this)}function xd(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length;a<i;++a){var s=r[a];if(s)return s}return null}function _d(){let e=0;for(const t of this)++e;return e}function Pd(){return!this.node()}function Ad(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var a=t[n],i=0,s=a.length,o;i<s;++i)(o=a[i])&&e.call(o,o.__data__,i,a);return this}function Md(e){return function(){this.removeAttribute(e)}}function Ed(e){return function(){this.removeAttributeNS(e.space,e.local)}}function Rd(e,t){return function(){this.setAttribute(e,t)}}function Cd(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function Td(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function Nd(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function Ld(e,t){var n=xn(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?Ed:Md:typeof t=="function"?n.local?Nd:Td:n.local?Cd:Rd)(n,t))}function Ca(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function Bd(e){return function(){this.style.removeProperty(e)}}function Dd(e,t,n){return function(){this.style.setProperty(e,t,n)}}function Id(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function Od(e,t,n){return arguments.length>1?this.each((t==null?Bd:typeof t=="function"?Id:Dd)(e,t,n??"")):$t(this.node(),e)}function $t(e,t){return e.style.getPropertyValue(t)||Ca(e).getComputedStyle(e,null).getPropertyValue(t)}function Fd(e){return function(){delete this[e]}}function Ud(e,t){return function(){this[e]=t}}function qd(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function Hd(e,t){return arguments.length>1?this.each((t==null?Fd:typeof t=="function"?qd:Ud)(e,t)):this.node()[e]}function Hs(e){return e.trim().split(/^|\s+/)}function Ta(e){return e.classList||new Ws(e)}function Ws(e){this._node=e,this._names=Hs(e.getAttribute("class")||"")}Ws.prototype={add:function(e){var t=this._names.indexOf(e);t<0&&(this._names.push(e),this._node.setAttribute("class",this._names.join(" ")))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute("class",this._names.join(" ")))},contains:function(e){return this._names.indexOf(e)>=0}};function Vs(e,t){for(var n=Ta(e),r=-1,a=t.length;++r<a;)n.add(t[r])}function js(e,t){for(var n=Ta(e),r=-1,a=t.length;++r<a;)n.remove(t[r])}function Wd(e){return function(){Vs(this,e)}}function Vd(e){return function(){js(this,e)}}function jd(e,t){return function(){(t.apply(this,arguments)?Vs:js)(this,e)}}function Gd(e,t){var n=Hs(e+"");if(arguments.length<2){for(var r=Ta(this.node()),a=-1,i=n.length;++a<i;)if(!r.contains(n[a]))return!1;return!0}return this.each((typeof t=="function"?jd:t?Wd:Vd)(n,t))}function zd(){this.textContent=""}function Kd(e){return function(){this.textContent=e}}function Yd(e){return function(){var t=e.apply(this,arguments);this.textContent=t??""}}function Xd(e){return arguments.length?this.each(e==null?zd:(typeof e=="function"?Yd:Kd)(e)):this.node().textContent}function Jd(){this.innerHTML=""}function Qd(e){return function(){this.innerHTML=e}}function Zd(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??""}}function eu(e){return arguments.length?this.each(e==null?Jd:(typeof e=="function"?Zd:Qd)(e)):this.node().innerHTML}function tu(){this.nextSibling&&this.parentNode.appendChild(this)}function nu(){return this.each(tu)}function ru(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function au(){return this.each(ru)}function iu(e){var t=typeof e=="function"?e:Ma(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function su(){return null}function ou(e,t){var n=typeof e=="function"?e:Ma(e),r=t==null?su:typeof t=="function"?t:lr(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function lu(){var e=this.parentNode;e&&e.removeChild(this)}function cu(){return this.each(lu)}function du(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function uu(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function pu(e){return this.select(e?uu:du)}function hu(e){return arguments.length?this.property("__data__",e):this.node().__data__}function fu(e){return function(t){e.call(this,t,this.__data__)}}function mu(e){return e.trim().split(/^|\s+/).map(function(t){var n="",r=t.indexOf(".");return r>=0&&(n=t.slice(r+1),t=t.slice(0,r)),{type:t,name:n}})}function bu(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,a=t.length,i;n<a;++n)i=t[n],(!e.type||i.type===e.type)&&i.name===e.name?this.removeEventListener(i.type,i.listener,i.options):t[++r]=i;++r?t.length=r:delete this.__on}}}function yu(e,t,n){return function(){var r=this.__on,a,i=fu(t);if(r){for(var s=0,o=r.length;s<o;++s)if((a=r[s]).type===e.type&&a.name===e.name){this.removeEventListener(a.type,a.listener,a.options),this.addEventListener(a.type,a.listener=i,a.options=n),a.value=t;return}}this.addEventListener(e.type,i,n),a={type:e.type,name:e.name,value:t,listener:i,options:n},r?r.push(a):this.__on=[a]}}function gu(e,t,n){var r=mu(e+""),a,i=r.length,s;if(arguments.length<2){var o=this.node().__on;if(o){for(var l=0,c=o.length,d;l<c;++l)for(a=0,d=o[l];a<i;++a)if((s=r[a]).type===d.type&&s.name===d.name)return d.value}return}for(o=t?yu:bu,a=0;a<i;++a)this.each(o(r[a],t,n));return this}function Gs(e,t,n){var r=Ca(e),a=r.CustomEvent;typeof a=="function"?a=new a(t,n):(a=r.document.createEvent("Event"),n?(a.initEvent(t,n.bubbles,n.cancelable),a.detail=n.detail):a.initEvent(t,!1,!1)),e.dispatchEvent(a)}function vu(e,t){return function(){return Gs(this,e,t)}}function wu(e,t){return function(){return Gs(this,e,t.apply(this,arguments))}}function Su(e,t){return this.each((typeof t=="function"?wu:vu)(e,t))}function*$u(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],a=0,i=r.length,s;a<i;++a)(s=r[a])&&(yield s)}var zs=[null];function Le(e,t){this._groups=e,this._parents=t}function jt(){return new Le([[document.documentElement]],zs)}function ku(){return this}Le.prototype=jt.prototype={constructor:Le,select:Yc,selectAll:Zc,selectChild:rd,selectChildren:od,filter:ld,data:fd,enter:cd,exit:bd,join:yd,merge:gd,selection:ku,order:vd,sort:wd,call:$d,nodes:kd,node:xd,size:_d,empty:Pd,each:Ad,attr:Ld,style:Od,property:Hd,classed:Gd,text:Xd,html:eu,raise:nu,lower:au,append:iu,insert:ou,remove:cu,clone:pu,datum:hu,on:gu,dispatch:Su,[Symbol.iterator]:$u};function Ks(e){return typeof e=="string"?new Le([[document.querySelector(e)]],[document.documentElement]):new Le([[e]],zs)}var xu=0;function _i(){this._="@"+(++xu).toString(36)}_i.prototype={constructor:_i,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function Gt(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function _n(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function dt(){}var kt=.7,Ut=1/kt,Tt="\\s*([+-]?\\d+)\\s*",pn="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",je="\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",_u=/^#([0-9a-f]{3,8})$/,Pu=new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`),Au=new RegExp(`^rgb\\(${je},${je},${je}\\)$`),Mu=new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${pn}\\)$`),Eu=new RegExp(`^rgba\\(${je},${je},${je},${pn}\\)$`),Ru=new RegExp(`^hsl\\(${pn},${je},${je}\\)$`),Cu=new RegExp(`^hsla\\(${pn},${je},${je},${pn}\\)$`),Pi={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Gt(dt,lt,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:Ai,formatHex:Ai,formatHex8:Tu,formatHsl:Nu,formatRgb:Mi,toString:Mi});function Ai(){return this.rgb().formatHex()}function Tu(){return this.rgb().formatHex8()}function Nu(){return Ys(this).formatHsl()}function Mi(){return this.rgb().formatRgb()}function lt(e){var t,n;return e=(e+"").trim().toLowerCase(),(t=_u.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Ei(t):n===3?new $e(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Tn(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Tn(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Pu.exec(e))?new $e(t[1],t[2],t[3],1):(t=Au.exec(e))?new $e(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Mu.exec(e))?Tn(t[1],t[2],t[3],t[4]):(t=Eu.exec(e))?Tn(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Ru.exec(e))?Ti(t[1],t[2]/100,t[3]/100,1):(t=Cu.exec(e))?Ti(t[1],t[2]/100,t[3]/100,t[4]):Pi.hasOwnProperty(e)?Ei(Pi[e]):e==="transparent"?new $e(NaN,NaN,NaN,0):null}function Ei(e){return new $e(e>>16&255,e>>8&255,e&255,1)}function Tn(e,t,n,r){return r<=0&&(e=t=n=NaN),new $e(e,t,n,r)}function Na(e){return e instanceof dt||(e=lt(e)),e?(e=e.rgb(),new $e(e.r,e.g,e.b,e.opacity)):new $e}function Vn(e,t,n,r){return arguments.length===1?Na(e):new $e(e,t,n,r??1)}function $e(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Gt($e,Vn,_n(dt,{brighter(e){return e=e==null?Ut:Math.pow(Ut,e),new $e(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?kt:Math.pow(kt,e),new $e(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new $e(vt(this.r),vt(this.g),vt(this.b),jn(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ri,formatHex:Ri,formatHex8:Lu,formatRgb:Ci,toString:Ci}));function Ri(){return`#${yt(this.r)}${yt(this.g)}${yt(this.b)}`}function Lu(){return`#${yt(this.r)}${yt(this.g)}${yt(this.b)}${yt((isNaN(this.opacity)?1:this.opacity)*255)}`}function Ci(){const e=jn(this.opacity);return`${e===1?"rgb(":"rgba("}${vt(this.r)}, ${vt(this.g)}, ${vt(this.b)}${e===1?")":`, ${e})`}`}function jn(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function vt(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function yt(e){return e=vt(e),(e<16?"0":"")+e.toString(16)}function Ti(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Oe(e,t,n,r)}function Ys(e){if(e instanceof Oe)return new Oe(e.h,e.s,e.l,e.opacity);if(e instanceof dt||(e=lt(e)),!e)return new Oe;if(e instanceof Oe)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,a=Math.min(t,n,r),i=Math.max(t,n,r),s=NaN,o=i-a,l=(i+a)/2;return o?(t===i?s=(n-r)/o+(n<r)*6:n===i?s=(r-t)/o+2:s=(t-n)/o+4,o/=l<.5?i+a:2-i-a,s*=60):o=l>0&&l<1?0:s,new Oe(s,o,l,e.opacity)}function Xs(e,t,n,r){return arguments.length===1?Ys(e):new Oe(e,t,n,r??1)}function Oe(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Gt(Oe,Xs,_n(dt,{brighter(e){return e=e==null?Ut:Math.pow(Ut,e),new Oe(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?kt:Math.pow(kt,e),new Oe(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,a=2*n-r;return new $e(kr(e>=240?e-240:e+120,a,r),kr(e,a,r),kr(e<120?e+240:e-120,a,r),this.opacity)},clamp(){return new Oe(Ni(this.h),Nn(this.s),Nn(this.l),jn(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){const e=jn(this.opacity);return`${e===1?"hsl(":"hsla("}${Ni(this.h)}, ${Nn(this.s)*100}%, ${Nn(this.l)*100}%${e===1?")":`, ${e})`}`}}));function Ni(e){return e=(e||0)%360,e<0?e+360:e}function Nn(e){return Math.max(0,Math.min(1,e||0))}function kr(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}const Js=Math.PI/180,Qs=180/Math.PI,Gn=18,Zs=.96422,eo=1,to=.82521,no=4/29,Nt=6/29,ro=3*Nt*Nt,Bu=Nt*Nt*Nt;function ao(e){if(e instanceof Ge)return new Ge(e.l,e.a,e.b,e.opacity);if(e instanceof Je)return oo(e);e instanceof $e||(e=Na(e));var t=Ar(e.r),n=Ar(e.g),r=Ar(e.b),a=xr((.2225045*t+.7168786*n+.0606169*r)/eo),i,s;return t===n&&n===r?i=s=a:(i=xr((.4360747*t+.3850649*n+.1430804*r)/Zs),s=xr((.0139322*t+.0971045*n+.7141733*r)/to)),new Ge(116*a-16,500*(i-a),200*(a-s),e.opacity)}function io(e,t,n,r){return arguments.length===1?ao(e):new Ge(e,t,n,r??1)}function Ge(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}Gt(Ge,io,_n(dt,{brighter(e){return new Ge(this.l+Gn*(e??1),this.a,this.b,this.opacity)},darker(e){return new Ge(this.l-Gn*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=Zs*_r(t),e=eo*_r(e),n=to*_r(n),new $e(Pr(3.1338561*t-1.6168667*e-.4906146*n),Pr(-.9787684*t+1.9161415*e+.033454*n),Pr(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function xr(e){return e>Bu?Math.pow(e,1/3):e/ro+no}function _r(e){return e>Nt?e*e*e:ro*(e-no)}function Pr(e){return 255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}function Ar(e){return(e/=255)<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Du(e){if(e instanceof Je)return new Je(e.h,e.c,e.l,e.opacity);if(e instanceof Ge||(e=ao(e)),e.a===0&&e.b===0)return new Je(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*Qs;return new Je(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function so(e,t,n,r){return arguments.length===1?Du(e):new Je(e,t,n,r??1)}function Je(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function oo(e){if(isNaN(e.h))return new Ge(e.l,0,0,e.opacity);var t=e.h*Js;return new Ge(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}Gt(Je,so,_n(dt,{brighter(e){return new Je(this.h,this.c,this.l+Gn*(e??1),this.opacity)},darker(e){return new Je(this.h,this.c,this.l-Gn*(e??1),this.opacity)},rgb(){return oo(this).rgb()}}));var lo=-.14861,La=1.78277,Ba=-.29227,cr=-.90649,hn=1.97294,Li=hn*cr,Bi=hn*La,Di=La*Ba-cr*lo;function Iu(e){if(e instanceof wt)return new wt(e.h,e.s,e.l,e.opacity);e instanceof $e||(e=Na(e));var t=e.r/255,n=e.g/255,r=e.b/255,a=(Di*r+Li*t-Bi*n)/(Di+Li-Bi),i=r-a,s=(hn*(n-a)-Ba*i)/cr,o=Math.sqrt(s*s+i*i)/(hn*a*(1-a)),l=o?Math.atan2(s,i)*Qs-120:NaN;return new wt(l<0?l+360:l,o,a,e.opacity)}function zn(e,t,n,r){return arguments.length===1?Iu(e):new wt(e,t,n,r??1)}function wt(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Gt(wt,zn,_n(dt,{brighter(e){return e=e==null?Ut:Math.pow(Ut,e),new wt(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?kt:Math.pow(kt,e),new wt(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Js,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),a=Math.sin(e);return new $e(255*(t+n*(lo*r+La*a)),255*(t+n*(Ba*r+cr*a)),255*(t+n*(hn*r)),this.opacity)}}));var dr=e=>()=>e;function co(e,t){return function(n){return e+n*t}}function Ou(e,t,n){return e=Math.pow(e,n),t=Math.pow(t,n)-e,n=1/n,function(r){return Math.pow(e+r*t,n)}}function Fu(e,t){var n=t-e;return n?co(e,n>180||n<-180?n-360*Math.round(n/360):n):dr(isNaN(e)?t:e)}function Uu(e){return(e=+e)==1?Lt:function(t,n){return n-t?Ou(t,n,e):dr(isNaN(t)?n:t)}}function Lt(e,t){var n=t-e;return n?co(e,n):dr(isNaN(e)?t:e)}var fn=(function e(t){var n=Uu(t);function r(a,i){var s=n((a=Vn(a)).r,(i=Vn(i)).r),o=n(a.g,i.g),l=n(a.b,i.b),c=Lt(a.opacity,i.opacity);return function(d){return a.r=s(d),a.g=o(d),a.b=l(d),a.opacity=c(d),a+""}}return r.gamma=e,r})(1);function uo(e,t){t||(t=[]);var n=e?Math.min(t.length,e.length):0,r=t.slice(),a;return function(i){for(a=0;a<n;++a)r[a]=e[a]*(1-i)+t[a]*i;return r}}function qu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Hu(e,t){var n=t?t.length:0,r=e?Math.min(n,e.length):0,a=new Array(r),i=new Array(n),s;for(s=0;s<r;++s)a[s]=ur(e[s],t[s]);for(;s<n;++s)i[s]=t[s];return function(o){for(s=0;s<r;++s)i[s]=a[s](o);return i}}function po(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function Be(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function ho(e,t){var n={},r={},a;(e===null||typeof e!="object")&&(e={}),(t===null||typeof t!="object")&&(t={});for(a in t)a in e?n[a]=ur(e[a],t[a]):r[a]=t[a];return function(i){for(a in n)r[a]=n[a](i);return r}}var jr=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,Mr=new RegExp(jr.source,"g");function Wu(e){return function(){return e}}function Vu(e){return function(t){return e(t)+""}}function Da(e,t){var n=jr.lastIndex=Mr.lastIndex=0,r,a,i,s=-1,o=[],l=[];for(e=e+"",t=t+"";(r=jr.exec(e))&&(a=Mr.exec(t));)(i=a.index)>n&&(i=t.slice(n,i),o[s]?o[s]+=i:o[++s]=i),(r=r[0])===(a=a[0])?o[s]?o[s]+=a:o[++s]=a:(o[++s]=null,l.push({i:s,x:Be(r,a)})),n=Mr.lastIndex;return n<t.length&&(i=t.slice(n),o[s]?o[s]+=i:o[++s]=i),o.length<2?l[0]?Vu(l[0].x):Wu(t):(t=l.length,function(c){for(var d=0,u;d<t;++d)o[(u=l[d]).i]=u.x(c);return o.join("")})}function ur(e,t){var n=typeof t,r;return t==null||n==="boolean"?dr(t):(n==="number"?Be:n==="string"?(r=lt(t))?(t=r,fn):Da:t instanceof lt?fn:t instanceof Date?po:qu(t)?uo:Array.isArray(t)?Hu:typeof t.valueOf!="function"&&typeof t.toString!="function"||isNaN(t)?ho:Be)(e,t)}function fo(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var Ii=180/Math.PI,Gr={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function mo(e,t,n,r,a,i){var s,o,l;return(s=Math.sqrt(e*e+t*t))&&(e/=s,t/=s),(l=e*n+t*r)&&(n-=e*l,r-=t*l),(o=Math.sqrt(n*n+r*r))&&(n/=o,r/=o,l/=o),e*r<t*n&&(e=-e,t=-t,l=-l,s=-s),{translateX:a,translateY:i,rotate:Math.atan2(t,e)*Ii,skewX:Math.atan(l)*Ii,scaleX:s,scaleY:o}}var Ln;function ju(e){const t=new(typeof DOMMatrix=="function"?DOMMatrix:WebKitCSSMatrix)(e+"");return t.isIdentity?Gr:mo(t.a,t.b,t.c,t.d,t.e,t.f)}function Gu(e){return e==null||(Ln||(Ln=document.createElementNS("http://www.w3.org/2000/svg","g")),Ln.setAttribute("transform",e),!(e=Ln.transform.baseVal.consolidate()))?Gr:(e=e.matrix,mo(e.a,e.b,e.c,e.d,e.e,e.f))}function bo(e,t,n,r){function a(c){return c.length?c.pop()+" ":""}function i(c,d,u,h,p,y){if(c!==u||d!==h){var $=p.push("translate(",null,t,null,n);y.push({i:$-4,x:Be(c,u)},{i:$-2,x:Be(d,h)})}else(u||h)&&p.push("translate("+u+t+h+n)}function s(c,d,u,h){c!==d?(c-d>180?d+=360:d-c>180&&(c+=360),h.push({i:u.push(a(u)+"rotate(",null,r)-2,x:Be(c,d)})):d&&u.push(a(u)+"rotate("+d+r)}function o(c,d,u,h){c!==d?h.push({i:u.push(a(u)+"skewX(",null,r)-2,x:Be(c,d)}):d&&u.push(a(u)+"skewX("+d+r)}function l(c,d,u,h,p,y){if(c!==u||d!==h){var $=p.push(a(p)+"scale(",null,",",null,")");y.push({i:$-4,x:Be(c,u)},{i:$-2,x:Be(d,h)})}else(u!==1||h!==1)&&p.push(a(p)+"scale("+u+","+h+")")}return function(c,d){var u=[],h=[];return c=e(c),d=e(d),i(c.translateX,c.translateY,d.translateX,d.translateY,u,h),s(c.rotate,d.rotate,u,h),o(c.skewX,d.skewX,u,h),l(c.scaleX,c.scaleY,d.scaleX,d.scaleY,u,h),c=d=null,function(p){for(var y=-1,$=h.length,g;++y<$;)u[(g=h[y]).i]=g.x(p);return u.join("")}}}var yo=bo(ju,"px, ","px)","deg)"),go=bo(Gu,", ",")",")"),zu=1e-12;function Oi(e){return((e=Math.exp(e))+1/e)/2}function Ku(e){return((e=Math.exp(e))-1/e)/2}function Yu(e){return((e=Math.exp(2*e))-1)/(e+1)}(function e(t,n,r){function a(i,s){var o=i[0],l=i[1],c=i[2],d=s[0],u=s[1],h=s[2],p=d-o,y=u-l,$=p*p+y*y,g,w;if($<zu)w=Math.log(h/c)/t,g=function(j){return[o+j*p,l+j*y,c*Math.exp(t*j*w)]};else{var k=Math.sqrt($),v=(h*h-c*c+r*$)/(2*c*n*k),A=(h*h-c*c-r*$)/(2*h*n*k),P=Math.log(Math.sqrt(v*v+1)-v),N=Math.log(Math.sqrt(A*A+1)-A);w=(N-P)/t,g=function(j){var M=j*w,C=Oi(P),D=c/(n*k)*(C*Yu(t*M+P)-Ku(P));return[o+D*p,l+D*y,c*C/Oi(t*M+P)]}}return g.duration=Math.abs(w)*1e3*t/Math.SQRT2,g}return a.rho=function(i){var s=Math.max(.001,+i),o=s*s,l=o*o;return e(s,o,l)},a})(Math.SQRT2,2,4);function vo(e){return(function t(n){n=+n;function r(a,i){var s=e((a=zn(a)).h,(i=zn(i)).h),o=Lt(a.s,i.s),l=Lt(a.l,i.l),c=Lt(a.opacity,i.opacity);return function(d){return a.h=s(d),a.s=o(d),a.l=l(Math.pow(d,n)),a.opacity=c(d),a+""}}return r.gamma=t,r})(1)}vo(Fu);vo(Lt);var qt=0,Qt=0,Xt=0,wo=1e3,Kn,Zt,Yn=0,xt=0,pr=0,mn=typeof performance=="object"&&performance.now?performance:Date,So=typeof window=="object"&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function hr(){return xt||(So(Xu),xt=mn.now()+pr)}function Xu(){xt=0}function Xn(){this._call=this._time=this._next=null}Xn.prototype=Ia.prototype={constructor:Xn,restart:function(e,t,n){if(typeof e!="function")throw new TypeError("callback is not a function");n=(n==null?hr():+n)+(t==null?0:+t),!this._next&&Zt!==this&&(Zt?Zt._next=this:Kn=this,Zt=this),this._call=e,this._time=n,zr()},stop:function(){this._call&&(this._call=null,this._time=1/0,zr())}};function Ia(e,t,n){var r=new Xn;return r.restart(e,t,n),r}function $o(){hr(),++qt;for(var e=Kn,t;e;)(t=xt-e._time)>=0&&e._call.call(void 0,t),e=e._next;--qt}function Fi(){xt=(Yn=mn.now())+pr,qt=Qt=0;try{$o()}finally{qt=0,Qu(),xt=0}}function Ju(){var e=mn.now(),t=e-Yn;t>wo&&(pr-=t,Yn=e)}function Qu(){for(var e,t=Kn,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:Kn=n);Zt=e,zr(r)}function zr(e){if(!qt){Qt&&(Qt=clearTimeout(Qt));var t=e-xt;t>24?(e<1/0&&(Qt=setTimeout(Fi,Math.ceil(e-mn.now()-pr)+1)),Xt&&(Xt=clearInterval(Xt))):(Xt||(Yn=mn.now(),Xt=setInterval(Ju,wo)),qt=1,So(Fi))}}function Kr(e,t,n){var r=new Xn;return t=t==null?0:+t,r.restart(a=>{r.stop(),e(a+t)},t,n),r}function Yr(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var Oa=3;(function e(t){t=+t;function n(r){return Math.pow(r,t)}return n.exponent=e,n})(Oa);(function e(t){t=+t;function n(r){return 1-Math.pow(1-r,t)}return n.exponent=e,n})(Oa);(function e(t){t=+t;function n(r){return((r*=2)<=1?Math.pow(r,t):2-Math.pow(2-r,t))/2}return n.exponent=e,n})(Oa);function Jn(e){return(Math.pow(2,-10*e)-.0009765625)*1.0009775171065494}var Fa=1.70158;(function e(t){t=+t;function n(r){return(r=+r)*r*(t*(r-1)+r)}return n.overshoot=e,n})(Fa);(function e(t){t=+t;function n(r){return--r*r*((r+1)*t+r)+1}return n.overshoot=e,n})(Fa);(function e(t){t=+t;function n(r){return((r*=2)<1?r*r*((t+1)*r-t):(r-=2)*r*((t+1)*r+t)+2)/2}return n.overshoot=e,n})(Fa);var Ht=2*Math.PI,Ua=1,qa=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ht);function a(i){return t*Jn(- --i)*Math.sin((r-i)/n)}return a.amplitude=function(i){return e(i,n*Ht)},a.period=function(i){return e(t,i)},a})(Ua,qa);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ht);function a(i){return 1-t*Jn(i=+i)*Math.sin((i+r)/n)}return a.amplitude=function(i){return e(i,n*Ht)},a.period=function(i){return e(t,i)},a})(Ua,qa);(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=Ht);function a(i){return((i=i*2-1)<0?t*Jn(-i)*Math.sin((r-i)/n):2-t*Jn(i)*Math.sin((r+i)/n))/2}return a.amplitude=function(i){return e(i,n*Ht)},a.period=function(i){return e(t,i)},a})(Ua,qa);var Zu=Aa("start","end","cancel","interrupt"),ep=[],ko=0,Ui=1,Xr=2,On=3,qi=4,Jr=5,Fn=6;function fr(e,t,n,r,a,i){var s=e.__transition;if(!s)e.__transition={};else if(n in s)return;tp(e,n,{name:t,index:r,group:a,on:Zu,tween:ep,time:i.time,delay:i.delay,duration:i.duration,ease:i.ease,timer:null,state:ko})}function Ha(e,t){var n=He(e,t);if(n.state>ko)throw new Error("too late; already scheduled");return n}function ze(e,t){var n=He(e,t);if(n.state>On)throw new Error("too late; already running");return n}function He(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw new Error("transition not found");return n}function tp(e,t,n){var r=e.__transition,a;r[t]=n,n.timer=Ia(i,0,n.time);function i(c){n.state=Ui,n.timer.restart(s,n.delay,n.time),n.delay<=c&&s(c-n.delay)}function s(c){var d,u,h,p;if(n.state!==Ui)return l();for(d in r)if(p=r[d],p.name===n.name){if(p.state===On)return Kr(s);p.state===qi?(p.state=Fn,p.timer.stop(),p.on.call("interrupt",e,e.__data__,p.index,p.group),delete r[d]):+d<t&&(p.state=Fn,p.timer.stop(),p.on.call("cancel",e,e.__data__,p.index,p.group),delete r[d])}if(Kr(function(){n.state===On&&(n.state=qi,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=Xr,n.on.call("start",e,e.__data__,n.index,n.group),n.state===Xr){for(n.state=On,a=new Array(h=n.tween.length),d=0,u=-1;d<h;++d)(p=n.tween[d].value.call(e,e.__data__,n.index,n.group))&&(a[++u]=p);a.length=u+1}}function o(c){for(var d=c<n.duration?n.ease.call(null,c/n.duration):(n.timer.restart(l),n.state=Jr,1),u=-1,h=a.length;++u<h;)a[u].call(e,d);n.state===Jr&&(n.on.call("end",e,e.__data__,n.index,n.group),l())}function l(){n.state=Fn,n.timer.stop(),delete r[t];for(var c in r)return;delete e.__transition}}function xo(e,t){var n=e.__transition,r,a,i=!0,s;if(n){t=t==null?null:t+"";for(s in n){if((r=n[s]).name!==t){i=!1;continue}a=r.state>Xr&&r.state<Jr,r.state=Fn,r.timer.stop(),r.on.call(a?"interrupt":"cancel",e,e.__data__,r.index,r.group),delete n[s]}i&&delete e.__transition}}function np(e){return this.each(function(){xo(this,e)})}function rp(e,t){var n,r;return function(){var a=ze(this,e),i=a.tween;if(i!==n){r=n=i;for(var s=0,o=r.length;s<o;++s)if(r[s].name===t){r=r.slice(),r.splice(s,1);break}}a.tween=r}}function ap(e,t,n){var r,a;if(typeof n!="function")throw new Error;return function(){var i=ze(this,e),s=i.tween;if(s!==r){a=(r=s).slice();for(var o={name:t,value:n},l=0,c=a.length;l<c;++l)if(a[l].name===t){a[l]=o;break}l===c&&a.push(o)}i.tween=a}}function ip(e,t){var n=this._id;if(e+="",arguments.length<2){for(var r=He(this.node(),n).tween,a=0,i=r.length,s;a<i;++a)if((s=r[a]).name===e)return s.value;return null}return this.each((t==null?rp:ap)(n,e,t))}function Wa(e,t,n){var r=e._id;return e.each(function(){var a=ze(this,r);(a.value||(a.value={}))[t]=n.apply(this,arguments)}),function(a){return He(a,r).value[t]}}function _o(e,t){var n;return(typeof t=="number"?Be:t instanceof lt?fn:(n=lt(t))?(t=n,fn):Da)(e,t)}function sp(e){return function(){this.removeAttribute(e)}}function op(e){return function(){this.removeAttributeNS(e.space,e.local)}}function lp(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttribute(e);return s===a?null:s===r?i:i=t(r=s,n)}}function cp(e,t,n){var r,a=n+"",i;return function(){var s=this.getAttributeNS(e.space,e.local);return s===a?null:s===r?i:i=t(r=s,n)}}function dp(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttribute(e):(s=this.getAttribute(e),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function up(e,t,n){var r,a,i;return function(){var s,o=n(this),l;return o==null?void this.removeAttributeNS(e.space,e.local):(s=this.getAttributeNS(e.space,e.local),l=o+"",s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o)))}}function pp(e,t){var n=xn(e),r=n==="transform"?go:_o;return this.attrTween(e,typeof t=="function"?(n.local?up:dp)(n,r,Wa(this,"attr."+e,t)):t==null?(n.local?op:sp)(n):(n.local?cp:lp)(n,r,t))}function hp(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function fp(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function mp(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&fp(e,i)),n}return a._value=t,a}function bp(e,t){var n,r;function a(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&hp(e,i)),n}return a._value=t,a}function yp(e,t){var n="attr."+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!="function")throw new Error;var r=xn(e);return this.tween(n,(r.local?mp:bp)(r,t))}function gp(e,t){return function(){Ha(this,e).delay=+t.apply(this,arguments)}}function vp(e,t){return t=+t,function(){Ha(this,e).delay=t}}function wp(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?gp:vp)(t,e)):He(this.node(),t).delay}function Sp(e,t){return function(){ze(this,e).duration=+t.apply(this,arguments)}}function $p(e,t){return t=+t,function(){ze(this,e).duration=t}}function kp(e){var t=this._id;return arguments.length?this.each((typeof e=="function"?Sp:$p)(t,e)):He(this.node(),t).duration}function xp(e,t){if(typeof t!="function")throw new Error;return function(){ze(this,e).ease=t}}function _p(e){var t=this._id;return arguments.length?this.each(xp(t,e)):He(this.node(),t).ease}function Pp(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!="function")throw new Error;ze(this,e).ease=n}}function Ap(e){if(typeof e!="function")throw new Error;return this.each(Pp(this._id,e))}function Mp(e){typeof e!="function"&&(e=Ra(e));for(var t=this._groups,n=t.length,r=new Array(n),a=0;a<n;++a)for(var i=t[a],s=i.length,o=r[a]=[],l,c=0;c<s;++c)(l=i[c])&&e.call(l,l.__data__,c,i)&&o.push(l);return new Ze(r,this._parents,this._name,this._id)}function Ep(e){if(e._id!==this._id)throw new Error;for(var t=this._groups,n=e._groups,r=t.length,a=n.length,i=Math.min(r,a),s=new Array(r),o=0;o<i;++o)for(var l=t[o],c=n[o],d=l.length,u=s[o]=new Array(d),h,p=0;p<d;++p)(h=l[p]||c[p])&&(u[p]=h);for(;o<r;++o)s[o]=t[o];return new Ze(s,this._parents,this._name,this._id)}function Rp(e){return(e+"").trim().split(/^|\s+/).every(function(t){var n=t.indexOf(".");return n>=0&&(t=t.slice(0,n)),!t||t==="start"})}function Cp(e,t,n){var r,a,i=Rp(t)?Ha:ze;return function(){var s=i(this,e),o=s.on;o!==r&&(a=(r=o).copy()).on(t,n),s.on=a}}function Tp(e,t){var n=this._id;return arguments.length<2?He(this.node(),n).on.on(e):this.each(Cp(n,e,t))}function Np(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Lp(){return this.on("end.remove",Np(this._id))}function Bp(e){var t=this._name,n=this._id;typeof e!="function"&&(e=lr(e));for(var r=this._groups,a=r.length,i=new Array(a),s=0;s<a;++s)for(var o=r[s],l=o.length,c=i[s]=new Array(l),d,u,h=0;h<l;++h)(d=o[h])&&(u=e.call(d,d.__data__,h,o))&&("__data__"in d&&(u.__data__=d.__data__),c[h]=u,fr(c[h],t,n,h,c,He(d,n)));return new Ze(i,this._parents,t,n)}function Dp(e){var t=this._name,n=this._id;typeof e!="function"&&(e=Ea(e));for(var r=this._groups,a=r.length,i=[],s=[],o=0;o<a;++o)for(var l=r[o],c=l.length,d,u=0;u<c;++u)if(d=l[u]){for(var h=e.call(d,d.__data__,u,l),p,y=He(d,n),$=0,g=h.length;$<g;++$)(p=h[$])&&fr(p,t,n,$,h,y);i.push(h),s.push(d)}return new Ze(i,s,t,n)}var Ip=jt.prototype.constructor;function Op(){return new Ip(this._groups,this._parents)}function Fp(e,t){var n,r,a;return function(){var i=$t(this,e),s=(this.style.removeProperty(e),$t(this,e));return i===s?null:i===n&&s===r?a:a=t(n=i,r=s)}}function Po(e){return function(){this.style.removeProperty(e)}}function Up(e,t,n){var r,a=n+"",i;return function(){var s=$t(this,e);return s===a?null:s===r?i:i=t(r=s,n)}}function qp(e,t,n){var r,a,i;return function(){var s=$t(this,e),o=n(this),l=o+"";return o==null&&(l=o=(this.style.removeProperty(e),$t(this,e))),s===l?null:s===r&&l===a?i:(a=l,i=t(r=s,o))}}function Hp(e,t){var n,r,a,i="style."+t,s="end."+i,o;return function(){var l=ze(this,e),c=l.on,d=l.value[i]==null?o||(o=Po(t)):void 0;(c!==n||a!==d)&&(r=(n=c).copy()).on(s,a=d),l.on=r}}function Wp(e,t,n){var r=(e+="")=="transform"?yo:_o;return t==null?this.styleTween(e,Fp(e,r)).on("end.style."+e,Po(e)):typeof t=="function"?this.styleTween(e,qp(e,r,Wa(this,"style."+e,t))).each(Hp(this._id,e)):this.styleTween(e,Up(e,r,t),n).on("end.style."+e,null)}function Vp(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function jp(e,t,n){var r,a;function i(){var s=t.apply(this,arguments);return s!==a&&(r=(a=s)&&Vp(e,s,n)),r}return i._value=t,i}function Gp(e,t,n){var r="style."+(e+="");if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!="function")throw new Error;return this.tween(r,jp(e,t,n??""))}function zp(e){return function(){this.textContent=e}}function Kp(e){return function(){var t=e(this);this.textContent=t??""}}function Yp(e){return this.tween("text",typeof e=="function"?Kp(Wa(this,"text",e)):zp(e==null?"":e+""))}function Xp(e){return function(t){this.textContent=e.call(this,t)}}function Jp(e){var t,n;function r(){var a=e.apply(this,arguments);return a!==n&&(t=(n=a)&&Xp(a)),t}return r._value=e,r}function Qp(e){var t="text";if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!="function")throw new Error;return this.tween(t,Jp(e))}function Zp(){for(var e=this._name,t=this._id,n=Ao(),r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)if(l=s[c]){var d=He(l,t);fr(l,e,n,c,s,{time:d.time+d.delay+d.duration,delay:0,duration:d.duration,ease:d.ease})}return new Ze(r,this._parents,e,n)}function eh(){var e,t,n=this,r=n._id,a=n.size();return new Promise(function(i,s){var o={value:s},l={value:function(){--a===0&&i()}};n.each(function(){var c=ze(this,r),d=c.on;d!==e&&(t=(e=d).copy(),t._.cancel.push(o),t._.interrupt.push(o),t._.end.push(l)),c.on=t}),a===0&&i()})}var th=0;function Ze(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Ao(){return++th}var Ke=jt.prototype;Ze.prototype={constructor:Ze,select:Bp,selectAll:Dp,selectChild:Ke.selectChild,selectChildren:Ke.selectChildren,filter:Mp,merge:Ep,selection:Op,transition:Zp,call:Ke.call,nodes:Ke.nodes,node:Ke.node,size:Ke.size,empty:Ke.empty,each:Ke.each,on:Tp,attr:pp,attrTween:yp,style:Wp,styleTween:Gp,text:Yp,textTween:Qp,remove:Lp,tween:ip,delay:wp,duration:kp,ease:_p,easeVarying:Ap,end:eh,[Symbol.iterator]:Ke[Symbol.iterator]};var nh={time:null,delay:0,duration:250,ease:Yr};function rh(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw new Error(`transition ${t} not found`);return n}function ah(e){var t,n;e instanceof Ze?(t=e._id,e=e._name):(t=Ao(),(n=nh).time=hr(),e=e==null?null:e+"");for(var r=this._groups,a=r.length,i=0;i<a;++i)for(var s=r[i],o=s.length,l,c=0;c<o;++c)(l=s[c])&&fr(l,e,t,c,s,n||rh(l,t));return new Ze(r,this._parents,e,t)}jt.prototype.interrupt=np;jt.prototype.transition=ah;const en=Math.PI,Qr=2*en,mt=1e-6,ih=Qr-mt;function Mo(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function sh(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return Mo;const n=10**t;return function(r){this._+=r[0];for(let a=1,i=r.length;a<i;++a)this._+=Math.round(arguments[a]*n)/n+r[a]}}function Eo(e,t,n,r){return e===n&&t===r}function oh(e){const t=Math.floor(e);if(!(t<=15))return Eo;const n=10**t,r=function(a){return Math.round(a*n)};return function(a,i,s,o){return r(a)===r(s)&&r(i)===r(o)}}class Ro{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?Mo:sh(t),this._equal=t==null?Eo:oh(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,r,a){this._append`Q${+t},${+n},${this._x1=+r},${this._y1=+a}`}bezierCurveTo(t,n,r,a,i,s){this._append`C${+t},${+n},${+r},${+a},${this._x1=+i},${this._y1=+s}`}arcTo(t,n,r,a,i){if(t=+t,n=+n,r=+r,a=+a,i=+i,i<0)throw new Error(`negative radius: ${i}`);let s=this._x1,o=this._y1,l=r-t,c=a-n,d=s-t,u=o-n,h=d*d+u*u;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(h>mt)if(!(Math.abs(u*l-c*d)>mt)||!i)this._append`L${this._x1=t},${this._y1=n}`;else{let p=r-s,y=a-o,$=l*l+c*c,g=p*p+y*y,w=Math.sqrt($),k=Math.sqrt(h),v=i*Math.tan((en-Math.acos(($+h-g)/(2*w*k)))/2),A=v/k,P=v/w;Math.abs(A-1)>mt&&this._append`L${t+A*d},${n+A*u}`,this._append`A${i},${i},0,0,${+(u*p>d*y)},${this._x1=t+P*l},${this._y1=n+P*c}`}}arc(t,n,r,a,i,s){if(t=+t,n=+n,r=+r,s=!!s,r<0)throw new Error(`negative radius: ${r}`);let o=r*Math.cos(a),l=r*Math.sin(a),c=t+o,d=n+l,u=1^s,h=s?a-i:i-a;if(this._x1===null?this._append`M${c},${d}`:(Math.abs(this._x1-c)>mt||Math.abs(this._y1-d)>mt)&&this._append`L${c},${d}`,!!r){if(h<0&&(h=h%Qr+Qr),h>ih)this._append`A${r},${r},0,1,${u},${t-o},${n-l}A${r},${r},0,1,${u},${this._x1=c},${this._y1=d}`;else if(h>mt){const p=t+r*Math.cos(i),y=n+r*Math.sin(i);if(h>=en&&this._equal(c,d,p,y)){h/=2;let $=a+h;this._append`A${r},${r},0,${+(h>=en)},${u},${t+r*Math.cos($)},${n+r*Math.sin($)}`}this._append`A${r},${r},0,${+(h>=en)},${u},${this._x1=p},${this._y1=y}`}}}rect(t,n,r,a){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${r=+r}v${+a}h${-r}Z`}toString(){return this._}}function lh(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString("en").replace(/,/g,""):e.toString(10)}function Qn(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf("e"),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function Wt(e){return e=Qn(Math.abs(e)),e?e[1]:NaN}function ch(e,t){return function(n,r){for(var a=n.length,i=[],s=0,o=e[0],l=0;a>0&&o>0&&(l+o+1>r&&(o=Math.max(1,r-l)),i.push(n.substring(a-=o,a+o)),!((l+=o+1)>r));)o=e[s=(s+1)%e.length];return i.reverse().join(t)}}function dh(e){return function(t){return t.replace(/[0-9]/g,function(n){return e[+n]})}}var uh=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function bn(e){if(!(t=uh.exec(e)))throw new Error("invalid format: "+e);var t;return new mr({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}bn.prototype=mr.prototype;function mr(e){this.fill=e.fill===void 0?" ":e.fill+"",this.align=e.align===void 0?">":e.align+"",this.sign=e.sign===void 0?"-":e.sign+"",this.symbol=e.symbol===void 0?"":e.symbol+"",this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?"":e.type+""}mr.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?"0":"")+(this.width===void 0?"":Math.max(1,this.width|0))+(this.comma?",":"")+(this.precision===void 0?"":"."+Math.max(0,this.precision|0))+(this.trim?"~":"")+this.type};function ph(e){e:for(var t=e.length,n=1,r=-1,a;n<t;++n)switch(e[n]){case".":r=a=n;break;case"0":r===0&&(r=n),a=n;break;default:if(!+e[n])break e;r>0&&(r=0);break}return r>0?e.slice(0,r)+e.slice(a+1):e}var Zn;function hh(e,t){var n=Qn(e,t);if(!n)return Zn=void 0,e.toPrecision(t);var r=n[0],a=n[1],i=a-(Zn=Math.max(-8,Math.min(8,Math.floor(a/3)))*3)+1,s=r.length;return i===s?r:i>s?r+new Array(i-s+1).join("0"):i>0?r.slice(0,i)+"."+r.slice(i):"0."+new Array(1-i).join("0")+Qn(e,Math.max(0,t+i-1))[0]}function Hi(e,t){var n=Qn(e,t);if(!n)return e+"";var r=n[0],a=n[1];return a<0?"0."+new Array(-a).join("0")+r:r.length>a+1?r.slice(0,a+1)+"."+r.slice(a+1):r+new Array(a-r.length+2).join("0")}var Wi={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+"",d:lh,e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>Hi(e*100,t),r:Hi,s:hh,X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function Vi(e){return e}var ji=Array.prototype.map,Gi=["y","z","a","f","p","n","µ","m","","k","M","G","T","P","E","Z","Y"];function Co(e){var t=e.grouping===void 0||e.thousands===void 0?Vi:ch(ji.call(e.grouping,Number),e.thousands+""),n=e.currency===void 0?"":e.currency[0]+"",r=e.currency===void 0?"":e.currency[1]+"",a=e.decimal===void 0?".":e.decimal+"",i=e.numerals===void 0?Vi:dh(ji.call(e.numerals,String)),s=e.percent===void 0?"%":e.percent+"",o=e.minus===void 0?"−":e.minus+"",l=e.nan===void 0?"NaN":e.nan+"";function c(u,h){u=bn(u);var p=u.fill,y=u.align,$=u.sign,g=u.symbol,w=u.zero,k=u.width,v=u.comma,A=u.precision,P=u.trim,N=u.type;N==="n"?(v=!0,N="g"):Wi[N]||(A===void 0&&(A=12),P=!0,N="g"),(w||p==="0"&&y==="=")&&(w=!0,p="0",y="=");var j=(h&&h.prefix!==void 0?h.prefix:"")+(g==="$"?n:g==="#"&&/[boxX]/.test(N)?"0"+N.toLowerCase():""),M=(g==="$"?r:/[%p]/.test(N)?s:"")+(h&&h.suffix!==void 0?h.suffix:""),C=Wi[N],D=/[defgprs%]/.test(N);A=A===void 0?6:/[gprs]/.test(N)?Math.max(1,Math.min(21,A)):Math.max(0,Math.min(20,A));function H(_){var q=j,re=M,E,B,L;if(N==="c")re=C(_)+re,_="";else{_=+_;var ne=_<0||1/_<0;if(_=isNaN(_)?l:C(Math.abs(_),A),P&&(_=ph(_)),ne&&+_==0&&$!=="+"&&(ne=!1),q=(ne?$==="("?$:o:$==="-"||$==="("?"":$)+q,re=(N==="s"&&!isNaN(_)&&Zn!==void 0?Gi[8+Zn/3]:"")+re+(ne&&$==="("?")":""),D){for(E=-1,B=_.length;++E<B;)if(L=_.charCodeAt(E),48>L||L>57){re=(L===46?a+_.slice(E+1):_.slice(E))+re,_=_.slice(0,E);break}}}v&&!w&&(_=t(_,1/0));var ie=q.length+_.length+re.length,b=ie<k?new Array(k-ie+1).join(p):"";switch(v&&w&&(_=t(b+_,b.length?k-re.length:1/0),b=""),y){case"<":_=q+_+re+b;break;case"=":_=q+b+_+re;break;case"^":_=b.slice(0,ie=b.length>>1)+q+_+re+b.slice(ie);break;default:_=b+q+_+re;break}return i(_)}return H.toString=function(){return u+""},H}function d(u,h){var p=Math.max(-8,Math.min(8,Math.floor(Wt(h)/3)))*3,y=Math.pow(10,-p),$=c((u=bn(u),u.type="f",u),{suffix:Gi[8+p/3]});return function(g){return $(y*g)}}return{format:c,formatPrefix:d}}var Bn,Va,ja;To({thousands:",",grouping:[3],currency:["$",""]});function To(e){return Bn=Co(e),Va=Bn.format,ja=Bn.formatPrefix,Bn}function No(e){return Math.max(0,-Wt(Math.abs(e)))}function Lo(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(Wt(t)/3)))*3-Wt(Math.abs(e)))}function Bo(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,Wt(t)-Wt(e))+1}function Ga(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e);break}return this}const Zr=Symbol("implicit");function za(){var e=new Hr,t=[],n=[],r=Zr;function a(i){let s=e.get(i);if(s===void 0){if(r!==Zr)return r;e.set(i,s=t.push(i)-1)}return n[s%n.length]}return a.domain=function(i){if(!arguments.length)return t.slice();t=[],e=new Hr;for(const s of i)e.has(s)||e.set(s,t.push(s)-1);return a},a.range=function(i){return arguments.length?(n=Array.from(i),a):n.slice()},a.unknown=function(i){return arguments.length?(r=i,a):r},a.copy=function(){return za(t,n).unknown(r)},Ga.apply(a,arguments),a}function Ka(){var e=za().unknown(void 0),t=e.domain,n=e.range,r=0,a=1,i,s,o=!1,l=0,c=0,d=.5;delete e.unknown;function u(){var h=t().length,p=a<r,y=p?a:r,$=p?r:a;i=($-y)/Math.max(1,h-l+c*2),o&&(i=Math.floor(i)),y+=($-y-i*(h-l))*d,s=i*(1-l),o&&(y=Math.round(y),s=Math.round(s));var g=Os(h).map(function(w){return y+i*w});return n(p?g.reverse():g)}return e.domain=function(h){return arguments.length?(t(h),u()):t()},e.range=function(h){return arguments.length?([r,a]=h,r=+r,a=+a,u()):[r,a]},e.rangeRound=function(h){return[r,a]=h,r=+r,a=+a,o=!0,u()},e.bandwidth=function(){return s},e.step=function(){return i},e.round=function(h){return arguments.length?(o=!!h,u()):o},e.padding=function(h){return arguments.length?(l=Math.min(1,c=+h),u()):l},e.paddingInner=function(h){return arguments.length?(l=Math.min(1,h),u()):l},e.paddingOuter=function(h){return arguments.length?(c=+h,u()):c},e.align=function(h){return arguments.length?(d=Math.max(0,Math.min(1,h)),u()):d},e.copy=function(){return Ka(t(),[r,a]).round(o).paddingInner(l).paddingOuter(c).align(d)},Ga.apply(u(),arguments)}function Do(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return Do(t())},e}function ea(){return Do(Ka.apply(null,arguments).paddingInner(1))}function fh(e){return function(){return e}}function mh(e){return+e}var zi=[0,1];function Et(e){return e}function ta(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:fh(isNaN(t)?NaN:.5)}function bh(e,t){var n;return e>t&&(n=e,e=t,t=n),function(r){return Math.max(e,Math.min(t,r))}}function yh(e,t,n){var r=e[0],a=e[1],i=t[0],s=t[1];return a<r?(r=ta(a,r),i=n(s,i)):(r=ta(r,a),i=n(i,s)),function(o){return i(r(o))}}function gh(e,t,n){var r=Math.min(e.length,t.length)-1,a=new Array(r),i=new Array(r),s=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++s<r;)a[s]=ta(e[s],e[s+1]),i[s]=n(t[s],t[s+1]);return function(o){var l=qr(e,o,1,r)-1;return i[l](a[l](o))}}function vh(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}function wh(){var e=zi,t=zi,n=ur,r,a,i,s=Et,o,l,c;function d(){var h=Math.min(e.length,t.length);return s!==Et&&(s=bh(e[0],e[h-1])),o=h>2?gh:yh,l=c=null,u}function u(h){return h==null||isNaN(h=+h)?i:(l||(l=o(e.map(r),t,n)))(r(s(h)))}return u.invert=function(h){return s(a((c||(c=o(t,e.map(r),Be)))(h)))},u.domain=function(h){return arguments.length?(e=Array.from(h,mh),d()):e.slice()},u.range=function(h){return arguments.length?(t=Array.from(h),d()):t.slice()},u.rangeRound=function(h){return t=Array.from(h),n=fo,d()},u.clamp=function(h){return arguments.length?(s=h?!0:Et,d()):s!==Et},u.interpolate=function(h){return arguments.length?(n=h,d()):n},u.unknown=function(h){return arguments.length?(i=h,u):i},function(h,p){return r=h,a=p,d()}}function Sh(){return wh()(Et,Et)}function Io(e,t,n,r){var a=Is(e,t,n),i;switch(r=bn(r??",f"),r.type){case"s":{var s=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(i=Lo(a,s))&&(r.precision=i),ja(r,s)}case"":case"e":case"g":case"p":case"r":{r.precision==null&&!isNaN(i=Bo(a,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=i-(r.type==="e"));break}case"f":case"%":{r.precision==null&&!isNaN(i=No(a))&&(r.precision=i-(r.type==="%")*2);break}}return Va(r)}function $h(e){var t=e.domain;return e.ticks=function(n){var r=t();return Ds(r[0],r[r.length-1],n??10)},e.tickFormat=function(n,r){var a=t();return Io(a[0],a[a.length-1],n??10,r)},e.nice=function(n){n==null&&(n=10);var r=t(),a=0,i=r.length-1,s=r[a],o=r[i],l,c,d=10;for(o<s&&(c=s,s=o,o=c,c=a,a=i,i=c);d-- >0;){if(c=Hn(s,o,n),c===l)return r[a]=s,r[i]=o,t(r);if(c>0)s=Math.floor(s/c)*c,o=Math.ceil(o/c)*c;else if(c<0)s=Math.ceil(s*c)/c,o=Math.floor(o*c)/c;else break;l=c}return e},e}function Ya(){var e=Sh();return e.copy=function(){return vh(e,Ya())},Ga.apply(e,arguments),$h(e)}function Se(e){return function(){return e}}const Ki=1e-12;function Oo(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{const r=Math.floor(n);if(!(r>=0))throw new RangeError(`invalid digits: ${n}`);t=r}return e},()=>new Ro(t)}function Fo(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function Uo(e){this._context=e}Uo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function Xa(e){return new Uo(e)}function qo(e){return e[0]}function Ho(e){return e[1]}function Ja(e,t){var n=Se(!0),r=null,a=Xa,i=null,s=Oo(o);e=typeof e=="function"?e:e===void 0?qo:Se(e),t=typeof t=="function"?t:t===void 0?Ho:Se(t);function o(l){var c,d=(l=Fo(l)).length,u,h=!1,p;for(r==null&&(i=a(p=s())),c=0;c<=d;++c)!(c<d&&n(u=l[c],c,l))===h&&((h=!h)?i.lineStart():i.lineEnd()),h&&i.point(+e(u,c,l),+t(u,c,l));if(p)return i=null,p+""||null}return o.x=function(l){return arguments.length?(e=typeof l=="function"?l:Se(+l),o):e},o.y=function(l){return arguments.length?(t=typeof l=="function"?l:Se(+l),o):t},o.defined=function(l){return arguments.length?(n=typeof l=="function"?l:Se(!!l),o):n},o.curve=function(l){return arguments.length?(a=l,r!=null&&(i=a(r)),o):a},o.context=function(l){return arguments.length?(l==null?r=i=null:i=a(r=l),o):r},o}function Wo(e,t,n){var r=null,a=Se(!0),i=null,s=Xa,o=null,l=Oo(c);e=typeof e=="function"?e:e===void 0?qo:Se(+e),t=typeof t=="function"?t:Se(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?Ho:Se(+n);function c(u){var h,p,y,$=(u=Fo(u)).length,g,w=!1,k,v=new Array($),A=new Array($);for(i==null&&(o=s(k=l())),h=0;h<=$;++h){if(!(h<$&&a(g=u[h],h,u))===w)if(w=!w)p=h,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),y=h-1;y>=p;--y)o.point(v[y],A[y]);o.lineEnd(),o.areaEnd()}w&&(v[h]=+e(g,h,u),A[h]=+t(g,h,u),o.point(r?+r(g,h,u):v[h],n?+n(g,h,u):A[h]))}if(k)return o=null,k+""||null}function d(){return Ja().defined(a).curve(s).context(i)}return c.x=function(u){return arguments.length?(e=typeof u=="function"?u:Se(+u),r=null,c):e},c.x0=function(u){return arguments.length?(e=typeof u=="function"?u:Se(+u),c):e},c.x1=function(u){return arguments.length?(r=u==null?null:typeof u=="function"?u:Se(+u),c):r},c.y=function(u){return arguments.length?(t=typeof u=="function"?u:Se(+u),n=null,c):t},c.y0=function(u){return arguments.length?(t=typeof u=="function"?u:Se(+u),c):t},c.y1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:Se(+u),c):n},c.lineX0=c.lineY0=function(){return d().x(e).y(t)},c.lineY1=function(){return d().x(e).y(n)},c.lineX1=function(){return d().x(r).y(t)},c.defined=function(u){return arguments.length?(a=typeof u=="function"?u:Se(!!u),c):a},c.curve=function(u){return arguments.length?(s=u,i!=null&&(o=s(i)),c):s},c.context=function(u){return arguments.length?(u==null?i=o=null:o=s(i=u),c):i},c}function er(){}function Yi(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function Qa(e){this._context=e}Qa.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:Yi(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:Yi(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function Vo(e,t){this._basis=new Qa(e),this._beta=t}Vo.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],a=t[0],i=e[n]-r,s=t[n]-a,o=-1,l;++o<=n;)l=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(r+l*i),this._beta*t[o]+(1-this._beta)*(a+l*s));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};(function e(t){function n(r){return t===1?new Qa(r):new Vo(r,t)}return n.beta=function(r){return e(+r)},n})(.85);function tr(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function Za(e,t){this._context=e,this._k=(1-t)/6}Za.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:tr(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:tr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new Za(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ei(e,t){this._context=e,this._k=(1-t)/6}ei.prototype={areaStart:er,areaEnd:er,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:tr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ei(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ti(e,t){this._context=e,this._k=(1-t)/6}ti.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:tr(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return new ti(r,t)}return n.tension=function(r){return e(+r)},n})(0);function ni(e,t,n){var r=e._x1,a=e._y1,i=e._x2,s=e._y2;if(e._l01_a>Ki){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,l=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/l,a=(a*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/l}if(e._l23_a>Ki){var c=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,d=3*e._l23_a*(e._l23_a+e._l12_a);i=(i*c+e._x1*e._l23_2a-t*e._l12_2a)/d,s=(s*c+e._y1*e._l23_2a-n*e._l12_2a)/d}e._context.bezierCurveTo(r,a,i,s,e._x2,e._y2)}function jo(e,t){this._context=e,this._alpha=t}jo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:ni(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new jo(r,t):new Za(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Go(e,t){this._context=e,this._alpha=t}Go.prototype={areaStart:er,areaEnd:er,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:ni(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new Go(r,t):new ei(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function zo(e,t){this._context=e,this._alpha=t}zo.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+r*r,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:ni(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};(function e(t){function n(r){return t?new zo(r,t):new ti(r,0)}return n.alpha=function(r){return e(+r)},n})(.5);function Xi(e){return e<0?-1:1}function Ji(e,t,n){var r=e._x1-e._x0,a=t-e._x1,i=(e._y1-e._y0)/(r||a<0&&-0),s=(n-e._y1)/(a||r<0&&-0),o=(i*a+s*r)/(r+a);return(Xi(i)+Xi(s))*Math.min(Math.abs(i),Math.abs(s),.5*Math.abs(o))||0}function Qi(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function Er(e,t,n){var r=e._x0,a=e._y0,i=e._x1,s=e._y1,o=(i-r)/3;e._context.bezierCurveTo(r+o,a+o*t,i-o,s-o*n,i,s)}function nr(e){this._context=e}nr.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:Er(this,this._t0,Qi(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,Er(this,Qi(this,n=Ji(this,e,t)),n);break;default:Er(this,this._t0,n=Ji(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};Object.create(nr.prototype).point=function(e,t){nr.prototype.point.call(this,t,e)};function na(e){return new nr(e)}function Rt(e,t,n){this.k=e,this.x=t,this.y=n}Rt.prototype={constructor:Rt,scale:function(e){return e===1?this:new Rt(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Rt(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return"translate("+this.x+","+this.y+") scale("+this.k+")"}};Rt.prototype;const kh=Object.freeze(Object.defineProperty({__proto__:null,FormatSpecifier:mr,InternMap:Hr,Path:Ro,ZoomTransform:Rt,area:Wo,ascending:an,axisLeft:Fs,bisect:qr,bisectRight:qr,bisector:Pa,color:lt,creator:Ma,cubehelix:zn,curveLinear:Xa,curveMonotoneX:na,descending:Bs,dispatch:Aa,easeCubic:Yr,easeCubicInOut:Yr,get format(){return Va},formatDefaultLocale:To,formatLocale:Co,get formatPrefix(){return ja},formatSpecifier:bn,hcl:so,hsl:Xs,interpolate:ur,interpolateDate:po,interpolateNumber:Be,interpolateNumberArray:uo,interpolateObject:ho,interpolateRgb:fn,interpolateRound:fo,interpolateString:Da,interpolateTransformCss:yo,interpolateTransformSvg:go,interrupt:xo,lab:io,line:Ja,matcher:Ra,namespace:xn,namespaces:Vr,now:hr,precisionFixed:No,precisionPrefix:Lo,precisionRound:Bo,range:Os,rgb:Vn,scaleBand:Ka,scaleImplicit:Zr,scaleLinear:Ya,scaleOrdinal:za,scalePoint:ea,select:Ks,selection:jt,selector:lr,selectorAll:Ea,style:$t,tickFormat:Io,tickIncrement:Hn,tickStep:Is,ticks:Ds,timeout:Kr,timer:Ia,timerFlush:$o,window:Ca},Symbol.toStringTag,{value:"Module"}));function ht(e){const t=Number(e);return Number.isFinite(t)?t:0}function Zi(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);if(!t)return null;let n=Number(t[1]);const r=Number(t[2]),a=Number(t[3]||0),i=(t[4]||"").toUpperCase();return i==="PM"&&n<12&&(n+=12),i==="AM"&&n===12&&(n=0),{hh:n,mm:r,ss:a}}function xh(e){var u;if(!e)return null;const t=e.scheduledAt??e.startTime??e.dateTime??e.date??e.matchDate;if(t&&typeof t=="object"){if(typeof t.toDate=="function"){const h=t.toDate();return isNaN((u=h==null?void 0:h.getTime)==null?void 0:u.call(h))?null:h}if(typeof t.seconds=="number"){const h=new Date(t.seconds*1e3);return isNaN(h.getTime())?null:h}}const n=String(t||"").trim();if(!n)return null;const r=String(e.time??e.matchTime??"").trim(),a=Zi(r),i=Zi(n),s=a||i||{hh:9,mm:0,ss:0},o=n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:$|[^\d])/);if(o){if(/[T]\d{2}:\d{2}/.test(n)&&/(?:Z|[+-]\d{2}:?\d{2})$/i.test(n)&&!a){const h=new Date(n);if(!isNaN(h.getTime()))return h}return new Date(Number(o[1]),Number(o[2])-1,Number(o[3]),s.hh,s.mm,s.ss,0)}const l=n.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);if(l)return new Date(Number(l[3]),Number(l[2])-1,Number(l[1]),s.hh,s.mm,s.ss,0);const c=r&&!/\d{1,2}:\d{2}/.test(n)?`${n} ${r}`:n,d=new Date(c);return isNaN(d.getTime())?null:(a&&!/\d{1,2}:\d{2}/.test(n)?d.setHours(a.hh,a.mm,a.ss,0):!a&&!i&&d.setHours(9,0,0,0),d)}function Fe(e){if(!e)return"UPCOMING";const t=String(e.matchStatus||e.status||"").trim().toUpperCase();if(/\bLIVE\b/.test(t))return"LIVE";if(/CANCEL/.test(t))return"CANCELLED";if(/^(COMPLETED|RESULT|FINISHED|WON|LOST|DRAW|TIE|NO RESULT)$/.test(t))return"COMPLETED";if(/^(UPCOMING|SCHEDULED|FIXTURE|NEXT)$/.test(t))return e.result&&!/CANCEL/i.test(String(e.result))?"COMPLETED":"UPCOMING";const n=[t,e.result,e.note].filter(Boolean).join(" ").toUpperCase();return/CANCEL/.test(n)?"CANCELLED":/COMPLETED|RESULT|FINISHED|\bRDM\s*WON\b|\bRDM\s*LOST\b|\bLOST\b|\bDRAW\b|\bTIE\b|\bNO\s*RESULT\b/.test(n)||String(e.ourScore||"").trim()&&String(e.oppScore||"").trim()?"COMPLETED":"UPCOMING"}function yn(e){const t=String(e||"").trim();if(!t)return null;const n=t.match(/(\d{1,4})(?:\s*[\/\-]\s*(\d{1,2}))?/);return n?{runs:Number(n[1])||0,wickets:n[2]!==void 0?Number(n[2]):null}:null}function Ko(e){if(!e)return null;const t=Fe(e);if(t==="CANCELLED"||t==="UPCOMING"||t==="LIVE")return null;const n=String(e.opponent||"").trim().toUpperCase(),r=d=>{const u=String(d||"").trim().toUpperCase();if(!u)return null;if(/\bNO\s*RESULT\b|\bN\/?R\b|\bABANDONED\b/.test(u))return"NO_RESULT";if(/\bTIE\b|\bTIED\b|\bDRAW\b|\bDRAWN\b/.test(u))return"TIE";if(/\bRDM\s*LOST\b|\bOPPONENT\s*WON\b|\bLOST\b|\bLOSS\b|\bDEFEAT\b/.test(u)||n&&u.includes(n)&&/\b(?:WON|WIN|VICTORY)\b/.test(u)&&!/\bRDM\b/.test(u))return"LOSS";const h=u.match(/^(.*?)\b(?:WON|WIN|VICTORY)\b/);if(h){const p=h[1].replace(/[^A-Z0-9 ]+/g," ").trim();return!p||/\b(?:RDM|WE|OUR|TEAM|HOME)\b/.test(p)?"WIN":"LOSS"}return null},a=r(e.result);if(a)return a;const i=r(e.status||e.matchStatus);if(i)return i;const s=String(e.note||"").replace(/\b(?:won|win|lost)\s+(?:the\s+)?toss\b/gi," "),o=r(s);if(o)return o;const l=yn(e.ourScore),c=yn(e.oppScore);return l&&c?l.runs>c.runs?"WIN":l.runs<c.runs?"LOSS":"TIE":null}function Yo(e){const t=Array.isArray(e)?e:[],n={ALL:t.length,UPCOMING:0,LIVE:0,COMPLETED:0,CANCELLED:0};let r=0,a=0,i=0,s=0,o=null;const l=[];t.forEach((v,A)=>{var j;const P=Fe(v);P==="LIVE"?n.LIVE++:P==="COMPLETED"?n.COMPLETED++:P==="CANCELLED"?n.CANCELLED++:n.UPCOMING++;const N=Ko(v);if(N==="WIN"?r++:N==="LOSS"?a++:N==="TIE"?i++:N==="NO_RESULT"&&s++,N==="WIN"||N==="LOSS"||N==="TIE"||N==="NO_RESULT"){const M=xh(v),C=(M==null?void 0:M.getTime())||Number(v.createdMs||0)||t.length-A,D=String(v.date||v.matchDate||"").trim();let H="";if(M&&!isNaN(M.getTime()))H=M.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});else if(D)H=D;else if(v.updatedAt&&typeof v.updatedAt.toDate=="function"){const q=v.updatedAt.toDate();isNaN((j=q==null?void 0:q.getTime)==null?void 0:j.call(q))||(H=q.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}))}else Number(v.createdMs||0)>0&&(H=new Date(Number(v.createdMs)).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));const _=N==="WIN"?"W":N==="LOSS"?"L":N==="TIE"?"T":"NR";l.push({code:_,outcome:N,ts:C,date:D,dateLabel:H||"Result logged",opponent:String(v.opponent||"Opponent").trim()||"Opponent",venue:String(v.venueName||v.venue||"").trim(),potm:String(v.potm||"").trim(),ourScore:String(v.ourScore||"").trim(),oppScore:String(v.oppScore||"").trim(),result:String(v.result||v.margin||v.note||"").trim()})}if(P==="COMPLETED"||P==="LIVE"){const M=yn(v.ourScore);M&&M.runs>=0&&String(v.ourScore||"").trim()&&(!o||M.runs>o.runs||M.runs===o.runs&&(M.wickets??99)<(o.wickets??99))&&(o={runs:M.runs,wickets:M.wickets,display:String(v.ourScore).trim(),opponent:v.opponent||"Opponent"})}});const c=n.COMPLETED,d=r+a+i,u=d>0?d:c>s?c-s:0,h=u>0?Math.round(r/u*1e3)/10:null,p=h===null?"—":Number.isInteger(h)?`${h}%`:`${h.toFixed(1)}%`;l.sort((v,A)=>A.ts-v.ts);let y=0;for(const v of l)if(v.outcome!=="NO_RESULT")if(v.outcome==="WIN")y++;else break;const $=l.slice(0,5);let g=0,w=0;const k=[...l.slice(0,8)].reverse().map((v,A)=>{v.outcome==="WIN"?(g++,w++):(v.outcome==="LOSS"||v.outcome==="TIE")&&w++;const P=w>0?Math.round(g/w*1e3)/10:g>0?100:50;return{...v,index:A+1,runningWinPct:P}});return{totalFixtures:n.ALL,played:c,upcoming:n.UPCOMING,live:n.LIVE,cancelled:n.CANCELLED,wins:r,losses:a,ties:i,noResult:s,decided:d,winStreak:y,winPctNum:h,winPctText:p,highestScore:o,recentForm:$,recentTrend:k}}function Xo(e){const t=(e||[]).filter(i=>{const s=Fe(i);return s==="CANCELLED"?!1:s==="COMPLETED"||!!(i.result||i.ourScore||i.oppScore||i.potm)});if(!t.length)return null;const n=t.find(i=>i.isBestMatch===!0||i.bestMatch===!0||/\[\[RDM_BEST\]\]/.test(String(i.note||"")));if(n)return{match:n,reason:"Featured Best Match · Selected by Team Management",completedCount:t.length};const a=t.map((i,s)=>{const o=yn(i.ourScore),l=yn(i.oppScore),d=Ko(i)==="WIN",u=(o==null?void 0:o.runs)||0,h=(l==null?void 0:l.runs)||0,p=u+h,y=o&&l?Math.abs(u-h):null,$=y!==null&&y<=15,g=d&&y!==null&&y>=40;let w=0;d&&(w+=1e3),w+=p,$&&(w+=120),g&&(w+=80),i.potm&&(w+=60),i.batting&&(w+=40),i.bowling&&(w+=40);let k="Top Logged Match Result";return d&&$?k="Thriller Victory · Narrow Margin Contest":d&&g?k="Commanding RDM Victory":d&&u>0?k=`RDM Victory · ${u} Runs Scored`:i.potm?k=`Standout Performance · POTM ${x(i.potm)}`:p>0&&(k=`High-Scoring Match · ${p} Combined Runs`),{match:i,pts:w,reason:k,idx:s}}).sort((i,s)=>s.pts-i.pts||i.idx-s.idx)[0];return{match:a.match,reason:a.reason,completedCount:t.length}}function ri(e,t,n,r){var o;const a=l=>String(l||"").toLowerCase().replace(/[^a-z0-9]/g,""),s=[...(e||[]).map(l=>{const c=(t||[]).filter(w=>w.playerId===l.id).reduce((w,k)=>{["matches","runs","wickets","fours","sixes","fifties","hundreds","runOuts"].forEach(A=>{w[A]=ht(w[A])+ht(k[A])}),w.highScore=Math.max(ht(w.highScore),ht(k.highScore)),w.strikeRate=Math.max(ht(w.strikeRate),ht(k.strikeRate));const v=ht(k.economy);return v>0&&(w.economy=w.economy>0?Math.min(w.economy,v):v),k.bestBowling&&(w.bestBowling=k.bestBowling),w},{matches:0,runs:0,wickets:0,highScore:0,fours:0,sixes:0,fifties:0,hundreds:0,runOuts:0,strikeRate:0,economy:0,bestBowling:""}),d=a(l.name),u=a(l.id),h=(n||[]).filter(w=>{const k=a(w.potm);return k&&(d&&k.includes(d)||u&&k.includes(u))}).length,p=(r||[]).filter(w=>{if(!/player of the match|potm/i.test(`${w.title||""} ${w.detail||""}`))return!1;const k=a(w.playerName);return k&&(d&&k.includes(d)||u&&k.includes(u))}).length,y=Math.max(h,p),$=c.runs*1+c.fours*1+c.sixes*2+c.fifties*15+c.hundreds*35+c.wickets*22+c.runOuts*8+y*30,g=c.matches>0||c.runs>0||c.wickets>0||c.highScore>0||c.fours>0||c.sixes>0||c.runOuts>0||y>0;return{p:l,s:c,potmCount:y,mvpPoints:$,hasPerformance:g}})].sort((l,c)=>c.mvpPoints-l.mvpPoints||c.s.runs-l.s.runs||c.s.wickets-l.s.wickets||c.potmCount-l.potmCount||c.s.matches-l.s.matches);return{ranked:s,bestPlayer:(o=s[0])!=null&&o.hasPerformance?s[0]:null}}function Jo(e,t){const n=String(e||"").trim();if(!n||!Array.isArray(t)||!t.length)return null;const r=o=>String(o||"").toLowerCase().replace(/[^a-z0-9]/g,""),a=r(n);if(!a)return null;const i=t.find(o=>r(o.id)===a||r(o.name)===a);if(i)return i;const s=t.filter(o=>{const l=r(o.name),c=r(o.id);return l&&(a.includes(l)||l.includes(a))||c&&a.includes(c)});return s.sort((o,l)=>r(l.name).length-r(o.name).length),s[0]||null}function gn(e=1,t="Player of the Match"){const n=Number(e)>1;return`<span class="rdmPotmPortraitBadge${n?" has-count":""}" title="${f(t)}" aria-label="${f(t)}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${n?`<span>${f(String(e))}×</span>`:""}</span>`}function ai(e="Player of the Match"){return`<span class="rdmPotmInlineTag"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.04l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.5z"/></svg>${f(e)}</span>`}function vn(e,t=""){const n=la(e,t),r=n===t||n===W.logoPath;return{src:n,isCrest:r}}function _h(e,t){if(!e||!kh)return;const n=Array.isArray(t==null?void 0:t.recentTrend)?t.recentTrend:[],r=Ks(e);r.selectAll("svg.matchTrendSvg").remove();const a=680,i=168,s={top:20,right:24,bottom:32,left:42},o=a-s.left-s.right,l=i-s.top-s.bottom,c=r.insert("svg",".matchTrendTooltip").attr("class","matchTrendSvg").attr("viewBox",`0 0 ${a} ${i}`).attr("preserveAspectRatio","xMidYMid meet").attr("role","img").attr("aria-label",n.length?`D3 win/loss trend chart across last ${n.length} completed matches`:"Win/loss trend chart awaiting completed matches"),d=c.append("defs"),u="rdmTrendAreaGrad",h=d.append("linearGradient").attr("id",u).attr("x1","0%").attr("y1","0%").attr("x2","0%").attr("y2","100%");h.append("stop").attr("offset","0%").attr("stop-color","var(--success-text)").attr("stop-opacity",.28),h.append("stop").attr("offset","55%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",.08),h.append("stop").attr("offset","100%").attr("stop-color","var(--brand-blue)").attr("stop-opacity",0);const p=c.append("g").attr("transform",`translate(${s.left},${s.top})`),y=Ya().domain([0,100]).range([l,0]);p.selectAll("line.rdmD3Grid").data([0,50,100]).join("line").attr("class",E=>E===50?"rdmD3Grid rdmD3Baseline":"rdmD3Grid").attr("x1",0).attr("x2",o).attr("y1",E=>y(E)).attr("y2",E=>y(E));const $=Fs(y).tickValues([0,50,100]).tickFormat(E=>`${E}%`).tickSize(0).tickPadding(8);if(p.append("g").attr("class","rdmD3Axis").call($).select(".domain").remove(),!n.length){const E=["M1","M2","M3","M4","M5"],B=ea().domain(E).range([28,o-28]);p.selectAll("text.rdmD3XLabel").data(E).join("text").attr("class","rdmD3XLabel").attr("x",L=>B(L)).attr("y",l+20).attr("text-anchor","middle").text(L=>L),p.append("text").attr("class","rdmD3Empty").attr("x",o/2).attr("y",y(50)-10).attr("text-anchor","middle").text("No completed matches logged in Firestore yet");return}const w=n.map((E,B)=>B),k=ea().domain(w).range(n.length===1?[o/2,o/2]:[30,o-30]),v=Math.min(34,Math.max(18,o/Math.max(n.length*2.2,6))),A=E=>E.code==="W"?l*.86:E.code==="T"?l*.52:E.code==="NR"?l*.36:l*.24,P=E=>E.code==="W"?"is-win":E.code==="L"?"is-loss":E.code==="T"?"is-tie":"is-nr";if(p.selectAll("rect.rdmD3Stem").data(n).join("rect").attr("class",E=>`rdmD3Stem ${P(E)}`).attr("x",(E,B)=>k(B)-v/2).attr("y",E=>l-A(E)).attr("width",v).attr("height",E=>A(E)).attr("rx",5),n.length>1){const E=Wo().x((L,ne)=>k(ne)).y0(l).y1(L=>y(L.runningWinPct)).curve(na);p.append("path").datum(n).attr("class","rdmD3Area").attr("fill",`url(#${u})`).attr("d",E);const B=Ja().x((L,ne)=>k(ne)).y(L=>y(L.runningWinPct)).curve(na);p.append("path").datum(n).attr("class","rdmD3Line").attr("d",B)}const N=E=>{const B=x(E||"Opp");return B.length>10?B.slice(0,9)+"…":B};p.selectAll("text.rdmD3XLabel").data(n).join("text").attr("class",(E,B)=>`rdmD3XLabel${B===n.length-1?" is-latest":""}`).attr("x",(E,B)=>k(B)).attr("y",l+20).attr("text-anchor","middle").text((E,B)=>`M${B+1} · ${N(E.opponent)}`);const j=p.append("line").attr("class","rdmD3Guide").attr("y1",0).attr("y2",l).style("opacity",0),M=e.querySelector(".matchTrendTooltip"),C=E=>{if(p.selectAll("rect.rdmD3Stem").classed("is-hovered",(B,L)=>L===E),p.selectAll("g.rdmD3Node").classed("is-hovered",(B,L)=>L===E),E>=0&&E<n.length){const B=k(E);j.attr("x1",B).attr("x2",B).style("opacity",1)}else j.style("opacity",0)},D=(E,B)=>{if(!M)return;C(B);const L=x(E.opponent||"Opponent"),ne=E.dateLabel||E.date||"Result logged",ie=E.venue?x(E.venue):"",b=E.ourScore||E.oppScore?`RDM ${E.ourScore||"—"} vs ${E.oppScore||"—"}`:"",F=E.code==="W"?"WIN":E.code==="L"?"LOSS":E.code==="T"?"TIE":"NR",O=E.result?x(E.result):E.code==="W"?"RDM Won":E.code==="L"?"RDM Lost":E.code==="T"?"Match Tied":"No Result",X=[`<div class="matchTrendTipRow"><span>Opponent</span><strong>${f(L)}</strong></div>`,`<div class="matchTrendTipRow"><span>Date</span><strong>${f(ne)}</strong></div>`];ie&&X.push(`<div class="matchTrendTipRow"><span>Venue</span><strong>${f(ie)}</strong></div>`),b&&X.push(`<div class="matchTrendTipRow"><span>Score</span><strong>${f(b)}</strong></div>`);const Y=E.potm?`<span>POTM: <b>${f(x(E.potm))}</b></span>`:"";M.innerHTML=`<div class="matchTrendTipHead"><b class="matchTrendTipBadge ${P(E)}">${f(F)}</b><span class="matchTrendTipMatchNum">Match ${B+1} of ${n.length}</span></div><div class="matchTrendTipDetails">${X.join("")}</div><div class="matchTrendTipMeta">${f(O)}</div><div class="matchTrendTipFoot"><span>Win Rate: <b>${f(String(E.runningWinPct))}%</b></span>${Y}</div>`,M.hidden=!1;const J=(s.left+k(B))/a*100,U=(s.top+y(E.runningWinPct))/i*100,ee=U<50;M.classList.toggle("is-below",ee),M.style.left=`${Math.min(78,Math.max(22,J))}%`,M.style.top=ee?`${Math.min(84,U+11)}%`:`${Math.max(14,U-9)}%`},H=()=>{C(-1),M&&(M.hidden=!0,M.classList.remove("is-below"))},_=n.length>1?(o-60)/(n.length-1):o,q=n.length>1?Math.max(44,_):o;p.selectAll("rect.rdmD3ColHit").data(n).join("rect").attr("class","rdmD3ColHit").attr("x",(E,B)=>k(B)-q/2).attr("y",0).attr("width",q).attr("height",l).on("mouseenter",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))});const re=p.selectAll("g.rdmD3Node").data(n).join("g").attr("class",(E,B)=>`rdmD3Node ${P(E)}${B===n.length-1?" is-latest":""}`).attr("transform",(E,B)=>`translate(${k(B)},${y(E.runningWinPct)})`).attr("tabindex","0").attr("role","button").attr("aria-label",(E,B)=>`Match ${B+1}, Opponent ${x(E.opponent)}, Date ${E.dateLabel||"logged date"}, Result ${E.code}, running win rate ${E.runningWinPct}%`);re.append("circle").attr("class","rdmD3Hit").attr("r",16),re.append("circle").attr("class","rdmD3Dot").attr("r",(E,B)=>B===n.length-1?7:5.5),re.append("text").attr("class","rdmD3NodeCode").attr("y",-11).attr("text-anchor","middle").text(E=>E.code),re.on("mouseenter focus",function(E,B){D(B,n.indexOf(B))}).on("click",function(E,B){const L=n.indexOf(B);M&&!M.hidden&&M.dataset.activeIdx===String(L)?(H(),delete M.dataset.activeIdx):(M&&(M.dataset.activeIdx=String(L)),D(B,L))}).on("blur",()=>{M&&delete M.dataset.activeIdx,H()}),c.on("mouseleave",()=>{M&&delete M.dataset.activeIdx,H()})}const Qo=/\[\[RDM_LIVE:([\s\S]*?)\]\]/;function oe(e,t=""){return String(e??t).trim()}function G(e,t=0){const n=Number(e);return Number.isFinite(n)?n:t}function Ph(e=""){return String(e||"").replace(Qo,"").trim()}function De(e=0){const t=Math.max(0,Math.floor(Number(e)||0));return`${Math.floor(t/6)}.${t%6}`}function ra(e="0"){const t=String(e??"").trim();if(!t)return 0;const n=t.match(/^(\d+)(?:\.(\d))?/);if(!n)return 0;const r=Number(n[1])||0,a=Math.min(5,Number(n[2])||0);return r*6+a}function aa(e="",t=0){const n=String(e||"").trim();if(!n)return{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))};const r=n.match(/(\d+)\s*(?:\/\s*(\d+))?/);return r?{runs:Number(r[1])||0,wickets:r[2]!==void 0?Math.min(10,Number(r[2])||0):Math.max(0,Math.min(10,Number(t)||0))}:{runs:0,wickets:Math.max(0,Math.min(10,Number(t)||0))}}function qe(e="RDM"){return String(e||"RDM").toUpperCase().startsWith("O")?"O":"R"}function Pn(e){return e==="R"?"O":"R"}function _t(e){return JSON.parse(JSON.stringify(e))}function es(e="",t="",n=0,r=0){const a=aa(e,n),i=Math.max(0,Math.floor(Number(r)||0));return{r:a.runs,w:a.wickets,b:ra(t),x:{wd:i,nb:0,b:0,lb:0,p:0}}}function ts(e){return!e||!e.n?null:{n:oe(e.n),r:G(e.r),b:G(e.b),f4:G(e.f4),f6:G(e.f6),out:oe(e.out,"not out")}}function ns(e){return!e||!e.n?null:{n:oe(e.n),b:G(e.b),m:G(e.m),r:G(e.r),w:G(e.w)}}function Ah(e){return!e||typeof e!="object"?null:{i:G(e.i,1)===2?2:1,k:qe(e.k||"R"),w:Math.max(1,G(e.w,1)),b1:oe(e.b1,"Batter 1"),b2:oe(e.b2,"Batter 2"),r:Math.max(0,G(e.r)),b:Math.max(0,G(e.b))}}function Mh(e){return!e||typeof e!="object"?null:{i:G(e.i,1)===2?2:1,k:qe(e.k||"R"),o:Math.max(1,G(e.o,1)),b:oe(e.b,"Bowler"),r:Math.max(0,G(e.r)),w:Math.max(0,G(e.w)),m:e.m?1:0,t:Math.max(0,G(e.t)),wt:Math.max(0,G(e.wt)),c:Array.isArray(e.c)?e.c.map(String).slice(0,14):[]}}function ia(e={},t={}){const n=Math.max(1,Math.min(50,G(t.oversLimit??e.overs,20)||20)),r=oe(e.opponent,"Opponent");let a=oe(t.battingSide);const i=oe(t.tossWinner??e.tossWinner).toUpperCase(),s=oe(t.tossDecision??e.tossDecision).toUpperCase();a||(i==="RDM"&&(s==="BOWL"||s==="BOWLING")||(i==="OPPONENT"||i==="OPP")&&(s==="BAT"||s==="BATTING")?a="OPP":a="RDM");const o=qe(a),l=es(e.ourScore,e.ourOvers,e.ourWickets,e.ourExtras),c=es(e.oppScore,e.oppOvers,e.oppWickets,e.oppExtras),d=G(t.innings,l.b>0&&c.b>0?2:1)===2?2:1,u=G(t.target,d===2?o==="R"?c.r+1:l.r+1:0),h=oe(t.striker,o==="R"?"Rehan Akhtar":`${r} Batter 1`),p=oe(t.nonStriker,o==="R"?"Saif Ali":`${r} Batter 2`),y=oe(t.bowler,o==="R"?`${r} Bowler 1`:"Rehan Akhtar"),$={R:[],O:[]},g={R:[],O:[]};h&&$[o].push({n:h,r:0,b:0,f4:0,f6:0,out:"not out"}),p&&p.toLowerCase()!==h.toLowerCase()&&$[o].push({n:p,r:0,b:0,f4:0,f6:0,out:"not out"});const w=Pn(o);return y&&g[w].push({n:y,b:0,m:0,r:0,w:0}),{v:2,inn:d,bat:o==="R"?"RDM":"OPP",ov:n,tgt:u,tw:i==="OPPONENT"?"OPP":i==="RDM"||i==="OPP"?i:"",td:s.startsWith("BOWL")?"BOWL":s.startsWith("BAT")?"BAT":"",str:h,nstr:p,bwl:y,s:{R:l,O:c},pt:{r:0,b:0,b1:h,b2:p},co:[],cor:0,cow:0,rb:[],bt:$,bw:g,fw:{R:[],O:[]},ph:[],oh:[],oc:0,ev:oe(t.lastEvent,`Match live · ${o==="R"?"RDM":r} batting`),ts:Date.now()}}function Zo(e={}){var r,a,i,s,o,l,c,d,u,h,p,y,$,g,w,k,v,A,P,N,j,M;if(!e||typeof e!="object")return null;const n=String(e.partnerships||"").match(Qo);if(!n)return null;try{const C=JSON.parse(n[1]);if(!C||typeof C!="object")return null;const D=ia(e,{innings:C.inn,battingSide:C.bat,oversLimit:C.ov??e.overs,target:C.tgt,tossWinner:C.tw,tossDecision:C.td,striker:C.str,nonStriker:C.nstr,bowler:C.bwl,lastEvent:C.ev}),H=((r=C.s)==null?void 0:r.R)||{},_=((a=C.s)==null?void 0:a.O)||{};return D.s={R:{r:G(H.r,D.s.R.r),w:G(H.w,D.s.R.w),b:G(H.b,D.s.R.b),x:{wd:G((i=H.x)==null?void 0:i.wd),nb:G((s=H.x)==null?void 0:s.nb),b:G((o=H.x)==null?void 0:o.b),lb:G((l=H.x)==null?void 0:l.lb),p:G((c=H.x)==null?void 0:c.p)}},O:{r:G(_.r,D.s.O.r),w:G(_.w,D.s.O.w),b:G(_.b,D.s.O.b),x:{wd:G((d=_.x)==null?void 0:d.wd),nb:G((u=_.x)==null?void 0:u.nb),b:G((h=_.x)==null?void 0:h.b),lb:G((p=_.x)==null?void 0:p.lb),p:G((y=_.x)==null?void 0:y.p)}}},D.pt={r:G(($=C.pt)==null?void 0:$.r),b:G((g=C.pt)==null?void 0:g.b),b1:oe((w=C.pt)==null?void 0:w.b1,D.str),b2:oe((k=C.pt)==null?void 0:k.b2,D.nstr)},D.co=Array.isArray(C.co)?C.co.map(String).slice(-14):[],D.cor=G(C.cor),D.cow=G(C.cow),D.rb=Array.isArray(C.rb)?C.rb.map(String).slice(-30):[],D.bt={R:Array.isArray((v=C.bt)==null?void 0:v.R)?C.bt.R.map(ts).filter(Boolean).slice(0,12):D.bt.R,O:Array.isArray((A=C.bt)==null?void 0:A.O)?C.bt.O.map(ts).filter(Boolean).slice(0,12):D.bt.O},D.bw={R:Array.isArray((P=C.bw)==null?void 0:P.R)?C.bw.R.map(ns).filter(Boolean).slice(0,10):D.bw.R,O:Array.isArray((N=C.bw)==null?void 0:N.O)?C.bw.O.map(ns).filter(Boolean).slice(0,10):D.bw.O},D.fw={R:Array.isArray((j=C.fw)==null?void 0:j.R)?C.fw.R.map(String).slice(0,10):[],O:Array.isArray((M=C.fw)==null?void 0:M.O)?C.fw.O.map(String).slice(0,10):[]},D.ph=Array.isArray(C.ph)?C.ph.map(Ah).filter(Boolean).slice(0,20):[],D.oh=Array.isArray(C.oh)?C.oh.map(Mh).filter(Boolean).slice(0,100):[],D.oc=C.oc?1:0,D.ts=G(C.ts,Date.now()),D}catch{return null}}function st(e,t,n){const r=oe(n);if(!r)return null;const a=e.bt[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i?i.out==="retired hurt"&&(i.out="not out"):(i={n:r,r:0,b:0,f4:0,f6:0,out:"not out"},a.length<12&&a.push(i)),i}function ii(e,t,n){const r=oe(n);if(!r)return null;const a=e.bw[t];let i=a.find(s=>s.n.toLowerCase()===r.toLowerCase());return i||(i={n:r,b:0,m:0,r:0,w:0},a.length<10&&a.push(i)),i}function Eh(e){const t=_t(e),n=t.str;return t.str=t.nstr,t.nstr=n,t.ts=Date.now(),t}function Rr(e,t,n,r="RENAME"){var c,d;const a=oe(n);if(!a)return _t(e);const i=_t(e),s=qe(i.bat),o=Pn(s),l=String(t||"STR").toUpperCase();if(l==="STR"||l==="NSTR"){const u=l==="STR"?i.str:i.nstr;if(r==="RENAME"&&u){const h=i.bt[s].find(p=>p.n.toLowerCase()===u.toLowerCase());h&&(h.n=a),(c=i.pt)!=null&&c.b1&&i.pt.b1.toLowerCase()===u.toLowerCase()&&(i.pt.b1=a),(d=i.pt)!=null&&d.b2&&i.pt.b2.toLowerCase()===u.toLowerCase()&&(i.pt.b2=a),(i.ph||[]).forEach(p=>{p.k===s&&p.b1.toLowerCase()===u.toLowerCase()&&(p.b1=a),p.k===s&&p.b2.toLowerCase()===u.toLowerCase()&&(p.b2=a)})}l==="STR"?i.str=a:i.nstr=a,st(i,s,a),r!=="RENAME"&&(l==="STR"?i.pt.b1=a:i.pt.b2=a)}else if(l==="BWL"){const u=i.bwl;if(r==="RENAME"&&u){const h=i.bw[o].find(p=>p.n.toLowerCase()===u.toLowerCase());h&&(h.n=a),(i.oh||[]).forEach(p=>{p.k===s&&p.b.toLowerCase()===u.toLowerCase()&&(p.b=a)})}i.bwl=a,ii(i,o,a),i.oc=0}return i.ev=`${l==="BWL"?"Bowler":"Batter"} updated: ${a}`,i.ts=Date.now(),i}function Rh(e,{who:t="STR",nextBatter:n="",status:r="retired hurt"}={}){const a=_t(e),i=qe(a.bat),s=String(t||"STR").toUpperCase()==="NSTR"?"NSTR":"STR",o=s==="STR"?a.str:a.nstr;if(o){const c=a.bt[i].find(d=>d.n.toLowerCase()===o.toLowerCase());c&&(c.out=oe(r,"retired hurt"))}const l=oe(n);return l&&st(a,i,l),s==="STR"?(a.str=l,a.pt.b1=l||a.pt.b1):(a.nstr=l,a.pt.b2=l||a.pt.b2),a.ev=`${o||"Batter"} ${r}${l?` · ${l} in`:""}`,a.ts=Date.now(),a}function Ch(e,t,n){const r=Math.max(0,G(e));return n?t==="WD"?r>0?`W+${1+r}wd`:"W+wd":t==="NB"?r>0?`W+${1+r}nb`:"W+nb":r>0?`W+${r}`:"W":t==="WD"?`${1+r}wd`:t==="NB"?`${1+r}nb`:t==="B"?`${Math.max(1,r)}b`:t==="LB"?`${Math.max(1,r)}lb`:t==="PEN"?`${Math.max(1,r)}pen`:String(r)}function Dn(e,{runs:t=0,extraType:n="NONE",nbBye:r=!1,isWicket:a=!1,dismissal:i="b",fielder:s="",outSide:o="STR",nextBatter:l="",bowler:c="",striker:d="",nonStriker:u="",commentary:h=""}={}){const p=_t(e),y=qe(p.bat),$=Pn(y);d&&(p.str=oe(d)),u&&(p.nstr=oe(u)),c&&(p.bwl=oe(c));const g=p.s[y],w=st(p,y,p.str),k=st(p,y,p.nstr),v=ii(p,$,p.bwl),A=String(n||"NONE").toUpperCase(),P=Math.max(0,Math.min(12,Math.floor(Number(t)||0))),N=A==="WD",j=A==="NB",M=A==="B",C=A==="LB",D=A==="PEN",H=!N&&!j&&!D;let _=P,q=0,re=0,E=0,B=0;if(D){const U=Math.max(1,P||5);_=U,g.x.p=G(g.x.p)+U}else if(N)B=1+P,_=B,E=B,g.x.wd+=B;else if(j)B=1,_=1+P,q=r?0:P,re=1,E=1+(r?0:P),g.x.nb+=1,r&&P>0&&(g.x.b+=P);else if(M){const U=Math.max(1,P);_=U,re=1,g.x.b+=U}else if(C){const U=Math.max(1,P);_=U,re=1,g.x.lb+=U}else _=P,q=P,re=1,E=P;g.r+=_,H&&(g.b+=1),p.pt.r+=_,H&&(p.pt.b+=1),p.pt.b1||(p.pt.b1=p.str),p.pt.b2||(p.pt.b2=p.nstr),w&&(w.r+=q,w.b+=re,q===4&&(w.f4+=1),q===6&&(w.f6+=1)),v&&(v.r+=E,H&&(v.b+=1));const L=M||C?Math.max(1,P):D?Math.max(1,P||5):P,ne=Ch(L,A,a);p.co.push(ne),p.cor=G(p.cor)+_,a&&(p.cow=G(p.cow)+1),p.oc=0;const ie=De(g.b),b=p.str||"Batter",F=p.nstr||"Batter 2",O=p.bwl||"Bowler",X=oe(s);let Y=b;if(a){g.w=Math.min(10,g.w+1);const U=oe(i,"b").toLowerCase(),ee=/run\s*out/i.test(U),K=/retire/i.test(U),R=ee&&String(o||"STR").toUpperCase()==="NSTR"?"NSTR":"STR";Y=R==="NSTR"?F:b;const T=R==="NSTR"?k:w;v&&!ee&&!K&&(v.w+=1),T&&(K?T.out="retired out":ee?T.out=X?`run out (${X})`:"run out":U==="c&b"||/c\s*&\s*b/i.test(U)?T.out=`c & b ${O}`:/caught|^c$/i.test(U)?T.out=X?`c ${X} b ${O}`:`c sub b ${O}`:/lbw/i.test(U)?T.out=`lbw b ${O}`:/stump|^st$/i.test(U)?T.out=X?`st ${X} b ${O}`:`st b ${O}`:/hit/i.test(U)?T.out=`hit wicket b ${O}`:T.out=`b ${O}`),p.fw[y].push(`${g.r}-${g.w} (${Y}, ${ie} ov)`),p.ph=p.ph||[],p.ph.push({i:p.inn,k:y,w:g.w,b1:p.pt.b1||b,b2:p.pt.b2||F,r:p.pt.r,b:p.pt.b});const V=oe(l);if(R==="NSTR"?(p.nstr=V,V&&st(p,y,V)):(p.str=V,V&&st(p,y,V)),P%2===1&&p.str&&p.nstr){const Q=p.str;p.str=p.nstr,p.nstr=Q}p.pt={r:0,b:0,b1:p.str||"Batter 1",b2:p.nstr||"Batter 2"}}else if(P%2===1&&p.str&&p.nstr){const U=p.str;p.str=p.nstr,p.nstr=U}const J=h?oe(h):a?`WICKET! ${Y} out (${ie} ov)`:D?`Penalty +${_} runs`:N?`Wide ball${P>0?` + ${P}`:""} (${B} extra${B>1?"s":""})`:j?`No ball + ${P} run${P===1?"":"s"}`:M?`${L} Bye${L>1?"s":""}`:C?`${L} Leg Bye${L>1?"s":""}`:P===6?`SIX! ${b} hits 6 off ${O}`:P===4?`FOUR! ${b} hits 4 off ${O}`:P===0?`Dot ball · ${O} to ${b}`:`${P} run${P===1?"":"s"} · ${b}`;if(p.rb.push(`${ie}|${ne}|${b}|${O}|${J.slice(0,60)}`),p.rb.length>30&&(p.rb=p.rb.slice(-30)),p.ev=`${ie} · ${J}`,H&&g.b>0&&g.b%6===0){const U=Math.floor(g.b/6),ee=p.co.slice(),K=ee.length>=6&&G(p.cor)===0;if(K&&v&&(v.m+=1),p.oh=p.oh||[],p.oh.push({i:p.inn,k:y,o:U,b:O,r:G(p.cor),w:G(p.cow),m:K?1:0,t:g.r,wt:g.w,c:ee.slice(0,14)}),p.str&&p.nstr){const R=p.str;p.str=p.nstr,p.nstr=R}p.co=[],p.cor=0,p.cow=0,p.oc=1}return p.ts=Date.now(),p}function Th(e,{striker:t="",nonStriker:n="",bowler:r=""}={}){const a=_t(e),i=qe(a.bat),s=a.s[i];(a.pt.r>0||a.pt.b>0)&&(a.str||a.nstr)&&(a.ph=a.ph||[],a.ph.push({i:a.inn,k:i,w:s.w+1,b1:a.pt.b1||a.str||"Batter 1",b2:a.pt.b2||a.nstr||"Batter 2",r:a.pt.r,b:a.pt.b})),a.co.length>0&&(a.oh=a.oh||[],a.oh.push({i:a.inn,k:i,o:Math.floor(s.b/6)+1,b:a.bwl||"Bowler",r:G(a.cor),w:G(a.cow),m:0,t:s.r,wt:s.w,c:a.co.slice(0,14)}));const o=Pn(i),l=s.r;return a.inn=2,a.bat=o==="R"?"RDM":"OPP",a.tgt=l+1,a.co=[],a.cor=0,a.cow=0,a.oc=0,a.str=oe(t),a.nstr=oe(n),a.bwl=oe(r),a.pt={r:0,b:0,b1:a.str,b2:a.nstr},a.str&&st(a,o,a.str),a.nstr&&st(a,o,a.nstr),a.bwl&&ii(a,i,a.bwl),a.ev=`2nd Innings started · Target ${a.tgt}`,a.ts=Date.now(),a}function sa(e){return G(e==null?void 0:e.wd)+G(e==null?void 0:e.nb)+G(e==null?void 0:e.b)+G(e==null?void 0:e.lb)+G(e==null?void 0:e.p)}function Nh(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bt[a]||[],o=e.s[a];if(!(s.length>0||o.r>0||o.b>0))return;const c=qe(e.bat),d=s.map(p=>{const y=p.b>0?(p.r/p.b*100).toFixed(1):"0.0",$=c===a&&e.str&&p.n.toLowerCase()===e.str.toLowerCase()?"*":"";return`${p.n}${$} — ${p.r} (${p.b}b, ${p.f4}×4, ${p.f6}×6, SR ${y}) [${p.out}]`}),u=sa(o.x),h=o.x.p?`, Pen ${o.x.p}`:"";d.push(`Extras: ${u} (Wd ${o.x.wd}, Nb ${o.x.nb}, B ${o.x.b}, Lb ${o.x.lb}${h})`),n.push(`[${i} BATTING]
${d.join(`
`)}`)};return r("R","RDM"),r("O",t.toUpperCase()),n.join(`

`).slice(0,7900)}function Lh(e,t="Opponent"){const n=[],r=(a,i)=>{const s=e.bw[a]||[];if(!s.length)return;const o=s.map(l=>{const c=De(l.b),d=l.b>0?(l.r/(l.b/6)).toFixed(2):"0.00";return`${l.n} — ${c}-${l.m}-${l.r}-${l.w} (Econ ${d})`});n.push(`[${i} BOWLING]
${o.join(`
`)}`)};return r("O",t.toUpperCase()),r("R","RDM"),n.join(`

`).slice(0,7900)}function Bh(e,t="Opponent"){var r,a;const n=[];return(r=e.fw.R)!=null&&r.length&&n.push(`[RDM FOW]
${e.fw.R.join(`
`)}`),(a=e.fw.O)!=null&&a.length&&n.push(`[${t.toUpperCase()} FOW]
${e.fw.O.join(`
`)}`),n.join(`

`).slice(0,3900)}function Dh(e){var i,s,o;const t=[];(e.str||e.nstr)&&t.push(`${e.str||"Batter 1"} & ${e.nstr||"Batter 2"}: ${e.pt.r} (${e.pt.b} balls)`),e.ev&&t.push(e.ev);const n=t.join(`
`),r=_t(e);let a=JSON.stringify(r);for(;n.length+a.length+18>3820&&r.rb.length>6;)r.rb.shift(),a=JSON.stringify(r);if(n.length+a.length+18>3820&&((i=r.oh)==null?void 0:i.length)>12){for(let l=0;l<r.oh.length-8;l++)(o=(s=r.oh[l])==null?void 0:s.c)!=null&&o.length&&(r.oh[l].c=[]);a=JSON.stringify(r)}return n.length+a.length+18>3850&&(r.rb=r.rb.slice(-4),a=JSON.stringify(r)),`${n?n+`
`:""}[[RDM_LIVE:${a}]]`.slice(0,3980)}function rs(e={},t,{complete:n=!1,result:r="",margin:a="",potm:i=""}={}){const s=oe(e.opponent,"Opponent"),o=t.s.R,l=t.s.O,c=sa(o.x),d=sa(l.x),u={overs:t.ov,matchStatus:n?"COMPLETED":"LIVE",status:n?"RESULT":"LIVE",ourScore:`${o.r}/${o.w}`,ourOvers:De(o.b),ourWickets:o.w,ourExtras:c,oppScore:`${l.r}/${l.w}`,oppOvers:De(l.b),oppWickets:l.w,oppExtras:d,batting:Nh(t,s),bowling:Lh(t,s),fow:Bh(t,s),partnerships:Dh(t),updatedMs:Date.now()};if(t.tw&&(u.tossWinner=t.tw==="OPP"?"OPPONENT":"RDM"),t.td&&(u.tossDecision=t.td==="BOWL"?"BOWLING":"BATTING"),n){let h=oe(r),p=oe(a);h||(o.r>l.r?(h="RDM WON",p||(p=qe(t.bat)==="R"?`by ${Math.max(1,10-o.w)} wicket${10-o.w===1?"":"s"}`:`by ${o.r-l.r} run${o.r-l.r===1?"":"s"}`)):l.r>o.r?(h="RDM LOST",p||(p=qe(t.bat)==="O"?`by ${Math.max(1,10-l.w)} wicket${10-l.w===1?"":"s"}`:`by ${l.r-o.r} run${l.r-o.r===1?"":"s"}`)):h="TIE"),u.result=h,p&&(u.margin=p),i!==void 0&&(u.potm=oe(i))}return u}function Vt(e={}){var U,ee,K,R,T,V;const t=oe(e.opponent,"Opponent"),n=Zo(e),r=Math.max(1,G((n==null?void 0:n.ov)??e.overs,20)||20),a=r*6,i=aa(e.ourScore,e.ourWickets),s=aa(e.oppScore,e.oppWickets),o=n?n.s.R:{r:i.runs,w:i.wickets,b:ra(e.ourOvers),x:{wd:G(e.ourExtras),nb:0,b:0,lb:0,p:0}},l=n?n.s.O:{r:s.runs,w:s.wickets,b:ra(e.oppOvers),x:{wd:G(e.oppExtras),nb:0,b:0,lb:0,p:0}},c=n?qe(n.bat):o.b>0&&l.b===0?"R":l.b>0&&o.b===0?"O":"R",d=c==="R"?o:l,u=c==="R"?l:o,h=(n==null?void 0:n.inn)||(o.b>0&&l.b>0?2:1),p=(n==null?void 0:n.tgt)||(h===2&&u.r>0?u.r+1:0),y=c==="R"?"RDM":t,$=c==="R"?t:"RDM",g=d.b>0?d.r/(d.b/6):0,w=Math.max(0,a-d.b),k=Math.max(0,10-d.w);let v=0,A=0,P="",N="",j="neutral",M=50,C=d.b>0?Math.round(g*r):r*8;C=Math.max(d.r,C);const D=a>0?d.b/a:0,H=D<=.3?"Powerplay":D<=.75?"Middle Overs":"Death Overs";if(h===2&&p>0)if(v=Math.max(0,p-d.r),A=w>0?v/(w/6):v>0?99.99:0,v===0)P=`${y} reached the target of ${p}!`,N=`${y} Winning Target Achieved`,j=c==="R"?"win":"loss",M=c==="R"?98:2;else if(w===0||k===0)P=`${$} defend ${p-1} · Short by ${v} run${v===1?"":"s"}`,N=`${$} Ahead at Close`,j=c==="R"?"loss":"win",M=c==="R"?5:95;else{P=`${y} need ${v} run${v===1?"":"s"} from ${w} ball${w===1?"":"s"} · RRR ${A.toFixed(2)}`;const Q=(g||A)-A,Z=(k-5)*4.5,ae=Math.max(6,Math.min(94,Math.round(50+Q*9+Z)));M=c==="R"?ae:100-ae,A<=6.5&&k>=5?(N=`${y} in Control · Easy Chase`,j=c==="R"?"win":"loss"):Q>=.75&&k>=4?(N=`${y} Ahead of Required Rate`,j=c==="R"?"win":"loss"):A>12||k<=2?(N=`${$} on Top · Steep Ask (${A.toFixed(2)} RPO)`,j=c==="R"?"loss":"win"):(N=`Tight Finish · ${A.toFixed(2)} RPO Required`,j="neutral")}else{P=`${y} ${d.r}/${d.w} (${De(d.b)} / ${r} ov) · Proj ${C}`;const Z=(g||0)-7.5,ae=Math.max(15,Math.min(85,Math.round(50+Z*5+(k-6)*3)));M=c==="R"?ae:100-ae,g>=9&&k>=5?(N=`${H} Acceleration · Projected ${C}`,j=c==="R"?"win":"loss"):d.w>=5&&D<.6?(N=`Rebuilding Under Pressure · ${k} wkts left`,j=c==="R"?"loss":"win"):(N=`${H} · Current Rate ${g.toFixed(2)} RPO`,j="neutral")}const _=((n==null?void 0:n.rb)||[]).map(Q=>{const Z=String(Q).split("|");return{over:Z[0]||"",code:Z[1]||"",batter:Z[2]||"",bowler:Z[3]||"",text:Z[4]||""}}),q=Q=>{const ae=String(Q||"").toLowerCase().match(/(\d+)/);return ae?Number(ae[1]):0},re=_.slice(-6),E=_.slice(-12),B=re.reduce((Q,Z)=>Q+q(Z.code),0),L=E.reduce((Q,Z)=>Q+q(Z.code),0),ne=re.filter(Q=>Q.code.startsWith("W")).length,ie=((ee=(U=n==null?void 0:n.bt)==null?void 0:U[c])==null?void 0:ee.find(Q=>Q.n.toLowerCase()===(n.str||"").toLowerCase()))||null,b=((R=(K=n==null?void 0:n.bt)==null?void 0:K[c])==null?void 0:R.find(Q=>Q.n.toLowerCase()===(n.nstr||"").toLowerCase()))||null,F=Pn(c),O=((V=(T=n==null?void 0:n.bw)==null?void 0:T[F])==null?void 0:V.find(Q=>Q.n.toLowerCase()===(n.bwl||"").toLowerCase()))||null,X=(n==null?void 0:n.oh)||[],Y=X.length?X[X.length-1]:null,J=!!(n&&n.oc&&d.b>0&&d.b%6===0);return{hasLiveState:!!n,live:n,oversLimit:r,maxBalls:a,innings:h,batKey:c,battingTeam:y,bowlingTeam:$,rSide:o,oSide:l,ourDisplay:`${o.r}/${o.w} (${De(o.b)} ov)`,oppDisplay:`${l.r}/${l.w} (${De(l.b)} ov)`,crr:g,crrText:g.toFixed(2),rrr:A,rrrText:A>0?A.toFixed(2):"—",target:p,runsNeeded:v,ballsRemaining:w,wicketsInHand:k,projectedScore:C,phase:H,equation:P,verdict:N,tone:j,rdmMomentumPct:M,oppMomentumPct:100-M,thisOver:(n==null?void 0:n.co)||[],thisOverRuns:(n==null?void 0:n.cor)||0,overJustCompleted:J,lastCompletedOver:Y,overHistory:X,partnershipsHistory:(n==null?void 0:n.ph)||[],recentBalls:_,last6Runs:B,last6Wkts:ne,last12Runs:L,partnership:(n==null?void 0:n.pt)||{r:0,b:0},lastEvent:(n==null?void 0:n.ev)||"",strikerRow:ie,nonStrikerRow:b,bowlerRow:O,batters:(n==null?void 0:n.bt)||{R:[],O:[]},bowlers:(n==null?void 0:n.bw)||{R:[],O:[]},fow:(n==null?void 0:n.fw)||{R:[],O:[]}}}function Ih(e,t="Opponent"){var B;const n=Array.isArray(e==null?void 0:e.overHistory)?e.overHistory.slice():[],r=e==null?void 0:e.live,a=(e==null?void 0:e.batKey)||"R",i=a==="R"?e.rSide:e.oSide,s=n.map(L=>({...L}));r&&((B=r.co)!=null&&B.length)&&s.push({i:r.inn,k:a,o:Math.floor(i.b/6)+1,b:r.bwl||"Bowler",r:G(r.cor),w:G(r.cow),m:0,t:i.r,wt:i.w,c:r.co});const o=s.filter(L=>L.k==="R").sort((L,ne)=>L.o-ne.o),l=s.filter(L=>L.k==="O").sort((L,ne)=>L.o-ne.o);if(!o.length&&!l.length)return'<div class="emptyState">Complete an over or log deliveries to unlock Over-by-Over Manhattan &amp; Run Comparison Worm charts.</div>';const c=l.length&&o.length?a==="O"?l:o:o.length?o:l,d=c===o?"RDM":t,u=Math.max(12,...c.map(L=>L.r)),h=520,p=158,y=28,$=24,g=16,w=h-y-12,k=p-$-g,v=Math.max(12,Math.min(34,w/Math.max(1,c.length))),A=Math.max(3,Math.min(8,v*.22)),P=Math.max(8,v-A),N=c.map((L,ne)=>{const ie=y+ne*v+A*.5,b=Math.max(2,L.r/u*k),F=g+k-b,O=L.w>0?"#dc2626":c===o?"#1D4ED8":"#0f766e",X=L.w>0?`<circle cx="${(ie+P/2).toFixed(1)}" cy="${Math.max(7,F-6).toFixed(1)}" r="4" fill="#dc2626" /><text x="${(ie+P/2).toFixed(1)}" y="${Math.max(10,F-3.5).toFixed(1)}" text-anchor="middle" font-size="6.5" fill="#fff" font-weight="700">${L.w}</text>`:"";return`
      <rect x="${ie.toFixed(1)}" y="${F.toFixed(1)}" width="${P.toFixed(1)}" height="${b.toFixed(1)}" rx="3" fill="${O}" opacity="0.9"></rect>
      <text x="${(ie+P/2).toFixed(1)}" y="${(g+k+13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65">${L.o}</text>
      ${X}
    `}).join(""),j=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Manhattan · Runs Per Over (${d})</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">Red bar = Wicket in over</span>
      </div>
      <svg viewBox="0 0 ${h} ${p}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Runs per over chart">
        <line x1="${y}" y1="${g}" x2="${y}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${y}" y1="${g+k}" x2="${h-8}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${y-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${u}</text>
        <text x="${y-4}" y="${g+k*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(u/2)}</text>
        <text x="${y-4}" y="${g+k}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${N}
      </svg>
    </div>
  `,M=Math.max(1,...o.map(L=>L.o),...l.map(L=>L.o)),C=Math.max(20,...o.map(L=>L.t),...l.map(L=>L.t)),D=L=>{if(!L.length)return"";const ne=[[y,g+k]];return L.forEach(ie=>{const b=y+ie.o/M*(w-8),F=g+k-ie.t/C*k;ne.push([b,F])}),ne.map(ie=>`${ie[0].toFixed(1)},${ie[1].toFixed(1)}`).join(" ")},H=D(o),_=D(l),q=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:0.8rem;color:var(--brand-text);">Run Progression Worm</strong>
        <span style="font-size:0.7rem;color:var(--ink-muted);">
          ${o.length?'<span style="color:#1D4ED8;font-weight:700;">● RDM</span>':""}
          ${l.length?' <span style="color:#0f766e;font-weight:700;margin-left:8px;">● '+t+"</span>":""}
        </span>
      </div>
      <svg viewBox="0 0 ${h} ${p}" style="width:100%;height:auto;display:block;color:var(--ink-secondary);" role="img" aria-label="Run comparison worm chart">
        <line x1="${y}" y1="${g}" x2="${y}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <line x1="${y}" y1="${g+k}" x2="${h-8}" y2="${g+k}" stroke="currentColor" stroke-opacity="0.2"/>
        <text x="${y-4}" y="${g+8}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${C}</text>
        <text x="${y-4}" y="${g+k*.5+3}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">${Math.round(C/2)}</text>
        <text x="${y-4}" y="${g+k}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.65">0</text>
        ${H?`<polyline fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round" points="${H}"/>`:""}
        ${_?`<polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="${H?"5 3":""}" points="${_}"/>`:""}
      </svg>
    </div>
  `,E=`
    <div class="scorerPanelBox" style="padding:10px 12px;">
      <strong style="display:block;font-size:0.8rem;margin-bottom:6px;color:var(--brand-text);">Over-by-Over Breakdown</strong>
      <div class="stackList">
        ${[...s].reverse().map(L=>`
          <div class="listRowItem" style="align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="min-width:90px;">
              <strong style="font-size:0.78rem;">${L.k==="R"?"RDM":t} · Ov ${L.o}</strong>
              <span style="display:block;font-size:0.7rem;color:var(--ink-muted);">${L.b||"Bowler"} · ${L.r}r, ${L.w}w</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;flex:1;">
              ${(L.c||[]).map(ne=>`<span class="ballChip ${ne.startsWith("W")?"is-wicket":ne==="4"?"is-four":ne==="6"?"is-six":/wd|nb|b|lb|pen/i.test(ne)?"is-extra":""}">${ne}</span>`).join("")}
            </div>
            <strong class="num" style="font-size:0.78rem;">${L.t}/${L.wt}</strong>
          </div>
        `).join("")}
      </div>
    </div>
  `;return`${j}${q}${E}`}function Oh(e={},t=null){const n=t||Vt(e),r=oe(e.opponent,"Opponent"),a=[`🏏 *RDM vs ${r}*`,e.date||e.venueName||e.venue?`📅 ${[e.date,e.venueName||e.venue].filter(Boolean).join(" · ")}`:"","",`*Rehan Dominators Mahuawan:* ${n.ourDisplay}`,`*${r}:* ${n.oppDisplay}`,n.equation?`📊 ${n.equation}`:"",e.result?`🏆 *Result:* ${e.result}${e.margin?" "+e.margin:""}`:""],i=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.r-d.r).slice(0,3);a.push(`*${l} Top Bat:* `+c.map(d=>`${d.n} ${d.r}(${d.b})`).join(" · "))},s=(o,l)=>{if(!(o!=null&&o.length))return;const c=[...o].sort((d,u)=>u.w-d.w||d.r-u.r).slice(0,3);a.push(`*${l} Top Bowl:* `+c.map(d=>`${d.n} ${d.w}/${d.r} (${De(d.b)})`).join(" · "))};return i(n.batters.R,"RDM"),s(n.bowlers.O,r),i(n.batters.O,r),s(n.bowlers.R,"RDM"),a.filter(Boolean).join(`
`)}const S={screen:"public",portalMode:"public",portalPlayerId:null,publicTab:"home",matchesSubTab:"fixtures",matchesStatusFilter:"ALL",galleryAlbum:"ALL",squadQuery:"",squadFilter:"ALL",detailPlayerId:null,morePage:"news",adminTab:"overview",playerAuthTab:"password",playerAuthSelectedId:"RDM001",drawerOpen:!1,theme:Uh(),loginError:"",loginBusy:!1,playerLoginError:"",playerLoginBusy:!1,lastBackPressAt:0},de=[];function el(){return{screen:S.screen,publicTab:S.publicTab,matchesSubTab:S.matchesSubTab,detailPlayerId:S.detailPlayerId,morePage:S.morePage,adminTab:S.adminTab,playerAuthSelectedId:S.playerAuthSelectedId}}function Fh(e,t){return e&&t&&e.screen===t.screen&&e.publicTab===t.publicTab&&e.matchesSubTab===t.matchesSubTab&&e.detailPlayerId===t.detailPlayerId&&e.morePage===t.morePage&&e.adminTab===t.adminTab&&e.playerAuthSelectedId===t.playerAuthSelectedId}function Bt(e){return e.screen==="playerDetail"&&e.detailPlayerId?`#player-${e.detailPlayerId}`:e.screen==="subpage"?`#section-${e.morePage}`:e.screen==="playerPortal"&&S.portalPlayerId?`#portal-${S.portalPlayerId}`:e.screen==="playerAuth"?"#player-login":e.screen==="portalAuth"?"#portal-verify":e.screen==="admin"?`#admin-${e.adminTab}`:`#${e.publicTab||"home"}`}function si(e){S.screen=e.screen,S.publicTab=e.publicTab||"home",S.matchesSubTab=e.matchesSubTab||"fixtures",S.detailPlayerId=e.detailPlayerId||null,S.morePage=e.morePage||"news",S.adminTab=e.adminTab||"overview",e.playerAuthSelectedId&&(S.playerAuthSelectedId=e.playerAuthSelectedId),S.drawerOpen=!1,z(),window.scrollTo({top:0,behavior:"auto"})}function ce(e,{push:t=!0,replace:n=!1}={}){if(e.screen==="admin"&&(ke()||(e={...e,screen:"portalAuth"})),e.screen==="playerPortal"){const i=e.portalPlayerId||S.portalPlayerId||Qe();!i||!St(i)?e={screen:"playerAuth",playerAuthSelectedId:i||S.playerAuthSelectedId||"RDM001"}:(S.portalMode="player",S.portalPlayerId=i)}e.screen,e.screen;const r={...el(),...e},a=de[de.length-1];if(!Fh(a,r)){if(n&&de.length>0){de[de.length-1]=r;try{window.history.replaceState({rdmIdx:de.length-1},"",Bt(r))}catch{}}else if(t||de.length===0){de.push(r),de.length>24&&de.shift();try{window.history.pushState({rdmIdx:de.length-1},"",Bt(r))}catch{}}}si(r)}function Ye(e){S.drawerOpen=!!e;const t=document.getElementById("drawerOverlay");if(t){const n=t.querySelector(".drawerPanel");n&&(n.style.transform=""),t.classList.remove("dragging"),t.classList.toggle("open",S.drawerOpen),t.setAttribute("aria-hidden",S.drawerOpen?"false":"true")}else z()}function tl(){if(ft())return Cs(),!0;if(S.drawerOpen)return Ye(!1),!0;if(de.length>1){de.pop();const e=de[de.length-1];try{window.history.replaceState({rdmIdx:de.length-1},"",Bt(e))}catch{}return si(e),!0}return!1}function Uh(){try{const e=localStorage.getItem("rdm-app-theme")||"crimson",t=da(e);return t!==e&&localStorage.setItem("rdm-app-theme",t),t}catch{return"crimson"}}function qh(e){return cs(e).label}function tn(e){const t=da(e);S.theme=t,document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem("rdm-app-theme",t)}catch{}ps(t),z()}function ye(){return m.brandLogo||W.logoPath}function rr(){return Ne(m.apkDownloadUrl)||W.apkDownloadUrl}function Hh(){return Ne(m.apkReleasesUrl)||W.apkReleasesUrl}function ar(){return String(m.nativeVersionName||m.appVersion||fe.versionName||W.appVersion||"1.3.1").replace(/^v/i,"")}function zt(e){const t=la(e,ye()),n=t===ye()||t===W.logoPath;return{src:t,cls:n?"avatarCircle is-crest":"avatarCircle is-photo"}}function Xe(e){return{home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',squad:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',matches:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',gallery:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',more:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>'}[e]||""}function br(e){return{home:Xe("home"),squad:Xe("squad"),matches:Xe("matches"),gallery:Xe("gallery"),more:Xe("more"),xi:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',records:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',tournaments:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 15.5 15.5"/><path d="M15.5 8.5 8.5 15.5"/></svg>',honours:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',news:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>',updates:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',socials:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',about:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',alerts:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',download:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>'}[e]||""}function et({title:e="RDM Official",showBack:t=!1,showPublicNav:n=!0,rightActionHtml:r=""}){const a=[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]],i=t?`<button type="button" class="menuCircleBtn" id="btnStepBack" aria-label="Go back">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
       </button>`:`<button type="button" class="menuCircleBtn" id="btnOpenDrawer" aria-label="Open team menu">
         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
       </button>`,o=`<button type="button" class="topAlertBtn" id="btnOpenAlerts" aria-label="Alerts &amp; Permissions"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>${Ms()>0?'<span class="topAlertDot" aria-hidden="true"></span>':""}</button>`,c=r?`${o}${r}`:`${o}<button type="button" class="topThemeBtn" id="topThemeBtn" data-pick-theme="1" aria-label="Change theme"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/></svg></button>`;return`
    <header class="topBar">
      <div class="topBarInner">
        <div class="topLeftGroup">
          ${i}
          <button type="button" class="topBrand" id="btnBrandHome" aria-label="RDM Official Home">
            <img src="${f(ye())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            <span class="topBrandText">${f(e)}</span>
          </button>
        </div>
        ${n?`
          <nav class="topDesktopNav" aria-label="Primary navigation">
            ${a.map(([d,u])=>`
              <button type="button" class="topNavLink ${S.screen==="public"&&S.publicTab===d?"active":""}" data-public-tab="${d}">${u}</button>
            `).join("")}
          </nav>
        `:"<div></div>"}
        ${c?`<div class="topBarActions">${c}</div>`:""}
      </div>
    </header>
  `}function Wh(){const e=[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"],["download","Get Android App"]],t=Ss(),n=`<button type="button" class="btnPrimary btnSm btnFull" id="btnOpenPlayerPortal">${t?`My Portal · ${f(x(t.name))}`:"Player Login"}</button>`,r=`<button type="button" class="btnSecondary btnSm btnFull" id="btnOpenAdminPortal">${ke()?"Open Admin Console":"Admin Panel"}</button>`;return`
    <div class="drawerOverlay ${S.drawerOpen?"open":""}" id="drawerOverlay" role="dialog" aria-modal="true" aria-hidden="${S.drawerOpen?"false":"true"}" aria-label="Team navigation menu">
      <aside class="drawerPanel" id="drawerPanel">
        <div class="drawerHeader">
          <div class="drawerBrandLockup">
            <img src="${f(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            <div>
              <strong>RDM Official</strong>
              <span>Cricket Team · Mahuawan, Bihar</span>
            </div>
          </div>
        </div>

        <div class="drawerBody">
          <div class="drawerGroupLabel">Team Sections</div>
          ${e.map(([a,i])=>`
            <button type="button" class="drawerNavBtn ${S.screen==="subpage"&&S.morePage===a?"active":""}" data-open-subpage="${a}">
              <span class="drawerNavLeft">
                <span class="drawerNavIcon" aria-hidden="true">${br(a)}</span>
                <span>${i}</span>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          `).join("")}
        </div>

        <div class="drawerFooter">
          <button type="button" class="btnSecondary btnSm btnFull" id="btnDrawerTheme">Theme · ${f(qh(S.theme))}</button>
          ${n}
          ${r}
        </div>
      </aside>
    </div>
  `}function ir(){const e=Ss();return`
    <footer class="webFooter">
      <div class="webFooterInner">
        <div class="webFooterBrand">
          <img src="${f(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
          <div>
            <strong>${f(x(W.orgName))}</strong>
            <span>${f(W.location)} · Est. ${f(W.founded)}</span>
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
          <button type="button" class="webFooterLink" data-ext-url="${f(W.captainContactUrl)}">WhatsApp Captain</button>
          ${`<button type="button" class="webFooterLink" id="btnFooterPlayerPortal">${e?"My Player Portal":"Player Login"}</button>`}
          <button type="button" class="webFooterLink" id="btnFooterAdminPortal">Admin Panel</button>
        </div>
      </div>
    </footer>
  `}function nl(e="player"){const t=e==="admin";return`
    <footer class="portalSingleFooter" aria-label="${t?"Admin Console Footer":"Player Profile Footer"}">
      <div class="portalSingleFooterInner">
        <div class="portalSingleFooterBrand">
          <img src="${f(ye())}" alt="RDM Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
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
  `}function Vh(){return`
    <nav class="bottomNav" aria-label="Mobile navigation">
      <div class="bottomNavGrid">
        ${[["home","Home"],["squad","Squad"],["matches","Matches"],["gallery","Gallery"],["more","More"]].map(([t,n])=>`
          <button type="button" class="navTabBtn ${S.screen==="public"&&S.publicTab===t?"active":""}" data-public-tab="${t}" aria-current="${S.screen==="public"&&S.publicTab===t?"page":"false"}">
            <span class="navIconPill">${Xe(t)}</span>
            <span>${n}</span>
          </button>
        `).join("")}
      </div>
    </nav>
  `}function rl(e,{compact:t=!1}={}){if(!e||!e.match)return`
      <article class="spotlightCard">
        <span class="spotlightKicker">Best Match Spotlight</span>
        <h3 class="spotlightTitle">No Completed Match Logged Yet</h3>
        <p class="spotlightMeta">Once match scorecards or results are recorded, RDM's standout match will be highlighted here automatically.</p>
        <div class="spotlightActions">
          <button type="button" class="btnSecondary btnSm" data-public-tab="matches">Open Match Centre</button>
        </div>
      </article>
    `;const n=e.match,r=[n.date,n.matchType,n.venueName||n.venue].filter(Boolean).map(x).join(" · "),a=[n.result,n.margin].filter(Boolean).map(x).join(" · ")||x(n.note||"Completed Match"),i=n.potm?Jo(n.potm,m.players):null,s=x(i?i.name:n.potm||""),o=vn((i==null?void 0:i.image)||"",ye()),l=n.potm?`
    <div class="spotlightPotmRow${i?" is-clickable":""}"${i?` role="button" tabindex="0" data-open-player="${f(i.id)}"`:""}>
      <div class="rdmPortraitWrap spotlightPotmPortrait">
        <img class="spotlightPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        ${gn(1,`Player of the Match: ${s}`)}
      </div>
      <div class="spotlightPotmMeta">
        ${ai("Player of the Match")}
        <strong>${f(s)}</strong>
        ${i!=null&&i.role?`<small>${f(x(i.role))}</small>`:""}
      </div>
    </div>
  `:"";return`
    <article class="spotlightCard">
      <div class="spotlightHeadRow">
        <div>
          <span class="spotlightKicker">Best Match · ${f(e.reason)}</span>
          <h3 class="spotlightTitle">RDM vs ${f(x(n.opponent||"Opponent"))}</h3>
        </div>
      </div>
      ${r?`<p class="spotlightMeta num">${f(r)}</p>`:""}
      ${l}
      ${n.ourScore||n.oppScore?`
        <div class="spotlightScoreStrip">
          <div class="spotlightScoreCell">
            <span>RDM Score</span>
            <strong class="num">${f(n.ourScore||"—")}${n.ourOvers?` (${f(n.ourOvers)} ov)`:""}</strong>
          </div>
          <div class="spotlightScoreCell">
            <span>${f(x(n.opponent||"Opponent"))}</span>
            <strong class="num">${f(n.oppScore||"—")}${n.oppOvers?` (${f(n.oppOvers)} ov)`:""}</strong>
          </div>
        </div>
      `:""}
      <p class="spotlightVerdict">${f(a)}</p>
      <div class="spotlightActions">
        <button type="button" class="btnSecondary btnSm" data-public-tab="matches">View Match Centre</button>
        ${t?"":'<button type="button" class="btnPrimary btnSm" data-compare-players="">Compare Players</button>'}
      </div>
    </article>
  `}function jh(){const e=Xo(m.matches),n=ri(m.players,m.stats,m.matches,m.achievements).bestPlayer;let r="";if(n){const a=vn(n.p.image,ye()),i=n.potmCount>0?gn(n.potmCount,`${n.potmCount}× Player of the Match`):"",s=n.potmCount>0?ai(`${n.potmCount}× Player of the Match`):"",o=Ue[n.p.id]||n.p.id;r=`
      <article class="spotlightCard">
        <span class="spotlightKicker">All-Time Best Performer · MVP</span>
        <div class="mvpHeroRow">
          <div class="rdmPortraitWrap mvpPortraitWrap" role="button" tabindex="0" data-open-player="${f(n.p.id)}">
            <img class="mvpAvatar avatarCircle ${a.isCrest?"is-crest":"is-photo"}" src="${f(a.src)}" alt="${f(n.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${i}
          </div>
          <div class="mvpIdentity">
            <small class="num">${f(n.p.id)} · ${f(o)} · ${f(String(n.mvpPoints))} MVP Pts</small>
            <h3 class="spotlightTitle">${f(x(n.p.name))}</h3>
            <b>${f(x(n.p.role))}</b>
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
          <button type="button" class="btnSecondary btnSm" data-open-player="${f(n.p.id)}">View Profile</button>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${f(n.p.id)}">Compare Players</button>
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
        ${rl(e,{compact:!0})}
        ${r}
      </div>
    </section>
  `}function Gh(){const e=m.matches.find(h=>Fe(h)==="LIVE"),t=e||m.matches.find(h=>Fe(h)==="UPCOMING"),n=m.matches.find(h=>Fe(h)==="COMPLETED"),r=e||t||n,a=m.updates.find(h=>h.pinned)||m.updates[0],i=m.news.find(h=>h.pinned)||m.news[0],s=a||i,o=m.players.find(h=>h.id==="RDM001")||m.players[0],l=m.players.find(h=>h.id==="RDM003"),c=m.players.find(h=>h.id==="RDM006"),d=[o,l,c].filter(Boolean),u=r?`
    <button type="button" class="heroMatchTicket" data-public-tab="matches">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">${e?"Live Matchday":t?"Next Fixture":"Latest Result"}</span>
        <span class="heroTicketMeta num">${f(r.date||"Scheduled")}${r.time?" · "+f(r.time):""}</span>
      </div>
      <div class="heroTicketTeams">RDM vs ${f(x(r.opponent||"Opponent"))}</div>
      <div class="heroTicketBottom">
        <span>${f(x(r.venueName||r.venue||W.locationLabel))}</span>
        <span class="heroTicketAction">Match Centre ›</span>
      </div>
    </button>
  `:`
    <button type="button" class="heroMatchTicket" data-open-subpage="records">
      <div class="heroTicketTop">
        <span class="heroTicketLabel">Season 2024–26</span>
        <span class="heroTicketMeta num">${m.honours.length} Honours</span>
      </div>
      <div class="heroTicketTeams">${f(x(W.motto))}</div>
      <div class="heroTicketBottom">
        <span>${f(W.locationLabel)}</span>
        <span class="heroTicketAction">Team Records ›</span>
      </div>
    </button>
  `;return`
    ${m.loadError?`<div class="infoBanner"><span>${f(m.loadError)}</span><button type="button" class="btnSecondary btnSm" id="btnRetrySync">Retry</button></div>`:""}

    <section class="heroBannerCard">
      <div class="heroPhotoLayer" aria-hidden="true">
        <img src="${f(W.heroImagePath)}" alt="" referrerPolicy="no-referrer">
      </div>
      <div class="heroBannerGrid">
        <div class="heroBannerInner">
          <div class="heroBannerTop">
            <div class="heroCrestBadge">
              <img src="${f(ye())}" alt="RDM Official Crest" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            </div>
            <div class="heroBannerCopy">
              <span class="heroEyebrow">Official Cricket Team · Est. ${f(W.founded)}</span>
              <h1 class="heroDisplayTitle">${f(x(W.orgName))}</h1>
              <p>${f(W.locationLabel)} · Limited Overs &amp; T20</p>
            </div>
          </div>
          <div class="heroBannerBottom">
            <div class="heroToolbarActions">
              <button type="button" class="heroPrimaryBtn" data-public-tab="squad">Explore Squad</button>
              <button type="button" class="heroGhostBtn" data-public-tab="matches">Match Centre</button>
            </div>
          </div>
        </div>
        ${u}
      </div>
    </section>

    <section class="kpiStripGrid" aria-label="Team overview metrics">
      <button type="button" class="kpiCardBtn is-featured" data-public-tab="squad">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Xe("squad")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.players.length}</strong>
          <span class="kpiLabel">Squad Players</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-open-subpage="honours">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${br("honours")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.honours.length}</strong>
          <span class="kpiLabel">Team Honours</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="matches">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Xe("matches")}</span>
          <span class="kpiArrow" aria-hidden="true">›</span>
        </div>
        <div class="kpiBottomBlock">
          <strong class="kpiValue num">${m.matches.length}</strong>
          <span class="kpiLabel">Matches</span>
        </div>
      </button>
      <button type="button" class="kpiCardBtn" data-public-tab="gallery">
        <div class="kpiTopRow">
          <span class="kpiIconBox" aria-hidden="true">${Xe("gallery")}</span>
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
          ${t||n?al(t||n):'<p class="sectionSub" style="margin-top:6px;">No upcoming match has been scheduled yet. Check back or contact team management.</p>'}
        </div>
      </article>

      <article class="surfaceCard">
        <div>
          <div class="sectionHeader" style="margin-bottom:12px;">
            <div>
              <span class="sectionKicker">Official Dispatch</span>
              <h2 class="sectionTitle">${s?f(x(s.title||"Team Update")):"Team Announcements"}</h2>
            </div>
            <button type="button" class="btnGhost btnSm" data-open-subpage="updates">All Updates ›</button>
          </div>
          ${s?`
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(x(s.text||""))}</p>
            ${s.date?`<p class="sectionSub num" style="margin-top:8px;">Published ${f(s.date)}</p>`:""}
          `:'<p class="sectionSub">Official news, fixtures, and team notices appear here when posted by team management.</p>'}
        </div>
        ${a!=null&&a.url&&Ne(a.url)?`
          <div class="equalBtnGrid" style="margin-top:14px;">
            <button type="button" class="btnSecondary btnSm" data-ext-url="${f(Ne(a.url))}">Open Link</button>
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
        ${d.map(h=>{const p=zt(h.image),y=Ue[h.id]||h.id;return`
            <button type="button" class="leaderCard" data-open-player="${f(h.id)}">
              <div class="leaderCardTop">
                <img class="${p.cls}" src="${f(p.src)}" alt="${f(h.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
                <span class="metaCode">${f(h.jersey?"#"+h.jersey:y)}</span>
              </div>
              <div class="leaderCardBody">
                <div class="leaderCardMeta">${f(x(h.role))}</div>
                <div class="leaderCardTitle">${f(x(h.name))}</div>
                ${h.detail?`<div class="leaderCardSub">${f(x(h.detail))}</div>`:""}
              </div>
            </button>
          `}).join("")}
      </div>
    </section>

    ${jh()}
  `}function sr(e){const t=String(e||"").trim(),n=t.toUpperCase();let r="ballChip num";return n.startsWith("W")?r+=" is-wicket":n==="6"||n.includes("+6")?r+=" is-six":n==="4"||n.includes("+4")?r+=" is-four":/(WD|NB|LB|B)$/i.test(t)&&(r+=" is-extra"),`<span class="${r}">${f(t)}</span>`}function al(e){var h,p,y,$,g,w;const t=Fe(e),n=t==="LIVE",r=x(e.matchStatus||e.status||"Match"),a=[e.date,e.time,e.venueName||e.venue].filter(Boolean).map(x).join(" · "),i=e.potm?Jo(e.potm,m.players):null,s=x(i?i.name:e.potm||""),o=i?vn(i.image,ye()):null,l=n||e.ourScore||e.oppScore||e.batting||e.bowling||e.partnerships?Vt(e):null,c=!!(e._docId&&(n||l!=null&&l.hasLiveState||e.ourScore||e.oppScore||e.batting||e.bowling)),d=!!(ke()&&e._docId&&(n||t==="UPCOMING")),u=l&&(n||l.hasLiveState)?`
    <div class="liveStrategyBanner ${l.tone==="win"?"is-win":l.tone==="loss"?"is-loss":""}">
      <div class="liveStrategyEquation">${f(l.equation)}</div>
      <div class="liveStrategyVerdict">CRR ${f(l.crrText)}${l.target>0?` · RRR ${f(l.rrrText)}`:` · ${f(l.phase)}`} · ${f(l.verdict)}</div>
    </div>
    ${n?`
      <div class="liveCreaseRow">
        <div class="liveCreaseCell">
          <span>Striker *</span>
          <strong>${f(((h=l.live)==null?void 0:h.str)||((p=l.strikerRow)==null?void 0:p.n)||"TBA")}</strong>
          <small>${l.strikerRow?`${l.strikerRow.r} (${l.strikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Non-Striker</span>
          <strong>${f(((y=l.live)==null?void 0:y.nstr)||(($=l.nonStrikerRow)==null?void 0:$.n)||"TBA")}</strong>
          <small>${l.nonStrikerRow?`${l.nonStrikerRow.r} (${l.nonStrikerRow.b})`:"—"}</small>
        </div>
        <div class="liveCreaseCell">
          <span>Bowler</span>
          <strong>${f(((g=l.live)==null?void 0:g.bwl)||((w=l.bowlerRow)==null?void 0:w.n)||"TBA")}</strong>
          <small>${l.bowlerRow?`${De(l.bowlerRow.b)}-${l.bowlerRow.m}-${l.bowlerRow.r}-${l.bowlerRow.w}`:"—"}</small>
        </div>
      </div>
      ${l.thisOver.length?`
        <div class="liveOverRow">
          <span class="liveOverLabel">This Over</span>
          ${l.thisOver.map(sr).join("")}
        </div>
      `:""}
    `:""}
  `:"";return`
    <div>
      <div class="matchCardHead">
        <strong>RDM vs ${f(x(e.opponent||"Opponent"))}</strong>
        ${n?'<span class="liveTagInline"><span class="liveStreamDot"></span>LIVE</span>':`<span class="matchStatusText">${f(r)}</span>`}
      </div>
      ${a?`<div class="num" style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px;">${f(a)}</div>`:""}
      ${e.ourScore||e.oppScore||n?`
        <div class="matchScoreRow num">
          <span>RDM: ${f(e.ourScore||"0/0")}${e.ourOvers?` (${f(e.ourOvers)})`:""}</span>
          <span>${f(x(e.opponent||"Opp"))}: ${f(e.oppScore||"0/0")}${e.oppOvers?` (${f(e.oppOvers)})`:""}</span>
        </div>
      `:""}
      ${u}
      ${e.result||e.note?`<p class="richText" style="margin:6px 0 0;font-size:0.84rem;color:var(--ink-secondary);">${f(x(e.result?`${e.result}${e.margin?" · "+e.margin:""}`:e.note))}</p>`:""}
      ${e.potm?i?`
        <div class="matchPotmCompact is-clickable" role="button" tabindex="0" data-open-player="${f(i.id)}">
          <div class="rdmPortraitWrap matchPotmPortrait">
            <img class="matchPotmAvatar avatarCircle ${o.isCrest?"is-crest":"is-photo"}" src="${f(o.src)}" alt="${f(s)} — Player of the Match" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${gn(1,`Player of the Match: ${s}`)}
          </div>
          <div class="matchPotmCompactMeta">
            ${ai("Player of the Match")}
            <strong>${f(s)}</strong>
          </div>
        </div>
      `:`<p style="margin:8px 0 0;font-size:0.8rem;font-weight:700;color:var(--brand-text);">Player of the Match: ${f(s)}</p>`:""}
      ${c||d?`
        <div class="liveActionBar">
          ${c?`<button type="button" class="${n?"btnPrimary":"btnSecondary"} btnSm" data-open-live-scorecard="${f(e._docId)}">${n?"Live Scorecard &amp; Strategy":"Full Scorecard"}</button>`:""}
          ${d?`<button type="button" class="btnSecondary btnSm" data-open-live-scorer="${f(e._docId)}">Live Scorer</button>`:""}
        </div>
      `:""}
    </div>
  `}function zh(){const e=S.squadQuery.trim().toLowerCase(),t=m.players.filter(n=>{const r=String(n.role||"").toUpperCase();return S.squadFilter==="ALL"||S.squadFilter==="LEADERS"&&(r.includes("CAPTAIN")||r.includes("KEEPER"))||S.squadFilter==="ALLROUNDER"&&r.includes("ALL-ROUNDER")||S.squadFilter==="BATSMAN"&&r.includes("BATSMAN")&&!r.includes("ALL-ROUNDER")?e?`${n.name} ${n.role} ${n.detail} ${n.id} ${Ue[n.id]||""} ${n.jersey||""}`.toLowerCase().includes(e):!0:!1});return`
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
      <input id="squadSearchInput" class="searchInput" type="search" placeholder="Search player name, role, or jersey..." value="${f(S.squadQuery)}">
    </div>

    <div class="filterRow">
      ${[["ALL","All Players"],["LEADERS","Leadership"],["ALLROUNDER","All-Rounders"],["BATSMAN","Batsmen"]].map(([n,r])=>`<button type="button" class="segTab ${S.squadFilter===n?"active":""}" data-squad-filter="${n}">${r}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="squadGrid">
        ${t.map(n=>{const r=Ue[n.id]||n.id,a=zt(n.image);return`
            <button type="button" class="playerCard" data-open-player="${f(n.id)}">
              <img class="playerCardAvatar ${a.cls}" src="${f(a.src)}" alt="${f(n.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
              <div class="playerCardBody">
                <span class="metaCode">${f(r)}${n.jersey?" · #"+f(n.jersey):""}</span>
                <h3>${f(x(n.name))}</h3>
                <div class="playerCardRole">${f(x(n.role))}</div>
                ${n.detail?`<div class="playerCardDetail">${f(x(n.detail))}</div>`:""}
              </div>
              <span class="chevron" aria-hidden="true">›</span>
            </button>
          `}).join("")}
      </div>
    `:'<div class="emptyState">No players match your current filter.</div>'}
  `}function Kh(e){const t=e.winPctNum===null?"":e.winPctNum>=50?" is-win":" is-loss",n=e.live>0?" is-live":"",r=e.totalFixtures>0?`${e.totalFixtures} Total Fixture${e.totalFixtures===1?"":"s"}`:"Synced with Firestore",a=[`${e.losses} Lost`];e.ties>0&&a.push(`${e.ties} Tied`),e.noResult>0&&a.push(`${e.noResult} NR`);const i=e.decided>0?`${e.wins} of ${e.decided} decided`:e.played>0?"No decided results yet":"Awaiting results",s=e.winPctNum===null?0:Math.min(100,Math.max(0,e.winPctNum)),o=e.live>0?`${e.live} Live`:String(e.upcoming),l=e.live>0?"Live & Upcoming":"Upcoming Fixtures",c=e.live>0?`${e.upcoming} Scheduled Next`:e.cancelled>0?`${e.cancelled} Cancelled`:"Scheduled Next",d=e.highestScore?e.highestScore.display:"—",u=e.highestScore?`vs ${x(e.highestScore.opponent||"Opponent")}`:"Awaiting scorecards",h=e.recentTrend,p=h.filter(A=>A.code==="W").length,y=h.filter(A=>A.code==="L").length,$=h.filter(A=>A.code==="T").length,g=h.length?`Win / Loss Trend · Last ${h.length} Match${h.length===1?"":"es"}`:"Win / Loss Trend · Recent Matches",w=h.length?`${p}W · ${y}L${$?` · ${$}T`:""} · Oldest → Latest`:"Synced from Firestore Matches",k=e.winStreak>0?"is-hot":"is-neutral",v=e.winStreak>0?`${e.winStreak}W`:e.decided>0?"0":"—";return`
    <div id="matchSummary" class="matchSummaryStrip">
      <div class="matchSummaryItem">
        <strong class="num">${e.played}</strong>
        <span>Total Matches Played</span>
        <small class="matchSummarySub">${f(r)}</small>
      </div>
      <div class="matchSummaryItem${e.wins>0?" is-win":""}">
        <strong class="num">${e.wins}</strong>
        <span>Matches Won</span>
        <small class="matchSummarySub">${f(a.join(" · "))}</small>
      </div>
      <div class="matchSummaryItem${t}">
        <strong class="num">${f(e.winPctText)}</strong>
        <span>Win Percentage</span>
        <div class="matchSummaryBar" aria-hidden="true"><i style="width:${s}%"></i></div>
        <small class="matchSummarySub">${f(i)}</small>
      </div>
      <div class="matchSummaryItem${n}">
        <strong class="num">${f(o)}</strong>
        <span>${l}</span>
        <small class="matchSummarySub">${f(c)}</small>
      </div>
      <div class="matchSummaryItem">
        <strong class="num">${f(d)}</strong>
        <span>Highest Team Score</span>
        <small class="matchSummarySub">${f(u)}</small>
      </div>
      <div class="matchSummaryFormRow">
        <div class="matchTrendHead">
          <div class="matchTrendMeta">
            <span>${f(g)}</span>
            <small class="matchSummarySub">${f(w)}</small>
          </div>
          <div class="matchTrendAside">
            <div class="matchWinStreakBadge ${k}" title="Current consecutive RDM wins from latest completed matches">
              <span>Win Streak</span>
              <strong class="num">${f(v)}</strong>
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
  `}function Yh(){let e="";if(S.matchesSubTab==="fixtures"){const t=Yo(m.matches),n=Xo(m.matches),r=[["ALL","All",t.totalFixtures],["UPCOMING","Upcoming",t.upcoming],["LIVE","Live",t.live],["COMPLETED","Completed",t.played]],a=m.matches.filter(i=>{const s=Fe(i);return S.matchesStatusFilter==="ALL"||s===S.matchesStatusFilter});e=`
      ${Kh(t)}
      ${n?`<div style="margin-bottom:4px;">${rl(n,{compact:!1})}</div>`:""}
      ${m.matches.length?`
        <div class="filterRow filterRowAuto">
          ${r.map(([i,s,o])=>`<button type="button" class="segTab ${S.matchesStatusFilter===i?"active":""}" data-matches-status-filter="${i}">${s} (${o})</button>`).join("")}
        </div>
      `:""}
      ${a.length?`<div class="stackList">${a.map(i=>`<article class="surfaceCard">${al(i)}</article>`).join("")}</div>`:`<div class="emptyState">${m.matches.length?"No matches in this category.":"No fixtures or match results added yet."}</div>`}
    `}else S.matchesSubTab==="xi"?e=il():e=sl();return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Schedule &amp; Results</span>
        <h2 class="sectionTitle">Matches Centre</h2>
      </div>
    </div>
    <div class="filterRow">
      ${[["fixtures","Fixtures"],["xi","Playing XI"],["tournaments","Tournaments"]].map(([t,n])=>`<button type="button" class="segTab ${S.matchesSubTab===t?"active":""}" data-matches-sub="${t}">${n}</button>`).join("")}
    </div>
    ${e}
  `}function il(){return m.lineups.length?`<div class="stackList">${m.lineups.map(e=>`
    <article class="surfaceCard">
      <h3 style="margin:0 0 4px;font-size:1.25rem;">${f(x(e.title||"Playing XI"))}</h3>
      ${e.match?`<p style="margin:0 0 10px;font-size:0.8125rem;color:var(--ink-muted);">${f(x(e.match))}</p>`:""}
      <div class="xiGrid num">
        ${(e.players||[]).map((t,n)=>{const r=m.players.find(i=>i.id===t),a=`${n+1}. ${x((r==null?void 0:r.name)||t)}`;return r?`<button type="button" class="xiPlayerBtn" data-open-player="${f(t)}">${f(a)}</button>`:`<div style="padding:6px 8px;">${f(a)}</div>`}).join("")}
      </div>
      ${(e.subs||[]).length?`
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--ink-muted);">
          Substitutes: ${e.subs.map(t=>{var n;return f(x(((n=m.players.find(r=>r.id===t))==null?void 0:n.name)||t))}).join(" · ")}
        </p>
      `:""}
    </article>
  `).join("")}</div>`:'<div class="emptyState">No Playing XI published yet.</div>'}function sl(){return m.tournaments.length>0||m.records.length>0||m.opponents.length>0?`
    <div class="stackList">
      ${m.tournaments.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(x(t.status||"Tournament"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(x(t.name||"Tournament"))}</h3>
          <p class="sectionSub num">${[t.season,t.position,t.venueName||t.venue].filter(Boolean).map(x).join(" · ")}</p>
          ${t.fixtures?`<p class="richText" style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);">${f(t.fixtures)}</p>`:""}
        </article>
      `).join("")}
      ${m.records.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">${f(x(t.season||"Team Record"))}</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">${f(x(t.title||"Record"))}</h3>
          <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(x(t.value||""))}${t.player?" · "+f(x(t.player)):""}</p>
        </article>
      `).join("")}
      ${m.opponents.map(t=>`
        <article class="surfaceCard">
          <span class="sectionKicker">Head-to-Head</span>
          <h3 style="margin:0 0 4px;font-size:1.22rem;">RDM vs ${f(x(t.name||"Opponent"))}</h3>
          <p class="sectionSub num">${Number(t.played||0)} Played · ${Number(t.won||0)} Won · ${Number(t.lost||0)} Lost</p>
        </article>
      `).join("")}
    </div>
  `:'<div class="emptyState">No tournaments or team records recorded yet.</div>'}function Xh(){return`
    <div class="honoursGrid">
      ${m.honours.map(e=>{const t=e.image||ye(),n=!e.image||t===ye()||t===W.logoPath||/rdm-logo/i.test(t);return`
        <article class="honourCard">
          <button type="button" class="honourMediaBtn" data-zoom-src="${f(t)}" data-zoom-cap="${f(`${e.year} · ${e.title} — ${e.sub}`)}">
            <img class="${n?"is-crest":""}" src="${f(t)}" alt="${f(e.title)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}';this.classList.add('is-crest')">
          </button>
          <div class="honourCardBody">
            <div class="honourCardTop">
              <span class="metaCode">${f(e.year)}</span>
              <span class="honourTapHint">Tap to view full</span>
            </div>
            <h3 class="honourCardTitle">${f(x(e.title))}</h3>
            <p class="honourCardSub">${f(x(e.sub))}</p>
          </div>
        </article>`}).join("")}
    </div>
  `}function Jh(){const e=["ALL","TEAM PHOTOS","MEMORIES","UPDATES"],t=m.gallery.filter(n=>{const r=String(n.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(r):r===S.galleryAlbum});return`
    <div class="sectionHeader">
      <div>
        <span class="sectionKicker">Team Memories</span>
        <h2 class="sectionTitle">Team Gallery</h2>
      </div>
    </div>

    <div class="filterRow">
      ${e.map(n=>`<button type="button" class="segTab ${S.galleryAlbum===n?"active":""}" data-gallery-album="${n}">${f(n==="ALL"?"All Photos":x(n))}</button>`).join("")}
    </div>

    ${t.length?`
      <div class="galleryGrid">
        ${t.map((n,r)=>`
          <button type="button" class="galleryTile" data-zoom-gallery="${r}">
            <img src="${f(n.image)}" alt="${f(n.caption||"RDM Memory")}" referrerPolicy="no-referrer">
            <div class="galleryTileCaption">
              <strong>${f(x(n.album||"Memories"))}</strong>
              <span>${f(x(n.caption||"RDM Memory"))}</span>
            </div>
          </button>
        `).join("")}
      </div>
    `:'<div class="emptyState">No photos added in this album yet.</div>'}

    <button type="button" class="trophyJumpCard" data-open-subpage="honours">
      <div class="trophyJumpLeft">
        <span class="moreQuickIcon" aria-hidden="true">${br("honours")}</span>
        <div>
          <strong>Trophy Cabinet &amp; Team Honours</strong>
          <span>${m.honours.length} official championships &amp; team awards ›</span>
        </div>
      </div>
      <span class="chevron" aria-hidden="true">›</span>
    </button>
  `}function ol(){const e=a=>{const i=String(a||"").toLowerCase();return i.includes("whatsapp")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#25D366"/><path fill="#fff" d="M12.03 6.2a5.76 5.76 0 0 0-4.96 8.7l-.72 2.63 2.7-.71a5.77 5.77 0 0 0 8.74-4.94 5.77 5.77 0 0 0-5.76-5.68Zm3.35 8.15c-.14.4-.83.76-1.15.81-.3.04-.68.06-1.1-.07-.25-.08-.58-.19-.99-.37-1.74-.75-2.88-2.51-2.96-2.63-.09-.12-.71-.94-.71-1.8 0-.86.45-1.28.61-1.45.16-.17.35-.21.46-.21h.33c.11 0 .25-.04.39.3.14.35.49 1.21.53 1.3.04.09.07.19.01.31-.06.12-.09.19-.17.29-.09.1-.18.23-.26.31-.09.09-.18.18-.08.35.1.17.46.76.99 1.23.68.61 1.25.8 1.42.89.17.09.27.07.37-.04.1-.12.43-.5.55-.67.12-.17.23-.14.39-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.07.04.42-.1.82Z"/></svg>':i.includes("youtube")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#FF0000"/><polygon points="10,8.8 16.5,12 10,15.2" fill="#fff"/></svg>':i.includes("telegram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#229ED9"/><path fill="#fff" d="M17.2 7.6 5.9 12c-.77.31-.76.74-.14.93l2.9.9 6.72-4.24c.32-.2.61-.09.37.13l-5.44 4.91-.2 3.01c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.54.3.92.14 1.05-.49l1.9-8.98c.2-.78-.3-1.13-.94-.86Z"/></svg>':i.includes("instagram")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#E1306C"/><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="15.1" cy="8.9" r="0.7" fill="#fff"/></svg>':i.includes("facebook")?'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.2h2.08l.31-2.4H13.5V8.87c0-.7.2-1.17 1.2-1.17h1.28V5.55c-.22-.03-.98-.1-1.87-.1-1.85 0-3.11 1.13-3.11 3.2v1.75H8.9v2.4h2.1V19h2.5Z"/></svg>':'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'},t=Ne(W.captainContactUrl),n=new Set,r=[];return t&&(n.add(t.toLowerCase()),r.push({iconKey:"whatsapp",label:"WhatsApp Captain · Rehan Akhtar",sub:`Direct Team Desk · ${W.captainPhoneDisplay}`,actionLabel:"Message",url:t})),m.socials.forEach(a=>{const i=Ne(a.url);if(!i||n.has(i.toLowerCase()))return;n.add(i.toLowerCase());const s=x(a.displayName||a.name||"Official Channel"),o=x(a.name||""),l=o&&o.toLowerCase()!==s.toLowerCase()?`Official ${o}`:"Official RDM Channel";r.push({iconKey:`${a.name||""} ${s}`,label:s,sub:l,actionLabel:"Open",url:i})}),`
    <div class="socialChannelList">
      ${r.map(a=>`
        <article class="socialRowCard">
          <div class="socialRowLeft">
            <div class="socialRowIcon" aria-hidden="true">${e(a.iconKey)}</div>
            <div class="socialRowMeta">
              <strong>${f(a.label)}</strong>
              ${a.sub?`<span>${f(a.sub)}</span>`:""}
            </div>
          </div>
          <button type="button" class="btnPrimary btnSm" data-ext-url="${f(a.url)}"><span>${f(a.actionLabel)}</span></button>
        </article>
      `).join("")}
    </div>
  `}function Qh(){const e=us();return`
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
        ${[["xi","Playing XI"],["records","Team Records"],["tournaments","Tournaments & H2H"],["honours","Team Honours"],["news","Team News"],["updates","Official Updates"],["socials","Channels & Contact"],["alerts","Alerts & Permissions"],["about","About RDM"]].map(([n,r])=>`
          <button type="button" class="moreQuickTile" data-open-subpage="${n}">
            <span class="moreQuickIcon" aria-hidden="true">${br(n)}</span>
            <strong>${f(r)}</strong>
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
      ${ol()}
    </section>

    <section class="surfaceCard">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Official App · v${f(ar())}${m.otaBuild?` · OTA #${m.otaBuild}`:""}</span>
          <h3 class="sectionTitle is-sub">Official Android App</h3>
          <p class="sectionSub">${ot()?`Installed Build v${f(m.nativeVersionName||fe.versionName)} · Auto-Update Active`:"Open the Android App & Updates centre"}</p>
        </div>
        <div class="rowActions">
          <button type="button" class="btnPrimary btnSm" data-open-subpage="download">App &amp; Updates</button>
          ${e?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
        </div>
      </div>
    </section>
  `}function Zh(){const e=m.players.find(o=>o.id===S.detailPlayerId);if(!e)return`
      ${et({title:"Player Profile",showBack:!0,showPublicNav:!0})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player record not found.</div>
      </div>
      ${ir()}
    `;const t=zt(e.image),n=m.stats.find(o=>o.playerId===e.id),r=m.availability.find(o=>o.playerId===e.id),a=Ue[e.id]||e.id,i=(Array.isArray(e.socials)?e.socials:[]).filter(o=>Ne((o==null?void 0:o.url)||o)),s=n&&(Number(n.matches)>0||Number(n.runs)>0||Number(n.wickets)>0||Number(n.highScore)>0);return`
    ${et({title:x(e.name),showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${t.cls}" src="${f(t.src)}" alt="${f(e.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(a)} · ${f(e.id)}${e.jersey?" · #"+f(e.jersey):""}</span>
          <h1 class="fullProfileName">${f(x(e.name))}</h1>
          <div class="fullProfileRole">${f(x(e.role))}</div>
          ${e.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(x(e.detail))}</p>`:""}
          ${e.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(x(e.nick))}</p>`:""}
          ${r!=null&&r.status?`<p class="sectionSub" style="margin-top:4px;font-weight:700;color:var(--brand-text);">Match Status: ${f(x(r.status))}</p>`:""}
        </div>
        <div class="profileCardActions">
          <button type="button" class="btnPrimary btnSm" id="btnDownloadDetailCard">Download Player Card</button>
          ${`<button type="button" class="btnSecondary btnSm" id="btnDetailPlayerPortal" data-detail-login-player="${f(e.id)}">${St(e.id)?"Edit My Profile":"Player Login"}</button>`}
        </div>
      </section>

      ${e.bio?`
        <section class="surfaceCard">
          <span class="sectionKicker">About Player</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:6px;">Player Biography</h2>
          <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.9rem;">${f(x(e.bio))}</p>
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
            <span>Best: ${f(n.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">No verified career statistics recorded for this player yet.</p>'}
      </section>

      ${i.length?`
        <section class="surfaceCard">
          <span class="sectionKicker">Connect</span>
          <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Official Social Links</h2>
          <div class="linkRowWrap">
            ${i.map((o,l)=>{const c=Ne(typeof o=="string"?o:o.url),d=typeof o=="string"?`Social ${l+1}`:o.name||`Social ${l+1}`;return`<button type="button" class="linkActionBtn" data-ext-url="${f(c)}">${f(x(d))}</button>`}).join("")}
          </div>
        </section>
      `:""}
    </div>
    ${ir()}
  `}function ef(){var r;const t={news:"Team News",updates:"Official Updates",records:"Team Records",tournaments:"Tournaments & H2H",xi:"Playing XI",honours:"Team Honours",socials:"Channels & Contact",about:"About RDM",download:"Get Android App"}[S.morePage]||"Team Info";let n="";if(S.morePage==="news")n=m.news.length?`<div class="stackList">${m.news.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${a.pinned?"Pinned Announcement":"Team News"}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(x(a.title||"Announcement"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(x(a.text||""))}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team news announcements posted yet.</div>';else if(S.morePage==="updates")n=m.updates.length?`<div class="stackList">${m.updates.map(a=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(x(a.category||"Official Update"))}${a.date?" · "+f(a.date):""}</span>
            <h3 class="sectionTitle is-sub richText" style="margin-bottom:6px;">${f(x(a.title||"Update"))}</h3>
            <p class="richText" style="margin:0;color:var(--ink-secondary);font-size:0.88rem;">${f(x(a.text||""))}</p>
            ${a.url&&Ne(a.url)?`<div class="equalBtnGrid" style="margin-top:12px;"><button type="button" class="btnSecondary btnSm" data-ext-url="${f(Ne(a.url))}">Open Link</button></div>`:""}
          </article>
        `).join("")}</div>`:'<div class="emptyState">No official updates published yet.</div>';else if(S.morePage==="xi")n=il();else if(S.morePage==="records"){const i=ri(m.players,m.stats,m.matches,m.achievements).bestPlayer;n=`
      <div class="surfaceCard" style="margin-bottom:12px;">
        <div class="sectionHeader" style="margin-bottom:6px;">
          <div>
            <span class="sectionKicker">Player Impact</span>
            <h3 class="sectionTitle is-sub">MVP &amp; Player Comparison</h3>
          </div>
          <button type="button" class="btnPrimary btnSm" data-compare-players="${f(((r=i==null?void 0:i.p)==null?void 0:r.id)||"")}">Compare Players</button>
        </div>
        ${i?`<p class="sectionSub" style="margin:0;">Current All-Time Leader: <strong>${f(x(i.p.name))}</strong> · ${i.mvpPoints} MVP Pts (${i.s.runs} Runs, ${i.s.wickets} Wkts, ${i.potmCount} POTM)</p>`:'<p class="sectionSub" style="margin:0;">Compare any two squad members side-by-side.</p>'}
      </div>
    `+(m.records.length?`<div class="stackList">${m.records.map(o=>`
          <article class="surfaceCard">
            <span class="sectionKicker">${f(x(o.season||"Team Record"))}</span>
            <h3 class="sectionTitle is-sub" style="margin-bottom:4px;">${f(x(o.title||"Record"))}</h3>
            <p style="margin:0;font-weight:700;color:var(--brand-text);" class="num">${f(x(o.value||""))}${o.player?" · "+f(x(o.player)):""}</p>
          </article>
        `).join("")}</div>`:'<div class="emptyState">No team records recorded yet.</div>')}else if(S.morePage==="tournaments")n=sl();else if(S.morePage==="honours")n=Xh();else if(S.morePage==="socials")n=ol();else if(S.morePage==="about")n=`
      <div class="surfaceCard">
        <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
          <img src="${f(ye())}" alt="RDM Logo" referrerPolicy="no-referrer" style="width:72px;height:72px;aspect-ratio:1/1;border-radius:50%;background:#9E9E9E;border:1.5px solid var(--border-strong);object-fit:contain;padding:0;overflow:hidden;flex-shrink:0;">
          <div>
            <span class="sectionKicker">Est. ${f(W.founded)} · ${f(W.locationLabel)}</span>
            <h3 class="sectionTitle is-sub">${f(x(W.orgName))}</h3>
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">${f(W.motto)}</p>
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
    `;else{const a=us(),i=dn(),s=i.otaBuild?` · OTA #${i.otaBuild}`:"";n=`
      <div class="surfaceCard">
        <span class="sectionKicker">Official Android APK · v${f(i.latestVersion)}</span>
        <h3 class="sectionTitle is-sub" style="margin-bottom:8px;">RDM Official Android App</h3>
        <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">
          ${ot()?`You are running the native RDM Official Android App (v${f(i.currentVersion)}${f(s)}). Updates apply silently in the background or install right inside the app without uninstalling.`:"Download the latest RDM Official Android APK directly to your phone. All updates install smoothly in place while preserving your data."}
        </p>
        ${i.hasUpdate?`<div class="infoBanner" style="margin-bottom:12px;"><span>Update v${f(i.latestVersion)} ready — ${f(i.notes)}</span></div>`:""}
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <span class="metaCode">${ot()?`Installed: v${f(i.currentVersion)} (Code ${Number(i.currentCode)||fe.versionCode})${f(s)}`:`Web Version: v${f(i.currentVersion)}`}</span>
          <span class="metaCode">Latest APK: v${f(i.latestVersion)} (Code ${Number(i.latestCode)||fe.versionCode})</span>
        </div>
        <div class="equalBtnGrid">
          ${be()?i.hasUpdate?`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Update In-Place (v${f(i.latestVersion)})</button>`:"":`<button type="button" class="btnPrimary btnSm" id="btnDownloadLatestApk">Download Latest APK (v${f(i.latestVersion)})</button>`}
          <button type="button" class="${be()&&!i.hasUpdate?"btnPrimary":"btnSecondary"} btnSm" id="btnCheckAppUpdate">Check for Update</button>
          ${a?'<button type="button" class="btnSecondary btnSm" id="btnInstallWebApp">Install Web App</button>':""}
          <button type="button" class="btnSecondary btnSm" data-public-tab="home">Back to Home</button>
        </div>
      </div>
    `}return`
    ${et({title:t,showBack:!0,showPublicNav:!0})}
    <div class="tabContent fullPageContent">
      <div class="sectionHeader">
        <div>
          <span class="sectionKicker">Rehan Dominators Mahuawan</span>
          <h1 class="sectionTitle">${f(t)}</h1>
        </div>
      </div>
      ${n}
    </div>
    ${ir()}
  `}function ll(){return`
    ${et({title:"RDM Admin Panel",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img src="${f(ye())}" alt="RDM Crest" referrerPolicy="no-referrer">
        </div>
        <h2 class="sectionTitle" style="text-align:center;">Admin Panel Unlock</h2>
        <p class="sectionSub" style="text-align:center;margin-bottom:16px;">Enter your APK Admin Password to open the Admin Console. No username required. (Website Admin uses its separate private link.)</p>
        ${S.loginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(S.loginError)}</div>`:""}
        <form id="rdmPortalAuthForm" class="formStack">
          <label class="fieldBlock">
            <span>Admin Password</span>
            <div class="passwordWrap">
              <input id="loginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter admin password" required>
              <button type="button" class="togglePwBtn" id="btnTogglePw">Show</button>
            </div>
          </label>
          <button type="submit" class="btnPrimary btnFull" id="btnLoginSubmit" ${S.loginBusy?"disabled":""}>
            ${S.loginBusy?"Unlocking Admin Panel…":"Open Admin Panel"}
          </button>
        </form>
      </div>
    </div>
  `}function cl(){const e=m.players.length?m.players:[],t=e.find(s=>s.id===S.playerAuthSelectedId)||e[0]||null,n=(t==null?void 0:t.id)||S.playerAuthSelectedId||"RDM001",r=zt(t==null?void 0:t.image),a=Ue[n]||n,i=S.playerAuthTab!=="firebase";return`
    ${et({title:"Player Profile Login",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
    <div class="loginCardWrap">
      <div class="surfaceCard">
        <div class="loginLogoBox">
          <img id="playerLoginAvatar" class="${r.cls}" src="${f(r.src)}" alt="${f((t==null?void 0:t.name)||"RDM Crest")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        </div>
        <div class="loginSelectedMeta">
          <span class="metaCode" id="playerLoginMeta">${f(a)} · ${f(n)}</span>
          <h2 class="sectionTitle" id="playerLoginTitle" style="text-align:center;">${t?f(x(t.name)):"Player Profile Login"}</h2>
          <p class="sectionSub" id="playerLoginRole" style="text-align:center;margin-top:4px;">${t?f(x(t.role)):"Sign in to manage your RDM player profile"}</p>
        </div>

        <div class="loginModeTabs" role="tablist" aria-label="Player sign in method">
          <button type="button" class="segTab ${i?"active":""}" data-player-auth-tab="password" role="tab" aria-selected="${i?"true":"false"}">Player Password</button>
          <button type="button" class="segTab ${i?"":"active"}" data-player-auth-tab="firebase" role="tab" aria-selected="${i?"false":"true"}">Firebase Account</button>
        </div>

        ${S.playerLoginError?`<div class="errorBanner" style="margin-bottom:12px;">${f(S.playerLoginError)}</div>`:""}

        ${i?`
          <form id="rdmPlayerPasswordForm" class="formStack">
            <label class="fieldBlock">
              <span>Select Your Player Profile</span>
              <select id="playerLoginSelect" name="playerId" required>
                ${e.map(s=>{const o=Ue[s.id]||s.id;return`<option value="${f(s.id)}" ${s.id===n?"selected":""}>${f(x(s.name))} · ${f(s.id)} (${f(o)})</option>`}).join("")}
              </select>
            </label>
            <label class="fieldBlock">
              <span>Player Password</span>
              <div class="passwordWrap">
                <input id="playerLoginPassword" name="password" type="password" autocomplete="current-password" placeholder="Enter your player password" required>
                <button type="button" class="togglePwBtn" id="btnTogglePlayerPw">Show</button>
              </div>
            </label>
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerLoginSubmit" ${S.playerLoginBusy?"disabled":""}>
              ${S.playerLoginBusy?"Unlocking Player Portal…":"Open My Player Profile"}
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
            <button type="submit" class="btnPrimary btnFull" id="btnPlayerFbSubmit" ${S.playerLoginBusy?"disabled":""}>
              ${S.playerLoginBusy?"Signing In…":"Sign In & Open Portal"}
            </button>
          </form>
        `}
      </div>
    </div>
  `}function tf(){var l;const e=S.portalPlayerId||Qe();if(!e||!St(e))return cl();const t=m.players.find(c=>c.id===e);if(!t)return`
      ${et({title:"Player Portal",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPortalPublicView">Public View</button>'})}
      <div class="tabContent fullPageContent">
        <div class="emptyState">Player profile not found.</div>
      </div>
    `;const n=zt(t.image),r=m.stats.find(c=>c.playerId===t.id),a=((l=m.availability.find(c=>c.playerId===t.id))==null?void 0:l.status)||"NOT SET",i=Ue[t.id]||t.id,s=(Array.isArray(t.socials)?t.socials:[]).map((c,d)=>typeof c=="string"?{name:`Social ${d+1}`,url:c}:{name:(c==null?void 0:c.name)||`Social ${d+1}`,url:(c==null?void 0:c.url)||""}).filter(c=>Ne(c.url));va(t.id)||cn();const o=r&&(Number(r.matches)>0||Number(r.runs)>0||Number(r.wickets)>0||Number(r.highScore)>0);return`
    ${et({title:`${x(t.name)} · Portal`,showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnPlayerLogout">Logout</button>'})}
    <div class="tabContent fullPageContent">

      <section class="fullProfileHero">
        <div class="profileBackdropBand" aria-hidden="true"></div>
        <img class="fullProfileAvatar ${n.cls}" src="${f(n.src)}" alt="${f(t.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
        <div class="fullProfileIdentity">
          <span class="metaCode">${f(i)} · ${f(t.id)}${t.jersey?" · #"+f(t.jersey):""}</span>
          <h1 class="fullProfileName">${f(x(t.name))}</h1>
          <div class="fullProfileRole">${f(x(t.role))}</div>
          ${t.detail?`<p class="fullProfileMeta richText" style="margin:6px auto 0;">${f(x(t.detail))}</p>`:""}
          ${t.nick?`<p class="sectionSub" style="margin-top:6px;">Nickname: ${f(x(t.nick))}</p>`:""}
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
            <p class="sectionSub" style="font-weight:700;color:var(--brand-text);">Current: ${f(x(a))}</p>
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
        <p style="margin:0 0 6px;font-size:0.86rem;color:var(--ink-secondary);"><strong>Jersey:</strong> ${t.jersey?"#"+f(t.jersey):"Not set"} · <strong>Nickname:</strong> ${t.nick?f(x(t.nick)):"Not set"}</p>
        <p class="richText" style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">${t.bio?f(x(t.bio)):"No bio added yet."}</p>
      </section>

      <section class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">My Socials (Max 3)</span>
            <h2 class="sectionTitle is-sub">Official Social Links</h2>
          </div>
          ${s.length<3?'<button type="button" class="btnPrimary btnSm" id="btnPortalAddSocial">+ Add Social</button>':""}
        </div>
        ${s.length?s.map((c,d)=>`
          <div class="listRowItem">
            <div style="min-width:0;">
              <strong style="display:block;font-size:0.88rem;">${f(x(c.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(c.url)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-portal-ext="${f(Ne(c.url))}">Open</button>
              <button type="button" class="btnDanger btnSm" data-portal-del-social="${d}">Remove</button>
            </div>
          </div>
        `).join(""):'<p class="sectionSub">No social links added yet.</p>'}
      </section>

      <section class="surfaceCard">
        <span class="sectionKicker">Verified Performance</span>
        <h2 class="sectionTitle is-sub" style="margin-bottom:10px;">Career Statistics</h2>
        ${o?`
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
            <span>Best: ${f(r.bestBowling||"—")}</span>
          </div>
        `:'<p class="sectionSub">Career statistics are updated by team management after official matches.</p>'}
      </section>
    </div>
    ${nl("player")}
  `}function nf(){if(!ke())return ll();let e="";return S.adminTab==="overview"?e=`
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
          <button type="button" class="btnSecondary btnSm" data-admin-action="addUpdate">+ Official Update</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addGallery">+ Gallery Photo</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addLineup">+ Playing XI</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addHonour">+ Team Honour</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addRecord">+ Team Record</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addTournament">+ Tournament</button>
          <button type="button" class="btnSecondary btnSm" data-admin-action="addSocial">+ Social Link</button>
        </div>
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <div>
            <span class="sectionKicker">APK Admin v${f(ar())} · ${cn()?"Firebase Auth Active":"Live Sync Enabled"}</span>
            <h3 class="sectionTitle is-sub">Website, PWA &amp; Android APK Connected</h3>
            <p class="sectionSub">Every change published here saves directly to Firebase and updates Website, PWA, and all installed Android APKs in real time.</p>
          </div>
          <div class="equalBtnGrid" style="width:100%;">
            <button type="button" class="btnSecondary btnSm" data-admin-action="editAppConfig">Configure APK</button>
            ${cn()?"":'<button type="button" class="btnPrimary btnSm" id="btnAdminConnectFirebase">Connect Cloud Sync</button>'}
          </div>
        </div>
      </div>
    `:S.adminTab==="squad"?e=`
      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div><h3 class="sectionTitle is-sub">Manage Squad (Add, Edit, Stats, Remove)</h3></div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addPlayer">+ Add Player</button>
        </div>
        <div>
          ${m.players.map(t=>{var r;const n=((r=m.availability.find(a=>a.playerId===t.id))==null?void 0:r.status)||"NOT SET";return`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.92rem;">${f(x(t.name))}</strong>
                  <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(t.id)} · ${f(x(n))}</span>
                </div>
                <div class="rowActions">
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-player="${f(t.id)}">Edit</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-edit-stats="${f(t.id)}">Stats</button>
                  <button type="button" class="btnSecondary btnSm" data-admin-avail="${f(t.id)}">Avail</button>
                  <button type="button" class="btnDanger btnSm" data-admin-remove-player="${f(t.id)}">Remove</button>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>
    `:S.adminTab==="matches"?e=`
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
              <strong style="display:block;font-size:0.9rem;">RDM vs ${f(x(t.opponent||"Opponent"))}</strong>
              <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">${f(x(t.matchStatus||t.status||"Match"))} · ${f(t.date||"Date TBA")}${t.ourScore||t.oppScore?` · ${f(t.ourScore||"0/0")} vs ${f(t.oppScore||"0/0")}`:""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnPrimary btnSm" data-open-live-scorer="${f(t._docId)}">Scorer</button>
              <button type="button" class="btnSecondary btnSm" data-admin-edit-match="${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Matches:${f(t._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${f(x(t.title||"Playing XI"))}</strong>
              <span style="font-size:0.76rem;color:var(--ink-muted);">${f(x(t.match||""))}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-lineup="${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="PlayingXI:${f(t._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${f(x(t.title))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(t._col)}${t.sub?" · "+f(x(t.sub)):""}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-item="${f(t._col)}:${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(t._col)}:${f(t._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.9rem;">${t.pinned?"[Pinned] ":""}${f(x(t.title||"Item"))}</strong>
              <span style="font-size:0.75rem;color:var(--ink-muted);">${f(t._col)}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-post="${f(t._col)}:${f(t._docId)}">Edit</button>
              <button type="button" class="btnSecondary btnSm" data-admin-pin="${f(t._col)}:${f(t._docId)}:${t.pinned?"0":"1"}">${t.pinned?"Unpin":"Pin"}</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="${f(t._col)}:${f(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")||'<p class="sectionSub">No news or updates yet.</p>'}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:10px;">
          <h3 class="sectionTitle is-sub">Team Honours (${m.honours.length})</h3>
          <button type="button" class="btnPrimary btnSm" data-admin-action="addHonour">+ Honour</button>
        </div>
        ${m.honours.length?m.honours.map(t=>{const n=t.image||ye(),r=!t.image||n===ye()||n===W.logoPath||/rdm-logo/i.test(n);return`
          <div class="listRowItem">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${f(n)}" alt="${f(t.title||"Honour")}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'" style="width:44px;height:44px;aspect-ratio:1/1;border-radius:50%;object-fit:${r?"contain":"cover"};background:${r?"#9E9E9E":"var(--bg-subtle)"};border:1.5px solid var(--border-strong);padding:0;overflow:hidden;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.9rem;">${f(t.year||"")} · ${f(x(t.title||"Honour"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(x(t.sub||""))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-honour="${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Honours:${f(t._docId)}">Delete</button>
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
              <img src="${f(t.image)}" alt="" referrerPolicy="no-referrer" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex-shrink:0;">
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.86rem;">${f(x(t.caption||"Memory"))}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${f(x(t.album||"MEMORIES"))}</span>
              </div>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-gallery="${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Gallery:${f(t._docId)}">Delete</button>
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
              <strong style="display:block;font-size:0.88rem;">${f(x(t.displayName||t.name))}</strong>
              <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${f(t.url||"No link set")}</span>
            </div>
            <div class="rowActions">
              <button type="button" class="btnSecondary btnSm" data-admin-edit-social="${f(t._docId)}">Edit</button>
              <button type="button" class="btnDanger btnSm" data-admin-del="Socials:${f(t._docId)}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="surfaceCard">
        <div class="sectionHeader" style="margin-bottom:8px;">
          <div>
            <h3 class="sectionTitle is-sub">App &amp; APK Update Settings</h3>
            <p class="sectionSub">Latest APK: v${f(ar())} (Code ${f(String(m.appVersionCode||fe.versionCode))})</p>
          </div>
          <button type="button" class="btnPrimary btnSm" data-admin-action="editAppConfig">Edit APK Update</button>
        </div>
        <p style="margin:0;font-size:0.78rem;color:var(--ink-muted);word-break:break-all;">APK URL Configured</p>
      </div>
    `,`
    ${et({title:"Admin Console",showBack:!0,showPublicNav:!1,rightActionHtml:'<button type="button" class="topActionBtn" id="btnLogout">Logout</button>'})}

    <div class="tabContent fullPageContent">
      <div class="filterRow adminTabsRow">
        ${[["overview","Overview"],["squad","Squad & Stats"],["matches","Matches & XI"],["content","Content & Media"]].map(([t,n])=>`<button type="button" class="segTab ${S.adminTab===t?"active":""}" data-admin-tab="${t}">${n}</button>`).join("")}
      </div>
      ${e}
    </div>
    ${nl("admin")}
  `}function rf(){let e="";return S.publicTab==="home"?e=Gh():S.publicTab==="squad"?e=zh():S.publicTab==="matches"?e=Yh():S.publicTab==="gallery"?e=Jh():e=Qh(),`
    ${et({title:"RDM Official",showBack:!1,showPublicNav:!0})}
    <div class="tabContent">${e}</div>
    ${ir()}
    ${Vh()}
  `}function z(){const e=document.getElementById("appViewport");if(!e)return;let t="";if(S.screen==="playerDetail"?t=Zh():S.screen==="subpage"?t=ef():S.screen==="playerPortal"?t=tf():S.screen==="playerAuth"?t=cl():S.screen==="portalAuth"?t=ll():S.screen==="admin"?t=nf():t=rf(),e.innerHTML=t+Wh(),af(),S.screen==="public"&&S.publicTab==="matches"&&S.matchesSubTab==="fixtures"){const n=document.getElementById("androidMatchTrendWrap");n&&_h(n,Yo(m.matches))}}function af(){var l,c,d,u,h,p,y,$,g,w,k,v,A,P,N,j,M,C,D,H,_,q,re,E,B,L,ne,ie;const e=b=>document.getElementById(b);(l=e("btnStepBack"))==null||l.addEventListener("click",()=>{tl()||ce({screen:"public",publicTab:"home"})}),(c=e("btnOpenDrawer"))==null||c.addEventListener("click",()=>{Ye(!0)});const t=e("drawerOverlay"),n=e("drawerPanel");if(t==null||t.addEventListener("click",b=>{b.target.id==="drawerOverlay"&&Ye(!1)}),t&&n){let b=0,F=0,O=!1;n.addEventListener("touchstart",Y=>{!S.drawerOpen||Y.touches.length!==1||(b=Y.touches[0].clientX,F=0,O=!0,t.classList.add("dragging"))},{passive:!0}),n.addEventListener("touchmove",Y=>{if(!O||Y.touches.length!==1)return;const J=Y.touches[0].clientX-b;F=Math.min(0,J),n.style.transform=`translateX(${F}px)`},{passive:!0});const X=()=>{O&&(O=!1,t.classList.remove("dragging"),n.style.transform="",F<=-68&&Ye(!1))};n.addEventListener("touchend",X,{passive:!0}),n.addEventListener("touchcancel",X,{passive:!0})}const r=async()=>{const b=await sn();Ls({perms:b,alerts:kn(),isNative:be(),onAllowAll:async()=>{Jt();const F=await Lr();return await bs(),F},onOpenAppSettings:()=>ms(),onOpenInstallSettings:()=>ma(),onMarkAllRead:()=>{Es(),refreshAlertButtonDot()},onClearAlerts:()=>{Rs(),refreshAlertButtonDot()},onOpenAlertTarget:F=>ce(F)})};(d=e("btnOpenAlerts"))==null||d.addEventListener("click",()=>{r()}),(u=e("btnPickTheme"))==null||u.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:tn})}),document.querySelectorAll("[data-pick-theme]").forEach(b=>{b.addEventListener("click",()=>{$r({currentTheme:S.theme,onSelectTheme:tn})})}),(h=e("btnDrawerTheme"))==null||h.addEventListener("click",()=>{Ye(!1),$r({currentTheme:S.theme,onSelectTheme:tn})}),document.querySelectorAll("[data-quick-theme]").forEach(b=>{b.addEventListener("click",()=>tn(b.dataset.quickTheme))}),(p=e("btnBrandHome"))==null||p.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})}),(y=e("btnPortalPublicView"))==null||y.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})}),document.querySelectorAll("[data-portal-public]").forEach(b=>{b.addEventListener("click",()=>{ce({screen:"public",publicTab:"home"})})});const a=(b=null)=>{var O;Ye(!1);const F=Qe();if(b){if(St(b)){S.portalMode="player",S.portalPlayerId=b,ce({screen:"playerPortal"});return}S.playerLoginError="",S.playerAuthSelectedId=b,ce({screen:"playerAuth",playerAuthSelectedId:b});return}if(F&&St(F)){S.portalMode="player",S.portalPlayerId=F,ce({screen:"playerPortal"});return}S.playerLoginError="",S.playerAuthSelectedId=S.playerAuthSelectedId||((O=m.players[0])==null?void 0:O.id)||"RDM001",ce({screen:"playerAuth",playerAuthSelectedId:S.playerAuthSelectedId})};($=e("btnOpenPlayerPortal"))==null||$.addEventListener("click",()=>a()),(g=e("btnFooterPlayerPortal"))==null||g.addEventListener("click",()=>a()),(w=e("btnDetailPlayerPortal"))==null||w.addEventListener("click",()=>{var F;const b=((F=e("btnDetailPlayerPortal"))==null?void 0:F.dataset.detailLoginPlayer)||S.detailPlayerId;a(b)});const i=()=>{Ye(!1),ce({screen:ke()?"admin":"portalAuth",adminTab:"overview"})};(k=e("btnOpenAdminPortal"))==null||k.addEventListener("click",i),(v=e("btnFooterAdminPortal"))==null||v.addEventListener("click",i),(A=e("btnDownloadLatestApk"))==null||A.addEventListener("click",()=>{const b=dn();if(be()){hl(b);return}fs(b.apkUrl||rr()),I(`Downloading RDM Official APK v${b.latestVersion}...`)}),(P=e("btnCheckAppUpdate"))==null||P.addEventListener("click",async()=>{var F;I("Checking for latest update...");const b=await Ur();if(z(),(F=b==null?void 0:b.otaResult)!=null&&F.updated){I(`App updated silently to OTA v${b.otaResult.otaVersion||""}`);return}await nn(!0)}),(N=e("btnRetrySync"))==null||N.addEventListener("click",async()=>{await Ae(),z()}),(j=e("btnInstallWebApp"))==null||j.addEventListener("click",async()=>{await Bl()&&(z(),I("App installed"))});const s=()=>{Ot({title:"Confirm Player Sign Out",message:"Lock and sign out of your Player Profile on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{await $s(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,S.screen==="playerPortal"?ce({screen:"playerAuth"},{replace:!0}):z(),I("Player profile locked")}})};(M=e("btnPlayerLogout"))==null||M.addEventListener("click",s),(C=e("btnMorePlayerLogout"))==null||C.addEventListener("click",s),(D=e("btnLogout"))==null||D.addEventListener("click",()=>{Ot({title:"Confirm Sign Out",message:"Sign out of Admin Cloud Sync on this device?",confirmLabel:"Sign Out",danger:!0,onConfirm:async()=>{const b=S.portalMode==="admin";await ks(),S.drawerOpen=!1,S.portalMode="public",S.portalPlayerId=null,b?ce({screen:"portalAuth"},{replace:!0}):S.screen==="admin"?ce({screen:"public",publicTab:"home"},{replace:!0}):z(),I("Signed out")}})}),(H=e("btnTogglePw"))==null||H.addEventListener("click",()=>{const b=e("loginPassword"),F=e("btnTogglePw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(_=e("rdmPortalAuthForm"))==null||_.addEventListener("submit",async b=>{var O;b.preventDefault();const F=((O=e("loginPassword"))==null?void 0:O.value)||"";S.loginBusy=!0,S.loginError="",z();try{const X=await oc(F);S.loginBusy=!1,I(X.cloudSynced?"Admin Panel unlocked (Cloud Sync Live)":"Admin Panel unlocked"),ce({screen:"admin",adminTab:"overview"},{replace:!0})}catch(X){S.loginBusy=!1;const Y=String((X==null?void 0:X.code)||(X==null?void 0:X.message)||"");Y==="INVALID_ADMIN_PASSWORD"||Y==="PASSWORD_REQUIRED"?S.loginError="Incorrect Admin password. Please enter the correct password.":S.loginError="Unable to unlock Admin Panel. Please try again.",z()}}),document.querySelectorAll("[data-player-auth-tab]").forEach(b=>{b.addEventListener("click",()=>{S.playerAuthTab=b.dataset.playerAuthTab==="firebase"?"firebase":"password",S.playerLoginError="",z()})}),(q=e("playerLoginSelect"))==null||q.addEventListener("change",b=>{const F=String(b.target.value||"RDM001").toUpperCase();S.playerAuthSelectedId=F,S.playerLoginError="";const O=m.players.find(X=>X.id===F);if(O){const X=zt(O.image),Y=e("playerLoginAvatar");Y&&(Y.src=X.src,Y.className=X.cls,Y.alt=O.name);const J=e("playerLoginMeta");J&&(J.textContent=`${Ue[O.id]||O.id} · ${O.id}`);const U=e("playerLoginTitle");U&&(U.textContent=x(O.name));const ee=e("playerLoginRole");ee&&(ee.textContent=x(O.role))}}),(re=e("btnTogglePlayerPw"))==null||re.addEventListener("click",()=>{const b=e("playerLoginPassword"),F=e("btnTogglePlayerPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(E=e("btnTogglePlayerFbPw"))==null||E.addEventListener("click",()=>{const b=e("playerFbPassword"),F=e("btnTogglePlayerFbPw");if(!b||!F)return;const O=b.type==="password";b.type=O?"text":"password",F.textContent=O?"Hide":"Show"}),(B=e("btnPlayerForgotPw"))==null||B.addEventListener("click",()=>{var F,O;const b=((O=(F=e("playerFbEmail"))==null?void 0:F.value)==null?void 0:O.trim())||"";Ft({title:"Reset Player Password",subtitle:"Enter your assigned Firebase email to receive a password reset link.",fields:[{name:"email",label:"Assigned Email",type:"email",value:b,required:!0}],submitLabel:"Send Reset Link",onSubmit:async X=>{await uc(X.email),I("Password reset email sent")}})}),(L=e("rdmPlayerPasswordForm"))==null||L.addEventListener("submit",async b=>{var X,Y;b.preventDefault();const F=((X=e("playerLoginSelect"))==null?void 0:X.value)||S.playerAuthSelectedId||"RDM001",O=((Y=e("playerLoginPassword"))==null?void 0:Y.value)||"";S.playerAuthSelectedId=F,S.playerLoginBusy=!0,S.playerLoginError="",z();try{const J=await lc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=J.playerId;const U=m.players.find(ee=>ee.id===J.playerId);I(`${x((U==null?void 0:U.name)||J.playerId)} profile unlocked`),ce({screen:"playerPortal"},{replace:!0})}catch(J){S.playerLoginBusy=!1;const U=String((J==null?void 0:J.code)||(J==null?void 0:J.message)||"");if(U==="INVALID_PLAYER_PASSWORD"||U==="PASSWORD_REQUIRED"){const ee=m.players.find(K=>K.id===F);S.playerLoginError=`Incorrect password for ${x((ee==null?void 0:ee.name)||F)}. Please try again.`}else S.playerLoginError="Unable to unlock player profile. Please try again.";z()}}),(ne=e("rdmPlayerFirebaseForm"))==null||ne.addEventListener("submit",async b=>{var X,Y,J;b.preventDefault();const F=((Y=(X=e("playerFbEmail"))==null?void 0:X.value)==null?void 0:Y.trim())||"",O=((J=e("playerFbPassword"))==null?void 0:J.value)||"";S.playerLoginBusy=!0,S.playerLoginError="",z();try{const U=await cc(F,O);S.playerLoginBusy=!1,S.portalMode="player",S.portalPlayerId=U.playerId;const ee=m.players.find(K=>K.id===U.playerId);I(`Signed in as ${x((ee==null?void 0:ee.name)||U.playerId)}`),ce({screen:"playerPortal"},{replace:!0})}catch(U){S.playerLoginBusy=!1;const ee=String((U==null?void 0:U.message)||(U==null?void 0:U.code)||"");/wrong-password|invalid-credential|user-not-found|invalid-email/i.test(ee)?S.playerLoginError="Invalid email or password. Please check your credentials.":S.playerLoginError=ee||"Unable to sign in with Firebase account.",z()}}),sf(),document.querySelectorAll("[data-public-tab]").forEach(b=>{b.addEventListener("click",()=>{ce({screen:"public",publicTab:b.dataset.publicTab})})}),document.querySelectorAll("[data-open-subpage]").forEach(b=>{b.addEventListener("click",()=>{if(b.dataset.openSubpage==="alerts"){Ye(!1),r();return}ce({screen:"subpage",morePage:b.dataset.openSubpage})})}),document.querySelectorAll("[data-open-player]").forEach(b=>{b.addEventListener("click",()=>{b.dataset.openPlayer&&ce({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer})}),b.tagName!=="BUTTON"&&b.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&b.dataset.openPlayer&&(F.preventDefault(),ce({screen:"playerDetail",detailPlayerId:b.dataset.openPlayer}))})}),document.querySelectorAll("[data-compare-players]").forEach(b=>{b.addEventListener("click",()=>{cf(b.dataset.comparePlayers||"")})}),document.querySelectorAll("[data-open-live-scorecard]").forEach(b=>{b.addEventListener("click",()=>{pl(b.dataset.openLiveScorecard)})}),document.querySelectorAll("[data-open-live-scorer]").forEach(b=>{b.addEventListener("click",()=>{oi(b.dataset.openLiveScorer||"")})}),(ie=e("btnDownloadDetailCard"))==null||ie.addEventListener("click",async()=>{var F;const b=m.players.find(O=>O.id===S.detailPlayerId);if(b)try{const O=m.stats.find(U=>U.playerId===b.id)||null,X=((F=m.availability.find(U=>U.playerId===b.id))==null?void 0:F.status)||"",Y=String(b.name||"").trim().toUpperCase(),J=m.matches.filter(U=>{const ee=String((U==null?void 0:U.potm)||"").trim().toUpperCase();return ee&&(ee===b.id.toUpperCase()||Y&&ee===Y)}).length;await Ns({player:b,stat:O,availability:X,potmCount:J,brandLogo:ye()})}catch{I("Unable to export profile card")}});const o=e("squadSearchInput");o&&o.addEventListener("input",b=>{const F=b.target.selectionStart;S.squadQuery=b.target.value,z();const O=document.getElementById("squadSearchInput");if(O){O.focus();try{O.setSelectionRange(F,F)}catch{}}}),document.querySelectorAll("[data-squad-filter]").forEach(b=>{b.addEventListener("click",()=>{S.squadFilter=b.dataset.squadFilter,z()})}),document.querySelectorAll("[data-matches-sub]").forEach(b=>{b.addEventListener("click",()=>{S.matchesSubTab=b.dataset.matchesSub,z()})}),document.querySelectorAll("[data-matches-status-filter]").forEach(b=>{b.addEventListener("click",()=>{S.matchesStatusFilter=b.dataset.matchesStatusFilter||"ALL",z()})}),document.querySelectorAll("[data-gallery-album]").forEach(b=>{b.addEventListener("click",()=>{S.galleryAlbum=b.dataset.galleryAlbum,z()})}),document.querySelectorAll("[data-zoom-gallery]").forEach(b=>{b.addEventListener("click",()=>{const O=m.gallery.filter(X=>{const Y=String(X.album||"MEMORIES").toUpperCase();return S.galleryAlbum==="ALL"?!["MATCHES","TROPHIES"].includes(Y):Y===S.galleryAlbum})[Number(b.dataset.zoomGallery)];O!=null&&O.image&&Si(O.image,x(O.caption||"RDM Gallery"))})}),document.querySelectorAll("[data-zoom-src]").forEach(b=>{b.addEventListener("click",()=>Si(b.dataset.zoomSrc,b.dataset.zoomCap||""))}),document.querySelectorAll("[data-ext-url]").forEach(b=>{b.addEventListener("click",()=>fa(b.dataset.extUrl))}),of()}function at(e){Ft({title:`Connect Sync · ${x(e.name)}`,subtitle:"Sign in with your assigned Firebase sync account to publish changes live to Website & Android App.",fields:[{name:"email",label:"Email",type:"email",required:!0},{name:"password",label:"Password",type:"password",required:!0}],submitLabel:"Connect Sync",onSubmit:async t=>{const n=await ka(t.email,t.password);if(n.role!=="admin"&&n.playerId!==e.id)throw await $s(),new Error(`This account belongs to ${n.playerId||"another user"}, not ${e.id}`);z(),I("Cloud sync connected")}})}function sf(){var i,s,o,l,c,d,u,h;const e=S.portalPlayerId||Qe();if(S.screen!=="playerPortal"||!e||!St(e))return;const t=m.players.find(p=>p.id===e);if(!t)return;const n=p=>document.getElementById(p),r=()=>xa(t.id)?!0:(at(t),!1);(i=n("btnPlayerPortalVerify"))==null||i.addEventListener("click",()=>at(t)),(s=n("btnDownloadPortalCard"))==null||s.addEventListener("click",async()=>{var p;try{const y=m.stats.find(k=>k.playerId===t.id)||null,$=((p=m.availability.find(k=>k.playerId===t.id))==null?void 0:p.status)||"",g=String(t.name||"").trim().toUpperCase(),w=m.matches.filter(k=>{const v=String((k==null?void 0:k.potm)||"").trim().toUpperCase();return v&&(v===t.id.toUpperCase()||g&&v===g)}).length;await Ns({player:t,stat:y,availability:$,potmCount:w,brandLogo:ye()})}catch{I("Unable to export profile card")}}),(o=n("btnPortalPhoto"))==null||o.addEventListener("click",()=>{r()&&xc({onSaveDataUrl:async p=>{try{await Yt(t.id,{image:p}),z(),I("Profile photo updated live")}catch(y){if(It(y)){at(t);return}throw y}}})}),(l=n("btnPortalResetPhoto"))==null||l.addEventListener("click",()=>{if(!r())return;Ot({title:"Use RDM Crest",message:"Reset your profile photo to the official RDM logo?",confirmLabel:"Reset Photo",onConfirm:async()=>{await Yt(t.id,{image:""}),z(),I("Photo reset to RDM logo")},onPermissionDenied:()=>at(t)})}),(c=n("btnPortalEditProfile"))==null||c.addEventListener("click",()=>{if(!r())return;let p=null;Ft({title:`Edit ${x(t.name)}`,fields:[{name:"jersey",label:"Jersey Number",value:t.jersey||""},{name:"nick",label:"Nickname",value:t.nick||""},{name:"bio",label:"Bio",type:"textarea",value:t.bio||"",placeholder:"Write your cricket bio (spaces & Enter preserved)",rows:4}],onSubmit:async y=>{p={jersey:y.jersey,nick:y.nick,bio:y.bio},await Yt(t.id,p),z(),I("Profile updated live")},onPermissionDenied:()=>at(t)})});const a=async p=>{if(r())try{await xs(t.id,p),z(),I(`Availability: ${p}`)}catch(y){if(It(y)){at(t);return}I((y==null?void 0:y.message)||"Failed to save availability")}};(d=n("btnPortalAvailYes"))==null||d.addEventListener("click",()=>a("AVAILABLE")),(u=n("btnPortalAvailNo"))==null||u.addEventListener("click",()=>a("UNAVAILABLE")),(h=n("btnPortalAddSocial"))==null||h.addEventListener("click",()=>{if(!r())return;const p=Array.isArray(t.socials)?t.socials:[];if(p.length>=3)return I("Maximum 3 social links allowed");Ft({title:"Add Social Link",fields:[{name:"name",label:"Platform Name",placeholder:"Instagram / YouTube",required:!0},{name:"url",label:"Profile URL",placeholder:"https://...",required:!0}],onSubmit:async y=>{const $=Ne(y.url);if(!$)throw new Error("Valid https:// link required");const g=[...p,{name:y.name,url:$}].slice(0,3);await Yt(t.id,{socials:g}),z(),I("Social link added live")},onPermissionDenied:()=>at(t)})}),document.querySelectorAll("[data-portal-ext]").forEach(p=>{p.addEventListener("click",()=>fa(p.dataset.portalExt))}),document.querySelectorAll("[data-portal-del-social]").forEach(p=>{p.addEventListener("click",()=>{if(!r())return;const y=Number(p.dataset.portalDelSocial),$=Array.isArray(t.socials)?[...t.socials]:[];$.splice(y,1),Ot({title:"Remove Social Link",message:"Remove this social link from your profile?",confirmLabel:"Remove",danger:!0,onConfirm:async()=>{await Yt(t.id,{socials:$}),z(),I("Social link removed")},onPermissionDenied:()=>at(t)})})})}function of(){var e;ke()&&(document.querySelectorAll("[data-admin-tab]").forEach(t=>{t.addEventListener("click",()=>{ce({screen:"admin",adminTab:t.dataset.adminTab},{replace:!0})})}),document.querySelectorAll("[data-admin-action]").forEach(t=>{t.addEventListener("click",()=>lf(t.dataset.adminAction))}),document.querySelectorAll("[data-admin-edit-player]").forEach(t=>{t.addEventListener("click",()=>{const n=m.players.find(r=>r.id===t.dataset.adminEditPlayer);n&&me({title:`Edit ${x(n.name)}`,fields:[{name:"name",label:"Player Name",value:n.name,required:!0},{name:"role",label:"Role",value:n.role,required:!0},{name:"detail",label:"Playing Detail",type:"textarea",value:n.detail,rows:3},{name:"jersey",label:"Jersey Number",value:n.jersey||""},{name:"nick",label:"Nickname",value:n.nick||""},{name:"bio",label:"Bio",type:"textarea",value:n.bio||"",rows:3},{name:"photo",label:"Replace Photo (Optional)",type:"file"}],onSubmit:async r=>{const a={...r};r.photo&&(a.image=await bt(r.photo,700,.74)),await hc(n.id,a),z(),I("Player updated")}})})}),document.querySelectorAll("[data-admin-remove-player]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adminRemovePlayer,r=m.players.find(i=>i.id===n),a=async()=>{await gc(n),z(),I("Player removed")};Ot({title:"Remove Player",message:`Remove ${x((r==null?void 0:r.name)||n)} (${n}) from the active RDM squad?`,confirmLabel:"Remove",danger:!0,onConfirm:a,onPermissionDenied:()=>gt(a)})})}),(e=document.getElementById("btnAdminConnectFirebase"))==null||e.addEventListener("click",()=>{gt()}),document.querySelectorAll("[data-admin-edit-stats]").forEach(t=>{t.addEventListener("click",()=>{const n=t.dataset.adminEditStats,r=m.players.find(i=>i.id===n),a=m.stats.find(i=>i.playerId===n)||{};me({title:`Stats · ${x((r==null?void 0:r.name)||n)}`,fields:[{name:"matches",label:"Matches",type:"number",value:a.matches||0},{name:"runs",label:"Runs",type:"number",value:a.runs||0},{name:"highScore",label:"High Score",type:"number",value:a.highScore||0},{name:"wickets",label:"Wickets",type:"number",value:a.wickets||0},{name:"fours",label:"Fours",type:"number",value:a.fours||0},{name:"sixes",label:"Sixes",type:"number",value:a.sixes||0},{name:"fifties",label:"50s",type:"number",value:a.fifties||0},{name:"hundreds",label:"100s",type:"number",value:a.hundreds||0},{name:"strikeRate",label:"Strike Rate",type:"number",value:a.strikeRate||0},{name:"economy",label:"Economy",type:"number",value:a.economy||0},{name:"bestBowling",label:"Best Bowling",value:a.bestBowling||""},{name:"season",label:"Season",value:a.season||"2027"}],onSubmit:async i=>{const s=o=>Number(o||0)||0;await we("PlayerStats",n,{playerId:n,matches:s(i.matches),runs:s(i.runs),highScore:s(i.highScore),wickets:s(i.wickets),fours:s(i.fours),sixes:s(i.sixes),fifties:s(i.fifties),hundreds:s(i.hundreds),strikeRate:s(i.strikeRate),economy:s(i.economy),bestBowling:String(i.bestBowling||"").trim(),season:String(i.season||"2027").trim()}),z(),I("Player stats saved")}})})}),document.querySelectorAll("[data-admin-avail]").forEach(t=>{t.addEventListener("click",()=>{var a;const n=t.dataset.adminAvail,r=((a=m.availability.find(i=>i.playerId===n))==null?void 0:a.status)||"AVAILABLE";me({title:`Availability · ${n}`,fields:[{name:"status",label:"Status",type:"select",value:r,options:["AVAILABLE","UNAVAILABLE"]}],onSubmit:async i=>{await xs(n,i.status),z(),I("Availability saved")}})})}),document.querySelectorAll("[data-admin-edit-match]").forEach(t=>{t.addEventListener("click",()=>{const n=m.matches.find(r=>r._docId===t.dataset.adminEditMatch);n&&dl(n)})}),document.querySelectorAll("[data-admin-edit-lineup]").forEach(t=>{t.addEventListener("click",()=>{const n=m.lineups.find(r=>r._docId===t.dataset.adminEditLineup);n&&me({title:"Edit Playing XI",fields:[{name:"title",label:"Title",value:n.title||"Playing XI",required:!0},{name:"match",label:"Match / Opponent",value:n.match||""},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:(n.players||[]).join(","),rows:3},{name:"subs",label:"Substitutes (comma separated)",value:(n.subs||[]).join(",")}],onSubmit:async r=>{const a=o=>[...new Set(String(o||"").split(",").map(l=>l.trim().toUpperCase()).filter(l=>/^RDM\d{3}$/.test(l)))],i=a(r.players).slice(0,11),s=a(r.subs).filter(o=>!i.includes(o));if(i.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await we("PlayingXI",n._docId,{title:r.title,match:r.match,players:i,subs:s,createdMs:n.createdMs||Date.now()}),z(),I("Playing XI updated")}})})}),document.querySelectorAll("[data-admin-edit-item]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminEditItem||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="Tournaments"){const s=m.tournaments.find(o=>o._docId===i);if(!s)return;me({title:"Edit Tournament",fields:[{name:"name",label:"Tournament Name",value:s.name||"",required:!0},{name:"season",label:"Season / Year",value:s.season||""},{name:"status",label:"Status",type:"select",value:s.status||"UPCOMING",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position",value:s.position||""},{name:"venueName",label:"Venue",value:s.venueName||s.venue||""}],onSubmit:async o=>{await we("Tournaments",s._docId,{name:String(o.name||"").trim(),season:String(o.season||"").trim(),status:String(o.status||"UPCOMING").trim(),position:String(o.position||"").trim(),venueName:String(o.venueName||"").trim(),venue:String(o.venueName||"").trim(),createdMs:s.createdMs||Date.now()}),z(),I("Tournament updated")}})}else if(a==="TeamRecords"){const s=m.records.find(o=>o._docId===i);if(!s)return;me({title:"Edit Team Record",fields:[{name:"title",label:"Record Title",value:s.title||"",required:!0},{name:"value",label:"Record Value",value:s.value||"",required:!0},{name:"player",label:"Player Name (Optional)",value:s.player||""},{name:"season",label:"Season / Year",value:s.season||""}],onSubmit:async o=>{await we("TeamRecords",s._docId,{title:String(o.title||"").trim(),value:String(o.value||"").trim(),player:String(o.player||"").trim(),season:String(o.season||"").trim(),createdMs:s.createdMs||Date.now()}),z(),I("Record updated")}})}})}),document.querySelectorAll("[data-admin-edit-post]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminEditPost||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(a==="News"){const s=m.news.find(o=>o._docId===i);if(!s)return;me({title:"Edit Team News",fields:[{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Announcement",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await we("News",s._docId,{title:o.title,text:o.text,pinned:!!o.pinned,createdMs:s.createdMs||Date.now()}),z(),I("News updated")}})}else if(a==="Updates"){const s=m.updates.find(o=>o._docId===i);if(!s)return;me({title:"Edit Official Update",fields:[{name:"category",label:"Category",type:"select",value:s.category||"WEBSITE",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",value:s.title||"",required:!0},{name:"text",label:"Description",type:"textarea",value:s.text||"",rows:5,required:!0},{name:"url",label:"Optional Link",value:s.url||"",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox",checked:!!s.pinned}],onSubmit:async o=>{await we("Updates",s._docId,{category:o.category,title:o.title,text:o.text,url:o.url,pinned:!!o.pinned,date:s.date||new Date().toISOString().slice(0,10),createdMs:s.createdMs||Date.now()}),z(),I("Update saved")}})}})}),document.querySelectorAll("[data-admin-edit-honour]").forEach(t=>{t.addEventListener("click",()=>{const n=m.honours.find(r=>r._docId===t.dataset.adminEditHonour);n&&me({title:"Edit Team Honour",fields:[{name:"year",label:"Year",value:n.year||"",required:!0},{name:"title",label:"Result (e.g. Winner)",value:n.title||"",required:!0},{name:"sub",label:"Tournament Name",value:n.sub||"",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await bt(r.photo,900,.78):n.image||W.logoPath;await we("Honours",n._docId,{year:String(r.year||"").trim(),title:String(r.title||"").trim(),sub:String(r.sub||"").trim(),image:a,order:n.order||99}),z(),I("Honour updated")}})})}),document.querySelectorAll("[data-admin-edit-gallery]").forEach(t=>{t.addEventListener("click",()=>{const n=m.gallery.find(r=>r._docId===t.dataset.adminEditGallery);n&&me({title:"Edit Gallery Photo",fields:[{name:"caption",label:"Caption",value:n.caption||"RDM Memory"},{name:"album",label:"Album",type:"select",value:String(n.album||"MEMORIES").toUpperCase(),options:["TEAM PHOTOS","MEMORIES","UPDATES"]},{name:"photo",label:"Replace Image (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await bt(r.photo,960,.72):n.image;await we("Gallery",n._docId,{image:a,caption:r.caption,album:r.album,createdMs:n.createdMs||Date.now()}),z(),I("Gallery photo updated")}})})}),document.querySelectorAll("[data-admin-edit-social]").forEach(t=>{t.addEventListener("click",()=>{const n=m.socials.find(r=>r._docId===t.dataset.adminEditSocial);n&&me({title:"Edit Social Channel",fields:[{name:"name",label:"Platform",value:n.name||"",required:!0},{name:"displayName",label:"Display Title",value:n.displayName||n.name||""},{name:"url",label:"URL",value:n.url||"",placeholder:"https://..."}],onSubmit:async r=>{await we("Socials",n._docId,{name:r.name.toUpperCase(),displayName:r.displayName||r.name,url:r.url,icon:n.icon==="↗"?"":n.icon||"",order:n.order||9}),z(),I("Social updated")}})})}),document.querySelectorAll("[data-admin-pin]").forEach(t=>{t.addEventListener("click",async()=>{const n=String(t.dataset.adminPin||"").split(":"),r=n[0]||"",a=n[1]||"",i=n[2]||"0";if(!r||!a)return;const s=async()=>{await vc(r,a,i==="1"),z(),I(i==="1"?"Pinned to Home":"Unpinned")};try{await s()}catch(o){if(It(o)){gt(s);return}I((o==null?void 0:o.message)||"Pin update failed")}})}),document.querySelectorAll("[data-admin-del]").forEach(t=>{t.addEventListener("click",()=>{const n=String(t.dataset.adminDel||""),r=n.indexOf(":"),a=r>0?n.slice(0,r):"",i=r>0?n.slice(r+1):"";if(!a||!i){I("Invalid record identifier");return}const s=async()=>{await yc(a,i),z(),I("Deleted")};Ot({title:"Delete Record",message:"Permanently delete this record from Firestore?",confirmLabel:"Delete",danger:!0,onConfirm:s,onPermissionDenied:()=>gt(s)})})}))}function gt(e){Ft({title:"Connect Firebase Cloud Sync",subtitle:"Sign in with your Firebase Admin account to authorize this cloud write or delete, or publish updated firestore.rules in Firebase Console.",fields:[{name:"email",label:"Firebase Admin Email",type:"email",value:"rehanalam7124517@gmail.com",required:!0},{name:"password",label:"Firebase Password",type:"password",required:!0}],submitLabel:"Connect & Retry",onSubmit:async t=>{await dc(t.email,t.password),typeof e=="function"?await e():(z(),I("Firebase Cloud Sync connected"))}})}function me(e){let t=null;Ft({...e,onSubmit:async n=>(t=n,await e.onSubmit(n)),onPermissionDenied:()=>gt(async()=>{t&&typeof e.onSubmit=="function"&&await e.onSubmit(t)})})}function dl(e=null){me({title:e?"Edit Match":"Add Match / Result",fields:[{name:"opponent",label:"Opponent Team",value:(e==null?void 0:e.opponent)||"",required:!0},{name:"matchStatus",label:"Status",type:"select",value:(e==null?void 0:e.matchStatus)||(e==null?void 0:e.status)||"UPCOMING",options:["UPCOMING","LIVE","COMPLETED","CANCELLED"]},{name:"date",label:"Date",type:"date",value:(e==null?void 0:e.date)||""},{name:"time",label:"Time",type:"time",value:(e==null?void 0:e.time)||""},{name:"venueName",label:"Venue / Ground",value:(e==null?void 0:e.venueName)||(e==null?void 0:e.venue)||""},{name:"ourScore",label:"RDM Score",value:(e==null?void 0:e.ourScore)||""},{name:"oppScore",label:"Opponent Score",value:(e==null?void 0:e.oppScore)||""},{name:"result",label:"Result (if completed)",value:(e==null?void 0:e.result)||""},{name:"potm",label:"Player of the Match",value:(e==null?void 0:e.potm)||""},{name:"note",label:"Match Notes",type:"textarea",value:(e==null?void 0:e.note)||"",placeholder:"Enter key match details (line breaks & spaces preserved)",rows:4}],onSubmit:async t=>{await we("Matches",(e==null?void 0:e._docId)||null,{...t,venue:t.venueName,status:t.matchStatus==="COMPLETED"?"RESULT":t.matchStatus,createdMs:(e==null?void 0:e.createdMs)||Date.now()}),z(),I("Match saved")}})}function lf(e){if(e==="liveScorer")return oi("");if(e==="addMatch")return dl(null);if(e==="addNews")return me({title:"Add Team News",fields:[{name:"title",label:"Title",required:!0},{name:"text",label:"Announcement",type:"textarea",placeholder:"Write announcement (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"pinned",label:"Pin announcement",type:"checkbox"}],onSubmit:async t=>{await we("News",null,{title:t.title,text:t.text,pinned:!!t.pinned,createdMs:Date.now()}),z(),I("News added")}});if(e==="addUpdate")return me({title:"Add Official Update",fields:[{name:"category",label:"Category",type:"select",options:["WEBSITE","SOCIAL MEDIA","PLATFORM","ACCOUNT","FEATURE","OTHER"]},{name:"title",label:"Title",required:!0},{name:"text",label:"Description",type:"textarea",placeholder:"Write full update (Enter for new lines & spaces preserved)",rows:5,required:!0},{name:"url",label:"Optional Link",placeholder:"https://..."},{name:"pinned",label:"Pin to Home",type:"checkbox"}],onSubmit:async t=>{await we("Updates",null,{category:t.category,title:t.title,text:t.text,url:t.url,pinned:!!t.pinned,date:new Date().toISOString().slice(0,10),createdMs:Date.now()}),z(),I("Update saved")}});if(e==="addGallery")return me({title:"Add Gallery Photo",fields:[{name:"photo",label:"Select Image",type:"file",required:!0},{name:"caption",label:"Caption",value:"RDM Memory"},{name:"album",label:"Album",type:"select",value:"MEMORIES",options:["TEAM PHOTOS","MEMORIES","UPDATES"]}],onSubmit:async t=>{if(!t.photo)throw new Error("Image required");const n=await bt(t.photo,960,.72);await we("Gallery",null,{image:n,caption:t.caption,album:t.album,createdMs:Date.now()}),z(),I("Photo uploaded")}});if(e==="addPlayer"){const t=m.players.map(r=>Number(String(r.id).replace(/\D/g,""))).filter(Number.isFinite),n=`RDM${String(Math.max(17,...t)+1).padStart(3,"0")}`;return me({title:`Add Player (${n})`,fields:[{name:"name",label:"Full Name",required:!0},{name:"role",label:"Role",required:!0},{name:"detail",label:"Playing Style / Detail",type:"textarea",rows:3},{name:"jersey",label:"Jersey Number"},{name:"photo",label:"Profile Photo (Optional)",type:"file"}],onSubmit:async r=>{const a=r.photo?await bt(r.photo,700,.74):"",i=Date.now();await we("TeamPlayers",n,{id:n,name:r.name.toUpperCase(),role:r.role.toUpperCase(),detail:r.detail.toUpperCase(),jersey:r.jersey,image:a,socials:[],order:m.players.length+1,active:!0,createdMs:i,updatedMs:i}),z(),I("Player added")}})}if(e==="addLineup")return me({title:"Publish Playing XI",fields:[{name:"title",label:"Title",value:"Playing XI",required:!0},{name:"match",label:"Match / Opponent"},{name:"players",label:"11 Player IDs (comma separated)",type:"textarea",value:"RDM001,RDM002,RDM003,RDM004,RDM005,RDM006,RDM007,RDM008,RDM009,RDM010,RDM011",rows:3},{name:"subs",label:"Substitutes (comma separated)",value:"RDM012,RDM013,RDM014,RDM015"}],onSubmit:async t=>{const n=i=>[...new Set(String(i||"").split(",").map(s=>s.trim().toUpperCase()).filter(s=>/^RDM\d{3}$/.test(s)))],r=n(t.players).slice(0,11),a=n(t.subs).filter(i=>!r.includes(i));if(r.length!==11)throw new Error("Playing XI requires 11 valid Player IDs");await we("PlayingXI",null,{title:t.title,match:t.match,players:r,subs:a,createdMs:Date.now()}),z(),I("Playing XI published")}});if(e==="addHonour")return me({title:"Add Team Honour",fields:[{name:"year",label:"Year",value:String(new Date().getFullYear()),required:!0},{name:"title",label:"Result (e.g. Winner)",required:!0},{name:"sub",label:"Tournament Name",required:!0},{name:"photo",label:"Trophy / Honour Photo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.photo?await bt(t.photo,900,.78):W.logoPath;await we("Honours",null,{year:String(t.year||"").trim(),title:String(t.title||"").trim(),sub:String(t.sub||"").trim(),image:n,order:m.honours.length+1}),z(),I("Honour saved")}});if(e==="addTournament")return me({title:"Add Tournament",fields:[{name:"name",label:"Tournament Name",required:!0},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())},{name:"status",label:"Status",type:"select",options:["UPCOMING","ONGOING","COMPLETED"]},{name:"position",label:"Final Position"},{name:"venueName",label:"Venue"}],onSubmit:async t=>{await we("Tournaments",null,{name:String(t.name||"").trim(),season:String(t.season||"").trim(),status:String(t.status||"UPCOMING").trim(),position:String(t.position||"").trim(),venueName:String(t.venueName||"").trim(),venue:String(t.venueName||"").trim(),createdMs:Date.now()}),z(),I("Tournament added")}});if(e==="addRecord")return me({title:"Add Team Record",fields:[{name:"title",label:"Record Title",placeholder:"e.g. Highest Team Score",required:!0},{name:"value",label:"Record Value",placeholder:"e.g. 214/3 (20 Ov)",required:!0},{name:"player",label:"Player Name (Optional)"},{name:"season",label:"Season / Year",value:String(new Date().getFullYear())}],onSubmit:async t=>{await we("TeamRecords",null,{...t,createdMs:Date.now()}),z(),I("Record saved")}});if(e==="editAppConfig")return me({title:"App & APK Update",subtitle:"Bump Version & Version Code to trigger automatic Update Popup in all older Android APKs",fields:[{name:"appVersion",label:"Latest APK Version (e.g. 1.2.0)",value:ar(),required:!0},{name:"appVersionCode",label:"Version Code (Integer, e.g. 3)",type:"number",value:String(m.appVersionCode||fe.versionCode),required:!0},{name:"updateNotes",label:"What is New (Update Popup Notes)",type:"textarea",value:m.updateNotes||"",placeholder:"Describe new features or bug fixes for users",rows:3},{name:"apkDownloadUrl",label:"Direct APK Download URL",value:rr(),required:!0},{name:"apkReleasesUrl",label:"Update Page URL (Optional)",value:Hh()},{name:"forceUpdate",label:"Force Update (Hide Later button)",type:"checkbox",checked:!!m.forceUpdate},{name:"logoPhoto",label:"Update Team Logo (Optional)",type:"file"}],onSubmit:async t=>{const n=t.logoPhoto?await bt(t.logoPhoto,600,.8):"";await fc({appVersion:t.appVersion,appVersionCode:t.appVersionCode,updateNotes:t.updateNotes,forceUpdate:!!t.forceUpdate,apkDownloadUrl:t.apkDownloadUrl,apkReleasesUrl:t.apkReleasesUrl,logo:n}),z(),I("APK update settings synced to all devices")}});if(e==="addSocial")return me({title:"Add Social Channel",fields:[{name:"name",label:"Platform",placeholder:"INSTAGRAM",required:!0},{name:"displayName",label:"Display Name",placeholder:"RDM Instagram"},{name:"url",label:"URL",placeholder:"https://...",required:!0}],onSubmit:async t=>{await we("Socials",null,{name:t.name.toUpperCase(),displayName:t.displayName||t.name,url:t.url,icon:"",order:m.socials.length+1}),z(),I("Social channel added")}})}function cf(e=""){const n=ri(m.players,m.stats,m.matches,m.achievements).ranked;if(!n.length){I("No squad players available to compare");return}let r=e&&n.some(s=>s.p.id===e)?e:n[0].p.id,a=(n.find(s=>s.p.id!==r)||n[0]).p.id;const i=()=>{const s=n.find(p=>p.p.id===r)||n[0],o=n.find(p=>p.p.id===a)||n[Math.min(1,n.length-1)]||s,l=vn(s.p.image,ye()),c=vn(o.p.image,ye()),d=p=>n.map(y=>`
      <option value="${f(y.p.id)}" ${y.p.id===p?"selected":""}>${f(x(y.p.name))} (${f(Ue[y.p.id]||y.p.id)})</option>
    `).join(""),h=[["MVP Points",s.mvpPoints,o.mvpPoints,"high"],["Matches",s.s.matches,o.s.matches,"high"],["Runs",s.s.runs,o.s.runs,"high"],["High Score",s.s.highScore,o.s.highScore,"high"],["Wickets",s.s.wickets,o.s.wickets,"high"],["4s / 6s",`${s.s.fours}/${s.s.sixes}`,`${o.s.fours}/${o.s.sixes}`,"none",s.s.fours+s.s.sixes*2,o.s.fours+o.s.sixes*2],["50s / 100s",`${s.s.fifties}/${s.s.hundreds}`,`${o.s.fifties}/${o.s.hundreds}`,"none",s.s.fifties+s.s.hundreds*2,o.s.fifties+o.s.hundreds*2],["Strike Rate",s.s.strikeRate||0,o.s.strikeRate||0,"high"],["Economy",s.s.economy||"—",o.s.economy||"—",s.s.economy>0&&o.s.economy>0?"low":"none",s.s.economy||0,o.s.economy||0],["Best Bowling",s.s.bestBowling||"—",o.s.bestBowling||"—","none"],["POTM Awards",s.potmCount,o.potmCount,"high"]].map(([p,y,$,g,w,k])=>{const v=Number(w!==void 0?w:y),A=Number(k!==void 0?k:$);let P=!1,N=!1;return g==="high"||g==="none"&&w!==void 0?v>A?P=!0:A>v&&(N=!0):g==="low"&&v>0&&A>0&&(v<A?P=!0:A<v&&(N=!0)),`
        <div class="compareMetricRow">
          <div class="compareVal num${P?" is-leader":""}">${f(String(y))}</div>
          <div class="compareMetricLabel">${f(p)}</div>
          <div class="compareVal num${N?" is-leader":""}">${f(String($))}</div>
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
            <img class="compareMiniAvatar avatarCircle ${l.isCrest?"is-crest":"is-photo"}" src="${f(l.src)}" alt="${f(s.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${s.potmCount>0?gn(s.potmCount,`${s.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(x(s.p.name))}</strong>
            <span>${f(x(s.p.role))}</span>
          </div>
        </div>
        <div class="compareHeroMini">
          <div class="rdmPortraitWrap">
            <img class="compareMiniAvatar avatarCircle ${c.isCrest?"is-crest":"is-photo"}" src="${f(c.src)}" alt="${f(o.p.name)}" referrerPolicy="no-referrer" onerror="this.onerror=null;this.src='${W.logoPath}'">
            ${o.potmCount>0?gn(o.potmCount,`${o.potmCount}× Player of the Match`):""}
          </div>
          <div>
            <strong>${f(x(o.p.name))}</strong>
            <span>${f(x(o.p.role))}</span>
          </div>
        </div>
      </div>
      <div class="compareTable">${h}</div>
    `};_a({title:"Player Comparison",subtitle:"Side-by-side verified career & MVP impact stats",wide:!0,bodyHtml:i(),onReady:s=>{const o=s.querySelector(".customSheetBody"),l=()=>{var c,d;(c=o.querySelector("#cmpSelectA"))==null||c.addEventListener("change",u=>{r=u.target.value,o.innerHTML=i(),l()}),(d=o.querySelector("#cmpSelectB"))==null||d.addEventListener("change",u=>{a=u.target.value,o.innerHTML=i(),l()})};l()}})}const oa="RDM_SCORER_UNDO_";function Cr(e){if(!e)return[];try{const t=localStorage.getItem(`${oa}${e}`),n=t?JSON.parse(t):[];return Array.isArray(n)?n:[]}catch{return[]}}function as(e,t){if(e)try{localStorage.setItem(`${oa}${e}`,JSON.stringify(t.slice(-120)))}catch{try{localStorage.setItem(`${oa}${e}`,JSON.stringify(t.slice(-30)))}catch{}}}function is(e){var n,r,a,i;const t=new Set;return m.players.forEach(s=>{s!=null&&s.name&&t.add(x(s.name))}),(((n=e==null?void 0:e.bt)==null?void 0:n.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((r=e==null?void 0:e.bt)==null?void 0:r.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((a=e==null?void 0:e.bw)==null?void 0:a.R)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),(((i=e==null?void 0:e.bw)==null?void 0:i.O)||[]).forEach(s=>{s!=null&&s.n&&t.add(s.n)}),[...t].map(s=>`<option value="${f(s)}">`).join("")}function df(e,t=new Set){var i,s,o,l;const n=[],r=new Set([...t].map(c=>String(c).toLowerCase())),a=c=>{const d=String(c||"").trim();if(!d)return;const u=d.toLowerCase();r.has(u)||(r.add(u),n.push(d))};return m.players.forEach(c=>a(x((c==null?void 0:c.name)||""))),(((i=e==null?void 0:e.bt)==null?void 0:i.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((s=e==null?void 0:e.bt)==null?void 0:s.O)||[]).forEach(c=>a(c==null?void 0:c.n)),(((o=e==null?void 0:e.bw)==null?void 0:o.R)||[]).forEach(c=>a(c==null?void 0:c.n)),(((l=e==null?void 0:e.bw)==null?void 0:l.O)||[]).forEach(c=>a(c==null?void 0:c.n)),n.slice(0,14)}async function ul(e,t){const n=Oh(e,t);try{if(navigator.share){await navigator.share({title:`RDM vs ${x(e.opponent||"Opponent")}`,text:n});return}}catch{}try{await navigator.clipboard.writeText(n),I("Scorecard summary copied to share!")}catch{I("Unable to copy scorecard")}}function pl(e){const t=()=>m.matches.find(s=>s._docId===e),n=t();if(!n){I("Match not found");return}let r="strategy",a="ALL";const i=s=>{const l=Fe(s)==="LIVE",c=x(s.opponent||"Opponent"),d=Vt(s),u=d.rSide.x.wd+d.rSide.x.nb+d.rSide.x.b+d.rSide.x.lb+(d.rSide.x.p||0),h=d.oSide.x.wd+d.oSide.x.nb+d.oSide.x.b+d.oSide.x.lb+(d.oSide.x.p||0),p=Ph(s.partnerships||""),y=(w,k,v,A)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(k)} Batting</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead>
              <tbody>
                ${w.map(P=>{var M;const N=P.b>0?(P.r/P.b*100).toFixed(1):"0.0",j=l&&((M=d.live)==null?void 0:M.str)&&P.n.toLowerCase()===d.live.str.toLowerCase();return`<tr><td><strong>${f(P.n)}${j?" *":""}</strong><div style="font-size:0.68rem;color:var(--ink-muted);">${f(P.out||"not out")}</div></td><td><strong>${P.r}</strong></td><td>${P.b}</td><td>${P.f4}</td><td>${P.f6}</td><td>${N}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
          <div class="num" style="font-size:0.74rem;color:var(--ink-muted);">Extras: ${A} (Wd ${v.wd}, Nb ${v.nb}, B ${v.b}, Lb ${v.lb}${v.p?`, Pen ${v.p}`:""})</div>
        </div>
      `,$=(w,k)=>!w||!w.length?"":`
        <div class="scorerPanelBox" style="padding:8px 10px;">
          <strong style="display:block;font-size:0.78rem;margin-bottom:6px;color:var(--brand-text);">${f(k)} Bowling</strong>
          <div class="scorecardTableWrap">
            <table class="scorecardTable num">
              <thead><tr><th>Bowler</th><th>O</th><th>M</th><th>R</th><th>W</th><th>Econ</th></tr></thead>
              <tbody>
                ${w.map(v=>{const A=v.b>0?(v.r/(v.b/6)).toFixed(2):"0.00";return`<tr><td><strong>${f(v.n)}</strong></td><td>${De(v.b)}</td><td>${v.m}</td><td>${v.r}</td><td><strong>${v.w}</strong></td><td>${A}</td></tr>`}).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;let g="";if(r==="strategy"){const w=d.lastCompletedOver;g=`
        <div class="liveStrategyBanner ${d.tone==="win"?"is-win":d.tone==="loss"?"is-loss":""}" style="margin-top:0;margin-bottom:10px;">
          <div class="liveStrategyEquation">${f(d.equation)}</div>
          <div class="liveStrategyVerdict">${f(d.verdict)}</div>
        </div>

        <div class="scorerPanelBox">
          <div class="liveMomentumLabels">
            <span>RDM ${d.rdmMomentumPct}%</span>
            <span>Match Momentum · ${f(d.phase)}</span>
            <span>${f(c)} ${d.oppMomentumPct}%</span>
          </div>
          <div class="liveMomentumBar">
            <div class="liveMomentumFillRdm" style="width:${d.rdmMomentumPct}%;"></div>
            <div class="liveMomentumFillOpp" style="width:${d.oppMomentumPct}%;"></div>
          </div>
        </div>

        <div class="statGrid4" style="margin-bottom:10px;">
          <div class="statCell"><strong class="num">${f(d.crrText)}</strong><span>Current RR</span></div>
          <div class="statCell"><strong class="num">${f(d.rrrText)}</strong><span>Req RR</span></div>
          <div class="statCell"><strong class="num">${d.target>0?d.target:d.projectedScore}</strong><span>${d.target>0?"Target":"Projected"}</span></div>
          <div class="statCell"><strong class="num">${d.partnership.r} (${d.partnership.b}b)</strong><span>Partnership</span></div>
        </div>

        ${d.hasLiveState?`
          <div class="liveCreaseRow" style="margin-bottom:10px;">
            <div class="liveCreaseCell">
              <span>Striker *</span>
              <strong>${f(d.live.str||"TBA")}</strong>
              <small>${d.strikerRow?`${d.strikerRow.r} (${d.strikerRow.b}b, ${d.strikerRow.f4}×4, ${d.strikerRow.f6}×6)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Non-Striker</span>
              <strong>${f(d.live.nstr||"TBA")}</strong>
              <small>${d.nonStrikerRow?`${d.nonStrikerRow.r} (${d.nonStrikerRow.b}b)`:"At crease"}</small>
            </div>
            <div class="liveCreaseCell">
              <span>Bowler</span>
              <strong>${f(d.live.bwl||"TBA")}</strong>
              <small>${d.bowlerRow?`${De(d.bowlerRow.b)}-${d.bowlerRow.m}-${d.bowlerRow.r}-${d.bowlerRow.w}`:"Bowling"}</small>
            </div>
          </div>
          ${d.thisOver.length?`
            <div class="liveOverRow" style="margin-bottom:10px;">
              <span class="liveOverLabel">This Over (${d.thisOverRuns}r)</span>
              ${d.thisOver.map(sr).join("")}
            </div>
          `:""}
          ${w?`
            <div class="scorerPanelBox num" style="font-size:0.76rem;color:var(--ink-secondary);padding:8px 10px;">
              Last Over (Ov ${w.o} · ${f(w.b)}): <strong>${w.r} run${w.r===1?"":"s"}</strong>, ${w.w} wkt · Score: <strong>${w.t}/${w.wt}</strong>
            </div>
          `:""}
          <div class="scorerPanelBox num" style="font-size:0.78rem;color:var(--ink-secondary);">
            Last 6 Balls: <strong>${d.last6Runs} runs</strong> (${d.last6Wkts} wkt${d.last6Wkts===1?"":"s"}) · Last 12 Balls: <strong>${d.last12Runs} runs</strong> · Wickets in hand: <strong>${d.wicketsInHand}</strong>
          </div>
        `:""}

        <div class="scorerPanelBox" style="font-size:0.8rem;color:var(--ink-secondary);">
          ${s.date?`<div><strong>Schedule:</strong> ${f([s.date,s.time,s.venueName||s.venue].filter(Boolean).join(" · "))}</div>`:""}
          ${s.tossWinner&&s.tossWinner!=="NOT DECIDED"?`<div><strong>Toss:</strong> ${f(s.tossWinner)} opted to ${f(s.tossDecision||"bat")}</div>`:""}
          ${s.result?`<div><strong>Result:</strong> ${f(x(`${s.result}${s.margin?" · "+s.margin:""}`))}</div>`:""}
          ${s.potm?`<div><strong>Player of the Match:</strong> ${f(x(s.potm))}</div>`:""}
        </div>
      `}else if(r==="scorecard"){const w=d.batters.R.length||d.batters.O.length||d.bowlers.R.length||d.bowlers.O.length,k=[...d.partnershipsHistory||[]];d.hasLiveState&&(d.partnership.r>0||d.partnership.b>0)&&k.push({k:d.batKey,w:(d.batKey==="R"?d.rSide.w:d.oSide.w)+1,b1:d.live.str||"Batter 1",b2:d.live.nstr||"Batter 2",r:d.partnership.r,b:d.partnership.b,active:!0});const v=k.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:6px;color:var(--brand-text);">Partnerships</strong>
          <div class="stackList">
            ${k.map(N=>`
              <div class="listRowItem" style="padding:6px 8px;">
                <span style="font-size:0.74rem;"><strong>${N.w}${N.w===1?"st":N.w===2?"nd":N.w===3?"rd":"th"} wkt</strong> · ${f(N.b1)} &amp; ${f(N.b2)}${N.active?" (unbroken)":""}</span>
                <strong class="num" style="font-size:0.76rem;">${N.r} (${N.b}b)</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `:"",A=d.fow.R.length||d.fow.O.length?`
        <div class="scorerPanelBox" style="font-size:0.78rem;">
          <strong style="display:block;margin-bottom:4px;color:var(--brand-text);">Fall of Wickets</strong>
          ${d.fow.R.length?`<div style="margin-bottom:4px;"><strong>RDM:</strong> ${f(d.fow.R.join(" · "))}</div>`:""}
          ${d.fow.O.length?`<div><strong>${f(c)}:</strong> ${f(d.fow.O.join(" · "))}</div>`:""}
        </div>
      `:"",P=w?"":`
        ${s.batting?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Batting</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.batting)}</pre></div>`:""}
        ${s.bowling?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Bowling</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.bowling)}</pre></div>`:""}
        ${p?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Partnerships</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(p)}</pre></div>`:""}
        ${s.fow?`<div class="scorerPanelBox"><strong style="display:block;margin-bottom:4px;">Fall of Wickets</strong><pre class="richText" style="margin:0;white-space:pre-wrap;font-size:0.78rem;">${f(s.fow)}</pre></div>`:""}
      `;g=w?`${y(d.batters.R,"RDM",d.rSide.x,u)}${$(d.bowlers.O,c)}${y(d.batters.O,c,d.oSide.x,h)}${$(d.bowlers.R,"RDM")}${v}${A}`:P||'<div class="emptyState">Detailed batting &amp; bowling tables populate automatically once live balls or scorecards are logged.</div>'}else if(r==="graphs")g=Ih(d,c);else{const w=[...d.recentBalls].reverse().filter(v=>a==="BOUNDARY"?v.code==="4"||v.code==="6":a==="WICKET"?v.code.startsWith("W"):!0);g=`${`
        <div class="filterRow" style="margin-bottom:8px;">
          <button type="button" class="segTab ${a==="ALL"?"active":""}" data-ball-filter="ALL">All (${d.recentBalls.length})</button>
          <button type="button" class="segTab ${a==="BOUNDARY"?"active":""}" data-ball-filter="BOUNDARY">4s &amp; 6s</button>
          <button type="button" class="segTab ${a==="WICKET"?"active":""}" data-ball-filter="WICKET">Wickets</button>
        </div>
      `}${w.length?`<div class="stackList">${w.map(v=>`
            <div class="listRowItem" style="align-items:center;gap:10px;">
              ${sr(v.code)}
              <div style="flex:1;min-width:0;">
                <strong style="display:block;font-size:0.82rem;">Ov ${f(v.over)} · ${f(v.text||v.code)}</strong>
                <span style="font-size:0.74rem;color:var(--ink-muted);">${f(v.bowler||"")} to ${f(v.batter||"")}</span>
              </div>
            </div>
          `).join("")}</div>`:'<div class="emptyState">No matching deliveries recorded yet.</div>'}`}return`
      <div class="matchScoreRow num" style="margin-bottom:10px;">
        <span>RDM: ${f(d.ourDisplay)}</span>
        <span>${f(c)}: ${f(d.oppDisplay)}</span>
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
        ${ke()?'<button type="button" class="btnPrimary btnSm" data-sheet-open-scorer>Open Live Scorer</button>':""}
      </div>
    `};_a({title:`RDM vs ${x(n.opponent||"Opponent")}`,subtitle:`${Fe(n)==="LIVE"?"LIVE Real-Time Match Centre":"Match Scorecard & Analytics"}`,wide:!0,bodyHtml:i(n),onReady:(s,o)=>{const l=s.querySelector(".customSheetBody"),c=()=>{var h,p;l.querySelectorAll("[data-live-sc-tab]").forEach(y=>{y.addEventListener("click",()=>{r=y.dataset.liveScTab||"strategy";const $=t();$&&(l.innerHTML=i($),c())})}),l.querySelectorAll("[data-ball-filter]").forEach(y=>{y.addEventListener("click",()=>{a=y.dataset.ballFilter||"ALL";const $=t();$&&(l.innerHTML=i($),c())})}),(h=l.querySelector("[data-sheet-share-scorecard]"))==null||h.addEventListener("click",()=>{const y=t();y&&ul(y,Vt(y))}),(p=l.querySelector("[data-sheet-open-scorer]"))==null||p.addEventListener("click",()=>{o(),oi(e)})};c();const d=()=>{if(!s.isConnected){window.removeEventListener("rdm-matches-updated",d);return}const h=t();h&&(l.innerHTML=i(h),c())};window.addEventListener("rdm-matches-updated",d);const u=new MutationObserver(()=>{s.isConnected||(window.removeEventListener("rdm-matches-updated",d),u.disconnect())});u.observe(document.body,{childList:!0})}})}function oi(e=""){if(!ke()){I("Unlock Admin Panel to use Live Scorer");return}let t=e||"",n="NONE",r=!1,a="",i="",s=!1;const o=()=>m.matches.find(h=>h._docId===t)||null,l=h=>Zo(h)||ia(h),c=(h,p)=>{if(!h||!p)return;const y=Cr(h);y.push(JSON.stringify(p)),as(h,y)},d=()=>{var $,g;const h=m.matches.filter(w=>Fe(w)!=="CANCELLED"),p=($=m.players[0])!=null&&$.name?x(m.players[0].name):"Rehan Akhtar",y=(g=m.players[2])!=null&&g.name?x(m.players[2].name):"Saif Ali";return`
      <div class="scorerPanelBox">
        <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Start New Live Match (Quick Setup)</strong>
        <form id="liveQuickStartForm" class="formStack">
          <div class="scorerCreaseGrid">
            <label class="fieldBlock"><span>Opponent Team</span><input name="opponent" required placeholder="e.g. Gopalganj XI"></label>
            <label class="fieldBlock"><span>Overs</span>
              <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:4px;">
                ${[6,8,10,12,15,20].map(w=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;padding:2px 8px;" data-qs-overs="${w}">${w}</button>`).join("")}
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
            <label class="fieldBlock"><span>Striker</span><input name="striker" list="rdmScorerPlayers" value="${f(p)}" required></label>
            <label class="fieldBlock"><span>Non-Striker</span><input name="nonStriker" list="rdmScorerPlayers" value="${f(y)}" required></label>
          </div>
          <label class="fieldBlock"><span>Opening Bowler</span><input name="bowler" list="rdmScorerPlayers" placeholder="Bowler name" value="Opponent Bowler 1" required></label>
          <datalist id="rdmScorerPlayers">${is(null)}</datalist>
          <button type="submit" class="btnPrimary btnFull">Start Match &amp; Open Scorer</button>
        </form>
      </div>
      ${h.length?`
        <div class="scorerPanelBox">
          <strong style="display:block;font-size:0.86rem;margin-bottom:8px;">Resume / Score Existing Match</strong>
          <div class="stackList">
            ${h.slice(0,10).map(w=>`
              <div class="listRowItem">
                <div style="min-width:0;">
                  <strong style="display:block;font-size:0.84rem;">RDM vs ${f(x(w.opponent||"Opponent"))}</strong>
                  <span style="font-size:0.74rem;color:var(--ink-muted);">${f(x(w.matchStatus||w.status||"Match"))} · ${f(w.ourScore||"0/0")} vs ${f(w.oppScore||"0/0")} · ${f(w.date||"Date TBA")}</span>
                </div>
                <button type="button" class="btnSecondary btnSm" data-pick-live-match="${f(w._docId)}">Resume</button>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    `},u=h=>{const p=l(h),y=Vt(h),$=x(h.opponent||"Opponent"),g=Cr(t).length,w=is(p),k=y.batKey,v=k==="R"?"O":"R",A=(p.bt[k]||[]).filter(_=>_.out==="retired hurt"||_.out==="not out"&&_.n!==p.str&&_.n!==p.nstr),P=(p.bw[v]||[]).map(_=>_.n).filter(_=>_&&_.toLowerCase()!==(p.bwl||"").toLowerCase()),N=new Set((p.bt[k]||[]).filter(_=>_.out&&_.out!=="not out"&&_.out!=="retired hurt").map(_=>_.n)),j=df(p,N),M=n!=="NONE"?`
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
    `:"",C=y.overJustCompleted?`
      <div class="kdmOverPrompt">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">Over Complete! Select Next Bowler</strong>
          <span style="font-size:0.72rem;color:var(--ink-muted);">Strike auto-rotated</span>
        </div>
        ${P.length?`
          <div class="kdmChipRow" style="margin-bottom:6px;">
            ${P.slice(0,6).map(_=>`<button type="button" class="btnSecondary btnSm" data-quick-next-bowler="${f(_)}">${f(_)}</button>`).join("")}
          </div>
        `:""}
        <div style="display:flex;gap:6px;">
          <input id="inpNextBowlerPrompt" list="rdmScorerPlayers" placeholder="Type or pick bowler name" style="flex:1;min-height:38px;">
          <button type="button" class="btnPrimary btnSm" id="btnConfirmNextBowler">Set Bowler</button>
        </div>
      </div>
    `:"",D=a==="STR"?`Edit / Change Striker (${p.str||"TBA"})`:a==="NSTR"?`Edit / Change Non-Striker (${p.nstr||"TBA"})`:a==="BWL"?`Edit / Change Bowler (${p.bwl||"TBA"})`:"",H=a?`
      <div class="scorerPanelBox" style="border-color:var(--brand-blue);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <strong style="font-size:0.82rem;color:var(--brand-text);">${f(D)}</strong>
          <button type="button" class="btnGhost btnSm" id="btnCloseEditSlot">✕</button>
        </div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <input id="inpEditSlotName" list="rdmScorerPlayers" value="${f(a==="STR"?p.str:a==="NSTR"?p.nstr:p.bwl)}" placeholder="Enter player name" style="flex:1;min-height:40px;">
        </div>
        ${j.length?`
          <div class="kdmChipRow" style="margin-bottom:8px;">
            ${j.slice(0,8).map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:30px;font-size:0.72rem;" data-fill-edit-name="${f(_)}">${f(_)}</button>`).join("")}
          </div>
        `:""}
        <div class="liveActionBar" style="margin-top:0;">
          <button type="button" class="btnPrimary btnSm" id="btnEditSlotRename">Rename Current</button>
          <button type="button" class="btnSecondary btnSm" id="btnEditSlotReplace">Switch Player</button>
        </div>
      </div>
    `:"";return`
      <datalist id="rdmScorerPlayers">${w}</datalist>

      <div class="scorerPanelBox kdmScoreHero" style="padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="liveTagInline"><span class="liveStreamDot"></span>Innings ${p.inn} · ${p.bat==="RDM"?"RDM Batting":`${f($)} Batting`}</span>
          <span class="num" style="font-size:0.76rem;color:var(--ink-muted);">Max ${p.ov} Ov${p.tgt>0?` · Target ${p.tgt}`:""}</span>
        </div>
        <div class="matchScoreRow num">
          <span>RDM: ${f(y.ourDisplay)}</span>
          <span>${f($)}: ${f(y.oppDisplay)}</span>
        </div>
        <div class="liveStrategyBanner ${y.tone==="win"?"is-win":y.tone==="loss"?"is-loss":""}">
          <div class="liveStrategyEquation">${f(y.equation)}</div>
          <div class="liveStrategyVerdict">CRR ${f(y.crrText)}${y.target>0?` · RRR ${f(y.rrrText)}`:""} · P'ship ${p.pt.r} (${p.pt.b}b)</div>
        </div>
        ${p.co.length?`<div class="liveOverRow"><span class="liveOverLabel">This Over (${p.cor||0}r)</span>${p.co.map(sr).join("")}</div>`:""}
      </div>

      ${C}

      <div class="kdmCreaseStrip">
        <button type="button" class="kdmCreaseTapCell ${a==="STR"?"is-editing":""}" data-tap-edit-slot="STR">
          <div class="kdmCreaseTop"><span>Striker *</span><small>✎ Tap to edit</small></div>
          <strong>${f(p.str||"Select Striker")}</strong>
          <div class="kdmCreaseStat num">${y.strikerRow?`${y.strikerRow.r} (${y.strikerRow.b}) · ${y.strikerRow.f4}×4 ${y.strikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="NSTR"?"is-editing":""}" data-tap-edit-slot="NSTR">
          <div class="kdmCreaseTop"><span>Non-Striker</span><small>✎ Tap to edit</small></div>
          <strong>${f(p.nstr||"Select Non-Striker")}</strong>
          <div class="kdmCreaseStat num">${y.nonStrikerRow?`${y.nonStrikerRow.r} (${y.nonStrikerRow.b}) · ${y.nonStrikerRow.f4}×4 ${y.nonStrikerRow.f6}×6`:"0 (0)"}</div>
        </button>
        <button type="button" class="kdmCreaseTapCell ${a==="BWL"?"is-editing":""}" data-tap-edit-slot="BWL">
          <div class="kdmCreaseTop"><span>Bowler</span><small>✎ Change</small></div>
          <strong>${f(p.bwl||"Select Bowler")}</strong>
          <div class="kdmCreaseStat num">${y.bowlerRow?`${De(y.bowlerRow.b)}-${y.bowlerRow.m}-${y.bowlerRow.r}-${y.bowlerRow.w}`:"0.0-0-0-0"}</div>
        </button>
      </div>

      ${H}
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
                <option value="STR">Striker (${f(p.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${f(p.nstr||"Non-Striker")})</option>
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
            ${A.length?`<div class="kdmChipRow" style="margin-top:4px;">${A.map(_=>`<button type="button" class="btnSecondary btnSm" style="min-height:28px;font-size:0.72rem;" data-fill-next-batter="${f(_.n)}">${f(_.n)} (resume)</button>`).join("")}</div>`:""}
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
                <option value="STR">Striker (${f(p.str||"Striker")})</option>
                <option value="NSTR">Non-Striker (${f(p.nstr||"Non-Striker")})</option>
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
          <strong style="display:block;font-size:0.84rem;margin-bottom:8px;">Start 2nd Innings (Target ${(p.bat==="RDM"?p.s.R.r:p.s.O.r)+1})</strong>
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
            <label class="fieldBlock"><span>Player of the Match</span><input id="scrFinishPotm" list="rdmScorerPlayers" value="${f(h.potm||"")}" placeholder="e.g. Rehan Akhtar"></label>
          </div>
          <div class="liveActionBar">
            <button type="button" class="btnPrimary btnSm" id="btnScrConfirmFinish">Save &amp; Finish Match</button>
            <button type="button" class="btnSecondary btnSm" data-close-subpanel>Cancel</button>
          </div>
        </div>
      `:""}

      <div class="liveActionBar" style="justify-content:space-between;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${p.inn===1?'<button type="button" class="btnSecondary btnSm" id="btnScrSwitchInnings">2nd Innings</button>':""}
          <button type="button" class="btnSecondary btnSm" id="btnScrFinishToggle">Finish Match</button>
          <button type="button" class="btnSecondary btnSm" id="btnScrShare">Share</button>
        </div>
        <button type="button" class="btnGhost btnSm" id="btnScrViewPublic">Full Scorecard</button>
      </div>
    `};_a({title:"Live Match Scorer",subtitle:"Ball-by-ball console · Live Web & APK sync",wide:!0,bodyHtml:t&&o()?u(o()):d(),onReady:(h,p)=>{const y=h.querySelector(".customSheetBody"),$=()=>{const k=t?o():null;y.innerHTML=k?u(k):d(),w()},g=async(k,v={})=>{if(s||!t)return;const A=o();if(A){s=!0;try{const P=rs(A,k,v);await wi(t,P),z(),$(),v.complete&&I("Match completed & synced live!")}catch(P){It(P)?gt(()=>$()):I((P==null?void 0:P.message)||"Unable to sync ball")}finally{s=!1}}},w=()=>{var P,N,j,M,C,D,H,_,q,re,E,B,L,ne,ie,b,F,O,X,Y,J,U,ee,K;const k=y.querySelector("#liveQuickStartForm");if(k){y.querySelectorAll("[data-qs-overs]").forEach(T=>{T.addEventListener("click",()=>{const V=y.querySelector("#qsOversInput");V&&(V.value=T.dataset.qsOvers)})});const R=()=>{var Z,ae;const T=(Z=y.querySelector("#qsTossWinner"))==null?void 0:Z.value,V=(ae=y.querySelector("#qsTossDecision"))==null?void 0:ae.value,Q=y.querySelector("#qsBattingSide");Q&&T&&V&&(Q.value=T==="RDM"&&V==="BAT"||T==="OPP"&&V==="BOWL"?"RDM":"OPP")};(P=y.querySelector("#qsTossWinner"))==null||P.addEventListener("change",R),(N=y.querySelector("#qsTossDecision"))==null||N.addEventListener("change",R),k.addEventListener("submit",async T=>{if(T.preventDefault(),!s){s=!0;try{const V=new FormData(k),Q=String(V.get("opponent")||"").trim(),Z=Math.max(1,Math.min(50,Number(V.get("overs"))||20)),ae=String(V.get("tossWinner")||"RDM"),Ee=String(V.get("tossDecision")||"BAT"),pe=String(V.get("battingSide")||"RDM"),xe=String(V.get("venueName")||"Mahuawan Ground").trim(),Re=String(V.get("striker")||"").trim(),ut=String(V.get("nonStriker")||"").trim(),Ce=String(V.get("bowler")||"").trim(),le={opponent:Q,overs:Z,tossWinner:ae==="OPP"?"OPPONENT":"RDM",tossDecision:Ee==="BOWL"?"BOWLING":"BATTING",venueName:xe,venue:xe,date:new Date().toISOString().slice(0,10),matchStatus:"LIVE",status:"LIVE",createdMs:Date.now()},Pt=ia(le,{battingSide:pe,oversLimit:Z,tossWinner:ae,tossDecision:Ee,striker:Re,nonStriker:ut,bowler:Ce}),We={...le,...rs(le,Pt)};t=await wi(null,We),z(),$(),I("Live match started!")}catch(V){It(V)?gt(()=>$()):I((V==null?void 0:V.message)||"Unable to start live match")}finally{s=!1}}})}y.querySelectorAll("[data-pick-live-match]").forEach(R=>{R.addEventListener("click",()=>{t=R.dataset.pickLiveMatch,$()})});const v=o();if(!v)return;y.querySelectorAll("[data-tap-edit-slot]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.tapEditSlot;a=a===T?"":T,$()})}),(j=y.querySelector("#btnCloseEditSlot"))==null||j.addEventListener("click",()=>{a="",$()}),y.querySelectorAll("[data-fill-edit-name]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#inpEditSlotName");T&&(T.value=R.dataset.fillEditName)})});const A=async R=>{var Z,ae;const T=(ae=(Z=y.querySelector("#inpEditSlotName"))==null?void 0:Z.value)==null?void 0:ae.trim();if(!T){I("Enter a player name");return}const V=l(v);c(t,V);const Q=Rr(V,a,T,R);a="",await g(Q),I(R==="RENAME"?"Player renamed":"Player switched")};(M=y.querySelector("#btnEditSlotRename"))==null||M.addEventListener("click",()=>A("RENAME")),(C=y.querySelector("#btnEditSlotReplace"))==null||C.addEventListener("click",()=>A("REPLACE")),y.querySelectorAll("[data-quick-next-bowler]").forEach(R=>{R.addEventListener("click",async()=>{const T=l(v);c(t,T),await g(Rr(T,"BWL",R.dataset.quickNextBowler,"REPLACE")),I(`Bowler: ${R.dataset.quickNextBowler}`)})}),(D=y.querySelector("#btnConfirmNextBowler"))==null||D.addEventListener("click",async()=>{var V,Q;const R=(Q=(V=y.querySelector("#inpNextBowlerPrompt"))==null?void 0:V.value)==null?void 0:Q.trim();if(!R){I("Select next bowler");return}const T=l(v);c(t,T),await g(Rr(T,"BWL",R,"REPLACE"))}),y.querySelectorAll("[data-toggle-extra]").forEach(R=>{R.addEventListener("click",()=>{const T=R.dataset.toggleExtra;n=n===T?"NONE":T,n!=="NB"&&(r=!1),$()})}),(H=y.querySelector("#btnClearExtraMod"))==null||H.addEventListener("click",()=>{n="NONE",r=!1,$()}),(_=y.querySelector("#btnToggleNbBye"))==null||_.addEventListener("click",()=>{r=!r,$()}),y.querySelectorAll("[data-score-runs]").forEach(R=>{R.addEventListener("click",async()=>{const T=Number(R.dataset.scoreRuns)||0;if((n==="B"||n==="LB")&&T===0){I("Bye/Leg Bye needs at least 1 run");return}const V=l(v);c(t,V);const Q=Dn(V,{runs:T,extraType:n,nbBye:r});n="NONE",r=!1,await g(Q)})}),(q=y.querySelector("[data-score-custom-5]"))==null||q.addEventListener("click",async()=>{const R=l(v);c(t,R);const T=Dn(R,{runs:5,extraType:n,nbBye:r});n="NONE",r=!1,await g(T)}),(re=y.querySelector("#btnScrSwapStrike"))==null||re.addEventListener("click",async()=>{const R=l(v);c(t,R),await g(Eh(R))}),(E=y.querySelector("#btnScrUndo"))==null||E.addEventListener("click",async()=>{const R=Cr(t),T=R.pop();T&&(as(t,R),await g(JSON.parse(T)),I("Undid last action"))}),y.querySelectorAll("[data-close-subpanel]").forEach(R=>{R.addEventListener("click",()=>{i="",$()})}),(B=y.querySelector("#btnScrToggleWicket"))==null||B.addEventListener("click",()=>{i=i==="WICKET"?"":"WICKET",$()}),(L=y.querySelector("#scrDismissal"))==null||L.addEventListener("change",R=>{const T=y.querySelector("#scrOutBatterWrap");T&&(T.style.display=R.target.value==="run out"?"block":"none")}),y.querySelectorAll("[data-fill-next-batter]").forEach(R=>{R.addEventListener("click",()=>{const T=y.querySelector("#scrNextBatter");T&&(T.value=R.dataset.fillNextBatter)})}),(ne=y.querySelector("#btnScrConfirmWicket"))==null||ne.addEventListener("click",async()=>{var xe,Re,ut,Ce,le,Pt,We;const R=l(v),T=((xe=y.querySelector("#scrDismissal"))==null?void 0:xe.value)||"b",V=((Re=y.querySelector("#scrOutSide"))==null?void 0:Re.value)||"STR",Q=((Ce=(ut=y.querySelector("#scrFielder"))==null?void 0:ut.value)==null?void 0:Ce.trim())||"",Z=Number((le=y.querySelector("#scrWicketRuns"))==null?void 0:le.value)||0,ae=((We=(Pt=y.querySelector("#scrNextBatter"))==null?void 0:Pt.value)==null?void 0:We.trim())||"";c(t,R),i="";const Ee=n;n="NONE",r=!1;const pe=Dn(R,{runs:Z,extraType:Ee,isWicket:!0,dismissal:T,fielder:Q,outSide:V,nextBatter:ae});await g(pe)}),(ie=y.querySelector("#btnScrRetireToggle"))==null||ie.addEventListener("click",()=>{i=i==="RETIRE"?"":"RETIRE",$()}),(b=y.querySelector("#btnScrConfirmRetire"))==null||b.addEventListener("click",async()=>{var Q,Z,ae;const R=l(v),T=((Q=y.querySelector("#scrRetireWho"))==null?void 0:Q.value)||"STR",V=((ae=(Z=y.querySelector("#scrRetireNext"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";c(t,R),i="",await g(Rh(R,{who:T,nextBatter:V}))}),(F=y.querySelector("#btnScrPenaltyToggle"))==null||F.addEventListener("click",()=>{i=i==="PENALTY"?"":"PENALTY",$()}),(O=y.querySelector("#btnScrConfirmPenalty"))==null||O.addEventListener("click",async()=>{var Q,Z,ae;const R=l(v),T=Math.max(1,Number((Q=y.querySelector("#scrPenaltyRuns"))==null?void 0:Q.value)||5),V=((ae=(Z=y.querySelector("#scrPenaltyNote"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";c(t,R),i="",await g(Dn(R,{runs:T,extraType:"PEN",commentary:V?`Penalty +${T} (${V})`:""}))}),(X=y.querySelector("#btnScrSwitchInnings"))==null||X.addEventListener("click",()=>{i=i==="INNINGS"?"":"INNINGS",$()}),(Y=y.querySelector("#btnScrConfirmInnings"))==null||Y.addEventListener("click",async()=>{var V,Q,Z,ae,Ee,pe;const R=l(v);c(t,R),i="";const T=Th(R,{striker:((Q=(V=y.querySelector("#scrInnStriker"))==null?void 0:V.value)==null?void 0:Q.trim())||"",nonStriker:((ae=(Z=y.querySelector("#scrInnNonStriker"))==null?void 0:Z.value)==null?void 0:ae.trim())||"",bowler:((pe=(Ee=y.querySelector("#scrInnBowler"))==null?void 0:Ee.value)==null?void 0:pe.trim())||""});await g(T),I("2nd Innings started")}),(J=y.querySelector("#btnScrFinishToggle"))==null||J.addEventListener("click",()=>{i=i==="FINISH"?"":"FINISH",$()}),(U=y.querySelector("#btnScrConfirmFinish"))==null||U.addEventListener("click",async()=>{var Q,Z,ae;const R=l(v),T=((Q=y.querySelector("#scrFinishResult"))==null?void 0:Q.value)||"",V=((ae=(Z=y.querySelector("#scrFinishPotm"))==null?void 0:Z.value)==null?void 0:ae.trim())||"";i="",await g(R,{complete:!0,result:T,potm:V}),p()}),(ee=y.querySelector("#btnScrShare"))==null||ee.addEventListener("click",()=>{ul(v,Vt(v))}),(K=y.querySelector("#btnScrViewPublic"))==null||K.addEventListener("click",()=>{p(),pl(t)})};w()}})}async function hl(e){const t=be(),n=t?await Ol():!0;Pc({currentVersion:e.currentVersion,currentCode:e.currentCode,latestVersion:e.latestVersion,latestCode:e.latestCode,notes:e.notes,forceUpdate:e.forceUpdate,isNative:t,needsInstallPermission:t&&!n,onOpenPermissionSettings:()=>ma(),onSubscribeProgress:r=>ql(r),onDownload:async()=>t?await Ul(e.apkUrl||rr()):(fs(e.apkUrl||rr()),I(`Downloading RDM Official APK v${e.latestVersion}...`),{started:!0})})}async function nn(e=!1){const t=dn();if(!t.hasUpdate)return e&&I(`You are on the latest version (v${t.currentVersion} · Code ${t.currentCode})`),!1;const n=await Ql({checkResult:t,forcePrompt:e,onPrompt:r=>hl(r)});return!!(n!=null&&n.prompted)}function uf(){if(tl())return;const e=Date.now();if(e-S.lastBackPressAt<2e3){Il();return}S.lastBackPressAt=e,I("Press back again to exit RDM Official")}function pf(){const e=document.getElementById("rdmWelcomeSplash");if(!e)return;const t=()=>{!e||e.dataset.done==="1"||(e.dataset.done="1",e.classList.add("is-leaving"),setTimeout(()=>{try{e.remove()}catch{}},380))};e.addEventListener("click",t,{once:!0});const n=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;setTimeout(t,n?60:1450)}async function hf(){tn(S.theme),pf(),requestAnimationFrame(()=>Rn());try{const i=new URLSearchParams(window.location.search).get("key")||"";if(i.trim()){const s=await Sl(i);(s==null?void 0:s.role)==="admin"?(S.portalMode="admin",S.screen="portalAuth"):(s==null?void 0:s.role)==="player"&&s.playerId&&(S.portalMode="player",S.portalPlayerId=s.playerId,S.screen="playerPortal")}}catch{}const e=el();de.length=0,de.push(e);try{window.history.replaceState({rdmIdx:0},"",Bt(e))}catch{}window.addEventListener("popstate",()=>{if(ft()){Cs();try{window.history.pushState({rdmIdx:de.length-1},"",Bt(de[de.length-1]))}catch{}return}if(S.drawerOpen){Ye(!1);try{window.history.pushState({rdmIdx:de.length-1},"",Bt(de[de.length-1]))}catch{}return}de.length>1&&(de.pop(),si(de[de.length-1]))}),await Dl(uf),window.addEventListener("rdm-pwa-ready",()=>{(S.screen==="public"&&S.publicTab==="more"||S.screen==="subpage"&&S.morePage==="download")&&z()}),await Ae();const t=async()=>{try{if(await bs(),!Sc())return;if((await sn()).allRuntimeGranted){Jt();return}if(be()){Jt(),await Lr();return}setTimeout(async()=>{if(ft())return;const s=await sn();if(s.notifications){Jt();return}Jt(),Ls({perms:s,alerts:kn(),isNative:be(),onAllowAll:async()=>await Lr(),onOpenAppSettings:()=>ms(),onOpenInstallSettings:()=>ma(),onMarkAllRead:()=>{Es(),n()},onClearAlerts:()=>{Rs(),n()},onOpenAlertTarget:o=>ce(o)})},1800)}catch{}};function n(){const i=document.getElementById("btnOpenAlerts");if(!i)return;const s=Ms();let o=i.querySelector(".topAlertDot");s>0&&!o?(o=document.createElement("span"),o.className="topAlertDot",o.setAttribute("aria-hidden","true"),i.appendChild(o)):s===0&&o&&o.remove()}window.addEventListener("rdm-alerts-updated",n);let r=Date.now(),a=!1;Cn(m).catch(()=>{}),t(),Ur().then(i=>{var s;(s=i==null?void 0:i.otaResult)!=null&&s.updated&&I(`Updated silently to v${i.otaResult.otaVersion||""}`),nn(!1)}).catch(()=>{}),Hl(()=>{Ae().then(()=>{Cn(m).catch(()=>{}),ft()?a=!0:z()}).catch(()=>{});const i=Date.now();i-r<3e4||(r=i,Ur().then(()=>{nn(!1)}).catch(()=>{}))}),window.addEventListener("online",()=>{Ae().then(()=>{Cn(m).catch(()=>{}),ft()?a=!0:z()}).catch(()=>{})}),window.addEventListener("rdm-overlay-closed",()=>{a&&!ft()&&(a=!1,z(),nn(!1))}),sc(()=>{Cn(m).catch(()=>{});const i=document.activeElement,s=i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT");!ft()&&!s?(a=!1,z(),nn(!1)):a=!0}),pc(({role:i,playerId:s,verified:o})=>{if(o&&i==="player"&&s&&(S.portalPlayerId=s,S.screen==="playerAuth")){S.portalMode="player",ce({screen:"playerPortal"},{replace:!0}),Rn();return}S.portalMode==="admin"?o&&i==="admin"?ce({screen:"admin",adminTab:"overview"},{replace:!0}):ce({screen:"portalAuth"},{replace:!0}):S.screen==="portalAuth"&&o&&i==="admin"?ce({screen:"admin",adminTab:"overview"},{replace:!0}):S.screen==="admin"&&!(o&&i==="admin")?ce({screen:"portalAuth"},{replace:!0}):S.screen==="playerPortal"&&!St(S.portalPlayerId||Qe())?ce({screen:"playerAuth",playerAuthSelectedId:S.portalPlayerId||Qe()||"RDM001"},{replace:!0}):z(),Rn()}),setTimeout(()=>Rn(),1200)}hf();export{ua as W};
